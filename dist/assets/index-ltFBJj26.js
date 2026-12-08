(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var hS={exports:{}},$d={},pS={exports:{}},nt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uc=Symbol.for("react.element"),WT=Symbol.for("react.portal"),XT=Symbol.for("react.fragment"),YT=Symbol.for("react.strict_mode"),$T=Symbol.for("react.profiler"),qT=Symbol.for("react.provider"),jT=Symbol.for("react.context"),KT=Symbol.for("react.forward_ref"),ZT=Symbol.for("react.suspense"),QT=Symbol.for("react.memo"),JT=Symbol.for("react.lazy"),E0=Symbol.iterator;function e1(n){return n===null||typeof n!="object"?null:(n=E0&&n[E0]||n["@@iterator"],typeof n=="function"?n:null)}var mS={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},gS=Object.assign,_S={};function wl(n,e,t){this.props=n,this.context=e,this.refs=_S,this.updater=t||mS}wl.prototype.isReactComponent={};wl.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};wl.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function vS(){}vS.prototype=wl.prototype;function Fg(n,e,t){this.props=n,this.context=e,this.refs=_S,this.updater=t||mS}var kg=Fg.prototype=new vS;kg.constructor=Fg;gS(kg,wl.prototype);kg.isPureReactComponent=!0;var T0=Array.isArray,xS=Object.prototype.hasOwnProperty,Bg={current:null},SS={key:!0,ref:!0,__self:!0,__source:!0};function yS(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)xS.call(e,i)&&!SS.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:uc,type:n,key:s,ref:o,props:r,_owner:Bg.current}}function t1(n,e){return{$$typeof:uc,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function zg(n){return typeof n=="object"&&n!==null&&n.$$typeof===uc}function n1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var w0=/\/+/g;function _h(n,e){return typeof n=="object"&&n!==null&&n.key!=null?n1(""+n.key):e.toString(36)}function wf(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case uc:case WT:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+_h(o,0):i,T0(r)?(t="",n!=null&&(t=n.replace(w0,"$&/")+"/"),wf(r,e,t,"",function(u){return u})):r!=null&&(zg(r)&&(r=t1(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(w0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",T0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+_h(s,a);o+=wf(s,e,t,l,r)}else if(l=e1(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+_h(s,a++),o+=wf(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Mc(n,e,t){if(n==null)return n;var i=[],r=0;return wf(n,i,"","",function(s){return e.call(t,s,r++)}),i}function i1(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var ui={current:null},Af={transition:null},r1={ReactCurrentDispatcher:ui,ReactCurrentBatchConfig:Af,ReactCurrentOwner:Bg};function MS(){throw Error("act(...) is not supported in production builds of React.")}nt.Children={map:Mc,forEach:function(n,e,t){Mc(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Mc(n,function(){e++}),e},toArray:function(n){return Mc(n,function(e){return e})||[]},only:function(n){if(!zg(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};nt.Component=wl;nt.Fragment=XT;nt.Profiler=$T;nt.PureComponent=Fg;nt.StrictMode=YT;nt.Suspense=ZT;nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=r1;nt.act=MS;nt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=gS({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Bg.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)xS.call(e,l)&&!SS.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:uc,type:n.type,key:r,ref:s,props:i,_owner:o}};nt.createContext=function(n){return n={$$typeof:jT,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:qT,_context:n},n.Consumer=n};nt.createElement=yS;nt.createFactory=function(n){var e=yS.bind(null,n);return e.type=n,e};nt.createRef=function(){return{current:null}};nt.forwardRef=function(n){return{$$typeof:KT,render:n}};nt.isValidElement=zg;nt.lazy=function(n){return{$$typeof:JT,_payload:{_status:-1,_result:n},_init:i1}};nt.memo=function(n,e){return{$$typeof:QT,type:n,compare:e===void 0?null:e}};nt.startTransition=function(n){var e=Af.transition;Af.transition={};try{n()}finally{Af.transition=e}};nt.unstable_act=MS;nt.useCallback=function(n,e){return ui.current.useCallback(n,e)};nt.useContext=function(n){return ui.current.useContext(n)};nt.useDebugValue=function(){};nt.useDeferredValue=function(n){return ui.current.useDeferredValue(n)};nt.useEffect=function(n,e){return ui.current.useEffect(n,e)};nt.useId=function(){return ui.current.useId()};nt.useImperativeHandle=function(n,e,t){return ui.current.useImperativeHandle(n,e,t)};nt.useInsertionEffect=function(n,e){return ui.current.useInsertionEffect(n,e)};nt.useLayoutEffect=function(n,e){return ui.current.useLayoutEffect(n,e)};nt.useMemo=function(n,e){return ui.current.useMemo(n,e)};nt.useReducer=function(n,e,t){return ui.current.useReducer(n,e,t)};nt.useRef=function(n){return ui.current.useRef(n)};nt.useState=function(n){return ui.current.useState(n)};nt.useSyncExternalStore=function(n,e,t){return ui.current.useSyncExternalStore(n,e,t)};nt.useTransition=function(){return ui.current.useTransition()};nt.version="18.3.1";pS.exports=nt;var ze=pS.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var s1=ze,o1=Symbol.for("react.element"),a1=Symbol.for("react.fragment"),l1=Object.prototype.hasOwnProperty,u1=s1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c1={key:!0,ref:!0,__self:!0,__source:!0};function ES(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)l1.call(e,i)&&!c1.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:o1,type:n,key:s,ref:o,props:r,_owner:u1.current}}$d.Fragment=a1;$d.jsx=ES;$d.jsxs=ES;hS.exports=$d;var P=hS.exports,TS={exports:{}},Xi={},wS={exports:{}},AS={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(B,k){var C=B.length;B.push(k);e:for(;0<C;){var Z=C-1>>>1,ce=B[Z];if(0<r(ce,k))B[Z]=k,B[C]=ce,C=Z;else break e}}function t(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var k=B[0],C=B.pop();if(C!==k){B[0]=C;e:for(var Z=0,ce=B.length,De=ce>>>1;Z<De;){var q=2*(Z+1)-1,ue=B[q],oe=q+1,fe=B[oe];if(0>r(ue,C))oe<ce&&0>r(fe,ue)?(B[Z]=fe,B[oe]=C,Z=oe):(B[Z]=ue,B[q]=C,Z=q);else if(oe<ce&&0>r(fe,C))B[Z]=fe,B[oe]=C,Z=oe;else break e}}return k}function r(B,k){var C=B.sortIndex-k.sortIndex;return C!==0?C:B.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,d=!1,g=!1,x=!1,m=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(B){for(var k=t(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=B)i(u),k.sortIndex=k.expirationTime,e(l,k);else break;k=t(u)}}function S(B){if(x=!1,y(B),!g)if(t(l)!==null)g=!0,$(E);else{var k=t(u);k!==null&&F(S,k.startTime-B)}}function E(B,k){g=!1,x&&(x=!1,p(M),M=-1),d=!0;var C=f;try{for(y(k),h=t(l);h!==null&&(!(h.expirationTime>k)||B&&!I());){var Z=h.callback;if(typeof Z=="function"){h.callback=null,f=h.priorityLevel;var ce=Z(h.expirationTime<=k);k=n.unstable_now(),typeof ce=="function"?h.callback=ce:h===t(l)&&i(l),y(k)}else i(l);h=t(l)}if(h!==null)var De=!0;else{var q=t(u);q!==null&&F(S,q.startTime-k),De=!1}return De}finally{h=null,f=C,d=!1}}var T=!1,_=null,M=-1,D=5,R=-1;function I(){return!(n.unstable_now()-R<D)}function U(){if(_!==null){var B=n.unstable_now();R=B;var k=!0;try{k=_(!0,B)}finally{k?W():(T=!1,_=null)}}else T=!1}var W;if(typeof v=="function")W=function(){v(U)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,H=L.port2;L.port1.onmessage=U,W=function(){H.postMessage(null)}}else W=function(){m(U,0)};function $(B){_=B,T||(T=!0,W())}function F(B,k){M=m(function(){B(n.unstable_now())},k)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(B){B.callback=null},n.unstable_continueExecution=function(){g||d||(g=!0,$(E))},n.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<B?Math.floor(1e3/B):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(B){switch(f){case 1:case 2:case 3:var k=3;break;default:k=f}var C=f;f=k;try{return B()}finally{f=C}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(B,k){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var C=f;f=B;try{return k()}finally{f=C}},n.unstable_scheduleCallback=function(B,k,C){var Z=n.unstable_now();switch(typeof C=="object"&&C!==null?(C=C.delay,C=typeof C=="number"&&0<C?Z+C:Z):C=Z,B){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=C+ce,B={id:c++,callback:k,priorityLevel:B,startTime:C,expirationTime:ce,sortIndex:-1},C>Z?(B.sortIndex=C,e(u,B),t(l)===null&&B===t(u)&&(x?(p(M),M=-1):x=!0,F(S,C-Z))):(B.sortIndex=ce,e(l,B),g||d||(g=!0,$(E))),B},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(B){var k=f;return function(){var C=f;f=k;try{return B.apply(this,arguments)}finally{f=C}}}})(AS);wS.exports=AS;var f1=wS.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d1=ze,Gi=f1;function ge(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var RS=new Set,Pu={};function sa(n,e){ll(n,e),ll(n+"Capture",e)}function ll(n,e){for(Pu[n]=e,n=0;n<e.length;n++)RS.add(e[n])}var gs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lp=Object.prototype.hasOwnProperty,h1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,A0={},R0={};function p1(n){return Lp.call(R0,n)?!0:Lp.call(A0,n)?!1:h1.test(n)?R0[n]=!0:(A0[n]=!0,!1)}function m1(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function g1(n,e,t,i){if(e===null||typeof e>"u"||m1(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function ci(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Un={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Un[n]=new ci(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Un[e]=new ci(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Un[n]=new ci(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Un[n]=new ci(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Un[n]=new ci(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Un[n]=new ci(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Un[n]=new ci(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Un[n]=new ci(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Un[n]=new ci(n,5,!1,n.toLowerCase(),null,!1,!1)});var Hg=/[\-:]([a-z])/g;function Gg(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Hg,Gg);Un[e]=new ci(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Hg,Gg);Un[e]=new ci(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Hg,Gg);Un[e]=new ci(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Un[n]=new ci(n,1,!1,n.toLowerCase(),null,!1,!1)});Un.xlinkHref=new ci("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Un[n]=new ci(n,1,!1,n.toLowerCase(),null,!0,!0)});function Vg(n,e,t,i){var r=Un.hasOwnProperty(e)?Un[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(g1(e,t,r,i)&&(t=null),i||r===null?p1(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Es=d1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ec=Symbol.for("react.element"),Da=Symbol.for("react.portal"),La=Symbol.for("react.fragment"),Wg=Symbol.for("react.strict_mode"),Np=Symbol.for("react.profiler"),CS=Symbol.for("react.provider"),bS=Symbol.for("react.context"),Xg=Symbol.for("react.forward_ref"),Ip=Symbol.for("react.suspense"),Up=Symbol.for("react.suspense_list"),Yg=Symbol.for("react.memo"),Ns=Symbol.for("react.lazy"),PS=Symbol.for("react.offscreen"),C0=Symbol.iterator;function Il(n){return n===null||typeof n!="object"?null:(n=C0&&n[C0]||n["@@iterator"],typeof n=="function"?n:null)}var Yt=Object.assign,vh;function Kl(n){if(vh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);vh=e&&e[1]||""}return`
`+vh+n}var xh=!1;function Sh(n,e){if(!n||xh)return"";xh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{xh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Kl(n):""}function _1(n){switch(n.tag){case 5:return Kl(n.type);case 16:return Kl("Lazy");case 13:return Kl("Suspense");case 19:return Kl("SuspenseList");case 0:case 2:case 15:return n=Sh(n.type,!1),n;case 11:return n=Sh(n.type.render,!1),n;case 1:return n=Sh(n.type,!0),n;default:return""}}function Op(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case La:return"Fragment";case Da:return"Portal";case Np:return"Profiler";case Wg:return"StrictMode";case Ip:return"Suspense";case Up:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case bS:return(n.displayName||"Context")+".Consumer";case CS:return(n._context.displayName||"Context")+".Provider";case Xg:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Yg:return e=n.displayName||null,e!==null?e:Op(n.type)||"Memo";case Ns:e=n._payload,n=n._init;try{return Op(n(e))}catch{}}return null}function v1(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Op(e);case 8:return e===Wg?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function lo(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function DS(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function x1(n){var e=DS(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Tc(n){n._valueTracker||(n._valueTracker=x1(n))}function LS(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=DS(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function ed(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Fp(n,e){var t=e.checked;return Yt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function b0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=lo(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function NS(n,e){e=e.checked,e!=null&&Vg(n,"checked",e,!1)}function kp(n,e){NS(n,e);var t=lo(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Bp(n,e.type,t):e.hasOwnProperty("defaultValue")&&Bp(n,e.type,lo(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function P0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Bp(n,e,t){(e!=="number"||ed(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Zl=Array.isArray;function Ya(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+lo(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function zp(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ge(91));return Yt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function D0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ge(92));if(Zl(t)){if(1<t.length)throw Error(ge(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:lo(t)}}function IS(n,e){var t=lo(e.value),i=lo(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function L0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function US(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Hp(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?US(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var wc,OS=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(wc=wc||document.createElement("div"),wc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=wc.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Du(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var uu={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},S1=["Webkit","ms","Moz","O"];Object.keys(uu).forEach(function(n){S1.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),uu[e]=uu[n]})});function FS(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||uu.hasOwnProperty(n)&&uu[n]?(""+e).trim():e+"px"}function kS(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=FS(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var y1=Yt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Gp(n,e){if(e){if(y1[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ge(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ge(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ge(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ge(62))}}function Vp(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Wp=null;function $g(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Xp=null,$a=null,qa=null;function N0(n){if(n=dc(n)){if(typeof Xp!="function")throw Error(ge(280));var e=n.stateNode;e&&(e=Qd(e),Xp(n.stateNode,n.type,e))}}function BS(n){$a?qa?qa.push(n):qa=[n]:$a=n}function zS(){if($a){var n=$a,e=qa;if(qa=$a=null,N0(n),e)for(n=0;n<e.length;n++)N0(e[n])}}function HS(n,e){return n(e)}function GS(){}var yh=!1;function VS(n,e,t){if(yh)return n(e,t);yh=!0;try{return HS(n,e,t)}finally{yh=!1,($a!==null||qa!==null)&&(GS(),zS())}}function Lu(n,e){var t=n.stateNode;if(t===null)return null;var i=Qd(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ge(231,e,typeof t));return t}var Yp=!1;if(gs)try{var Ul={};Object.defineProperty(Ul,"passive",{get:function(){Yp=!0}}),window.addEventListener("test",Ul,Ul),window.removeEventListener("test",Ul,Ul)}catch{Yp=!1}function M1(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var cu=!1,td=null,nd=!1,$p=null,E1={onError:function(n){cu=!0,td=n}};function T1(n,e,t,i,r,s,o,a,l){cu=!1,td=null,M1.apply(E1,arguments)}function w1(n,e,t,i,r,s,o,a,l){if(T1.apply(this,arguments),cu){if(cu){var u=td;cu=!1,td=null}else throw Error(ge(198));nd||(nd=!0,$p=u)}}function oa(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function WS(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function I0(n){if(oa(n)!==n)throw Error(ge(188))}function A1(n){var e=n.alternate;if(!e){if(e=oa(n),e===null)throw Error(ge(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return I0(r),n;if(s===i)return I0(r),e;s=s.sibling}throw Error(ge(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(ge(189))}}if(t.alternate!==i)throw Error(ge(190))}if(t.tag!==3)throw Error(ge(188));return t.stateNode.current===t?n:e}function XS(n){return n=A1(n),n!==null?YS(n):null}function YS(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=YS(n);if(e!==null)return e;n=n.sibling}return null}var $S=Gi.unstable_scheduleCallback,U0=Gi.unstable_cancelCallback,R1=Gi.unstable_shouldYield,C1=Gi.unstable_requestPaint,nn=Gi.unstable_now,b1=Gi.unstable_getCurrentPriorityLevel,qg=Gi.unstable_ImmediatePriority,qS=Gi.unstable_UserBlockingPriority,id=Gi.unstable_NormalPriority,P1=Gi.unstable_LowPriority,jS=Gi.unstable_IdlePriority,qd=null,zr=null;function D1(n){if(zr&&typeof zr.onCommitFiberRoot=="function")try{zr.onCommitFiberRoot(qd,n,void 0,(n.current.flags&128)===128)}catch{}}var yr=Math.clz32?Math.clz32:I1,L1=Math.log,N1=Math.LN2;function I1(n){return n>>>=0,n===0?32:31-(L1(n)/N1|0)|0}var Ac=64,Rc=4194304;function Ql(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function rd(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Ql(a):(s&=o,s!==0&&(i=Ql(s)))}else o=t&~r,o!==0?i=Ql(o):s!==0&&(i=Ql(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-yr(e),r=1<<t,i|=n[t],e&=~r;return i}function U1(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function O1(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-yr(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=U1(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function qp(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function KS(){var n=Ac;return Ac<<=1,!(Ac&4194240)&&(Ac=64),n}function Mh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function cc(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-yr(e),n[e]=t}function F1(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-yr(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function jg(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-yr(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var wt=0;function ZS(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var QS,Kg,JS,ey,ty,jp=!1,Cc=[],qs=null,js=null,Ks=null,Nu=new Map,Iu=new Map,Os=[],k1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function O0(n,e){switch(n){case"focusin":case"focusout":qs=null;break;case"dragenter":case"dragleave":js=null;break;case"mouseover":case"mouseout":Ks=null;break;case"pointerover":case"pointerout":Nu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Iu.delete(e.pointerId)}}function Ol(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=dc(e),e!==null&&Kg(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function B1(n,e,t,i,r){switch(e){case"focusin":return qs=Ol(qs,n,e,t,i,r),!0;case"dragenter":return js=Ol(js,n,e,t,i,r),!0;case"mouseover":return Ks=Ol(Ks,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Nu.set(s,Ol(Nu.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Iu.set(s,Ol(Iu.get(s)||null,n,e,t,i,r)),!0}return!1}function ny(n){var e=No(n.target);if(e!==null){var t=oa(e);if(t!==null){if(e=t.tag,e===13){if(e=WS(t),e!==null){n.blockedOn=e,ty(n.priority,function(){JS(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Rf(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Kp(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Wp=i,t.target.dispatchEvent(i),Wp=null}else return e=dc(t),e!==null&&Kg(e),n.blockedOn=t,!1;e.shift()}return!0}function F0(n,e,t){Rf(n)&&t.delete(e)}function z1(){jp=!1,qs!==null&&Rf(qs)&&(qs=null),js!==null&&Rf(js)&&(js=null),Ks!==null&&Rf(Ks)&&(Ks=null),Nu.forEach(F0),Iu.forEach(F0)}function Fl(n,e){n.blockedOn===e&&(n.blockedOn=null,jp||(jp=!0,Gi.unstable_scheduleCallback(Gi.unstable_NormalPriority,z1)))}function Uu(n){function e(r){return Fl(r,n)}if(0<Cc.length){Fl(Cc[0],n);for(var t=1;t<Cc.length;t++){var i=Cc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(qs!==null&&Fl(qs,n),js!==null&&Fl(js,n),Ks!==null&&Fl(Ks,n),Nu.forEach(e),Iu.forEach(e),t=0;t<Os.length;t++)i=Os[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Os.length&&(t=Os[0],t.blockedOn===null);)ny(t),t.blockedOn===null&&Os.shift()}var ja=Es.ReactCurrentBatchConfig,sd=!0;function H1(n,e,t,i){var r=wt,s=ja.transition;ja.transition=null;try{wt=1,Zg(n,e,t,i)}finally{wt=r,ja.transition=s}}function G1(n,e,t,i){var r=wt,s=ja.transition;ja.transition=null;try{wt=4,Zg(n,e,t,i)}finally{wt=r,ja.transition=s}}function Zg(n,e,t,i){if(sd){var r=Kp(n,e,t,i);if(r===null)Lh(n,e,i,od,t),O0(n,i);else if(B1(r,n,e,t,i))i.stopPropagation();else if(O0(n,i),e&4&&-1<k1.indexOf(n)){for(;r!==null;){var s=dc(r);if(s!==null&&QS(s),s=Kp(n,e,t,i),s===null&&Lh(n,e,i,od,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Lh(n,e,i,null,t)}}var od=null;function Kp(n,e,t,i){if(od=null,n=$g(i),n=No(n),n!==null)if(e=oa(n),e===null)n=null;else if(t=e.tag,t===13){if(n=WS(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return od=n,null}function iy(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(b1()){case qg:return 1;case qS:return 4;case id:case P1:return 16;case jS:return 536870912;default:return 16}default:return 16}}var Bs=null,Qg=null,Cf=null;function ry(){if(Cf)return Cf;var n,e=Qg,t=e.length,i,r="value"in Bs?Bs.value:Bs.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Cf=r.slice(n,1<i?1-i:void 0)}function bf(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function bc(){return!0}function k0(){return!1}function Yi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?bc:k0,this.isPropagationStopped=k0,this}return Yt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=bc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=bc)},persist:function(){},isPersistent:bc}),e}var Al={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jg=Yi(Al),fc=Yt({},Al,{view:0,detail:0}),V1=Yi(fc),Eh,Th,kl,jd=Yt({},fc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:e_,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==kl&&(kl&&n.type==="mousemove"?(Eh=n.screenX-kl.screenX,Th=n.screenY-kl.screenY):Th=Eh=0,kl=n),Eh)},movementY:function(n){return"movementY"in n?n.movementY:Th}}),B0=Yi(jd),W1=Yt({},jd,{dataTransfer:0}),X1=Yi(W1),Y1=Yt({},fc,{relatedTarget:0}),wh=Yi(Y1),$1=Yt({},Al,{animationName:0,elapsedTime:0,pseudoElement:0}),q1=Yi($1),j1=Yt({},Al,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),K1=Yi(j1),Z1=Yt({},Al,{data:0}),z0=Yi(Z1),Q1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},J1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ew={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function tw(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=ew[n])?!!e[n]:!1}function e_(){return tw}var nw=Yt({},fc,{key:function(n){if(n.key){var e=Q1[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=bf(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?J1[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:e_,charCode:function(n){return n.type==="keypress"?bf(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?bf(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),iw=Yi(nw),rw=Yt({},jd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),H0=Yi(rw),sw=Yt({},fc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:e_}),ow=Yi(sw),aw=Yt({},Al,{propertyName:0,elapsedTime:0,pseudoElement:0}),lw=Yi(aw),uw=Yt({},jd,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),cw=Yi(uw),fw=[9,13,27,32],t_=gs&&"CompositionEvent"in window,fu=null;gs&&"documentMode"in document&&(fu=document.documentMode);var dw=gs&&"TextEvent"in window&&!fu,sy=gs&&(!t_||fu&&8<fu&&11>=fu),G0=" ",V0=!1;function oy(n,e){switch(n){case"keyup":return fw.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ay(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Na=!1;function hw(n,e){switch(n){case"compositionend":return ay(e);case"keypress":return e.which!==32?null:(V0=!0,G0);case"textInput":return n=e.data,n===G0&&V0?null:n;default:return null}}function pw(n,e){if(Na)return n==="compositionend"||!t_&&oy(n,e)?(n=ry(),Cf=Qg=Bs=null,Na=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return sy&&e.locale!=="ko"?null:e.data;default:return null}}var mw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function W0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!mw[n.type]:e==="textarea"}function ly(n,e,t,i){BS(i),e=ad(e,"onChange"),0<e.length&&(t=new Jg("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var du=null,Ou=null;function gw(n){xy(n,0)}function Kd(n){var e=Oa(n);if(LS(e))return n}function _w(n,e){if(n==="change")return e}var uy=!1;if(gs){var Ah;if(gs){var Rh="oninput"in document;if(!Rh){var X0=document.createElement("div");X0.setAttribute("oninput","return;"),Rh=typeof X0.oninput=="function"}Ah=Rh}else Ah=!1;uy=Ah&&(!document.documentMode||9<document.documentMode)}function Y0(){du&&(du.detachEvent("onpropertychange",cy),Ou=du=null)}function cy(n){if(n.propertyName==="value"&&Kd(Ou)){var e=[];ly(e,Ou,n,$g(n)),VS(gw,e)}}function vw(n,e,t){n==="focusin"?(Y0(),du=e,Ou=t,du.attachEvent("onpropertychange",cy)):n==="focusout"&&Y0()}function xw(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Kd(Ou)}function Sw(n,e){if(n==="click")return Kd(e)}function yw(n,e){if(n==="input"||n==="change")return Kd(e)}function Mw(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Er=typeof Object.is=="function"?Object.is:Mw;function Fu(n,e){if(Er(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Lp.call(e,r)||!Er(n[r],e[r]))return!1}return!0}function $0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function q0(n,e){var t=$0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=$0(t)}}function fy(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?fy(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function dy(){for(var n=window,e=ed();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=ed(n.document)}return e}function n_(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function Ew(n){var e=dy(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&fy(t.ownerDocument.documentElement,t)){if(i!==null&&n_(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=q0(t,s);var o=q0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Tw=gs&&"documentMode"in document&&11>=document.documentMode,Ia=null,Zp=null,hu=null,Qp=!1;function j0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Qp||Ia==null||Ia!==ed(i)||(i=Ia,"selectionStart"in i&&n_(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),hu&&Fu(hu,i)||(hu=i,i=ad(Zp,"onSelect"),0<i.length&&(e=new Jg("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ia)))}function Pc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ua={animationend:Pc("Animation","AnimationEnd"),animationiteration:Pc("Animation","AnimationIteration"),animationstart:Pc("Animation","AnimationStart"),transitionend:Pc("Transition","TransitionEnd")},Ch={},hy={};gs&&(hy=document.createElement("div").style,"AnimationEvent"in window||(delete Ua.animationend.animation,delete Ua.animationiteration.animation,delete Ua.animationstart.animation),"TransitionEvent"in window||delete Ua.transitionend.transition);function Zd(n){if(Ch[n])return Ch[n];if(!Ua[n])return n;var e=Ua[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in hy)return Ch[n]=e[t];return n}var py=Zd("animationend"),my=Zd("animationiteration"),gy=Zd("animationstart"),_y=Zd("transitionend"),vy=new Map,K0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function go(n,e){vy.set(n,e),sa(e,[n])}for(var bh=0;bh<K0.length;bh++){var Ph=K0[bh],ww=Ph.toLowerCase(),Aw=Ph[0].toUpperCase()+Ph.slice(1);go(ww,"on"+Aw)}go(py,"onAnimationEnd");go(my,"onAnimationIteration");go(gy,"onAnimationStart");go("dblclick","onDoubleClick");go("focusin","onFocus");go("focusout","onBlur");go(_y,"onTransitionEnd");ll("onMouseEnter",["mouseout","mouseover"]);ll("onMouseLeave",["mouseout","mouseover"]);ll("onPointerEnter",["pointerout","pointerover"]);ll("onPointerLeave",["pointerout","pointerover"]);sa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));sa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));sa("onBeforeInput",["compositionend","keypress","textInput","paste"]);sa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));sa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));sa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Jl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rw=new Set("cancel close invalid load scroll toggle".split(" ").concat(Jl));function Z0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,w1(i,e,void 0,n),n.currentTarget=null}function xy(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Z0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Z0(r,a,u),s=l}}}if(nd)throw n=$p,nd=!1,$p=null,n}function It(n,e){var t=e[im];t===void 0&&(t=e[im]=new Set);var i=n+"__bubble";t.has(i)||(Sy(e,n,2,!1),t.add(i))}function Dh(n,e,t){var i=0;e&&(i|=4),Sy(t,n,i,e)}var Dc="_reactListening"+Math.random().toString(36).slice(2);function ku(n){if(!n[Dc]){n[Dc]=!0,RS.forEach(function(t){t!=="selectionchange"&&(Rw.has(t)||Dh(t,!1,n),Dh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Dc]||(e[Dc]=!0,Dh("selectionchange",!1,e))}}function Sy(n,e,t,i){switch(iy(e)){case 1:var r=H1;break;case 4:r=G1;break;default:r=Zg}t=r.bind(null,e,t,n),r=void 0,!Yp||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Lh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=No(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}VS(function(){var u=s,c=$g(t),h=[];e:{var f=vy.get(n);if(f!==void 0){var d=Jg,g=n;switch(n){case"keypress":if(bf(t)===0)break e;case"keydown":case"keyup":d=iw;break;case"focusin":g="focus",d=wh;break;case"focusout":g="blur",d=wh;break;case"beforeblur":case"afterblur":d=wh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=B0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=X1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=ow;break;case py:case my:case gy:d=q1;break;case _y:d=lw;break;case"scroll":d=V1;break;case"wheel":d=cw;break;case"copy":case"cut":case"paste":d=K1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=H0}var x=(e&4)!==0,m=!x&&n==="scroll",p=x?f!==null?f+"Capture":null:f;x=[];for(var v=u,y;v!==null;){y=v;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,p!==null&&(S=Lu(v,p),S!=null&&x.push(Bu(v,S,y)))),m)break;v=v.return}0<x.length&&(f=new d(f,g,null,t,c),h.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",f&&t!==Wp&&(g=t.relatedTarget||t.fromElement)&&(No(g)||g[_s]))break e;if((d||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,d?(g=t.relatedTarget||t.toElement,d=u,g=g?No(g):null,g!==null&&(m=oa(g),g!==m||g.tag!==5&&g.tag!==6)&&(g=null)):(d=null,g=u),d!==g)){if(x=B0,S="onMouseLeave",p="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(x=H0,S="onPointerLeave",p="onPointerEnter",v="pointer"),m=d==null?f:Oa(d),y=g==null?f:Oa(g),f=new x(S,v+"leave",d,t,c),f.target=m,f.relatedTarget=y,S=null,No(c)===u&&(x=new x(p,v+"enter",g,t,c),x.target=y,x.relatedTarget=m,S=x),m=S,d&&g)t:{for(x=d,p=g,v=0,y=x;y;y=ca(y))v++;for(y=0,S=p;S;S=ca(S))y++;for(;0<v-y;)x=ca(x),v--;for(;0<y-v;)p=ca(p),y--;for(;v--;){if(x===p||p!==null&&x===p.alternate)break t;x=ca(x),p=ca(p)}x=null}else x=null;d!==null&&Q0(h,f,d,x,!1),g!==null&&m!==null&&Q0(h,m,g,x,!0)}}e:{if(f=u?Oa(u):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var E=_w;else if(W0(f))if(uy)E=yw;else{E=xw;var T=vw}else(d=f.nodeName)&&d.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=Sw);if(E&&(E=E(n,u))){ly(h,E,t,c);break e}T&&T(n,f,u),n==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&Bp(f,"number",f.value)}switch(T=u?Oa(u):window,n){case"focusin":(W0(T)||T.contentEditable==="true")&&(Ia=T,Zp=u,hu=null);break;case"focusout":hu=Zp=Ia=null;break;case"mousedown":Qp=!0;break;case"contextmenu":case"mouseup":case"dragend":Qp=!1,j0(h,t,c);break;case"selectionchange":if(Tw)break;case"keydown":case"keyup":j0(h,t,c)}var _;if(t_)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Na?oy(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(sy&&t.locale!=="ko"&&(Na||M!=="onCompositionStart"?M==="onCompositionEnd"&&Na&&(_=ry()):(Bs=c,Qg="value"in Bs?Bs.value:Bs.textContent,Na=!0)),T=ad(u,M),0<T.length&&(M=new z0(M,n,null,t,c),h.push({event:M,listeners:T}),_?M.data=_:(_=ay(t),_!==null&&(M.data=_)))),(_=dw?hw(n,t):pw(n,t))&&(u=ad(u,"onBeforeInput"),0<u.length&&(c=new z0("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=_))}xy(h,e)})}function Bu(n,e,t){return{instance:n,listener:e,currentTarget:t}}function ad(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Lu(n,t),s!=null&&i.unshift(Bu(n,s,r)),s=Lu(n,e),s!=null&&i.push(Bu(n,s,r))),n=n.return}return i}function ca(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Q0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Lu(t,s),l!=null&&o.unshift(Bu(t,l,a))):r||(l=Lu(t,s),l!=null&&o.push(Bu(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var Cw=/\r\n?/g,bw=/\u0000|\uFFFD/g;function J0(n){return(typeof n=="string"?n:""+n).replace(Cw,`
`).replace(bw,"")}function Lc(n,e,t){if(e=J0(e),J0(n)!==e&&t)throw Error(ge(425))}function ld(){}var Jp=null,em=null;function tm(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var nm=typeof setTimeout=="function"?setTimeout:void 0,Pw=typeof clearTimeout=="function"?clearTimeout:void 0,ev=typeof Promise=="function"?Promise:void 0,Dw=typeof queueMicrotask=="function"?queueMicrotask:typeof ev<"u"?function(n){return ev.resolve(null).then(n).catch(Lw)}:nm;function Lw(n){setTimeout(function(){throw n})}function Nh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Uu(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Uu(e)}function Zs(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function tv(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Rl=Math.random().toString(36).slice(2),Nr="__reactFiber$"+Rl,zu="__reactProps$"+Rl,_s="__reactContainer$"+Rl,im="__reactEvents$"+Rl,Nw="__reactListeners$"+Rl,Iw="__reactHandles$"+Rl;function No(n){var e=n[Nr];if(e)return e;for(var t=n.parentNode;t;){if(e=t[_s]||t[Nr]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=tv(n);n!==null;){if(t=n[Nr])return t;n=tv(n)}return e}n=t,t=n.parentNode}return null}function dc(n){return n=n[Nr]||n[_s],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Oa(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ge(33))}function Qd(n){return n[zu]||null}var rm=[],Fa=-1;function _o(n){return{current:n}}function Ut(n){0>Fa||(n.current=rm[Fa],rm[Fa]=null,Fa--)}function Nt(n,e){Fa++,rm[Fa]=n.current,n.current=e}var uo={},Kn=_o(uo),_i=_o(!1),$o=uo;function ul(n,e){var t=n.type.contextTypes;if(!t)return uo;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function vi(n){return n=n.childContextTypes,n!=null}function ud(){Ut(_i),Ut(Kn)}function nv(n,e,t){if(Kn.current!==uo)throw Error(ge(168));Nt(Kn,e),Nt(_i,t)}function yy(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ge(108,v1(n)||"Unknown",r));return Yt({},t,i)}function cd(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||uo,$o=Kn.current,Nt(Kn,n),Nt(_i,_i.current),!0}function iv(n,e,t){var i=n.stateNode;if(!i)throw Error(ge(169));t?(n=yy(n,e,$o),i.__reactInternalMemoizedMergedChildContext=n,Ut(_i),Ut(Kn),Nt(Kn,n)):Ut(_i),Nt(_i,t)}var ts=null,Jd=!1,Ih=!1;function My(n){ts===null?ts=[n]:ts.push(n)}function Uw(n){Jd=!0,My(n)}function vo(){if(!Ih&&ts!==null){Ih=!0;var n=0,e=wt;try{var t=ts;for(wt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}ts=null,Jd=!1}catch(r){throw ts!==null&&(ts=ts.slice(n+1)),$S(qg,vo),r}finally{wt=e,Ih=!1}}return null}var ka=[],Ba=0,fd=null,dd=0,Zi=[],Qi=0,qo=null,as=1,ls="";function Co(n,e){ka[Ba++]=dd,ka[Ba++]=fd,fd=n,dd=e}function Ey(n,e,t){Zi[Qi++]=as,Zi[Qi++]=ls,Zi[Qi++]=qo,qo=n;var i=as;n=ls;var r=32-yr(i)-1;i&=~(1<<r),t+=1;var s=32-yr(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,as=1<<32-yr(e)+r|t<<r|i,ls=s+n}else as=1<<s|t<<r|i,ls=n}function i_(n){n.return!==null&&(Co(n,1),Ey(n,1,0))}function r_(n){for(;n===fd;)fd=ka[--Ba],ka[Ba]=null,dd=ka[--Ba],ka[Ba]=null;for(;n===qo;)qo=Zi[--Qi],Zi[Qi]=null,ls=Zi[--Qi],Zi[Qi]=null,as=Zi[--Qi],Zi[Qi]=null}var zi=null,Fi=null,kt=!1,_r=null;function Ty(n,e){var t=nr(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function rv(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,zi=n,Fi=Zs(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,zi=n,Fi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=qo!==null?{id:as,overflow:ls}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=nr(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,zi=n,Fi=null,!0):!1;default:return!1}}function sm(n){return(n.mode&1)!==0&&(n.flags&128)===0}function om(n){if(kt){var e=Fi;if(e){var t=e;if(!rv(n,e)){if(sm(n))throw Error(ge(418));e=Zs(t.nextSibling);var i=zi;e&&rv(n,e)?Ty(i,t):(n.flags=n.flags&-4097|2,kt=!1,zi=n)}}else{if(sm(n))throw Error(ge(418));n.flags=n.flags&-4097|2,kt=!1,zi=n}}}function sv(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;zi=n}function Nc(n){if(n!==zi)return!1;if(!kt)return sv(n),kt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!tm(n.type,n.memoizedProps)),e&&(e=Fi)){if(sm(n))throw wy(),Error(ge(418));for(;e;)Ty(n,e),e=Zs(e.nextSibling)}if(sv(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ge(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Fi=Zs(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Fi=null}}else Fi=zi?Zs(n.stateNode.nextSibling):null;return!0}function wy(){for(var n=Fi;n;)n=Zs(n.nextSibling)}function cl(){Fi=zi=null,kt=!1}function s_(n){_r===null?_r=[n]:_r.push(n)}var Ow=Es.ReactCurrentBatchConfig;function Bl(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ge(309));var i=t.stateNode}if(!i)throw Error(ge(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(ge(284));if(!t._owner)throw Error(ge(290,n))}return n}function Ic(n,e){throw n=Object.prototype.toString.call(e),Error(ge(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function ov(n){var e=n._init;return e(n._payload)}function Ay(n){function e(p,v){if(n){var y=p.deletions;y===null?(p.deletions=[v],p.flags|=16):y.push(v)}}function t(p,v){if(!n)return null;for(;v!==null;)e(p,v),v=v.sibling;return null}function i(p,v){for(p=new Map;v!==null;)v.key!==null?p.set(v.key,v):p.set(v.index,v),v=v.sibling;return p}function r(p,v){return p=to(p,v),p.index=0,p.sibling=null,p}function s(p,v,y){return p.index=y,n?(y=p.alternate,y!==null?(y=y.index,y<v?(p.flags|=2,v):y):(p.flags|=2,v)):(p.flags|=1048576,v)}function o(p){return n&&p.alternate===null&&(p.flags|=2),p}function a(p,v,y,S){return v===null||v.tag!==6?(v=Hh(y,p.mode,S),v.return=p,v):(v=r(v,y),v.return=p,v)}function l(p,v,y,S){var E=y.type;return E===La?c(p,v,y.props.children,S,y.key):v!==null&&(v.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ns&&ov(E)===v.type)?(S=r(v,y.props),S.ref=Bl(p,v,y),S.return=p,S):(S=Of(y.type,y.key,y.props,null,p.mode,S),S.ref=Bl(p,v,y),S.return=p,S)}function u(p,v,y,S){return v===null||v.tag!==4||v.stateNode.containerInfo!==y.containerInfo||v.stateNode.implementation!==y.implementation?(v=Gh(y,p.mode,S),v.return=p,v):(v=r(v,y.children||[]),v.return=p,v)}function c(p,v,y,S,E){return v===null||v.tag!==7?(v=Bo(y,p.mode,S,E),v.return=p,v):(v=r(v,y),v.return=p,v)}function h(p,v,y){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Hh(""+v,p.mode,y),v.return=p,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Ec:return y=Of(v.type,v.key,v.props,null,p.mode,y),y.ref=Bl(p,null,v),y.return=p,y;case Da:return v=Gh(v,p.mode,y),v.return=p,v;case Ns:var S=v._init;return h(p,S(v._payload),y)}if(Zl(v)||Il(v))return v=Bo(v,p.mode,y,null),v.return=p,v;Ic(p,v)}return null}function f(p,v,y,S){var E=v!==null?v.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:a(p,v,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ec:return y.key===E?l(p,v,y,S):null;case Da:return y.key===E?u(p,v,y,S):null;case Ns:return E=y._init,f(p,v,E(y._payload),S)}if(Zl(y)||Il(y))return E!==null?null:c(p,v,y,S,null);Ic(p,y)}return null}function d(p,v,y,S,E){if(typeof S=="string"&&S!==""||typeof S=="number")return p=p.get(y)||null,a(v,p,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Ec:return p=p.get(S.key===null?y:S.key)||null,l(v,p,S,E);case Da:return p=p.get(S.key===null?y:S.key)||null,u(v,p,S,E);case Ns:var T=S._init;return d(p,v,y,T(S._payload),E)}if(Zl(S)||Il(S))return p=p.get(y)||null,c(v,p,S,E,null);Ic(v,S)}return null}function g(p,v,y,S){for(var E=null,T=null,_=v,M=v=0,D=null;_!==null&&M<y.length;M++){_.index>M?(D=_,_=null):D=_.sibling;var R=f(p,_,y[M],S);if(R===null){_===null&&(_=D);break}n&&_&&R.alternate===null&&e(p,_),v=s(R,v,M),T===null?E=R:T.sibling=R,T=R,_=D}if(M===y.length)return t(p,_),kt&&Co(p,M),E;if(_===null){for(;M<y.length;M++)_=h(p,y[M],S),_!==null&&(v=s(_,v,M),T===null?E=_:T.sibling=_,T=_);return kt&&Co(p,M),E}for(_=i(p,_);M<y.length;M++)D=d(_,p,M,y[M],S),D!==null&&(n&&D.alternate!==null&&_.delete(D.key===null?M:D.key),v=s(D,v,M),T===null?E=D:T.sibling=D,T=D);return n&&_.forEach(function(I){return e(p,I)}),kt&&Co(p,M),E}function x(p,v,y,S){var E=Il(y);if(typeof E!="function")throw Error(ge(150));if(y=E.call(y),y==null)throw Error(ge(151));for(var T=E=null,_=v,M=v=0,D=null,R=y.next();_!==null&&!R.done;M++,R=y.next()){_.index>M?(D=_,_=null):D=_.sibling;var I=f(p,_,R.value,S);if(I===null){_===null&&(_=D);break}n&&_&&I.alternate===null&&e(p,_),v=s(I,v,M),T===null?E=I:T.sibling=I,T=I,_=D}if(R.done)return t(p,_),kt&&Co(p,M),E;if(_===null){for(;!R.done;M++,R=y.next())R=h(p,R.value,S),R!==null&&(v=s(R,v,M),T===null?E=R:T.sibling=R,T=R);return kt&&Co(p,M),E}for(_=i(p,_);!R.done;M++,R=y.next())R=d(_,p,M,R.value,S),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?M:R.key),v=s(R,v,M),T===null?E=R:T.sibling=R,T=R);return n&&_.forEach(function(U){return e(p,U)}),kt&&Co(p,M),E}function m(p,v,y,S){if(typeof y=="object"&&y!==null&&y.type===La&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Ec:e:{for(var E=y.key,T=v;T!==null;){if(T.key===E){if(E=y.type,E===La){if(T.tag===7){t(p,T.sibling),v=r(T,y.props.children),v.return=p,p=v;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ns&&ov(E)===T.type){t(p,T.sibling),v=r(T,y.props),v.ref=Bl(p,T,y),v.return=p,p=v;break e}t(p,T);break}else e(p,T);T=T.sibling}y.type===La?(v=Bo(y.props.children,p.mode,S,y.key),v.return=p,p=v):(S=Of(y.type,y.key,y.props,null,p.mode,S),S.ref=Bl(p,v,y),S.return=p,p=S)}return o(p);case Da:e:{for(T=y.key;v!==null;){if(v.key===T)if(v.tag===4&&v.stateNode.containerInfo===y.containerInfo&&v.stateNode.implementation===y.implementation){t(p,v.sibling),v=r(v,y.children||[]),v.return=p,p=v;break e}else{t(p,v);break}else e(p,v);v=v.sibling}v=Gh(y,p.mode,S),v.return=p,p=v}return o(p);case Ns:return T=y._init,m(p,v,T(y._payload),S)}if(Zl(y))return g(p,v,y,S);if(Il(y))return x(p,v,y,S);Ic(p,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,v!==null&&v.tag===6?(t(p,v.sibling),v=r(v,y),v.return=p,p=v):(t(p,v),v=Hh(y,p.mode,S),v.return=p,p=v),o(p)):t(p,v)}return m}var fl=Ay(!0),Ry=Ay(!1),hd=_o(null),pd=null,za=null,o_=null;function a_(){o_=za=pd=null}function l_(n){var e=hd.current;Ut(hd),n._currentValue=e}function am(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ka(n,e){pd=n,o_=za=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(mi=!0),n.firstContext=null)}function ar(n){var e=n._currentValue;if(o_!==n)if(n={context:n,memoizedValue:e,next:null},za===null){if(pd===null)throw Error(ge(308));za=n,pd.dependencies={lanes:0,firstContext:n}}else za=za.next=n;return e}var Io=null;function u_(n){Io===null?Io=[n]:Io.push(n)}function Cy(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,u_(e)):(t.next=r.next,r.next=t),e.interleaved=t,vs(n,i)}function vs(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Is=!1;function c_(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function by(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function fs(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Qs(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,dt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,vs(n,t)}return r=i.interleaved,r===null?(e.next=e,u_(i)):(e.next=r.next,r.next=e),i.interleaved=e,vs(n,t)}function Pf(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,jg(n,t)}}function av(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function md(n,e,t,i){var r=n.updateQueue;Is=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,d=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,x=a;switch(f=e,d=t,x.tag){case 1:if(g=x.payload,typeof g=="function"){h=g.call(d,h,f);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,f=typeof g=="function"?g.call(d,h,f):g,f==null)break e;h=Yt({},h,f);break e;case 2:Is=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else d={eventTime:d,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=d,l=h):c=c.next=d,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ko|=o,n.lanes=o,n.memoizedState=h}}function lv(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ge(191,r));r.call(i)}}}var hc={},Hr=_o(hc),Hu=_o(hc),Gu=_o(hc);function Uo(n){if(n===hc)throw Error(ge(174));return n}function f_(n,e){switch(Nt(Gu,e),Nt(Hu,n),Nt(Hr,hc),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Hp(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Hp(e,n)}Ut(Hr),Nt(Hr,e)}function dl(){Ut(Hr),Ut(Hu),Ut(Gu)}function Py(n){Uo(Gu.current);var e=Uo(Hr.current),t=Hp(e,n.type);e!==t&&(Nt(Hu,n),Nt(Hr,t))}function d_(n){Hu.current===n&&(Ut(Hr),Ut(Hu))}var Gt=_o(0);function gd(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Uh=[];function h_(){for(var n=0;n<Uh.length;n++)Uh[n]._workInProgressVersionPrimary=null;Uh.length=0}var Df=Es.ReactCurrentDispatcher,Oh=Es.ReactCurrentBatchConfig,jo=0,Xt=null,_n=null,An=null,_d=!1,pu=!1,Vu=0,Fw=0;function Bn(){throw Error(ge(321))}function p_(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Er(n[t],e[t]))return!1;return!0}function m_(n,e,t,i,r,s){if(jo=s,Xt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Df.current=n===null||n.memoizedState===null?Hw:Gw,n=t(i,r),pu){s=0;do{if(pu=!1,Vu=0,25<=s)throw Error(ge(301));s+=1,An=_n=null,e.updateQueue=null,Df.current=Vw,n=t(i,r)}while(pu)}if(Df.current=vd,e=_n!==null&&_n.next!==null,jo=0,An=_n=Xt=null,_d=!1,e)throw Error(ge(300));return n}function g_(){var n=Vu!==0;return Vu=0,n}function br(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return An===null?Xt.memoizedState=An=n:An=An.next=n,An}function lr(){if(_n===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=_n.next;var e=An===null?Xt.memoizedState:An.next;if(e!==null)An=e,_n=n;else{if(n===null)throw Error(ge(310));_n=n,n={memoizedState:_n.memoizedState,baseState:_n.baseState,baseQueue:_n.baseQueue,queue:_n.queue,next:null},An===null?Xt.memoizedState=An=n:An=An.next=n}return An}function Wu(n,e){return typeof e=="function"?e(n):e}function Fh(n){var e=lr(),t=e.queue;if(t===null)throw Error(ge(311));t.lastRenderedReducer=n;var i=_n,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((jo&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Xt.lanes|=c,Ko|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Er(i,e.memoizedState)||(mi=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Xt.lanes|=s,Ko|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function kh(n){var e=lr(),t=e.queue;if(t===null)throw Error(ge(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Er(s,e.memoizedState)||(mi=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Dy(){}function Ly(n,e){var t=Xt,i=lr(),r=e(),s=!Er(i.memoizedState,r);if(s&&(i.memoizedState=r,mi=!0),i=i.queue,__(Uy.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||An!==null&&An.memoizedState.tag&1){if(t.flags|=2048,Xu(9,Iy.bind(null,t,i,r,e),void 0,null),Rn===null)throw Error(ge(349));jo&30||Ny(t,e,r)}return r}function Ny(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Iy(n,e,t,i){e.value=t,e.getSnapshot=i,Oy(e)&&Fy(n)}function Uy(n,e,t){return t(function(){Oy(e)&&Fy(n)})}function Oy(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Er(n,t)}catch{return!0}}function Fy(n){var e=vs(n,1);e!==null&&Mr(e,n,1,-1)}function uv(n){var e=br();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Wu,lastRenderedState:n},e.queue=n,n=n.dispatch=zw.bind(null,Xt,n),[e.memoizedState,n]}function Xu(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function ky(){return lr().memoizedState}function Lf(n,e,t,i){var r=br();Xt.flags|=n,r.memoizedState=Xu(1|e,t,void 0,i===void 0?null:i)}function eh(n,e,t,i){var r=lr();i=i===void 0?null:i;var s=void 0;if(_n!==null){var o=_n.memoizedState;if(s=o.destroy,i!==null&&p_(i,o.deps)){r.memoizedState=Xu(e,t,s,i);return}}Xt.flags|=n,r.memoizedState=Xu(1|e,t,s,i)}function cv(n,e){return Lf(8390656,8,n,e)}function __(n,e){return eh(2048,8,n,e)}function By(n,e){return eh(4,2,n,e)}function zy(n,e){return eh(4,4,n,e)}function Hy(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Gy(n,e,t){return t=t!=null?t.concat([n]):null,eh(4,4,Hy.bind(null,e,n),t)}function v_(){}function Vy(n,e){var t=lr();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&p_(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Wy(n,e){var t=lr();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&p_(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Xy(n,e,t){return jo&21?(Er(t,e)||(t=KS(),Xt.lanes|=t,Ko|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,mi=!0),n.memoizedState=t)}function kw(n,e){var t=wt;wt=t!==0&&4>t?t:4,n(!0);var i=Oh.transition;Oh.transition={};try{n(!1),e()}finally{wt=t,Oh.transition=i}}function Yy(){return lr().memoizedState}function Bw(n,e,t){var i=eo(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},$y(n))qy(e,t);else if(t=Cy(n,e,t,i),t!==null){var r=oi();Mr(t,n,i,r),jy(t,e,i)}}function zw(n,e,t){var i=eo(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if($y(n))qy(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Er(a,o)){var l=e.interleaved;l===null?(r.next=r,u_(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Cy(n,e,r,i),t!==null&&(r=oi(),Mr(t,n,i,r),jy(t,e,i))}}function $y(n){var e=n.alternate;return n===Xt||e!==null&&e===Xt}function qy(n,e){pu=_d=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function jy(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,jg(n,t)}}var vd={readContext:ar,useCallback:Bn,useContext:Bn,useEffect:Bn,useImperativeHandle:Bn,useInsertionEffect:Bn,useLayoutEffect:Bn,useMemo:Bn,useReducer:Bn,useRef:Bn,useState:Bn,useDebugValue:Bn,useDeferredValue:Bn,useTransition:Bn,useMutableSource:Bn,useSyncExternalStore:Bn,useId:Bn,unstable_isNewReconciler:!1},Hw={readContext:ar,useCallback:function(n,e){return br().memoizedState=[n,e===void 0?null:e],n},useContext:ar,useEffect:cv,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Lf(4194308,4,Hy.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Lf(4194308,4,n,e)},useInsertionEffect:function(n,e){return Lf(4,2,n,e)},useMemo:function(n,e){var t=br();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=br();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=Bw.bind(null,Xt,n),[i.memoizedState,n]},useRef:function(n){var e=br();return n={current:n},e.memoizedState=n},useState:uv,useDebugValue:v_,useDeferredValue:function(n){return br().memoizedState=n},useTransition:function(){var n=uv(!1),e=n[0];return n=kw.bind(null,n[1]),br().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Xt,r=br();if(kt){if(t===void 0)throw Error(ge(407));t=t()}else{if(t=e(),Rn===null)throw Error(ge(349));jo&30||Ny(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,cv(Uy.bind(null,i,s,n),[n]),i.flags|=2048,Xu(9,Iy.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=br(),e=Rn.identifierPrefix;if(kt){var t=ls,i=as;t=(i&~(1<<32-yr(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Vu++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=Fw++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},Gw={readContext:ar,useCallback:Vy,useContext:ar,useEffect:__,useImperativeHandle:Gy,useInsertionEffect:By,useLayoutEffect:zy,useMemo:Wy,useReducer:Fh,useRef:ky,useState:function(){return Fh(Wu)},useDebugValue:v_,useDeferredValue:function(n){var e=lr();return Xy(e,_n.memoizedState,n)},useTransition:function(){var n=Fh(Wu)[0],e=lr().memoizedState;return[n,e]},useMutableSource:Dy,useSyncExternalStore:Ly,useId:Yy,unstable_isNewReconciler:!1},Vw={readContext:ar,useCallback:Vy,useContext:ar,useEffect:__,useImperativeHandle:Gy,useInsertionEffect:By,useLayoutEffect:zy,useMemo:Wy,useReducer:kh,useRef:ky,useState:function(){return kh(Wu)},useDebugValue:v_,useDeferredValue:function(n){var e=lr();return _n===null?e.memoizedState=n:Xy(e,_n.memoizedState,n)},useTransition:function(){var n=kh(Wu)[0],e=lr().memoizedState;return[n,e]},useMutableSource:Dy,useSyncExternalStore:Ly,useId:Yy,unstable_isNewReconciler:!1};function mr(n,e){if(n&&n.defaultProps){e=Yt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function lm(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Yt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var th={isMounted:function(n){return(n=n._reactInternals)?oa(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=oi(),r=eo(n),s=fs(i,r);s.payload=e,t!=null&&(s.callback=t),e=Qs(n,s,r),e!==null&&(Mr(e,n,r,i),Pf(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=oi(),r=eo(n),s=fs(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Qs(n,s,r),e!==null&&(Mr(e,n,r,i),Pf(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=oi(),i=eo(n),r=fs(t,i);r.tag=2,e!=null&&(r.callback=e),e=Qs(n,r,i),e!==null&&(Mr(e,n,i,t),Pf(e,n,i))}};function fv(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Fu(t,i)||!Fu(r,s):!0}function Ky(n,e,t){var i=!1,r=uo,s=e.contextType;return typeof s=="object"&&s!==null?s=ar(s):(r=vi(e)?$o:Kn.current,i=e.contextTypes,s=(i=i!=null)?ul(n,r):uo),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=th,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function dv(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&th.enqueueReplaceState(e,e.state,null)}function um(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},c_(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ar(s):(s=vi(e)?$o:Kn.current,r.context=ul(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(lm(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&th.enqueueReplaceState(r,r.state,null),md(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function hl(n,e){try{var t="",i=e;do t+=_1(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Bh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function cm(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var Ww=typeof WeakMap=="function"?WeakMap:Map;function Zy(n,e,t){t=fs(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Sd||(Sd=!0,Sm=i),cm(n,e)},t}function Qy(n,e,t){t=fs(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){cm(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){cm(n,e),typeof i!="function"&&(Js===null?Js=new Set([this]):Js.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function hv(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new Ww;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=rA.bind(null,n,e,t),e.then(n,n))}function pv(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function mv(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=fs(-1,1),e.tag=2,Qs(t,e,1))),t.lanes|=1),n)}var Xw=Es.ReactCurrentOwner,mi=!1;function ni(n,e,t,i){e.child=n===null?Ry(e,null,t,i):fl(e,n.child,t,i)}function gv(n,e,t,i,r){t=t.render;var s=e.ref;return Ka(e,r),i=m_(n,e,t,i,s,r),t=g_(),n!==null&&!mi?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,xs(n,e,r)):(kt&&t&&i_(e),e.flags|=1,ni(n,e,i,r),e.child)}function _v(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!A_(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Jy(n,e,s,i,r)):(n=Of(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Fu,t(o,i)&&n.ref===e.ref)return xs(n,e,r)}return e.flags|=1,n=to(s,i),n.ref=e.ref,n.return=e,e.child=n}function Jy(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Fu(s,i)&&n.ref===e.ref)if(mi=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(mi=!0);else return e.lanes=n.lanes,xs(n,e,r)}return fm(n,e,t,i,r)}function eM(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(Ga,Li),Li|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Nt(Ga,Li),Li|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Nt(Ga,Li),Li|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Nt(Ga,Li),Li|=i;return ni(n,e,r,t),e.child}function tM(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function fm(n,e,t,i,r){var s=vi(t)?$o:Kn.current;return s=ul(e,s),Ka(e,r),t=m_(n,e,t,i,s,r),i=g_(),n!==null&&!mi?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,xs(n,e,r)):(kt&&i&&i_(e),e.flags|=1,ni(n,e,t,r),e.child)}function vv(n,e,t,i,r){if(vi(t)){var s=!0;cd(e)}else s=!1;if(Ka(e,r),e.stateNode===null)Nf(n,e),Ky(e,t,i),um(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=ar(u):(u=vi(t)?$o:Kn.current,u=ul(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&dv(e,o,i,u),Is=!1;var f=e.memoizedState;o.state=f,md(e,i,o,r),l=e.memoizedState,a!==i||f!==l||_i.current||Is?(typeof c=="function"&&(lm(e,t,c,i),l=e.memoizedState),(a=Is||fv(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,by(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:mr(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=ar(l):(l=vi(t)?$o:Kn.current,l=ul(e,l));var d=t.getDerivedStateFromProps;(c=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&dv(e,o,i,l),Is=!1,f=e.memoizedState,o.state=f,md(e,i,o,r);var g=e.memoizedState;a!==h||f!==g||_i.current||Is?(typeof d=="function"&&(lm(e,t,d,i),g=e.memoizedState),(u=Is||fv(e,t,u,i,f,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return dm(n,e,t,i,s,r)}function dm(n,e,t,i,r,s){tM(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&iv(e,t,!1),xs(n,e,s);i=e.stateNode,Xw.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=fl(e,n.child,null,s),e.child=fl(e,null,a,s)):ni(n,e,a,s),e.memoizedState=i.state,r&&iv(e,t,!0),e.child}function nM(n){var e=n.stateNode;e.pendingContext?nv(n,e.pendingContext,e.pendingContext!==e.context):e.context&&nv(n,e.context,!1),f_(n,e.containerInfo)}function xv(n,e,t,i,r){return cl(),s_(r),e.flags|=256,ni(n,e,t,i),e.child}var hm={dehydrated:null,treeContext:null,retryLane:0};function pm(n){return{baseLanes:n,cachePool:null,transitions:null}}function iM(n,e,t){var i=e.pendingProps,r=Gt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Nt(Gt,r&1),n===null)return om(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=rh(o,i,0,null),n=Bo(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=pm(t),e.memoizedState=hm,n):x_(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return Yw(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=to(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=to(a,s):(s=Bo(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?pm(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=hm,i}return s=n.child,n=s.sibling,i=to(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function x_(n,e){return e=rh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Uc(n,e,t,i){return i!==null&&s_(i),fl(e,n.child,null,t),n=x_(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function Yw(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Bh(Error(ge(422))),Uc(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=rh({mode:"visible",children:i.children},r,0,null),s=Bo(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&fl(e,n.child,null,o),e.child.memoizedState=pm(o),e.memoizedState=hm,s);if(!(e.mode&1))return Uc(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ge(419)),i=Bh(s,i,void 0),Uc(n,e,o,i)}if(a=(o&n.childLanes)!==0,mi||a){if(i=Rn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,vs(n,r),Mr(i,n,r,-1))}return w_(),i=Bh(Error(ge(421))),Uc(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=sA.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Fi=Zs(r.nextSibling),zi=e,kt=!0,_r=null,n!==null&&(Zi[Qi++]=as,Zi[Qi++]=ls,Zi[Qi++]=qo,as=n.id,ls=n.overflow,qo=e),e=x_(e,i.children),e.flags|=4096,e)}function Sv(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),am(n.return,e,t)}function zh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function rM(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(ni(n,e,i.children,t),i=Gt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Sv(n,t,e);else if(n.tag===19)Sv(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Nt(Gt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&gd(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),zh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&gd(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}zh(e,!0,t,null,s);break;case"together":zh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Nf(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function xs(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ko|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ge(153));if(e.child!==null){for(n=e.child,t=to(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=to(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function $w(n,e,t){switch(e.tag){case 3:nM(e),cl();break;case 5:Py(e);break;case 1:vi(e.type)&&cd(e);break;case 4:f_(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Nt(hd,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Nt(Gt,Gt.current&1),e.flags|=128,null):t&e.child.childLanes?iM(n,e,t):(Nt(Gt,Gt.current&1),n=xs(n,e,t),n!==null?n.sibling:null);Nt(Gt,Gt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return rM(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Nt(Gt,Gt.current),i)break;return null;case 22:case 23:return e.lanes=0,eM(n,e,t)}return xs(n,e,t)}var sM,mm,oM,aM;sM=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};mm=function(){};oM=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Uo(Hr.current);var s=null;switch(t){case"input":r=Fp(n,r),i=Fp(n,i),s=[];break;case"select":r=Yt({},r,{value:void 0}),i=Yt({},i,{value:void 0}),s=[];break;case"textarea":r=zp(n,r),i=zp(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=ld)}Gp(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Pu.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Pu.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&It("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};aM=function(n,e,t,i){t!==i&&(e.flags|=4)};function zl(n,e){if(!kt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function zn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function qw(n,e,t){var i=e.pendingProps;switch(r_(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return zn(e),null;case 1:return vi(e.type)&&ud(),zn(e),null;case 3:return i=e.stateNode,dl(),Ut(_i),Ut(Kn),h_(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Nc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,_r!==null&&(Em(_r),_r=null))),mm(n,e),zn(e),null;case 5:d_(e);var r=Uo(Gu.current);if(t=e.type,n!==null&&e.stateNode!=null)oM(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ge(166));return zn(e),null}if(n=Uo(Hr.current),Nc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Nr]=e,i[zu]=s,n=(e.mode&1)!==0,t){case"dialog":It("cancel",i),It("close",i);break;case"iframe":case"object":case"embed":It("load",i);break;case"video":case"audio":for(r=0;r<Jl.length;r++)It(Jl[r],i);break;case"source":It("error",i);break;case"img":case"image":case"link":It("error",i),It("load",i);break;case"details":It("toggle",i);break;case"input":b0(i,s),It("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},It("invalid",i);break;case"textarea":D0(i,s),It("invalid",i)}Gp(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Lc(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Lc(i.textContent,a,n),r=["children",""+a]):Pu.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&It("scroll",i)}switch(t){case"input":Tc(i),P0(i,s,!0);break;case"textarea":Tc(i),L0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=ld)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=US(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Nr]=e,n[zu]=i,sM(n,e,!1,!1),e.stateNode=n;e:{switch(o=Vp(t,i),t){case"dialog":It("cancel",n),It("close",n),r=i;break;case"iframe":case"object":case"embed":It("load",n),r=i;break;case"video":case"audio":for(r=0;r<Jl.length;r++)It(Jl[r],n);r=i;break;case"source":It("error",n),r=i;break;case"img":case"image":case"link":It("error",n),It("load",n),r=i;break;case"details":It("toggle",n),r=i;break;case"input":b0(n,i),r=Fp(n,i),It("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Yt({},i,{value:void 0}),It("invalid",n);break;case"textarea":D0(n,i),r=zp(n,i),It("invalid",n);break;default:r=i}Gp(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?kS(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&OS(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Du(n,l):typeof l=="number"&&Du(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Pu.hasOwnProperty(s)?l!=null&&s==="onScroll"&&It("scroll",n):l!=null&&Vg(n,s,l,o))}switch(t){case"input":Tc(n),P0(n,i,!1);break;case"textarea":Tc(n),L0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+lo(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Ya(n,!!i.multiple,s,!1):i.defaultValue!=null&&Ya(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=ld)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return zn(e),null;case 6:if(n&&e.stateNode!=null)aM(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ge(166));if(t=Uo(Gu.current),Uo(Hr.current),Nc(e)){if(i=e.stateNode,t=e.memoizedProps,i[Nr]=e,(s=i.nodeValue!==t)&&(n=zi,n!==null))switch(n.tag){case 3:Lc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Lc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Nr]=e,e.stateNode=i}return zn(e),null;case 13:if(Ut(Gt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(kt&&Fi!==null&&e.mode&1&&!(e.flags&128))wy(),cl(),e.flags|=98560,s=!1;else if(s=Nc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ge(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ge(317));s[Nr]=e}else cl(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;zn(e),s=!1}else _r!==null&&(Em(_r),_r=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Gt.current&1?xn===0&&(xn=3):w_())),e.updateQueue!==null&&(e.flags|=4),zn(e),null);case 4:return dl(),mm(n,e),n===null&&ku(e.stateNode.containerInfo),zn(e),null;case 10:return l_(e.type._context),zn(e),null;case 17:return vi(e.type)&&ud(),zn(e),null;case 19:if(Ut(Gt),s=e.memoizedState,s===null)return zn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)zl(s,!1);else{if(xn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=gd(n),o!==null){for(e.flags|=128,zl(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Nt(Gt,Gt.current&1|2),e.child}n=n.sibling}s.tail!==null&&nn()>pl&&(e.flags|=128,i=!0,zl(s,!1),e.lanes=4194304)}else{if(!i)if(n=gd(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),zl(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!kt)return zn(e),null}else 2*nn()-s.renderingStartTime>pl&&t!==1073741824&&(e.flags|=128,i=!0,zl(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=nn(),e.sibling=null,t=Gt.current,Nt(Gt,i?t&1|2:t&1),e):(zn(e),null);case 22:case 23:return T_(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Li&1073741824&&(zn(e),e.subtreeFlags&6&&(e.flags|=8192)):zn(e),null;case 24:return null;case 25:return null}throw Error(ge(156,e.tag))}function jw(n,e){switch(r_(e),e.tag){case 1:return vi(e.type)&&ud(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return dl(),Ut(_i),Ut(Kn),h_(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return d_(e),null;case 13:if(Ut(Gt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ge(340));cl()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ut(Gt),null;case 4:return dl(),null;case 10:return l_(e.type._context),null;case 22:case 23:return T_(),null;case 24:return null;default:return null}}var Oc=!1,Xn=!1,Kw=typeof WeakSet=="function"?WeakSet:Set,be=null;function Ha(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Kt(n,e,i)}else t.current=null}function gm(n,e,t){try{t()}catch(i){Kt(n,e,i)}}var yv=!1;function Zw(n,e){if(Jp=sd,n=dy(),n_(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var d;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(d=h.firstChild)!==null;)f=h,h=d;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(d=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=d}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(em={focusedElem:n,selectionRange:t},sd=!1,be=e;be!==null;)if(e=be,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,be=n;else for(;be!==null;){e=be;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var x=g.memoizedProps,m=g.memoizedState,p=e.stateNode,v=p.getSnapshotBeforeUpdate(e.elementType===e.type?x:mr(e.type,x),m);p.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ge(163))}}catch(S){Kt(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,be=n;break}be=e.return}return g=yv,yv=!1,g}function mu(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&gm(e,t,s)}r=r.next}while(r!==i)}}function nh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function _m(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function lM(n){var e=n.alternate;e!==null&&(n.alternate=null,lM(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Nr],delete e[zu],delete e[im],delete e[Nw],delete e[Iw])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function uM(n){return n.tag===5||n.tag===3||n.tag===4}function Mv(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||uM(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function vm(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=ld));else if(i!==4&&(n=n.child,n!==null))for(vm(n,e,t),n=n.sibling;n!==null;)vm(n,e,t),n=n.sibling}function xm(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(xm(n,e,t),n=n.sibling;n!==null;)xm(n,e,t),n=n.sibling}var Pn=null,gr=!1;function As(n,e,t){for(t=t.child;t!==null;)cM(n,e,t),t=t.sibling}function cM(n,e,t){if(zr&&typeof zr.onCommitFiberUnmount=="function")try{zr.onCommitFiberUnmount(qd,t)}catch{}switch(t.tag){case 5:Xn||Ha(t,e);case 6:var i=Pn,r=gr;Pn=null,As(n,e,t),Pn=i,gr=r,Pn!==null&&(gr?(n=Pn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Pn.removeChild(t.stateNode));break;case 18:Pn!==null&&(gr?(n=Pn,t=t.stateNode,n.nodeType===8?Nh(n.parentNode,t):n.nodeType===1&&Nh(n,t),Uu(n)):Nh(Pn,t.stateNode));break;case 4:i=Pn,r=gr,Pn=t.stateNode.containerInfo,gr=!0,As(n,e,t),Pn=i,gr=r;break;case 0:case 11:case 14:case 15:if(!Xn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&gm(t,e,o),r=r.next}while(r!==i)}As(n,e,t);break;case 1:if(!Xn&&(Ha(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Kt(t,e,a)}As(n,e,t);break;case 21:As(n,e,t);break;case 22:t.mode&1?(Xn=(i=Xn)||t.memoizedState!==null,As(n,e,t),Xn=i):As(n,e,t);break;default:As(n,e,t)}}function Ev(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new Kw),e.forEach(function(i){var r=oA.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function cr(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Pn=a.stateNode,gr=!1;break e;case 3:Pn=a.stateNode.containerInfo,gr=!0;break e;case 4:Pn=a.stateNode.containerInfo,gr=!0;break e}a=a.return}if(Pn===null)throw Error(ge(160));cM(s,o,r),Pn=null,gr=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Kt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)fM(e,n),e=e.sibling}function fM(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(cr(e,n),Ar(n),i&4){try{mu(3,n,n.return),nh(3,n)}catch(x){Kt(n,n.return,x)}try{mu(5,n,n.return)}catch(x){Kt(n,n.return,x)}}break;case 1:cr(e,n),Ar(n),i&512&&t!==null&&Ha(t,t.return);break;case 5:if(cr(e,n),Ar(n),i&512&&t!==null&&Ha(t,t.return),n.flags&32){var r=n.stateNode;try{Du(r,"")}catch(x){Kt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&NS(r,s),Vp(a,o);var u=Vp(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?kS(r,h):c==="dangerouslySetInnerHTML"?OS(r,h):c==="children"?Du(r,h):Vg(r,c,h,u)}switch(a){case"input":kp(r,s);break;case"textarea":IS(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?Ya(r,!!s.multiple,d,!1):f!==!!s.multiple&&(s.defaultValue!=null?Ya(r,!!s.multiple,s.defaultValue,!0):Ya(r,!!s.multiple,s.multiple?[]:"",!1))}r[zu]=s}catch(x){Kt(n,n.return,x)}}break;case 6:if(cr(e,n),Ar(n),i&4){if(n.stateNode===null)throw Error(ge(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){Kt(n,n.return,x)}}break;case 3:if(cr(e,n),Ar(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Uu(e.containerInfo)}catch(x){Kt(n,n.return,x)}break;case 4:cr(e,n),Ar(n);break;case 13:cr(e,n),Ar(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(M_=nn())),i&4&&Ev(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Xn=(u=Xn)||c,cr(e,n),Xn=u):cr(e,n),Ar(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(be=n,c=n.child;c!==null;){for(h=be=c;be!==null;){switch(f=be,d=f.child,f.tag){case 0:case 11:case 14:case 15:mu(4,f,f.return);break;case 1:Ha(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(x){Kt(i,t,x)}}break;case 5:Ha(f,f.return);break;case 22:if(f.memoizedState!==null){wv(h);continue}}d!==null?(d.return=f,be=d):wv(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=FS("display",o))}catch(x){Kt(n,n.return,x)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(x){Kt(n,n.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:cr(e,n),Ar(n),i&4&&Ev(n);break;case 21:break;default:cr(e,n),Ar(n)}}function Ar(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(uM(t)){var i=t;break e}t=t.return}throw Error(ge(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Du(r,""),i.flags&=-33);var s=Mv(n);xm(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Mv(n);vm(n,a,o);break;default:throw Error(ge(161))}}catch(l){Kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Qw(n,e,t){be=n,dM(n)}function dM(n,e,t){for(var i=(n.mode&1)!==0;be!==null;){var r=be,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Oc;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Xn;a=Oc;var u=Xn;if(Oc=o,(Xn=l)&&!u)for(be=r;be!==null;)o=be,l=o.child,o.tag===22&&o.memoizedState!==null?Av(r):l!==null?(l.return=o,be=l):Av(r);for(;s!==null;)be=s,dM(s),s=s.sibling;be=r,Oc=a,Xn=u}Tv(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,be=s):Tv(n)}}function Tv(n){for(;be!==null;){var e=be;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Xn||nh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Xn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:mr(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&lv(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}lv(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Uu(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ge(163))}Xn||e.flags&512&&_m(e)}catch(f){Kt(e,e.return,f)}}if(e===n){be=null;break}if(t=e.sibling,t!==null){t.return=e.return,be=t;break}be=e.return}}function wv(n){for(;be!==null;){var e=be;if(e===n){be=null;break}var t=e.sibling;if(t!==null){t.return=e.return,be=t;break}be=e.return}}function Av(n){for(;be!==null;){var e=be;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{nh(4,e)}catch(l){Kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Kt(e,r,l)}}var s=e.return;try{_m(e)}catch(l){Kt(e,s,l)}break;case 5:var o=e.return;try{_m(e)}catch(l){Kt(e,o,l)}}}catch(l){Kt(e,e.return,l)}if(e===n){be=null;break}var a=e.sibling;if(a!==null){a.return=e.return,be=a;break}be=e.return}}var Jw=Math.ceil,xd=Es.ReactCurrentDispatcher,S_=Es.ReactCurrentOwner,sr=Es.ReactCurrentBatchConfig,dt=0,Rn=null,dn=null,Nn=0,Li=0,Ga=_o(0),xn=0,Yu=null,Ko=0,ih=0,y_=0,gu=null,di=null,M_=0,pl=1/0,Jr=null,Sd=!1,Sm=null,Js=null,Fc=!1,zs=null,yd=0,_u=0,ym=null,If=-1,Uf=0;function oi(){return dt&6?nn():If!==-1?If:If=nn()}function eo(n){return n.mode&1?dt&2&&Nn!==0?Nn&-Nn:Ow.transition!==null?(Uf===0&&(Uf=KS()),Uf):(n=wt,n!==0||(n=window.event,n=n===void 0?16:iy(n.type)),n):1}function Mr(n,e,t,i){if(50<_u)throw _u=0,ym=null,Error(ge(185));cc(n,t,i),(!(dt&2)||n!==Rn)&&(n===Rn&&(!(dt&2)&&(ih|=t),xn===4&&Fs(n,Nn)),xi(n,i),t===1&&dt===0&&!(e.mode&1)&&(pl=nn()+500,Jd&&vo()))}function xi(n,e){var t=n.callbackNode;O1(n,e);var i=rd(n,n===Rn?Nn:0);if(i===0)t!==null&&U0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&U0(t),e===1)n.tag===0?Uw(Rv.bind(null,n)):My(Rv.bind(null,n)),Dw(function(){!(dt&6)&&vo()}),t=null;else{switch(ZS(i)){case 1:t=qg;break;case 4:t=qS;break;case 16:t=id;break;case 536870912:t=jS;break;default:t=id}t=SM(t,hM.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function hM(n,e){if(If=-1,Uf=0,dt&6)throw Error(ge(327));var t=n.callbackNode;if(Za()&&n.callbackNode!==t)return null;var i=rd(n,n===Rn?Nn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Md(n,i);else{e=i;var r=dt;dt|=2;var s=mM();(Rn!==n||Nn!==e)&&(Jr=null,pl=nn()+500,ko(n,e));do try{nA();break}catch(a){pM(n,a)}while(!0);a_(),xd.current=s,dt=r,dn!==null?e=0:(Rn=null,Nn=0,e=xn)}if(e!==0){if(e===2&&(r=qp(n),r!==0&&(i=r,e=Mm(n,r))),e===1)throw t=Yu,ko(n,0),Fs(n,i),xi(n,nn()),t;if(e===6)Fs(n,i);else{if(r=n.current.alternate,!(i&30)&&!eA(r)&&(e=Md(n,i),e===2&&(s=qp(n),s!==0&&(i=s,e=Mm(n,s))),e===1))throw t=Yu,ko(n,0),Fs(n,i),xi(n,nn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ge(345));case 2:bo(n,di,Jr);break;case 3:if(Fs(n,i),(i&130023424)===i&&(e=M_+500-nn(),10<e)){if(rd(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){oi(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=nm(bo.bind(null,n,di,Jr),e);break}bo(n,di,Jr);break;case 4:if(Fs(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-yr(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=nn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Jw(i/1960))-i,10<i){n.timeoutHandle=nm(bo.bind(null,n,di,Jr),i);break}bo(n,di,Jr);break;case 5:bo(n,di,Jr);break;default:throw Error(ge(329))}}}return xi(n,nn()),n.callbackNode===t?hM.bind(null,n):null}function Mm(n,e){var t=gu;return n.current.memoizedState.isDehydrated&&(ko(n,e).flags|=256),n=Md(n,e),n!==2&&(e=di,di=t,e!==null&&Em(e)),n}function Em(n){di===null?di=n:di.push.apply(di,n)}function eA(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Er(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Fs(n,e){for(e&=~y_,e&=~ih,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-yr(e),i=1<<t;n[t]=-1,e&=~i}}function Rv(n){if(dt&6)throw Error(ge(327));Za();var e=rd(n,0);if(!(e&1))return xi(n,nn()),null;var t=Md(n,e);if(n.tag!==0&&t===2){var i=qp(n);i!==0&&(e=i,t=Mm(n,i))}if(t===1)throw t=Yu,ko(n,0),Fs(n,e),xi(n,nn()),t;if(t===6)throw Error(ge(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,bo(n,di,Jr),xi(n,nn()),null}function E_(n,e){var t=dt;dt|=1;try{return n(e)}finally{dt=t,dt===0&&(pl=nn()+500,Jd&&vo())}}function Zo(n){zs!==null&&zs.tag===0&&!(dt&6)&&Za();var e=dt;dt|=1;var t=sr.transition,i=wt;try{if(sr.transition=null,wt=1,n)return n()}finally{wt=i,sr.transition=t,dt=e,!(dt&6)&&vo()}}function T_(){Li=Ga.current,Ut(Ga)}function ko(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,Pw(t)),dn!==null)for(t=dn.return;t!==null;){var i=t;switch(r_(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ud();break;case 3:dl(),Ut(_i),Ut(Kn),h_();break;case 5:d_(i);break;case 4:dl();break;case 13:Ut(Gt);break;case 19:Ut(Gt);break;case 10:l_(i.type._context);break;case 22:case 23:T_()}t=t.return}if(Rn=n,dn=n=to(n.current,null),Nn=Li=e,xn=0,Yu=null,y_=ih=Ko=0,di=gu=null,Io!==null){for(e=0;e<Io.length;e++)if(t=Io[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Io=null}return n}function pM(n,e){do{var t=dn;try{if(a_(),Df.current=vd,_d){for(var i=Xt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}_d=!1}if(jo=0,An=_n=Xt=null,pu=!1,Vu=0,S_.current=null,t===null||t.return===null){xn=1,Yu=e,dn=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=Nn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var d=pv(o);if(d!==null){d.flags&=-257,mv(d,o,a,s,e),d.mode&1&&hv(s,u,e),e=d,l=u;var g=e.updateQueue;if(g===null){var x=new Set;x.add(l),e.updateQueue=x}else g.add(l);break e}else{if(!(e&1)){hv(s,u,e),w_();break e}l=Error(ge(426))}}else if(kt&&a.mode&1){var m=pv(o);if(m!==null){!(m.flags&65536)&&(m.flags|=256),mv(m,o,a,s,e),s_(hl(l,a));break e}}s=l=hl(l,a),xn!==4&&(xn=2),gu===null?gu=[s]:gu.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=Zy(s,l,e);av(s,p);break e;case 1:a=l;var v=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Js===null||!Js.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=Qy(s,a,e);av(s,S);break e}}s=s.return}while(s!==null)}_M(t)}catch(E){e=E,dn===t&&t!==null&&(dn=t=t.return);continue}break}while(!0)}function mM(){var n=xd.current;return xd.current=vd,n===null?vd:n}function w_(){(xn===0||xn===3||xn===2)&&(xn=4),Rn===null||!(Ko&268435455)&&!(ih&268435455)||Fs(Rn,Nn)}function Md(n,e){var t=dt;dt|=2;var i=mM();(Rn!==n||Nn!==e)&&(Jr=null,ko(n,e));do try{tA();break}catch(r){pM(n,r)}while(!0);if(a_(),dt=t,xd.current=i,dn!==null)throw Error(ge(261));return Rn=null,Nn=0,xn}function tA(){for(;dn!==null;)gM(dn)}function nA(){for(;dn!==null&&!R1();)gM(dn)}function gM(n){var e=xM(n.alternate,n,Li);n.memoizedProps=n.pendingProps,e===null?_M(n):dn=e,S_.current=null}function _M(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=jw(t,e),t!==null){t.flags&=32767,dn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{xn=6,dn=null;return}}else if(t=qw(t,e,Li),t!==null){dn=t;return}if(e=e.sibling,e!==null){dn=e;return}dn=e=n}while(e!==null);xn===0&&(xn=5)}function bo(n,e,t){var i=wt,r=sr.transition;try{sr.transition=null,wt=1,iA(n,e,t,i)}finally{sr.transition=r,wt=i}return null}function iA(n,e,t,i){do Za();while(zs!==null);if(dt&6)throw Error(ge(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ge(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(F1(n,s),n===Rn&&(dn=Rn=null,Nn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Fc||(Fc=!0,SM(id,function(){return Za(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=sr.transition,sr.transition=null;var o=wt;wt=1;var a=dt;dt|=4,S_.current=null,Zw(n,t),fM(t,n),Ew(em),sd=!!Jp,em=Jp=null,n.current=t,Qw(t),C1(),dt=a,wt=o,sr.transition=s}else n.current=t;if(Fc&&(Fc=!1,zs=n,yd=r),s=n.pendingLanes,s===0&&(Js=null),D1(t.stateNode),xi(n,nn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Sd)throw Sd=!1,n=Sm,Sm=null,n;return yd&1&&n.tag!==0&&Za(),s=n.pendingLanes,s&1?n===ym?_u++:(_u=0,ym=n):_u=0,vo(),null}function Za(){if(zs!==null){var n=ZS(yd),e=sr.transition,t=wt;try{if(sr.transition=null,wt=16>n?16:n,zs===null)var i=!1;else{if(n=zs,zs=null,yd=0,dt&6)throw Error(ge(331));var r=dt;for(dt|=4,be=n.current;be!==null;){var s=be,o=s.child;if(be.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(be=u;be!==null;){var c=be;switch(c.tag){case 0:case 11:case 15:mu(8,c,s)}var h=c.child;if(h!==null)h.return=c,be=h;else for(;be!==null;){c=be;var f=c.sibling,d=c.return;if(lM(c),c===u){be=null;break}if(f!==null){f.return=d,be=f;break}be=d}}}var g=s.alternate;if(g!==null){var x=g.child;if(x!==null){g.child=null;do{var m=x.sibling;x.sibling=null,x=m}while(x!==null)}}be=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,be=o;else e:for(;be!==null;){if(s=be,s.flags&2048)switch(s.tag){case 0:case 11:case 15:mu(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,be=p;break e}be=s.return}}var v=n.current;for(be=v;be!==null;){o=be;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,be=y;else e:for(o=v;be!==null;){if(a=be,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:nh(9,a)}}catch(E){Kt(a,a.return,E)}if(a===o){be=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,be=S;break e}be=a.return}}if(dt=r,vo(),zr&&typeof zr.onPostCommitFiberRoot=="function")try{zr.onPostCommitFiberRoot(qd,n)}catch{}i=!0}return i}finally{wt=t,sr.transition=e}}return!1}function Cv(n,e,t){e=hl(t,e),e=Zy(n,e,1),n=Qs(n,e,1),e=oi(),n!==null&&(cc(n,1,e),xi(n,e))}function Kt(n,e,t){if(n.tag===3)Cv(n,n,t);else for(;e!==null;){if(e.tag===3){Cv(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Js===null||!Js.has(i))){n=hl(t,n),n=Qy(e,n,1),e=Qs(e,n,1),n=oi(),e!==null&&(cc(e,1,n),xi(e,n));break}}e=e.return}}function rA(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=oi(),n.pingedLanes|=n.suspendedLanes&t,Rn===n&&(Nn&t)===t&&(xn===4||xn===3&&(Nn&130023424)===Nn&&500>nn()-M_?ko(n,0):y_|=t),xi(n,e)}function vM(n,e){e===0&&(n.mode&1?(e=Rc,Rc<<=1,!(Rc&130023424)&&(Rc=4194304)):e=1);var t=oi();n=vs(n,e),n!==null&&(cc(n,e,t),xi(n,t))}function sA(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),vM(n,t)}function oA(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ge(314))}i!==null&&i.delete(e),vM(n,t)}var xM;xM=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||_i.current)mi=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return mi=!1,$w(n,e,t);mi=!!(n.flags&131072)}else mi=!1,kt&&e.flags&1048576&&Ey(e,dd,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Nf(n,e),n=e.pendingProps;var r=ul(e,Kn.current);Ka(e,t),r=m_(null,e,i,n,r,t);var s=g_();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,vi(i)?(s=!0,cd(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,c_(e),r.updater=th,e.stateNode=r,r._reactInternals=e,um(e,i,n,t),e=dm(null,e,i,!0,s,t)):(e.tag=0,kt&&s&&i_(e),ni(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Nf(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=lA(i),n=mr(i,n),r){case 0:e=fm(null,e,i,n,t);break e;case 1:e=vv(null,e,i,n,t);break e;case 11:e=gv(null,e,i,n,t);break e;case 14:e=_v(null,e,i,mr(i.type,n),t);break e}throw Error(ge(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mr(i,r),fm(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mr(i,r),vv(n,e,i,r,t);case 3:e:{if(nM(e),n===null)throw Error(ge(387));i=e.pendingProps,s=e.memoizedState,r=s.element,by(n,e),md(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=hl(Error(ge(423)),e),e=xv(n,e,i,t,r);break e}else if(i!==r){r=hl(Error(ge(424)),e),e=xv(n,e,i,t,r);break e}else for(Fi=Zs(e.stateNode.containerInfo.firstChild),zi=e,kt=!0,_r=null,t=Ry(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(cl(),i===r){e=xs(n,e,t);break e}ni(n,e,i,t)}e=e.child}return e;case 5:return Py(e),n===null&&om(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,tm(i,r)?o=null:s!==null&&tm(i,s)&&(e.flags|=32),tM(n,e),ni(n,e,o,t),e.child;case 6:return n===null&&om(e),null;case 13:return iM(n,e,t);case 4:return f_(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=fl(e,null,i,t):ni(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mr(i,r),gv(n,e,i,r,t);case 7:return ni(n,e,e.pendingProps,t),e.child;case 8:return ni(n,e,e.pendingProps.children,t),e.child;case 12:return ni(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Nt(hd,i._currentValue),i._currentValue=o,s!==null)if(Er(s.value,o)){if(s.children===r.children&&!_i.current){e=xs(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=fs(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),am(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ge(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),am(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}ni(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ka(e,t),r=ar(r),i=i(r),e.flags|=1,ni(n,e,i,t),e.child;case 14:return i=e.type,r=mr(i,e.pendingProps),r=mr(i.type,r),_v(n,e,i,r,t);case 15:return Jy(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mr(i,r),Nf(n,e),e.tag=1,vi(i)?(n=!0,cd(e)):n=!1,Ka(e,t),Ky(e,i,r),um(e,i,r,t),dm(null,e,i,!0,n,t);case 19:return rM(n,e,t);case 22:return eM(n,e,t)}throw Error(ge(156,e.tag))};function SM(n,e){return $S(n,e)}function aA(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function nr(n,e,t,i){return new aA(n,e,t,i)}function A_(n){return n=n.prototype,!(!n||!n.isReactComponent)}function lA(n){if(typeof n=="function")return A_(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Xg)return 11;if(n===Yg)return 14}return 2}function to(n,e){var t=n.alternate;return t===null?(t=nr(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Of(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")A_(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case La:return Bo(t.children,r,s,e);case Wg:o=8,r|=8;break;case Np:return n=nr(12,t,e,r|2),n.elementType=Np,n.lanes=s,n;case Ip:return n=nr(13,t,e,r),n.elementType=Ip,n.lanes=s,n;case Up:return n=nr(19,t,e,r),n.elementType=Up,n.lanes=s,n;case PS:return rh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case CS:o=10;break e;case bS:o=9;break e;case Xg:o=11;break e;case Yg:o=14;break e;case Ns:o=16,i=null;break e}throw Error(ge(130,n==null?n:typeof n,""))}return e=nr(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Bo(n,e,t,i){return n=nr(7,n,i,e),n.lanes=t,n}function rh(n,e,t,i){return n=nr(22,n,i,e),n.elementType=PS,n.lanes=t,n.stateNode={isHidden:!1},n}function Hh(n,e,t){return n=nr(6,n,null,e),n.lanes=t,n}function Gh(n,e,t){return e=nr(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function uA(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Mh(0),this.expirationTimes=Mh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function R_(n,e,t,i,r,s,o,a,l){return n=new uA(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=nr(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},c_(s),n}function cA(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Da,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function yM(n){if(!n)return uo;n=n._reactInternals;e:{if(oa(n)!==n||n.tag!==1)throw Error(ge(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(vi(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ge(171))}if(n.tag===1){var t=n.type;if(vi(t))return yy(n,t,e)}return e}function MM(n,e,t,i,r,s,o,a,l){return n=R_(t,i,!0,n,r,s,o,a,l),n.context=yM(null),t=n.current,i=oi(),r=eo(t),s=fs(i,r),s.callback=e??null,Qs(t,s,r),n.current.lanes=r,cc(n,r,i),xi(n,i),n}function sh(n,e,t,i){var r=e.current,s=oi(),o=eo(r);return t=yM(t),e.context===null?e.context=t:e.pendingContext=t,e=fs(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Qs(r,e,o),n!==null&&(Mr(n,r,o,s),Pf(n,r,o)),o}function Ed(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function bv(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function C_(n,e){bv(n,e),(n=n.alternate)&&bv(n,e)}function fA(){return null}var EM=typeof reportError=="function"?reportError:function(n){console.error(n)};function b_(n){this._internalRoot=n}oh.prototype.render=b_.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ge(409));sh(n,e,null,null)};oh.prototype.unmount=b_.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Zo(function(){sh(null,n,null,null)}),e[_s]=null}};function oh(n){this._internalRoot=n}oh.prototype.unstable_scheduleHydration=function(n){if(n){var e=ey();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Os.length&&e!==0&&e<Os[t].priority;t++);Os.splice(t,0,n),t===0&&ny(n)}};function P_(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ah(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Pv(){}function dA(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Ed(o);s.call(u)}}var o=MM(e,i,n,0,null,!1,!1,"",Pv);return n._reactRootContainer=o,n[_s]=o.current,ku(n.nodeType===8?n.parentNode:n),Zo(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Ed(l);a.call(u)}}var l=R_(n,0,!1,null,null,!1,!1,"",Pv);return n._reactRootContainer=l,n[_s]=l.current,ku(n.nodeType===8?n.parentNode:n),Zo(function(){sh(e,l,t,i)}),l}function lh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Ed(o);a.call(l)}}sh(e,o,n,r)}else o=dA(t,e,n,r,i);return Ed(o)}QS=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Ql(e.pendingLanes);t!==0&&(jg(e,t|1),xi(e,nn()),!(dt&6)&&(pl=nn()+500,vo()))}break;case 13:Zo(function(){var i=vs(n,1);if(i!==null){var r=oi();Mr(i,n,1,r)}}),C_(n,1)}};Kg=function(n){if(n.tag===13){var e=vs(n,134217728);if(e!==null){var t=oi();Mr(e,n,134217728,t)}C_(n,134217728)}};JS=function(n){if(n.tag===13){var e=eo(n),t=vs(n,e);if(t!==null){var i=oi();Mr(t,n,e,i)}C_(n,e)}};ey=function(){return wt};ty=function(n,e){var t=wt;try{return wt=n,e()}finally{wt=t}};Xp=function(n,e,t){switch(e){case"input":if(kp(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Qd(i);if(!r)throw Error(ge(90));LS(i),kp(i,r)}}}break;case"textarea":IS(n,t);break;case"select":e=t.value,e!=null&&Ya(n,!!t.multiple,e,!1)}};HS=E_;GS=Zo;var hA={usingClientEntryPoint:!1,Events:[dc,Oa,Qd,BS,zS,E_]},Hl={findFiberByHostInstance:No,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},pA={bundleType:Hl.bundleType,version:Hl.version,rendererPackageName:Hl.rendererPackageName,rendererConfig:Hl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Es.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=XS(n),n===null?null:n.stateNode},findFiberByHostInstance:Hl.findFiberByHostInstance||fA,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var kc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!kc.isDisabled&&kc.supportsFiber)try{qd=kc.inject(pA),zr=kc}catch{}}Xi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hA;Xi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!P_(e))throw Error(ge(200));return cA(n,e,null,t)};Xi.createRoot=function(n,e){if(!P_(n))throw Error(ge(299));var t=!1,i="",r=EM;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=R_(n,1,!1,null,null,t,!1,i,r),n[_s]=e.current,ku(n.nodeType===8?n.parentNode:n),new b_(e)};Xi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ge(188)):(n=Object.keys(n).join(","),Error(ge(268,n)));return n=XS(e),n=n===null?null:n.stateNode,n};Xi.flushSync=function(n){return Zo(n)};Xi.hydrate=function(n,e,t){if(!ah(e))throw Error(ge(200));return lh(null,n,e,!0,t)};Xi.hydrateRoot=function(n,e,t){if(!P_(n))throw Error(ge(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=EM;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=MM(e,null,n,1,t??null,r,!1,s,o),n[_s]=e.current,ku(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new oh(e)};Xi.render=function(n,e,t){if(!ah(e))throw Error(ge(200));return lh(null,n,e,!1,t)};Xi.unmountComponentAtNode=function(n){if(!ah(n))throw Error(ge(40));return n._reactRootContainer?(Zo(function(){lh(null,null,n,!1,function(){n._reactRootContainer=null,n[_s]=null})}),!0):!1};Xi.unstable_batchedUpdates=E_;Xi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!ah(t))throw Error(ge(200));if(n==null||n._reactInternals===void 0)throw Error(ge(38));return lh(n,e,t,!1,i)};Xi.version="18.3.1-next-f1338f8080-20240426";function TM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(TM)}catch(n){console.error(n)}}TM(),TS.exports=Xi;var mA=TS.exports,wM,Dv=mA;wM=Dv.createRoot,Dv.hydrateRoot;function es(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function AM(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Hi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},$u={duration:.5,overwrite:!1,delay:0},D_,In,Bt,ir=1e8,At=1/ir,Tm=Math.PI*2,gA=Tm/4,_A=0,RM=Math.sqrt,vA=Math.cos,xA=Math.sin,Cn=function(e){return typeof e=="string"},Qt=function(e){return typeof e=="function"},Ss=function(e){return typeof e=="number"},L_=function(e){return typeof e>"u"},Wr=function(e){return typeof e=="object"},Si=function(e){return e!==!1},N_=function(){return typeof window<"u"},Bc=function(e){return Qt(e)||Cn(e)},CM=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},jn=Array.isArray,SA=/random\([^)]+\)/g,yA=/,\s*/g,Lv=/(?:-?\.?\d|\.)+/gi,bM=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Va=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Vh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,PM=/[+-]=-?[.\d]+/,MA=/[^,'"\[\]\s]+/gi,EA=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Vt,Pr,wm,I_,Vi={},Td={},DM,LM=function(e){return(Td=ml(e,Vi))&&Ai},U_=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},qu=function(e,t){return!t&&console.warn(e)},NM=function(e,t){return e&&(Vi[e]=t)&&Td&&(Td[e]=t)||Vi},ju=function(){return 0},TA={suppressEvents:!0,isStart:!0,kill:!1},Ff={suppressEvents:!0,kill:!1},wA={suppressEvents:!0},O_={},no=[],Am={},IM,Ii={},Wh={},Nv=30,kf=[],F_="",k_=function(e){var t=e[0],i,r;if(Wr(t)||Qt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=kf.length;r--&&!kf[r].targetTest(t););i=kf[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new nE(e[r],i)))||e.splice(r,1);return e},zo=function(e){return e._gsap||k_(rr(e))[0]._gsap},UM=function(e,t,i){return(i=e[t])&&Qt(i)?e[t]():L_(i)&&e.getAttribute&&e.getAttribute(t)||i},yi=function(e,t){return(e=e.split(",")).forEach(t)||e},tn=function(e){return Math.round(e*1e5)/1e5||0},Ht=function(e){return Math.round(e*1e7)/1e7||0},Qa=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},AA=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},wd=function(){var e=no.length,t=no.slice(0),i,r;for(Am={},no.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},B_=function(e){return!!(e._initted||e._startAt||e.add)},OM=function(e,t,i,r){no.length&&!In&&wd(),e.render(t,i,!!(In&&t<0&&B_(e))),no.length&&!In&&wd()},FM=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(MA).length<2?t:Cn(e)?e.trim():e},kM=function(e){return e},Wi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},RA=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},ml=function(e,t){for(var i in t)e[i]=t[i];return e},Iv=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Wr(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},Ad=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},vu=function(e){var t=e.parent||Vt,i=e.keyframes?RA(jn(e.keyframes)):Wi;if(Si(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},CA=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},BM=function(e,t,i,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},uh=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},co=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ho=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},bA=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Rm=function(e,t,i,r){return e._startAt&&(In?e._startAt.revert(Ff):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},PA=function n(e){return!e||e._ts&&n(e.parent)},Uv=function(e){return e._repeat?gl(e._tTime,e=e.duration()+e._rDelay)*e:0},gl=function(e,t){var i=Math.floor(e=Ht(e/t));return e&&i===e?i-1:i},Rd=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ch=function(e){return e._end=Ht(e._start+(e._tDur/Math.abs(e._ts||e._rts||At)||0))},fh=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Ht(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ch(e),i._dirty||Ho(i,e)),e},zM=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Rd(e.rawTime(),t),(!t._dur||pc(0,t.totalDuration(),i)-t._tTime>At)&&t.render(i,!0)),Ho(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-At}},Ir=function(e,t,i,r){return t.parent&&co(t),t._start=Ht((Ss(i)?i:!i&&Cd(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Vt?ji(e,i,t):e._time)+t._delay),t._end=Ht(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),BM(e,t,"_first","_last",e._sort?"_start":0),Cd(t)||(e._recent=t),r||zM(e,t),e._ts<0&&fh(e,e._tTime),e},HM=function(e,t){return(Vi.ScrollTrigger||U_("scrollTrigger",t))&&Vi.ScrollTrigger.create(t,e)},GM=function(e,t,i,r,s){if(H_(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!In&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&IM!==Oi.frame)return no.push(e),e._lazy=[s,r],1},DA=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},Cd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},LA=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&DA(e)&&!(!e._initted&&Cd(e))||(e._ts<0||e._dp._ts<0)&&!Cd(e))?0:1,a=e._rDelay,l=0,u,c,h;if(a&&e._repeat&&(l=pc(0,e._tDur,t),c=gl(l,a),e._yoyo&&c&1&&(o=1-o),c!==gl(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||In||r||e._zTime===At||!t&&e._zTime){if(!e._initted&&GM(e,t,r,i,l))return;for(h=e._zTime,e._zTime=t||(i?At:0),i||(i=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,u=e._pt;u;)u.r(o,u.d),u=u._next;t<0&&Rm(e,t,i,!0),e._onUpdate&&!i&&ki(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&ki(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&co(e,1),!i&&!In&&(ki(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},NA=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},_l=function(e,t,i,r){var s=e._repeat,o=Ht(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Ht(o*(s+1)+e._rDelay*s):o,a>0&&!r&&fh(e,e._tTime=e._tDur*a),e.parent&&ch(e),i||Ho(e.parent,e),e},Ov=function(e){return e instanceof hi?Ho(e):_l(e,e._dur)},IA={_start:0,endTime:ju,totalDuration:ju},ji=function n(e,t,i){var r=e.labels,s=e._recent||IA,o=e.duration()>=ir?s.endTime(!1):e._dur,a,l,u;return Cn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),u=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(u?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),u&&i&&(l=l/100*(jn(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},xu=function(e,t,i){var r=Ss(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Si(l.vars.inherit)&&l.parent;o.immediateRender=Si(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new fn(t[0],o,t[s+1])},xo=function(e,t){return e||e===0?t(e):t},pc=function(e,t,i){return i<e?e:i>t?t:i},Yn=function(e,t){return!Cn(e)||!(t=EA.exec(e))?"":t[1]},UA=function(e,t,i){return xo(i,function(r){return pc(e,t,r)})},Cm=[].slice,VM=function(e,t){return e&&Wr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Wr(e[0]))&&!e.nodeType&&e!==Pr},OA=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return Cn(r)&&!t||VM(r,1)?(s=i).push.apply(s,rr(r)):i.push(r)})||i},rr=function(e,t,i){return Bt&&!t&&Bt.selector?Bt.selector(e):Cn(e)&&!i&&(wm||!vl())?Cm.call((t||I_).querySelectorAll(e),0):jn(e)?OA(e,i):VM(e)?Cm.call(e,0):e?[e]:[]},bm=function(e){return e=rr(e)[0]||qu("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return rr(t,i.querySelectorAll?i:i===e?qu("Invalid scope")||I_.createElement("div"):e)}},WM=function(e){return e.sort(function(){return .5-Math.random()})},XM=function(e){if(Qt(e))return e;var t=Wr(e)?e:{each:e},i=Go(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,u=t.axis,c=r,h=r;return Cn(r)?c=h={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(c=r[0],h=r[1]),function(f,d,g){var x=(g||t).length,m=o[x],p,v,y,S,E,T,_,M,D;if(!m){if(D=t.grid==="auto"?0:(t.grid||[1,ir])[1],!D){for(_=-ir;_<(_=g[D++].getBoundingClientRect().left)&&D<x;);D<x&&D--}for(m=o[x]=[],p=l?Math.min(D,x)*c-.5:r%D,v=D===ir?0:l?x*h/D-.5:r/D|0,_=0,M=ir,T=0;T<x;T++)y=T%D-p,S=v-(T/D|0),m[T]=E=u?Math.abs(u==="y"?S:y):RM(y*y+S*S),E>_&&(_=E),E<M&&(M=E);r==="random"&&WM(m),m.max=_-M,m.min=M,m.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(D>x?x-1:u?u==="y"?x/D:D:Math.max(D,x/D))||0)*(r==="edges"?-1:1),m.b=x<0?s-x:s,m.u=Yn(t.amount||t.each)||0,i=i&&x<0?jA(i):i}return x=(m[f]-m.min)/m.max||0,Ht(m.b+(i?i(x):x)*m.v)+m.u}},Pm=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Ht(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Ss(i)?0:Yn(i))}},YM=function(e,t){var i=jn(e),r,s;return!i&&Wr(e)&&(r=i=e.radius||ir,e.values?(e=rr(e.values),(s=!Ss(e[0]))&&(r*=r)):e=Pm(e.increment)),xo(t,i?Qt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),u=ir,c=0,h=e.length,f,d;h--;)s?(f=e[h].x-a,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-a),f<u&&(u=f,c=h);return c=!r||u<=r?e[c]:o,s||c===o||Ss(o)?c:c+Yn(o)}:Pm(e))},$M=function(e,t,i,r){return xo(jn(e)?!t:i===!0?!!(i=0):!r,function(){return jn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},FA=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},kA=function(e,t){return function(i){return e(parseFloat(i))+(t||Yn(i))}},BA=function(e,t,i){return jM(e,t,0,1,i)},qM=function(e,t,i){return xo(i,function(r){return e[~~t(r)]})},zA=function n(e,t,i){var r=t-e;return jn(e)?qM(e,n(0,e.length),t):xo(i,function(s){return(r+(s-e)%r)%r+e})},HA=function n(e,t,i){var r=t-e,s=r*2;return jn(e)?qM(e,n(0,e.length-1),t):xo(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},Ku=function(e){return e.replace(SA,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(yA);return $M(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},jM=function(e,t,i,r,s){var o=t-e,a=r-i;return xo(s,function(l){return i+((l-e)/o*a||0)})},GA=function n(e,t,i,r){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=Cn(e),a={},l,u,c,h,f;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(jn(e)&&!jn(t)){for(c=[],h=e.length,f=h-2,u=1;u<h;u++)c.push(n(e[u-1],e[u]));h--,s=function(g){g*=h;var x=Math.min(f,~~g);return c[x](g-x)},i=t}else r||(e=ml(jn(e)?[]:{},e));if(!c){for(l in t)z_.call(a,e,l,"get",t[l]);s=function(g){return W_(g,a)||(o?e.p:e)}}}return xo(i,s)},Fv=function(e,t,i){var r=e.labels,s=ir,o,a,l;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},ki=function(e,t,i){var r=e.vars,s=r[t],o=Bt,a=e._ctx,l,u,c;if(s)return l=r[t+"Params"],u=r.callbackScope||e,i&&no.length&&wd(),a&&(Bt=a),c=l?s.apply(u,l):s.call(u),Bt=o,c},eu=function(e){return co(e),e.scrollTrigger&&e.scrollTrigger.kill(!!In),e.progress()<1&&ki(e,"onInterrupt"),e},Wa,KM=[],ZM=function(e){if(e)if(e=!e.name&&e.default||e,N_()||e.headless){var t=e.name,i=Qt(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:ju,render:W_,add:z_,kill:sR,modifier:rR,rawVars:0},o={targetTest:0,get:0,getSetter:V_,aliases:{},register:0};if(vl(),e!==r){if(Ii[t])return;Wi(r,Wi(Ad(e,s),o)),ml(r.prototype,ml(s,Ad(e,o))),Ii[r.prop=t]=r,e.targetTest&&(kf.push(r),O_[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}NM(t,r),e.register&&e.register(Ai,r,Mi)}else KM.push(e)},Dt=255,tu={aqua:[0,Dt,Dt],lime:[0,Dt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Dt],navy:[0,0,128],white:[Dt,Dt,Dt],olive:[128,128,0],yellow:[Dt,Dt,0],orange:[Dt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Dt,0,0],pink:[Dt,192,203],cyan:[0,Dt,Dt],transparent:[Dt,Dt,Dt,0]},Xh=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Dt+.5|0},QM=function(e,t,i){var r=e?Ss(e)?[e>>16,e>>8&Dt,e&Dt]:0:tu.black,s,o,a,l,u,c,h,f,d,g;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),tu[e])r=tu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Dt,r&Dt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Dt,e&Dt]}else if(e.substr(0,3)==="hsl"){if(r=g=e.match(Lv),!t)l=+r[0]%360/360,u=+r[1]/100,c=+r[2]/100,o=c<=.5?c*(u+1):c+u-c*u,s=c*2-o,r.length>3&&(r[3]*=1),r[0]=Xh(l+1/3,s,o),r[1]=Xh(l,s,o),r[2]=Xh(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(bM),i&&r.length<4&&(r[3]=1),r}else r=e.match(Lv)||tu.transparent;r=r.map(Number)}return t&&!g&&(s=r[0]/Dt,o=r[1]/Dt,a=r[2]/Dt,h=Math.max(s,o,a),f=Math.min(s,o,a),c=(h+f)/2,h===f?l=u=0:(d=h-f,u=c>.5?d/(2-h-f):d/(h+f),l=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,l*=60),r[0]=~~(l+.5),r[1]=~~(u*100+.5),r[2]=~~(c*100+.5)),i&&r.length<4&&(r[3]=1),r},JM=function(e){var t=[],i=[],r=-1;return e.split(io).forEach(function(s){var o=s.match(Va)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},kv=function(e,t,i){var r="",s=(e+r).match(io),o=t?"hsla(":"rgba(",a=0,l,u,c,h;if(!s)return e;if(s=s.map(function(f){return(f=QM(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(c=JM(e),l=i.c,l.join(r)!==c.c.join(r)))for(u=e.replace(io,"1").split(Va),h=u.length-1;a<h;a++)r+=u[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(c.length?c:s.length?s:i).shift());if(!u)for(u=e.split(io),h=u.length-1;a<h;a++)r+=u[a]+s[a];return r+u[h]},io=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in tu)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),VA=/hsl[a]?\(/,eE=function(e){var t=e.join(" "),i;if(io.lastIndex=0,io.test(t))return i=VA.test(t),e[1]=kv(e[1],i),e[0]=kv(e[0],i,JM(e[1])),!0},Zu,Oi=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],l,u,c,h,f,d,g=function x(m){var p=n()-r,v=m===!0,y,S,E,T;if((p>e||p<0)&&(i+=p-t),r+=p,E=r-i,y=E-o,(y>0||v)&&(T=++h.frame,f=E-h.time*1e3,h.time=E=E/1e3,o+=y+(y>=s?0:s-y),S=1),v||(l=u(x)),S)for(d=0;d<a.length;d++)a[d](E,f,T,m)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){DM&&(!wm&&N_()&&(Pr=wm=window,I_=Pr.document||{},Vi.gsap=Ai,(Pr.gsapVersions||(Pr.gsapVersions=[])).push(Ai.version),LM(Td||Pr.GreenSockGlobals||!Pr.gsap&&Pr||{}),KM.forEach(ZM)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),u=c||function(m){return setTimeout(m,o-h.time*1e3+1|0)},Zu=1,g(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(l),Zu=0,u=ju},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){s=1e3/(m||240),o=h.time*1e3+s},add:function(m,p,v){var y=p?function(S,E,T,_){m(S,E,T,_),h.remove(y)}:m;return h.remove(m),a[v?"unshift":"push"](y),vl(),y},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&d>=p&&d--},_listeners:a},h}(),vl=function(){return!Zu&&Oi.wake()},lt={},WA=/^[\d.\-M][\d.\-,\s]/,XA=/["']/g,YA=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,l,u;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,u=l.substr(0,a),t[r]=isNaN(u)?u.replace(XA,"").trim():+u,r=l.substr(a+1).trim();return t},$A=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},qA=function(e){var t=(e+"").split("("),i=lt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[YA(t[1])]:$A(e).split(",").map(FM)):lt._CE&&WA.test(e)?lt._CE("",e):i},jA=function(e){return function(t){return 1-e(1-t)}},Go=function(e,t){return e&&(Qt(e)?e:lt[e]||qA(e))||t},aa=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return yi(e,function(a){lt[a]=Vi[a]=s,lt[o=a.toLowerCase()]=i;for(var l in s)lt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=lt[a+"."+l]=s[l]}),s},tE=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Yh=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/Tm*(Math.asin(1/r)||0),a=function(c){return c===1?1:r*Math.pow(2,-10*c)*xA((c-o)*s)+1},l=e==="out"?a:e==="in"?function(u){return 1-a(1-u)}:tE(a);return s=Tm/s,l.config=function(u,c){return n(e,u,c)},l},$h=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:tE(i);return r.config=function(s){return n(e,s)},r};yi("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;aa(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});lt.Linear.easeNone=lt.none=lt.Linear.easeIn;aa("Elastic",Yh("in"),Yh("out"),Yh());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};aa("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);aa("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});aa("Circ",function(n){return-(RM(1-n*n)-1)});aa("Sine",function(n){return n===1?1:-vA(n*gA)+1});aa("Back",$h("in"),$h("out"),$h());lt.SteppedEase=lt.steps=Vi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-At;return function(a){return((r*pc(0,o,a)|0)+s)*i}}};$u.ease=lt["quad.out"];yi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return F_+=n+","+n+"Params,"});var nE=function(e,t){this.id=_A++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:UM,this.set=t?t.getSetter:V_},Qu=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,_l(this,+t.duration,1,1),this.data=t.data,Bt&&(this._ctx=Bt,Bt.data.push(this)),Zu||Oi.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,_l(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(vl(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(fh(this,i),!s._dp||s.parent||zM(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Ir(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===At||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),OM(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Uv(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Uv(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?gl(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-At?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Rd(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-At?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(pc(-Math.abs(this._delay),a,s),r!==!1),ch(this),bA(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{vl(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==At,o;if(s)for(this._tTime-=At,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+At){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Ht(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Ir(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Si(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Rd(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=wA);var r=In;return In=i,B_(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),In=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Ov(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,Ov(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(ji(this,i),Si(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,Si(r)),this._dur||(this._zTime=-At),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-At:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-At,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-At)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(o){var a=Qt(i)?i:kM,l=function(){var c=r.then;r.then=null,s&&s(),Qt(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=c),o(a),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){eu(this)},n}();Wi(Qu.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-At,_prom:0,_ps:!1,_rts:1});var hi=function(n){AM(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Si(i.sortChildren),Vt&&Ir(i.parent||Vt,es(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&HM(es(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return xu(0,arguments,this),this},t.from=function(r,s,o){return xu(1,arguments,this),this},t.fromTo=function(r,s,o,a){return xu(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,vu(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new fn(r,s,ji(this,o),1),this},t.call=function(r,s,o){return Ir(this,fn.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,u,c){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=u,o.onCompleteParams=c,o.parent=this,new fn(r,o,ji(this,l)),this},t.staggerFrom=function(r,s,o,a,l,u,c){return o.runBackwards=1,vu(o).immediateRender=Si(o.immediateRender),this.staggerTo(r,s,o,a,l,u,c)},t.staggerFromTo=function(r,s,o,a,l,u,c,h){return a.startAt=o,vu(a).immediateRender=Si(a.immediateRender),this.staggerTo(r,s,a,l,u,c,h)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,u=this._dur,c=r<=0?0:Ht(r),h=this._zTime<0!=r<0&&(this._initted||!u),f,d,g,x,m,p,v,y,S,E,T,_;if(this!==Vt&&c>l&&r>=0&&(c=l),c!==this._tTime||o||h){if(a!==this._time&&u&&(c+=this._time-a,r+=this._time-a),f=c,S=this._start,y=this._ts,p=!y,h&&(u||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(T=this._yoyo,m=u+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,o);if(f=Ht(c%m),c===l?(x=this._repeat,f=u):(E=Ht(c/m),x=~~E,x&&x===E&&(f=u,x--),f>u&&(f=u)),E=gl(this._tTime,m),!a&&this._tTime&&E!==x&&this._tTime-E*m-this._dur<=0&&(E=x),T&&x&1&&(f=u-f,_=1),x!==E&&!this._lock){var M=T&&E&1,D=M===(T&&x&1);if(x<E&&(M=!M),a=M?0:c%u?u:c,this._lock=1,this.render(a||(_?0:Ht(x*m)),s,!u)._lock=0,this._tTime=c,!s&&this.parent&&ki(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,E=x),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(u=this._dur,l=this._tDur,D&&(this._lock=2,a=M?u:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=NA(this,Ht(a),Ht(f)),v&&(c-=f-(f=v._start))),this._tTime=c,this._time=f,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&c&&u&&!s&&!E&&(ki(this,"onStart"),this._tTime!==c))return this;if(f>=a&&r>=0)for(d=this._first;d;){if(g=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!p){v=0,g&&(c+=this._zTime=-At);break}}d=g}else{d=this._last;for(var R=r<0?r:f;d;){if(g=d._prev,(d._act||R<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(R-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(R-d._start)*d._ts,s,o||In&&B_(d)),f!==this._time||!this._ts&&!p){v=0,g&&(c+=this._zTime=R?-At:At);break}}d=g}}if(v&&!s&&(this.pause(),v.render(f>=a?0:-At)._zTime=f>=a?1:-1,this._ts))return this._start=S,ch(this),this.render(r,s,o);this._onUpdate&&!s&&ki(this,"onUpdate",!0),(c===l&&this._tTime>=this.totalDuration()||!c&&a)&&(S===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((r||!u)&&(c===l&&this._ts>0||!c&&this._ts<0)&&co(this,1),!s&&!(r<0&&!a)&&(c||a||!l)&&(ki(this,c===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(Ss(s)||(s=ji(this,s,r)),!(r instanceof Qu)){if(jn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Cn(r))return this.addLabel(r,s);if(Qt(r))r=fn.delayedCall(0,r);else return this}return this!==r?Ir(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-ir);for(var l=[],u=this._first;u;)u._start>=a&&(u instanceof fn?s&&l.push(u):(o&&l.push(u),r&&l.push.apply(l,u.getChildren(!0,s,o)))),u=u._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return Cn(r)?this.removeLabel(r):Qt(r)?this.killTweensOf(r):(r.parent===this&&uh(this,r),r===this._recent&&(this._recent=this._last),Ho(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ht(Oi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=ji(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=fn.delayedCall(0,s||ju,o);return a.data="isPause",this._hasPause=1,Ir(this,a,ji(this,r))},t.removePause=function(r){var s=this._first;for(r=ji(this,r);s;)s._start===r&&s.data==="isPause"&&co(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Hs!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=rr(r),l=this._first,u=Ss(s),c;l;)l instanceof fn?AA(l._targets,a)&&(u?(!Hs||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(c=l.getTweensOf(a,s)).length&&o.push.apply(o,c),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=ji(o,r),l=s,u=l.startAt,c=l.onStart,h=l.onStartParams,f=l.immediateRender,d,g=fn.to(o,Wi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(u&&"time"in u?u.time:o._time))/o.timeScale())||At,onStart:function(){if(o.pause(),!d){var m=s.duration||Math.abs((a-(u&&"time"in u?u.time:o._time))/o.timeScale());g._dur!==m&&_l(g,m,0,1).render(g._time,!0,!0),d=1}c&&c.apply(g,h||[])}},s));return f?g.render(0):g},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,Wi({startAt:{time:ji(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Fv(this,ji(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Fv(this,ji(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+At)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,u;for(r=Ht(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(u in l)l[u]>=o&&(l[u]+=r);return Ho(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Ho(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=ir,u,c,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(h=o.parent;a;)u=a._prev,a._dirty&&a.totalDuration(),c=a._start,c>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Ir(o,a,c-a._delay,1)._lock=0):l=c,c<0&&a._ts&&(s-=c,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=Ht(c/o._ts),o._time-=c,o._tTime-=c),o.shiftChildren(-c,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=u;_l(o,o===Vt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(Vt._ts&&(OM(Vt,Rd(r,Vt)),IM=Oi.frame),Oi.frame>=Nv){Nv+=Hi.autoSleep||120;var s=Vt._first;if((!s||!s._ts)&&Hi.autoSleep&&Oi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Oi.sleep()}}},e}(Qu);Wi(hi.prototype,{_lock:0,_hasPause:0,_forcing:0});var KA=function(e,t,i,r,s,o,a){var l=new Mi(this._pt,e,t,0,1,aE,null,s),u=0,c=0,h,f,d,g,x,m,p,v;for(l.b=i,l.e=r,i+="",r+="",(p=~r.indexOf("random("))&&(r=Ku(r)),o&&(v=[i,r],o(v,e,t),i=v[0],r=v[1]),f=i.match(Vh)||[];h=Vh.exec(r);)g=h[0],x=r.substring(u,h.index),d?d=(d+1)%5:x.substr(-5)==="rgba("&&(d=1),g!==f[c++]&&(m=parseFloat(f[c-1])||0,l._pt={_next:l._pt,p:x||c===1?x:",",s:m,c:g.charAt(1)==="="?Qa(m,g)-m:parseFloat(g)-m,m:d&&d<4?Math.round:0},u=Vh.lastIndex);return l.c=u<r.length?r.substring(u,r.length):"",l.fp=a,(PM.test(r)||p)&&(l.e=0),this._pt=l,l},z_=function(e,t,i,r,s,o,a,l,u,c){Qt(r)&&(r=r(s||0,e,o));var h=e[t],f=i!=="get"?i:Qt(h)?u?e[t.indexOf("set")||!Qt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](u):e[t]():h,d=Qt(h)?u?tR:sE:G_,g;if(Cn(r)&&(~r.indexOf("random(")&&(r=Ku(r)),r.charAt(1)==="="&&(g=Qa(f,r)+(Yn(f)||0),(g||g===0)&&(r=g))),!c||f!==r||Dm)return!isNaN(f*r)&&r!==""?(g=new Mi(this._pt,e,t,+f||0,r-(f||0),typeof h=="boolean"?iR:oE,0,d),u&&(g.fp=u),a&&g.modifier(a,this,e),this._pt=g):(!h&&!(t in e)&&U_(t,r),KA.call(this,e,t,f,r,d,l||Hi.stringFilter,u))},ZA=function(e,t,i,r,s){if(Qt(e)&&(e=Su(e,s,t,i,r)),!Wr(e)||e.style&&e.nodeType||jn(e)||CM(e))return Cn(e)?Su(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=Su(e[a],s,t,i,r);return o},iE=function(e,t,i,r,s,o){var a,l,u,c;if(Ii[e]&&(a=new Ii[e]).init(s,a.rawVars?t[e]:ZA(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=l=new Mi(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==Wa))for(u=i._ptLookup[i._targets.indexOf(s)],c=a._props.length;c--;)u[a._props[c]]=l;return a},Hs,Dm,H_=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,u=r.onUpdate,c=r.runBackwards,h=r.yoyoEase,f=r.keyframes,d=r.autoRevert,g=e._dur,x=e._startAt,m=e._targets,p=e.parent,v=p&&p.data==="nested"?p.vars.targets:m,y=e._overwrite==="auto"&&!D_,S=e.timeline,E=r.easeReverse||h,T,_,M,D,R,I,U,W,L,H,$,F,B;if(S&&(!f||!s)&&(s="none"),e._ease=Go(s,$u.ease),e._rEase=E&&(Go(E)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||f&&!r.stagger){if(W=m[0]?zo(m[0]).harness:0,F=W&&r[W.prop],T=Ad(r,O_),x&&(x._zTime<0&&x.progress(1),t<0&&c&&a&&!d?x.render(-1,!0):x.revert(c&&g?Ff:TA),x._lazy=0),o){if(co(e._startAt=fn.set(m,Wi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!x&&Si(l),startAt:null,delay:0,onUpdate:u&&function(){return ki(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(In||!a&&!d)&&e._startAt.revert(Ff),a&&g&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(c&&g&&!x){if(t&&(a=!1),M=Wi({overwrite:!1,data:"isFromStart",lazy:a&&!x&&Si(l),immediateRender:a,stagger:0,parent:p},T),F&&(M[W.prop]=F),co(e._startAt=fn.set(m,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(In?e._startAt.revert(Ff):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,At,At);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&Si(l)||l&&!g,_=0;_<m.length;_++){if(R=m[_],U=R._gsap||k_(m)[_]._gsap,e._ptLookup[_]=H={},Am[U.id]&&no.length&&wd(),$=v===m?_:v.indexOf(R),W&&(L=new W).init(R,F||T,e,$,v)!==!1&&(e._pt=D=new Mi(e._pt,R,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(k){H[k]=D}),L.priority&&(I=1)),!W||F)for(M in T)Ii[M]&&(L=iE(M,T,e,$,R,v))?L.priority&&(I=1):H[M]=D=z_.call(e,R,M,"get",T[M],$,v,0,r.stringFilter);e._op&&e._op[_]&&e.kill(R,e._op[_]),y&&e._pt&&(Hs=e,Vt.killTweensOf(R,H,e.globalTime(t)),B=!e.parent,Hs=0),e._pt&&l&&(Am[U.id]=1)}I&&lE(e),e._onInit&&e._onInit(e)}e._onUpdate=u,e._initted=(!e._op||e._pt)&&!B,f&&t<=0&&S.render(ir,!0,!0)},QA=function(e,t,i,r,s,o,a,l){var u=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,h,f,d;if(!u)for(u=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(c=f[d][t],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return Dm=1,e.vars[t]="+=0",H_(e,a),Dm=0,l?qu(t+" not eligible for reset. Try splitting into individual properties"):1;u.push(c)}for(d=u.length;d--;)h=u[d],c=h._pt||h,c.s=(r||r===0)&&!s?r:c.s+(r||0)+o*c.c,c.c=i-c.s,h.e&&(h.e=tn(i)+Yn(h.e)),h.b&&(h.b=c.s+Yn(h.b))},JA=function(e,t){var i=e[0]?zo(e[0]).harness:0,r=i&&i.aliases,s,o,a,l;if(!r)return t;s=ml({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},eR=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if(jn(t))a=i[e]||(i[e]=[]),t.forEach(function(l,u){return a.push({t:u/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Su=function(e,t,i,r,s){return Qt(e)?e.call(t,i,r,s):Cn(e)&&~e.indexOf("random(")?Ku(e):e},bd=F_+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",rE={};yi(bd+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return rE[n]=1});bd=bd.split(",");var fn=function(n){AM(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:vu(r))||this;var l=a.vars,u=l.duration,c=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,g=l.keyframes,x=l.defaults,m=l.scrollTrigger,p=r.parent||Vt,v=(jn(i)||CM(i)?Ss(i[0]):"length"in r)?[i]:rr(i),y,S,E,T,_,M,D,R;if(a._targets=v.length?k_(v):qu("GSAP target "+i+" not found. https://gsap.com",!Hi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,g||f||Bc(u)||Bc(c)){r=a.vars;var I=r.easeReverse||r.yoyoEase;if(y=a.timeline=new hi({data:"nested",defaults:x||{},targets:p&&p.data==="nested"?p.vars.targets:v}),y.kill(),y.parent=y._dp=es(a),y._start=0,f||Bc(u)||Bc(c)){if(T=v.length,D=f&&XM(f),Wr(f))for(_ in f)~bd.indexOf(_)&&(R||(R={}),R[_]=f[_]);for(S=0;S<T;S++)E=Ad(r,rE),E.stagger=0,I&&(E.easeReverse=I),R&&ml(E,R),M=v[S],E.duration=+Su(u,es(a),S,M,v),E.delay=(+Su(c,es(a),S,M,v)||0)-a._delay,!f&&T===1&&E.delay&&(a._delay=c=E.delay,a._start+=c,E.delay=0),y.to(M,E,D?D(S,M,v):0),y._ease=lt.none;y.duration()?u=c=0:a.timeline=0}else if(g){vu(Wi(y.vars.defaults,{ease:"none"})),y._ease=Go(g.ease||r.ease||"none");var U=0,W,L,H;if(jn(g))g.forEach(function($){return y.to(v,$,">")}),y.duration();else{E={};for(_ in g)_==="ease"||_==="easeEach"||eR(_,g[_],E,g.easeEach);for(_ in E)for(W=E[_].sort(function($,F){return $.t-F.t}),U=0,S=0;S<W.length;S++)L=W[S],H={ease:L.e,duration:(L.t-(S?W[S-1].t:0))/100*u},H[_]=L.v,y.to(v,H,U),U+=H.duration;y.duration()<u&&y.to({},{duration:u-y.duration()})}}u||a.duration(u=y.duration())}else a.timeline=0;return d===!0&&!D_&&(Hs=es(a),Vt.killTweensOf(v),Hs=0),Ir(p,es(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(h||!u&&!g&&a._start===Ht(p._time)&&Si(h)&&PA(es(a))&&p.data!=="nested")&&(a._tTime=-At,a.render(Math.max(0,-c)||0)),m&&HM(es(a),m),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,u=this._dur,c=r<0,h=r>l-At&&!c?l:r<At?0:r,f,d,g,x,m,p,v,y;if(!u)LA(this,r,s,o);else if(h!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(f=h,y=this.timeline,this._repeat){if(x=u+this._rDelay,this._repeat<-1&&c)return this.totalTime(x*100+r,s,o);if(f=Ht(h%x),h===l?(g=this._repeat,f=u):(m=Ht(h/x),g=~~m,g&&g===m?(f=u,g--):f>u&&(f=u)),p=this._yoyo&&g&1,p&&(f=u-f),m=gl(this._tTime,x),f===a&&!o&&this._initted&&g===m)return this._tTime=h,this;g!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&f!==x&&this._initted&&(this._lock=o=1,this.render(Ht(x*g),!0).invalidate()._lock=0)}if(!this._initted){if(GM(this,c?r:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(u!==this._dur)return this.render(r,s,o)}if(this._rEase){var S=f<a;if(S!==this._inv){var E=S?a:u-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(S?-1:1)/E:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/u);if(this._from&&(this.ratio=v=1-v),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!m&&(ki(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;y&&y.render(r<0?r:y._dur*y._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(c&&Rm(this,r,s,o),ki(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!s&&this.parent&&ki(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(c&&!this._onUpdate&&Rm(this,r,!0,!0),(r||!u)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&co(this,1),!s&&!(c&&!a)&&(h||a||p)&&(ki(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){Zu||Oi.wake(),this._ts||this.play();var u=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||H_(this,u),c=this._ease(u/this._dur),QA(this,r,s,o,a,c,u,l)?this.resetTo(r,s,o,a,1):(fh(this,0),this.parent||BM(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?eu(this):this.scrollTrigger&&this.scrollTrigger.kill(!!In),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Hs&&Hs.vars.overwrite!==!0)._first||eu(this),this.parent&&o!==this.timeline.totalDuration()&&_l(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?rr(r):a,u=this._ptLookup,c=this._pt,h,f,d,g,x,m,p;if((!s||s==="all")&&CA(a,l))return s==="all"&&(this._pt=0),eu(this);for(h=this._op=this._op||[],s!=="all"&&(Cn(s)&&(x={},yi(s,function(v){return x[v]=1}),s=x),s=JA(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){f=u[p],s==="all"?(h[p]=s,g=f,d={}):(d=h[p]=h[p]||{},g=s);for(x in g)m=f&&f[x],m&&((!("kill"in m.d)||m.d.kill(x)===!0)&&uh(this,m,"_pt"),delete f[x]),d!=="all"&&(d[x]=1)}return this._initted&&!this._pt&&c&&eu(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return xu(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return xu(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return Vt.killTweensOf(r,s,o)},e}(Qu);Wi(fn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});yi("staggerTo,staggerFrom,staggerFromTo",function(n){fn[n]=function(){var e=new hi,t=Cm.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var G_=function(e,t,i){return e[t]=i},sE=function(e,t,i){return e[t](i)},tR=function(e,t,i,r){return e[t](r.fp,i)},nR=function(e,t,i){return e.setAttribute(t,i)},V_=function(e,t){return Qt(e[t])?sE:L_(e[t])&&e.setAttribute?nR:G_},oE=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},iR=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},aE=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},W_=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},rR=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},sR=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?uh(this,t,"_pt"):t.dep||(i=1),t=r;return!i},oR=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},lE=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},Mi=function(){function n(t,i,r,s,o,a,l,u,c){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||oE,this.d=l||this,this.set=u||G_,this.pr=c||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=oR,this.m=i,this.mt=s,this.tween=r},n}();yi(F_+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return O_[n]=1});Vi.TweenMax=Vi.TweenLite=fn;Vi.TimelineLite=Vi.TimelineMax=hi;Vt=new hi({sortChildren:!1,defaults:$u,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Hi.stringFilter=eE;var Vo=[],Bf={},aR=[],Bv=0,lR=0,qh=function(e){return(Bf[e]||aR).map(function(t){return t()})},Ju=function(){var e=Date.now(),t=[];e-Bv>2&&(qh("matchMediaInit"),Vo.forEach(function(i){var r=i.queries,s=i.conditions,o,a,l,u;for(a in r)o=Pr.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,u=1);u&&(i.revert(),l&&t.push(i))}),qh("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),Bv=e,qh("matchMedia"))},uE=function(){function n(t,i){this.selector=i&&bm(i),this.data=[],this._r=[],this.isReverted=!1,this.id=lR++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){Qt(i)&&(s=r,r=i,i=Qt);var o=this,a=function(){var u=Bt,c=o.selector,h;return u&&u!==o&&u.data.push(o),s&&(o.selector=bm(s)),Bt=o,h=r.apply(o,arguments),Qt(h)&&o._r.push(h),Bt=u,o.selector=c,o.isReverted=!1,h};return o.last=a,i===Qt?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var r=Bt;Bt=null,i(this),Bt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof fn&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var a=s.getTweens(),l=s.data.length,u;l--;)u=s.data[l],u.data==="isFlip"&&(u.revert(),u.getChildren(!0,!0,!1).forEach(function(c){return a.splice(a.indexOf(c),1)}));for(a.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,h){return h.g-c.g||-1/0}).forEach(function(c){return c.t.revert(i)}),l=s.data.length;l--;)u=s.data[l],u instanceof hi?u.data!=="nested"&&(u.scrollTrigger&&u.scrollTrigger.revert(),u.kill()):!(u instanceof fn)&&u.revert&&u.revert(i);s._r.forEach(function(c){return c(i,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=Vo.length;o--;)Vo[o].id===this.id&&Vo.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ju):a.removeEventListener("change",Ju)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n}(),uR=function(){function n(t){this.contexts=[],this.scope=t,Bt&&Bt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){Wr(i)||(i={matches:i});var o=new uE(0,s||this.scope),a=o.conditions={},l,u,c;Bt&&!o.selector&&(o.selector=Bt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(u in i)u==="all"?c=1:(l=Pr.matchMedia(i[u]),l&&(Vo.indexOf(o)<0&&Vo.push(o),(a[u]=l.matches)&&(c=1),l.addListener?l.addListener(Ju):l.addEventListener("change",Ju),(o._mqs||(o._mqs=[])).push(l)));return c&&r(o,function(h){return o.add(null,h)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),Pd={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return ZM(r)})},timeline:function(e){return new hi(e)},getTweensOf:function(e,t){return Vt.getTweensOf(e,t)},getProperty:function(e,t,i,r){Cn(e)&&(e=rr(e)[0]);var s=zo(e||{}).get,o=i?kM:FM;return i==="native"&&(i=""),e&&(t?o((Ii[t]&&Ii[t].get||s)(e,t,i,r)):function(a,l,u){return o((Ii[a]&&Ii[a].get||s)(e,a,l,u))})},quickSetter:function(e,t,i){if(e=rr(e),e.length>1){var r=e.map(function(c){return Ai.quickSetter(c,t,i)}),s=r.length;return function(c){for(var h=s;h--;)r[h](c)}}e=e[0]||{};var o=Ii[t],a=zo(e),l=a.harness&&(a.harness.aliases||{})[t]||t,u=o?function(c){var h=new o;Wa._pt=0,h.init(e,i?c+i:c,Wa,0,[e]),h.render(1,h),Wa._pt&&W_(1,Wa)}:a.set(e,l);return o?u:function(c){return u(e,l,i?c+i:c,a,1)}},quickTo:function(e,t,i){var r,s=Ai.to(e,Wi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),o=function(l,u,c){return s.resetTo(t,l,u,c)};return o.tween=s,o},isTweening:function(e){return Vt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Go(e.ease,$u.ease)),Iv($u,e||{})},config:function(e){return Iv(Hi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!Ii[a]&&!Vi[a]&&qu(t+" effect requires "+a+" plugin.")}),Wh[t]=function(a,l,u){return i(rr(a),Wi(l||{},s),u)},o&&(hi.prototype[t]=function(a,l,u){return this.add(Wh[t](a,Wr(l)?l:(u=l)&&{},this),u)})},registerEase:function(e,t){lt[e]=Go(t)},parseEase:function(e,t){return arguments.length?Go(e,t):lt},getById:function(e){return Vt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new hi(e),r,s;for(i.smoothChildTiming=Si(e.smoothChildTiming),Vt.remove(i),i._dp=0,i._time=i._tTime=Vt._time,r=Vt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof fn&&r.vars.onComplete===r._targets[0]))&&Ir(i,r,r._start-r._delay),r=s;return Ir(Vt,i,0),i},context:function(e,t){return e?new uE(e,t):Bt},matchMedia:function(e){return new uR(e)},matchMediaRefresh:function(){return Vo.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Ju()},addEventListener:function(e,t){var i=Bf[e]||(Bf[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Bf[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:zA,wrapYoyo:HA,distribute:XM,random:$M,snap:YM,normalize:BA,getUnit:Yn,clamp:UA,splitColor:QM,toArray:rr,selector:bm,mapRange:jM,pipe:FA,unitize:kA,interpolate:GA,shuffle:WM},install:LM,effects:Wh,ticker:Oi,updateRoot:hi.updateRoot,plugins:Ii,globalTimeline:Vt,core:{PropTween:Mi,globals:NM,Tween:fn,Timeline:hi,Animation:Qu,getCache:zo,_removeLinkedListItem:uh,reverting:function(){return In},context:function(e){return e&&Bt&&(Bt.data.push(e),e._ctx=Bt),Bt},suppressOverwrites:function(e){return D_=e}}};yi("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return Pd[n]=fn[n]});Oi.add(hi.updateRoot);Wa=Pd.to({},{duration:0});var cR=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},fR=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=cR(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},jh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,u;if(Cn(s)&&(l={},yi(s,function(c){return l[c]=1}),s=l),t){l={};for(u in s)l[u]=t(s[u]);s=l}fR(a,s)}}}},Ai=Pd.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)In?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},jh("roundProps",Pm),jh("modifiers"),jh("snap",YM))||Pd;fn.version=hi.version=Ai.version="3.15.1";DM=1;N_()&&vl();lt.Power0;lt.Power1;lt.Power2;lt.Power3;lt.Power4;lt.Linear;lt.Quad;lt.Cubic;lt.Quart;lt.Quint;lt.Strong;lt.Elastic;lt.Back;lt.SteppedEase;lt.Bounce;lt.Sine;lt.Expo;lt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var zv,Gs,Ja,X_,Oo,Hv,Y_,dR=function(){return typeof window<"u"},ys={},Po=180/Math.PI,el=Math.PI/180,fa=Math.atan2,Gv=1e8,$_=/([A-Z])/g,hR=/(left|right|width|margin|padding|x)/i,pR=/[\s,\(]\S/,Ur={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Lm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},mR=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},gR=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},_R=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},vR=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},cE=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},fE=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},xR=function(e,t,i){return e.style[t]=i},SR=function(e,t,i){return e.style.setProperty(t,i)},yR=function(e,t,i){return e._gsap[t]=i},MR=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},ER=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},TR=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},Wt="transform",Ei=Wt+"Origin",wR=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in ys&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Ur[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=ns(r,a)}):this.tfm[e]=o.x?o[e]:ns(r,e),e===Ei&&(this.tfm.zOrigin=o.zOrigin);else return Ur.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(Wt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Ei,t,"")),e=Wt}(s||t)&&this.props.push(e,t,s[e])},dE=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},AR=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace($_,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Y_(),(!s||!s.isStart)&&!i[Wt]&&(dE(i),r.zOrigin&&i[Ei]&&(i[Ei]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},hE=function(e,t){var i={target:e,props:[],revert:AR,save:wR};return e._gsap||Ai.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},pE,Nm=function(e,t){var i=Gs.createElementNS?Gs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Gs.createElement(e);return i&&i.style?i:Gs.createElement(e)},Bi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace($_,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,xl(t)||t,1)||""},Vv="O,Moz,ms,Ms,Webkit".split(","),xl=function(e,t,i){var r=t||Oo,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Vv[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Vv[o]:"")+e},Im=function(){dR()&&window.document&&(zv=window,Gs=zv.document,Ja=Gs.documentElement,Oo=Nm("div")||{style:{}},Nm("div"),Wt=xl(Wt),Ei=Wt+"Origin",Oo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",pE=!!xl("perspective"),Y_=Ai.core.reverting,X_=1)},Wv=function(e){var t=e.ownerSVGElement,i=Nm("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),Ja.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),Ja.removeChild(i),s},Xv=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},mE=function(e){var t,i;try{t=e.getBBox()}catch{t=Wv(e),i=1}return t&&(t.width||t.height)||i||(t=Wv(e)),t&&!t.width&&!t.x&&!t.y?{x:+Xv(e,["x","cx","x1"])||0,y:+Xv(e,["y","cy","y1"])||0,width:0,height:0}:t},gE=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&mE(e))},fo=function(e,t){if(t){var i=e.style,r;t in ys&&t!==Ei&&(t=Wt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace($_,"-$1").toLowerCase())):i.removeAttribute(t)}},Vs=function(e,t,i,r,s,o){var a=new Mi(e._pt,t,i,0,1,o?fE:cE);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},Yv={deg:1,rad:1,turn:1},RR={grid:1,flex:1},ho=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=Oo.style,l=hR.test(t),u=e.tagName.toLowerCase()==="svg",c=(u?"client":"offset")+(l?"Width":"Height"),h=100,f=r==="px",d=r==="%",g,x,m,p;if(r===o||!s||Yv[r]||Yv[o])return s;if(o!=="px"&&!f&&(s=n(e,t,i,"px")),p=e.getCTM&&gE(e),(d||o==="%")&&(ys[t]||~t.indexOf("adius")))return g=p?e.getBBox()[l?"width":"height"]:e[c],tn(d?s/g*h:s/100*g);if(a[l?"width":"height"]=h+(f?o:r),x=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!u?e:e.parentNode,p&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===Gs||!x.appendChild)&&(x=Gs.body),m=x._gsap,m&&d&&m.width&&l&&m.time===Oi.time&&!m.uncache)return tn(s/m.width*h);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+r,g=e[c],v?e.style[t]=v:fo(e,t)}else(d||o==="%")&&!RR[Bi(x,"display")]&&(a.position=Bi(e,"position")),x===e&&(a.position="static"),x.appendChild(Oo),g=Oo[c],x.removeChild(Oo),a.position="absolute";return l&&d&&(m=zo(x),m.time=Oi.time,m.width=x[c]),tn(f?g*s/h:g&&s?h/g*s:0)},ns=function(e,t,i,r){var s;return X_||Im(),t in Ur&&t!=="transform"&&(t=Ur[t],~t.indexOf(",")&&(t=t.split(",")[0])),ys[t]&&t!=="transform"?(s=tc(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Ld(Bi(e,Ei))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Dd[t]&&Dd[t](e,t,i)||Bi(e,t)||UM(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?ho(e,t,s,i)+i:s},CR=function(e,t,i,r){if(!i||i==="none"){var s=xl(t,e,1),o=s&&Bi(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=Bi(e,"borderTopColor"))}var a=new Mi(this._pt,e.style,t,0,1,aE),l=0,u=0,c,h,f,d,g,x,m,p,v,y,S,E;if(a.b=i,a.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=Bi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(x=e.style[t],e.style[t]=r,r=Bi(e,t)||r,x?e.style[t]=x:fo(e,t)),c=[i,r],eE(c),i=c[0],r=c[1],f=i.match(Va)||[],E=r.match(Va)||[],E.length){for(;h=Va.exec(r);)m=h[0],v=r.substring(l,h.index),g?g=(g+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(g=1),m!==(x=f[u++]||"")&&(d=parseFloat(x)||0,S=x.substr((d+"").length),m.charAt(1)==="="&&(m=Qa(d,m)+S),p=parseFloat(m),y=m.substr((p+"").length),l=Va.lastIndex-y.length,y||(y=y||Hi.units[t]||S,l===r.length&&(r+=y,a.e+=y)),S!==y&&(d=ho(e,t,x,y)||0),a._pt={_next:a._pt,p:v||u===1?v:",",s:d,c:p-d,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?fE:cE;return PM.test(r)&&(a.e=0),this._pt=a,a},$v={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},bR=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=$v[i]||i,t[1]=$v[r]||r,t.join(" ")},PR=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,l,u;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),u=s.length;--u>-1;)a=s[u],ys[a]&&(l=1,a=a==="transformOrigin"?Ei:Wt),fo(i,a);l&&(fo(i,Wt),o&&(o.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",tc(i,1),o.uncache=1,dE(r)))}},Dd={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new Mi(e._pt,t,i,0,0,PR);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},ec=[1,0,0,1,0,0],_E={},vE=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},qv=function(e){var t=Bi(e,Wt);return vE(t)?ec:t.substr(7).match(bM).map(tn)},q_=function(e,t){var i=e._gsap||zo(e),r=e.style,s=qv(e),o,a,l,u;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?ec:s):(s===ec&&!e.offsetParent&&e!==Ja&&!i.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(u=1,a=e.nextElementSibling,Ja.appendChild(e)),s=qv(e),l?r.display=l:fo(e,"display"),u&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ja.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Um=function(e,t,i,r,s,o){var a=e._gsap,l=s||q_(e,!0),u=a.xOrigin||0,c=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],g=l[1],x=l[2],m=l[3],p=l[4],v=l[5],y=t.split(" "),S=parseFloat(y[0])||0,E=parseFloat(y[1])||0,T,_,M,D;i?l!==ec&&(_=d*m-g*x)&&(M=S*(m/_)+E*(-x/_)+(x*v-m*p)/_,D=S*(-g/_)+E*(d/_)-(d*v-g*p)/_,S=M,E=D):(T=mE(e),S=T.x+(~y[0].indexOf("%")?S/100*T.width:S),E=T.y+(~(y[1]||y[0]).indexOf("%")?E/100*T.height:E)),r||r!==!1&&a.smooth?(p=S-u,v=E-c,a.xOffset=h+(p*d+v*x)-p,a.yOffset=f+(p*g+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=E,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[Ei]="0px 0px",o&&(Vs(o,a,"xOrigin",u,S),Vs(o,a,"yOrigin",c,E),Vs(o,a,"xOffset",h,a.xOffset),Vs(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+E)},tc=function(e,t){var i=e._gsap||new nE(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),u=Bi(e,Ei)||"0",c,h,f,d,g,x,m,p,v,y,S,E,T,_,M,D,R,I,U,W,L,H,$,F,B,k,C,Z,ce,De,q,ue;return c=h=f=x=m=p=v=y=S=0,d=g=1,i.svg=!!(e.getCTM&&gE(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Wt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Wt]!=="none"?l[Wt]:"")),r.scale=r.rotate=r.translate="none"),_=q_(e,i.svg),i.svg&&(i.uncache?(B=e.getBBox(),u=i.xOrigin-B.x+"px "+(i.yOrigin-B.y)+"px",F=""):F=!t&&e.getAttribute("data-svg-origin"),Um(e,F||u,!!F||i.originIsAbsolute,i.smooth!==!1,_)),E=i.xOrigin||0,T=i.yOrigin||0,_!==ec&&(I=_[0],U=_[1],W=_[2],L=_[3],c=H=_[4],h=$=_[5],_.length===6?(d=Math.sqrt(I*I+U*U),g=Math.sqrt(L*L+W*W),x=I||U?fa(U,I)*Po:0,v=W||L?fa(W,L)*Po+x:0,v&&(g*=Math.abs(Math.cos(v*el))),i.svg&&(c-=E-(E*I+T*W),h-=T-(E*U+T*L))):(ue=_[6],De=_[7],C=_[8],Z=_[9],ce=_[10],q=_[11],c=_[12],h=_[13],f=_[14],M=fa(ue,ce),m=M*Po,M&&(D=Math.cos(-M),R=Math.sin(-M),F=H*D+C*R,B=$*D+Z*R,k=ue*D+ce*R,C=H*-R+C*D,Z=$*-R+Z*D,ce=ue*-R+ce*D,q=De*-R+q*D,H=F,$=B,ue=k),M=fa(-W,ce),p=M*Po,M&&(D=Math.cos(-M),R=Math.sin(-M),F=I*D-C*R,B=U*D-Z*R,k=W*D-ce*R,q=L*R+q*D,I=F,U=B,W=k),M=fa(U,I),x=M*Po,M&&(D=Math.cos(M),R=Math.sin(M),F=I*D+U*R,B=H*D+$*R,U=U*D-I*R,$=$*D-H*R,I=F,H=B),m&&Math.abs(m)+Math.abs(x)>359.9&&(m=x=0,p=180-p),d=tn(Math.sqrt(I*I+U*U+W*W)),g=tn(Math.sqrt($*$+ue*ue)),M=fa(H,$),v=Math.abs(M)>2e-4?M*Po:0,S=q?1/(q<0?-q:q):0),i.svg&&(F=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!vE(Bi(e,Wt)),F&&e.setAttribute("transform",F))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(g*=-1,v+=v<=0?180:-180)),t=t||i.uncache,i.x=c-((i.xPercent=c&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=h-((i.yPercent=h&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=tn(d),i.scaleY=tn(g),i.rotation=tn(x)+a,i.rotationX=tn(m)+a,i.rotationY=tn(p)+a,i.skewX=v+a,i.skewY=y+a,i.transformPerspective=S+o,(i.zOrigin=parseFloat(u.split(" ")[2])||!t&&i.zOrigin||0)&&(r[Ei]=Ld(u)),i.xOffset=i.yOffset=0,i.force3D=Hi.force3D,i.renderTransform=i.svg?LR:pE?xE:DR,i.uncache=0,i},Ld=function(e){return(e=e.split(" "))[0]+" "+e[1]},Kh=function(e,t,i){var r=Yn(t);return tn(parseFloat(t)+parseFloat(ho(e,"x",i+"px",r)))+r},DR=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,xE(e,t)},Mo="0deg",Gl="0px",Eo=") ",xE=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,u=i.rotation,c=i.rotationY,h=i.rotationX,f=i.skewX,d=i.skewY,g=i.scaleX,x=i.scaleY,m=i.transformPerspective,p=i.force3D,v=i.target,y=i.zOrigin,S="",E=p==="auto"&&e&&e!==1||p===!0;if(y&&(h!==Mo||c!==Mo)){var T=parseFloat(c)*el,_=Math.sin(T),M=Math.cos(T),D;T=parseFloat(h)*el,D=Math.cos(T),o=Kh(v,o,_*D*-y),a=Kh(v,a,-Math.sin(T)*-y),l=Kh(v,l,M*D*-y+y)}m!==Gl&&(S+="perspective("+m+Eo),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(E||o!==Gl||a!==Gl||l!==Gl)&&(S+=l!==Gl||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Eo),u!==Mo&&(S+="rotate("+u+Eo),c!==Mo&&(S+="rotateY("+c+Eo),h!==Mo&&(S+="rotateX("+h+Eo),(f!==Mo||d!==Mo)&&(S+="skew("+f+", "+d+Eo),(g!==1||x!==1)&&(S+="scale("+g+", "+x+Eo),v.style[Wt]=S||"translate(0, 0)"},LR=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,u=i.skewX,c=i.skewY,h=i.scaleX,f=i.scaleY,d=i.target,g=i.xOrigin,x=i.yOrigin,m=i.xOffset,p=i.yOffset,v=i.forceCSS,y=parseFloat(o),S=parseFloat(a),E,T,_,M,D;l=parseFloat(l),u=parseFloat(u),c=parseFloat(c),c&&(c=parseFloat(c),u+=c,l+=c),l||u?(l*=el,u*=el,E=Math.cos(l)*h,T=Math.sin(l)*h,_=Math.sin(l-u)*-f,M=Math.cos(l-u)*f,u&&(c*=el,D=Math.tan(u-c),D=Math.sqrt(1+D*D),_*=D,M*=D,c&&(D=Math.tan(c),D=Math.sqrt(1+D*D),E*=D,T*=D)),E=tn(E),T=tn(T),_=tn(_),M=tn(M)):(E=h,M=f,T=_=0),(y&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(y=ho(d,"x",o,"px"),S=ho(d,"y",a,"px")),(g||x||m||p)&&(y=tn(y+g-(g*E+x*_)+m),S=tn(S+x-(g*T+x*M)+p)),(r||s)&&(D=d.getBBox(),y=tn(y+r/100*D.width),S=tn(S+s/100*D.height)),D="matrix("+E+","+T+","+_+","+M+","+y+","+S+")",d.setAttribute("transform",D),v&&(d.style[Wt]=D)},NR=function(e,t,i,r,s){var o=360,a=Cn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Po:1),u=l-r,c=r+u+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(u%=o,u!==u%(o/2)&&(u+=u<0?o:-o)),h==="cw"&&u<0?u=(u+o*Gv)%o-~~(u/o)*o:h==="ccw"&&u>0&&(u=(u-o*Gv)%o-~~(u/o)*o)),e._pt=f=new Mi(e._pt,t,i,r,u,mR),f.e=c,f.u="deg",e._props.push(i),f},jv=function(e,t){for(var i in t)e[i]=t[i];return e},IR=function(e,t,i){var r=jv({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,u,c,h,f,d,g;r.svg?(u=i.getAttribute("transform"),i.setAttribute("transform",""),o[Wt]=t,a=tc(i,1),fo(i,Wt),i.setAttribute("transform",u)):(u=getComputedStyle(i)[Wt],o[Wt]=t,a=tc(i,1),o[Wt]=u);for(l in ys)u=r[l],c=a[l],u!==c&&s.indexOf(l)<0&&(d=Yn(u),g=Yn(c),h=d!==g?ho(i,l,u,g):parseFloat(u),f=parseFloat(c),e._pt=new Mi(e._pt,a,l,h,f-h,Lm),e._pt.u=g||0,e._props.push(l));jv(a,r)};yi("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});Dd[e>1?"border"+n:n]=function(a,l,u,c,h){var f,d;if(arguments.length<4)return f=o.map(function(g){return ns(a,g,u)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(c+"").split(" "),d={},o.forEach(function(g,x){return d[g]=f[x]=f[x]||f[(x-1)/2|0]}),a.init(l,d,h)}});var SE={name:"css",register:Im,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,l=i.vars.startAt,u,c,h,f,d,g,x,m,p,v,y,S,E,T,_,M,D;X_||Im(),this.styles=this.styles||hE(e),M=this.styles.props,this.tween=i;for(x in t)if(x!=="autoRound"&&(c=t[x],!(Ii[x]&&iE(x,t,i,r,e,s)))){if(d=typeof c,g=Dd[x],d==="function"&&(c=c.call(i,r,e,s),d=typeof c),d==="string"&&~c.indexOf("random(")&&(c=Ku(c)),g)g(this,e,x,c,i)&&(_=1);else if(x.substr(0,2)==="--")u=(getComputedStyle(e).getPropertyValue(x)+"").trim(),c+="",io.lastIndex=0,io.test(u)||(m=Yn(u),p=Yn(c),p?m!==p&&(u=ho(e,x,u,p)+p):m&&(c+=m)),this.add(a,"setProperty",u,c,r,s,0,0,x),o.push(x),M.push(x,0,a[x]);else if(d!=="undefined"){if(l&&x in l?(u=typeof l[x]=="function"?l[x].call(i,r,e,s):l[x],Cn(u)&&~u.indexOf("random(")&&(u=Ku(u)),Yn(u+"")||u==="auto"||(u+=Hi.units[x]||Yn(ns(e,x))||""),(u+"").charAt(1)==="="&&(u=ns(e,x))):u=ns(e,x),f=parseFloat(u),v=d==="string"&&c.charAt(1)==="="&&c.substr(0,2),v&&(c=c.substr(2)),h=parseFloat(c),x in Ur&&(x==="autoAlpha"&&(f===1&&ns(e,"visibility")==="hidden"&&h&&(f=0),M.push("visibility",0,a.visibility),Vs(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),x!=="scale"&&x!=="transform"&&(x=Ur[x],~x.indexOf(",")&&(x=x.split(",")[0]))),y=x in ys,y){if(this.styles.save(x),D=c,d==="string"&&c.substring(0,6)==="var(--"){if(c=Bi(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=c,c=Bi(e,"perspective"),R?e.style.perspective=R:fo(e,"perspective")}h=parseFloat(c)}if(S||(E=e._gsap,E.renderTransform&&!t.parseTransform||tc(e,t.parseTransform),T=t.smoothOrigin!==!1&&E.smooth,S=this._pt=new Mi(this._pt,a,Wt,0,1,E.renderTransform,E,0,-1),S.dep=1),x==="scale")this._pt=new Mi(this._pt,E,"scaleY",E.scaleY,(v?Qa(E.scaleY,v+h):h)-E.scaleY||0,Lm),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){M.push(Ei,0,a[Ei]),c=bR(c),E.svg?Um(e,c,0,T,0,this):(p=parseFloat(c.split(" ")[2])||0,p!==E.zOrigin&&Vs(this,E,"zOrigin",E.zOrigin,p),Vs(this,a,x,Ld(u),Ld(c)));continue}else if(x==="svgOrigin"){Um(e,c,1,T,0,this);continue}else if(x in _E){NR(this,E,x,f,v?Qa(f,v+c):c);continue}else if(x==="smoothOrigin"){Vs(this,E,"smooth",E.smooth,c);continue}else if(x==="force3D"){E[x]=c;continue}else if(x==="transform"){IR(this,c,e);continue}}else x in a||(x=xl(x)||x);if(y||(h||h===0)&&(f||f===0)&&!pR.test(c)&&x in a)m=(u+"").substr((f+"").length),h||(h=0),p=Yn(c)||(x in Hi.units?Hi.units[x]:m),m!==p&&(f=ho(e,x,u,p)),this._pt=new Mi(this._pt,y?E:a,x,f,(v?Qa(f,v+h):h)-f,!y&&(p==="px"||x==="zIndex")&&t.autoRound!==!1?vR:Lm),this._pt.u=p||0,y&&D!==c?(this._pt.b=u,this._pt.e=D,this._pt.r=_R):m!==p&&p!=="%"&&(this._pt.b=u,this._pt.r=gR);else if(x in a)CR.call(this,e,x,u,v?v+c:c);else if(x in e)this.add(e,x,u||e[x],v?v+c:c,r,s);else if(x!=="parseTransform"){U_(x,c);continue}y||(x in a?M.push(x,0,a[x]):typeof e[x]=="function"?M.push(x,2,e[x]()):M.push(x,1,u||e[x])),o.push(x)}}_&&lE(this)},render:function(e,t){if(t.tween._time||!Y_())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:ns,aliases:Ur,getSetter:function(e,t,i){var r=Ur[t];return r&&r.indexOf(",")<0&&(t=r),t in ys&&t!==Ei&&(e._gsap.x||ns(e,"x"))?i&&Hv===i?t==="scale"?MR:yR:(Hv=i||{})&&(t==="scale"?ER:TR):e.style&&!L_(e.style[t])?xR:~t.indexOf("-")?SR:V_(e,t)},core:{_removeProperty:fo,_getMatrix:q_}};Ai.utils.checkPrefix=xl;Ai.core.getStyleSaver=hE;(function(n,e,t,i){var r=yi(n+","+e+","+t,function(s){ys[s]=1});yi(e,function(s){Hi.units[s]="deg",_E[s]=1}),Ur[r[13]]=n+","+e,yi(i,function(s){var o=s.split(":");Ur[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");yi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){Hi.units[n]="px"});Ai.registerPlugin(SE);var He=Ai.registerPlugin(SE)||Ai;He.core.Tween;function UR(n,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(n,i.key,i)}}function OR(n,e,t){return e&&UR(n.prototype,e),n}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Dn,zf,pi,Ws,Xs,tl,yE,Do,nl,ME,us,pr,EE,TE=function(){return Dn||typeof window<"u"&&(Dn=window.gsap)&&Dn.registerPlugin&&Dn},wE=1,Xa=[],Je=[],Gr=[],yu=Date.now,Om=function(e,t){return t},FR=function(){var e=nl.core,t=e.bridge||{},i=e._scrollers,r=e._proxies;i.push.apply(i,Je),r.push.apply(r,Gr),Je=i,Gr=r,Om=function(o,a){return t[o](a)}},ro=function(e,t){return~Gr.indexOf(e)&&Gr[Gr.indexOf(e)+1][t]},Mu=function(e){return!!~ME.indexOf(e)},Jn=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:r!==!1,capture:!!s})},Qn=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},zc="scrollLeft",Hc="scrollTop",Fm=function(){return us&&us.isPressed||Je.cache++},Nd=function(e,t){var i=function r(s){if(s||s===0){wE&&pi.history.scrollRestoration!=="manual"&&(pi.history.scrollRestoration="manual");var o=us&&us.isPressed;s=r.v=Math.round(s)||(us&&us.iOS?1:0),e(s),r.cacheID=Je.cache,o&&Om("ss",s)}else(t||Je.cache!==r.cacheID||Om("ref"))&&(r.cacheID=Je.cache,r.v=e());return r.v+r.offset};return i.offset=0,e&&i},si={s:zc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Nd(function(n){return arguments.length?pi.scrollTo(n,vn.sc()):pi.pageXOffset||Ws[zc]||Xs[zc]||tl[zc]||0})},vn={s:Hc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:si,sc:Nd(function(n){return arguments.length?pi.scrollTo(si.sc(),n):pi.pageYOffset||Ws[Hc]||Xs[Hc]||tl[Hc]||0})},fi=function(e,t){return(t&&t._ctx&&t._ctx.selector||Dn.utils.toArray)(e)[0]||(typeof e=="string"&&Dn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},kR=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},po=function(e,t){var i=t.s,r=t.sc;Mu(e)&&(e=Ws.scrollingElement||Xs);var s=Je.indexOf(e),o=r===vn.sc?1:2;!~s&&(s=Je.push(e)-1),Je[s+o]||Jn(e,"scroll",Fm);var a=Je[s+o],l=a||(Je[s+o]=Nd(ro(e,i),!0)||(Mu(e)?r:Nd(function(u){return arguments.length?e[i]=u:e[i]})));return l.target=e,a||(l.smooth=Dn.getProperty(e,"scrollBehavior")==="smooth"),l},km=function(e,t,i){var r=e,s=e,o=yu(),a=o,l=t||50,u=Math.max(500,l*3),c=function(g,x){var m=yu();x||m-o>l?(s=r,r=g,a=o,o=m):i?r+=g:r=s+(g-s)/(m-a)*(o-a)},h=function(){s=r=i?0:r,a=o=0},f=function(g){var x=a,m=s,p=yu();return(g||g===0)&&g!==r&&c(g),o===a||p-a>u?0:(r+(i?m:-m))/((i?p:o)-x)*1e3};return{update:c,reset:h,getVelocity:f}},Vl=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Kv=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},AE=function(){nl=Dn.core.globals().ScrollTrigger,nl&&nl.core&&FR()},RE=function(e){return Dn=e||TE(),!zf&&Dn&&typeof document<"u"&&document.body&&(pi=window,Ws=document,Xs=Ws.documentElement,tl=Ws.body,ME=[pi,Ws,Xs,tl],Dn.utils.clamp,EE=Dn.core.context||function(){},Do="onpointerenter"in tl?"pointer":"mouse",yE=rn.isTouch=pi.matchMedia&&pi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in pi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,pr=rn.eventTypes=("ontouchstart"in Xs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Xs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return wE=0},500),zf=1),nl||AE(),zf};si.op=vn;Je.cache=0;var rn=function(){function n(t){this.init(t)}var e=n.prototype;return e.init=function(i){zf||RE(Dn)||console.warn("Please gsap.registerPlugin(Observer)"),nl||AE();var r=i.tolerance,s=i.dragMinimum,o=i.type,a=i.target,l=i.lineHeight,u=i.debounce,c=i.preventDefault,h=i.onStop,f=i.onStopDelay,d=i.ignore,g=i.wheelSpeed,x=i.event,m=i.onDragStart,p=i.onDragEnd,v=i.onDrag,y=i.onPress,S=i.onRelease,E=i.onRight,T=i.onLeft,_=i.onUp,M=i.onDown,D=i.onChangeX,R=i.onChangeY,I=i.onChange,U=i.onToggleX,W=i.onToggleY,L=i.onHover,H=i.onHoverEnd,$=i.onMove,F=i.ignoreCheck,B=i.isNormalizer,k=i.onGestureStart,C=i.onGestureEnd,Z=i.onWheel,ce=i.onEnable,De=i.onDisable,q=i.onClick,ue=i.scrollSpeed,oe=i.capture,fe=i.allowClicks,pe=i.lockAxis,Fe=i.onLockAxis;this.target=a=fi(a)||Xs,this.vars=i,d&&(d=Dn.utils.toArray(d)),r=r||1e-9,s=s||0,g=g||1,ue=ue||1,o=o||"wheel,touch,pointer",u=u!==!1,l||(l=parseFloat(pi.getComputedStyle(tl).lineHeight)||22);var Mt,Ce,Xe,Ue,Be,ht,ut,Q=this,et=0,sn=0,Rt=i.passive||!c&&i.passive!==!1,st=po(a,si),$t=po(a,vn),en=st(),z=$t(),gt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&pr[0]==="pointerdown",ct=Mu(a),We=a.ownerDocument||Ws,_e=[0,0,0],pt=[0,0,0],Oe=0,Ge=function(){return Oe=yu()},b=function(Se,se){return(Q.event=Se)&&d&&kR(Se.target,d)||se&&gt&&Se.pointerType!=="touch"||F&&F(Se,se)},w=function(){Q._vx.reset(),Q._vy.reset(),Ce.pause(),h&&h(Q)},V=function(){var Se=Q.deltaX=Kv(_e),se=Q.deltaY=Kv(pt),ne=Math.abs(Se)>=r,Me=Math.abs(se)>=r;I&&(ne||Me)&&I(Q,Se,se,_e,pt),ne&&(E&&Q.deltaX>0&&E(Q),T&&Q.deltaX<0&&T(Q),D&&D(Q),U&&Q.deltaX<0!=et<0&&U(Q),et=Q.deltaX,_e[0]=_e[1]=_e[2]=0),Me&&(M&&Q.deltaY>0&&M(Q),_&&Q.deltaY<0&&_(Q),R&&R(Q),W&&Q.deltaY<0!=sn<0&&W(Q),sn=Q.deltaY,pt[0]=pt[1]=pt[2]=0),(Ue||Xe)&&($&&$(Q),Xe&&(m&&Xe===1&&m(Q),v&&v(Q),Xe=0),Ue=!1),ht&&!(ht=!1)&&Fe&&Fe(Q),Be&&(Z(Q),Be=!1),Mt=0},ae=function(Se,se,ne){_e[ne]+=Se,pt[ne]+=se,Q._vx.update(Se),Q._vy.update(se),u?Mt||(Mt=requestAnimationFrame(V)):V()},re=function(Se,se){pe&&!ut&&(Q.axis=ut=Math.abs(Se)>Math.abs(se)?"x":"y",ht=!0),ut!=="y"&&(_e[2]+=Se,Q._vx.update(Se,!0)),ut!=="x"&&(pt[2]+=se,Q._vy.update(se,!0)),u?Mt||(Mt=requestAnimationFrame(V)):V()},me=function(Se){if(!b(Se,1)){Se=Vl(Se,c);var se=Se.clientX,ne=Se.clientY,Me=se-Q.x,ie=ne-Q.y,Ae=Q.isDragging;Q.x=se,Q.y=ne,(Ae||(Me||ie)&&(Math.abs(Q.startX-se)>=s||Math.abs(Q.startY-ne)>=s))&&(Xe||(Xe=Ae?2:1),Ae||(Q.isDragging=!0),re(Me,ie))}},ye=Q.onPress=function(le){b(le,1)||le&&le.button||(Q.axis=ut=null,Ce.pause(),Q.isPressed=!0,le=Vl(le),et=sn=0,Q.startX=Q.x=le.clientX,Q.startY=Q.y=le.clientY,Q._vx.reset(),Q._vy.reset(),Jn(B?a:We,pr[1],me,Rt,!0),Q.deltaX=Q.deltaY=0,y&&y(Q))},X=Q.onRelease=function(le){if(!b(le,1)){Qn(B?a:We,pr[1],me,!0);var Se=!isNaN(Q.y-Q.startY),se=Q.isDragging,ne=se&&(Math.abs(Q.x-Q.startX)>3||Math.abs(Q.y-Q.startY)>3),Me=Vl(le);!ne&&Se&&(Q._vx.reset(),Q._vy.reset(),c&&fe&&Dn.delayedCall(.08,function(){if(yu()-Oe>300&&!le.defaultPrevented){if(le.target.click)le.target.click();else if(We.createEvent){var ie=We.createEvent("MouseEvents");ie.initMouseEvent("click",!0,!0,pi,1,Me.screenX,Me.screenY,Me.clientX,Me.clientY,!1,!1,!1,!1,0,null),le.target.dispatchEvent(ie)}}})),Q.isDragging=Q.isGesturing=Q.isPressed=!1,h&&se&&!B&&Ce.restart(!0),Xe&&V(),p&&se&&p(Q),S&&S(Q,ne)}},te=function(Se){return Se.touches&&Se.touches.length>1&&(Q.isGesturing=!0)&&k(Se,Q.isDragging)},he=function(){return(Q.isGesturing=!1)||C(Q)},N=function(Se){if(!b(Se)){var se=st(),ne=$t();ae((se-en)*ue,(ne-z)*ue,1),en=se,z=ne,h&&Ce.restart(!0)}},ee=function(Se){if(!b(Se)){Se=Vl(Se,c),Z&&(Be=!0);var se=(Se.deltaMode===1?l:Se.deltaMode===2?pi.innerHeight:1)*g;ae(Se.deltaX*se,Se.deltaY*se,0),h&&!B&&Ce.restart(!0)}},J=function(Se){if(!b(Se)){var se=Se.clientX,ne=Se.clientY,Me=se-Q.x,ie=ne-Q.y;Q.x=se,Q.y=ne,Ue=!0,h&&Ce.restart(!0),(Me||ie)&&re(Me,ie)}},ve=function(Se){Q.event=Se,L(Q)},de=function(Se){Q.event=Se,H(Q)},xe=function(Se){return b(Se)||Vl(Se,c)&&q(Q)};Ce=Q._dc=Dn.delayedCall(f||.25,w).pause(),Q.deltaX=Q.deltaY=0,Q._vx=km(0,50,!0),Q._vy=km(0,50,!0),Q.scrollX=st,Q.scrollY=$t,Q.isDragging=Q.isGesturing=Q.isPressed=!1,EE(this),Q.enable=function(le){return Q.isEnabled||(Jn(ct?We:a,"scroll",Fm),o.indexOf("scroll")>=0&&Jn(ct?We:a,"scroll",N,Rt,oe),o.indexOf("wheel")>=0&&Jn(a,"wheel",ee,Rt,oe),(o.indexOf("touch")>=0&&yE||o.indexOf("pointer")>=0)&&(Jn(a,pr[0],ye,Rt,oe),Jn(We,pr[2],X),Jn(We,pr[3],X),fe&&Jn(a,"click",Ge,!0,!0),q&&Jn(a,"click",xe),k&&Jn(We,"gesturestart",te),C&&Jn(We,"gestureend",he),L&&Jn(a,Do+"enter",ve),H&&Jn(a,Do+"leave",de),$&&Jn(a,Do+"move",J)),Q.isEnabled=!0,Q.isDragging=Q.isGesturing=Q.isPressed=Ue=Xe=!1,Q._vx.reset(),Q._vy.reset(),en=st(),z=$t(),le&&le.type&&ye(le),ce&&ce(Q)),Q},Q.disable=function(){Q.isEnabled&&(Xa.filter(function(le){return le!==Q&&Mu(le.target)}).length||Qn(ct?We:a,"scroll",Fm),Q.isPressed&&(Q._vx.reset(),Q._vy.reset(),Qn(B?a:We,pr[1],me,!0)),Qn(ct?We:a,"scroll",N,oe),Qn(a,"wheel",ee,oe),Qn(a,pr[0],ye,oe),Qn(We,pr[2],X),Qn(We,pr[3],X),Qn(a,"click",Ge,!0),Qn(a,"click",xe),Qn(We,"gesturestart",te),Qn(We,"gestureend",he),Qn(a,Do+"enter",ve),Qn(a,Do+"leave",de),Qn(a,Do+"move",J),Q.isEnabled=Q.isPressed=Q.isDragging=!1,De&&De(Q))},Q.kill=Q.revert=function(){Q.disable();var le=Xa.indexOf(Q);le>=0&&Xa.splice(le,1),us===Q&&(us=0)},Xa.push(Q),B&&Mu(a)&&(us=Q),Q.enable(x)},OR(n,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),n}();rn.version="3.15.1";rn.create=function(n){return new rn(n)};rn.register=RE;rn.getAll=function(){return Xa.slice()};rn.getById=function(n){return Xa.filter(function(e){return e.vars.id===n})[0]};TE()&&Dn.registerPlugin(rn);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Pe,Ca,Qe,Et,Ui,yt,j_,Id,nc,Eu,nu,Gc,Vn,dh,Bm,ii,Zv,Qv,ba,CE,Zh,bE,ti,zm,PE,DE,Ls,Hm,K_,il,Z_,so,Gm,Qh,Vc=1,Wn=Date.now,Jh=Wn(),or=0,iu=0,Jv=function(e,t,i){var r=Ni(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},ex=function(e,t){return t&&(!Ni(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},BR=function n(){return iu&&requestAnimationFrame(n)},tx=function(){return dh=1},nx=function(){return dh=0},Dr=function(e){return e},ru=function(e){return Math.round(e*1e5)/1e5||0},LE=function(){return typeof window<"u"},NE=function(){return Pe||LE()&&(Pe=window.gsap)&&Pe.registerPlugin&&Pe},Qo=function(e){return!!~j_.indexOf(e)},IE=function(e){return(e==="Height"?Z_:Qe["inner"+e])||Ui["client"+e]||yt["client"+e]},UE=function(e){return ro(e,"getBoundingClientRect")||(Qo(e)?function(){return Xf.width=Qe.innerWidth,Xf.height=Z_,Xf}:function(){return is(e)})},zR=function(e,t,i){var r=i.d,s=i.d2,o=i.a;return(o=ro(e,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(t?IE(s):e["client"+s])||0}},HR=function(e,t){return!t||~Gr.indexOf(e)?UE(e):function(){return Xf}},Or=function(e,t){var i=t.s,r=t.d2,s=t.d,o=t.a;return Math.max(0,(i="scroll"+r)&&(o=ro(e,i))?o()-UE(e)()[s]:Qo(e)?(Ui[i]||yt[i])-IE(r):e[i]-e["offset"+r])},Wc=function(e,t){for(var i=0;i<ba.length;i+=3)(!t||~t.indexOf(ba[i+1]))&&e(ba[i],ba[i+1],ba[i+2])},Ni=function(e){return typeof e=="string"},$n=function(e){return typeof e=="function"},su=function(e){return typeof e=="number"},Lo=function(e){return typeof e=="object"},Wl=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},da=function(e,t,i){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);r&&r.totalTime&&(e.callbackAnimation=r)}},ha=Math.abs,OE="left",FE="top",Q_="right",J_="bottom",Wo="width",Xo="height",Tu="Right",wu="Left",Au="Top",Ru="Bottom",cn="padding",Ji="margin",Sl="Width",e0="Height",gn="px",er=function(e){return Qe.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},GR=function(e){var t=er(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},ix=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},is=function(e,t){var i=t&&er(e)[Bm]!=="matrix(1, 0, 0, 1, 0, 0)"&&Pe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),r},Ud=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},kE=function(e){var t=[],i=e.labels,r=e.duration(),s;for(s in i)t.push(i[s]/r);return t},VR=function(e){return function(t){return Pe.utils.snap(kE(e),t)}},t0=function(e){var t=Pe.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return i?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return t(r);if(s>0){for(r-=o,a=0;a<i.length;a++)if(i[a]>=r)return i[a];return i[a-1]}else for(a=i.length,r+=o;a--;)if(i[a]<=r)return i[a];return i[0]}:function(r,s,o){o===void 0&&(o=.001);var a=t(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:t(s<0?r-e:r+e)}},WR=function(e){return function(t,i){return t0(kE(e))(t,i.direction)}},Xc=function(e,t,i,r){return i.split(",").forEach(function(s){return e(t,s,r)})},wn=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:!r,capture:!!s})},Tn=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},Yc=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},rx={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},$c={toggleActions:"play",anticipatePin:0},Od={top:0,left:0,center:.5,bottom:1,right:1},Hf=function(e,t){if(Ni(e)){var i=e.indexOf("="),r=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(r*=t/100),e=e.substr(0,i-1)),e=r+(e in Od?Od[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},qc=function(e,t,i,r,s,o,a,l){var u=s.startColor,c=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,g=Et.createElement("div"),x=Qo(i)||ro(i,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,p=x?yt:i.tagName==="IFRAME"?i.contentDocument.body:i,v=e.indexOf("start")!==-1,y=v?u:c,S="border-color:"+y+";font-size:"+h+";color:"+y+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((m||l)&&x?"fixed;":"absolute;"),(m||l||!x)&&(S+=(r===vn?Q_:J_)+":"+(o+parseFloat(f))+"px;"),a&&(S+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=v,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=S,g.innerText=t||t===0?e+"-"+t:e,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+r.op.d2],Gf(g,0,r,v),g},Gf=function(e,t,i,r){var s={display:"block"},o=i[r?"os2":"p2"],a=i[r?"p2":"os2"];e._isFlipped=r,s[i.a+"Percent"]=r?-100:0,s[i.a]=r?"1px":0,s["border"+o+Sl]=1,s["border"+a+Sl]=0,s[i.p]=t+"px",Pe.set(e,s)},Ze=[],Vm={},ic,sx=function(){return Wn()-or>34&&(ic||(ic=requestAnimationFrame(ds)))},pa=function(){(!ti||!ti.isPressed||ti.startX>yt.clientWidth)&&(Je.cache++,ti?ic||(ic=requestAnimationFrame(ds)):ds(),or||ea("scrollStart"),or=Wn())},ep=function(){DE=Qe.innerWidth,PE=Qe.innerHeight},ou=function(e){Je.cache++,(e===!0||!Vn&&!bE&&!Et.fullscreenElement&&!Et.webkitFullscreenElement&&(!zm||DE!==Qe.innerWidth||Math.abs(Qe.innerHeight-PE)>Qe.innerHeight*.25))&&Id.restart(!0)},Jo={},XR=[],BE=function n(){return Tn(Ke,"scrollEnd",n)||Fo(!0)},ea=function(e){return Jo[e]&&Jo[e].map(function(t){return t()})||XR},Di=[],zE=function(e){for(var t=0;t<Di.length;t+=5)(!e||Di[t+4]&&Di[t+4].query===e)&&(Di[t].style.cssText=Di[t+1],Di[t].getBBox&&Di[t].setAttribute("transform",Di[t+2]||""),Di[t+3].uncache=1)},HE=function(){Je.cache++,Je.forEach(function(e){return $n(e)&&(e.rec=e())})},n0=function(e,t){var i;for(ii=0;ii<Ze.length;ii++)i=Ze[ii],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));so=!0,t&&zE(t),t||ea("revert")},GE=function(e,t){Je.cache++,(t||!ri)&&Je.forEach(function(i){return $n(i)&&i.cacheID++&&(i.rec=0)}),Ni(e)&&(K_=e,Qe.history.scrollRestoration!==e&&(Qe.history.scrollRestoration=e))},ri,Yo=0,ox,YR=function(){if(ox!==Yo){var e=ox=Yo;requestAnimationFrame(function(){return e===Yo&&Fo(!0)})}},VE=function(){yt.appendChild(il),Z_=!ti&&il.offsetHeight||Qe.innerHeight,yt.removeChild(il)},ax=function(e){return nc(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Fo=function(e,t){if(Ui=Et.documentElement,yt=Et.body,j_=[Qe,Et,Ui,yt],or&&!e&&!so){wn(Ke,"scrollEnd",BE);return}VE(),ri=Ke.isRefreshing=!0,so||HE();var i=ea("refreshInit");CE&&Ke.sort(),t||n0(),Je.forEach(function(r){$n(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),Ze.slice(0).forEach(function(r){return r.refresh()}),so=!1,Ze.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),Gm=1,ax(!0),Ze.forEach(function(r){var s=Or(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),ax(!1),Gm=0,i.forEach(function(r){return r&&r.render&&r.render(-1)}),Je.forEach(function(r){$n(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),GE(K_,1),Id.pause(),Yo++,ri=2,ds(2),Ze.forEach(function(r){return $n(r.vars.onRefresh)&&r.vars.onRefresh(r)}),ri=Ke.isRefreshing=!1,ea("refresh")},Wm=0,Vf=1,Cu,ds=function(e){if(e===2||!ri&&!so){Ke.isUpdating=!0,Cu&&Cu.update(0);var t=Ze.length,i=Wn(),r=i-Jh>=50,s=t&&Ze[0].scroll();if(Vf=Wm>s?-1:1,ri||(Wm=s),r&&(or&&!dh&&i-or>200&&(or=0,ea("scrollEnd")),nu=Jh,Jh=i),Vf<0){for(ii=t;ii-- >0;)Ze[ii]&&Ze[ii].update(0,r);Vf=1}else for(ii=0;ii<t;ii++)Ze[ii]&&Ze[ii].update(0,r);Ke.isUpdating=!1}ic=0},Xm=[OE,FE,J_,Q_,Ji+Ru,Ji+Tu,Ji+Au,Ji+wu,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Wf=Xm.concat([Wo,Xo,"boxSizing","max"+Sl,"max"+e0,"position",Ji,cn,cn+Au,cn+Tu,cn+Ru,cn+wu]),$R=function(e,t,i){rl(i);var r=e._gsap;if(r.spacerIsNative)rl(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},tp=function(e,t,i,r){if(!e._gsap.swappedIn){for(var s=Xm.length,o=t.style,a=e.style,l;s--;)l=Xm[s],o[l]=i[l];o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[J_]=a[Q_]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Wo]=Ud(e,si)+gn,o[Xo]=Ud(e,vn)+gn,o[cn]=a[Ji]=a[FE]=a[OE]="0",rl(r),a[Wo]=a["max"+Sl]=i[Wo],a[Xo]=a["max"+e0]=i[Xo],a[cn]=i[cn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},qR=/([A-Z])/g,rl=function(e){if(e){var t=e.t.style,i=e.length,r=0,s,o;for((e.t._gsap||Pe.core.getCache(e.t)).uncache=1;r<i;r+=2)o=e[r+1],s=e[r],o?t[s]=o:t[s]&&t.removeProperty(s.replace(qR,"-$1").toLowerCase())}},jc=function(e){for(var t=Wf.length,i=e.style,r=[],s=0;s<t;s++)r.push(Wf[s],i[Wf[s]]);return r.t=e,r},jR=function(e,t,i){for(var r=[],s=e.length,o=i?8:0,a;o<s;o+=2)a=e[o],r.push(a,a in t?t[a]:e[o+1]);return r.t=e.t,r},Xf={left:0,top:0},lx=function(e,t,i,r,s,o,a,l,u,c,h,f,d,g){$n(e)&&(e=e(l)),Ni(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?Hf("0"+e.substr(3),i):0));var x=d?d.time():0,m,p,v;if(d&&d.seek(0),isNaN(e)||(e=+e),su(e))d&&(e=Pe.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),a&&Gf(a,i,r,!0);else{$n(t)&&(t=t(l));var y=(e||"0").split(" "),S,E,T,_;v=fi(t,l)||yt,S=is(v)||{},(!S||!S.left&&!S.top)&&er(v).display==="none"&&(_=v.style.display,v.style.display="block",S=is(v),_?v.style.display=_:v.style.removeProperty("display")),E=Hf(y[0],S[r.d]),T=Hf(y[1]||"0",i),e=S[r.p]-u[r.p]-c+E+s-T,a&&Gf(a,T,r,i-T<20||a._isStart&&T>20),i-=i-T}if(g&&(l[g]=e||-.001,e<0&&(e=0)),o){var M=e+i,D=o._isStart;m="scroll"+r.d2,Gf(o,M,r,D&&M>20||!D&&(h?Math.max(yt[m],Ui[m]):o.parentNode[m])<=M+1),h&&(u=is(a),h&&(o.style[r.op.p]=u[r.op.p]-r.op.m-o._offset+gn))}return d&&v&&(m=is(v),d.seek(f),p=is(v),d._caScrollDist=m[r.p]-p[r.p],e=e/d._caScrollDist*f),d&&d.seek(x),d?e:Math.round(e)},KR=/(webkit|moz|length|cssText|inset)/i,ux=function(e,t,i,r){if(e.parentNode!==t){var s=e.style,o,a;if(t===yt){e._stOrig=s.cssText,a=er(e);for(o in a)!+o&&!KR.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=i,s.left=r}else s.cssText=e._stOrig;Pe.core.getCache(e).uncache=1,t.appendChild(e)}},WE=function(e,t,i){var r=t,s=r;return function(o){var a=Math.round(e());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,i&&i()),s=r,r=Math.round(o),r}},Kc=function(e,t,i){var r={};r[t.p]="+="+i,Pe.set(e,r)},cx=function(e,t){var i=po(e,t),r="_scroll"+t.p2,s=function o(a,l,u,c,h){var f=o.tween,d=l.onComplete,g={};u=u||i();var x=WE(i,u,function(){f.kill(),o.tween=0});return h=c&&h||0,c=c||a-u,f&&f.kill(),l[r]=a,l.inherit=!1,l.modifiers=g,g[r]=function(){return x(u+c*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){Je.cache++,o.tween&&ds()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=Pe.to(e,l),f};return e[r]=i,i.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},wn(e,"wheel",i.wheelHandler),Ke.isTouch&&wn(e,"touchmove",i.wheelHandler),s},Ke=function(){function n(t,i){Ca||n.register(Pe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Hm(this),this.init(t,i)}var e=n.prototype;return e.init=function(i,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!iu){this.update=this.refresh=this.kill=Dr;return}i=ix(Ni(i)||su(i)||i.nodeType?{trigger:i}:i,$c);var s=i,o=s.onUpdate,a=s.toggleClass,l=s.id,u=s.onToggle,c=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,g=s.pinSpacing,x=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,v=s.onSnapComplete,y=s.once,S=s.snap,E=s.pinReparent,T=s.pinSpacer,_=s.containerAnimation,M=s.fastScrollEnd,D=s.preventOverlaps,R=i.horizontal||i.containerAnimation&&i.horizontal!==!1?si:vn,I=!h&&h!==0,U=fi(i.scroller||Qe),W=Pe.core.getCache(U),L=Qo(U),H=("pinType"in i?i.pinType:ro(U,"pinType")||L&&"fixed")==="fixed",$=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],F=I&&i.toggleActions.split(" "),B="markers"in i?i.markers:$c.markers,k=L?0:parseFloat(er(U)["border"+R.p2+Sl])||0,C=this,Z=i.onRefreshInit&&function(){return i.onRefreshInit(C)},ce=zR(U,L,R),De=HR(U,L),q=0,ue=0,oe=0,fe=po(U,R),pe,Fe,Mt,Ce,Xe,Ue,Be,ht,ut,Q,et,sn,Rt,st,$t,en,z,gt,ct,We,_e,pt,Oe,Ge,b,w,V,ae,re,me,ye,X,te,he,N,ee,J,ve,de;if(C._startClamp=C._endClamp=!1,C._dir=R,m*=45,C.scroller=U,C.scroll=_?_.time.bind(_):fe,Ce=fe(),so&&fe.rec==null&&(fe.rec=Ce),C.vars=i,r=r||i.animation,"refreshPriority"in i&&(CE=1,i.refreshPriority===-9999&&(Cu=C)),W.tweenScroll=W.tweenScroll||{top:cx(U,vn),left:cx(U,si)},C.tweenTo=pe=W.tweenScroll[R.p],C.scrubDuration=function(ne){te=su(ne)&&ne,te?X?X.duration(ne):X=Pe.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:te,paused:!0,onComplete:function(){return p&&p(C)}}):(X&&X.progress(1).kill(),X=0)},r&&(r.vars.lazy=!1,r._initted&&!C.isReverted||r.vars.immediateRender!==!1&&i.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),C.animation=r.pause(),r.scrollTrigger=C,C.scrubDuration(h),me=0,l||(l=r.vars.id)),S&&((!Lo(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in yt.style&&Pe.set(L?[yt,Ui]:U,{scrollBehavior:"auto"}),Je.forEach(function(ne){return $n(ne)&&ne.target===(L?Et.scrollingElement||Ui:U)&&(ne.smooth=!1)}),Mt=$n(S.snapTo)?S.snapTo:S.snapTo==="labels"?VR(r):S.snapTo==="labelsDirectional"?WR(r):S.directional!==!1?function(ne,Me){return t0(S.snapTo)(ne,Wn()-ue<500?0:Me.direction)}:Pe.utils.snap(S.snapTo),he=S.duration||{min:.1,max:2},he=Lo(he)?Eu(he.min,he.max):Eu(he,he),N=Pe.delayedCall(S.delay||te/2||.1,function(){var ne=fe(),Me=Wn()-ue<500,ie=pe.tween;if((Me||Math.abs(C.getVelocity())<10)&&!ie&&!dh&&q!==ne){var Ae=(ne-Ue)/st,tt=r&&!I?r.totalProgress():Ae,$e=Me?0:(tt-ye)/(Wn()-nu)*1e3||0,Ot=Pe.utils.clamp(-Ae,1-Ae,ha($e/2)*$e/.185),on=Ae+(S.inertia===!1?0:Ot),Ft,Ct,St=S,hn=St.onStart,bt=St.onInterrupt,On=St.onComplete;if(Ft=Mt(on,C),su(Ft)||(Ft=on),Ct=Math.max(0,Math.round(Ue+Ft*st)),ne<=Be&&ne>=Ue&&Ct!==ne){if(ie&&!ie._initted&&ie.data<=ha(Ct-ne))return;S.inertia===!1&&(Ot=Ft-Ae),pe(Ct,{duration:he(ha(Math.max(ha(on-tt),ha(Ft-tt))*.185/$e/.05||0)),ease:S.ease||"power3",data:ha(Ct-ne),onInterrupt:function(){return N.restart(!0)&&bt&&da(C,bt)},onComplete:function(){C.update(),q=fe(),r&&!I&&(X?X.resetTo("totalProgress",Ft,r._tTime/r._tDur):r.progress(Ft)),me=ye=r&&!I?r.totalProgress():C.progress,v&&v(C),On&&da(C,On)}},ne,Ot*st,Ct-ne-Ot*st),hn&&da(C,hn,pe.tween)}}else C.isActive&&q!==ne&&N.restart(!0)}).pause()),l&&(Vm[l]=C),f=C.trigger=fi(f||d!==!0&&d),de=f&&f._gsap&&f._gsap.stRevert,de&&(de=de(C)),d=d===!0?f:fi(d),Ni(a)&&(a={targets:f,className:a}),d&&(g===!1||g===Ji||(g=!g&&d.parentNode&&d.parentNode.style&&er(d.parentNode).display==="flex"?!1:cn),C.pin=d,Fe=Pe.core.getCache(d),Fe.spacer?$t=Fe.pinState:(T&&(T=fi(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),Fe.spacerIsNative=!!T,T&&(Fe.spacerState=jc(T))),Fe.spacer=gt=T||Et.createElement("div"),gt.classList.add("pin-spacer"),l&&gt.classList.add("pin-spacer-"+l),Fe.pinState=$t=jc(d)),i.force3D!==!1&&Pe.set(d,{force3D:!0}),C.spacer=gt=Fe.spacer,re=er(d),Ge=re[g+R.os2],We=Pe.getProperty(d),_e=Pe.quickSetter(d,R.a,gn),tp(d,gt,re),z=jc(d)),B){sn=Lo(B)?ix(B,rx):rx,Q=qc("scroller-start",l,U,R,sn,0),et=qc("scroller-end",l,U,R,sn,0,Q),ct=Q["offset"+R.op.d2];var xe=fi(ro(U,"content")||U);ht=this.markerStart=qc("start",l,xe,R,sn,ct,0,_),ut=this.markerEnd=qc("end",l,xe,R,sn,ct,0,_),_&&(ve=Pe.quickSetter([ht,ut],R.a,gn)),!H&&!(Gr.length&&ro(U,"fixedMarkers")===!0)&&(GR(L?yt:U),Pe.set([Q,et],{force3D:!0}),w=Pe.quickSetter(Q,R.a,gn),ae=Pe.quickSetter(et,R.a,gn))}if(_){var le=_.vars.onUpdate,Se=_.vars.onUpdateParams;_.eventCallback("onUpdate",function(){C.update(0,0,1),le&&le.apply(_,Se||[])})}if(C.previous=function(){return Ze[Ze.indexOf(C)-1]},C.next=function(){return Ze[Ze.indexOf(C)+1]},C.revert=function(ne,Me){if(!Me)return C.kill(!0);var ie=ne!==!1||!C.enabled,Ae=Vn;ie!==C.isReverted&&(ie&&(ee=Math.max(fe(),C.scroll.rec||0),oe=C.progress,J=r&&r.progress()),ht&&[ht,ut,Q,et].forEach(function(tt){return tt.style.display=ie?"none":"block"}),ie&&(Vn=C,C.update(ie)),d&&(!E||!C.isActive)&&(ie?$R(d,gt,$t):tp(d,gt,er(d),b)),ie||C.update(ie),Vn=Ae,C.isReverted=ie)},C.refresh=function(ne,Me,ie,Ae){if(!((Vn||!C.enabled)&&!Me)){if(d&&ne&&or){wn(n,"scrollEnd",BE);return}!ri&&Z&&Z(C),Vn=C,pe.tween&&!ie&&(pe.tween.kill(),pe.tween=0),X&&X.pause(),x&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(G){return G.vars.immediateRender&&G.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var tt=ce(),$e=De(),Ot=_?_.duration():Or(U,R),on=st<=.01||!st,Ft=0,Ct=Ae||0,St=Lo(ie)?ie.end:i.end,hn=i.endTrigger||f,bt=Lo(ie)?ie.start:i.start||(i.start===0||!f?0:d?"0 0":"0 100%"),On=C.pinnedContainer=i.pinnedContainer&&fi(i.pinnedContainer,C),Ri=f&&Math.max(0,Ze.indexOf(C))||0,qt=Ri,an,pn,Ci,ua,mn,jt,$i,Nl,Sc,Ts,A,O,K;for(B&&Lo(ie)&&(O=Pe.getProperty(Q,R.p),K=Pe.getProperty(et,R.p));qt-- >0;)jt=Ze[qt],jt.end||jt.refresh(0,1)||(Vn=C),$i=jt.pin,$i&&($i===f||$i===d||$i===On)&&!jt.isReverted&&(Ts||(Ts=[]),Ts.unshift(jt),jt.revert(!0,!0)),jt!==Ze[qt]&&(Ri--,qt--);for($n(bt)&&(bt=bt(C)),bt=Jv(bt,"start",C),Ue=lx(bt,f,tt,R,fe(),ht,Q,C,$e,k,H,Ot,_,C._startClamp&&"_startClamp")||(d?-.001:0),$n(St)&&(St=St(C)),Ni(St)&&!St.indexOf("+=")&&(~St.indexOf(" ")?St=(Ni(bt)?bt.split(" ")[0]:"")+St:(Ft=Hf(St.substr(2),tt),St=Ni(bt)?bt:(_?Pe.utils.mapRange(0,_.duration(),_.scrollTrigger.start,_.scrollTrigger.end,Ue):Ue)+Ft,hn=f)),St=Jv(St,"end",C),Be=Math.max(Ue,lx(St||(hn?"100% 0":Ot),hn,tt,R,fe()+Ft,ut,et,C,$e,k,H,Ot,_,C._endClamp&&"_endClamp"))||-.001,Ft=0,qt=Ri;qt--;)jt=Ze[qt]||{},$i=jt.pin,$i&&jt.start-jt._pinPush<=Ue&&!_&&jt.end>0&&(an=jt.end-(C._startClamp?Math.max(0,jt.start):jt.start),($i===f&&jt.start-jt._pinPush<Ue||$i===On)&&isNaN(bt)&&(Ft+=an*(1-jt.progress)),$i===d&&(Ct+=an));if(Ue+=Ft,Be+=Ft,C._startClamp&&(C._startClamp+=Ft),C._endClamp&&!ri&&(C._endClamp=Be||-.001,Be=Math.min(Be,Or(U,R))),st=Be-Ue||(Ue-=.01)&&.001,on&&(oe=Pe.utils.clamp(0,1,Pe.utils.normalize(Ue,Be,ee))),C._pinPush=Ct,ht&&Ft&&(an={},an[R.a]="+="+Ft,On&&(an[R.p]="-="+fe()),Pe.set([ht,ut],an)),d&&!(Gm&&C.end>=Or(U,R)))an=er(d),ua=R===vn,Ci=fe(),pt=parseFloat(We(R.a))+Ct,!Ot&&Be>1&&(A=(L?Et.scrollingElement||Ui:U).style,A={style:A,value:A["overflow"+R.a.toUpperCase()]},L&&er(yt)["overflow"+R.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+R.a.toUpperCase()]="scroll")),tp(d,gt,an),z=jc(d),pn=is(d,!0),Nl=H&&po(U,ua?si:vn)(),g?(b=[g+R.os2,st+Ct+gn],b.t=gt,qt=g===cn?Ud(d,R)+st+Ct:0,qt&&(b.push(R.d,qt+gn),gt.style.flexBasis!=="auto"&&(gt.style.flexBasis=qt+gn)),rl(b),On&&Ze.forEach(function(G){G.pin===On&&G.vars.pinSpacing!==!1&&(G._subPinOffset=!0)}),H&&fe(ee)):(qt=Ud(d,R),qt&&gt.style.flexBasis!=="auto"&&(gt.style.flexBasis=qt+gn)),H&&(mn={top:pn.top+(ua?Ci-Ue:Nl)+gn,left:pn.left+(ua?Nl:Ci-Ue)+gn,boxSizing:"border-box",position:"fixed"},mn[Wo]=mn["max"+Sl]=Math.ceil(pn.width)+gn,mn[Xo]=mn["max"+e0]=Math.ceil(pn.height)+gn,mn[Ji]=mn[Ji+Au]=mn[Ji+Tu]=mn[Ji+Ru]=mn[Ji+wu]="0",mn[cn]=an[cn],mn[cn+Au]=an[cn+Au],mn[cn+Tu]=an[cn+Tu],mn[cn+Ru]=an[cn+Ru],mn[cn+wu]=an[cn+wu],en=jR($t,mn,E),ri&&fe(0)),r?(Sc=r._initted,Zh(1),r.render(r.duration(),!0,!0),Oe=We(R.a)-pt+st+Ct,V=Math.abs(st-Oe)>1,H&&V&&en.splice(en.length-2,2),r.render(0,!0,!0),Sc||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),Zh(0)):Oe=st,A&&(A.value?A.style["overflow"+R.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+R.a));else if(f&&fe()&&!_)for(pn=f.parentNode;pn&&pn!==yt;)pn._pinOffset&&(Ue-=pn._pinOffset,Be-=pn._pinOffset),pn=pn.parentNode;Ts&&Ts.forEach(function(G){return G.revert(!1,!0)}),C.start=Ue,C.end=Be,Ce=Xe=ri?ee:fe(),!_&&!ri&&!so&&(Ce<ee&&fe(ee),C.scroll.rec=0),C.revert(!1,!0),ue=Wn(),N&&(q=-1,N.restart(!0)),Vn=0,r&&I&&(r._initted||J)&&r.progress()!==J&&r.progress(J||0,!0).render(r.time(),!0,!0),(on||oe!==C.progress||_||x||r&&!r._initted)&&(r&&!I&&(r._initted||oe||r.vars.immediateRender!==!1)&&r.totalProgress(_&&Ue<-.001&&!oe?Pe.utils.normalize(Ue,Be,0):oe,!0),C.progress=on||(Ce-Ue)/st===oe?0:oe),d&&g&&(gt._pinOffset=Math.round(C.progress*Oe)),X&&X.invalidate(),isNaN(O)||(O-=Pe.getProperty(Q,R.p),K-=Pe.getProperty(et,R.p),Kc(Q,R,O),Kc(ht,R,O-(Ae||0)),Kc(et,R,K),Kc(ut,R,K-(Ae||0))),on&&!ri&&C.update(),c&&!ri&&!Rt&&(Rt=!0,c(C),Rt=!1)}},C.getVelocity=function(){return(fe()-Xe)/(Wn()-nu)*1e3||0},C.endAnimation=function(){Wl(C.callbackAnimation),r&&(X?X.progress(1):r.paused()?I||Wl(r,C.direction<0,1):Wl(r,r.reversed()))},C.labelToScroll=function(ne){return r&&r.labels&&(Ue||C.refresh()||Ue)+r.labels[ne]/r.duration()*st||0},C.getTrailing=function(ne){var Me=Ze.indexOf(C),ie=C.direction>0?Ze.slice(0,Me).reverse():Ze.slice(Me+1);return(Ni(ne)?ie.filter(function(Ae){return Ae.vars.preventOverlaps===ne}):ie).filter(function(Ae){return C.direction>0?Ae.end<=Ue:Ae.start>=Be})},C.update=function(ne,Me,ie){if(!(_&&!ie&&!ne)){var Ae=ri===!0?ee:C.scroll(),tt=ne?0:(Ae-Ue)/st,$e=tt<0?0:tt>1?1:tt||0,Ot=C.progress,on,Ft,Ct,St,hn,bt,On,Ri;if(Me&&(Xe=Ce,Ce=_?fe():Ae,S&&(ye=me,me=r&&!I?r.totalProgress():$e)),m&&d&&!Vn&&!Vc&&or&&(!$e&&Ue<Ae+(Ae-Xe)/(Wn()-nu)*m?$e=1e-4:$e===1&&Be>Ae+(Ae-Xe)/(Wn()-nu)*m&&($e=.9999)),$e!==Ot&&C.enabled){if(on=C.isActive=!!$e&&$e<1,Ft=!!Ot&&Ot<1,bt=on!==Ft,hn=bt||!!$e!=!!Ot,C.direction=$e>Ot?1:-1,C.progress=$e,hn&&!Vn&&(Ct=$e&&!Ot?0:$e===1?1:Ot===1?2:3,I&&(St=!bt&&F[Ct+1]!=="none"&&F[Ct+1]||F[Ct],Ri=r&&(St==="complete"||St==="reset"||St in r))),D&&(bt||Ri)&&(Ri||h||!r)&&($n(D)?D(C):C.getTrailing(D).forEach(function(Ci){return Ci.endAnimation()})),I||(X&&!Vn&&!Vc?(X._dp._time-X._start!==X._time&&X.render(X._dp._time-X._start),X.resetTo?X.resetTo("totalProgress",$e,r._tTime/r._tDur):(X.vars.totalProgress=$e,X.invalidate().restart())):r&&r.totalProgress($e,!!(Vn&&(ue||ne)))),d){if(ne&&g&&(gt.style[g+R.os2]=Ge),!H)_e(ru(pt+Oe*$e));else if(hn){if(On=!ne&&$e>Ot&&Be+1>Ae&&Ae+1>=Or(U,R),E)if(!ne&&(on||On)){var qt=is(d,!0),an=Ae-Ue;ux(d,yt,qt.top+(R===vn?an:0)+gn,qt.left+(R===vn?0:an)+gn)}else ux(d,gt);rl(on||On?en:z),V&&$e<1&&on||_e(pt+($e===1&&!On?Oe:0))}}S&&!pe.tween&&!Vn&&!Vc&&N.restart(!0),a&&(bt||y&&$e&&($e<1||!Qh))&&nc(a.targets).forEach(function(Ci){return Ci.classList[on||y?"add":"remove"](a.className)}),o&&!I&&!ne&&o(C),hn&&!Vn?(I&&(Ri&&(St==="complete"?r.pause().totalProgress(1):St==="reset"?r.restart(!0).pause():St==="restart"?r.restart(!0):r[St]()),o&&o(C)),(bt||!Qh)&&(u&&bt&&da(C,u),$[Ct]&&da(C,$[Ct]),y&&($e===1?C.kill(!1,1):$[Ct]=0),bt||(Ct=$e===1?1:3,$[Ct]&&da(C,$[Ct]))),M&&!on&&Math.abs(C.getVelocity())>(su(M)?M:2500)&&(Wl(C.callbackAnimation),X?X.progress(1):Wl(r,St==="reverse"?1:!$e,1))):I&&o&&!Vn&&o(C)}if(ae){var pn=_?Ae/_.duration()*(_._caScrollDist||0):Ae;w(pn+(Q._isFlipped?1:0)),ae(pn)}ve&&ve(-Ae/_.duration()*(_._caScrollDist||0))}},C.enable=function(ne,Me){C.enabled||(C.enabled=!0,wn(U,"resize",ou),L||wn(U,"scroll",pa),Z&&wn(n,"refreshInit",Z),ne!==!1&&(C.progress=oe=0,Ce=Xe=q=fe()),Me!==!1&&C.refresh())},C.getTween=function(ne){return ne&&pe?pe.tween:X},C.setPositions=function(ne,Me,ie,Ae){if(_){var tt=_.scrollTrigger,$e=_.duration(),Ot=tt.end-tt.start;ne=tt.start+Ot*ne/$e,Me=tt.start+Ot*Me/$e}C.refresh(!1,!1,{start:ex(ne,ie&&!!C._startClamp),end:ex(Me,ie&&!!C._endClamp)},Ae),C.update()},C.adjustPinSpacing=function(ne){if(b&&ne){var Me=b.indexOf(R.d)+1;b[Me]=parseFloat(b[Me])+ne+gn,b[1]=parseFloat(b[1])+ne+gn,rl(b)}},C.disable=function(ne,Me){if(ne!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,Me||X&&X.pause(),ee=0,Fe&&(Fe.uncache=1),Z&&Tn(n,"refreshInit",Z),N&&(N.pause(),pe.tween&&pe.tween.kill()&&(pe.tween=0)),!L)){for(var ie=Ze.length;ie--;)if(Ze[ie].scroller===U&&Ze[ie]!==C)return;Tn(U,"resize",ou),L||Tn(U,"scroll",pa)}},C.kill=function(ne,Me){C.disable(ne,Me),X&&!Me&&X.kill(),l&&delete Vm[l];var ie=Ze.indexOf(C);ie>=0&&Ze.splice(ie,1),ie===ii&&Vf>0&&ii--,ie=0,Ze.forEach(function(Ae){return Ae.scroller===C.scroller&&(ie=1)}),ie||ri||so||(C.scroll.rec=0),r&&(r.scrollTrigger=null,ne&&r.revert({kill:!1}),Me||r.kill()),ht&&[ht,ut,Q,et].forEach(function(Ae){return Ae.parentNode&&Ae.parentNode.removeChild(Ae)}),Cu===C&&(Cu=0),d&&(Fe&&(Fe.uncache=1),ie=0,Ze.forEach(function(Ae){return Ae.pin===d&&ie++}),ie||(Fe.spacer=0)),i.onKill&&i.onKill(C)},Ze.push(C),C.enable(!1,!1),de&&de(C),r&&r.add&&!st){var se=C.update;C.update=function(){C.update=se,Je.cache++,Ue||Be||C.refresh()},Pe.delayedCall(.01,C.update),st=.01,Ue=Be=0}else C.refresh();d&&YR()},n.register=function(i){return Ca||(Pe=i||NE(),LE()&&window.document&&n.enable(),Ca=iu),Ca},n.defaults=function(i){if(i)for(var r in i)$c[r]=i[r];return $c},n.disable=function(i,r){iu=0,Ze.forEach(function(o){return o[r?"kill":"disable"](i)}),Tn(Qe,"wheel",pa),Tn(Et,"scroll",pa),clearInterval(Gc),Tn(Et,"touchcancel",Dr),Tn(yt,"touchstart",Dr),Xc(Tn,Et,"pointerdown,touchstart,mousedown",tx),Xc(Tn,Et,"pointerup,touchend,mouseup",nx),Id.kill(),Wc(Tn);for(var s=0;s<Je.length;s+=3)Yc(Tn,Je[s],Je[s+1]),Yc(Tn,Je[s],Je[s+2])},n.enable=function(){if(Qe=window,Et=document,Ui=Et.documentElement,yt=Et.body,Pe){if(nc=Pe.utils.toArray,Eu=Pe.utils.clamp,Hm=Pe.core.context||Dr,Zh=Pe.core.suppressOverwrites||Dr,K_=Qe.history.scrollRestoration||"auto",Wm=Qe.pageYOffset||0,Pe.core.globals("ScrollTrigger",n),yt){iu=1,il=document.createElement("div"),il.style.height="100vh",il.style.position="absolute",VE(),BR(),rn.register(Pe),n.isTouch=rn.isTouch,Ls=rn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),zm=rn.isTouch===1,wn(Qe,"wheel",pa),j_=[Qe,Et,Ui,yt],Pe.matchMedia?(n.matchMedia=function(c){var h=Pe.matchMedia(),f;for(f in c)h.add(f,c[f]);return h},Pe.addEventListener("matchMediaInit",function(){HE(),n0()}),Pe.addEventListener("matchMediaRevert",function(){return zE()}),Pe.addEventListener("matchMedia",function(){Fo(0,1),ea("matchMedia")}),Pe.matchMedia().add("(orientation: portrait)",function(){return ep(),ep})):console.warn("Requires GSAP 3.11.0 or later"),ep(),wn(Et,"scroll",pa);var i=yt.hasAttribute("style"),r=yt.style,s=r.borderTopStyle,o=Pe.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=is(yt),vn.m=Math.round(a.top+vn.sc())||0,si.m=Math.round(a.left+si.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),i||(yt.setAttribute("style",""),yt.removeAttribute("style")),Gc=setInterval(sx,250),Pe.delayedCall(.5,function(){return Vc=0}),wn(Et,"touchcancel",Dr),wn(yt,"touchstart",Dr),Xc(wn,Et,"pointerdown,touchstart,mousedown",tx),Xc(wn,Et,"pointerup,touchend,mouseup",nx),Bm=Pe.utils.checkPrefix("transform"),Wf.push(Bm),Ca=Wn(),Id=Pe.delayedCall(.2,Fo).pause(),ba=[Et,"visibilitychange",function(){var c=Qe.innerWidth,h=Qe.innerHeight;Et.hidden?(Zv=c,Qv=h):(Zv!==c||Qv!==h)&&ou()},Et,"DOMContentLoaded",Fo,Qe,"load",Fo,Qe,"resize",ou],Wc(wn),Ze.forEach(function(c){return c.enable(0,1)}),l=0;l<Je.length;l+=3)Yc(Tn,Je[l],Je[l+1]),Yc(Tn,Je[l],Je[l+2])}else if(Et){var u=function c(){n.enable(),Et.removeEventListener("DOMContentLoaded",c)};Et.addEventListener("DOMContentLoaded",u)}}},n.config=function(i){"limitCallbacks"in i&&(Qh=!!i.limitCallbacks);var r=i.syncInterval;r&&clearInterval(Gc)||(Gc=r)&&setInterval(sx,r),"ignoreMobileResize"in i&&(zm=n.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(Wc(Tn)||Wc(wn,i.autoRefreshEvents||"none"),bE=(i.autoRefreshEvents+"").indexOf("resize")===-1)},n.scrollerProxy=function(i,r){var s=fi(i),o=Je.indexOf(s),a=Qo(s);~o&&Je.splice(o,a?6:2),r&&(a?Gr.unshift(Qe,r,yt,r,Ui,r):Gr.unshift(s,r))},n.clearMatchMedia=function(i){Ze.forEach(function(r){return r._ctx&&r._ctx.query===i&&r._ctx.kill(!0,!0)})},n.isInViewport=function(i,r,s){var o=(Ni(i)?fi(i):i).getBoundingClientRect(),a=o[s?Wo:Xo]*r||0;return s?o.right-a>0&&o.left+a<Qe.innerWidth:o.bottom-a>0&&o.top+a<Qe.innerHeight},n.positionInViewport=function(i,r,s){Ni(i)&&(i=fi(i));var o=i.getBoundingClientRect(),a=o[s?Wo:Xo],l=r==null?a/2:r in Od?Od[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/Qe.innerWidth:(o.top+l)/Qe.innerHeight},n.killAll=function(i){if(Ze.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),i!==!0){var r=Jo.killAll||[];Jo={},r.forEach(function(s){return s()})}},n}();Ke.version="3.15.1";Ke.saveStyles=function(n){return n?nc(n).forEach(function(e){if(e&&e.style){var t=Di.indexOf(e);t>=0&&Di.splice(t,5),Di.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Pe.core.getCache(e),Hm())}}):Di};Ke.revert=function(n,e){return n0(!n,e)};Ke.create=function(n,e){return new Ke(n,e)};Ke.refresh=function(n){return n?ou(!0):(Ca||Ke.register())&&Fo(!0)};Ke.update=function(n){return++Je.cache&&ds(n===!0?2:0)};Ke.clearScrollMemory=GE;Ke.maxScroll=function(n,e){return Or(n,e?si:vn)};Ke.getScrollFunc=function(n,e){return po(fi(n),e?si:vn)};Ke.getById=function(n){return Vm[n]};Ke.getAll=function(){return Ze.filter(function(n){return n.vars.id!=="ScrollSmoother"})};Ke.isScrolling=function(){return!!or};Ke.snapDirectional=t0;Ke.addEventListener=function(n,e){var t=Jo[n]||(Jo[n]=[]);~t.indexOf(e)||t.push(e)};Ke.removeEventListener=function(n,e){var t=Jo[n],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};Ke.batch=function(n,e){var t=[],i={},r=e.interval||.016,s=e.batchMax||1e9,o=function(u,c){var h=[],f=[],d=Pe.delayedCall(r,function(){c(h,f),h=[],f=[]}).pause();return function(g){h.length||d.restart(!0),h.push(g.trigger),f.push(g),s<=h.length&&d.progress(1)}},a;for(a in e)i[a]=a.substr(0,2)==="on"&&$n(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return $n(s)&&(s=s(),wn(Ke,"refresh",function(){return s=e.batchMax()})),nc(n).forEach(function(l){var u={};for(a in i)u[a]=i[a];u.trigger=l,t.push(Ke.create(u))}),t};var fx=function(e,t,i,r){return t>r?e(r):t<0&&e(0),i>r?(r-t)/(i-t):i<0?t/(t-i):1},np=function n(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(rn.isTouch?" pinch-zoom":""):"none",e===Ui&&n(yt,t)},Zc={auto:1,scroll:1},ZR=function(e){var t=e.event,i=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Pe.core.getCache(s),a=Wn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==yt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Zc[(l=er(s)).overflowY]||Zc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==i&&!Qo(s)&&(Zc[(l=er(s)).overflowY]||Zc[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},XE=function(e,t,i,r){return rn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&ZR,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return i&&wn(Et,rn.eventTypes[0],hx,!1,!0)},onDisable:function(){return Tn(Et,rn.eventTypes[0],hx,!0)}})},QR=/(input|label|select|textarea)/i,dx,hx=function(e){var t=QR.test(e.target.tagName);(t||dx)&&(e._gsapAllow=!0,dx=t)},JR=function(e){Lo(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,u=fi(e.target)||Ui,c=Pe.core.globals().ScrollSmoother,h=c&&c.get(),f=Ls&&(e.content&&fi(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),d=po(u,vn),g=po(u,si),x=1,m=(rn.isTouch&&Qe.visualViewport?Qe.visualViewport.scale*Qe.visualViewport.width:Qe.outerWidth)/Qe.innerWidth,p=0,v=$n(r)?function(){return r(a)}:function(){return r||2.8},y,S,E=XE(u,e.type,!0,s),T=function(){return S=!1},_=Dr,M=Dr,D=function(){l=Or(u,vn),M=Eu(Ls?1:0,l),i&&(_=Eu(0,Or(u,si))),y=Yo},R=function(){f._gsap.y=ru(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},I=function(){if(S){requestAnimationFrame(T);var B=ru(a.deltaY/2),k=M(d.v-B);if(f&&k!==d.v+d.offset){d.offset=k-d.v;var C=ru((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",f._gsap.y=C+"px",d.cacheID=Je.cache,ds()}return!0}d.offset&&R(),S=!0},U,W,L,H,$=function(){D(),U.isActive()&&U.vars.scrollY>l&&(d()>l?U.progress(1)&&d(l):U.resetTo("scrollY",l))};return f&&Pe.set(f,{y:"+=0"}),e.ignoreCheck=function(F){return Ls&&F.type==="touchmove"&&I()||x>1.05&&F.type!=="touchstart"||a.isGesturing||F.touches&&F.touches.length>1},e.onPress=function(){S=!1;var F=x;x=ru((Qe.visualViewport&&Qe.visualViewport.scale||1)/m),U.pause(),F!==x&&np(u,x>1.01?!0:i?!1:"x"),W=g(),L=d(),D(),y=Yo},e.onRelease=e.onGestureStart=function(F,B){if(d.offset&&R(),!B)H.restart(!0);else{Je.cache++;var k=v(),C,Z;i&&(C=g(),Z=C+k*.05*-F.velocityX/.227,k*=fx(g,C,Z,Or(u,si)),U.vars.scrollX=_(Z)),C=d(),Z=C+k*.05*-F.velocityY/.227,k*=fx(d,C,Z,Or(u,vn)),U.vars.scrollY=M(Z),U.invalidate().duration(k).play(.01),(Ls&&U.vars.scrollY>=l||C>=l-1)&&Pe.to({},{onUpdate:$,duration:k})}o&&o(F)},e.onWheel=function(){U._ts&&U.pause(),Wn()-p>1e3&&(y=0,p=Wn())},e.onChange=function(F,B,k,C,Z){if(Yo!==y&&D(),B&&i&&g(_(C[2]===B?W+(F.startX-F.x):g()+B-C[1])),k){d.offset&&R();var ce=Z[2]===k,De=ce?L+F.startY-F.y:d()+k-Z[1],q=M(De);ce&&De!==q&&(L+=q-De),d(q)}(k||B)&&ds()},e.onEnable=function(){np(u,i?!1:"x"),Ke.addEventListener("refresh",$),wn(Qe,"resize",$),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=g.smooth=!1),E.enable()},e.onDisable=function(){np(u,!0),Tn(Qe,"resize",$),Ke.removeEventListener("refresh",$),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new rn(e),a.iOS=Ls,Ls&&!d()&&d(1),Ls&&Pe.ticker.add(Dr),H=a._dc,U=Pe.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:WE(d,d(),function(){return U.pause()})},onUpdate:ds,onComplete:H.vars.onComplete}),a};Ke.sort=function(n){if($n(n))return Ze.sort(n);var e=Qe.pageYOffset||0;return Ke.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+Qe.innerHeight}),Ze.sort(n||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};Ke.observe=function(n){return new rn(n)};Ke.normalizeScroll=function(n){if(typeof n>"u")return ti;if(n===!0&&ti)return ti.enable();if(n===!1){ti&&ti.kill(),ti=n;return}var e=n instanceof rn?n:JR(n);return ti&&ti.target===e.target&&ti.kill(),Qo(e.target)&&(ti=e),e};Ke.core={_getVelocityProp:km,_inputObserver:XE,_scrollers:Je,_proxies:Gr,bridge:{ss:function(){or||ea("scrollStart"),or=Wn()},ref:function(){return Vn}}};NE()&&Pe.registerPlugin(Ke);/*!
 * ScrollToPlugin 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var qn,YE,hs,Fr,oo,$E,sl,Qc,qE=function(){return typeof window<"u"},jE=function(){return qn||qE()&&(qn=window.gsap)&&qn.registerPlugin&&qn},KE=function(e){return typeof e=="string"},px=function(e){return typeof e=="function"},rc=function(e,t){var i=t==="x"?"Width":"Height",r="scroll"+i,s="client"+i;return e===hs||e===Fr||e===oo?Math.max(Fr[r],oo[r])-(hs["inner"+i]||Fr[s]||oo[s]):e[r]-e["offset"+i]},sc=function(e,t){var i="scroll"+(t==="x"?"Left":"Top");return e===hs&&(e.pageXOffset!=null?i="page"+t.toUpperCase()+"Offset":e=Fr[i]!=null?Fr:oo),function(){return e[i]}},eC=function(e,t,i,r){if(px(e)&&(e=e(t,i,r)),typeof e!="object")return KE(e)&&e!=="max"&&e.charAt(1)!=="="?{x:e,y:e}:{y:e};if(e.nodeType)return{y:e,x:e};var s={},o;for(o in e)s[o]=o!=="onAutoKill"&&px(e[o])?e[o](t,i,r):e[o];return s},ZE=function(e,t){if(e=$E(e)[0],!e||!e.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};var i=e.getBoundingClientRect(),r=!t||t===hs||t===oo,s=r?{top:Fr.clientTop-(hs.pageYOffset||Fr.scrollTop||oo.scrollTop||0),left:Fr.clientLeft-(hs.pageXOffset||Fr.scrollLeft||oo.scrollLeft||0)}:t.getBoundingClientRect(),o={x:i.left-s.left,y:i.top-s.top};return!r&&t&&(o.x+=sc(t,"x")(),o.y+=sc(t,"y")()),o},mx=function(e,t,i,r,s){return!isNaN(e)&&typeof e!="object"?parseFloat(e)-s:KE(e)&&e.charAt(1)==="="?parseFloat(e.substr(2))*(e.charAt(0)==="-"?-1:1)+r-s:e==="max"?rc(t,i)-s:Math.min(rc(t,i),ZE(e,t)[i]-s)},Ym=function(){qn=jE(),qE()&&qn&&typeof document<"u"&&document.body&&(hs=window,oo=document.body,Fr=document.documentElement,$E=qn.utils.toArray,qn.config({autoKillThreshold:7}),sl=qn.config(),YE=1)},Cl={version:"3.15.1",name:"scrollTo",rawVars:1,register:function(e){qn=e,Ym()},init:function(e,t,i,r,s){YE||Ym();var o=this,a=qn.getProperty(e,"scrollSnapType");o.isWin=e===hs,o.target=e,o.tween=i,t=eC(t,r,e,s),o.vars=t,o.autoKill=!!("autoKill"in t?t:sl).autoKill,o.getX=sc(e,"x"),o.getY=sc(e,"y"),o.x=o.xPrev=o.getX(),o.y=o.yPrev=o.getY(),Qc||(Qc=qn.core.globals().ScrollTrigger),qn.getProperty(e,"scrollBehavior")==="smooth"&&qn.set(e,{scrollBehavior:"auto"}),a&&a!=="none"&&(o.snap=1,o.snapInline=e.style.scrollSnapType,e.style.scrollSnapType="none"),t.x!=null?(o.add(o,"x",o.x,mx(t.x,e,"x",o.x,t.offsetX||0),r,s),o._props.push("scrollTo_x")):o.skipX=1,t.y!=null?(o.add(o,"y",o.y,mx(t.y,e,"y",o.y,t.offsetY||0),r,s),o._props.push("scrollTo_y")):o.skipY=1},render:function(e,t){for(var i=t._pt,r=t.target,s=t.tween,o=t.autoKill,a=t.xPrev,l=t.yPrev,u=t.isWin,c=t.snap,h=t.snapInline,f,d,g,x,m;i;)i.r(e,i.d),i=i._next;f=u||!t.skipX?t.getX():a,d=u||!t.skipY?t.getY():l,g=d-l,x=f-a,m=sl.autoKillThreshold,t.x<0&&(t.x=0),t.y<0&&(t.y=0),o&&(!t.skipX&&(x>m||x<-m)&&f<rc(r,"x")&&(t.skipX=1),!t.skipY&&(g>m||g<-m)&&d<rc(r,"y")&&(t.skipY=1),t.skipX&&t.skipY&&(s.kill(),t.vars.onAutoKill&&t.vars.onAutoKill.apply(s,t.vars.onAutoKillParams||[]))),u?hs.scrollTo(t.skipX?f:t.x,t.skipY?d:t.y):(t.skipY||(r.scrollTop=t.y),t.skipX||(r.scrollLeft=t.x)),c&&(e===1||e===0)&&(d=r.scrollTop,f=r.scrollLeft,h?r.style.scrollSnapType=h:r.style.removeProperty("scroll-snap-type"),r.scrollTop=d+1,r.scrollLeft=f+1,r.scrollTop=d,r.scrollLeft=f),t.xPrev=t.x,t.yPrev=t.y,Qc&&Qc.update()},kill:function(e){var t=e==="scrollTo",i=this._props.indexOf(e);return(t||e==="scrollTo_x")&&(this.skipX=1),(t||e==="scrollTo_y")&&(this.skipY=1),i>-1&&this._props.splice(i,1),!this._props.length}};Cl.max=rc;Cl.getOffset=ZE;Cl.buildGetter=sc;Cl.config=function(n){sl||Ym()||(sl=qn.config());for(var e in n)sl[e]=n[e]};jE()&&qn.registerPlugin(Cl);He.registerPlugin(Ke,Cl);const Tr=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,QE=()=>window.matchMedia("(pointer: coarse)").matches,i0=n=>He.to(window,{duration:Tr()?0:1.3,scrollTo:{y:`#${n}`,autoKill:!0},ease:"power3.inOut"});function bl(n){ze.useEffect(()=>{if(Tr())return;const e=He.context(()=>{He.utils.toArray(".mask__in").forEach(t=>{const i=[...t.parentElement.parentElement.children].indexOf(t.parentElement);He.from(t,{yPercent:115,duration:1.1,delay:Math.min(i,8)*.06,ease:"expo.out",scrollTrigger:{trigger:t.parentElement,start:"top 92%",once:!0}})}),He.utils.toArray("[data-fade]").forEach(t=>He.from(t,{y:40,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:t,start:"top 90%",once:!0}})),He.utils.toArray("[data-line]").forEach(t=>He.from(t,{scaleX:0,transformOrigin:"left center",duration:1.4,ease:"expo.out",scrollTrigger:{trigger:t,start:"top 95%",once:!0}}))},n);return()=>e.revert()},[n])}function tC(){const n=ze.useRef(),e=ze.useRef();return ze.useEffect(()=>{if(QE())return;const t=document.documentElement;t.classList.add("has-cursor");const i=He.quickTo(n.current,"x",{duration:.1}),r=He.quickTo(n.current,"y",{duration:.1}),s=He.quickTo(e.current,"x",{duration:.5,ease:"power3"}),o=He.quickTo(e.current,"y",{duration:.5,ease:"power3"});let a=null,l={x:0,y:0};const u=h=>{var x,m,p,v,y;i(h.clientX),r(h.clientY),s(h.clientX),o(h.clientY),e.current.style.opacity=1,n.current.style.opacity=1;const f=(m=(x=h.target).closest)==null?void 0:m.call(x,"a,button,[data-cursor]"),d=((p=f==null?void 0:f.dataset)==null?void 0:p.cursor)||"";e.current.classList.toggle("is-hover",!!f&&!d),e.current.classList.toggle("is-label",!!d),e.current.dataset.label=d;const g=(y=(v=h.target).closest)==null?void 0:y.call(v,"[data-magnetic]");if(g!==a&&(a&&He.to(a,{x:0,y:0,duration:.8,ease:"elastic.out(1,0.4)"}),a=g,g)){const S=g.getBoundingClientRect();l={x:S.left+S.width/2,y:S.top+S.height/2}}g&&He.to(g,{x:(h.clientX-l.x)*.3,y:(h.clientY-l.y)*.3,duration:.4,ease:"power3.out"})},c=()=>{e.current.style.opacity=0,n.current.style.opacity=0};return window.addEventListener("mousemove",u,{passive:!0}),document.addEventListener("mouseleave",c),()=>{window.removeEventListener("mousemove",u),document.removeEventListener("mouseleave",c),t.classList.remove("has-cursor")}},[]),P.jsxs(P.Fragment,{children:[P.jsx("div",{ref:e,className:"cursor cursor-ring","aria-hidden":"true"}),P.jsx("div",{ref:n,className:"cursor cursor-dot","aria-hidden":"true"})]})}function nC({onReveal:n,onDone:e}){const t=ze.useRef(),i=ze.useRef(),r=ze.useRef();return ze.useEffect(()=>{let s=!1;const o=Tr(),a=Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(h=>setTimeout(h,3e3))]),l={v:0},u=()=>{s||(n(),He.timeline({onComplete:e}).to(".pre__fade",{opacity:0,duration:.3},0).to(t.current,{clipPath:"inset(0 0 100% 0)",duration:o?.2:1.1,ease:"expo.inOut"},.2))},c=He.context(()=>{He.from(".pre__in",{yPercent:110,stagger:.08,duration:.9,ease:"expo.out"}),He.to(l,{v:100,duration:o?.3:2.4,ease:"power2.inOut",onUpdate:()=>{!i.current||!r.current||(i.current.textContent=String(Math.round(l.v)).padStart(3,"0"),r.current.style.transform=`scaleX(${l.v/100})`)},onComplete:()=>a.then(u)})},t);return()=>{s=!0,c.revert()}},[]),P.jsxs("div",{className:"pre",ref:t,role:"status","aria-label":"Loading",children:[P.jsxs("div",{className:"pre__top pre__fade mono",children:[P.jsx("span",{className:"mask",children:P.jsx("span",{className:"pre__in",children:"[A] ARJUN ADURKAR"})}),P.jsx("span",{className:"mask",children:P.jsx("span",{className:"pre__in",children:"LOADING EXPERIENCE"})})]}),P.jsxs("div",{className:"pre__count pre__fade",children:[P.jsx("span",{ref:i,children:"000"}),P.jsx("small",{children:"%"})]}),P.jsx("div",{className:"pre__bar",children:P.jsx("i",{ref:r})})]})}const rs="./",Fd={portrait:`${rs}images/portrait.png`,heroBg:`${rs}images/hero-bg.jpg`,about:`${rs}images/about.jpg`,resume:`${rs}resume.pdf`},ma={role:"Frontend Developer",secondaryRole:"Creative Designer & Aspiring Full-Stack Developer",education:"B.Tech Computer Science & Engineering",status:"Open to Work",tagline:"Transforming creative ideas into immersive digital experiences through design, technology and code."},ss={email:"arjunadurkar@gmail.com",linkedin:"https://www.linkedin.com/in/arjunadurkar/",github:"https://github.com/arjunadurkar19",instagram:"https://www.instagram.com/arjunadurkar04/"},iC=[{id:"about",label:"About"},{id:"skills",label:"Skills"},{id:"work",label:"Work"},{id:"showreel",label:"Showreel"},{id:"experience",label:"Experience"},{id:"contact",label:"Contact"}],rC=n=>!n||/YOUR|example\.com|PLACEHOLDER/i.test(n),sC=[{name:"React.js",group:"Frontend",note:"Hooks, Components & State Management",cls:"c3 r2"},{name:"JavaScript",group:"Language",note:"ES6+ & DOM Manipulation",cls:"c2"},{name:"HTML5",group:"Markup",cls:"c1"},{name:"CSS3",group:"Styling",note:"Responsive Design & Animations",cls:"c2"},{name:"Bootstrap",group:"CSS Framework",cls:"c1"},{name:"React Router",group:"Navigation",note:"Client-Side Routing",cls:"c2"},{name:"Axios",group:"HTTP Client",cls:"c1"},{name:"REST API",group:"API Integration",note:"CRUD Operations",cls:"c2"},{name:"PHP",group:"Backend",note:"API Development",cls:"c2"},{name:"MySQL",group:"Database",note:"Relational Database",cls:"c2"},{name:"SQLite",group:"Database",cls:"c1"},{name:"Node.js",group:"Backend",note:"Currently Learning",learning:!0,cls:"c2"},{name:"Git & GitHub",group:"Version Control",cls:"c2"},{name:"Vite",group:"Build Tool",cls:"c1"},{name:"Web Deployment",group:"Hosting",note:"Render, Hostinger & Alwaysdata",cls:"c3"},{name:"Adobe After Effects",group:"Motion Graphics & VFX",cls:"c2"},{name:"Premiere Pro",group:"Video Editing",cls:"c2"},{name:"Photoshop",group:"Graphic Design",cls:"c1"},{name:"Blender",group:"3D Design & Animation",cls:"c1"}],r0=[{num:"01",short:"OFFMODE",name:"OFFMODE — Objects of Desire",category:"Full-Stack E-commerce & Retail POS",description:"A premium fashion e-commerce platform combining modern retail experiences, a 150-product catalogue, advanced shopping cart, demo payments, barcode billing and inventory management.",stack:["React.js","Node.js","SQLite","Axios","Vite","REST API"],image:`${rs}images/project-1.jpg`,github:"https://github.com/arjunadurkar19/OFFMODE",live:"https://offmode.onrender.com",details:["Developed a full-stack fashion e-commerce platform featuring a 150-product catalogue.","Designed a premium responsive shopping interface with modern typography and visual styling.","Implemented shopping cart functionality and multiple demo payment options.","Developed product invoices, barcode billing and retail POS features.","Integrated an admin dashboard for product and inventory management.","Used React.js, Node.js and SQLite for frontend, backend and database operations.","Deployed the application on Render with GitHub integration."]},{num:"02",short:"BVR INSURANCE",name:"BVR Insurance Broking",category:"Corporate Website · Client Project",description:"A professional corporate website developed for an insurance broking business to strengthen its digital presence, customer engagement and brand credibility.",stack:["HTML5","CSS3","JavaScript","Bootstrap","AOS"],image:`${rs}images/project-2.jpg`,github:"https://github.com/arjunadurkar19/BVR",live:"https://bvrinsurancebroking.com/",details:["Developed a real-world corporate website for an insurance broking client.","Designed a fully responsive interface optimized for desktop, tablet and mobile devices.","Implemented animated hero sliders, service sections and business statistics.","Integrated WhatsApp communication and customer enquiry forms.","Added customer reviews, partner showcases and interactive contact sections.","Implemented SEO-friendly structure and structured data.","Deployed the website on Hostinger with a custom business domain."]},{num:"03",short:"RØCKSTAR.",name:"RØCKSTAR — Immersive Cinema Experience",category:"Interactive 3D Movie Discovery Platform",description:"An immersive cinematic movie discovery platform combining bold typography, interactive 3D animations, dynamic movie collections and TMDB API integration.",stack:["React.js","JavaScript","Vite","TMDB API","CSS3","REST API","LocalStorage"],image:`${rs}images/project-3.jpg`,github:"https://github.com/arjunadurkar19/rockstar-cinema",live:"https://rockstar-cinema.onrender.com",details:["Designed a premium cinematic interface featuring seven immersive vertical scroll sections.","Integrated TMDB REST API for dynamic movies, TV shows, posters, ratings and trailers.","Implemented interactive 3D CSS animations and cinematic transitions.","Developed movie search, genre filtering and mood-based movie discovery.","Created a Cinema Time Machine experience for exploring movies.","Implemented persistent movie watchlists using LocalStorage.","Developed a responsive React interface and deployed the application on Render."]},{num:"04",short:"APPLE STORE",name:"Apple Store — Full Stack E-commerce",category:"Full-Stack E-commerce Platform",description:"An Apple-inspired full-stack e-commerce platform featuring a premium responsive shopping experience, dynamic product catalogue, customer accounts, shopping cart, inventory management and an admin dashboard.",stack:["React.js","JavaScript","PHP","MySQL","Axios","Bootstrap","REST API","Vite"],image:`${rs}images/project-4.jpg`,github:"https://github.com/arjunadurkar19/apple-store-fullstack",live:"https://arjunapplestore.alwaysdata.net/",details:["Designed a premium Apple-inspired responsive user interface with modern animations and interactive components.","Developed a full-stack e-commerce architecture using React.js, PHP and MySQL.","Integrated REST APIs using Axios for dynamic product listings, search, category filtering and CRUD operations.","Implemented customer registration, authentication, shopping cart and checkout interfaces.","Developed transactional order placement, demo payment simulation, stock validation and invoice functionality.","Designed an admin dashboard for product, category, inventory, customer and order management.","Deployed the React frontend, PHP backend and MySQL database on Alwaysdata using SSH and SCP.","Hosted checkout currently has a demo API restriction. Online order and invoice workflows remain pending verification. No real financial transactions are processed."]},{num:"06",short:"CREATIVE VISUALS",name:"Creative Visuals — Beyond the Frame",category:"Motion Graphics · VFX · Visual Design",description:"A creative collection exploring cinematic storytelling, motion graphics, visual effects, graphic design and 3D visual experiences.",stack:["Adobe After Effects","Premiere Pro","Photoshop","Blender"],image:`${rs}images/project-6.jpg`,github:"",live:"#showreel",details:["Creative video editing and cinematic visual storytelling.","Motion graphics and visual effects using Adobe After Effects.","Video editing and post-production using Adobe Premiere Pro.","Graphic design and visual compositions using Adobe Photoshop.","Exploration of 3D modelling and animation using Blender.","Combining creative design principles with modern web development."]}],oC=[{type:"Education",title:"B.Tech Computer Science & Engineering",org:"Sanjay Ghodawat University",period:"2022 — 2026",text:"Academic foundation in computer science, programming, database management, software development, problem-solving and modern web technologies."},{type:"Internship",title:"Web Development Intern",org:"Web Development Internship",period:"",text:"Developed an online jersey store using HTML5, CSS3, JavaScript, Bootstrap and PHP. Gained practical experience in responsive web development, database integration, product management and e-commerce functionality."},{type:"Internship",title:"React.js Development Intern",org:"React.js Development Internship",period:"",text:"Worked with React.js, React Hooks, component-based architecture, Bootstrap, Axios, REST API integration and CRUD operations while developing backend knowledge using Node.js."},{type:"Experience",title:"Graphic Designer & Video Editor",org:"Independent Creative Work",period:"3 Years",text:"Created graphic designs, cinematic video edits, motion graphics, visual effects and creative visual content using Adobe After Effects, Premiere Pro, Photoshop and Blender."},{type:"Leadership",title:"Social Media Executive Head",org:"Sanjay Ghodawat University",period:"Academic Experience",text:"Contributed to social media management, creative content development, team coordination, digital promotion and college event organization."}];function aC({ready:n}){const[e,t]=ze.useState(!1),i=ze.useRef(),r=ze.useRef(),s=ze.useRef(!0);ze.useEffect(()=>{var l;if(document.documentElement.classList.toggle("menu-open",e),s.current){s.current=!1;return}const a=i.current;e?(He.set(a,{visibility:"visible"}),He.fromTo(a,{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0% 0)",duration:.9,ease:"expo.inOut"}),He.fromTo(".menu__in",{yPercent:110},{yPercent:0,stagger:.07,duration:.9,ease:"expo.out",delay:.35}),setTimeout(()=>{var u;return(u=a.querySelector("a"))==null?void 0:u.focus()},500)):(He.to(a,{clipPath:"inset(0 0 100% 0)",duration:.7,ease:"expo.inOut",onComplete:()=>He.set(a,{visibility:"hidden"})}),(l=r.current)==null||l.focus({preventScroll:!0}))},[e]),ze.useEffect(()=>{const a=l=>l.key==="Escape"&&t(!1);return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[]);const o=(a,l)=>{a.preventDefault(),t(!1),setTimeout(()=>i0(l),450)};return P.jsxs(P.Fragment,{children:[P.jsxs("header",{className:`nav ${n?"is-in":""}`,children:[P.jsx("a",{href:"#top",className:"nav__brand mono",onClick:a=>o(a,"top"),children:"[A] ARJUN ADURKAR — HELLO WORLD :)"}),P.jsxs("button",{ref:r,className:`burger ${e?"is-open":""}`,onClick:()=>t(a=>!a),"aria-expanded":e,"aria-controls":"menu","aria-label":e?"Close menu":"Open menu","data-magnetic":!0,children:[P.jsx("span",{}),P.jsx("span",{})]})]}),P.jsxs("nav",{id:"menu",className:"menu",ref:i,"aria-hidden":!e,"aria-label":"Main",children:[P.jsx("ul",{children:iC.map((a,l)=>P.jsx("li",{children:P.jsxs("a",{href:`#${a.id}`,onClick:u=>o(u,a.id),tabIndex:e?0:-1,children:[P.jsxs("small",{className:"mono",children:["0",l+1]}),P.jsx("span",{className:"mask",children:P.jsx("span",{className:"menu__in display",children:a.label})})]})},a.id))}),P.jsxs("div",{className:"menu__foot mono",children:[P.jsx("a",{href:`mailto:${ss.email}`,tabIndex:e?0:-1,children:ss.email}),P.jsx("span",{children:"KOLHAPUR, INDIA"})]})]})]})}function lC({ready:n}){const e=ze.useRef(),[t,i]=ze.useState("");ze.useEffect(()=>{const s=()=>i(new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit"}));s();const o=setInterval(s,3e4);return()=>clearInterval(o)},[]),ze.useEffect(()=>{if(Tr())return;const s=He.context(()=>{if(He.to(".hero__bg",{scale:1.2,yPercent:8,ease:"none",scrollTrigger:{trigger:e.current,start:"top top",end:"bottom top",scrub:!0}}),He.to(".hero__ui",{opacity:0,ease:"none",scrollTrigger:{trigger:e.current,start:"20% top",end:"70% top",scrub:!0}}),QE())return;const o=[[".hero__bg",-14],[".hero__trails",28],[".hero__name",-24],[".hero__glow",40],[".hero__portrait-in",36]].map(([l,u])=>({d:u,x:He.quickTo(l,"x",{duration:.9,ease:"power3"}),y:He.quickTo(l,"y",{duration:.9,ease:"power3"})})),a=l=>{const u=l.clientX/window.innerWidth-.5,c=l.clientY/window.innerHeight-.5;o.forEach(h=>{h.x(u*h.d),h.y(c*h.d*.6)})};e.current.addEventListener("mousemove",a)},e);return()=>s.revert()},[]),ze.useEffect(()=>{if(!n||Tr())return;const s=He.context(()=>{He.timeline({defaults:{ease:"expo.out"}}).from(".hero__bg",{opacity:0,duration:2.2,ease:"power2.out"},0).from(".hero__trails",{opacity:0,duration:2.5,ease:"power2.out"},.2).from(".hero__word-in",{yPercent:115,duration:1.4,stagger:.15},.15).from(".hero__portrait-in",{yPercent:14,opacity:0,scale:1.06,duration:1.6},.35).from(".hero__fade",{opacity:0,y:24,duration:1,stagger:.07,ease:"power3.out"},.9)},e);return()=>s.revert()},[n]);const r=s=>{s.preventDefault(),i0("work")};return P.jsxs("section",{id:"top",className:"hero",ref:e,children:[P.jsx("div",{className:"hero__bg",style:{backgroundImage:`url(${Fd.heroBg})`}}),P.jsxs("div",{className:"hero__trails","aria-hidden":"true",children:[P.jsx("i",{}),P.jsx("i",{}),P.jsx("i",{}),P.jsx("i",{}),P.jsx("i",{})]}),P.jsx("div",{className:"hero__vignette","aria-hidden":"true"}),P.jsxs("h1",{className:"hero__name","aria-label":"Arjun Adurkar",children:[P.jsx("span",{className:"hero__word","aria-hidden":"true",children:P.jsx("span",{className:"hero__word-in",children:"ARJUN"})}),P.jsx("span",{className:"hero__word","aria-hidden":"true",children:P.jsx("span",{className:"hero__word-in",children:"ADURKAR"})})]}),P.jsx("div",{className:"hero__glow","aria-hidden":"true"}),P.jsx("div",{className:"hero__portrait",children:P.jsx("img",{className:"hero__portrait-in",src:Fd.portrait,alt:"Portrait of Arjun Adurkar"})}),P.jsxs("div",{className:"hero__ui",children:[P.jsxs("p",{className:"hero__mid hero__mid--l hero__fade",children:[P.jsx("span",{className:"mono",children:"(01) Role"}),"CREATIVE FRONTEND",P.jsx("br",{}),"DEVELOPER / DESIGNER"]}),P.jsxs("p",{className:"hero__mid hero__mid--r hero__fade",children:[P.jsx("span",{className:"mono",children:"(02) Location"}),"BASED IN",P.jsx("br",{}),"KOLHAPUR, INDIA"]}),P.jsxs("div",{className:"hero__works hero__fade mono",children:[P.jsx("span",{className:"hero__works-title",children:"SELECTED WORKS"}),P.jsx("ol",{children:r0.slice(0,3).map(s=>P.jsx("li",{children:P.jsxs("a",{href:"#work",onClick:r,children:[s.num," — ",s.short]})},s.num))})]}),P.jsxs("div",{className:"hero__cta hero__fade",children:[P.jsxs("p",{className:"mono",children:["I BUILD DIGITAL EXPERIENCES",P.jsx("br",{}),"THAT COMBINE CODE,",P.jsx("br",{}),"DESIGN AND MOTION."]}),P.jsxs("a",{href:"#work",className:"btn btn--solid",onClick:r,"data-magnetic":!0,children:["EXPLORE MY WORK ",P.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})]}),P.jsxs("div",{className:"hero__bar mono hero__fade",children:[P.jsxs("span",{className:"avail",children:[P.jsx("i",{"aria-hidden":"true"})," AVAILABLE FOR WORK"]}),P.jsxs("span",{className:"hero__bar-mid",children:["KOLHAPUR · ",t," IST · 16.70°N 74.24°E"]}),P.jsxs("span",{children:["B.TECH COMPUTER SCIENCE ",P.jsx("b",{"aria-hidden":"true",children:"↓"})]})]})]})}function Pl({text:n}){return n.split("|").map((e,t)=>P.jsxs(ze.Fragment,{children:[t>0&&P.jsx("br",{}),e.split(" ").map((i,r)=>P.jsxs(ze.Fragment,{children:[P.jsx("span",{className:"mask",children:P.jsx("span",{className:"mask__in",children:i})})," "]},r))]},t))}function uC({items:n,reverse:e=!1,className:t=""}){const i=[...n,...n],r=s=>P.jsx("div",{className:"marquee__row","aria-hidden":s>0?"true":void 0,children:i.map((o,a)=>P.jsxs("span",{children:[o,P.jsx("b",{children:"—"})]},a))});return P.jsx("div",{className:`marquee ${e?"is-rev":""} ${t}`,children:P.jsxs("div",{className:"marquee__track",children:[r(0),r(1)]})})}function cC(){const n=ze.useRef();return bl(n),ze.useEffect(()=>{if(Tr())return;const e=He.context(()=>{He.fromTo(".about__img img",{scale:1.35},{scale:1,ease:"none",scrollTrigger:{trigger:".about__img",start:"top bottom",end:"bottom top",scrub:!0}}),He.fromTo(".about__img",{clipPath:"inset(18% 12% 18% 12%)"},{clipPath:"inset(0% 0% 0% 0%)",ease:"none",scrollTrigger:{trigger:".about__img",start:"top 92%",end:"top 35%",scrub:!0}})},n);return()=>e.revert()},[]),P.jsxs("section",{id:"about",className:"about",ref:n,children:[P.jsxs("div",{className:"sec",children:[P.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[P.jsx("span",{children:"(02) About"}),P.jsx("span",{children:ma.secondaryRole})]}),P.jsx("i",{className:"sec__line","data-line":!0}),P.jsx("h2",{className:"display h-xl glitch",children:P.jsx(Pl,{text:"MORE THAN|JUST CODE."})}),P.jsxs("div",{className:"about__grid",children:[P.jsxs("figure",{className:"about__img distort","data-cursor":"",children:[P.jsx("img",{src:Fd.about,alt:"Arjun Adurkar at work",loading:"lazy"}),P.jsx("figcaption",{className:"mono",children:"FIG. 01 — KOLHAPUR, INDIA"})]}),P.jsxs("div",{className:"about__text",children:[P.jsx("p",{className:"about__lead","data-fade":!0,children:ma.tagline}),P.jsx("p",{"data-fade":!0,children:"I’m a creative frontend developer who loves turning ideas into interactive digital experiences. I build with React and GSAP, and I bring a visual designer’s eye and a video editor’s sense of timing to every interface — because great websites should feel like films you can touch."}),P.jsx("p",{"data-fade":!0,children:"Outside of code I design visuals and edit video, which keeps my work focused on rhythm, motion and detail."}),P.jsxs("dl",{className:"about__facts mono","data-fade":!0,children:[P.jsxs("div",{children:[P.jsx("dt",{children:"Role"}),P.jsx("dd",{children:ma.role})]}),P.jsxs("div",{children:[P.jsx("dt",{children:"Also"}),P.jsx("dd",{children:ma.secondaryRole})]}),P.jsxs("div",{children:[P.jsx("dt",{children:"Education"}),P.jsx("dd",{children:ma.education})]}),P.jsxs("div",{children:[P.jsx("dt",{children:"Status"}),P.jsx("dd",{className:"orange",children:ma.status})]})]})]})]})]}),P.jsx(uC,{items:["DEVELOPER","DESIGNER","CREATOR","DEVELOPER"]})]})}const fC=({text:n})=>[...n].map((e,t)=>P.jsx("span",{className:"ch",style:{"--i":t},"aria-hidden":"true",children:e===" "?" ":e},t));function dC(){const n=ze.useRef();bl(n),ze.useEffect(()=>{if(Tr())return;const t=He.context(()=>{He.set(".tile",{opacity:0,y:50}),Ke.batch(".tile",{start:"top 92%",once:!0,onEnter:i=>He.to(i,{opacity:1,y:0,duration:.9,stagger:.07,ease:"power3.out"})})},n);return()=>t.revert()},[]);const e=t=>{const i=t.currentTarget.getBoundingClientRect();t.currentTarget.style.setProperty("--mx",`${t.clientX-i.left}px`),t.currentTarget.style.setProperty("--my",`${t.clientY-i.top}px`)};return P.jsxs("section",{id:"skills",className:"sec skills",ref:n,children:[P.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[P.jsx("span",{children:"(03) Technical Skills"}),P.jsx("span",{children:"Tools I work with"})]}),P.jsx("i",{className:"sec__line","data-line":!0}),P.jsx("h2",{className:"display h-lg glitch",children:P.jsx(Pl,{text:"THE TOOLKIT."})}),P.jsx("ul",{className:"bento",children:sC.map((t,i)=>P.jsxs("li",{className:`tile ${t.cls} ${t.learning?"is-learning":""}`,onMouseMove:e,tabIndex:0,"aria-label":`${t.name} — ${t.group}${t.learning?", currently learning":""}`,children:[P.jsx("span",{className:"tile__idx mono",children:String(i+1).padStart(2,"0")}),P.jsx("span",{className:"tile__group mono",children:t.group}),P.jsx("strong",{className:"tile__name",children:P.jsx(fC,{text:t.name})}),t.note&&P.jsxs("span",{className:"tile__note mono",children:[t.learning?"● ":"",t.note]})]},t.name))})]})}function gx({href:n,label:e}){if(rC(n))return P.jsxs("span",{className:"btn btn--sm is-placeholder","aria-disabled":"true",title:"Placeholder — set the real URL in src/data.js",children:[e," ",P.jsx("small",{children:"(ADD LINK)"})]});const t=/^https?:/.test(n);return P.jsxs("a",{className:"btn btn--sm",href:n,...t?{target:"_blank",rel:"noreferrer"}:{},"data-magnetic":!0,children:[e," ",P.jsx("span",{"aria-hidden":"true",children:"↗"})]})}function hC(){const n=ze.useRef(),e=ze.useRef(),t=ze.useRef(null),[i,r]=ze.useState(null);bl(n),ze.useEffect(()=>{const o=He.matchMedia();return o.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)",()=>{const a=()=>e.current.scrollWidth-window.innerWidth,l=He.to(e.current,{x:()=>-a(),ease:"none",scrollTrigger:{trigger:".projects",start:"top top",end:()=>"+="+a(),pin:!0,scrub:1,anticipatePin:1,invalidateOnRefresh:!0}});return t.current={st:l.scrollTrigger,dist:a},He.utils.toArray(".proj").forEach(u=>{const c={trigger:u,containerAnimation:l,start:"left 92%",toggleActions:"play none none none"};He.from(u.querySelector(".proj__img"),{clipPath:"inset(0 100% 0 0)",duration:1.3,ease:"expo.out",scrollTrigger:c}),He.from(u.querySelector(".proj__img img"),{scale:1.5,duration:1.6,ease:"expo.out",scrollTrigger:c})}),He.fromTo(".projects__bar i",{scaleX:0},{scaleX:1,ease:"none",scrollTrigger:{trigger:".projects",start:"top top",end:()=>"+="+a(),scrub:!0}}),()=>t.current=null},n),()=>o.revert()},[]);const s=o=>{const a=t.current,l=o.target.closest(".proj");if(!a||!l)return;const u=Math.min(1,Math.max(0,l.offsetLeft/a.dist()));window.scrollTo({top:a.st.start+u*(a.st.end-a.st.start)})};return P.jsx("div",{id:"work",ref:n,children:P.jsxs("section",{className:"projects","aria-label":"Featured projects",children:[P.jsxs("div",{className:"projects__head",children:[P.jsxs("div",{children:[P.jsx("span",{className:"mono",children:"(04) Featured Projects"}),P.jsx("h2",{className:"display h-lg glitch",children:P.jsx(Pl,{text:"SELECTED WORK"})})]}),P.jsx("span",{className:"mono projects__hint",children:"SCROLL → / SWIPE →"})]}),P.jsx("div",{className:"projects__track",ref:e,onFocus:s,children:r0.map(o=>{const a=i===o.num;return P.jsxs("article",{className:"proj",children:[P.jsxs("div",{className:"proj__img distort","data-cursor":"",children:[P.jsx("img",{src:o.image,alt:`${o.name} thumbnail`,loading:"lazy"}),P.jsx("span",{className:"proj__num display",children:o.num}),P.jsxs("div",{className:`proj__more ${a?"is-open":""}`,id:`more-${o.num}`,"aria-hidden":!a,children:[P.jsx("span",{className:"mono",children:"PROJECT DETAILS"}),o.details.map((l,u)=>P.jsx("p",{children:l},u)),P.jsx("ul",{className:"mono",children:o.stack.map(l=>P.jsx("li",{children:l},l))})]})]}),P.jsxs("div",{className:"proj__meta",children:[P.jsx("span",{className:"mono proj__cat",children:o.category}),P.jsx("h3",{className:"display",children:o.name}),P.jsx("p",{className:"proj__desc",children:o.description}),P.jsx("ul",{className:"proj__stack mono",children:o.stack.map(l=>P.jsx("li",{children:l},l))}),P.jsxs("div",{className:"proj__actions",children:[P.jsx(gx,{href:o.github,label:"GITHUB"}),P.jsx(gx,{href:o.live,label:"LIVE DEMO"}),P.jsx("button",{className:"btn btn--sm",onClick:()=>r(a?null:o.num),"aria-expanded":a,"aria-controls":`more-${o.num}`,children:a?"CLOSE −":"DETAILS +"})]})]})]},o.num)})}),P.jsx("div",{className:"projects__bar","aria-hidden":"true",children:P.jsx("i",{})})]})})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const s0="187",pC=0,_x=1,mC=2,Yf=1,gC=2,au=3,ta=0,Ti=1,os=2,ol=0,bu=1,vx=2,xx=3,Sx=4,_C=5,Pa=100,vC=101,xC=102,SC=103,yC=104,MC=200,EC=201,TC=202,wC=203,JE=204,eT=205,AC=206,RC=207,CC=208,bC=209,PC=210,DC=211,LC=212,NC=213,IC=214,$m=0,qm=1,jm=2,oc=3,Km=4,Zm=5,Qm=6,Jm=7,tT=0,UC=1,OC=2,ps=0,nT=1,iT=2,rT=3,sT=4,oT=5,aT=6,lT=7,uT=300,yl=301,ac=302,ip=303,rp=304,eg=1e3,cs=1001,tg=1002,Ln=1003,FC=1004,Jc=1005,gi=1006,sp=1007,Ys=1008,tr=1009,cT=1010,fT=1011,lc=1012,o0=1013,Xr=1014,kr=1015,Yr=1016,a0=1017,l0=1018,Ml=1020,dT=35902,hT=35899,pT=1021,mT=1022,Br=1023,mo=1026,$s=1027,gT=1028,u0=1029,na=1030,c0=1031,f0=1033,$f=33776,qf=33777,jf=33778,Kf=33779,ng=35840,ig=35841,rg=35842,sg=35843,og=36196,ag=37492,lg=37496,ug=37488,cg=37489,kd=37490,fg=37491,dg=37808,hg=37809,pg=37810,mg=37811,gg=37812,_g=37813,vg=37814,xg=37815,Sg=37816,yg=37817,Mg=37818,Eg=37819,Tg=37820,wg=37821,Ag=36492,Rg=36494,Cg=36495,bg=36283,Pg=36284,Bd=36285,Dg=36286,kC=3200,yx=0,BC=1,ks="",Ki="srgb",zd="srgb-linear",Hd="linear",Tt="srgb",op=7680,zC=519,HC=512,GC=513,VC=514,_T=515,WC=516,XC=517,vT=518,xT=519,YC=35044,Mx="300 es",Sr=2e3,Gd=2001;function $C(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vd(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qC(){const n=Vd("canvas");return n.style.display="block",n}const Ex={};function Tx(...n){const e="THREE."+n.shift();console.log(e,...n)}function ST(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=ST(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function vt(...n){n=ST(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Zf(...n){const e=n.join(" ");e in Ex||(Ex[e]=!0,Ve(...n))}function jC(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const KC={[$m]:$m,[jm]:Qm,[Km]:Km,[oc]:Zm,[qm]:qm,[Qm]:jm,[Jm]:Jm,[Zm]:oc};class la{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ap=Math.PI/180,Lg=180/Math.PI;function mc(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function ZC(n,e){return(n%e+e)%e}function lp(n,e,t){return(1-t)*n+t*e}function QC(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function d0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function JC(n,e){if(e.constructor===Float32Array)return n;const t=d0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function eb(n,e){if(e.constructor===Float32Array)return n;const t=d0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const v0=class v0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};v0.prototype.isVector2=!0;let xt=v0;class Dl{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(h!==x||l!==f||u!==d||c!==g){let m=l*f+u*d+c*g+h*x;m<0&&(f=-f,d=-d,g=-g,x=-x,m=-m);let p=1-a;if(m<.9995){const v=Math.acos(m),y=Math.sin(v);p=Math.sin(p*v)/y,a=Math.sin(a*v)/y,l=l*p+f*a,u=u*p+d*a,c=c*p+g*a,h=h*p+x*a}else{l=l*p+f*a,u=u*p+d*a,c=c*p+g*a,h=h*p+x*a;const v=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=v,u*=v,c*=v,h*=v}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+c*h+l*d-u*f,e[t+1]=l*g+c*f+u*h-a*d,e[t+2]=u*g+c*d+a*f-l*h,e[t+3]=c*g-a*h-l*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*d*g,this._y=u*d*h-f*c*g,this._z=u*c*g+f*d*h,this._w=u*c*h-f*d*g;break;case"YXZ":this._x=f*c*h+u*d*g,this._y=u*d*h-f*c*g,this._z=u*c*g-f*d*h,this._w=u*c*h+f*d*g;break;case"ZXY":this._x=f*c*h-u*d*g,this._y=u*d*h+f*c*g,this._z=u*c*g+f*d*h,this._w=u*c*h-f*d*g;break;case"ZYX":this._x=f*c*h-u*d*g,this._y=u*d*h+f*c*g,this._z=u*c*g-f*d*h,this._w=u*c*h+f*d*g;break;case"YZX":this._x=f*c*h+u*d*g,this._y=u*d*h+f*c*g,this._z=u*c*g-f*d*h,this._w=u*c*h-f*d*g;break;case"XZY":this._x=f*c*h-u*d*g,this._y=u*d*h-f*c*g,this._z=u*c*g+f*d*h,this._w=u*c*h+f*d*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(s-u)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(c-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+u)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-u)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const x0=class x0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wx.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return up.copy(this).projectOnVector(e),this.sub(up)}reflect(e){return this.sub(up.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};x0.prototype.isVector3=!0;let j=x0;const up=new j,wx=new Dl,S0=class S0{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=r[0],m=r[3],p=r[6],v=r[1],y=r[4],S=r[7],E=r[2],T=r[5],_=r[8];return s[0]=o*x+a*v+l*E,s[3]=o*m+a*y+l*T,s[6]=o*p+a*S+l*_,s[1]=u*x+c*v+h*E,s[4]=u*m+c*y+h*T,s[7]=u*p+c*S+h*_,s[2]=f*x+d*v+g*E,s[5]=f*m+d*y+g*T,s[8]=f*p+d*S+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,d=u*s-o*l,g=t*h+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(r*u-c*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(c*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*l-u*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Zf("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cp.makeScale(e,t)),this}rotate(e){return Zf("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cp.makeRotation(-e)),this}translate(e,t){return Zf("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};S0.prototype.isMatrix3=!0;let Ye=S0;const cp=new Ye,Ax=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rx=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tb(){const n={enabled:!0,workingColorSpace:zd,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=ms(r.r),r.g=ms(r.g),r.b=ms(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=al(r.r),r.g=al(r.g),r.b=al(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ks?Hd:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zd]:{primaries:e,whitePoint:i,transfer:Hd,toXYZ:Ax,fromXYZ:Rx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ki},outputColorSpaceConfig:{drawingBufferColorSpace:Ki}},[Ki]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Ax,fromXYZ:Rx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ki}}}),n}const ot=tb();function ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function al(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ga;class nb{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ga===void 0&&(ga=Vd("canvas")),ga.width=e.width,ga.height=e.height;const r=ga.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ga}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vd("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ms(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ms(t[i]/255)*255):t[i]=ms(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ib=0;class h0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=mc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(fp(r[o].image)):s.push(fp(r[o]))}else s=fp(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function fp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nb.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}let rb=0;const dp=new j;class ai extends la{constructor(e=ai.DEFAULT_IMAGE,t=ai.DEFAULT_MAPPING,i=cs,r=cs,s=gi,o=Ys,a=Br,l=tr,u=ai.DEFAULT_ANISOTROPY,c=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=mc(),this.name="",this.source=new h0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dp).x}get height(){return this.source.getSize(dp).y}get depth(){return this.source.getSize(dp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uT)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eg:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case tg:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case eg:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case tg:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=uT;ai.DEFAULT_ANISOTROPY=1;const y0=class y0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,S=(d+1)/2,E=(p+1)/2,T=(c+f)/4,_=(h+x)/4,M=(g+m)/4;return y>S&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=_/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=T/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=M/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-c)/v,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};y0.prototype.isVector4=!0;let Zt=y0;class sb extends la{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new ai({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new h0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vr extends sb{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class yT extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ob extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Yd=class Yd{constructor(e,t,i,r,s,o,a,l,u,c,h,f,d,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,d,g,x,m)}set(e,t,i,r,s,o,a,l,u,c,h,f,d,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=c,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yd().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/_a.setFromMatrixColumn(e,0).length(),s=1/_a.setFromMatrixColumn(e,1).length(),o=1/_a.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,d=o*h,g=a*c,x=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=d+g*u,t[5]=f-x*u,t[9]=-a*l,t[2]=x-f*u,t[6]=g+d*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,d=l*h,g=u*c,x=u*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,d=l*h,g=u*c,x=u*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*c,t[9]=x-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,d=o*h,g=a*c,x=a*h;t[0]=l*c,t[4]=g*u-d,t[8]=f*u+x,t[1]=l*h,t[5]=x*u+f,t[9]=d*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*u,g=a*l,x=a*u;t[0]=l*c,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,d=o*u,g=a*l,x=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+x,t[5]=o*c,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*c,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ab,e,lb)}lookAt(e,t,i){const r=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Rs.crossVectors(i,bi),Rs.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Rs.crossVectors(i,bi)),Rs.normalize(),ef.crossVectors(bi,Rs),r[0]=Rs.x,r[4]=ef.x,r[8]=bi.x,r[1]=Rs.y,r[5]=ef.y,r[9]=bi.y,r[2]=Rs.z,r[6]=ef.z,r[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],y=i[7],S=i[11],E=i[15],T=r[0],_=r[4],M=r[8],D=r[12],R=r[1],I=r[5],U=r[9],W=r[13],L=r[2],H=r[6],$=r[10],F=r[14],B=r[3],k=r[7],C=r[11],Z=r[15];return s[0]=o*T+a*R+l*L+u*B,s[4]=o*_+a*I+l*H+u*k,s[8]=o*M+a*U+l*$+u*C,s[12]=o*D+a*W+l*F+u*Z,s[1]=c*T+h*R+f*L+d*B,s[5]=c*_+h*I+f*H+d*k,s[9]=c*M+h*U+f*$+d*C,s[13]=c*D+h*W+f*F+d*Z,s[2]=g*T+x*R+m*L+p*B,s[6]=g*_+x*I+m*H+p*k,s[10]=g*M+x*U+m*$+p*C,s[14]=g*D+x*W+m*F+p*Z,s[3]=v*T+y*R+S*L+E*B,s[7]=v*_+y*I+S*H+E*k,s[11]=v*M+y*U+S*$+E*C,s[15]=v*D+y*W+S*F+E*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15],v=l*d-u*f,y=a*d-u*h,S=a*f-l*h,E=o*d-u*c,T=o*f-l*c,_=o*h-a*c;return t*(x*v-m*y+p*S)-i*(g*v-m*E+p*T)+r*(g*y-x*E+p*_)-s*(g*S-x*T+m*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=t*a-i*o,y=t*l-r*o,S=t*u-s*o,E=i*l-r*a,T=i*u-s*a,_=r*u-s*l,M=c*x-h*g,D=c*m-f*g,R=c*p-d*g,I=h*m-f*x,U=h*p-d*x,W=f*p-d*m,L=v*W-y*U+S*I+E*R-T*D+_*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/L;return e[0]=(a*W-l*U+u*I)*H,e[1]=(r*U-i*W-s*I)*H,e[2]=(x*_-m*T+p*E)*H,e[3]=(f*T-h*_-d*E)*H,e[4]=(l*R-o*W-u*D)*H,e[5]=(t*W-r*R+s*D)*H,e[6]=(m*S-g*_-p*y)*H,e[7]=(c*_-f*S+d*y)*H,e[8]=(o*U-a*R+u*M)*H,e[9]=(i*R-t*U-s*M)*H,e[10]=(g*T-x*S+p*v)*H,e[11]=(h*S-c*T-d*v)*H,e[12]=(a*D-o*I-l*M)*H,e[13]=(t*I-i*D+r*M)*H,e[14]=(x*y-g*E-m*v)*H,e[15]=(c*E-h*y+f*v)*H,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,d=s*c,g=s*h,x=o*c,m=o*h,p=a*h,v=l*u,y=l*c,S=l*h,E=i.x,T=i.y,_=i.z;return r[0]=(1-(x+p))*E,r[1]=(d+S)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(d-S)*T,r[5]=(1-(f+p))*T,r[6]=(m+v)*T,r[7]=0,r[8]=(g+y)*_,r[9]=(m-v)*_,r[10]=(1-(f+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=_a.set(r[0],r[1],r[2]).length();const a=_a.set(r[4],r[5],r[6]).length(),l=_a.set(r[8],r[9],r[10]).length();s<0&&(o=-o),fr.copy(this);const u=1/o,c=1/a,h=1/l;return fr.elements[0]*=u,fr.elements[1]*=u,fr.elements[2]*=u,fr.elements[4]*=c,fr.elements[5]*=c,fr.elements[6]*=c,fr.elements[8]*=h,fr.elements[9]*=h,fr.elements[10]*=h,t.setFromRotationMatrix(fr),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Sr,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Sr)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Gd)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Sr,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r);let g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Sr)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Gd)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Yd.prototype.isMatrix4=!0;let Jt=Yd;const _a=new j,fr=new Jt,ab=new j(0,0,0),lb=new j(1,1,1),Rs=new j,ef=new j,bi=new j,Cx=new Jt,bx=new Dl;class ia{constructor(e=0,t=0,i=0,r=ia.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cx,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bx.setFromEuler(this),this.setFromQuaternion(bx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ia.DEFAULT_ORDER="XYZ";class MT{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ub=0;const Px=new j,va=new Dl,qr=new Jt,tf=new j,Xl=new j,cb=new j,fb=new Dl,Dx=new j(1,0,0),Lx=new j(0,1,0),Nx=new j(0,0,1),Ix={type:"added"},db={type:"removed"},xa={type:"childadded",child:null},hp={type:"childremoved",child:null};class wi extends la{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=mc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wi.DEFAULT_UP.clone();const e=new j,t=new ia,i=new Dl,r=new j(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Ye}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=wi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new MT,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.multiply(va),this}rotateOnWorldAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.premultiply(va),this}rotateX(e){return this.rotateOnAxis(Dx,e)}rotateY(e){return this.rotateOnAxis(Lx,e)}rotateZ(e){return this.rotateOnAxis(Nx,e)}translateOnAxis(e,t){return Px.copy(e).applyQuaternion(this.quaternion),this.position.add(Px.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dx,e)}translateY(e){return this.translateOnAxis(Lx,e)}translateZ(e){return this.translateOnAxis(Nx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?tf.copy(e):tf.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qr.lookAt(Xl,tf,this.up):qr.lookAt(tf,Xl,this.up),this.quaternion.setFromRotationMatrix(qr),r&&(qr.extractRotation(r.matrixWorld),va.setFromRotationMatrix(qr),this.quaternion.premultiply(va.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ix),xa.child=e,this.dispatchEvent(xa),xa.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(db),hp.child=e,this.dispatchEvent(hp),hp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qr.multiply(e.parent.matrixWorld)),e.applyMatrix4(qr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ix),xa.child=e,this.dispatchEvent(xa),xa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,e,cb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,fb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}wi.DEFAULT_UP=new j(0,1,0);wi.DEFAULT_MATRIX_AUTO_UPDATE=!0;wi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class nf extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hb={type:"move"};class pp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),p=this._getHandJoint(u,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),d=.02,g=.005;u.inputState.pinching&&f>d+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hb)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new nf;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ET={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},rf={h:0,s:0,l:0};function mp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class mt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ki){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=ZC(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=mp(o,s,e+1/3),this.g=mp(o,s,e),this.b=mp(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Ki){function i(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ki){const i=ET[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=al(e.r),this.g=al(e.g),this.b=al(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ki){return ot.workingToColorSpace(Gn.copy(this),e),Math.round(at(Gn.r*255,0,255))*65536+Math.round(at(Gn.g*255,0,255))*256+Math.round(at(Gn.b*255,0,255))}getHexString(e=Ki){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Gn.copy(this),t);const i=Gn.r,r=Gn.g,s=Gn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Ki){ot.workingToColorSpace(Gn.copy(this),e);const t=Gn.r,i=Gn.g,r=Gn.b;return e!==Ki?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+t,Cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Cs),e.getHSL(rf);const i=lp(Cs.h,rf.h,t),r=lp(Cs.s,rf.s,t),s=lp(Cs.l,rf.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new mt;mt.NAMES=ET;class pb extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ia,this.environmentIntensity=1,this.environmentRotation=new ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const dr=new j,jr=new j,gp=new j,Kr=new j,Sa=new j,ya=new j,Ux=new j,_p=new j,vp=new j,xp=new j,Sp=new Zt,yp=new Zt,Mp=new Zt;class xr{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),dr.subVectors(e,t),r.cross(dr);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){dr.subVectors(r,t),jr.subVectors(i,t),gp.subVectors(e,t);const o=dr.dot(dr),a=dr.dot(jr),l=dr.dot(gp),u=jr.dot(jr),c=jr.dot(gp),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(u*l-a*c)*f,g=(o*c-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Kr)===null?!1:Kr.x>=0&&Kr.y>=0&&Kr.x+Kr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Kr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Kr.x),l.addScaledVector(o,Kr.y),l.addScaledVector(a,Kr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Sp.setScalar(0),yp.setScalar(0),Mp.setScalar(0),Sp.fromBufferAttribute(e,t),yp.fromBufferAttribute(e,i),Mp.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Sp,s.x),o.addScaledVector(yp,s.y),o.addScaledVector(Mp,s.z),o}static isFrontFacing(e,t,i,r){return dr.subVectors(i,t),jr.subVectors(e,t),dr.cross(jr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dr.subVectors(this.c,this.b),jr.subVectors(this.a,this.b),dr.cross(jr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return xr.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return xr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Sa.subVectors(r,i),ya.subVectors(s,i),_p.subVectors(e,i);const l=Sa.dot(_p),u=ya.dot(_p);if(l<=0&&u<=0)return t.copy(i);vp.subVectors(e,r);const c=Sa.dot(vp),h=ya.dot(vp);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Sa,o);xp.subVectors(e,s);const d=Sa.dot(xp),g=ya.dot(xp);if(g>=0&&d<=g)return t.copy(s);const x=d*u-l*g;if(x<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(ya,a);const m=c*g-d*h;if(m<=0&&h-c>=0&&d-g>=0)return Ux.subVectors(s,r),a=(h-c)/(h-c+(d-g)),t.copy(r).addScaledVector(Ux,a);const p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Sa,o).addScaledVector(ya,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gc{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=hr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hr):hr.fromBufferAttribute(s,o),hr.applyMatrix4(e.matrixWorld),this.expandByPoint(hr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sf.copy(i.boundingBox)),sf.applyMatrix4(e.matrixWorld),this.union(sf)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hr),hr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yl),of.subVectors(this.max,Yl),Ma.subVectors(e.a,Yl),Ea.subVectors(e.b,Yl),Ta.subVectors(e.c,Yl),bs.subVectors(Ea,Ma),Ps.subVectors(Ta,Ea),To.subVectors(Ma,Ta);let t=[0,-bs.z,bs.y,0,-Ps.z,Ps.y,0,-To.z,To.y,bs.z,0,-bs.x,Ps.z,0,-Ps.x,To.z,0,-To.x,-bs.y,bs.x,0,-Ps.y,Ps.x,0,-To.y,To.x,0];return!Ep(t,Ma,Ea,Ta,of)||(t=[1,0,0,0,1,0,0,0,1],!Ep(t,Ma,Ea,Ta,of))?!1:(af.crossVectors(bs,Ps),t=[af.x,af.y,af.z],Ep(t,Ma,Ea,Ta,of))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zr=[new j,new j,new j,new j,new j,new j,new j,new j],hr=new j,sf=new gc,Ma=new j,Ea=new j,Ta=new j,bs=new j,Ps=new j,To=new j,Yl=new j,of=new j,af=new j,wo=new j;function Ep(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){wo.fromArray(n,s);const a=r.x*Math.abs(wo.x)+r.y*Math.abs(wo.y)+r.z*Math.abs(wo.z),l=e.dot(wo),u=t.dot(wo),c=i.dot(wo);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const un=new j,lf=new xt;let mb=0;class ao extends la{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=YC,this.updateRanges=[],this.gpuType=kr,this.version=0,this._normalizationScale=e!==void 0?d0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)lf.fromBufferAttribute(this,t),lf.applyMatrix3(e),this.setXY(t,lf.x,lf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):JC(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):eb(e,this.array)}}class TT extends ao{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class wT extends ao{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class li extends ao{constructor(e,t,i){super(new Float32Array(e),t,i)}}const gb=new gc,$l=new j,Tp=new j;class hh{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):gb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$l.subVectors(e,this.center);const t=$l.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($l,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($l.copy(e.center).add(Tp)),this.expandByPoint($l.copy(e.center).sub(Tp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _b=0;const qi=new Jt,wp=new wi,wa=new j,Pi=new gc,ql=new gc,En=new j;class wr extends la{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=mc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($C(e)?wT:TT)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qi.makeRotationFromQuaternion(e),this.applyMatrix4(qi),this}rotateX(e){return qi.makeRotationX(e),this.applyMatrix4(qi),this}rotateY(e){return qi.makeRotationY(e),this.applyMatrix4(qi),this}rotateZ(e){return qi.makeRotationZ(e),this.applyMatrix4(qi),this}translate(e,t,i){return qi.makeTranslation(e,t,i),this.applyMatrix4(qi),this}scale(e,t,i){return qi.makeScale(e,t,i),this.applyMatrix4(qi),this}lookAt(e){return wp.lookAt(e),wp.updateMatrix(),this.applyMatrix4(wp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new li(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Pi.setFromBufferAttribute(s),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hh);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ql.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(Pi.min,ql.min),Pi.expandByPoint(En),En.addVectors(Pi.max,ql.max),Pi.expandByPoint(En)):(Pi.expandByPoint(ql.min),Pi.expandByPoint(ql.max))}Pi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)En.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(En));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)En.fromBufferAttribute(a,u),l&&(wa.fromBufferAttribute(e,u),En.add(wa)),r=Math.max(r,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ao(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new j,l[D]=new j;const c=new j,h=new j,f=new j,d=new xt,g=new xt,x=new xt,m=new j,p=new j;function v(D,R,I){u[D]=u[R]=u[I]=1,c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,I),d.fromBufferAttribute(s,D),g.fromBufferAttribute(s,R),x.fromBufferAttribute(s,I),h.sub(c),f.sub(c),g.sub(d),x.sub(d);const U=1/(g.x*x.y-x.x*g.y);isFinite(U)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(U),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(U),a[D].add(m),a[R].add(m),a[I].add(m),l[D].add(p),l[R].add(p),l[I].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,R=y.length;D<R;++D){const I=y[D],U=I.start,W=I.count;for(let L=U,H=U+W;L<H;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new j,E=new j,T=new j,_=new j;function M(D){T.fromBufferAttribute(r,D),_.copy(T);const R=a[D];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(_,R);const U=E.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,U)}for(let D=0,R=i.count;D<R;++D)u[D]&&M(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ao(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new j,s=new j,o=new j,a=new j,l=new j,u=new j,c=new j,h=new j;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,m),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*c;for(let p=0;p<c;p++)f[g++]=u[d++]}return new ao(f,c,h)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wr,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const d=u[h];c.push(d.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,d=h.length;f<d;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ap=new j,vb=new j,xb=new Ye;class Us{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ap.subVectors(i,t).cross(vb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Ap),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||xb.getNormalMatrix(e),r=this.coplanarPoint(Ap).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Sb=0;class _c extends la{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=mc(),this.name="",this.type="Material",this.blending=bu,this.side=ta,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=JE,this.blendDst=eT,this.blendEquation=Pa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=oc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zC,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=op,this.stencilZFail=op,this.stencilZPass=op,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Us().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qr=new j,Rp=new j,uf=new j,cf=new j;class AT{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qr.copy(this.origin).addScaledVector(this.direction,t),Qr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Rp.copy(e).add(t).multiplyScalar(.5),uf.copy(t).sub(e).normalize(),cf.copy(this.origin).sub(Rp);const s=e.distanceTo(t)*.5,o=-this.direction.dot(uf),a=cf.dot(this.direction),l=-cf.dot(uf),u=cf.lengthSq(),c=Math.abs(1-o*o);let h,f,d,g;if(c>0)if(h=o*l-a,f=o*a-l,g=s*c,h>=0)if(f>=-g)if(f<=g){const x=1/c;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+u):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Rp).addScaledVector(uf,f),d}intersectSphere(e,t){if(e.radius<0)return null;Qr.subVectors(e.center,this.origin);const i=Qr.dot(this.direction),r=Qr.dot(Qr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Qr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,x=t.y-o.y,m=t.z-o.z,p=i.x-o.x,v=i.y-o.y,y=i.z-o.z,S=Math.abs(l),E=Math.abs(u),T=Math.abs(c);let _,M,D,R,I,U,W,L,H,$,F,B;if(S>=E&&S>=T?(D=l,U=h,H=g,B=p,l>=0?(_=u,M=c,R=f,I=d,W=x,L=m,$=v,F=y):(_=c,M=u,R=d,I=f,W=m,L=x,$=y,F=v)):E>=T?(D=u,U=f,H=x,B=v,u>=0?(_=c,M=l,R=d,I=h,W=m,L=g,$=y,F=p):(_=l,M=c,R=h,I=d,W=g,L=m,$=p,F=y)):(D=c,U=d,H=m,B=y,c>=0?(_=l,M=u,R=h,I=f,W=g,L=x,$=p,F=v):(_=u,M=l,R=f,I=h,W=x,L=g,$=v,F=p)),D===0)return null;const k=_/D,C=M/D,Z=1/D,ce=R-k*U,De=I-C*U,q=W-k*H,ue=L-C*H,oe=$-k*B,fe=F-C*B,pe=oe*ue-fe*q,Fe=ce*fe-De*oe,Mt=q*De-ue*ce;if(r){if(pe<0||Fe<0||Mt<0)return null}else if((pe<0||Fe<0||Mt<0)&&(pe>0||Fe>0||Mt>0))return null;const Ce=pe+Fe+Mt;if(Ce===0)return null;const Xe=Z*(pe*U+Fe*H+Mt*B);return(Ce>0?Xe<0:Xe>0)?null:this.at(Xe/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ng extends _c{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.combine=tT,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ox=new Jt,Ao=new AT,ff=new hh,Fx=new j,df=new j,hf=new j,pf=new j,Cp=new j,mf=new j,kx=new j,gf=new j;class Ms extends wi{constructor(e=new wr,t=new Ng){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){mf.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Cp.fromBufferAttribute(h,e),o?mf.addScaledVector(Cp,c):mf.addScaledVector(Cp.sub(t),c))}t.add(mf)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ff.copy(i.boundingSphere),ff.applyMatrix4(s),Ao.copy(e.ray).recast(e.near),!(ff.containsPoint(Ao.origin)===!1&&(Ao.intersectSphere(ff,Fx)===null||Ao.origin.distanceToSquared(Fx)>(e.far-e.near)**2))&&(Ox.copy(s).invert(),Ao.copy(e.ray).applyMatrix4(Ox),!(i.boundingBox!==null&&Ao.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ao)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,E=y;S<E;S+=3){const T=a.getX(S),_=a.getX(S+1),M=a.getX(S+2);r=_f(this,p,e,i,u,c,h,T,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=a.getX(m),y=a.getX(m+1),S=a.getX(m+2);r=_f(this,o,e,i,u,c,h,v,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,E=y;S<E;S+=3){const T=S,_=S+1,M=S+2;r=_f(this,p,e,i,u,c,h,T,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=m,y=m+1,S=m+2;r=_f(this,o,e,i,u,c,h,v,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function yb(n,e,t,i,r,s,o,a){let l;if(e.side===Ti?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ta,a),l===null)return null;gf.copy(a),gf.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(gf);return u<t.near||u>t.far?null:{distance:u,point:gf.clone(),object:n}}function _f(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,df),n.getVertexPosition(l,hf),n.getVertexPosition(u,pf);const c=yb(n,e,t,i,df,hf,pf,kx);if(c){const h=new j;xr.getBarycoord(kx,df,hf,pf,h),r&&(c.uv=xr.getInterpolatedAttribute(r,a,l,u,h,new xt)),s&&(c.uv1=xr.getInterpolatedAttribute(s,a,l,u,h,new xt)),o&&(c.normal=xr.getInterpolatedAttribute(o,a,l,u,h,new j),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new j,materialIndex:0};xr.getNormal(df,hf,pf,f.normal),c.face=f,c.barycoord=h}return c}class Mb extends ai{constructor(e=null,t=1,i=1,r,s,o,a,l,u=Ln,c=Ln,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ro=new hh,Eb=new xt(.5,.5),vf=new j;class Wd{constructor(e=new Us,t=new Us,i=new Us,r=new Us,s=new Us,o=new Us){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Sr,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],v=s[12],y=s[13],S=s[14],E=s[15];if(r[0].setComponents(u-o,d-c,p-g,E-v).normalize(),r[1].setComponents(u+o,d+c,p+g,E+v).normalize(),r[2].setComponents(u+a,d+h,p+x,E+y).normalize(),r[3].setComponents(u-a,d-h,p-x,E-y).normalize(),i)r[4].setComponents(l,f,m,S).normalize(),r[5].setComponents(u-l,d-f,p-m,E-S).normalize();else if(r[4].setComponents(u-l,d-f,p-m,E-S).normalize(),t===Sr)r[5].setComponents(u+l,d+f,p+m,E+S).normalize();else if(t===Gd)r[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ro.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ro.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ro)}intersectsSprite(e){Ro.center.set(0,0,0);const t=Eb.distanceTo(e.center);return Ro.radius=.7071067811865476+t,Ro.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ro)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(vf.x=r.normal.x>0?e.max.x:e.min.x,vf.y=r.normal.y>0?e.max.y:e.min.y,vf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vf)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bx=new Jt;class p0{constructor(){this.coordinateSystem=Sr,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Bx.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Wd),i[r].setFromProjectionMatrix(Bx,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Wd),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new p0().copy(this)}}class RT extends _c{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zx=new Jt,Ig=new AT,xf=new hh,Sf=new j;class Tb extends wi{constructor(e=new wr,t=new RT){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xf.copy(i.boundingSphere),xf.applyMatrix4(r),xf.radius+=s,e.ray.intersectsSphere(xf)===!1)return;zx.copy(r).invert(),Ig.copy(e.ray).applyMatrix4(zx);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++){const m=u.getX(g);Sf.fromBufferAttribute(h,m),Hx(Sf,m,l,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Sf.fromBufferAttribute(h,g),Hx(Sf,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Hx(n,e,t,i,r,s,o){const a=Ig.distanceSqToPoint(n);if(a<t){const l=new j;Ig.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class CT extends ai{constructor(e=[],t=yl,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class El extends ai{constructor(e,t,i=Xr,r,s,o,a=Ln,l=Ln,u,c=mo,h=1){if(c!==mo&&c!==$s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new h0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class bT extends El{constructor(e,t=Xr,i=yl,r,s,o=Ln,a=Ln,l,u=mo){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class PT extends ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vc extends wr{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new li(u,3)),this.setAttribute("normal",new li(c,3)),this.setAttribute("uv",new li(h,2));function g(x,m,p,v,y,S,E,T,_,M,D){const R=S/_,I=E/M,U=S/2,W=E/2,L=T/2,H=_+1,$=M+1;let F=0,B=0;const k=new j;for(let C=0;C<$;C++){const Z=C*I-W;for(let ce=0;ce<H;ce++){const De=ce*R-U;k[x]=De*v,k[m]=Z*y,k[p]=L,u.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[p]=T>0?1:-1,c.push(k.x,k.y,k.z),h.push(ce/_),h.push(1-C/M),F+=1}}for(let C=0;C<M;C++)for(let Z=0;Z<_;Z++){const ce=f+Z+H*C,De=f+Z+H*(C+1),q=f+(Z+1)+H*(C+1),ue=f+(Z+1)+H*C;l.push(ce,De,ue),l.push(De,q,ue),B+=6}a.addGroup(d,B,D),d+=B,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ph extends wr{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<c;p++){const v=p*f-o;for(let y=0;y<u;y++){const S=y*h-s;g.push(S,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){const y=v+u*p,S=v+u*(p+1),E=v+1+u*(p+1),T=v+1+u*p;d.push(y,S,T),d.push(S,E,T)}this.setIndex(d),this.setAttribute("position",new li(g,3)),this.setAttribute("normal",new li(x,3)),this.setAttribute("uv",new li(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ph(e.width,e.height,e.widthSegments,e.heightSegments)}}class m0 extends wr{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],f=new j,d=new j,g=new j;for(let x=0;x<=i;x++){const m=o+x/i*a;for(let p=0;p<=r;p++){const v=p/r*s;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),u.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(d,f).normalize(),c.push(g.x,g.y,g.z),h.push(p/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=r;m++){const p=(r+1)*x+m-1,v=(r+1)*(x-1)+m-1,y=(r+1)*(x-1)+m,S=(r+1)*x+m;l.push(p,v,S),l.push(v,y,S)}this.setIndex(l),this.setAttribute("position",new li(u,3)),this.setAttribute("normal",new li(c,3)),this.setAttribute("uv",new li(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new m0(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class g0 extends wr{constructor(e=1,t=.4,i=64,r=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:o},i=Math.floor(i),r=Math.floor(r);const a=[],l=[],u=[],c=[],h=new j,f=new j,d=new j,g=new j,x=new j,m=new j,p=new j;for(let y=0;y<=i;++y){const S=y/i*s*Math.PI*2;v(S,s,o,e,d),v(S+.01,s,o,e,g),m.subVectors(g,d),p.addVectors(g,d),x.crossVectors(m,p),p.crossVectors(x,m),x.normalize(),p.normalize();for(let E=0;E<=r;++E){const T=E/r*Math.PI*2,_=-t*Math.cos(T),M=t*Math.sin(T);h.x=d.x+(_*p.x+M*x.x),h.y=d.y+(_*p.y+M*x.y),h.z=d.z+(_*p.z+M*x.z),l.push(h.x,h.y,h.z),f.subVectors(h,d).normalize(),u.push(f.x,f.y,f.z),c.push(y/i),c.push(E/r)}}for(let y=1;y<=i;y++)for(let S=1;S<=r;S++){const E=(r+1)*(y-1)+(S-1),T=(r+1)*y+(S-1),_=(r+1)*y+S,M=(r+1)*(y-1)+S;a.push(E,T,M),a.push(T,_,M)}this.setIndex(a),this.setAttribute("position",new li(l,3)),this.setAttribute("normal",new li(u,3)),this.setAttribute("uv",new li(c,2));function v(y,S,E,T,_){const M=Math.cos(y),D=Math.sin(y),R=E/S*y,I=Math.cos(R);_.x=T*(2+I)*.5*M,_.y=T*(2+I)*D*.5,_.z=T*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new g0(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}function Tl(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Gx(r))r.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Gx(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ei(n){const e={};for(let t=0;t<n.length;t++){const i=Tl(n[t]);for(const r in i)e[r]=i[r]}return e}function Gx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wb(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function DT(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Ab={clone:Tl,merge:ei};var Rb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ra extends _c{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rb,this.fragmentShader=Cb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tl(e.uniforms),this.uniformsGroups=wb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new mt().setHex(r.value);break;case"v2":this.uniforms[i].value=new xt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class bb extends ra{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pb extends _c{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Db extends _c{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yf=new j,Mf=new Dl,Rr=new j;class LT extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Sr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yf,Mf,Rr),Rr.x===1&&Rr.y===1&&Rr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,Mf,Rr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(yf,Mf,Rr),Rr.x===1&&Rr.y===1&&Rr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,Mf,Rr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ds=new j,Vx=new xt,Wx=new xt;class vr extends LT{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Lg*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ap*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lg*2*Math.atan(Math.tan(ap*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,Vx,Wx),t.subVectors(Wx,Vx)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ap*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Lb extends LT{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Aa=-90,Ra=1;class Ug extends wi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new vr(Aa,Ra,e,t);r.layers=this.layers,this.add(r);const s=new vr(Aa,Ra,e,t);s.layers=this.layers,this.add(s);const o=new vr(Aa,Ra,e,t);o.layers=this.layers,this.add(o);const a=new vr(Aa,Ra,e,t);a.layers=this.layers,this.add(a);const l=new vr(Aa,Ra,e,t);l.layers=this.layers,this.add(l);const u=new vr(Aa,Ra,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Sr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gd)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Nb extends vr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Ib{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ve("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Xx(n,e,t,i){const r=Ub(i);switch(t){case pT:return n*e;case gT:return n*e/r.components*r.byteLength;case u0:return n*e/r.components*r.byteLength;case na:return n*e*2/r.components*r.byteLength;case c0:return n*e*2/r.components*r.byteLength;case mT:return n*e*3/r.components*r.byteLength;case Br:return n*e*4/r.components*r.byteLength;case f0:return n*e*4/r.components*r.byteLength;case $f:case qf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jf:case Kf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ig:case sg:return Math.max(n,16)*Math.max(e,8)/4;case ng:case rg:return Math.max(n,8)*Math.max(e,8)/2;case og:case ag:case ug:case cg:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lg:case kd:case fg:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dg:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hg:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pg:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mg:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gg:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _g:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vg:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xg:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sg:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yg:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mg:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Eg:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tg:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wg:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ag:case Rg:case Cg:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bg:case Pg:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bd:case Dg:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ub(n){switch(n){case tr:case cT:return{byteLength:1,components:1};case lc:case fT:case Yr:return{byteLength:2,components:1};case a0:case l0:return{byteLength:2,components:4};case Xr:case o0:case kr:return{byteLength:4,components:1};case dT:case hT:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:s0}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=s0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function NT(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ob(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const x=h[d];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var Fb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kb=`#ifdef USE_ALPHAHASH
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
#endif`,Bb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vb=`#ifdef USE_AOMAP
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
#endif`,Wb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xb=`#ifdef USE_BATCHING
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
#endif`,Yb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$b=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kb=`#ifdef USE_IRIDESCENCE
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
#endif`,Zb=`#ifdef USE_BUMPMAP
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
#endif`,Qb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tP=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,oP=`#define PI 3.141592653589793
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
} // validated`,aP=`vec3 transformedNormal = objectNormal;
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
#endif`,lP=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uP=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cP=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fP=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dP="gl_FragColor = linearToOutputTexel( gl_FragColor );",hP=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pP=`#ifdef USE_ENVMAP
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
#endif`,mP=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gP=`#ifdef USE_ENVMAP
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
#endif`,_P=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vP=`#ifdef USE_ENVMAP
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
#endif`,xP=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SP=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yP=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,MP=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EP=`#ifdef USE_GRADIENTMAP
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
}`,TP=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wP=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,RP=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,CP=`#ifdef USE_ENVMAP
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
#endif`,bP=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DP=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NP=`PhysicalMaterial material;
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
#endif`,IP=`uniform sampler2D dfgLUT;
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
}`,UP=`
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
#endif`,OP=`#if defined( RE_IndirectDiffuse )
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
#endif`,FP=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kP=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,BP=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zP=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HP=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GP=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VP=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WP=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XP=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,YP=`#if defined( USE_POINTS_UV )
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
#endif`,$P=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qP=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jP=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KP=`#if defined( USE_MORPHCOLORS )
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
#endif`,ZP=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QP=`#ifdef USE_MORPHTARGETS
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
#endif`,JP=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s3=`#ifdef USE_NORMALMAP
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
#endif`,o3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y3=`float getShadowMask() {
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
}`,M3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E3=`#ifdef USE_SKINNING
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
#endif`,T3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w3=`#ifdef USE_SKINNING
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
#endif`,A3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P3=`#ifdef USE_TRANSMISSION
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
#endif`,D3=`#ifdef USE_TRANSMISSION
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
#endif`,L3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F3=`uniform sampler2D t2D;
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
}`,k3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B3=`uniform float backgroundBlurriness;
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
}`,z3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G3=`#include <common>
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
}`,V3=`#if DEPTH_PACKING == 3200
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
}`,W3=`#define DISTANCE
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
}`,X3=`#define DISTANCE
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
}`,Y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q3=`uniform float scale;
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
}`,j3=`uniform vec3 diffuse;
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
}`,K3=`#include <common>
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
}`,Z3=`uniform vec3 diffuse;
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
}`,Q3=`#define LAMBERT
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
}`,J3=`#define LAMBERT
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
}`,eD=`#define MATCAP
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
}`,tD=`#define MATCAP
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
}`,nD=`#define NORMAL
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
}`,iD=`#define NORMAL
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
}`,rD=`#define PHONG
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
}`,sD=`#define PHONG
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
}`,oD=`#define STANDARD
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
}`,aD=`#define STANDARD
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
}`,lD=`#define TOON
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
}`,uD=`#define TOON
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
}`,cD=`uniform float size;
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
}`,fD=`uniform vec3 diffuse;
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
}`,dD=`#include <common>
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
}`,hD=`uniform vec3 color;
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
}`,pD=`uniform float rotation;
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
}`,mD=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Fb,alphahash_pars_fragment:kb,alphamap_fragment:Bb,alphamap_pars_fragment:zb,alphatest_fragment:Hb,alphatest_pars_fragment:Gb,aomap_fragment:Vb,aomap_pars_fragment:Wb,batching_pars_vertex:Xb,batching_vertex:Yb,begin_vertex:$b,beginnormal_vertex:qb,bsdfs:jb,iridescence_fragment:Kb,bumpmap_pars_fragment:Zb,clipping_planes_fragment:Qb,clipping_planes_pars_fragment:Jb,clipping_planes_pars_vertex:eP,clipping_planes_vertex:tP,color_fragment:nP,color_pars_fragment:iP,color_pars_vertex:rP,color_vertex:sP,common:oP,defaultnormal_vertex:aP,displacementmap_pars_vertex:lP,displacementmap_vertex:uP,emissivemap_fragment:cP,emissivemap_pars_fragment:fP,colorspace_fragment:dP,colorspace_pars_fragment:hP,envmap_fragment:pP,envmap_common_pars_fragment:mP,envmap_pars_fragment:gP,envmap_pars_vertex:_P,envmap_physical_pars_fragment:CP,envmap_vertex:vP,fog_vertex:xP,fog_pars_vertex:SP,fog_fragment:yP,fog_pars_fragment:MP,gradientmap_pars_fragment:EP,lightmap_pars_fragment:TP,lights_lambert_fragment:wP,lights_lambert_pars_fragment:AP,lights_pars_begin:RP,lights_toon_fragment:bP,lights_toon_pars_fragment:PP,lights_phong_fragment:DP,lights_phong_pars_fragment:LP,lights_physical_fragment:NP,lights_physical_pars_fragment:IP,lights_fragment_begin:UP,lights_fragment_maps:OP,lights_fragment_end:FP,lightprobes_pars_fragment:kP,logdepthbuf_fragment:BP,logdepthbuf_pars_fragment:zP,logdepthbuf_pars_vertex:HP,logdepthbuf_vertex:GP,map_fragment:VP,map_pars_fragment:WP,map_particle_fragment:XP,map_particle_pars_fragment:YP,metalnessmap_fragment:$P,metalnessmap_pars_fragment:qP,morphinstance_vertex:jP,morphcolor_vertex:KP,morphnormal_vertex:ZP,morphtarget_pars_vertex:QP,morphtarget_vertex:JP,normal_fragment_begin:e3,normal_fragment_maps:t3,normal_pars_fragment:n3,normal_pars_vertex:i3,normal_vertex:r3,normalmap_pars_fragment:s3,clearcoat_normal_fragment_begin:o3,clearcoat_normal_fragment_maps:a3,clearcoat_pars_fragment:l3,iridescence_pars_fragment:u3,opaque_fragment:c3,packing:f3,premultiplied_alpha_fragment:d3,project_vertex:h3,dithering_fragment:p3,dithering_pars_fragment:m3,roughnessmap_fragment:g3,roughnessmap_pars_fragment:_3,shadowmap_pars_fragment:v3,shadowmap_pars_vertex:x3,shadowmap_vertex:S3,shadowmask_pars_fragment:y3,skinbase_vertex:M3,skinning_pars_vertex:E3,skinning_vertex:T3,skinnormal_vertex:w3,specularmap_fragment:A3,specularmap_pars_fragment:R3,tonemapping_fragment:C3,tonemapping_pars_fragment:b3,transmission_fragment:P3,transmission_pars_fragment:D3,uv_pars_fragment:L3,uv_pars_vertex:N3,uv_vertex:I3,worldpos_vertex:U3,background_vert:O3,background_frag:F3,backgroundCube_vert:k3,backgroundCube_frag:B3,cube_vert:z3,cube_frag:H3,depth_vert:G3,depth_frag:V3,distance_vert:W3,distance_frag:X3,equirect_vert:Y3,equirect_frag:$3,linedashed_vert:q3,linedashed_frag:j3,meshbasic_vert:K3,meshbasic_frag:Z3,meshlambert_vert:Q3,meshlambert_frag:J3,meshmatcap_vert:eD,meshmatcap_frag:tD,meshnormal_vert:nD,meshnormal_frag:iD,meshphong_vert:rD,meshphong_frag:sD,meshphysical_vert:oD,meshphysical_frag:aD,meshtoon_vert:lD,meshtoon_frag:uD,points_vert:cD,points_frag:fD,shadow_vert:dD,shadow_frag:hD,sprite_vert:pD,sprite_frag:mD},we={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Lr={basic:{uniforms:ei([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:ei([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:ei([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:ei([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:ei([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new mt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:ei([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:ei([we.points,we.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:ei([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:ei([we.common,we.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:ei([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:ei([we.sprite,we.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:ei([we.common,we.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:ei([we.lights,we.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Lr.physical={uniforms:ei([Lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Ef={r:0,b:0,g:0},gD=new Jt,IT=new Ye;IT.set(-1,0,0,0,1,0,0,0,1);function _D(n,e,t,i,r,s){const o=new mt(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const S=v.backgroundBlurriness>0;y=e.get(y,S)}return y}function g(v){let y=!1;const S=d(v);S===null?m(o,a):S&&S.isColor&&(m(S,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){const S=d(y);S&&S.isCubeTexture?(u===void 0&&(u=new Ms(new vc(1,1,1),new ra({name:"BackgroundCubeMaterial",uniforms:Tl(Lr.backgroundCube.uniforms),vertexShader:Lr.backgroundCube.vertexShader,fragmentShader:Lr.backgroundCube.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gD.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(IT),u.material.toneMapped=ot.getTransfer(S.colorSpace)!==Tt,(c!==S||h!==S.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ms(new ph(2,2),new ra({name:"BackgroundMaterial",uniforms:Tl(Lr.background.uniforms),vertexShader:Lr.background.vertexShader,fragmentShader:Lr.background.fragmentShader,side:ta,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ot.getTransfer(S.colorSpace)!==Tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||h!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(Ef,DT(n)),t.buffers.color.setClear(Ef.r,Ef.g,Ef.b,y,s)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:x,dispose:p}}function vD(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(I,U,W,L,H){let $=!1;const F=h(I,L,W,U);s!==F&&(s=F,u(s.object)),$=d(I,L,W,H),$&&g(I,L,W,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,S(I,U,W,L),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function u(I){return n.bindVertexArray(I)}function c(I){return n.deleteVertexArray(I)}function h(I,U,W,L){const H=L.wireframe===!0;let $=i[U.id];$===void 0&&($={},i[U.id]=$);const F=I.isInstancedMesh===!0?I.id:0;let B=$[F];B===void 0&&(B={},$[F]=B);let k=B[W.id];k===void 0&&(k={},B[W.id]=k);let C=k[H];return C===void 0&&(C=f(l()),k[H]=C),C}function f(I){const U=[],W=[],L=[];for(let H=0;H<t;H++)U[H]=0,W[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,U,W,L){const H=s.attributes,$=U.attributes;let F=0;const B=W.getAttributes();for(const k in B)if(B[k].location>=0){const Z=H[k];let ce=$[k];if(ce===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ce=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ce=I.instanceColor)),Z===void 0||Z.attribute!==ce||ce&&Z.data!==ce.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function g(I,U,W,L){const H={},$=U.attributes;let F=0;const B=W.getAttributes();for(const k in B)if(B[k].location>=0){let Z=$[k];Z===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));const ce={};ce.attribute=Z,Z&&Z.data&&(ce.data=Z.data),H[k]=ce,F++}s.attributes=H,s.attributesNum=F,s.index=L}function x(){const I=s.newAttributes;for(let U=0,W=I.length;U<W;U++)I[U]=0}function m(I){p(I,0)}function p(I,U){const W=s.newAttributes,L=s.enabledAttributes,H=s.attributeDivisors;W[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),H[I]!==U&&(n.vertexAttribDivisor(I,U),H[I]=U)}function v(){const I=s.newAttributes,U=s.enabledAttributes;for(let W=0,L=U.length;W<L;W++)U[W]!==I[W]&&(n.disableVertexAttribArray(W),U[W]=0)}function y(I,U,W,L,H,$,F){F===!0?n.vertexAttribIPointer(I,U,W,H,$):n.vertexAttribPointer(I,U,W,L,H,$)}function S(I,U,W,L){x();const H=L.attributes,$=W.getAttributes(),F=U.defaultAttributeValues;for(const B in $){const k=$[B];if(k.location>=0){let C=H[B];if(C===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(C=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(C=I.instanceColor)),C!==void 0){const Z=C.normalized,ce=C.itemSize,De=e.get(C);if(De===void 0)continue;const q=De.buffer,ue=De.type,oe=De.bytesPerElement,fe=ue===n.INT||ue===n.UNSIGNED_INT||C.gpuType===o0;if(C.isInterleavedBufferAttribute){const pe=C.data,Fe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Mt=C.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ce=0;Ce<k.locationSize;Ce++)p(k.location+Ce,pe.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ce=0;Ce<k.locationSize;Ce++)m(k.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Ce=0;Ce<k.locationSize;Ce++)y(k.location+Ce,ce/k.locationSize,ue,Z,Fe*oe,(Mt+ce/k.locationSize*Ce)*oe,fe)}else{if(C.isInstancedBufferAttribute){for(let pe=0;pe<k.locationSize;pe++)p(k.location+pe,C.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let pe=0;pe<k.locationSize;pe++)m(k.location+pe);n.bindBuffer(n.ARRAY_BUFFER,q);for(let pe=0;pe<k.locationSize;pe++)y(k.location+pe,ce/k.locationSize,ue,Z,ce*oe,ce/k.locationSize*pe*oe,fe)}}else if(F!==void 0){const Z=F[B];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(k.location,Z);break;case 3:n.vertexAttrib3fv(k.location,Z);break;case 4:n.vertexAttrib4fv(k.location,Z);break;default:n.vertexAttrib1fv(k.location,Z)}}}}v()}function E(){D();for(const I in i){const U=i[I];for(const W in U){const L=U[W];for(const H in L){const $=L[H];for(const F in $)c($[F].object),delete $[F];delete L[H]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;const U=i[I.id];for(const W in U){const L=U[W];for(const H in L){const $=L[H];for(const F in $)c($[F].object),delete $[F];delete L[H]}}delete i[I.id]}function _(I){for(const U in i){const W=i[U];for(const L in W){const H=W[L];if(H[I.id]===void 0)continue;const $=H[I.id];for(const F in $)c($[F].object),delete $[F];delete H[I.id]}}}function M(I){for(const U in i){const W=i[U],L=I.isInstancedMesh===!0?I.id:0,H=W[L];if(H!==void 0){for(const $ in H){const F=H[$];for(const B in F)c(F[B].object),delete F[B];delete H[$]}delete W[L],Object.keys(W).length===0&&delete i[U]}}}function D(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function xD(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let d=0;d<c;d++)f+=u[d];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function SD(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Br&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const M=_===Yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==tr&&_!==kr&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Ve("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:E,samples:T}}function yD(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Us,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?c(null):u();else{const v=s?0:i,y=v*4;let S=p.clippingState||null;l.value=S,S=c(g,f,y,d);for(let E=0;E!==y;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,d,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,S=d;y!==x;++y,S+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class _0 extends Vr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new CT(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vc(5,5,5),s=new ra({name:"CubemapFromEquirect",uniforms:Tl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ti,blending:ol});s.uniforms.tEquirect.value=t;const o=new Ms(r,s),a=t.minFilter;return t.minFilter===Ys&&(t.minFilter=gi),new Ug(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Yx=256,MD=3,ED=20,UT=256,OT=16,TD=3,wD=new j,AD=new mt;class Xd{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ug(1,10,null),this._boxMesh=new Ms(new vc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=wD}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(AD));const m=new Ug(i,r,c);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yx,QC(e))}_fromTexture(e,t){e.mapping===yl||e.mapping===ac?this._setSize(e.image.length===0?Yx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=$x(e,!1,!1),i=Math.log2(e)-MD;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$x(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===yl||e.mapping===ac?(this._cubemapMaterial===null&&(this._cubemapMaterial=jx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=RD(),this._integrationMaterial=CD());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/OT);for(let o=0;o<=i;o++){const a=Xd.lodToRoughness(o,i);if(o>i-TD)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(UT*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bD());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function $x(n,e,t){return new _0(n,{minFilter:Ys,generateMipmaps:e,type:Yr,colorSpace:zd,depthBuffer:t})}function xc(n,e,t){return new ra({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Ti,blending:ol,depthTest:!1,depthWrite:!1})}function RD(){return xc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${UT}u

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
	`)}function CD(){return xc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:OT}},`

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
	`)}function bD(){return xc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ED}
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
	`)}function qx(){return xc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jx(){return xc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function PD(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===ip||d===rp)if(e.has(f)){const g=e.get(f).texture;return a(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new _0(g.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",u),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,g=d===ip||d===rp,x=d===yl||d===ac;if(g||x){let m=t.get(f);const p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Xd(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Xd(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",c),m.texture):null}}}return f}function a(f,d){return d===ip?f.mapping=yl:d===rp&&(f.mapping=ac),f}function l(f){let d=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function u(f){const d=f.target;d.removeEventListener("dispose",u);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function c(f){const d=f.target;d.removeEventListener("dispose",c);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function DD(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Zf("WebGLRenderer: "+i+" extension not supported."),r}}}function LD(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function c(g){const x=g.attributes;for(const m in x)e.update(x[m],n.ARRAY_BUFFER)}function h(g){const x=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const v=x!==null?x.array.length:m.array.length/3-1,y=m.count>=65535?wT:TT,S=new y(Math.ceil(v/3)*6,1),E=S.array;if(x!==null){const _=x.array;p=x.version;for(let M=0,D=0;M<v;M+=3){const R=_[M+0],I=_[M+1],U=_[M+2];E[D++]=R,E[D++]=I,E[D++]=I,E[D++]=U,E[D++]=U,E[D++]=R}}else{p=m.version;for(let _=0,M=0;_<v;_+=3){const D=_+0,R=_+1,I=_+2;E[M++]=D,E[M++]=R,E[M++]=R,E[M++]=I,E[M++]=I,E[M++]=D}}S.version=p;const T=s.get(g);T&&e.remove(T),s.set(g,S)}function f(g){const x=s.get(g);if(x){const m=g.index;m!==null&&x.version<m.version&&h(g)}else h(g);return s.get(g)}function d(){for(const g in r){const x=r[g].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:f,dispose:d}}function ND(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,h*o,d),t.update(f,i,d))}function c(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function ID(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:vt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function UD(n,e,t){const i=new WeakMap,r=new Zt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let R=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var d=R;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),x===!0&&(S=2),m===!0&&(S=3);let E=a.attributes.position.count*S,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*T*4*h),M=new yT(_,E,T,h);M.type=kr,M.needsUpdate=!0;const D=S*4;for(let I=0;I<h;I++){const U=p[I],W=v[I],L=y[I],H=E*T*4*I;for(let $=0;$<U.count;$++){const F=$*D;g===!0&&(r.fromBufferAttribute(U,$),_[H+F+0]=r.x,_[H+F+1]=r.y,_[H+F+2]=r.z,_[H+F+3]=0),x===!0&&(r.fromBufferAttribute(W,$),_[H+F+4]=r.x,_[H+F+5]=r.y,_[H+F+6]=r.z,_[H+F+7]=0),m===!0&&(r.fromBufferAttribute(L,$),_[H+F+8]=r.x,_[H+F+9]=r.y,_[H+F+10]=r.z,_[H+F+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:M,size:new xt(E,T)},i.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function OD(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const d=u.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const FD={[nT]:"LINEAR_TONE_MAPPING",[iT]:"REINHARD_TONE_MAPPING",[rT]:"CINEON_TONE_MAPPING",[sT]:"ACES_FILMIC_TONE_MAPPING",[aT]:"AGX_TONE_MAPPING",[lT]:"NEUTRAL_TONE_MAPPING",[oT]:"CUSTOM_TONE_MAPPING"};function kD(n,e,t,i,r,s){const o=new Vr(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new wr;c.setAttribute("position",new li([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new li([0,2,0,0,2,0],2));const h=new bb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ms(c,h),d=new Lb(-1,1,1,-1,0,1);let g=null,x=null,m=!1,p,v=null,y=[],S=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),l!==null&&l.setSize(E,T);for(let _=0;_<y.length;_++){const M=y[_];M.setSize&&M.setSize(E,T)}},this.setEffects=function(E){y=E,S=y.length>0&&y[0].isRenderPass===!0;const T=o.width,_=o.height;y.length>0&&a===null&&(a=new Vr(T,_,{type:Yr,depthBuffer:!1,stencilBuffer:!1}),l=new Vr(T,_,{type:Yr,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(D=>D.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new El(T,_),s===!0&&(u.format=$s,u.type=Ml)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let D=0;D<y.length;D++){const R=y[D];R.setSize&&R.setSize(T,_),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(E,T){if(m||E.toneMapping===ps&&y.length===0)return!1;if(v=T,T!==null){const _=T.width,M=T.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return S===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=ps,!0},this.hasRenderPass=function(){return S},this.end=function(E,T){E.toneMapping=p,m=!0;let _=o,M=a;for(let D=0;D<y.length;D++){const R=y[D];R.enabled!==!1&&(R.render(E,M,_,T),R.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,h.defines={},ot.getTransfer(g)===Tt&&(h.defines.SRGB_TRANSFER="");const D=FD[x];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const FT=new ai,kT=new El(1,1),BT=new bT(1),zT=new yT,HT=new ob,GT=new CT,Kx=[],Zx=[],Qx=new Float32Array(16),Jx=new Float32Array(9),eS=new Float32Array(4);function Ll(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Kx[r];if(s===void 0&&(s=new Float32Array(r),Kx[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function mh(n,e){let t=Zx[e];t===void 0&&(t=new Int32Array(e),Zx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function BD(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function zD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),yn(t,e)}}function HD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),yn(t,e)}}function GD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),yn(t,e)}}function VD(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(Sn(t,i))return;eS.set(i),n.uniformMatrix2fv(this.addr,!1,eS),yn(t,i)}}function WD(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(Sn(t,i))return;Jx.set(i),n.uniformMatrix3fv(this.addr,!1,Jx),yn(t,i)}}function XD(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(Sn(t,i))return;Qx.set(i),n.uniformMatrix4fv(this.addr,!1,Qx),yn(t,i)}}function YD(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $D(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),yn(t,e)}}function qD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),yn(t,e)}}function jD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),yn(t,e)}}function KD(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ZD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),yn(t,e)}}function QD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),yn(t,e)}}function JD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),yn(t,e)}}function gh(n){return n.version===0&&(n.compareFunction=xT,n.needsUpdate=!0),n}function eL(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=gh(kT):s=FT,t.setTexture2D(e||s,r)}function tL(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||HT,r)}function nL(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=gh(BT):s=GT,t.setTextureCube(e||s,r)}function iL(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||zT,r)}function rL(n){switch(n){case 5126:return BD;case 35664:return zD;case 35665:return HD;case 35666:return GD;case 35674:return VD;case 35675:return WD;case 35676:return XD;case 5124:case 35670:return YD;case 35667:case 35671:return $D;case 35668:case 35672:return qD;case 35669:case 35673:return jD;case 5125:return KD;case 36294:return ZD;case 36295:return QD;case 36296:return JD;case 35678:case 36198:case 36298:case 36306:case 35682:return eL;case 35679:case 36299:case 36307:return tL;case 35680:case 36300:case 36308:case 36293:return nL;case 36289:case 36303:case 36311:case 36292:return iL}}function sL(n,e){n.uniform1fv(this.addr,e)}function oL(n,e){const t=Ll(e,this.size,2);n.uniform2fv(this.addr,t)}function aL(n,e){const t=Ll(e,this.size,3);n.uniform3fv(this.addr,t)}function lL(n,e){const t=Ll(e,this.size,4);n.uniform4fv(this.addr,t)}function uL(n,e){const t=Ll(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cL(n,e){const t=Ll(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fL(n,e){const t=Ll(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function dL(n,e){n.uniform1iv(this.addr,e)}function hL(n,e){n.uniform2iv(this.addr,e)}function pL(n,e){n.uniform3iv(this.addr,e)}function mL(n,e){n.uniform4iv(this.addr,e)}function gL(n,e){n.uniform1uiv(this.addr,e)}function _L(n,e){n.uniform2uiv(this.addr,e)}function vL(n,e){n.uniform3uiv(this.addr,e)}function xL(n,e){n.uniform4uiv(this.addr,e)}function SL(n,e,t){const i=this.cache,r=e.length,s=mh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=gh(kT):o=FT;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function yL(n,e,t){const i=this.cache,r=e.length,s=mh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||HT,s[o])}function ML(n,e,t){const i=this.cache,r=e.length,s=mh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=gh(BT):o=GT;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function EL(n,e,t){const i=this.cache,r=e.length,s=mh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||zT,s[o])}function TL(n){switch(n){case 5126:return sL;case 35664:return oL;case 35665:return aL;case 35666:return lL;case 35674:return uL;case 35675:return cL;case 35676:return fL;case 5124:case 35670:return dL;case 35667:case 35671:return hL;case 35668:case 35672:return pL;case 35669:case 35673:return mL;case 5125:return gL;case 36294:return _L;case 36295:return vL;case 36296:return xL;case 35678:case 36198:case 36298:case 36306:case 35682:return SL;case 35679:case 36299:case 36307:return yL;case 35680:case 36300:case 36308:case 36293:return ML;case 36289:case 36303:case 36311:case 36292:return EL}}class wL{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rL(t.type)}}class AL{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=TL(t.type)}}class RL{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const bp=/(\w+)(\])?(\[|\.)?/g;function tS(n,e){n.seq.push(e),n.map[e.id]=e}function CL(n,e,t){const i=n.name,r=i.length;for(bp.lastIndex=0;;){const s=bp.exec(i),o=bp.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){tS(t,u===void 0?new wL(a,n,e):new AL(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new RL(a),tS(t,h)),t=h}}}class Qf{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);CL(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function nS(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const bL=37297;let PL=0;function DL(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const iS=new Ye;function LL(n){ot._getMatrix(iS,ot.workingColorSpace,n);const e=`mat3( ${iS.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Hd:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rS(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+DL(n.getShaderSource(e),a)}else return s}function NL(n,e){const t=LL(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const IL={[nT]:"Linear",[iT]:"Reinhard",[rT]:"Cineon",[sT]:"ACESFilmic",[aT]:"AgX",[lT]:"Neutral",[oT]:"Custom"};function UL(n,e){const t=IL[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Tf=new j;function OL(){ot.getLuminanceCoefficients(Tf);const n=Tf.x.toFixed(4),e=Tf.y.toFixed(4),t=Tf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FL(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lu).join(`
`)}function kL(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function BL(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function lu(n){return n!==""}function sS(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function oS(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zL=/^[ \t]*#include +<([\w\d./]+)>/gm;function Og(n){return n.replace(zL,HL)}function HL(n,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Og(t)}const GL=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function aS(n){return n.replace(GL,VL)}function VL(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function lS(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const WL={[Yf]:"SHADOWMAP_TYPE_PCF",[au]:"SHADOWMAP_TYPE_VSM"};function XL(n){return WL[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const YL={[ac]:"ENVMAP_MODE_REFRACTION"};function $L(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":YL[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qL={[tT]:"ENVMAP_BLENDING_MULTIPLY",[UC]:"ENVMAP_BLENDING_MIX",[OC]:"ENVMAP_BLENDING_ADD"};function jL(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qL[n.combine]||"ENVMAP_BLENDING_NONE"}function KL(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=XL(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=$L(t),h=jL(t),f=FL(t),d=kL(s),g=r.createProgram();let x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(lu).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(lu).join(`
`),m.length>0&&(m+=`
`)):(x=[lS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lu).join(`
`),m=[lS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ps?"#define TONE_MAPPING":"",t.toneMapping!==ps?je.tonemapping_pars_fragment:"",t.toneMapping!==ps?UL("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,NL("linearToOutputTexel",t.outputColorSpace),OL(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lu).join(`
`)),o=Og(o),o=sS(o,t),o=oS(o,t),a=Og(a),a=sS(a,t),a=oS(a,t),o=aS(o),a=aS(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Mx?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=p+x+o,y=p+m+a,S=nS(r,r.VERTEX_SHADER,v),E=nS(r,r.FRAGMENT_SHADER,y);r.attachShader(g,S),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(R){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(g)||"",U=r.getShaderInfoLog(S)||"",W=r.getShaderInfoLog(E)||"",L=I.trim(),H=U.trim(),$=W.trim();let F=!0,B=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,S,E);else{const k=rS(r,S,"vertex"),C=rS(r,E,"fragment");vt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+k+`
`+C)}else L!==""?Ve("WebGLProgram: Program Info Log:",L):(H===""||$==="")&&(B=!1);B&&(R.diagnostics={runnable:F,programLog:L,vertexShader:{log:H,prefix:x},fragmentShader:{log:$,prefix:m}})}r.deleteShader(S),r.deleteShader(E),_=new Qf(r,g),M=BL(r,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(g,bL)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=PL++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}let ZL=0;class QL{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new JL(e),t.set(e,i)),i}}class JL{constructor(e){this.id=ZL++,this.code=e,this.usedTimes=0}}function eN(n){return n===na||n===kd||n===Bd}function tN(n,e,t,i,r,s){const o=new MT,a=new QL,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,D,R,I,U){const W=R.fog,L=I.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||H,$),B=f[_.type];let k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&Ve("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));const C=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=C!==void 0?C.length:0;let ce=0;L.morphAttributes.position!==void 0&&(ce=1),L.morphAttributes.normal!==void 0&&(ce=2),L.morphAttributes.color!==void 0&&(ce=3);let De,q,ue,oe;if(B){const ie=Lr[B];De=ie.vertexShader,q=ie.fragmentShader}else{De=_.vertexShader,q=_.fragmentShader;const ie=a.getVertexShaderStage(_),Ae=a.getFragmentShaderStage(_);a.update(_,ie,Ae),ue=ie.id,oe=Ae.id}const fe=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,Mt=I.isBatchedMesh===!0,Ce=!!_.map,Xe=!!_.matcap,Ue=!!F,Be=Ue&&F.isPMREMTexture===!0,ht=!!_.aoMap,ut=!!_.lightMap,Q=!!_.bumpMap&&_.wireframe===!1,et=!!_.normalMap,sn=!!_.displacementMap,Rt=!!_.emissiveMap,st=!!_.metalnessMap,$t=!!_.roughnessMap,en=_.anisotropy>0,z=_.clearcoat>0,gt=_.diffuseRoughness>0,ct=_.dispersion>0,We=_.retroreflectivity>0,_e=_.iridescence>0,pt=_.sheen>0,Oe=_.transmission>0,Ge=en&&!!_.anisotropyMap,b=z&&!!_.clearcoatMap,w=z&&!!_.clearcoatNormalMap,V=z&&!!_.clearcoatRoughnessMap,ae=gt&&!!_.diffuseRoughnessMap,re=_e&&!!_.iridescenceMap,me=_e&&!!_.iridescenceThicknessMap,ye=pt&&!!_.sheenColorMap,X=pt&&!!_.sheenRoughnessMap,te=!!_.specularMap,he=!!_.specularColorMap,N=!!_.specularIntensityMap,ee=Oe&&!!_.transmissionMap,J=Oe&&!!_.thicknessMap,ve=!!_.gradientMap,de=!!_.alphaMap,xe=_.alphaTest>0,le=!!_.alphaHash,Se=!!_.extensions;let se=ps;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(se=n.toneMapping);const ne=Be?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Me={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:De,fragmentShader:q,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:oe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:Mt,batchingColor:Mt&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ce,matcap:Xe,envMap:Ue,envMapMode:Ue&&F.mapping,envMapPMREM:Be,envMapMaxLod:Be?ne.length-1:null,envMapSize:Be?ne[0].width:null,aoMap:ht,lightMap:ut,bumpMap:Q,normalMap:et,displacementMap:sn,emissiveMap:Rt,normalMapObjectSpace:et&&_.normalMapType===BC,normalMapTangentSpace:et&&_.normalMapType===yx,packedNormalMap:et&&_.normalMapType===yx&&eN(_.normalMap.format),metalnessMap:st,roughnessMap:$t,anisotropy:en,anisotropyMap:Ge,clearcoat:z,clearcoatMap:b,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:gt,diffuseRoughnessMap:ae,dispersion:ct,retroreflection:We,iridescence:_e,iridescenceMap:re,iridescenceThicknessMap:me,sheen:pt,sheenColorMap:ye,sheenRoughnessMap:X,specularMap:te,specularColorMap:he,specularIntensityMap:N,transmission:Oe,transmissionMap:ee,thicknessMap:J,gradientMap:ve,opaque:_.transparent===!1&&_.blending===bu&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:xe,alphaHash:le,combine:_.combine,mapUv:Ce&&d(_.map.channel),aoMapUv:ht&&d(_.aoMap.channel),lightMapUv:ut&&d(_.lightMap.channel),bumpMapUv:Q&&d(_.bumpMap.channel),normalMapUv:et&&d(_.normalMap.channel),displacementMapUv:sn&&d(_.displacementMap.channel),emissiveMapUv:Rt&&d(_.emissiveMap.channel),metalnessMapUv:st&&d(_.metalnessMap.channel),roughnessMapUv:$t&&d(_.roughnessMap.channel),anisotropyMapUv:Ge&&d(_.anisotropyMap.channel),clearcoatMapUv:b&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(_.sheenRoughnessMap.channel),specularMapUv:te&&d(_.specularMap.channel),specularColorMapUv:he&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:ee&&d(_.transmissionMap.channel),thicknessMapUv:J&&d(_.thicknessMap.channel),alphaMapUv:de&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(et||en),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ce||de),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(ie=>ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ce&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:Rt&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===os,flipSided:_.side===Ti,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Se&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&_.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function x(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)M.push(D),M.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(M,_),p(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const M=f[_.type];let D;if(M){const R=Lr[M];D=Ab.clone(R.uniforms)}else D=_.uniforms;return D}function y(_,M){let D=c.get(M);return D!==void 0?++D.usedTimes:(D=new KL(n,M,_,r),u.push(D),c.set(M,D)),D}function S(_){if(--_.usedTimes===0){const M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:T}}function nN(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function iN(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function uS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cS(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,x,m,p){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=p),e++,v}function l(f,d,g,x,m,p,v){v.reversedDepth===!0&&(m=-m);const y=a(f,d,g,x,m,p);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function u(f,d,g,x,m,p){const v=a(f,d,g,x,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function c(f,d){t.length>1&&t.sort(f||iN),i.length>1&&i.sort(d||uS),r.length>1&&r.sort(d||uS)}function h(){for(let f=e,d=n.length;f<d;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function rN(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new cS,n.set(i,[o])):r>=s.length?(o=new cS,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function sN(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new mt};break;case"SpotLight":t={position:new j,direction:new j,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function oN(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let aN=0;function lN(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function uN(n){const e=new sN,t=oN(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new j);const r=new j,s=new Jt,o=new Jt;function a(u){let c=0,h=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,S=0,E=0,T=0,_=0,M=0,D=0,R=0;u.sort(lN);for(let U=0,W=u.length;U<W;U++){const L=u[U],H=L.color,$=L.intensity,F=L.distance;let B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===na?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=H.r*$,h+=H.g*$,f+=H.b*$;else if(L.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(L.sh.coefficients[k],$);R++}else if(L.isSunLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const C=L.shadow,Z=t.get(L);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=B;const ce=C.getViewportCount();for(let De=0;De<ce;De++)i.sunShadowMatrix[x+De]=C.getMatrix(De),i.sunShadowCascade[x+De]=C._cascadeData[De];x+=ce,g++}i.sun[d]=k,d++}else if(L.isDirectionalLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const C=L.shadow,Z=t.get(L);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize=C.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=L.shadow.matrix,E++}i.directional[m]=k,m++}else if(L.isSpotLight){const k=e.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(H).multiplyScalar($),k.distance=F,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,i.spot[v]=k;const C=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,C.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[v]=C.matrix,L.castShadow){const Z=t.get(L);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize=C.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=B,_++}v++}else if(L.isRectAreaLight){const k=e.get(L);k.color.copy(H).multiplyScalar($),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=k,y++}else if(L.isPointLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const C=L.shadow,Z=t.get(L);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize=C.mapSize,Z.shadowCameraNear=C.camera.near,Z.shadowCameraFar=C.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=L.shadow.matrix,T++}i.point[p]=k,p++}else if(L.isHemisphereLight){const k=e.get(L);k.skyColor.copy(L.color).multiplyScalar($),k.groundColor.copy(L.groundColor).multiplyScalar($),i.hemi[S]=k,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const I=i.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==y||I.hemiLength!==S||I.numSunShadows!==g||I.numDirectionalShadows!==E||I.numPointShadows!==T||I.numSpotShadows!==_||I.numSpotMaps!==M||I.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=y,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=R,I.sunLength=d,I.directionalLength=m,I.pointLength=p,I.spotLength=v,I.rectAreaLength=y,I.hemiLength=S,I.numSunShadows=g,I.numDirectionalShadows=E,I.numPointShadows=T,I.numSpotShadows=_,I.numSpotMaps=M,I.numLightProbes=R,i.version=aN++)}function l(u,c){let h=0,f=0,d=0,g=0,x=0,m=0;const p=c.matrixWorldInverse;for(let v=0,y=u.length;v<y;v++){const S=u[v];if(S.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),h++}else if(S.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(S.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(S.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){const E=i.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function fS(n){const e=new uN(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function cN(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new fS(n),e.set(r,[a])):s>=o.length?(a=new fS(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const fN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dN=`uniform sampler2D shadow_pass;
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
}`,hN=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],pN=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],dS=new Jt,jl=new j,Pp=new j;function mN(n,e,t){let i=new Wd;const r=new xt,s=new xt,o=new Zt,a=new Pb,l=new Db,u={},c=t.maxTextureSize,h={[ta]:Ti,[Ti]:ta,[os]:os},f=new ra({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:fN,fragmentShader:dN}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new wr;g.setAttribute("position",new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ms(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yf;let p=this.type;this.render=function(T,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===gC&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yf);const D=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ol),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const W=p!==this.type;W&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=T.length;L<H;L++){const $=T[L],F=$.shadow;if(F===void 0){Ve("WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const B=F.getFrameExtents();r.multiply(B),s.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/B.x),r.x=s.x*B.x,F.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/B.y),r.y=s.y*B.y,F.mapSize.y=s.y));const k=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||W===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===au){if($.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Vr(r.x,r.y,{format:na,type:Yr,minFilter:gi,magFilter:gi,generateMipmaps:!1}),F.map.texture.name=$.name+".shadowMap",F.map.depthTexture=new El(r.x,r.y,kr),F.map.depthTexture.name=$.name+".shadowMapDepth",F.map.depthTexture.format=mo,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ln,F.map.depthTexture.magFilter=Ln}else $.isPointLight?(F.map=new _0(r.x),F.map.depthTexture=new bT(r.x,Xr)):(F.map=new Vr(r.x,r.y),F.map.depthTexture=new El(r.x,r.y,Xr)),F.map.depthTexture.name=$.name+".shadowMap",F.map.depthTexture.format=mo,this.type===Yf?(F.map.depthTexture.compareFunction=k?vT:_T,F.map.depthTexture.minFilter=gi,F.map.depthTexture.magFilter=gi):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ln,F.map.depthTexture.magFilter=Ln);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);const C=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();$.isPointLight!==!0&&F.updateMatrices($,M);const Z=F.camera.layers.mask&4294967294?F.camera.layers:M.layers;for(let ce=0;ce<C;ce++){const De=F.getCamera(ce);if($.isPointLight){const q=F.camera,ue=F.matrix,oe=$.distance||q.far;oe!==q.far&&(q.far=oe,q.updateProjectionMatrix()),jl.setFromMatrixPosition($.matrixWorld),q.position.copy(jl),Pp.copy(q.position),Pp.add(hN[ce]),q.up.copy(pN[ce]),q.lookAt(Pp),q.updateMatrixWorld(),ue.makeTranslation(-jl.x,-jl.y,-jl.z),dS.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(dS,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(F.map),n.clear());const q=F.getViewport(ce);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),U.viewport(o)}i=F.getFrustum(ce),S(_,M,De,$,Z,this.type)}F.isPointLightShadow!==!0&&this.type===au&&v(F,M),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(D,R,I)};function v(T,_){const M=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Vr(r.x,r.y,{format:na,type:Yr}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,M,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,M,d,x,null)}function y(T,_,M,D){let R=null;const I=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=R.uuid,W=_.uuid;let L=u[U];L===void 0&&(L={},u[U]=L);let H=L[W];H===void 0&&(H=R.clone(),L[W]=H,_.addEventListener("dispose",E)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,D===au?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=n.properties.get(R);U.light=M}return R}function S(T,_,M,D,R,I){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===au)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const L=e.update(T),H=T.material;if(Array.isArray(H)){const $=L.groups;for(let F=0,B=$.length;F<B;F++){const k=$[F],C=H[k.materialIndex];if(C&&C.visible){const Z=y(T,C,D,I);T.onBeforeShadow(n,T,_,M,L,Z,k),n.renderBufferDirect(M,null,L,Z,T,k),T.onAfterShadow(n,T,_,M,L,Z,k)}}}else if(H.visible){const $=y(T,H,D,I);T.onBeforeShadow(n,T,_,M,L,$,null),n.renderBufferDirect(M,null,L,$,T,null),T.onAfterShadow(n,T,_,M,L,$,null)}}const W=T.children;for(let L=0,H=W.length;L<H;L++)S(W[L],_,M,D,R,I)}function E(T){T.target.removeEventListener("dispose",E);for(const M in u){const D=u[M],R=T.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function gN(n,e){function t(){let N=!1;const ee=new Zt;let J=null;const ve=new Zt(0,0,0,0);return{setMask:function(de){J!==de&&!N&&(n.colorMask(de,de,de,de),J=de)},setLocked:function(de){N=de},setClear:function(de,xe,le,Se,se){se===!0&&(de*=Se,xe*=Se,le*=Se),ee.set(de,xe,le,Se),ve.equals(ee)===!1&&(n.clearColor(de,xe,le,Se),ve.copy(ee))},reset:function(){N=!1,J=null,ve.set(-1,0,0,0)}}}function i(){let N=!1,ee=!1,J=null,ve=null,de=null;return{setReversed:function(xe){if(ee!==xe){const le=e.get("EXT_clip_control");xe?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),ee=xe;const Se=de;de=null,this.setClear(Se)}},getReversed:function(){return ee},setTest:function(xe){xe?pe(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(xe){J!==xe&&!N&&(n.depthMask(xe),J=xe)},setFunc:function(xe){if(ee&&(xe=KC[xe]),ve!==xe){switch(xe){case $m:n.depthFunc(n.NEVER);break;case qm:n.depthFunc(n.ALWAYS);break;case jm:n.depthFunc(n.LESS);break;case oc:n.depthFunc(n.LEQUAL);break;case Km:n.depthFunc(n.EQUAL);break;case Zm:n.depthFunc(n.GEQUAL);break;case Qm:n.depthFunc(n.GREATER);break;case Jm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=xe}},setLocked:function(xe){N=xe},setClear:function(xe){de!==xe&&(de=xe,ee&&(xe=1-xe),n.clearDepth(xe))},reset:function(){N=!1,J=null,ve=null,de=null,ee=!1}}}function r(){let N=!1,ee=null,J=null,ve=null,de=null,xe=null,le=null,Se=null,se=null;return{setTest:function(ne){N||(ne?pe(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(ne){ee!==ne&&!N&&(n.stencilMask(ne),ee=ne)},setFunc:function(ne,Me,ie){(J!==ne||ve!==Me||de!==ie)&&(n.stencilFunc(ne,Me,ie),J=ne,ve=Me,de=ie)},setOp:function(ne,Me,ie){(xe!==ne||le!==Me||Se!==ie)&&(n.stencilOp(ne,Me,ie),xe=ne,le=Me,Se=ie)},setLocked:function(ne){N=ne},setClear:function(ne){se!==ne&&(n.clearStencil(ne),se=ne)},reset:function(){N=!1,ee=null,J=null,ve=null,de=null,xe=null,le=null,Se=null,se=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},d=new WeakMap,g=[],x=null,m=!1,p=null,v=null,y=null,S=null,E=null,T=null,_=null,M=new mt(0,0,0),D=0,R=!1,I=null,U=null,W=null,L=null,H=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,B=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=B>=2);let C=null,Z={};const ce=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),q=new Zt().fromArray(ce),ue=new Zt().fromArray(De);function oe(N,ee,J,ve){const de=new Uint8Array(4),xe=n.createTexture();n.bindTexture(N,xe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let le=0;le<J;le++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(ee+le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return xe}const fe={};fe[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(oc),Q(!1),et(_x),pe(n.CULL_FACE),ht(ol);function pe(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function Fe(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function Mt(N,ee){return f[N]!==ee?(n.bindFramebuffer(N,ee),f[N]=ee,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ee),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ce(N,ee){let J=g,ve=!1;if(N){J=d.get(ee),J===void 0&&(J=[],d.set(ee,J));const de=N.textures;if(J.length!==de.length||J[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,le=de.length;xe<le;xe++)J[xe]=n.COLOR_ATTACHMENT0+xe;J.length=de.length,ve=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ve=!0);ve&&n.drawBuffers(J)}function Xe(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const Ue={[Pa]:n.FUNC_ADD,[vC]:n.FUNC_SUBTRACT,[xC]:n.FUNC_REVERSE_SUBTRACT};Ue[SC]=n.MIN,Ue[yC]=n.MAX;const Be={[MC]:n.ZERO,[EC]:n.ONE,[TC]:n.SRC_COLOR,[JE]:n.SRC_ALPHA,[PC]:n.SRC_ALPHA_SATURATE,[CC]:n.DST_COLOR,[AC]:n.DST_ALPHA,[wC]:n.ONE_MINUS_SRC_COLOR,[eT]:n.ONE_MINUS_SRC_ALPHA,[bC]:n.ONE_MINUS_DST_COLOR,[RC]:n.ONE_MINUS_DST_ALPHA,[DC]:n.CONSTANT_COLOR,[LC]:n.ONE_MINUS_CONSTANT_COLOR,[NC]:n.CONSTANT_ALPHA,[IC]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(N,ee,J,ve,de,xe,le,Se,se,ne){if(N===ol){m===!0&&(Fe(n.BLEND),m=!1);return}if(m===!1&&(pe(n.BLEND),m=!0),N!==_C){if(N!==p||ne!==R){if((v!==Pa||E!==Pa)&&(n.blendEquation(n.FUNC_ADD),v=Pa,E=Pa),ne)switch(N){case bu:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vx:n.blendFunc(n.ONE,n.ONE);break;case xx:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sx:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:vt("WebGLState: Invalid blending: ",N);break}else switch(N){case bu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vx:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xx:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sx:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",N);break}y=null,S=null,T=null,_=null,M.set(0,0,0),D=0,p=N,R=ne}return}de=de||ee,xe=xe||J,le=le||ve,(ee!==v||de!==E)&&(n.blendEquationSeparate(Ue[ee],Ue[de]),v=ee,E=de),(J!==y||ve!==S||xe!==T||le!==_)&&(n.blendFuncSeparate(Be[J],Be[ve],Be[xe],Be[le]),y=J,S=ve,T=xe,_=le),(Se.equals(M)===!1||se!==D)&&(n.blendColor(Se.r,Se.g,Se.b,se),M.copy(Se),D=se),p=N,R=!1}function ut(N,ee){N.side===os?Fe(n.CULL_FACE):pe(n.CULL_FACE);let J=N.side===Ti;ee&&(J=!J),Q(J),N.blending===bu&&N.transparent===!1?ht(ol):ht(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const ve=N.stencilWrite;a.setTest(ve),ve&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){I!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),I=N)}function et(N){N!==pC?(pe(n.CULL_FACE),N!==U&&(N===_x?n.cullFace(n.BACK):N===mC?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),U=N}function sn(N){N!==W&&(F&&n.lineWidth(N),W=N)}function Rt(N,ee,J){N?(pe(n.POLYGON_OFFSET_FILL),(L!==ee||H!==J)&&(L=ee,H=J,o.getReversed()&&(ee=-ee,J=-J),n.polygonOffset(ee,J))):Fe(n.POLYGON_OFFSET_FILL)}function st(N){N?pe(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function $t(N){N===void 0&&(N=n.TEXTURE0+$-1),C!==N&&(n.activeTexture(N),C=N)}function en(N,ee,J){J===void 0&&(C===null?J=n.TEXTURE0+$-1:J=C);let ve=Z[J];ve===void 0&&(ve={type:void 0,texture:void 0},Z[J]=ve),(ve.type!==N||ve.texture!==ee)&&(C!==J&&(n.activeTexture(J),C=J),n.bindTexture(N,ee||fe[N]),ve.type=N,ve.texture=ee)}function z(){const N=Z[C];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function gt(){try{n.compressedTexImage2D(...arguments)}catch(N){vt("WebGLState:",N)}}function ct(){try{n.compressedTexImage3D(...arguments)}catch(N){vt("WebGLState:",N)}}function We(){try{n.texSubImage2D(...arguments)}catch(N){vt("WebGLState:",N)}}function _e(){try{n.texSubImage3D(...arguments)}catch(N){vt("WebGLState:",N)}}function pt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){vt("WebGLState:",N)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){vt("WebGLState:",N)}}function Ge(){try{n.texStorage2D(...arguments)}catch(N){vt("WebGLState:",N)}}function b(){try{n.texStorage3D(...arguments)}catch(N){vt("WebGLState:",N)}}function w(){try{n.texImage2D(...arguments)}catch(N){vt("WebGLState:",N)}}function V(){try{n.texImage3D(...arguments)}catch(N){vt("WebGLState:",N)}}function ae(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function re(N,ee){h[N]!==ee&&(n.pixelStorei(N,ee),h[N]=ee)}function me(N){q.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function ye(N){ue.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ue.copy(N))}function X(N,ee){let J=u.get(ee);J===void 0&&(J=new WeakMap,u.set(ee,J));let ve=J.get(N);ve===void 0&&(ve=n.getUniformBlockIndex(ee,N.name),n.uniformBlockBinding(ee,ve,ve),J.set(N,ve))}function te(N,ee,J){const de=u.get(ee).get(N);l[de]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,J),l[de]=J)}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},C=null,Z={},f={},l={},d=new WeakMap,g=[],x=null,m=!1,p=null,v=null,y=null,S=null,E=null,T=null,_=null,M=new mt(0,0,0),D=0,R=!1,I=null,U=null,W=null,L=null,H=null,q.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:Fe,bindFramebuffer:Mt,drawBuffers:Ce,useProgram:Xe,setBlending:ht,setMaterial:ut,setFlipSided:Q,setCullFace:et,setLineWidth:sn,setPolygonOffset:Rt,setScissorTest:st,activeTexture:$t,bindTexture:en,unbindTexture:z,compressedTexImage2D:gt,compressedTexImage3D:ct,texImage2D:w,texImage3D:V,pixelStorei:re,getParameter:ae,updateUBOMapping:X,uniformBlockBinding:te,texStorage2D:Ge,texStorage3D:b,texSubImage2D:We,texSubImage3D:_e,compressedTexSubImage2D:pt,compressedTexSubImage3D:Oe,scissor:me,viewport:ye,reset:he}}function _N(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new xt,c=new WeakMap,h=new Set;let f;const d=new WeakMap,g=new Set,x=new FinalizationRegistry(b=>g.delete(b));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,w){return m?new OffscreenCanvas(b,w):Vd("canvas")}function v(b,w,V){let ae=1;const re=Ge(b);if((re.width>V||re.height>V)&&(ae=V/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const me=Math.floor(ae*re.width),ye=Math.floor(ae*re.height);f===void 0&&(f=p(me,ye));const X=w?p(me,ye):f;return X.width=me,X.height=ye,X.getContext("2d").drawImage(b,0,0,me,ye),Ve("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+me+"x"+ye+")."),X}else return"data"in b&&Ve("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),b;return b}function y(b){return b.generateMipmaps}function S(b){n.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(b,w,V,ae,re,me=!1){if(b!==null){if(n[b]!==void 0)return n[b];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ye;ae&&(ye=e.get("EXT_texture_norm16"),ye||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=w;if(w===n.RED&&(V===n.FLOAT&&(X=n.R32F),V===n.HALF_FLOAT&&(X=n.R16F),V===n.UNSIGNED_BYTE&&(X=n.R8),V===n.UNSIGNED_SHORT&&ye&&(X=ye.R16_EXT),V===n.SHORT&&ye&&(X=ye.R16_SNORM_EXT)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.R8UI),V===n.UNSIGNED_SHORT&&(X=n.R16UI),V===n.UNSIGNED_INT&&(X=n.R32UI),V===n.BYTE&&(X=n.R8I),V===n.SHORT&&(X=n.R16I),V===n.INT&&(X=n.R32I)),w===n.RG&&(V===n.FLOAT&&(X=n.RG32F),V===n.HALF_FLOAT&&(X=n.RG16F),V===n.UNSIGNED_BYTE&&(X=n.RG8),V===n.UNSIGNED_SHORT&&ye&&(X=ye.RG16_EXT),V===n.SHORT&&ye&&(X=ye.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RG8UI),V===n.UNSIGNED_SHORT&&(X=n.RG16UI),V===n.UNSIGNED_INT&&(X=n.RG32UI),V===n.BYTE&&(X=n.RG8I),V===n.SHORT&&(X=n.RG16I),V===n.INT&&(X=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RGB8UI),V===n.UNSIGNED_SHORT&&(X=n.RGB16UI),V===n.UNSIGNED_INT&&(X=n.RGB32UI),V===n.BYTE&&(X=n.RGB8I),V===n.SHORT&&(X=n.RGB16I),V===n.INT&&(X=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),V===n.UNSIGNED_INT&&(X=n.RGBA32UI),V===n.BYTE&&(X=n.RGBA8I),V===n.SHORT&&(X=n.RGBA16I),V===n.INT&&(X=n.RGBA32I)),w===n.RGB&&(V===n.UNSIGNED_SHORT&&ye&&(X=ye.RGB16_EXT),V===n.SHORT&&ye&&(X=ye.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),w===n.RGBA){const te=me?Hd:ot.getTransfer(re);V===n.FLOAT&&(X=n.RGBA32F),V===n.HALF_FLOAT&&(X=n.RGBA16F),V===n.UNSIGNED_BYTE&&(X=te===Tt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ye&&(X=ye.RGBA16_EXT),V===n.SHORT&&ye&&(X=ye.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function _(b,w){let V;return b?w===null||w===Xr||w===Ml?V=n.DEPTH24_STENCIL8:w===kr?V=n.DEPTH32F_STENCIL8:w===lc&&(V=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xr||w===Ml?V=n.DEPTH_COMPONENT24:w===kr?V=n.DEPTH_COMPONENT32F:w===lc&&(V=n.DEPTH_COMPONENT16),V}function M(b,w){return y(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ln&&b.minFilter!==gi?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function D(b){const w=new WeakRef(b);i.get(b).__ref=w,g.add(w),x.register(b,w,w)}function R(b){const w=i.get(b).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function I(b){W(b.target)}function U(b){L(b.target)}function W(b){b.removeEventListener("dispose",I),R(b),$(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&h.delete(b)}function L(b){b.removeEventListener("dispose",U),R(b),B(b)}function H(){for(const b of g){const w=b.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):W(w))}g.clear(),h.clear()}function $(b){const w=i.get(b);if(w.__webglInit===void 0)return;const V=b.source,ae=d.get(V);if(ae){const re=ae[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&F(b),Object.keys(ae).length===0&&d.delete(V)}i.remove(b)}function F(b){const w=i.get(b);n.deleteTexture(w.__webglTexture);const V=b.source,ae=d.get(V);delete ae[w.__cacheKey],o.memory.textures--}function B(b){const w=i.get(b);w.__depthDisposeCallback&&w.__depthDisposeCallback();const V=b.depthTexture;if(V&&V.renderTarget===b&&W(V),b.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let me=0;me<w.__webglFramebuffer[re].length;me++)n.deleteFramebuffer(w.__webglFramebuffer[re][me]);else n.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)n.deleteFramebuffer(w.__webglFramebuffer[re]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ae=b.textures;for(let re=0,me=ae.length;re<me;re++){const ye=i.get(ae[re]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(ae[re])}i.remove(b)}let k=0;function C(){k=0}function Z(){return k}function ce(b){k=b}function De(){const b=k;return b>=r.maxTextures&&Ve("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,b}function q(b){const w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.mipmapsAutoUpdate),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function ue(b,w){const V=i.get(b);if(b.isVideoTexture&&pt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&V.__version!==b.version){const ae=b.image;if(ae===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(V,b,w);return}}else b.isExternalTexture&&(V.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function oe(b,w){const V=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){ut(V,b,w);return}else b.isExternalTexture&&(V.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function fe(b,w){const V=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){ut(V,b,w);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function pe(b,w){const V=i.get(b);if(b.version>0&&V.__version!==b.version){Q(V,b,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}const Fe={[eg]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[tg]:n.MIRRORED_REPEAT},Mt={[Ln]:n.NEAREST,[FC]:n.NEAREST_MIPMAP_NEAREST,[Jc]:n.NEAREST_MIPMAP_LINEAR,[gi]:n.LINEAR,[sp]:n.LINEAR_MIPMAP_NEAREST,[Ys]:n.LINEAR_MIPMAP_LINEAR},Ce={[HC]:n.NEVER,[xT]:n.ALWAYS,[GC]:n.LESS,[_T]:n.LEQUAL,[VC]:n.EQUAL,[vT]:n.GEQUAL,[WC]:n.GREATER,[XC]:n.NOTEQUAL};function Xe(b,w){if(w.type===kr&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===gi||w.magFilter===sp||w.magFilter===Jc||w.magFilter===Ys||w.minFilter===gi||w.minFilter===sp||w.minFilter===Jc||w.minFilter===Ys)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,Fe[w.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Fe[w.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Fe[w.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,Mt[w.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,Mt[w.minFilter]),w.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Ce[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ln||w.minFilter!==Jc&&w.minFilter!==Ys||w.type===kr&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ue(b,w){let V=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",I),D(w));const ae=w.source;let re=d.get(ae);re===void 0&&(re={},d.set(ae,re));const me=q(w);if(me!==b.__cacheKey){re[me]===void 0&&(re[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),re[me].usedTimes++;const ye=re[b.__cacheKey];ye!==void 0&&(re[b.__cacheKey].usedTimes--,ye.usedTimes===0&&F(w)),b.__cacheKey=me,b.__webglTexture=re[me].texture}return V}function Be(b,w,V){return Math.floor(Math.floor(b/V)/w)}function ht(b,w,V,ae){const me=b.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,V,ae,w.data);else{me.sort((N,ee)=>N.start-ee.start);let ye=0;for(let N=1;N<me.length;N++){const ee=me[ye],J=me[N],ve=ee.start+ee.count,de=Be(J.start,w.width,4),xe=Be(ee.start,w.width,4);J.start<=ve+1&&de===xe&&Be(J.start+J.count-1,w.width,4)===de?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++ye,me[ye]=J)}me.length=ye+1;const X=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let N=0,ee=me.length;N<ee;N++){const J=me[N],ve=Math.floor(J.start/4),de=Math.ceil(J.count/4),xe=ve%w.width,le=Math.floor(ve/w.width),Se=de,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,le),t.texSubImage2D(n.TEXTURE_2D,0,xe,le,Se,se,V,ae,w.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,X),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function ut(b,w,V){let ae=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=n.TEXTURE_3D);const re=Ue(b,w),me=w.source;t.bindTexture(ae,b.__webglTexture,n.TEXTURE0+V);const ye=i.get(me);if(me.version!==ye.__version||re===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const se=ot.getPrimaries(ot.workingColorSpace),ne=w.colorSpace===ks?null:ot.getPrimaries(w.colorSpace),Me=w.colorSpace===ks||se===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let te=v(w.image,!1,r.maxTextureSize);te=Oe(w,te);const he=s.convert(w.format,w.colorSpace),N=s.convert(w.type);let ee=T(w.internalFormat,he,N,w.normalized,w.colorSpace,w.isVideoTexture);Xe(ae,w);let J;const ve=w.mipmaps,de=w.isVideoTexture!==!0,xe=ye.__version===void 0||re===!0,le=me.dataReady,Se=M(w,te);if(w.isDepthTexture)ee=_(w.format===$s,w.type),xe&&(de?t.texStorage2D(n.TEXTURE_2D,1,ee,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ee,te.width,te.height,0,he,N,null));else if(w.isDataTexture)if(ve.length>0){de&&xe&&t.texStorage2D(n.TEXTURE_2D,Se,ee,ve[0].width,ve[0].height);for(let se=0,ne=ve.length;se<ne;se++)J=ve[se],de?le&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,he,N,J.data):t.texImage2D(n.TEXTURE_2D,se,ee,J.width,J.height,0,he,N,J.data);w.generateMipmaps=!1}else de?(xe&&t.texStorage2D(n.TEXTURE_2D,Se,ee,te.width,te.height),le&&ht(w,te,he,N)):t.texImage2D(n.TEXTURE_2D,0,ee,te.width,te.height,0,he,N,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){de&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ee,ve[0].width,ve[0].height,te.depth);for(let se=0,ne=ve.length;se<ne;se++)if(J=ve[se],w.format!==Br)if(he!==null)if(de){if(le)if(w.layerUpdates.size>0){const Me=Xx(J.width,J.height,w.format,w.type);for(const ie of w.layerUpdates){const Ae=J.data.subarray(ie*Me/J.data.BYTES_PER_ELEMENT,(ie+1)*Me/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ie,J.width,J.height,1,he,Ae)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,te.depth,he,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,ee,J.width,J.height,te.depth,0,J.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,te.depth,he,N,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,ee,J.width,J.height,te.depth,0,he,N,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{de&&xe&&t.texStorage2D(n.TEXTURE_2D,Se,ee,ve[0].width,ve[0].height);for(let se=0,ne=ve.length;se<ne;se++)J=ve[se],w.format!==Br?he!==null?de?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,he,J.data):t.compressedTexImage2D(n.TEXTURE_2D,se,ee,J.width,J.height,0,J.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?le&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,he,N,J.data):t.texImage2D(n.TEXTURE_2D,se,ee,J.width,J.height,0,he,N,J.data)}else if(w.isDataArrayTexture)if(de){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ee,te.width,te.height,te.depth),le)if(w.layerUpdates.size>0){const se=Xx(te.width,te.height,w.format,w.type);for(const ne of w.layerUpdates){const Me=te.data.subarray(ne*se/te.data.BYTES_PER_ELEMENT,(ne+1)*se/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,te.width,te.height,1,he,N,Me)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,he,N,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,te.width,te.height,te.depth,0,he,N,te.data);else if(w.isData3DTexture)de?(xe&&t.texStorage3D(n.TEXTURE_3D,Se,ee,te.width,te.height,te.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,he,N,te.data)):t.texImage3D(n.TEXTURE_3D,0,ee,te.width,te.height,te.depth,0,he,N,te.data);else if(w.isFramebufferTexture){if(xe)if(de)t.texStorage2D(n.TEXTURE_2D,Se,ee,te.width,te.height);else{let se=te.width,ne=te.height;for(let Me=0;Me<Se;Me++)t.texImage2D(n.TEXTURE_2D,Me,ee,se,ne,0,he,N,null),se>>=1,ne>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),te.parentNode!==se){se.appendChild(te),h.add(w),se.onpaint=ne=>{const Me=ne.changedElements;for(const ie of h)Me.includes(ie.image)&&(ie.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{const Me=n.RGBA,ie=n.RGBA,Ae=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Me,ie,Ae,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(de&&xe){const se=Ge(ve[0]);t.texStorage2D(n.TEXTURE_2D,Se,ee,se.width,se.height)}for(let se=0,ne=ve.length;se<ne;se++)J=ve[se],de?le&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,he,N,J):t.texImage2D(n.TEXTURE_2D,se,ee,he,N,J);w.generateMipmaps=!1}else if(de){if(xe){const se=Ge(te);t.texStorage2D(n.TEXTURE_2D,Se,ee,se.width,se.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,N,te)}else t.texImage2D(n.TEXTURE_2D,0,ee,he,N,te);y(w)&&w.mipmapsAutoUpdate===!0&&S(ae),ye.__version=me.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function Q(b,w,V){if(w.image.length!==6)return;const ae=Ue(b,w),re=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+V);const me=i.get(re);if(re.version!==me.__version||ae===!0){t.activeTexture(n.TEXTURE0+V);const ye=ot.getPrimaries(ot.workingColorSpace),X=w.colorSpace===ks?null:ot.getPrimaries(w.colorSpace),te=w.colorSpace===ks||ye===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const he=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,ee=[];for(let ie=0;ie<6;ie++)!he&&!N?ee[ie]=v(w.image[ie],!0,r.maxCubemapSize):ee[ie]=N?w.image[ie].image:w.image[ie],ee[ie]=Oe(w,ee[ie]);const J=ee[0],ve=s.convert(w.format,w.colorSpace),de=s.convert(w.type);let xe=T(w.internalFormat,ve,de,w.normalized,w.colorSpace);const le=w.isVideoTexture!==!0,Se=me.__version===void 0||ae===!0,se=re.dataReady;let ne=M(w,J);Xe(n.TEXTURE_CUBE_MAP,w);let Me;if(w.isDepthTexture){if(xe=_(w.format===$s,w.type),Se)if(le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,xe,J.width,J.height);else for(let ie=0;ie<6;ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,xe,J.width,J.height,0,ve,de,null)}else if(he){le&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ne,xe,J.width,J.height);for(let ie=0;ie<6;ie++){Me=ee[ie].mipmaps;for(let Ae=0;Ae<Me.length;Ae++){const tt=Me[Ae];w.format!==Br?ve!==null?le?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,0,0,tt.width,tt.height,ve,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,xe,tt.width,tt.height,0,tt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,0,0,tt.width,tt.height,ve,de,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,xe,tt.width,tt.height,0,ve,de,tt.data)}}}else{if(Me=w.mipmaps,le&&Se){Me.length>0&&ne++;const ie=Ge(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ne,xe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(N){le?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ee[ie].width,ee[ie].height,ve,de,ee[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,xe,ee[ie].width,ee[ie].height,0,ve,de,ee[ie].data);for(let Ae=0;Ae<Me.length;Ae++){const $e=Me[Ae].image[ie].image;le?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,0,0,$e.width,$e.height,ve,de,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,xe,$e.width,$e.height,0,ve,de,$e.data)}}else{le?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ve,de,ee[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,xe,ve,de,ee[ie]);for(let Ae=0;Ae<Me.length;Ae++){const tt=Me[Ae];le?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,0,0,ve,de,tt.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,xe,ve,de,tt.image[ie])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),me.__version=re.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function et(b,w,V,ae,re,me){const ye=s.convert(V.format,V.colorSpace),X=s.convert(V.type),te=T(V.internalFormat,ye,X,V.normalized,V.colorSpace),he=i.get(w),N=i.get(V);if(N.__renderTarget=w,!he.__hasExternalTextures){const ee=Math.max(1,w.width>>me),J=Math.max(1,w.height>>me);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,me,te,ee,J,w.depth,0,ye,X,null):t.texImage2D(re,me,te,ee,J,0,ye,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),_e(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,re,N.__webglTexture,0,We(w)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,re,N.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function sn(b,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,b),w.depthBuffer){const ae=w.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,me=_(w.stencilBuffer,re),ye=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We(w),me,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,We(w),me,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,me,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,b)}else{const ae=w.textures;for(let re=0;re<ae.length;re++){const me=ae[re],ye=s.convert(me.format,me.colorSpace),X=s.convert(me.type),te=T(me.internalFormat,ye,X,me.normalized,me.colorSpace);_e(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We(w),te,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,We(w),te,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,te,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(b,w,V){const ae=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=i.get(w.depthTexture);re.__renderTarget=w;const me=ae?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||me.width!==w.width||me.height!==w.height)&&(me.width=w.width,me.height=w.height,w.depthTexture.needsUpdate=!0),ae?pe(w.depthTexture,0):ue(w.depthTexture,0);const ye=re.__webglTexture,X=We(w),te=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,he=w.depthTexture.format===$s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===mo)_e(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,te,ye,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,he,te,ye,0);else if(w.depthTexture.format===$s)_e(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,te,ye,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,he,te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(b){const w=i.get(b),V=b.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==b.depthTexture){const ae=b.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=ae}if(b.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let ae=0;ae<6;ae++)Rt(w.__webglFramebuffer[ae],b,ae);else b.texture.mipmaps.length>0?Rt(w.__webglFramebuffer[0],b,0):Rt(w.__webglFramebuffer,b,0);else if(V){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=n.createRenderbuffer(),sn(w.__webglDepthbuffer[ae],b,!1);else{const re=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,me)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),sn(w.__webglDepthbuffer,b,!1);else{const re=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(b,w,V){const ae=i.get(b);w!==void 0&&et(ae.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&st(b)}function en(b){const w=b.texture,V=i.get(b),ae=i.get(w);b.addEventListener("dispose",U),D(b);const re=b.textures,me=b.isWebGLCubeRenderTarget===!0,ye=re.length>1;if(ye||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=w.version,o.memory.textures++),me){V.__webglFramebuffer=[];for(let X=0;X<6;X++)if(w.mipmaps.length>0){V.__webglFramebuffer[X]=[];for(let te=0;te<w.mipmaps.length;te++)V.__webglFramebuffer[X][te]=n.createFramebuffer()}else V.__webglFramebuffer[X]=n.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let X=0;X<w.mipmaps.length;X++)V.__webglFramebuffer[X]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ye)for(let X=0,te=re.length;X<te;X++){const he=i.get(re[X]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&_e(b)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let X=0;X<re.length;X++){const te=re[X];V.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[X]);const he=s.convert(te.format,te.colorSpace),N=s.convert(te.type),ee=T(te.internalFormat,he,N,te.normalized,te.colorSpace,b.isXRRenderTarget===!0),J=We(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,ee,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,V.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),sn(V.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,w);for(let X=0;X<6;X++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)et(V.__webglFramebuffer[X][te],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,te);else et(V.__webglFramebuffer[X],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);y(w)?S(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let X=0,te=re.length;X<te;X++){const he=re[X],N=i.get(he);let ee=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ee=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,N.__webglTexture),Xe(ee,he),et(V.__webglFramebuffer,b,he,n.COLOR_ATTACHMENT0+X,ee,0),y(he)&&S(ee)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(X=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,ae.__webglTexture),Xe(X,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)et(V.__webglFramebuffer[te],b,w,n.COLOR_ATTACHMENT0,X,te);else et(V.__webglFramebuffer,b,w,n.COLOR_ATTACHMENT0,X,0);y(w)?S(X):w.mipmaps.length>0&&n.texParameteri(X,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&st(b)}function z(b){const w=b.textures;for(let V=0,ae=w.length;V<ae;V++){const re=w[V];if(y(re)&&re.mipmapsAutoUpdate===!0){const me=E(b),ye=i.get(re).__webglTexture;t.bindTexture(me,ye),S(me),t.unbindTexture()}}}const gt=[];function ct(b){if(b.samples>0){if(_e(b)===!1){const w=b.textures,V=b.width,ae=b.height;let re=n.COLOR_BUFFER_BIT;const me=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(b),X=w.length>1;if(X)for(let he=0;he<w.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let he=0;he<w.length;he++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[he]);const N=i.get(w[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,V,ae,0,0,V,ae,re,n.NEAREST),l===!0&&(gt.length=0,gt.push(n.COLOR_ATTACHMENT0+he),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&gt.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let he=0;he<w.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,ye.__webglColorRenderbuffer[he]);const N=i.get(w[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const w=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function We(b){return Math.min(r.maxSamples,b.samples)}function _e(b){const w=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pt(b){const w=o.render.frame;c.get(b)!==w&&(c.set(b,w),b.update())}function Oe(b,w){const V=b.colorSpace,ae=b.format,re=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||V!==zd&&V!==ks&&(ot.getTransfer(V)===Tt?(ae!==Br||re!==tr)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",V)),w}function Ge(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=De,this.resetTextureUnits=C,this.getTextureUnits=Z,this.setTextureUnits=ce,this.setTexture2D=ue,this.setTexture2DArray=oe,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=$t,this.setupRenderTarget=en,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=et,this.useMultisampledRTT=_e,this.dispose=H}function vN(n,e){function t(i,r=ks){let s;const o=ot.getTransfer(r);if(i===tr)return n.UNSIGNED_BYTE;if(i===a0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===l0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dT)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hT)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cT)return n.BYTE;if(i===fT)return n.SHORT;if(i===lc)return n.UNSIGNED_SHORT;if(i===o0)return n.INT;if(i===Xr)return n.UNSIGNED_INT;if(i===kr)return n.FLOAT;if(i===Yr)return n.HALF_FLOAT;if(i===pT)return n.ALPHA;if(i===mT)return n.RGB;if(i===Br)return n.RGBA;if(i===mo)return n.DEPTH_COMPONENT;if(i===$s)return n.DEPTH_STENCIL;if(i===gT)return n.RED;if(i===u0)return n.RED_INTEGER;if(i===na)return n.RG;if(i===c0)return n.RG_INTEGER;if(i===f0)return n.RGBA_INTEGER;if(i===$f||i===qf||i===jf||i===Kf)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$f)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$f)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qf)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jf)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kf)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ng||i===ig||i===rg||i===sg)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ng)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ig)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rg)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sg)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===og||i===ag||i===lg||i===ug||i===cg||i===kd||i===fg)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===og||i===ag)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===lg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ug)return s.COMPRESSED_R11_EAC;if(i===cg)return s.COMPRESSED_SIGNED_R11_EAC;if(i===kd)return s.COMPRESSED_RG11_EAC;if(i===fg)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dg||i===hg||i===pg||i===mg||i===gg||i===_g||i===vg||i===xg||i===Sg||i===yg||i===Mg||i===Eg||i===Tg||i===wg)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===dg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_g)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wg)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ag||i===Rg||i===Cg)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ag)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rg)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cg)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bg||i===Pg||i===Bd||i===Dg)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===bg)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pg)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dg)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ml?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const xN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SN=`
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

}`;class yN{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new PT(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ra({vertexShader:xN,fragmentShader:SN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ms(new ph(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class MN extends la{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new yN,p={},v=t.getContextAttributes();let y=null,S=null;const E=[],T=[],_=new xt;let M=null,D=null;const R=new vr;R.viewport=new Zt;const I=new vr;I.viewport=new Zt;const U=[R,I],W=new Nb;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=E[q];return ue===void 0&&(ue=new pp,E[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=E[q];return ue===void 0&&(ue=new pp,E[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=E[q];return ue===void 0&&(ue=new pp,E[q]=ue),ue.getHandSpace()};function $(q){const ue=T.indexOf(q.inputSource);if(ue===-1)return;const oe=E[ue];oe!==void 0&&(oe.update(q.inputSource,q.frame,u||o),oe.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",B);for(let q=0;q<E.length;q++){const ue=T[q];ue!==null&&(T[q]=null,E[q].disconnect(ue))}L=null,H=null,m.reset();for(const q in p)delete p[q];if(e.setRenderTarget(y),d=null,f=null,h=null,r=null,S=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),D!==null){const q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",F),r.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,fe=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?$s:mo,fe=v.stencil?Ml:Xr);const Fe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Fe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Vr(f.textureWidth,f.textureHeight,{format:Br,type:tr,depthTexture:new El(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Vr(d.framebufferWidth,d.framebufferHeight,{format:Br,type:tr,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),De.setContext(r),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(q){for(let ue=0;ue<q.removed.length;ue++){const oe=q.removed[ue],fe=T.indexOf(oe);fe>=0&&(T[fe]=null,E[fe].disconnect(oe))}for(let ue=0;ue<q.added.length;ue++){const oe=q.added[ue];let fe=T.indexOf(oe);if(fe===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=T.length){T.push(oe),fe=Fe;break}else if(T[Fe]===null){T[Fe]=oe,fe=Fe;break}if(fe===-1)break}const pe=E[fe];pe&&pe.connect(oe)}}function k(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ue=q.near,oe=q.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),W.near=I.near=R.near=ue,W.far=I.far=R.far=oe,(L!==W.near||H!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,H=W.far),W.layers.mask=q.layers.mask|6,R.layers.mask=W.layers.mask&-5,I.layers.mask=W.layers.mask&-3;const fe=q.parent,pe=W.cameras;k(W,fe);for(let Fe=0;Fe<pe.length;Fe++)k(pe[Fe],fe);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),C(q,W,fe)};function C(q,ue,oe){oe===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(oe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Lg*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(q){return p[q]};let Z=null;function ce(q,ue){if(c=ue.getViewerPose(u||o),g=ue,c!==null){const oe=c.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let fe=!1;oe.length!==W.cameras.length&&(W.cameras.length=0,fe=!0);for(let Ce=0;Ce<oe.length;Ce++){const Xe=oe[Ce];let Ue=null;if(d!==null)Ue=d.getViewport(Xe);else{const ht=h.getViewSubImage(f,Xe);Ue=ht.viewport,Ce===0&&(e.setRenderTargetTextures(S,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(S))}let Be=U[Ce];Be===void 0&&(Be=new vr,Be.layers.enable(Ce),Be.viewport=new Zt,U[Ce]=Be),Be.matrix.fromArray(Xe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Xe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Ce===0&&(W.matrix.copy(Be.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),fe===!0&&W.cameras.push(Be)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Ce=h.getDepthInformation(oe[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,r.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Ce=0;Ce<oe.length;Ce++){const Xe=oe[Ce].camera;if(Xe){let Ue=p[Xe];Ue||(Ue=new PT,p[Xe]=Ue);const Be=h.getCameraImage(Xe);Ue.sourceTexture=Be}}}}for(let oe=0;oe<E.length;oe++){const fe=T[oe],pe=E[oe];fe!==null&&pe!==void 0&&pe.update(fe,ue,u||o)}Z&&Z(q,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),g=null}const De=new NT;De.setAnimationLoop(ce),this.setAnimationLoop=function(q){Z=q},this.dispose=function(){}}}const EN=new Jt,VT=new Ye;VT.set(-1,0,0,0,1,0,0,0,1);function TN(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,DT(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,y,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),c(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ti&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ti&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),y=v.envMap,S=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(EN.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(VT),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ti&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wN(n,e,t,i){let r={},s={};function o(v,y){const S=y.program;i.uniformBlockBinding(v,S,r[v.id])}function a(v,y){let S=r[v.id];S===void 0&&(g(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",m));const E=y.program;i.updateUBOMapping(v,E);const T=e.render.frame;s[v.id]!==T&&(u(v),s[v.id]=T)}function l(v){const y=n.createBuffer(),S=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(v){const y=r[v.id],S=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,_=S.length;T<_;T++){const M=S[T];if(Array.isArray(M))for(let D=0,R=M.length;D<R;D++)c(M[D],T,D,E);else c(M,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,y,S,E){if(f(v,y,S,E)===!0){const T=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let D=0;D<_.length;D++){const R=_[D],I=x(R,!0);h(R,v.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function h(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function f(v,y,S,E){const T=v.value,_=y+"_"+S;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);const M=E[_];let D=!1;for(let R=0;R<T.length;R++)d(T[R],M,R)===!0&&(D=!0);return D}return d(T,E,_)}function d(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{const E=y[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){const y=v.uniforms;let S=0;const E=16;for(let _=0,M=y.length;_<M;_++){const D=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,I=D.length;R<I;R++){const U=D[R],W=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(y[_])||Array.isArray(U.value);let H=S;for(let F=0,B=W.length;F<B;F++){const k=W[F],C=x(k,L),Z=S%E,ce=Z%C.boundary,De=Z+ce;S+=ce,De!==0&&E-De<C.storage&&(S+=E-De),F===0&&(H=S),S+=C.storage}const $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((S-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}const T=S%E;return T>0&&(S+=E-T),v.__size=S,v.__cache={},this}function x(v,y){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){const y=v.target;y.removeEventListener("dispose",m),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:p}}const AN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Cr=null;function RN(){return Cr===null&&(Cr=new Mb(AN,16,16,na,Yr),Cr.name="DFG_LUT",Cr.minFilter=gi,Cr.magFilter=gi,Cr.wrapS=cs,Cr.wrapT=cs,Cr.generateMipmaps=!1,Cr.needsUpdate=!0),Cr}class CN{constructor(e={}){const{canvas:t=qC(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=tr}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const x=d,m=new Set([f0,c0,u0]),p=new Set([tr,Xr,lc,Ml,a0,l0]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const _=[],M=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,U=null,W=null,L=null,H=null;this._outputColorSpace=Ki;let $=0,F=0,B=null,k=-1,C=null;const Z=new Zt,ce=new Zt;let De=null;const q=new mt(0);let ue=0,oe=t.width,fe=t.height,pe=1,Fe=null,Mt=null;const Ce=new Zt(0,0,oe,fe),Xe=new Zt(0,0,oe,fe);let Ue=!1;const Be=new Wd,ht=new p0;let ut=!1,Q=!1;const et=new Jt,sn=new j,Rt=new Zt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function en(){return B===null?pe:1}let z=i;function gt(A,O){return t.getContext(A,O)}let ct,We,_e,pt,Oe,Ge,b,w,V,ae,re,me,ye,X,te,he,N,ee,J,ve,de,xe,le;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${s0}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ie,!1),z===null){const O="webgl2";if(z=gt(O,A),z===null)throw gt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(A){throw t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),vt("WebGLRenderer: "+A.message),A}function Se(){ct=new DD(z),ct.init(),de=new vN(z,ct),We=new SD(z,ct,e,de),_e=new gN(z,ct),We.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),W=z.createFramebuffer(),L=z.createFramebuffer(),H=z.createFramebuffer(),pt=new ID(z),Oe=new nN,Ge=new _N(z,ct,_e,Oe,We,de,pt),b=new PD(R),w=new Ob(z),xe=new vD(z,w),V=new LD(z,w,pt,xe),ae=new OD(z,V,w,xe,pt),ee=new UD(z,We,Ge),te=new yD(Oe),re=new tN(R,b,ct,We,xe,te),me=new TN(R,Oe),ye=new rN,X=new cN(ct),N=new _D(R,b,_e,ae,g,l),he=new mN(R,ae,We),le=new wN(z,pt,We,_e),J=new xD(z,ct,pt),ve=new ND(z,ct,pt),pt.programs=re.programs,R.capabilities=We,R.extensions=ct,R.properties=Oe,R.renderLists=ye,R.shadowMap=he,R.state=_e,R.info=pt}x!==tr&&(D=new kD(x,t.width,t.height,a,r,s));const se=new MN(R,z);this.xr=se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A!==void 0&&(pe=A,this.setSize(oe,fe,!1))},this.getSize=function(A){return A.set(oe,fe)},this.setSize=function(A,O,K=!0){if(se.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=A,fe=O,t.width=Math.floor(A*pe),t.height=Math.floor(O*pe),K===!0&&(t.style.width=A+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(oe*pe,fe*pe).floor()},this.setDrawingBufferSize=function(A,O,K){oe=A,fe=O,pe=K,t.width=Math.floor(A*K),t.height=Math.floor(O*K),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(x===tr){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(Ce)},this.setViewport=function(A,O,K,G){A.isVector4?Ce.set(A.x,A.y,A.z,A.w):Ce.set(A,O,K,G),_e.viewport(Z.copy(Ce).multiplyScalar(en()).round())},this.getScissor=function(A){return A.copy(Xe)},this.setScissor=function(A,O,K,G){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,O,K,G),_e.scissor(ce.copy(Xe).multiplyScalar(en()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(A){_e.setScissorTest(Ue=A)},this.setOpaqueSort=function(A){Fe=A},this.setTransparentSort=function(A){Mt=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,K=!0){let G=0;if(A){let Y=!1;if(B!==null){const Te=B.texture.format;Y=m.has(Te)}if(Y){const Te=B.texture.type,Le=p.has(Te),Ee=N.getClearColor(),Re=N.getClearAlpha(),ke=Ee.r,qe=Ee.g,it=Ee.b;Le?(v[0]=ke,v[1]=qe,v[2]=it,v[3]=Re,z.clearBufferuiv(z.COLOR,0,v)):(y[0]=ke,y[1]=qe,y[2]=it,y[3]=Re,z.clearBufferiv(z.COLOR,0,y))}else G|=z.COLOR_BUFFER_BIT}O&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),N.dispose(),ye.dispose(),X.dispose(),Ge.dispose(),Oe.dispose(),b.dispose(),ae.dispose(),V.dispose(),xe.dispose(),le.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",Ct),se.removeEventListener("sessionend",St),hn.stop()};function ne(A){A.preventDefault(),Tx("WebGLRenderer: Context Lost."),I=!0}function Me(){Tx("WebGLRenderer: Context Restored."),I=!1;const A=pt.autoReset,O=he.enabled,K=he.autoUpdate,G=he.needsUpdate,Y=he.type;Se(),pt.autoReset=A,he.enabled=O,he.autoUpdate=K,he.needsUpdate=G,he.type=Y}function ie(A){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ae(A){const O=A.target;O.removeEventListener("dispose",Ae),tt(O)}function tt(A){$e(A),Oe.remove(A)}function $e(A){const O=Oe.get(A).programs;O!==void 0&&(O.forEach(function(K){re.releaseProgram(K)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,K,G,Y,Te){O===null&&(O=st);const Le=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ee=$i(A,O,K,G,Y);_e.setMaterial(G,Le);let Re=K.index,ke=1;if(G.wireframe===!0){if(Re=V.getWireframeAttribute(K),Re===void 0)return;ke=2}const qe=K.drawRange,it=K.attributes.position;let Ne=qe.start*ke,rt=(qe.start+qe.count)*ke;Te!==null&&(Ne=Math.max(Ne,Te.start*ke),rt=Math.min(rt,(Te.start+Te.count)*ke)),Re!==null?(Ne=Math.max(Ne,0),rt=Math.min(rt,Re.count)):it!=null&&(Ne=Math.max(Ne,0),rt=Math.min(rt,it.count));const ln=rt-Ne;if(ln<0||ln===1/0)return;xe.setup(Y,G,Ee,K,Re);let Lt,Pt=J;if(Re!==null&&(Lt=w.get(Re),Pt=ve,Pt.setIndex(Lt)),Y.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*en()),Pt.setMode(z.LINES)):Pt.setMode(z.TRIANGLES);else if(Y.isLine){let Fn=G.linewidth;Fn===void 0&&(Fn=1),_e.setLineWidth(Fn*en()),Y.isLineSegments?Pt.setMode(z.LINES):Y.isLineLoop?Pt.setMode(z.LINE_LOOP):Pt.setMode(z.LINE_STRIP)}else Y.isPoints?Pt.setMode(z.POINTS):Y.isSprite&&Pt.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Fn=Y._multiDrawStarts,Ie=Y._multiDrawCounts,Zn=Y._multiDrawCount,_t=Re?w.get(Re).bytesPerElement:1,So=Oe.get(G).currentProgram.getUniforms();for(let kn=0;kn<Zn;kn++)So.setValue(z,"_gl_DrawID",kn),Pt.render(Fn[kn]/_t,Ie[kn])}else if(Y.isInstancedMesh)Pt.renderInstances(Ne,ln,Y.count);else if(K.isInstancedBufferGeometry){const Fn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ie=Math.min(K.instanceCount,Fn);Pt.renderInstances(Ne,ln,Ie)}else Pt.render(Ne,ln)};function Ot(A,O,K,G){U!==null&&A.isNodeMaterial&&U.setObject(G,A),ut===!0&&te.setState(A,K,!1),A.transparent===!0&&A.side===os&&A.forceSinglePass===!1?(A.side=Ti,A.needsUpdate=!0,Ci(A,O,G),A.side=ta,A.needsUpdate=!0,Ci(A,O,G),A.side=os):Ci(A,O,G)}this.compile=function(A,O,K=null){K===null&&(K=A),U!==null&&U.renderStart(A,O,K),T=X.get(K),T.init(O),M.push(T),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),A!==K&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Q=this.localClippingEnabled,ut=te.init(this.clippingPlanes,Q),ut===!0&&te.setGlobalState(this.clippingPlanes,O),U!==null&&he.render(T.state.shadowsArray,K,O);const G=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Te=Y.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){const Ee=Te[Le];Ot(Ee,K,O,Y),G.add(Ee)}else Ot(Te,K,O,Y),G.add(Te)}),T=M.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(A,O,K=null){const G=this.compile(A,O,K);return new Promise(Y=>{function Te(){if(G.forEach(function(Le){const Re=Oe.get(Le).currentProgram;(Re===void 0||Re.isReady())&&G.delete(Le)}),G.size===0){Y(A);return}setTimeout(Te,10)}ct.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let on=null;function Ft(A){on&&on(A)}function Ct(){hn.stop()}function St(){hn.start()}const hn=new NT;hn.setAnimationLoop(Ft),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(A){on=A,se.setAnimationLoop(A),A===null?hn.stop():hn.start()},se.addEventListener("sessionstart",Ct),se.addEventListener("sessionend",St),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(A,O);const K=se.enabled===!0&&se.isPresenting===!0,G=D!==null&&(B===null||K)&&D.begin(R,B);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,O,B),T=X.get(A,M.length),T.init(O),T.state.textureUnits=Ge.getTextureUnits(),M.push(T),et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ht.setFromArrayCamera(O):Be.setFromProjectionMatrix(et,Sr,O.reversedDepth),Q=this.localClippingEnabled,ut=te.init(this.clippingPlanes,Q),E=ye.get(A,_.length),E.init(),_.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Le=R.xr.getDepthSensingMesh();Le!==null&&bt(Le,O,-1/0,R.sortObjects)}bt(A,O,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Fe,Mt),$t=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,$t&&N.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ut===!0&&te.beginShadows();const Y=T.state.shadowsArray;if(he.render(Y,A,O),ut===!0&&te.endShadows(),(G&&D.hasRenderPass())===!1){const Le=E.opaque,Ee=E.transmissive;if(T.setupLights(),O.isArrayCamera){const Re=O.cameras;if(Ee.length>0)for(let ke=0,qe=Re.length;ke<qe;ke++){const it=Re[ke];Ri(Le,Ee,A,it)}$t&&N.render(A);for(let ke=0,qe=Re.length;ke<qe;ke++){const it=Re[ke];On(E,A,it,it.viewport)}}else Ee.length>0&&Ri(Le,Ee,A,O),$t&&N.render(A),On(E,A,O)}B!==null&&F===0&&(Ge.updateMultisampleRenderTarget(B),Ge.updateRenderTargetMipmap(B)),G&&D.end(R),A.isScene===!0&&A.onAfterRender(R,A,O),xe.resetDefaultState(),k=-1,C=null,M.pop(),M.length>0?(T=M[M.length-1],Ge.setTextureUnits(T.state.textureUnits),ut===!0&&te.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,U!==null&&U.renderEnd()};function bt(A,O,K,G){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const Le=O.isArrayCamera?ht:Be;if(!A.frustumCulled||A.intersectsFrustum(Le)){G&&Rt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(et);const Ee=ae.update(A),Re=A.material;Re.visible&&E.push(A,Ee,Re,K,Rt.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){const Le=O.isArrayCamera?ht:Be;if(!A.frustumCulled||A.intersectsFrustum(Le)){const Ee=ae.update(A),Re=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Rt.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Rt.copy(Ee.boundingSphere.center)),Rt.applyMatrix4(A.matrixWorld).applyMatrix4(et)),Array.isArray(Re)){const ke=Ee.groups;for(let qe=0,it=ke.length;qe<it;qe++){const Ne=ke[qe],rt=Re[Ne.materialIndex];rt&&rt.visible&&E.push(A,Ee,rt,K,Rt.z,Ne,O)}}else Re.visible&&E.push(A,Ee,Re,K,Rt.z,null,O)}}}const Te=A.children;for(let Le=0,Ee=Te.length;Le<Ee;Le++)bt(Te[Le],O,K,G)}function On(A,O,K,G){const{opaque:Y,transmissive:Te,transparent:Le}=A;T.setupLightsView(K),ut===!0&&te.setGlobalState(R.clippingPlanes,K),G&&_e.viewport(Z.copy(G)),Y.length>0&&qt(Y,O,K),Te.length>0&&qt(Te,O,K),Le.length>0&&qt(Le,O,K),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Ri(A,O,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){const Ne=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Vr(1,1,{generateMipmaps:!0,type:Ne?Yr:tr,minFilter:Ys,samples:Math.max(4,We.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const Te=T.state.transmissionRenderTarget[G.id],Le=G.viewport||Z;Te.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);const Ee=R.getRenderTarget(),Re=R.getActiveCubeFace(),ke=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(q),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),$t&&N.render(K);const qe=R.toneMapping;R.toneMapping=ps;const it=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),ut===!0&&te.setGlobalState(R.clippingPlanes,G),qt(A,K,G),Ge.updateMultisampleRenderTarget(Te),Ge.updateRenderTargetMipmap(Te),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let rt=0,ln=O.length;rt<ln;rt++){const Lt=O[rt],{object:Pt,geometry:Fn,material:Ie,group:Zn}=Lt;if(Ie.side===os&&Pt.layers.test(G.layers)){const _t=Ie.side;Ie.side=Ti,Ie.needsUpdate=!0,an(Pt,K,G,Fn,Ie,Zn),Ie.side=_t,Ie.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ge.updateMultisampleRenderTarget(Te),Ge.updateRenderTargetMipmap(Te))}R.setRenderTarget(Ee,Re,ke),R.setClearColor(q,ue),it!==void 0&&(G.viewport=it),R.toneMapping=qe}function qt(A,O,K){const G=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Te=A.length;Y<Te;Y++){const Le=A[Y],{object:Ee,geometry:Re,group:ke}=Le;let qe=Le.material;qe.allowOverride===!0&&G!==null&&(qe=G),Ee.layers.test(K.layers)&&an(Ee,O,K,Re,qe,ke)}}function an(A,O,K,G,Y,Te){U!==null&&Y.isNodeMaterial&&U.setObject(A,Y),A.onBeforeRender(R,O,K,G,Y,Te),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(R,O,K,G,A,Te),Y.transparent===!0&&Y.side===os&&Y.forceSinglePass===!1?(Y.side=Ti,Y.needsUpdate=!0,R.renderBufferDirect(K,O,G,Y,A,Te),Y.side=ta,Y.needsUpdate=!0,R.renderBufferDirect(K,O,G,Y,A,Te),Y.side=os):R.renderBufferDirect(K,O,G,Y,A,Te),A.onAfterRender(R,O,K,G,Y,Te)}function pn(A){let O=0;for(const K of A)K.texture!==null&&O++;return O}function Ci(A,O,K){O.isScene!==!0&&(O=st);const G=Oe.get(A),Y=T.state.lights,Te=T.state.shadowsArray,Le=Y.state.version,Ee=re.getParameters(A,Y.state,Te,O,K,T.state.lightProbeGridArray),Re=re.getProgramCacheKey(Ee);let ke=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;const qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=b.get(A.envMap||G.environment,qe),G.envMapRotation=G.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",Ae),ke=new Map,G.programs=ke,G.programVariants=new Map);let it=ke.get(Re);if(it!==void 0){if(G.currentProgram===it&&G.lightsStateVersion===Le)return jt(A,Ee),it}else Ee.uniforms=re.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,K,Ee),A.onBeforeCompile(Ee,R),it=re.acquireProgram(Ee,Re),ke.set(Re,it),G.uniforms=Ee.uniforms;const Ne=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=te.uniform),jt(A,Ee),G.needsLights=Sc(A),G.lightsStateVersion=Le,G.needsLights&&(Ne.ambientLightColor.value=Y.state.ambient,Ne.lightProbe.value=Y.state.probe,Ne.sunLights.value=Y.state.sun,Ne.sunLightShadows.value=Y.state.sunShadow,Ne.directionalLights.value=Y.state.directional,Ne.directionalLightShadows.value=Y.state.directionalShadow,Ne.spotLights.value=Y.state.spot,Ne.spotLightShadows.value=Y.state.spotShadow,Ne.rectAreaLights.value=Y.state.rectArea,Ne.ltc_1.value=Y.state.rectAreaLTC1,Ne.ltc_2.value=Y.state.rectAreaLTC2,Ne.pointLights.value=Y.state.point,Ne.pointLightShadows.value=Y.state.pointShadow,Ne.hemisphereLights.value=Y.state.hemi,Ne.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ne.sunShadowCascade.value=Y.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Y.state.spotLightMatrix,Ne.spotLightMap.value=Y.state.spotLightMap,Ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),G.numLightProbeGrids=pn(T.state.lightProbeGridArray),G.currentProgram=it,G.uniformsList=null,it}function ua(A,O,K,G,Y){const Te=Oe.get(A),Le=Te.currentProgram.id+","+G+","+Y;let Ee=Te.programVariants.get(Le);return Ee===void 0?(Ee=Ci(A,O,K),Te.programVariants.set(Le,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=G,Te.toneMapping=Y),Ee}function mn(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Qf.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function jt(A,O){const K=Oe.get(A);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function $i(A,O,K,G,Y){O.isScene!==!0&&(O=st),Ge.resetTextureUnits();const Te=O.fog,Le=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,Ee=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ot.workingColorSpace,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,ke=b.get(G.envMap||Le,Re),qe=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,it=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ne=!!K.morphAttributes.position,rt=!!K.morphAttributes.normal,ln=!!K.morphAttributes.color;let Lt=ps;G.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Lt=R.toneMapping);const Pt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Fn=Pt!==void 0?Pt.length:0,Ie=Oe.get(G),Zn=T.state.lights;if(ut===!0&&(Q===!0||A!==C)){const zt=A===C&&G.id===k;te.setState(G,A,zt)}let _t=!1,So=!1;G.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Zn.state.version||Y.isBatchedMesh&&Ie.batching===!1||!Y.isBatchedMesh&&Ie.batching===!0||Y.isBatchedMesh&&Ie.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ie.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ie.instancing===!1||!Y.isInstancedMesh&&Ie.instancing===!0||Y.isSkinnedMesh&&Ie.skinning===!1||!Y.isSkinnedMesh&&Ie.skinning===!0||Y.isInstancedMesh&&Ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ie.instancingMorph===!1&&Y.morphTexture!==null||Ie.envMap!==ke||G.fog===!0&&Ie.fog!==Te||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==te.numPlanes||Ie.numIntersection!==te.numIntersection)||Ie.vertexAlphas!==qe||Ie.vertexTangents!==it||Ie.morphTargets!==Ne||Ie.morphNormals!==rt||Ie.morphColors!==ln||Ie.morphTargetsCount!==Fn||Ie.numLightProbeGrids!==pn(T.state.lightProbeGridArray)?_t=!0:(Ie.outputColorSpace!==Ee||Ie.toneMapping!==Lt)&&(So=!0):(_t=!0,Ie.__version=G.version);let kn=Ie.currentProgram;(_t===!0||So===!0)&&(kn=So===!0?ua(G,O,Y,Ee,Lt):Ci(G,O,Y),U&&G.isNodeMaterial&&U.onUpdateProgram(G,kn,Ie));let yc=!1,ws=!1,yo=!1;const ft=kn.getUniforms(),bn=Ie.uniforms;if(_e.useProgram(kn.program)&&(yc=!0,ws=!0,yo=!0),G.id!==k&&(k=G.id,ws=!0),yc||C!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ft.setValue(z,"projectionMatrix",A.projectionMatrix),ft.setValue(z,"viewMatrix",A.matrixWorldInverse);const Mn=ft.map.cameraPosition;Mn!==void 0&&Mn.setValue(z,sn.setFromMatrixPosition(A.matrixWorld)),We.logarithmicDepthBuffer&&ft.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ft.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,ws=!0,yo=!0)}if(Ie.needsLights&&(Zn.state.sunShadowMap.length>0&&ft.setValue(z,"sunShadowMap",Zn.state.sunShadowMap,Ge),Zn.state.directionalShadowMap.length>0&&ft.setValue(z,"directionalShadowMap",Zn.state.directionalShadowMap,Ge),Zn.state.spotShadowMap.length>0&&ft.setValue(z,"spotShadowMap",Zn.state.spotShadowMap,Ge),Zn.state.pointShadowMap.length>0&&ft.setValue(z,"pointShadowMap",Zn.state.pointShadowMap,Ge)),Y.isSkinnedMesh){ft.setOptional(z,Y,"bindMatrix"),ft.setOptional(z,Y,"bindMatrixInverse");const zt=Y.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),ft.setValue(z,"boneTexture",zt.boneTexture,Ge))}Y.isBatchedMesh&&(ft.setOptional(z,Y,"batchingTexture"),ft.setValue(z,"batchingTexture",Y._matricesTexture,Ge),ft.setOptional(z,Y,"batchingIdTexture"),ft.setValue(z,"batchingIdTexture",Y._indirectTexture,Ge),ft.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ft.setValue(z,"batchingColorTexture",Y._colorsTexture,Ge));const ur=K.morphAttributes;if((ur.position!==void 0||ur.normal!==void 0||ur.color!==void 0)&&ee.update(Y,K,kn),(ws||Ie.receiveShadow!==Y.receiveShadow)&&(Ie.receiveShadow=Y.receiveShadow,ft.setValue(z,"receiveShadow",Y.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(bn.envMapIntensity.value=O.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=RN()),ws){if(ft.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&Nl(bn,yo),Te&&G.fog===!0&&me.refreshFogUniforms(bn,Te),me.refreshMaterialUniforms(bn,G,pe,fe,T.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const zt=S;let Mn=0;for(const $r of T.state.lightProbeGridArray)$r.texture!==null&&(zt.textures[Mn]=$r.texture,zt.min[Mn]=$r.boundingBox.min,zt.max[Mn]=$r.boundingBox.max,zt.resolution[Mn]=$r.resolution,Mn++);for(const $r in zt)zt[$r].length=Mn;bn.probesSH.value=zt.textures,bn.probesMin.value=zt.min,bn.probesMax.value=zt.max,bn.probesResolution.value=zt.resolution}Qf.upload(z,mn(Ie),bn,Ge)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Qf.upload(z,mn(Ie),bn,Ge),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ft.setValue(z,"center",Y.center),ft.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ft.setValue(z,"normalMatrix",Y.normalMatrix),ft.setValue(z,"modelMatrix",Y.matrixWorld),G.uniformsGroups!==void 0){const zt=G.uniformsGroups;for(let Mn=0,$r=zt.length;Mn<$r;Mn++){const M0=zt[Mn];le.update(M0,kn),le.bind(M0,kn)}}return kn}function Nl(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Sc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,O,K){const G=Oe.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=O,Oe.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const K=Oe.get(A);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,K=0){B=A,$=O,F=K;let G=null,Y=!1,Te=!1;if(A){const Ee=Oe.get(A);if(Ee.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(z.FRAMEBUFFER,Ee.__webglFramebuffer),Z.copy(A.viewport),ce.copy(A.scissor),De=A.scissorTest,_e.viewport(Z),_e.scissor(ce),_e.setScissorTest(De),k=-1;return}else if(Ee.__webglFramebuffer===void 0)Ge.setupRenderTarget(A);else if(Ee.__hasExternalTextures)Ge.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const qe=A.depthTexture;if(Ee.__boundDepthTexture!==qe){if(qe!==null&&Oe.has(qe)&&(A.width!==qe.image.width||A.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(A)}}const Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Te=!0);const ke=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?G=ke[O][K]:G=ke[O],Y=!0):A.samples>0&&Ge.useMultisampledRTT(A)===!1?G=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?G=ke[K]:G=ke,Z.copy(A.viewport),ce.copy(A.scissor),De=A.scissorTest}else Z.copy(Ce).multiplyScalar(pe).floor(),ce.copy(Xe).multiplyScalar(pe).floor(),De=Ue;if(K!==0&&(G=W),_e.bindFramebuffer(z.FRAMEBUFFER,G)&&_e.drawBuffers(A,G),_e.viewport(Z),_e.scissor(ce),_e.setScissorTest(De),Y){const Ee=Oe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ee.__webglTexture,K)}else if(Te){const Ee=O;for(let Re=0;Re<A.textures.length;Re++){const ke=Oe.get(A.textures[Re]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Re,ke.__webglTexture,K,Ee)}}else if(A!==null&&K!==0){const Ee=Oe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ee.__webglTexture,K)}k=-1};function Ts(A){const O=Oe.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=We.textureFormatReadable(A.format),O.__typeReadable=We.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,K,G,Y,Te,Le,Ee=0){if(!(A&&A.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re){_e.bindFramebuffer(z.FRAMEBUFFER,Re);try{const ke=A.textures[Ee],qe=ke.format,it=ke.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ee);const Ne=Ts(ke);if(Ne.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-G&&K>=0&&K<=A.height-Y&&z.readPixels(O,K,G,Y,de.convert(qe),de.convert(it),Te)}finally{const ke=B!==null?Oe.get(B).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,O,K,G,Y,Te,Le,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re)if(O>=0&&O<=A.width-G&&K>=0&&K<=A.height-Y){_e.bindFramebuffer(z.FRAMEBUFFER,Re);const ke=A.textures[Ee],qe=ke.format,it=ke.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ee);const Ne=Ts(ke);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.bufferData(z.PIXEL_PACK_BUFFER,Te.byteLength,z.STREAM_READ),z.readPixels(O,K,G,Y,de.convert(qe),de.convert(it),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const ln=B!==null?Oe.get(B).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,ln);const Lt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await jC(z,Lt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Te),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(rt),z.deleteSync(Lt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,K=0){const G=Math.pow(2,-K),Y=Math.floor(A.image.width*G),Te=Math.floor(A.image.height*G),Le=O!==null?O.x:0,Ee=O!==null?O.y:0;Ge.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,Le,Ee,Y,Te),_e.unbindTexture()},this.copyTextureToTexture=function(A,O,K=null,G=null,Y=0,Te=0){let Le,Ee,Re,ke,qe,it,Ne,rt,ln;const Lt=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(K!==null)Le=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,ke=K.min.x,qe=K.min.y,it=K.isBox3?K.min.z:0;else{const ft=Math.pow(2,-Y);Le=Math.floor(Lt.width*ft),Ee=Math.floor(Lt.height*ft),A.isDataArrayTexture?Re=Lt.depth:A.isData3DTexture?Re=Math.floor(Lt.depth*ft):Re=1,ke=0,qe=0,it=0}G!==null?(Ne=G.x,rt=G.y,ln=G.z):(Ne=0,rt=0,ln=0);const Pt=de.convert(O.format),Fn=de.convert(O.type);let Ie;O.isData3DTexture?(Ge.setTexture3D(O,0),Ie=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ge.setTexture2DArray(O,0),Ie=z.TEXTURE_2D_ARRAY):(Ge.setTexture2D(O,0),Ie=z.TEXTURE_2D),_e.activeTexture(z.TEXTURE0),_e.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),_e.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),_e.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);const Zn=_e.getParameter(z.UNPACK_ROW_LENGTH),_t=_e.getParameter(z.UNPACK_IMAGE_HEIGHT),So=_e.getParameter(z.UNPACK_SKIP_PIXELS),kn=_e.getParameter(z.UNPACK_SKIP_ROWS),yc=_e.getParameter(z.UNPACK_SKIP_IMAGES);_e.pixelStorei(z.UNPACK_ROW_LENGTH,Lt.width),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Lt.height),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,ke),_e.pixelStorei(z.UNPACK_SKIP_ROWS,qe),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,it);const ws=A.isDataArrayTexture||A.isData3DTexture,yo=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const ft=Oe.get(A),bn=Oe.get(O),ur=Oe.get(ft.__renderTarget),zt=Oe.get(bn.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,ur.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Mn=0;Mn<Re;Mn++)ws&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,Y,it+Mn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.get(O).__webglTexture,Te,ln+Mn)),z.blitFramebuffer(ke,qe,ke+Le,qe+Ee,Ne,rt,Ne+Le,rt+Ee,z.DEPTH_BUFFER_BIT,z.NEAREST);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Oe.has(A)){const ft=Oe.get(A),bn=Oe.get(O);_e.bindFramebuffer(z.READ_FRAMEBUFFER,L),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let ur=0;ur<Re;ur++)ws?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ft.__webglTexture,Y,it+ur):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ft.__webglTexture,Y),yo?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bn.__webglTexture,Te,ln+ur):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bn.__webglTexture,Te),Y!==0?z.blitFramebuffer(ke,qe,ke+Le,qe+Ee,Ne,rt,Ne+Le,rt+Ee,z.COLOR_BUFFER_BIT,z.NEAREST):yo?z.copyTexSubImage3D(Ie,Te,Ne,rt,ln+ur,ke,qe,Le,Ee):z.copyTexSubImage2D(Ie,Te,Ne,rt,ke,qe,Le,Ee);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else yo?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ie,Te,Ne,rt,ln,Le,Ee,Re,Pt,Fn,Lt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ie,Te,Ne,rt,ln,Le,Ee,Re,Pt,Lt.data):z.texSubImage3D(Ie,Te,Ne,rt,ln,Le,Ee,Re,Pt,Fn,Lt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Te,Ne,rt,Le,Ee,Pt,Fn,Lt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Te,Ne,rt,Lt.width,Lt.height,Pt,Lt.data):z.texSubImage2D(z.TEXTURE_2D,Te,Ne,rt,Le,Ee,Pt,Fn,Lt);_e.pixelStorei(z.UNPACK_ROW_LENGTH,Zn),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_t),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,So),_e.pixelStorei(z.UNPACK_SKIP_ROWS,kn),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,yc),Te===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ie),_e.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&Ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ge.setTextureCube(A,0):A.isData3DTexture?Ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ge.setTexture2DArray(A,0):Ge.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){$=0,F=0,B=null,_e.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const bN=r0.filter(n=>["01","02","03","04","05"].includes(n.num)),Jf=[{title:"ARJUN ADURKAR.",subtitle:"FRONTEND DEVELOPER",label:"PORTFOLIO / 2026",color:"#ff5428",duration:4},{title:"I BUILD EXPERIENCES.",subtitle:"DESIGN. DEVELOPMENT. INNOVATION.",label:"INTRODUCTION",color:"#9255ff",duration:4},...bN.map((n,e)=>({title:n.short,subtitle:n.category,label:`PROJECT / ${n.num}`,image:n.image,stack:n.stack,color:["#ff5428","#9255ff","#ff245d","#568dff"][e%4],duration:8})),{title:"CODE × CREATIVITY.",subtitle:"TURNING IDEAS INTO DIGITAL EXPERIENCES",label:"THE PROCESS",color:"#9255ff",duration:5},{title:"BEYOND THE CODE.",subtitle:"ARJUN ADURKAR — AVAILABLE FOR WORK",label:"END / 2026",color:"#ff5428",duration:5}],Dp=Jf.reduce((n,e)=>n+e.duration,0);function PN(){const n=ze.useRef(null),e=ze.useRef(null),t=ze.useRef(null),i=ze.useRef(null),r=ze.useRef(null),s=ze.useRef(new mt("#ff5428")),[o,a]=ze.useState(0),[l,u]=ze.useState(!1),[c,h]=ze.useState(!1),[f,d]=ze.useState(!1),[g,x]=ze.useState(0),m=Jf[o];bl(n),ze.useEffect(()=>{const S=t.current;if(!S||Tr())return;const E=new pb,T=new vr(65,S.clientWidth/Math.max(S.clientHeight,1),.1,100);T.position.z=9;let _;try{_=new CN({alpha:!0,antialias:!0})}catch{return}_.setSize(S.clientWidth,S.clientHeight),_.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),S.appendChild(_.domElement);const M=new g0(1.8,.35,100,12),D=new Ng({color:s.current,wireframe:!0,transparent:!0,opacity:.16}),R=new Ms(M,D);E.add(R);const I=1200,U=new Float32Array(I*3);for(let oe=0;oe<I*3;oe++)U[oe]=(Math.random()-.5)*25;const W=new wr;W.setAttribute("position",new ao(U,3));const L=new RT({color:s.current,size:.035,transparent:!0,opacity:.65}),H=new Tb(W,L);E.add(H);const $=[];for(let oe=0;oe<5;oe++){const fe=new Ms(new m0(2.5+oe*.5,.012,8,100),new Ng({color:s.current,transparent:!0,opacity:.2}));fe.rotation.x=oe*.4,fe.rotation.y=oe*.3,E.add(fe),$.push(fe)}let F=0,B=0;const k=oe=>{const fe=S.getBoundingClientRect();F=((oe.clientX-fe.left)/fe.width-.5)*2,B=((oe.clientY-fe.top)/fe.height-.5)*2},C=e.current;C==null||C.addEventListener("pointermove",k);const Z=()=>{const oe=S.clientWidth,fe=Math.max(S.clientHeight,1);T.aspect=oe/fe,T.updateProjectionMatrix(),_.setSize(oe,fe)},ce=new ResizeObserver(Z);ce.observe(S);let De;const q=new Ib,ue=()=>{const oe=q.getElapsedTime();R.rotation.x=oe*.15,R.rotation.y=oe*.22,H.rotation.y=oe*.035,H.rotation.x=oe*.015,D.color.lerp(s.current,.05),L.color.lerp(s.current,.05),$.forEach((fe,pe)=>{fe.rotation.z=oe*(.1+pe*.025),fe.material.color.lerp(s.current,.05)}),T.position.x+=(F*.5-T.position.x)*.025,T.position.y+=(-B*.5-T.position.y)*.025,T.lookAt(0,0,0),_.render(E,T),De=requestAnimationFrame(ue)};return ue(),()=>{cancelAnimationFrame(De),ce.disconnect(),C==null||C.removeEventListener("pointermove",k),E.traverse(oe=>{var fe,pe;(fe=oe.geometry)==null||fe.dispose(),(pe=oe.material)==null||pe.dispose()}),_.dispose(),_.domElement.remove()}},[]),ze.useEffect(()=>{const S=He.timeline({paused:!0,onUpdate:()=>{x(S.progress()*100)},onComplete:()=>{u(!1),d(!0)}}),E={value:0};let T=0;return Jf.forEach((_,M)=>{S.call(()=>a(M),[],T),S.to(E,{value:M+1,duration:_.duration,ease:"none"},T),T+=_.duration}),r.current=S,()=>S.kill()},[]),ze.useEffect(()=>{if(s.current.set(m.color),Tr())return;const S=He.context(()=>{const E=He.timeline();E.fromTo(".sr-flash",{opacity:.75},{opacity:0,duration:.45,ease:"power2.out"}).fromTo(".sr-title",{y:90,opacity:0,scale:1.25,rotateX:-40,filter:"blur(15px)"},{y:0,opacity:1,scale:1,rotateX:0,filter:"blur(0px)",duration:.9,ease:"expo.out"},0).fromTo(".sr-subtitle, .sr-stack span",{y:20,opacity:0},{y:0,opacity:1,stagger:.05,duration:.5},.35),m.image&&(E.fromTo(".sr-screen",{scale:.65,opacity:0,rotateY:-35,rotateX:15,z:-200},{scale:1,opacity:1,rotateY:-8,rotateX:5,z:0,duration:1.3,ease:"expo.out"},.15),He.to(".sr-screen",{y:-12,rotateY:5,duration:3,repeat:-1,yoyo:!0,ease:"sine.inOut"}))},i);return()=>S.revert()},[o,c]);const p=()=>{const S=r.current;if(S){if(l){S.pause(),u(!1);return}h(!0),f?(a(0),d(!1),S.restart()):S.play(),u(!0)}},v=()=>{var S;h(!0),d(!1),a(0),u(!0),(S=r.current)==null||S.restart()},y=async()=>{var S;try{document.fullscreenElement?await document.exitFullscreen():await((S=e.current)==null?void 0:S.requestFullscreen())}catch{}};return P.jsxs("section",{id:"showreel",className:"sec reel",ref:n,children:[P.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[P.jsx("span",{children:"(05) Project Showreel"}),P.jsx("span",{children:"Development · Design · Technology"})]}),P.jsx("i",{className:"sec__line","data-line":!0}),P.jsx("h2",{className:"display h-xl glitch",children:P.jsx(Pl,{text:"BEYOND THE|CODE."})}),P.jsxs("div",{className:"sr-frame",ref:e,style:{"--sr-neon":m.color},children:[P.jsx("div",{className:"sr-grid"}),P.jsx("div",{className:"sr-canvas",ref:t,"aria-hidden":"true"}),P.jsx("div",{className:"sr-glow"}),P.jsx("div",{className:"sr-scanlines"}),P.jsxs("div",{className:"sr-hud",children:[P.jsxs("span",{children:[P.jsx("i",{className:"sr-dot"}),"PROJECT SHOWREEL"]}),P.jsx("span",{children:"ARJUN® / 2026"}),P.jsxs("span",{children:[String(o+1).padStart(2,"0"),"/",String(Jf.length).padStart(2,"0")]})]}),P.jsxs("div",{className:`sr-content ${m.image?"sr-has-project":""}`,ref:i,children:[P.jsx("div",{className:"sr-flash"}),P.jsxs("div",{className:"sr-copy",children:[P.jsxs("div",{className:"sr-label",children:["[ ",m.label," ]"]}),P.jsx("h3",{className:"sr-title",children:m.title}),P.jsx("p",{className:"sr-subtitle",children:m.subtitle}),m.stack&&P.jsx("div",{className:"sr-stack",children:m.stack.slice(0,5).map(S=>P.jsx("span",{children:S},S))})]}),m.image&&P.jsx("div",{className:"sr-screen-wrap",children:P.jsxs("div",{className:"sr-screen",children:[P.jsxs("div",{className:"sr-browser",children:[P.jsx("span",{}),P.jsx("span",{}),P.jsx("span",{}),P.jsx("small",{children:"PROJECT PREVIEW"})]}),P.jsx("img",{src:m.image,alt:`${m.title} website preview`})]})})]}),!c&&P.jsxs("div",{className:"sr-start",children:[P.jsx("span",{className:"sr-start-kicker",children:"SELECTED WORKS — 2026"}),P.jsxs("h3",{children:["BEYOND",P.jsx("br",{}),P.jsx("em",{children:"THE CODE."})]}),P.jsxs("button",{className:"sr-start-button",onClick:p,children:[P.jsx("span",{children:"▶"}),"PLAY SHOWREEL"]}),P.jsxs("small",{children:[Dp," SEC · REAL-TIME 3D"]})]}),f&&P.jsxs("div",{className:"sr-end",children:[P.jsx("span",{children:"END OF SHOWREEL"}),P.jsx("h3",{children:"LET'S BUILD."}),P.jsx("button",{onClick:v,children:"↻ WATCH AGAIN"})]}),P.jsxs("div",{className:"sr-controls",children:[P.jsx("div",{className:"sr-progress",children:P.jsx("div",{style:{width:`${g}%`}})}),P.jsxs("div",{className:"sr-control-row",children:[P.jsx("button",{onClick:p,"aria-label":l?"Pause showreel":"Play showreel",children:l?"Ⅱ":"▶"}),P.jsx("button",{onClick:v,"aria-label":"Replay showreel",children:"↻"}),P.jsxs("span",{className:"sr-time",children:[Math.floor(g/100*Dp),"s / ",Dp,"s"]}),P.jsx("span",{className:"sr-live",children:"REAL-TIME 3D"}),P.jsx("button",{onClick:y,"aria-label":"Toggle fullscreen",children:"⛶"})]})]})]}),P.jsxs("div",{className:"sr-footer mono",children:[P.jsx("span",{children:"DESIGNED & DEVELOPED BY ARJUN ADURKAR"}),P.jsx("span",{children:"REACT × GSAP × THREE.JS"})]})]})}function DN(){const n=ze.useRef();return bl(n),ze.useEffect(()=>{if(Tr()){n.current.querySelectorAll(".tl__item").forEach(t=>t.classList.add("is-on"));return}const e=He.context(()=>{He.fromTo(".tl__fill",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:".tl",start:"top 65%",end:"bottom 65%",scrub:!0}}),He.utils.toArray(".tl__item").forEach((t,i)=>{He.from(t.querySelector(".tl__body"),{opacity:0,x:i%2?60:-60,duration:1.1,ease:"expo.out",scrollTrigger:{trigger:t,start:"top 80%",toggleActions:"play none none none",onEnter:()=>t.classList.add("is-on"),onLeaveBack:()=>t.classList.remove("is-on")}})})},n);return()=>e.revert()},[]),P.jsxs("section",{id:"experience",className:"sec exp",ref:n,children:[P.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[P.jsx("span",{children:"(06) Education & Experience"}),P.jsx("span",{children:"Timeline"})]}),P.jsx("i",{className:"sec__line","data-line":!0}),P.jsx("h2",{className:"display h-lg glitch",children:P.jsx(Pl,{text:"THE JOURNEY."})}),P.jsxs("ol",{className:"tl",children:[P.jsx("div",{className:"tl__rail","aria-hidden":"true",children:P.jsx("i",{className:"tl__fill"})}),oC.map((e,t)=>P.jsxs("li",{className:"tl__item",children:[P.jsx("span",{className:"tl__dot","aria-hidden":"true"}),P.jsxs("div",{className:"tl__body",children:[P.jsxs("span",{className:"mono tl__type",children:["0",t+1," / ",e.type]}),P.jsx("h3",{className:"display",children:e.title}),P.jsx("p",{className:"tl__org",children:e.org}),P.jsx("p",{className:"tl__text",children:e.text}),P.jsx("span",{className:"mono tl__period",children:e.period})]})]},e.title))]})]})}const LN=[{label:"Email",value:ss.email,href:`mailto:${ss.email}`},{label:"LinkedIn",value:"linkedin.com/in/…",href:ss.linkedin},{label:"GitHub",value:"github.com/…",href:ss.github},{label:"Instagram",value:"instagram.com/…",href:ss.instagram}];function NN(){const n=ze.useRef(),[e,t]=ze.useState(!1);bl(n),ze.useEffect(()=>{if(Tr())return;const s=He.context(()=>{He.from(".foot__big .ch",{yPercent:105,stagger:.05,duration:1.2,ease:"expo.out",scrollTrigger:{trigger:".foot__big",start:"top 92%",once:!0}})},n);return()=>s.revert()},[]);const i=async()=>{try{await navigator.clipboard.writeText(ss.email)}catch{const s=document.createElement("textarea");s.value=ss.email,document.body.appendChild(s),s.select(),document.execCommand("copy"),s.remove()}t(!0),setTimeout(()=>t(!1),2e3)},r=s=>[...s].map((o,a)=>P.jsx("span",{className:"ch-wrap",children:P.jsx("span",{className:"ch",children:o})},a));return P.jsxs("section",{id:"contact",className:"contact",ref:n,children:[P.jsxs("div",{className:"sec",children:[P.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[P.jsx("span",{children:"(07) Contact"}),P.jsxs("span",{className:"avail",children:[P.jsx("i",{"aria-hidden":"true"})," AVAILABLE FOR WORK"]})]}),P.jsx("i",{className:"sec__line","data-line":!0}),P.jsx("h2",{className:"display h-xl glitch",children:P.jsx(Pl,{text:"LET’S MAKE|SOMETHING MOVE."})}),P.jsxs("div",{className:"contact__grid",children:[P.jsx("ul",{className:"contact__links","data-fade":!0,children:LN.map(s=>P.jsx("li",{children:P.jsxs("a",{href:s.href,...s.href.startsWith("http")?{target:"_blank",rel:"noreferrer"}:{},children:[P.jsx("span",{className:"mono",children:s.label}),P.jsx("em",{children:s.value}),P.jsx("b",{"aria-hidden":"true",children:"↗"})]})},s.label))}),P.jsxs("div",{className:"contact__actions","data-fade":!0,children:[P.jsx("a",{className:"btn btn--solid",href:Fd.resume,download:"Arjun-Adurkar-Resume.pdf","data-magnetic":!0,children:"DOWNLOAD RESUME ↓"}),P.jsx("button",{className:"btn",onClick:i,"data-magnetic":!0,children:e?"COPIED ✓":"COPY EMAIL ⧉"}),P.jsx("span",{className:"mono sr-live",role:"status","aria-live":"polite",children:e?"Email copied to clipboard":""})]})]})]}),P.jsxs("footer",{className:"foot",children:[P.jsxs("div",{className:"foot__big display","aria-hidden":"true",children:[P.jsx("span",{children:r("ARJUN")}),P.jsx("span",{children:r("ADURKAR")})]}),P.jsxs("div",{className:"foot__row mono",children:[P.jsxs("span",{children:["© ",new Date().getFullYear()," ARJUN ADURKAR"]}),P.jsx("span",{children:"KOLHAPUR, INDIA"}),P.jsx("a",{href:"#top",onClick:s=>{s.preventDefault(),i0("top")},children:"BACK TO TOP ↑"})]})]})]})}function IN(){const[n,e]=ze.useState(!1),[t,i]=ze.useState(!1);return ze.useEffect(()=>{document.documentElement.classList.toggle("is-loading",!t),t&&(window.scrollTo(0,0),Ke.refresh())},[t]),ze.useEffect(()=>{const r=()=>Ke.refresh();return window.addEventListener("load",r),()=>window.removeEventListener("load",r)},[]),P.jsxs(P.Fragment,{children:[P.jsx("a",{className:"skip mono",href:"#about",children:"Skip to content"}),P.jsx(tC,{}),P.jsx("div",{className:"grain","aria-hidden":"true"}),!t&&P.jsx(nC,{onReveal:()=>e(!0),onDone:()=>i(!0)}),P.jsx(aC,{ready:n}),P.jsxs("main",{children:[P.jsx(lC,{ready:n}),P.jsx(cC,{}),P.jsx(dC,{}),P.jsx(hC,{}),P.jsx(PN,{}),P.jsx(DN,{}),P.jsx(NN,{})]})]})}wM(document.getElementById("root")).render(P.jsx(IN,{}));
