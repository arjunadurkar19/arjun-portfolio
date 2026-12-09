(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var ly={exports:{}},vh={},uy={exports:{}},ht={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nc=Symbol.for("react.element"),B1=Symbol.for("react.portal"),z1=Symbol.for("react.fragment"),H1=Symbol.for("react.strict_mode"),G1=Symbol.for("react.profiler"),V1=Symbol.for("react.provider"),W1=Symbol.for("react.context"),X1=Symbol.for("react.forward_ref"),j1=Symbol.for("react.suspense"),Y1=Symbol.for("react.memo"),$1=Symbol.for("react.lazy"),av=Symbol.iterator;function q1(n){return n===null||typeof n!="object"?null:(n=av&&n[av]||n["@@iterator"],typeof n=="function"?n:null)}var cy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},fy=Object.assign,dy={};function Ol(n,e,t){this.props=n,this.context=e,this.refs=dy,this.updater=t||cy}Ol.prototype.isReactComponent={};Ol.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ol.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function hy(){}hy.prototype=Ol.prototype;function f_(n,e,t){this.props=n,this.context=e,this.refs=dy,this.updater=t||cy}var d_=f_.prototype=new hy;d_.constructor=f_;fy(d_,Ol.prototype);d_.isPureReactComponent=!0;var ov=Array.isArray,py=Object.prototype.hasOwnProperty,h_={current:null},my={key:!0,ref:!0,__self:!0,__source:!0};function gy(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)py.call(e,i)&&!my.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Nc,type:n,key:s,ref:a,props:r,_owner:h_.current}}function K1(n,e){return{$$typeof:Nc,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function p_(n){return typeof n=="object"&&n!==null&&n.$$typeof===Nc}function Z1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var lv=/\/+/g;function Hh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Z1(""+n.key):e.toString(36)}function Zf(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case Nc:case B1:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+Hh(a,0):i,ov(r)?(t="",n!=null&&(t=n.replace(lv,"$&/")+"/"),Zf(r,e,t,"",function(u){return u})):r!=null&&(p_(r)&&(r=K1(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(lv,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",ov(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+Hh(s,o);a+=Zf(s,e,t,l,r)}else if(l=q1(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+Hh(s,o++),a+=Zf(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Vc(n,e,t){if(n==null)return n;var i=[],r=0;return Zf(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Q1(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var di={current:null},Qf={transition:null},J1={ReactCurrentDispatcher:di,ReactCurrentBatchConfig:Qf,ReactCurrentOwner:h_};function _y(){throw Error("act(...) is not supported in production builds of React.")}ht.Children={map:Vc,forEach:function(n,e,t){Vc(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Vc(n,function(){e++}),e},toArray:function(n){return Vc(n,function(e){return e})||[]},only:function(n){if(!p_(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ht.Component=Ol;ht.Fragment=z1;ht.Profiler=G1;ht.PureComponent=f_;ht.StrictMode=H1;ht.Suspense=j1;ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J1;ht.act=_y;ht.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=fy({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=h_.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)py.call(e,l)&&!my.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:Nc,type:n.type,key:r,ref:s,props:i,_owner:a}};ht.createContext=function(n){return n={$$typeof:W1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:V1,_context:n},n.Consumer=n};ht.createElement=gy;ht.createFactory=function(n){var e=gy.bind(null,n);return e.type=n,e};ht.createRef=function(){return{current:null}};ht.forwardRef=function(n){return{$$typeof:X1,render:n}};ht.isValidElement=p_;ht.lazy=function(n){return{$$typeof:$1,_payload:{_status:-1,_result:n},_init:Q1}};ht.memo=function(n,e){return{$$typeof:Y1,type:n,compare:e===void 0?null:e}};ht.startTransition=function(n){var e=Qf.transition;Qf.transition={};try{n()}finally{Qf.transition=e}};ht.unstable_act=_y;ht.useCallback=function(n,e){return di.current.useCallback(n,e)};ht.useContext=function(n){return di.current.useContext(n)};ht.useDebugValue=function(){};ht.useDeferredValue=function(n){return di.current.useDeferredValue(n)};ht.useEffect=function(n,e){return di.current.useEffect(n,e)};ht.useId=function(){return di.current.useId()};ht.useImperativeHandle=function(n,e,t){return di.current.useImperativeHandle(n,e,t)};ht.useInsertionEffect=function(n,e){return di.current.useInsertionEffect(n,e)};ht.useLayoutEffect=function(n,e){return di.current.useLayoutEffect(n,e)};ht.useMemo=function(n,e){return di.current.useMemo(n,e)};ht.useReducer=function(n,e,t){return di.current.useReducer(n,e,t)};ht.useRef=function(n){return di.current.useRef(n)};ht.useState=function(n){return di.current.useState(n)};ht.useSyncExternalStore=function(n,e,t){return di.current.useSyncExternalStore(n,e,t)};ht.useTransition=function(){return di.current.useTransition()};ht.version="18.3.1";uy.exports=ht;var Oe=uy.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ew=Oe,tw=Symbol.for("react.element"),nw=Symbol.for("react.fragment"),iw=Object.prototype.hasOwnProperty,rw=ew.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,sw={key:!0,ref:!0,__self:!0,__source:!0};function vy(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)iw.call(e,i)&&!sw.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:tw,type:n,key:s,ref:a,props:r,_owner:rw.current}}vh.Fragment=nw;vh.jsx=vy;vh.jsxs=vy;ly.exports=vh;var R=ly.exports,xy={exports:{}},er={},Sy={exports:{}},yy={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(z,k){var b=z.length;z.push(k);e:for(;0<b;){var K=b-1>>>1,ce=z[K];if(0<r(ce,k))z[K]=k,z[b]=ce,b=K;else break e}}function t(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var k=z[0],b=z.pop();if(b!==k){z[0]=b;e:for(var K=0,ce=z.length,Fe=ce>>>1;K<Fe;){var q=2*(K+1)-1,le=z[q],he=q+1,Ee=z[he];if(0>r(le,b))he<ce&&0>r(Ee,le)?(z[K]=Ee,z[he]=b,K=he):(z[K]=le,z[q]=b,K=q);else if(he<ce&&0>r(Ee,b))z[K]=Ee,z[he]=b,K=he;else break e}}return k}function r(z,k){var b=z.sortIndex-k.sortIndex;return b!==0?b:z.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],u=[],c=1,d=null,f=3,h=!1,m=!1,v=!1,_=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(z){for(var k=t(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=z)i(u),k.sortIndex=k.expirationTime,e(l,k);else break;k=t(u)}}function y(z){if(v=!1,S(z),!m)if(t(l)!==null)m=!0,Y(E);else{var k=t(u);k!==null&&F(y,k.startTime-z)}}function E(z,k){m=!1,v&&(v=!1,p(M),M=-1),h=!0;var b=f;try{for(S(k),d=t(l);d!==null&&(!(d.expirationTime>k)||z&&!L());){var K=d.callback;if(typeof K=="function"){d.callback=null,f=d.priorityLevel;var ce=K(d.expirationTime<=k);k=n.unstable_now(),typeof ce=="function"?d.callback=ce:d===t(l)&&i(l),S(k)}else i(l);d=t(l)}if(d!==null)var Fe=!0;else{var q=t(u);q!==null&&F(y,q.startTime-k),Fe=!1}return Fe}finally{d=null,f=b,h=!1}}var T=!1,x=null,M=-1,D=5,C=-1;function L(){return!(n.unstable_now()-C<D)}function U(){if(x!==null){var z=n.unstable_now();C=z;var k=!0;try{k=x(!0,z)}finally{k?X():(T=!1,x=null)}}else T=!1}var X;if(typeof g=="function")X=function(){g(U)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,G=N.port2;N.port1.onmessage=U,X=function(){G.postMessage(null)}}else X=function(){_(U,0)};function Y(z){x=z,T||(T=!0,X())}function F(z,k){M=_(function(){z(n.unstable_now())},k)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(z){z.callback=null},n.unstable_continueExecution=function(){m||h||(m=!0,Y(E))},n.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<z?Math.floor(1e3/z):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(z){switch(f){case 1:case 2:case 3:var k=3;break;default:k=f}var b=f;f=k;try{return z()}finally{f=b}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(z,k){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var b=f;f=z;try{return k()}finally{f=b}},n.unstable_scheduleCallback=function(z,k,b){var K=n.unstable_now();switch(typeof b=="object"&&b!==null?(b=b.delay,b=typeof b=="number"&&0<b?K+b:K):b=K,z){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=b+ce,z={id:c++,callback:k,priorityLevel:z,startTime:b,expirationTime:ce,sortIndex:-1},b>K?(z.sortIndex=b,e(u,z),t(l)===null&&z===t(u)&&(v?(p(M),M=-1):v=!0,F(y,b-K))):(z.sortIndex=ce,e(l,z),m||h||(m=!0,Y(E))),z},n.unstable_shouldYield=L,n.unstable_wrapCallback=function(z){var k=f;return function(){var b=f;f=k;try{return z.apply(this,arguments)}finally{f=b}}}})(yy);Sy.exports=yy;var aw=Sy.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ow=Oe,Ki=aw;function ge(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var My=new Set,$u={};function uo(n,e){_l(n,e),_l(n+"Capture",e)}function _l(n,e){for($u[n]=e,n=0;n<e.length;n++)My.add(e[n])}var Ss=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sm=Object.prototype.hasOwnProperty,lw=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,uv={},cv={};function uw(n){return sm.call(cv,n)?!0:sm.call(uv,n)?!1:lw.test(n)?cv[n]=!0:(uv[n]=!0,!1)}function cw(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function fw(n,e,t,i){if(e===null||typeof e>"u"||cw(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function hi(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Fn[n]=new hi(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Fn[e]=new hi(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Fn[n]=new hi(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Fn[n]=new hi(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Fn[n]=new hi(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Fn[n]=new hi(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Fn[n]=new hi(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Fn[n]=new hi(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Fn[n]=new hi(n,5,!1,n.toLowerCase(),null,!1,!1)});var m_=/[\-:]([a-z])/g;function g_(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(m_,g_);Fn[e]=new hi(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(m_,g_);Fn[e]=new hi(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(m_,g_);Fn[e]=new hi(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Fn[n]=new hi(n,1,!1,n.toLowerCase(),null,!1,!1)});Fn.xlinkHref=new hi("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Fn[n]=new hi(n,1,!1,n.toLowerCase(),null,!0,!0)});function __(n,e,t,i){var r=Fn.hasOwnProperty(e)?Fn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(fw(e,t,r,i)&&(t=null),i||r===null?uw(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var As=ow.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Wc=Symbol.for("react.element"),ko=Symbol.for("react.portal"),Bo=Symbol.for("react.fragment"),v_=Symbol.for("react.strict_mode"),am=Symbol.for("react.profiler"),Ey=Symbol.for("react.provider"),Ty=Symbol.for("react.context"),x_=Symbol.for("react.forward_ref"),om=Symbol.for("react.suspense"),lm=Symbol.for("react.suspense_list"),S_=Symbol.for("react.memo"),Os=Symbol.for("react.lazy"),wy=Symbol.for("react.offscreen"),fv=Symbol.iterator;function $l(n){return n===null||typeof n!="object"?null:(n=fv&&n[fv]||n["@@iterator"],typeof n=="function"?n:null)}var Qt=Object.assign,Gh;function hu(n){if(Gh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Gh=e&&e[1]||""}return`
`+Gh+n}var Vh=!1;function Wh(n,e){if(!n||Vh)return"";Vh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{Vh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?hu(n):""}function dw(n){switch(n.tag){case 5:return hu(n.type);case 16:return hu("Lazy");case 13:return hu("Suspense");case 19:return hu("SuspenseList");case 0:case 2:case 15:return n=Wh(n.type,!1),n;case 11:return n=Wh(n.type.render,!1),n;case 1:return n=Wh(n.type,!0),n;default:return""}}function um(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Bo:return"Fragment";case ko:return"Portal";case am:return"Profiler";case v_:return"StrictMode";case om:return"Suspense";case lm:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Ty:return(n.displayName||"Context")+".Consumer";case Ey:return(n._context.displayName||"Context")+".Provider";case x_:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case S_:return e=n.displayName||null,e!==null?e:um(n.type)||"Memo";case Os:e=n._payload,n=n._init;try{return um(n(e))}catch{}}return null}function hw(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return um(e);case 8:return e===v_?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function fa(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ay(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function pw(n){var e=Ay(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Xc(n){n._valueTracker||(n._valueTracker=pw(n))}function Ry(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Ay(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Ad(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function cm(n,e){var t=e.checked;return Qt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function dv(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=fa(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Cy(n,e){e=e.checked,e!=null&&__(n,"checked",e,!1)}function fm(n,e){Cy(n,e);var t=fa(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?dm(n,e.type,t):e.hasOwnProperty("defaultValue")&&dm(n,e.type,fa(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function hv(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function dm(n,e,t){(e!=="number"||Ad(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var pu=Array.isArray;function el(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+fa(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function hm(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ge(91));return Qt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function pv(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ge(92));if(pu(t)){if(1<t.length)throw Error(ge(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:fa(t)}}function by(n,e){var t=fa(e.value),i=fa(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function mv(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Py(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function pm(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Py(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var jc,Dy=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(jc=jc||document.createElement("div"),jc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=jc.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function qu(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ru={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},mw=["Webkit","ms","Moz","O"];Object.keys(Ru).forEach(function(n){mw.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ru[e]=Ru[n]})});function Ly(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ru.hasOwnProperty(n)&&Ru[n]?(""+e).trim():e+"px"}function Ny(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Ly(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var gw=Qt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function mm(n,e){if(e){if(gw[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ge(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ge(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ge(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ge(62))}}function gm(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _m=null;function y_(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var vm=null,tl=null,nl=null;function gv(n){if(n=Oc(n)){if(typeof vm!="function")throw Error(ge(280));var e=n.stateNode;e&&(e=Eh(e),vm(n.stateNode,n.type,e))}}function Iy(n){tl?nl?nl.push(n):nl=[n]:tl=n}function Uy(){if(tl){var n=tl,e=nl;if(nl=tl=null,gv(n),e)for(n=0;n<e.length;n++)gv(e[n])}}function Oy(n,e){return n(e)}function Fy(){}var Xh=!1;function ky(n,e,t){if(Xh)return n(e,t);Xh=!0;try{return Oy(n,e,t)}finally{Xh=!1,(tl!==null||nl!==null)&&(Fy(),Uy())}}function Ku(n,e){var t=n.stateNode;if(t===null)return null;var i=Eh(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ge(231,e,typeof t));return t}var xm=!1;if(Ss)try{var ql={};Object.defineProperty(ql,"passive",{get:function(){xm=!0}}),window.addEventListener("test",ql,ql),window.removeEventListener("test",ql,ql)}catch{xm=!1}function _w(n,e,t,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Cu=!1,Rd=null,Cd=!1,Sm=null,vw={onError:function(n){Cu=!0,Rd=n}};function xw(n,e,t,i,r,s,a,o,l){Cu=!1,Rd=null,_w.apply(vw,arguments)}function Sw(n,e,t,i,r,s,a,o,l){if(xw.apply(this,arguments),Cu){if(Cu){var u=Rd;Cu=!1,Rd=null}else throw Error(ge(198));Cd||(Cd=!0,Sm=u)}}function co(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function By(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function _v(n){if(co(n)!==n)throw Error(ge(188))}function yw(n){var e=n.alternate;if(!e){if(e=co(n),e===null)throw Error(ge(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return _v(r),n;if(s===i)return _v(r),e;s=s.sibling}throw Error(ge(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(ge(189))}}if(t.alternate!==i)throw Error(ge(190))}if(t.tag!==3)throw Error(ge(188));return t.stateNode.current===t?n:e}function zy(n){return n=yw(n),n!==null?Hy(n):null}function Hy(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Hy(n);if(e!==null)return e;n=n.sibling}return null}var Gy=Ki.unstable_scheduleCallback,vv=Ki.unstable_cancelCallback,Mw=Ki.unstable_shouldYield,Ew=Ki.unstable_requestPaint,sn=Ki.unstable_now,Tw=Ki.unstable_getCurrentPriorityLevel,M_=Ki.unstable_ImmediatePriority,Vy=Ki.unstable_UserBlockingPriority,bd=Ki.unstable_NormalPriority,ww=Ki.unstable_LowPriority,Wy=Ki.unstable_IdlePriority,xh=null,$r=null;function Aw(n){if($r&&typeof $r.onCommitFiberRoot=="function")try{$r.onCommitFiberRoot(xh,n,void 0,(n.current.flags&128)===128)}catch{}}var Pr=Math.clz32?Math.clz32:bw,Rw=Math.log,Cw=Math.LN2;function bw(n){return n>>>=0,n===0?32:31-(Rw(n)/Cw|0)|0}var Yc=64,$c=4194304;function mu(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Pd(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=mu(o):(s&=a,s!==0&&(i=mu(s)))}else a=t&~r,a!==0?i=mu(a):s!==0&&(i=mu(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Pr(e),r=1<<t,i|=n[t],e&=~r;return i}function Pw(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Dw(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Pr(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=Pw(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function ym(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Xy(){var n=Yc;return Yc<<=1,!(Yc&4194240)&&(Yc=64),n}function jh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ic(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Pr(e),n[e]=t}function Lw(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Pr(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function E_(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Pr(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var bt=0;function jy(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Yy,T_,$y,qy,Ky,Mm=!1,qc=[],Zs=null,Qs=null,Js=null,Zu=new Map,Qu=new Map,Bs=[],Nw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xv(n,e){switch(n){case"focusin":case"focusout":Zs=null;break;case"dragenter":case"dragleave":Qs=null;break;case"mouseover":case"mouseout":Js=null;break;case"pointerover":case"pointerout":Zu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Qu.delete(e.pointerId)}}function Kl(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Oc(e),e!==null&&T_(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function Iw(n,e,t,i,r){switch(e){case"focusin":return Zs=Kl(Zs,n,e,t,i,r),!0;case"dragenter":return Qs=Kl(Qs,n,e,t,i,r),!0;case"mouseover":return Js=Kl(Js,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Zu.set(s,Kl(Zu.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Qu.set(s,Kl(Qu.get(s)||null,n,e,t,i,r)),!0}return!1}function Zy(n){var e=Oa(n.target);if(e!==null){var t=co(e);if(t!==null){if(e=t.tag,e===13){if(e=By(t),e!==null){n.blockedOn=e,Ky(n.priority,function(){$y(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Jf(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Em(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);_m=i,t.target.dispatchEvent(i),_m=null}else return e=Oc(t),e!==null&&T_(e),n.blockedOn=t,!1;e.shift()}return!0}function Sv(n,e,t){Jf(n)&&t.delete(e)}function Uw(){Mm=!1,Zs!==null&&Jf(Zs)&&(Zs=null),Qs!==null&&Jf(Qs)&&(Qs=null),Js!==null&&Jf(Js)&&(Js=null),Zu.forEach(Sv),Qu.forEach(Sv)}function Zl(n,e){n.blockedOn===e&&(n.blockedOn=null,Mm||(Mm=!0,Ki.unstable_scheduleCallback(Ki.unstable_NormalPriority,Uw)))}function Ju(n){function e(r){return Zl(r,n)}if(0<qc.length){Zl(qc[0],n);for(var t=1;t<qc.length;t++){var i=qc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Zs!==null&&Zl(Zs,n),Qs!==null&&Zl(Qs,n),Js!==null&&Zl(Js,n),Zu.forEach(e),Qu.forEach(e),t=0;t<Bs.length;t++)i=Bs[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Bs.length&&(t=Bs[0],t.blockedOn===null);)Zy(t),t.blockedOn===null&&Bs.shift()}var il=As.ReactCurrentBatchConfig,Dd=!0;function Ow(n,e,t,i){var r=bt,s=il.transition;il.transition=null;try{bt=1,w_(n,e,t,i)}finally{bt=r,il.transition=s}}function Fw(n,e,t,i){var r=bt,s=il.transition;il.transition=null;try{bt=4,w_(n,e,t,i)}finally{bt=r,il.transition=s}}function w_(n,e,t,i){if(Dd){var r=Em(n,e,t,i);if(r===null)np(n,e,i,Ld,t),xv(n,i);else if(Iw(r,n,e,t,i))i.stopPropagation();else if(xv(n,i),e&4&&-1<Nw.indexOf(n)){for(;r!==null;){var s=Oc(r);if(s!==null&&Yy(s),s=Em(n,e,t,i),s===null&&np(n,e,i,Ld,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else np(n,e,i,null,t)}}var Ld=null;function Em(n,e,t,i){if(Ld=null,n=y_(i),n=Oa(n),n!==null)if(e=co(n),e===null)n=null;else if(t=e.tag,t===13){if(n=By(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Ld=n,null}function Qy(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Tw()){case M_:return 1;case Vy:return 4;case bd:case ww:return 16;case Wy:return 536870912;default:return 16}default:return 16}}var Gs=null,A_=null,ed=null;function Jy(){if(ed)return ed;var n,e=A_,t=e.length,i,r="value"in Gs?Gs.value:Gs.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return ed=r.slice(n,1<i?1-i:void 0)}function td(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Kc(){return!0}function yv(){return!1}function tr(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Kc:yv,this.isPropagationStopped=yv,this}return Qt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Kc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Kc)},persist:function(){},isPersistent:Kc}),e}var Fl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},R_=tr(Fl),Uc=Qt({},Fl,{view:0,detail:0}),kw=tr(Uc),Yh,$h,Ql,Sh=Qt({},Uc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:C_,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ql&&(Ql&&n.type==="mousemove"?(Yh=n.screenX-Ql.screenX,$h=n.screenY-Ql.screenY):$h=Yh=0,Ql=n),Yh)},movementY:function(n){return"movementY"in n?n.movementY:$h}}),Mv=tr(Sh),Bw=Qt({},Sh,{dataTransfer:0}),zw=tr(Bw),Hw=Qt({},Uc,{relatedTarget:0}),qh=tr(Hw),Gw=Qt({},Fl,{animationName:0,elapsedTime:0,pseudoElement:0}),Vw=tr(Gw),Ww=Qt({},Fl,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Xw=tr(Ww),jw=Qt({},Fl,{data:0}),Ev=tr(jw),Yw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$w={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kw(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=qw[n])?!!e[n]:!1}function C_(){return Kw}var Zw=Qt({},Uc,{key:function(n){if(n.key){var e=Yw[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=td(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?$w[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:C_,charCode:function(n){return n.type==="keypress"?td(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?td(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Qw=tr(Zw),Jw=Qt({},Sh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tv=tr(Jw),eA=Qt({},Uc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:C_}),tA=tr(eA),nA=Qt({},Fl,{propertyName:0,elapsedTime:0,pseudoElement:0}),iA=tr(nA),rA=Qt({},Sh,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),sA=tr(rA),aA=[9,13,27,32],b_=Ss&&"CompositionEvent"in window,bu=null;Ss&&"documentMode"in document&&(bu=document.documentMode);var oA=Ss&&"TextEvent"in window&&!bu,eM=Ss&&(!b_||bu&&8<bu&&11>=bu),wv=" ",Av=!1;function tM(n,e){switch(n){case"keyup":return aA.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nM(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var zo=!1;function lA(n,e){switch(n){case"compositionend":return nM(e);case"keypress":return e.which!==32?null:(Av=!0,wv);case"textInput":return n=e.data,n===wv&&Av?null:n;default:return null}}function uA(n,e){if(zo)return n==="compositionend"||!b_&&tM(n,e)?(n=Jy(),ed=A_=Gs=null,zo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return eM&&e.locale!=="ko"?null:e.data;default:return null}}var cA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rv(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!cA[n.type]:e==="textarea"}function iM(n,e,t,i){Iy(i),e=Nd(e,"onChange"),0<e.length&&(t=new R_("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Pu=null,ec=null;function fA(n){pM(n,0)}function yh(n){var e=Vo(n);if(Ry(e))return n}function dA(n,e){if(n==="change")return e}var rM=!1;if(Ss){var Kh;if(Ss){var Zh="oninput"in document;if(!Zh){var Cv=document.createElement("div");Cv.setAttribute("oninput","return;"),Zh=typeof Cv.oninput=="function"}Kh=Zh}else Kh=!1;rM=Kh&&(!document.documentMode||9<document.documentMode)}function bv(){Pu&&(Pu.detachEvent("onpropertychange",sM),ec=Pu=null)}function sM(n){if(n.propertyName==="value"&&yh(ec)){var e=[];iM(e,ec,n,y_(n)),ky(fA,e)}}function hA(n,e,t){n==="focusin"?(bv(),Pu=e,ec=t,Pu.attachEvent("onpropertychange",sM)):n==="focusout"&&bv()}function pA(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return yh(ec)}function mA(n,e){if(n==="click")return yh(e)}function gA(n,e){if(n==="input"||n==="change")return yh(e)}function _A(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Nr=typeof Object.is=="function"?Object.is:_A;function tc(n,e){if(Nr(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!sm.call(e,r)||!Nr(n[r],e[r]))return!1}return!0}function Pv(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Dv(n,e){var t=Pv(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Pv(t)}}function aM(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?aM(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function oM(){for(var n=window,e=Ad();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Ad(n.document)}return e}function P_(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function vA(n){var e=oM(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&aM(t.ownerDocument.documentElement,t)){if(i!==null&&P_(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Dv(t,s);var a=Dv(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var xA=Ss&&"documentMode"in document&&11>=document.documentMode,Ho=null,Tm=null,Du=null,wm=!1;function Lv(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;wm||Ho==null||Ho!==Ad(i)||(i=Ho,"selectionStart"in i&&P_(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Du&&tc(Du,i)||(Du=i,i=Nd(Tm,"onSelect"),0<i.length&&(e=new R_("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ho)))}function Zc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Go={animationend:Zc("Animation","AnimationEnd"),animationiteration:Zc("Animation","AnimationIteration"),animationstart:Zc("Animation","AnimationStart"),transitionend:Zc("Transition","TransitionEnd")},Qh={},lM={};Ss&&(lM=document.createElement("div").style,"AnimationEvent"in window||(delete Go.animationend.animation,delete Go.animationiteration.animation,delete Go.animationstart.animation),"TransitionEvent"in window||delete Go.transitionend.transition);function Mh(n){if(Qh[n])return Qh[n];if(!Go[n])return n;var e=Go[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in lM)return Qh[n]=e[t];return n}var uM=Mh("animationend"),cM=Mh("animationiteration"),fM=Mh("animationstart"),dM=Mh("transitionend"),hM=new Map,Nv="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function xa(n,e){hM.set(n,e),uo(e,[n])}for(var Jh=0;Jh<Nv.length;Jh++){var ep=Nv[Jh],SA=ep.toLowerCase(),yA=ep[0].toUpperCase()+ep.slice(1);xa(SA,"on"+yA)}xa(uM,"onAnimationEnd");xa(cM,"onAnimationIteration");xa(fM,"onAnimationStart");xa("dblclick","onDoubleClick");xa("focusin","onFocus");xa("focusout","onBlur");xa(dM,"onTransitionEnd");_l("onMouseEnter",["mouseout","mouseover"]);_l("onMouseLeave",["mouseout","mouseover"]);_l("onPointerEnter",["pointerout","pointerover"]);_l("onPointerLeave",["pointerout","pointerover"]);uo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));uo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));uo("onBeforeInput",["compositionend","keypress","textInput","paste"]);uo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var gu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),MA=new Set("cancel close invalid load scroll toggle".split(" ").concat(gu));function Iv(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,Sw(i,e,void 0,n),n.currentTarget=null}function pM(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Iv(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Iv(r,o,u),s=l}}}if(Cd)throw n=Sm,Cd=!1,Sm=null,n}function kt(n,e){var t=e[Pm];t===void 0&&(t=e[Pm]=new Set);var i=n+"__bubble";t.has(i)||(mM(e,n,2,!1),t.add(i))}function tp(n,e,t){var i=0;e&&(i|=4),mM(t,n,i,e)}var Qc="_reactListening"+Math.random().toString(36).slice(2);function nc(n){if(!n[Qc]){n[Qc]=!0,My.forEach(function(t){t!=="selectionchange"&&(MA.has(t)||tp(t,!1,n),tp(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Qc]||(e[Qc]=!0,tp("selectionchange",!1,e))}}function mM(n,e,t,i){switch(Qy(e)){case 1:var r=Ow;break;case 4:r=Fw;break;default:r=w_}t=r.bind(null,e,t,n),r=void 0,!xm||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function np(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Oa(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}ky(function(){var u=s,c=y_(t),d=[];e:{var f=hM.get(n);if(f!==void 0){var h=R_,m=n;switch(n){case"keypress":if(td(t)===0)break e;case"keydown":case"keyup":h=Qw;break;case"focusin":m="focus",h=qh;break;case"focusout":m="blur",h=qh;break;case"beforeblur":case"afterblur":h=qh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Mv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=zw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=tA;break;case uM:case cM:case fM:h=Vw;break;case dM:h=iA;break;case"scroll":h=kw;break;case"wheel":h=sA;break;case"copy":case"cut":case"paste":h=Xw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Tv}var v=(e&4)!==0,_=!v&&n==="scroll",p=v?f!==null?f+"Capture":null:f;v=[];for(var g=u,S;g!==null;){S=g;var y=S.stateNode;if(S.tag===5&&y!==null&&(S=y,p!==null&&(y=Ku(g,p),y!=null&&v.push(ic(g,y,S)))),_)break;g=g.return}0<v.length&&(f=new h(f,m,null,t,c),d.push({event:f,listeners:v}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",h=n==="mouseout"||n==="pointerout",f&&t!==_m&&(m=t.relatedTarget||t.fromElement)&&(Oa(m)||m[ys]))break e;if((h||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,h?(m=t.relatedTarget||t.toElement,h=u,m=m?Oa(m):null,m!==null&&(_=co(m),m!==_||m.tag!==5&&m.tag!==6)&&(m=null)):(h=null,m=u),h!==m)){if(v=Mv,y="onMouseLeave",p="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(v=Tv,y="onPointerLeave",p="onPointerEnter",g="pointer"),_=h==null?f:Vo(h),S=m==null?f:Vo(m),f=new v(y,g+"leave",h,t,c),f.target=_,f.relatedTarget=S,y=null,Oa(c)===u&&(v=new v(p,g+"enter",m,t,c),v.target=S,v.relatedTarget=_,y=v),_=y,h&&m)t:{for(v=h,p=m,g=0,S=v;S;S=go(S))g++;for(S=0,y=p;y;y=go(y))S++;for(;0<g-S;)v=go(v),g--;for(;0<S-g;)p=go(p),S--;for(;g--;){if(v===p||p!==null&&v===p.alternate)break t;v=go(v),p=go(p)}v=null}else v=null;h!==null&&Uv(d,f,h,v,!1),m!==null&&_!==null&&Uv(d,_,m,v,!0)}}e:{if(f=u?Vo(u):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var E=dA;else if(Rv(f))if(rM)E=gA;else{E=pA;var T=hA}else(h=f.nodeName)&&h.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=mA);if(E&&(E=E(n,u))){iM(d,E,t,c);break e}T&&T(n,f,u),n==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&dm(f,"number",f.value)}switch(T=u?Vo(u):window,n){case"focusin":(Rv(T)||T.contentEditable==="true")&&(Ho=T,Tm=u,Du=null);break;case"focusout":Du=Tm=Ho=null;break;case"mousedown":wm=!0;break;case"contextmenu":case"mouseup":case"dragend":wm=!1,Lv(d,t,c);break;case"selectionchange":if(xA)break;case"keydown":case"keyup":Lv(d,t,c)}var x;if(b_)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else zo?tM(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(eM&&t.locale!=="ko"&&(zo||M!=="onCompositionStart"?M==="onCompositionEnd"&&zo&&(x=Jy()):(Gs=c,A_="value"in Gs?Gs.value:Gs.textContent,zo=!0)),T=Nd(u,M),0<T.length&&(M=new Ev(M,n,null,t,c),d.push({event:M,listeners:T}),x?M.data=x:(x=nM(t),x!==null&&(M.data=x)))),(x=oA?lA(n,t):uA(n,t))&&(u=Nd(u,"onBeforeInput"),0<u.length&&(c=new Ev("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:u}),c.data=x))}pM(d,e)})}function ic(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Nd(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ku(n,t),s!=null&&i.unshift(ic(n,s,r)),s=Ku(n,e),s!=null&&i.push(ic(n,s,r))),n=n.return}return i}function go(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Uv(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=Ku(t,s),l!=null&&a.unshift(ic(t,l,o))):r||(l=Ku(t,s),l!=null&&a.push(ic(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var EA=/\r\n?/g,TA=/\u0000|\uFFFD/g;function Ov(n){return(typeof n=="string"?n:""+n).replace(EA,`
`).replace(TA,"")}function Jc(n,e,t){if(e=Ov(e),Ov(n)!==e&&t)throw Error(ge(425))}function Id(){}var Am=null,Rm=null;function Cm(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bm=typeof setTimeout=="function"?setTimeout:void 0,wA=typeof clearTimeout=="function"?clearTimeout:void 0,Fv=typeof Promise=="function"?Promise:void 0,AA=typeof queueMicrotask=="function"?queueMicrotask:typeof Fv<"u"?function(n){return Fv.resolve(null).then(n).catch(RA)}:bm;function RA(n){setTimeout(function(){throw n})}function ip(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ju(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ju(e)}function ea(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function kv(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var kl=Math.random().toString(36).slice(2),Gr="__reactFiber$"+kl,rc="__reactProps$"+kl,ys="__reactContainer$"+kl,Pm="__reactEvents$"+kl,CA="__reactListeners$"+kl,bA="__reactHandles$"+kl;function Oa(n){var e=n[Gr];if(e)return e;for(var t=n.parentNode;t;){if(e=t[ys]||t[Gr]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=kv(n);n!==null;){if(t=n[Gr])return t;n=kv(n)}return e}n=t,t=n.parentNode}return null}function Oc(n){return n=n[Gr]||n[ys],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Vo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ge(33))}function Eh(n){return n[rc]||null}var Dm=[],Wo=-1;function Sa(n){return{current:n}}function Bt(n){0>Wo||(n.current=Dm[Wo],Dm[Wo]=null,Wo--)}function Ft(n,e){Wo++,Dm[Wo]=n.current,n.current=e}var da={},ei=Sa(da),Si=Sa(!1),Za=da;function vl(n,e){var t=n.type.contextTypes;if(!t)return da;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function yi(n){return n=n.childContextTypes,n!=null}function Ud(){Bt(Si),Bt(ei)}function Bv(n,e,t){if(ei.current!==da)throw Error(ge(168));Ft(ei,e),Ft(Si,t)}function gM(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ge(108,hw(n)||"Unknown",r));return Qt({},t,i)}function Od(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||da,Za=ei.current,Ft(ei,n),Ft(Si,Si.current),!0}function zv(n,e,t){var i=n.stateNode;if(!i)throw Error(ge(169));t?(n=gM(n,e,Za),i.__reactInternalMemoizedMergedChildContext=n,Bt(Si),Bt(ei),Ft(ei,n)):Bt(Si),Ft(Si,t)}var os=null,Th=!1,rp=!1;function _M(n){os===null?os=[n]:os.push(n)}function PA(n){Th=!0,_M(n)}function ya(){if(!rp&&os!==null){rp=!0;var n=0,e=bt;try{var t=os;for(bt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}os=null,Th=!1}catch(r){throw os!==null&&(os=os.slice(n+1)),Gy(M_,ya),r}finally{bt=e,rp=!1}}return null}var Xo=[],jo=0,Fd=null,kd=0,sr=[],ar=0,Qa=null,fs=1,ds="";function Da(n,e){Xo[jo++]=kd,Xo[jo++]=Fd,Fd=n,kd=e}function vM(n,e,t){sr[ar++]=fs,sr[ar++]=ds,sr[ar++]=Qa,Qa=n;var i=fs;n=ds;var r=32-Pr(i)-1;i&=~(1<<r),t+=1;var s=32-Pr(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,fs=1<<32-Pr(e)+r|t<<r|i,ds=s+n}else fs=1<<s|t<<r|i,ds=n}function D_(n){n.return!==null&&(Da(n,1),vM(n,1,0))}function L_(n){for(;n===Fd;)Fd=Xo[--jo],Xo[jo]=null,kd=Xo[--jo],Xo[jo]=null;for(;n===Qa;)Qa=sr[--ar],sr[ar]=null,ds=sr[--ar],sr[ar]=null,fs=sr[--ar],sr[ar]=null}var $i=null,Wi=null,Gt=!1,Ar=null;function xM(n,e){var t=fr(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Hv(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,$i=n,Wi=ea(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,$i=n,Wi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Qa!==null?{id:fs,overflow:ds}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=fr(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,$i=n,Wi=null,!0):!1;default:return!1}}function Lm(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Nm(n){if(Gt){var e=Wi;if(e){var t=e;if(!Hv(n,e)){if(Lm(n))throw Error(ge(418));e=ea(t.nextSibling);var i=$i;e&&Hv(n,e)?xM(i,t):(n.flags=n.flags&-4097|2,Gt=!1,$i=n)}}else{if(Lm(n))throw Error(ge(418));n.flags=n.flags&-4097|2,Gt=!1,$i=n}}}function Gv(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;$i=n}function ef(n){if(n!==$i)return!1;if(!Gt)return Gv(n),Gt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Cm(n.type,n.memoizedProps)),e&&(e=Wi)){if(Lm(n))throw SM(),Error(ge(418));for(;e;)xM(n,e),e=ea(e.nextSibling)}if(Gv(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ge(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Wi=ea(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Wi=null}}else Wi=$i?ea(n.stateNode.nextSibling):null;return!0}function SM(){for(var n=Wi;n;)n=ea(n.nextSibling)}function xl(){Wi=$i=null,Gt=!1}function N_(n){Ar===null?Ar=[n]:Ar.push(n)}var DA=As.ReactCurrentBatchConfig;function Jl(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ge(309));var i=t.stateNode}if(!i)throw Error(ge(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(ge(284));if(!t._owner)throw Error(ge(290,n))}return n}function tf(n,e){throw n=Object.prototype.toString.call(e),Error(ge(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Vv(n){var e=n._init;return e(n._payload)}function yM(n){function e(p,g){if(n){var S=p.deletions;S===null?(p.deletions=[g],p.flags|=16):S.push(g)}}function t(p,g){if(!n)return null;for(;g!==null;)e(p,g),g=g.sibling;return null}function i(p,g){for(p=new Map;g!==null;)g.key!==null?p.set(g.key,g):p.set(g.index,g),g=g.sibling;return p}function r(p,g){return p=ra(p,g),p.index=0,p.sibling=null,p}function s(p,g,S){return p.index=S,n?(S=p.alternate,S!==null?(S=S.index,S<g?(p.flags|=2,g):S):(p.flags|=2,g)):(p.flags|=1048576,g)}function a(p){return n&&p.alternate===null&&(p.flags|=2),p}function o(p,g,S,y){return g===null||g.tag!==6?(g=fp(S,p.mode,y),g.return=p,g):(g=r(g,S),g.return=p,g)}function l(p,g,S,y){var E=S.type;return E===Bo?c(p,g,S.props.children,y,S.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Os&&Vv(E)===g.type)?(y=r(g,S.props),y.ref=Jl(p,g,S),y.return=p,y):(y=ld(S.type,S.key,S.props,null,p.mode,y),y.ref=Jl(p,g,S),y.return=p,y)}function u(p,g,S,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==S.containerInfo||g.stateNode.implementation!==S.implementation?(g=dp(S,p.mode,y),g.return=p,g):(g=r(g,S.children||[]),g.return=p,g)}function c(p,g,S,y,E){return g===null||g.tag!==7?(g=Ga(S,p.mode,y,E),g.return=p,g):(g=r(g,S),g.return=p,g)}function d(p,g,S){if(typeof g=="string"&&g!==""||typeof g=="number")return g=fp(""+g,p.mode,S),g.return=p,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Wc:return S=ld(g.type,g.key,g.props,null,p.mode,S),S.ref=Jl(p,null,g),S.return=p,S;case ko:return g=dp(g,p.mode,S),g.return=p,g;case Os:var y=g._init;return d(p,y(g._payload),S)}if(pu(g)||$l(g))return g=Ga(g,p.mode,S,null),g.return=p,g;tf(p,g)}return null}function f(p,g,S,y){var E=g!==null?g.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return E!==null?null:o(p,g,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Wc:return S.key===E?l(p,g,S,y):null;case ko:return S.key===E?u(p,g,S,y):null;case Os:return E=S._init,f(p,g,E(S._payload),y)}if(pu(S)||$l(S))return E!==null?null:c(p,g,S,y,null);tf(p,S)}return null}function h(p,g,S,y,E){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(S)||null,o(g,p,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Wc:return p=p.get(y.key===null?S:y.key)||null,l(g,p,y,E);case ko:return p=p.get(y.key===null?S:y.key)||null,u(g,p,y,E);case Os:var T=y._init;return h(p,g,S,T(y._payload),E)}if(pu(y)||$l(y))return p=p.get(S)||null,c(g,p,y,E,null);tf(g,y)}return null}function m(p,g,S,y){for(var E=null,T=null,x=g,M=g=0,D=null;x!==null&&M<S.length;M++){x.index>M?(D=x,x=null):D=x.sibling;var C=f(p,x,S[M],y);if(C===null){x===null&&(x=D);break}n&&x&&C.alternate===null&&e(p,x),g=s(C,g,M),T===null?E=C:T.sibling=C,T=C,x=D}if(M===S.length)return t(p,x),Gt&&Da(p,M),E;if(x===null){for(;M<S.length;M++)x=d(p,S[M],y),x!==null&&(g=s(x,g,M),T===null?E=x:T.sibling=x,T=x);return Gt&&Da(p,M),E}for(x=i(p,x);M<S.length;M++)D=h(x,p,M,S[M],y),D!==null&&(n&&D.alternate!==null&&x.delete(D.key===null?M:D.key),g=s(D,g,M),T===null?E=D:T.sibling=D,T=D);return n&&x.forEach(function(L){return e(p,L)}),Gt&&Da(p,M),E}function v(p,g,S,y){var E=$l(S);if(typeof E!="function")throw Error(ge(150));if(S=E.call(S),S==null)throw Error(ge(151));for(var T=E=null,x=g,M=g=0,D=null,C=S.next();x!==null&&!C.done;M++,C=S.next()){x.index>M?(D=x,x=null):D=x.sibling;var L=f(p,x,C.value,y);if(L===null){x===null&&(x=D);break}n&&x&&L.alternate===null&&e(p,x),g=s(L,g,M),T===null?E=L:T.sibling=L,T=L,x=D}if(C.done)return t(p,x),Gt&&Da(p,M),E;if(x===null){for(;!C.done;M++,C=S.next())C=d(p,C.value,y),C!==null&&(g=s(C,g,M),T===null?E=C:T.sibling=C,T=C);return Gt&&Da(p,M),E}for(x=i(p,x);!C.done;M++,C=S.next())C=h(x,p,M,C.value,y),C!==null&&(n&&C.alternate!==null&&x.delete(C.key===null?M:C.key),g=s(C,g,M),T===null?E=C:T.sibling=C,T=C);return n&&x.forEach(function(U){return e(p,U)}),Gt&&Da(p,M),E}function _(p,g,S,y){if(typeof S=="object"&&S!==null&&S.type===Bo&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Wc:e:{for(var E=S.key,T=g;T!==null;){if(T.key===E){if(E=S.type,E===Bo){if(T.tag===7){t(p,T.sibling),g=r(T,S.props.children),g.return=p,p=g;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Os&&Vv(E)===T.type){t(p,T.sibling),g=r(T,S.props),g.ref=Jl(p,T,S),g.return=p,p=g;break e}t(p,T);break}else e(p,T);T=T.sibling}S.type===Bo?(g=Ga(S.props.children,p.mode,y,S.key),g.return=p,p=g):(y=ld(S.type,S.key,S.props,null,p.mode,y),y.ref=Jl(p,g,S),y.return=p,p=y)}return a(p);case ko:e:{for(T=S.key;g!==null;){if(g.key===T)if(g.tag===4&&g.stateNode.containerInfo===S.containerInfo&&g.stateNode.implementation===S.implementation){t(p,g.sibling),g=r(g,S.children||[]),g.return=p,p=g;break e}else{t(p,g);break}else e(p,g);g=g.sibling}g=dp(S,p.mode,y),g.return=p,p=g}return a(p);case Os:return T=S._init,_(p,g,T(S._payload),y)}if(pu(S))return m(p,g,S,y);if($l(S))return v(p,g,S,y);tf(p,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,g!==null&&g.tag===6?(t(p,g.sibling),g=r(g,S),g.return=p,p=g):(t(p,g),g=fp(S,p.mode,y),g.return=p,p=g),a(p)):t(p,g)}return _}var Sl=yM(!0),MM=yM(!1),Bd=Sa(null),zd=null,Yo=null,I_=null;function U_(){I_=Yo=zd=null}function O_(n){var e=Bd.current;Bt(Bd),n._currentValue=e}function Im(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function rl(n,e){zd=n,I_=Yo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(vi=!0),n.firstContext=null)}function gr(n){var e=n._currentValue;if(I_!==n)if(n={context:n,memoizedValue:e,next:null},Yo===null){if(zd===null)throw Error(ge(308));Yo=n,zd.dependencies={lanes:0,firstContext:n}}else Yo=Yo.next=n;return e}var Fa=null;function F_(n){Fa===null?Fa=[n]:Fa.push(n)}function EM(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,F_(e)):(t.next=r.next,r.next=t),e.interleaved=t,Ms(n,i)}function Ms(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Fs=!1;function k_(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function TM(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ms(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function ta(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,yt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ms(n,t)}return r=i.interleaved,r===null?(e.next=e,F_(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ms(n,t)}function nd(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,E_(n,t)}}function Wv(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Hd(n,e,t,i){var r=n.updateQueue;Fs=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var c=n.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==a&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;a=0,c=u=l=null,o=s;do{var f=o.lane,h=o.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:h,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=n,v=o;switch(f=e,h=t,v.tag){case 1:if(m=v.payload,typeof m=="function"){d=m.call(h,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=v.payload,f=typeof m=="function"?m.call(h,d,f):m,f==null)break e;d=Qt({},d,f);break e;case 2:Fs=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else h={eventTime:h,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=h,l=d):c=c.next=h,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);eo|=a,n.lanes=a,n.memoizedState=d}}function Xv(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ge(191,r));r.call(i)}}}var Fc={},qr=Sa(Fc),sc=Sa(Fc),ac=Sa(Fc);function ka(n){if(n===Fc)throw Error(ge(174));return n}function B_(n,e){switch(Ft(ac,e),Ft(sc,n),Ft(qr,Fc),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:pm(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=pm(e,n)}Bt(qr),Ft(qr,e)}function yl(){Bt(qr),Bt(sc),Bt(ac)}function wM(n){ka(ac.current);var e=ka(qr.current),t=pm(e,n.type);e!==t&&(Ft(sc,n),Ft(qr,t))}function z_(n){sc.current===n&&(Bt(qr),Bt(sc))}var jt=Sa(0);function Gd(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sp=[];function H_(){for(var n=0;n<sp.length;n++)sp[n]._workInProgressVersionPrimary=null;sp.length=0}var id=As.ReactCurrentDispatcher,ap=As.ReactCurrentBatchConfig,Ja=0,Kt=null,xn=null,Cn=null,Vd=!1,Lu=!1,oc=0,LA=0;function Hn(){throw Error(ge(321))}function G_(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Nr(n[t],e[t]))return!1;return!0}function V_(n,e,t,i,r,s){if(Ja=s,Kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,id.current=n===null||n.memoizedState===null?OA:FA,n=t(i,r),Lu){s=0;do{if(Lu=!1,oc=0,25<=s)throw Error(ge(301));s+=1,Cn=xn=null,e.updateQueue=null,id.current=kA,n=t(i,r)}while(Lu)}if(id.current=Wd,e=xn!==null&&xn.next!==null,Ja=0,Cn=xn=Kt=null,Vd=!1,e)throw Error(ge(300));return n}function W_(){var n=oc!==0;return oc=0,n}function kr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?Kt.memoizedState=Cn=n:Cn=Cn.next=n,Cn}function _r(){if(xn===null){var n=Kt.alternate;n=n!==null?n.memoizedState:null}else n=xn.next;var e=Cn===null?Kt.memoizedState:Cn.next;if(e!==null)Cn=e,xn=n;else{if(n===null)throw Error(ge(310));xn=n,n={memoizedState:xn.memoizedState,baseState:xn.baseState,baseQueue:xn.baseQueue,queue:xn.queue,next:null},Cn===null?Kt.memoizedState=Cn=n:Cn=Cn.next=n}return Cn}function lc(n,e){return typeof e=="function"?e(n):e}function op(n){var e=_r(),t=e.queue;if(t===null)throw Error(ge(311));t.lastRenderedReducer=n;var i=xn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var c=u.lane;if((Ja&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=d,a=i):l=l.next=d,Kt.lanes|=c,eo|=c}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,Nr(i,e.memoizedState)||(vi=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Kt.lanes|=s,eo|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function lp(n){var e=_r(),t=e.queue;if(t===null)throw Error(ge(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);Nr(s,e.memoizedState)||(vi=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function AM(){}function RM(n,e){var t=Kt,i=_r(),r=e(),s=!Nr(i.memoizedState,r);if(s&&(i.memoizedState=r,vi=!0),i=i.queue,X_(PM.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Cn!==null&&Cn.memoizedState.tag&1){if(t.flags|=2048,uc(9,bM.bind(null,t,i,r,e),void 0,null),bn===null)throw Error(ge(349));Ja&30||CM(t,e,r)}return r}function CM(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Kt.updateQueue,e===null?(e={lastEffect:null,stores:null},Kt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function bM(n,e,t,i){e.value=t,e.getSnapshot=i,DM(e)&&LM(n)}function PM(n,e,t){return t(function(){DM(e)&&LM(n)})}function DM(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Nr(n,t)}catch{return!0}}function LM(n){var e=Ms(n,1);e!==null&&Dr(e,n,1,-1)}function jv(n){var e=kr();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:lc,lastRenderedState:n},e.queue=n,n=n.dispatch=UA.bind(null,Kt,n),[e.memoizedState,n]}function uc(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Kt.updateQueue,e===null?(e={lastEffect:null,stores:null},Kt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function NM(){return _r().memoizedState}function rd(n,e,t,i){var r=kr();Kt.flags|=n,r.memoizedState=uc(1|e,t,void 0,i===void 0?null:i)}function wh(n,e,t,i){var r=_r();i=i===void 0?null:i;var s=void 0;if(xn!==null){var a=xn.memoizedState;if(s=a.destroy,i!==null&&G_(i,a.deps)){r.memoizedState=uc(e,t,s,i);return}}Kt.flags|=n,r.memoizedState=uc(1|e,t,s,i)}function Yv(n,e){return rd(8390656,8,n,e)}function X_(n,e){return wh(2048,8,n,e)}function IM(n,e){return wh(4,2,n,e)}function UM(n,e){return wh(4,4,n,e)}function OM(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function FM(n,e,t){return t=t!=null?t.concat([n]):null,wh(4,4,OM.bind(null,e,n),t)}function j_(){}function kM(n,e){var t=_r();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&G_(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function BM(n,e){var t=_r();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&G_(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function zM(n,e,t){return Ja&21?(Nr(t,e)||(t=Xy(),Kt.lanes|=t,eo|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,vi=!0),n.memoizedState=t)}function NA(n,e){var t=bt;bt=t!==0&&4>t?t:4,n(!0);var i=ap.transition;ap.transition={};try{n(!1),e()}finally{bt=t,ap.transition=i}}function HM(){return _r().memoizedState}function IA(n,e,t){var i=ia(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},GM(n))VM(e,t);else if(t=EM(n,e,t,i),t!==null){var r=fi();Dr(t,n,i,r),WM(t,e,i)}}function UA(n,e,t){var i=ia(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(GM(n))VM(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,Nr(o,a)){var l=e.interleaved;l===null?(r.next=r,F_(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=EM(n,e,r,i),t!==null&&(r=fi(),Dr(t,n,i,r),WM(t,e,i))}}function GM(n){var e=n.alternate;return n===Kt||e!==null&&e===Kt}function VM(n,e){Lu=Vd=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function WM(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,E_(n,t)}}var Wd={readContext:gr,useCallback:Hn,useContext:Hn,useEffect:Hn,useImperativeHandle:Hn,useInsertionEffect:Hn,useLayoutEffect:Hn,useMemo:Hn,useReducer:Hn,useRef:Hn,useState:Hn,useDebugValue:Hn,useDeferredValue:Hn,useTransition:Hn,useMutableSource:Hn,useSyncExternalStore:Hn,useId:Hn,unstable_isNewReconciler:!1},OA={readContext:gr,useCallback:function(n,e){return kr().memoizedState=[n,e===void 0?null:e],n},useContext:gr,useEffect:Yv,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,rd(4194308,4,OM.bind(null,e,n),t)},useLayoutEffect:function(n,e){return rd(4194308,4,n,e)},useInsertionEffect:function(n,e){return rd(4,2,n,e)},useMemo:function(n,e){var t=kr();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=kr();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=IA.bind(null,Kt,n),[i.memoizedState,n]},useRef:function(n){var e=kr();return n={current:n},e.memoizedState=n},useState:jv,useDebugValue:j_,useDeferredValue:function(n){return kr().memoizedState=n},useTransition:function(){var n=jv(!1),e=n[0];return n=NA.bind(null,n[1]),kr().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Kt,r=kr();if(Gt){if(t===void 0)throw Error(ge(407));t=t()}else{if(t=e(),bn===null)throw Error(ge(349));Ja&30||CM(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Yv(PM.bind(null,i,s,n),[n]),i.flags|=2048,uc(9,bM.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=kr(),e=bn.identifierPrefix;if(Gt){var t=ds,i=fs;t=(i&~(1<<32-Pr(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=oc++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=LA++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},FA={readContext:gr,useCallback:kM,useContext:gr,useEffect:X_,useImperativeHandle:FM,useInsertionEffect:IM,useLayoutEffect:UM,useMemo:BM,useReducer:op,useRef:NM,useState:function(){return op(lc)},useDebugValue:j_,useDeferredValue:function(n){var e=_r();return zM(e,xn.memoizedState,n)},useTransition:function(){var n=op(lc)[0],e=_r().memoizedState;return[n,e]},useMutableSource:AM,useSyncExternalStore:RM,useId:HM,unstable_isNewReconciler:!1},kA={readContext:gr,useCallback:kM,useContext:gr,useEffect:X_,useImperativeHandle:FM,useInsertionEffect:IM,useLayoutEffect:UM,useMemo:BM,useReducer:lp,useRef:NM,useState:function(){return lp(lc)},useDebugValue:j_,useDeferredValue:function(n){var e=_r();return xn===null?e.memoizedState=n:zM(e,xn.memoizedState,n)},useTransition:function(){var n=lp(lc)[0],e=_r().memoizedState;return[n,e]},useMutableSource:AM,useSyncExternalStore:RM,useId:HM,unstable_isNewReconciler:!1};function Tr(n,e){if(n&&n.defaultProps){e=Qt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Um(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Qt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Ah={isMounted:function(n){return(n=n._reactInternals)?co(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=fi(),r=ia(n),s=ms(i,r);s.payload=e,t!=null&&(s.callback=t),e=ta(n,s,r),e!==null&&(Dr(e,n,r,i),nd(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=fi(),r=ia(n),s=ms(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=ta(n,s,r),e!==null&&(Dr(e,n,r,i),nd(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=fi(),i=ia(n),r=ms(t,i);r.tag=2,e!=null&&(r.callback=e),e=ta(n,r,i),e!==null&&(Dr(e,n,i,t),nd(e,n,i))}};function $v(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!tc(t,i)||!tc(r,s):!0}function XM(n,e,t){var i=!1,r=da,s=e.contextType;return typeof s=="object"&&s!==null?s=gr(s):(r=yi(e)?Za:ei.current,i=e.contextTypes,s=(i=i!=null)?vl(n,r):da),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ah,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function qv(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Ah.enqueueReplaceState(e,e.state,null)}function Om(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},k_(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=gr(s):(s=yi(e)?Za:ei.current,r.context=vl(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Um(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ah.enqueueReplaceState(r,r.state,null),Hd(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Ml(n,e){try{var t="",i=e;do t+=dw(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function up(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Fm(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var BA=typeof WeakMap=="function"?WeakMap:Map;function jM(n,e,t){t=ms(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){jd||(jd=!0,Ym=i),Fm(n,e)},t}function YM(n,e,t){t=ms(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Fm(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Fm(n,e),typeof i!="function"&&(na===null?na=new Set([this]):na.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function Kv(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new BA;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=JA.bind(null,n,e,t),e.then(n,n))}function Zv(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Qv(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=ms(-1,1),e.tag=2,ta(t,e,1))),t.lanes|=1),n)}var zA=As.ReactCurrentOwner,vi=!1;function ai(n,e,t,i){e.child=n===null?MM(e,null,t,i):Sl(e,n.child,t,i)}function Jv(n,e,t,i,r){t=t.render;var s=e.ref;return rl(e,r),i=V_(n,e,t,i,s,r),t=W_(),n!==null&&!vi?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Es(n,e,r)):(Gt&&t&&D_(e),e.flags|=1,ai(n,e,i,r),e.child)}function ex(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!e0(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,$M(n,e,s,i,r)):(n=ld(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:tc,t(a,i)&&n.ref===e.ref)return Es(n,e,r)}return e.flags|=1,n=ra(s,i),n.ref=e.ref,n.return=e,e.child=n}function $M(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(tc(s,i)&&n.ref===e.ref)if(vi=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(vi=!0);else return e.lanes=n.lanes,Es(n,e,r)}return km(n,e,t,i,r)}function qM(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(qo,Fi),Fi|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Ft(qo,Fi),Fi|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Ft(qo,Fi),Fi|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Ft(qo,Fi),Fi|=i;return ai(n,e,r,t),e.child}function KM(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function km(n,e,t,i,r){var s=yi(t)?Za:ei.current;return s=vl(e,s),rl(e,r),t=V_(n,e,t,i,s,r),i=W_(),n!==null&&!vi?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Es(n,e,r)):(Gt&&i&&D_(e),e.flags|=1,ai(n,e,t,r),e.child)}function tx(n,e,t,i,r){if(yi(t)){var s=!0;Od(e)}else s=!1;if(rl(e,r),e.stateNode===null)sd(n,e),XM(e,t,i),Om(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=t.contextType;typeof u=="object"&&u!==null?u=gr(u):(u=yi(t)?Za:ei.current,u=vl(e,u));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&qv(e,a,i,u),Fs=!1;var f=e.memoizedState;a.state=f,Hd(e,i,a,r),l=e.memoizedState,o!==i||f!==l||Si.current||Fs?(typeof c=="function"&&(Um(e,t,c,i),l=e.memoizedState),(o=Fs||$v(e,t,o,i,f,l,u))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,TM(n,e),o=e.memoizedProps,u=e.type===e.elementType?o:Tr(e.type,o),a.props=u,d=e.pendingProps,f=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=gr(l):(l=yi(t)?Za:ei.current,l=vl(e,l));var h=t.getDerivedStateFromProps;(c=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||f!==l)&&qv(e,a,i,l),Fs=!1,f=e.memoizedState,a.state=f,Hd(e,i,a,r);var m=e.memoizedState;o!==d||f!==m||Si.current||Fs?(typeof h=="function"&&(Um(e,t,h,i),m=e.memoizedState),(u=Fs||$v(e,t,u,i,f,m,l)||!1)?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Bm(n,e,t,i,s,r)}function Bm(n,e,t,i,r,s){KM(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&zv(e,t,!1),Es(n,e,s);i=e.stateNode,zA.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=Sl(e,n.child,null,s),e.child=Sl(e,null,o,s)):ai(n,e,o,s),e.memoizedState=i.state,r&&zv(e,t,!0),e.child}function ZM(n){var e=n.stateNode;e.pendingContext?Bv(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Bv(n,e.context,!1),B_(n,e.containerInfo)}function nx(n,e,t,i,r){return xl(),N_(r),e.flags|=256,ai(n,e,t,i),e.child}var zm={dehydrated:null,treeContext:null,retryLane:0};function Hm(n){return{baseLanes:n,cachePool:null,transitions:null}}function QM(n,e,t){var i=e.pendingProps,r=jt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Ft(jt,r&1),n===null)return Nm(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=bh(a,i,0,null),n=Ga(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Hm(t),e.memoizedState=zm,n):Y_(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return HA(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ra(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=ra(o,s):(s=Ga(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?Hm(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=zm,i}return s=n.child,n=s.sibling,i=ra(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Y_(n,e){return e=bh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function nf(n,e,t,i){return i!==null&&N_(i),Sl(e,n.child,null,t),n=Y_(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function HA(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=up(Error(ge(422))),nf(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=bh({mode:"visible",children:i.children},r,0,null),s=Ga(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Sl(e,n.child,null,a),e.child.memoizedState=Hm(a),e.memoizedState=zm,s);if(!(e.mode&1))return nf(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ge(419)),i=up(s,i,void 0),nf(n,e,a,i)}if(o=(a&n.childLanes)!==0,vi||o){if(i=bn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ms(n,r),Dr(i,n,r,-1))}return J_(),i=up(Error(ge(421))),nf(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=eR.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Wi=ea(r.nextSibling),$i=e,Gt=!0,Ar=null,n!==null&&(sr[ar++]=fs,sr[ar++]=ds,sr[ar++]=Qa,fs=n.id,ds=n.overflow,Qa=e),e=Y_(e,i.children),e.flags|=4096,e)}function ix(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Im(n.return,e,t)}function cp(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function JM(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(ai(n,e,i.children,t),i=jt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&ix(n,t,e);else if(n.tag===19)ix(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Ft(jt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Gd(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),cp(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Gd(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}cp(e,!0,t,null,s);break;case"together":cp(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function sd(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Es(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),eo|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ge(153));if(e.child!==null){for(n=e.child,t=ra(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ra(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function GA(n,e,t){switch(e.tag){case 3:ZM(e),xl();break;case 5:wM(e);break;case 1:yi(e.type)&&Od(e);break;case 4:B_(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ft(Bd,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ft(jt,jt.current&1),e.flags|=128,null):t&e.child.childLanes?QM(n,e,t):(Ft(jt,jt.current&1),n=Es(n,e,t),n!==null?n.sibling:null);Ft(jt,jt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return JM(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ft(jt,jt.current),i)break;return null;case 22:case 23:return e.lanes=0,qM(n,e,t)}return Es(n,e,t)}var eE,Gm,tE,nE;eE=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Gm=function(){};tE=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ka(qr.current);var s=null;switch(t){case"input":r=cm(n,r),i=cm(n,i),s=[];break;case"select":r=Qt({},r,{value:void 0}),i=Qt({},i,{value:void 0}),s=[];break;case"textarea":r=hm(n,r),i=hm(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Id)}mm(t,i);var a;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&($u.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&($u.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&kt("scroll",n),s||o===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};nE=function(n,e,t,i){t!==i&&(e.flags|=4)};function eu(n,e){if(!Gt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Gn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function VA(n,e,t){var i=e.pendingProps;switch(L_(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gn(e),null;case 1:return yi(e.type)&&Ud(),Gn(e),null;case 3:return i=e.stateNode,yl(),Bt(Si),Bt(ei),H_(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(ef(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ar!==null&&(Km(Ar),Ar=null))),Gm(n,e),Gn(e),null;case 5:z_(e);var r=ka(ac.current);if(t=e.type,n!==null&&e.stateNode!=null)tE(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ge(166));return Gn(e),null}if(n=ka(qr.current),ef(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Gr]=e,i[rc]=s,n=(e.mode&1)!==0,t){case"dialog":kt("cancel",i),kt("close",i);break;case"iframe":case"object":case"embed":kt("load",i);break;case"video":case"audio":for(r=0;r<gu.length;r++)kt(gu[r],i);break;case"source":kt("error",i);break;case"img":case"image":case"link":kt("error",i),kt("load",i);break;case"details":kt("toggle",i);break;case"input":dv(i,s),kt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},kt("invalid",i);break;case"textarea":pv(i,s),kt("invalid",i)}mm(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Jc(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Jc(i.textContent,o,n),r=["children",""+o]):$u.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&kt("scroll",i)}switch(t){case"input":Xc(i),hv(i,s,!0);break;case"textarea":Xc(i),mv(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Id)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Py(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[Gr]=e,n[rc]=i,eE(n,e,!1,!1),e.stateNode=n;e:{switch(a=gm(t,i),t){case"dialog":kt("cancel",n),kt("close",n),r=i;break;case"iframe":case"object":case"embed":kt("load",n),r=i;break;case"video":case"audio":for(r=0;r<gu.length;r++)kt(gu[r],n);r=i;break;case"source":kt("error",n),r=i;break;case"img":case"image":case"link":kt("error",n),kt("load",n),r=i;break;case"details":kt("toggle",n),r=i;break;case"input":dv(n,i),r=cm(n,i),kt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Qt({},i,{value:void 0}),kt("invalid",n);break;case"textarea":pv(n,i),r=hm(n,i),kt("invalid",n);break;default:r=i}mm(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Ny(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Dy(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&qu(n,l):typeof l=="number"&&qu(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&($u.hasOwnProperty(s)?l!=null&&s==="onScroll"&&kt("scroll",n):l!=null&&__(n,s,l,a))}switch(t){case"input":Xc(n),hv(n,i,!1);break;case"textarea":Xc(n),mv(n);break;case"option":i.value!=null&&n.setAttribute("value",""+fa(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?el(n,!!i.multiple,s,!1):i.defaultValue!=null&&el(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Id)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Gn(e),null;case 6:if(n&&e.stateNode!=null)nE(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ge(166));if(t=ka(ac.current),ka(qr.current),ef(e)){if(i=e.stateNode,t=e.memoizedProps,i[Gr]=e,(s=i.nodeValue!==t)&&(n=$i,n!==null))switch(n.tag){case 3:Jc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Jc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Gr]=e,e.stateNode=i}return Gn(e),null;case 13:if(Bt(jt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Gt&&Wi!==null&&e.mode&1&&!(e.flags&128))SM(),xl(),e.flags|=98560,s=!1;else if(s=ef(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ge(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ge(317));s[Gr]=e}else xl(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Gn(e),s=!1}else Ar!==null&&(Km(Ar),Ar=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||jt.current&1?yn===0&&(yn=3):J_())),e.updateQueue!==null&&(e.flags|=4),Gn(e),null);case 4:return yl(),Gm(n,e),n===null&&nc(e.stateNode.containerInfo),Gn(e),null;case 10:return O_(e.type._context),Gn(e),null;case 17:return yi(e.type)&&Ud(),Gn(e),null;case 19:if(Bt(jt),s=e.memoizedState,s===null)return Gn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)eu(s,!1);else{if(yn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=Gd(n),a!==null){for(e.flags|=128,eu(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Ft(jt,jt.current&1|2),e.child}n=n.sibling}s.tail!==null&&sn()>El&&(e.flags|=128,i=!0,eu(s,!1),e.lanes=4194304)}else{if(!i)if(n=Gd(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),eu(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Gt)return Gn(e),null}else 2*sn()-s.renderingStartTime>El&&t!==1073741824&&(e.flags|=128,i=!0,eu(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=sn(),e.sibling=null,t=jt.current,Ft(jt,i?t&1|2:t&1),e):(Gn(e),null);case 22:case 23:return Q_(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Fi&1073741824&&(Gn(e),e.subtreeFlags&6&&(e.flags|=8192)):Gn(e),null;case 24:return null;case 25:return null}throw Error(ge(156,e.tag))}function WA(n,e){switch(L_(e),e.tag){case 1:return yi(e.type)&&Ud(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return yl(),Bt(Si),Bt(ei),H_(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return z_(e),null;case 13:if(Bt(jt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ge(340));xl()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Bt(jt),null;case 4:return yl(),null;case 10:return O_(e.type._context),null;case 22:case 23:return Q_(),null;case 24:return null;default:return null}}var rf=!1,Yn=!1,XA=typeof WeakSet=="function"?WeakSet:Set,Le=null;function $o(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){tn(n,e,i)}else t.current=null}function Vm(n,e,t){try{t()}catch(i){tn(n,e,i)}}var rx=!1;function jA(n,e){if(Am=Dd,n=oM(),P_(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,u=0,c=0,d=n,f=null;t:for(;;){for(var h;d!==t||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(l=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(h=d.firstChild)!==null;)f=d,d=h;for(;;){if(d===n)break t;if(f===t&&++u===r&&(o=a),f===s&&++c===i&&(l=a),(h=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=h}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Rm={focusedElem:n,selectionRange:t},Dd=!1,Le=e;Le!==null;)if(e=Le,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Le=n;else for(;Le!==null;){e=Le;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var v=m.memoizedProps,_=m.memoizedState,p=e.stateNode,g=p.getSnapshotBeforeUpdate(e.elementType===e.type?v:Tr(e.type,v),_);p.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ge(163))}}catch(y){tn(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Le=n;break}Le=e.return}return m=rx,rx=!1,m}function Nu(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Vm(e,t,s)}r=r.next}while(r!==i)}}function Rh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Wm(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function iE(n){var e=n.alternate;e!==null&&(n.alternate=null,iE(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Gr],delete e[rc],delete e[Pm],delete e[CA],delete e[bA])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function rE(n){return n.tag===5||n.tag===3||n.tag===4}function sx(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||rE(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Xm(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Id));else if(i!==4&&(n=n.child,n!==null))for(Xm(n,e,t),n=n.sibling;n!==null;)Xm(n,e,t),n=n.sibling}function jm(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(jm(n,e,t),n=n.sibling;n!==null;)jm(n,e,t),n=n.sibling}var Ln=null,wr=!1;function bs(n,e,t){for(t=t.child;t!==null;)sE(n,e,t),t=t.sibling}function sE(n,e,t){if($r&&typeof $r.onCommitFiberUnmount=="function")try{$r.onCommitFiberUnmount(xh,t)}catch{}switch(t.tag){case 5:Yn||$o(t,e);case 6:var i=Ln,r=wr;Ln=null,bs(n,e,t),Ln=i,wr=r,Ln!==null&&(wr?(n=Ln,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Ln.removeChild(t.stateNode));break;case 18:Ln!==null&&(wr?(n=Ln,t=t.stateNode,n.nodeType===8?ip(n.parentNode,t):n.nodeType===1&&ip(n,t),Ju(n)):ip(Ln,t.stateNode));break;case 4:i=Ln,r=wr,Ln=t.stateNode.containerInfo,wr=!0,bs(n,e,t),Ln=i,wr=r;break;case 0:case 11:case 14:case 15:if(!Yn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Vm(t,e,a),r=r.next}while(r!==i)}bs(n,e,t);break;case 1:if(!Yn&&($o(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){tn(t,e,o)}bs(n,e,t);break;case 21:bs(n,e,t);break;case 22:t.mode&1?(Yn=(i=Yn)||t.memoizedState!==null,bs(n,e,t),Yn=i):bs(n,e,t);break;default:bs(n,e,t)}}function ax(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new XA),e.forEach(function(i){var r=tR.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function xr(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Ln=o.stateNode,wr=!1;break e;case 3:Ln=o.stateNode.containerInfo,wr=!0;break e;case 4:Ln=o.stateNode.containerInfo,wr=!0;break e}o=o.return}if(Ln===null)throw Error(ge(160));sE(s,a,r),Ln=null,wr=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){tn(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)aE(e,n),e=e.sibling}function aE(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(xr(e,n),Ir(n),i&4){try{Nu(3,n,n.return),Rh(3,n)}catch(v){tn(n,n.return,v)}try{Nu(5,n,n.return)}catch(v){tn(n,n.return,v)}}break;case 1:xr(e,n),Ir(n),i&512&&t!==null&&$o(t,t.return);break;case 5:if(xr(e,n),Ir(n),i&512&&t!==null&&$o(t,t.return),n.flags&32){var r=n.stateNode;try{qu(r,"")}catch(v){tn(n,n.return,v)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Cy(r,s),gm(o,a);var u=gm(o,s);for(a=0;a<l.length;a+=2){var c=l[a],d=l[a+1];c==="style"?Ny(r,d):c==="dangerouslySetInnerHTML"?Dy(r,d):c==="children"?qu(r,d):__(r,c,d,u)}switch(o){case"input":fm(r,s);break;case"textarea":by(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var h=s.value;h!=null?el(r,!!s.multiple,h,!1):f!==!!s.multiple&&(s.defaultValue!=null?el(r,!!s.multiple,s.defaultValue,!0):el(r,!!s.multiple,s.multiple?[]:"",!1))}r[rc]=s}catch(v){tn(n,n.return,v)}}break;case 6:if(xr(e,n),Ir(n),i&4){if(n.stateNode===null)throw Error(ge(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(v){tn(n,n.return,v)}}break;case 3:if(xr(e,n),Ir(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ju(e.containerInfo)}catch(v){tn(n,n.return,v)}break;case 4:xr(e,n),Ir(n);break;case 13:xr(e,n),Ir(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(K_=sn())),i&4&&ax(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Yn=(u=Yn)||c,xr(e,n),Yn=u):xr(e,n),Ir(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Le=n,c=n.child;c!==null;){for(d=Le=c;Le!==null;){switch(f=Le,h=f.child,f.tag){case 0:case 11:case 14:case 15:Nu(4,f,f.return);break;case 1:$o(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(v){tn(i,t,v)}}break;case 5:$o(f,f.return);break;case 22:if(f.memoizedState!==null){lx(d);continue}}h!==null?(h.return=f,Le=h):lx(d)}c=c.sibling}e:for(c=null,d=n;;){if(d.tag===5){if(c===null){c=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Ly("display",a))}catch(v){tn(n,n.return,v)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(v){tn(n,n.return,v)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:xr(e,n),Ir(n),i&4&&ax(n);break;case 21:break;default:xr(e,n),Ir(n)}}function Ir(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(rE(t)){var i=t;break e}t=t.return}throw Error(ge(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(qu(r,""),i.flags&=-33);var s=sx(n);jm(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=sx(n);Xm(n,o,a);break;default:throw Error(ge(161))}}catch(l){tn(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function YA(n,e,t){Le=n,oE(n)}function oE(n,e,t){for(var i=(n.mode&1)!==0;Le!==null;){var r=Le,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||rf;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Yn;o=rf;var u=Yn;if(rf=a,(Yn=l)&&!u)for(Le=r;Le!==null;)a=Le,l=a.child,a.tag===22&&a.memoizedState!==null?ux(r):l!==null?(l.return=a,Le=l):ux(r);for(;s!==null;)Le=s,oE(s),s=s.sibling;Le=r,rf=o,Yn=u}ox(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Le=s):ox(n)}}function ox(n){for(;Le!==null;){var e=Le;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Yn||Rh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Yn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Tr(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Xv(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Xv(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&Ju(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ge(163))}Yn||e.flags&512&&Wm(e)}catch(f){tn(e,e.return,f)}}if(e===n){Le=null;break}if(t=e.sibling,t!==null){t.return=e.return,Le=t;break}Le=e.return}}function lx(n){for(;Le!==null;){var e=Le;if(e===n){Le=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Le=t;break}Le=e.return}}function ux(n){for(;Le!==null;){var e=Le;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Rh(4,e)}catch(l){tn(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){tn(e,r,l)}}var s=e.return;try{Wm(e)}catch(l){tn(e,s,l)}break;case 5:var a=e.return;try{Wm(e)}catch(l){tn(e,a,l)}}}catch(l){tn(e,e.return,l)}if(e===n){Le=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Le=o;break}Le=e.return}}var $A=Math.ceil,Xd=As.ReactCurrentDispatcher,$_=As.ReactCurrentOwner,pr=As.ReactCurrentBatchConfig,yt=0,bn=null,pn=null,Un=0,Fi=0,qo=Sa(0),yn=0,cc=null,eo=0,Ch=0,q_=0,Iu=null,mi=null,K_=0,El=1/0,ss=null,jd=!1,Ym=null,na=null,sf=!1,Vs=null,Yd=0,Uu=0,$m=null,ad=-1,od=0;function fi(){return yt&6?sn():ad!==-1?ad:ad=sn()}function ia(n){return n.mode&1?yt&2&&Un!==0?Un&-Un:DA.transition!==null?(od===0&&(od=Xy()),od):(n=bt,n!==0||(n=window.event,n=n===void 0?16:Qy(n.type)),n):1}function Dr(n,e,t,i){if(50<Uu)throw Uu=0,$m=null,Error(ge(185));Ic(n,t,i),(!(yt&2)||n!==bn)&&(n===bn&&(!(yt&2)&&(Ch|=t),yn===4&&zs(n,Un)),Mi(n,i),t===1&&yt===0&&!(e.mode&1)&&(El=sn()+500,Th&&ya()))}function Mi(n,e){var t=n.callbackNode;Dw(n,e);var i=Pd(n,n===bn?Un:0);if(i===0)t!==null&&vv(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&vv(t),e===1)n.tag===0?PA(cx.bind(null,n)):_M(cx.bind(null,n)),AA(function(){!(yt&6)&&ya()}),t=null;else{switch(jy(i)){case 1:t=M_;break;case 4:t=Vy;break;case 16:t=bd;break;case 536870912:t=Wy;break;default:t=bd}t=mE(t,lE.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function lE(n,e){if(ad=-1,od=0,yt&6)throw Error(ge(327));var t=n.callbackNode;if(sl()&&n.callbackNode!==t)return null;var i=Pd(n,n===bn?Un:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=$d(n,i);else{e=i;var r=yt;yt|=2;var s=cE();(bn!==n||Un!==e)&&(ss=null,El=sn()+500,Ha(n,e));do try{ZA();break}catch(o){uE(n,o)}while(!0);U_(),Xd.current=s,yt=r,pn!==null?e=0:(bn=null,Un=0,e=yn)}if(e!==0){if(e===2&&(r=ym(n),r!==0&&(i=r,e=qm(n,r))),e===1)throw t=cc,Ha(n,0),zs(n,i),Mi(n,sn()),t;if(e===6)zs(n,i);else{if(r=n.current.alternate,!(i&30)&&!qA(r)&&(e=$d(n,i),e===2&&(s=ym(n),s!==0&&(i=s,e=qm(n,s))),e===1))throw t=cc,Ha(n,0),zs(n,i),Mi(n,sn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ge(345));case 2:La(n,mi,ss);break;case 3:if(zs(n,i),(i&130023424)===i&&(e=K_+500-sn(),10<e)){if(Pd(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){fi(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=bm(La.bind(null,n,mi,ss),e);break}La(n,mi,ss);break;case 4:if(zs(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Pr(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=sn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*$A(i/1960))-i,10<i){n.timeoutHandle=bm(La.bind(null,n,mi,ss),i);break}La(n,mi,ss);break;case 5:La(n,mi,ss);break;default:throw Error(ge(329))}}}return Mi(n,sn()),n.callbackNode===t?lE.bind(null,n):null}function qm(n,e){var t=Iu;return n.current.memoizedState.isDehydrated&&(Ha(n,e).flags|=256),n=$d(n,e),n!==2&&(e=mi,mi=t,e!==null&&Km(e)),n}function Km(n){mi===null?mi=n:mi.push.apply(mi,n)}function qA(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Nr(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function zs(n,e){for(e&=~q_,e&=~Ch,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Pr(e),i=1<<t;n[t]=-1,e&=~i}}function cx(n){if(yt&6)throw Error(ge(327));sl();var e=Pd(n,0);if(!(e&1))return Mi(n,sn()),null;var t=$d(n,e);if(n.tag!==0&&t===2){var i=ym(n);i!==0&&(e=i,t=qm(n,i))}if(t===1)throw t=cc,Ha(n,0),zs(n,e),Mi(n,sn()),t;if(t===6)throw Error(ge(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,La(n,mi,ss),Mi(n,sn()),null}function Z_(n,e){var t=yt;yt|=1;try{return n(e)}finally{yt=t,yt===0&&(El=sn()+500,Th&&ya())}}function to(n){Vs!==null&&Vs.tag===0&&!(yt&6)&&sl();var e=yt;yt|=1;var t=pr.transition,i=bt;try{if(pr.transition=null,bt=1,n)return n()}finally{bt=i,pr.transition=t,yt=e,!(yt&6)&&ya()}}function Q_(){Fi=qo.current,Bt(qo)}function Ha(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,wA(t)),pn!==null)for(t=pn.return;t!==null;){var i=t;switch(L_(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ud();break;case 3:yl(),Bt(Si),Bt(ei),H_();break;case 5:z_(i);break;case 4:yl();break;case 13:Bt(jt);break;case 19:Bt(jt);break;case 10:O_(i.type._context);break;case 22:case 23:Q_()}t=t.return}if(bn=n,pn=n=ra(n.current,null),Un=Fi=e,yn=0,cc=null,q_=Ch=eo=0,mi=Iu=null,Fa!==null){for(e=0;e<Fa.length;e++)if(t=Fa[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}Fa=null}return n}function uE(n,e){do{var t=pn;try{if(U_(),id.current=Wd,Vd){for(var i=Kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Vd=!1}if(Ja=0,Cn=xn=Kt=null,Lu=!1,oc=0,$_.current=null,t===null||t.return===null){yn=1,cc=e,pn=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=Un,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=o,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var h=Zv(a);if(h!==null){h.flags&=-257,Qv(h,a,o,s,e),h.mode&1&&Kv(s,u,e),e=h,l=u;var m=e.updateQueue;if(m===null){var v=new Set;v.add(l),e.updateQueue=v}else m.add(l);break e}else{if(!(e&1)){Kv(s,u,e),J_();break e}l=Error(ge(426))}}else if(Gt&&o.mode&1){var _=Zv(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Qv(_,a,o,s,e),N_(Ml(l,o));break e}}s=l=Ml(l,o),yn!==4&&(yn=2),Iu===null?Iu=[s]:Iu.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=jM(s,l,e);Wv(s,p);break e;case 1:o=l;var g=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(na===null||!na.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=YM(s,o,e);Wv(s,y);break e}}s=s.return}while(s!==null)}dE(t)}catch(E){e=E,pn===t&&t!==null&&(pn=t=t.return);continue}break}while(!0)}function cE(){var n=Xd.current;return Xd.current=Wd,n===null?Wd:n}function J_(){(yn===0||yn===3||yn===2)&&(yn=4),bn===null||!(eo&268435455)&&!(Ch&268435455)||zs(bn,Un)}function $d(n,e){var t=yt;yt|=2;var i=cE();(bn!==n||Un!==e)&&(ss=null,Ha(n,e));do try{KA();break}catch(r){uE(n,r)}while(!0);if(U_(),yt=t,Xd.current=i,pn!==null)throw Error(ge(261));return bn=null,Un=0,yn}function KA(){for(;pn!==null;)fE(pn)}function ZA(){for(;pn!==null&&!Mw();)fE(pn)}function fE(n){var e=pE(n.alternate,n,Fi);n.memoizedProps=n.pendingProps,e===null?dE(n):pn=e,$_.current=null}function dE(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=WA(t,e),t!==null){t.flags&=32767,pn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{yn=6,pn=null;return}}else if(t=VA(t,e,Fi),t!==null){pn=t;return}if(e=e.sibling,e!==null){pn=e;return}pn=e=n}while(e!==null);yn===0&&(yn=5)}function La(n,e,t){var i=bt,r=pr.transition;try{pr.transition=null,bt=1,QA(n,e,t,i)}finally{pr.transition=r,bt=i}return null}function QA(n,e,t,i){do sl();while(Vs!==null);if(yt&6)throw Error(ge(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ge(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(Lw(n,s),n===bn&&(pn=bn=null,Un=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||sf||(sf=!0,mE(bd,function(){return sl(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=pr.transition,pr.transition=null;var a=bt;bt=1;var o=yt;yt|=4,$_.current=null,jA(n,t),aE(t,n),vA(Rm),Dd=!!Am,Rm=Am=null,n.current=t,YA(t),Ew(),yt=o,bt=a,pr.transition=s}else n.current=t;if(sf&&(sf=!1,Vs=n,Yd=r),s=n.pendingLanes,s===0&&(na=null),Aw(t.stateNode),Mi(n,sn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(jd)throw jd=!1,n=Ym,Ym=null,n;return Yd&1&&n.tag!==0&&sl(),s=n.pendingLanes,s&1?n===$m?Uu++:(Uu=0,$m=n):Uu=0,ya(),null}function sl(){if(Vs!==null){var n=jy(Yd),e=pr.transition,t=bt;try{if(pr.transition=null,bt=16>n?16:n,Vs===null)var i=!1;else{if(n=Vs,Vs=null,Yd=0,yt&6)throw Error(ge(331));var r=yt;for(yt|=4,Le=n.current;Le!==null;){var s=Le,a=s.child;if(Le.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(Le=u;Le!==null;){var c=Le;switch(c.tag){case 0:case 11:case 15:Nu(8,c,s)}var d=c.child;if(d!==null)d.return=c,Le=d;else for(;Le!==null;){c=Le;var f=c.sibling,h=c.return;if(iE(c),c===u){Le=null;break}if(f!==null){f.return=h,Le=f;break}Le=h}}}var m=s.alternate;if(m!==null){var v=m.child;if(v!==null){m.child=null;do{var _=v.sibling;v.sibling=null,v=_}while(v!==null)}}Le=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Le=a;else e:for(;Le!==null;){if(s=Le,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Nu(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Le=p;break e}Le=s.return}}var g=n.current;for(Le=g;Le!==null;){a=Le;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,Le=S;else e:for(a=g;Le!==null;){if(o=Le,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Rh(9,o)}}catch(E){tn(o,o.return,E)}if(o===a){Le=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,Le=y;break e}Le=o.return}}if(yt=r,ya(),$r&&typeof $r.onPostCommitFiberRoot=="function")try{$r.onPostCommitFiberRoot(xh,n)}catch{}i=!0}return i}finally{bt=t,pr.transition=e}}return!1}function fx(n,e,t){e=Ml(t,e),e=jM(n,e,1),n=ta(n,e,1),e=fi(),n!==null&&(Ic(n,1,e),Mi(n,e))}function tn(n,e,t){if(n.tag===3)fx(n,n,t);else for(;e!==null;){if(e.tag===3){fx(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(na===null||!na.has(i))){n=Ml(t,n),n=YM(e,n,1),e=ta(e,n,1),n=fi(),e!==null&&(Ic(e,1,n),Mi(e,n));break}}e=e.return}}function JA(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=fi(),n.pingedLanes|=n.suspendedLanes&t,bn===n&&(Un&t)===t&&(yn===4||yn===3&&(Un&130023424)===Un&&500>sn()-K_?Ha(n,0):q_|=t),Mi(n,e)}function hE(n,e){e===0&&(n.mode&1?(e=$c,$c<<=1,!($c&130023424)&&($c=4194304)):e=1);var t=fi();n=Ms(n,e),n!==null&&(Ic(n,e,t),Mi(n,t))}function eR(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),hE(n,t)}function tR(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ge(314))}i!==null&&i.delete(e),hE(n,t)}var pE;pE=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Si.current)vi=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return vi=!1,GA(n,e,t);vi=!!(n.flags&131072)}else vi=!1,Gt&&e.flags&1048576&&vM(e,kd,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;sd(n,e),n=e.pendingProps;var r=vl(e,ei.current);rl(e,t),r=V_(null,e,i,n,r,t);var s=W_();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,yi(i)?(s=!0,Od(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,k_(e),r.updater=Ah,e.stateNode=r,r._reactInternals=e,Om(e,i,n,t),e=Bm(null,e,i,!0,s,t)):(e.tag=0,Gt&&s&&D_(e),ai(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(sd(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=iR(i),n=Tr(i,n),r){case 0:e=km(null,e,i,n,t);break e;case 1:e=tx(null,e,i,n,t);break e;case 11:e=Jv(null,e,i,n,t);break e;case 14:e=ex(null,e,i,Tr(i.type,n),t);break e}throw Error(ge(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Tr(i,r),km(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Tr(i,r),tx(n,e,i,r,t);case 3:e:{if(ZM(e),n===null)throw Error(ge(387));i=e.pendingProps,s=e.memoizedState,r=s.element,TM(n,e),Hd(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ml(Error(ge(423)),e),e=nx(n,e,i,t,r);break e}else if(i!==r){r=Ml(Error(ge(424)),e),e=nx(n,e,i,t,r);break e}else for(Wi=ea(e.stateNode.containerInfo.firstChild),$i=e,Gt=!0,Ar=null,t=MM(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(xl(),i===r){e=Es(n,e,t);break e}ai(n,e,i,t)}e=e.child}return e;case 5:return wM(e),n===null&&Nm(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,Cm(i,r)?a=null:s!==null&&Cm(i,s)&&(e.flags|=32),KM(n,e),ai(n,e,a,t),e.child;case 6:return n===null&&Nm(e),null;case 13:return QM(n,e,t);case 4:return B_(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Sl(e,null,i,t):ai(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Tr(i,r),Jv(n,e,i,r,t);case 7:return ai(n,e,e.pendingProps,t),e.child;case 8:return ai(n,e,e.pendingProps.children,t),e.child;case 12:return ai(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Ft(Bd,i._currentValue),i._currentValue=a,s!==null)if(Nr(s.value,a)){if(s.children===r.children&&!Si.current){e=Es(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ms(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Im(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ge(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),Im(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}ai(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,rl(e,t),r=gr(r),i=i(r),e.flags|=1,ai(n,e,i,t),e.child;case 14:return i=e.type,r=Tr(i,e.pendingProps),r=Tr(i.type,r),ex(n,e,i,r,t);case 15:return $M(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Tr(i,r),sd(n,e),e.tag=1,yi(i)?(n=!0,Od(e)):n=!1,rl(e,t),XM(e,i,r),Om(e,i,r,t),Bm(null,e,i,!0,n,t);case 19:return JM(n,e,t);case 22:return qM(n,e,t)}throw Error(ge(156,e.tag))};function mE(n,e){return Gy(n,e)}function nR(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fr(n,e,t,i){return new nR(n,e,t,i)}function e0(n){return n=n.prototype,!(!n||!n.isReactComponent)}function iR(n){if(typeof n=="function")return e0(n)?1:0;if(n!=null){if(n=n.$$typeof,n===x_)return 11;if(n===S_)return 14}return 2}function ra(n,e){var t=n.alternate;return t===null?(t=fr(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function ld(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")e0(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case Bo:return Ga(t.children,r,s,e);case v_:a=8,r|=8;break;case am:return n=fr(12,t,e,r|2),n.elementType=am,n.lanes=s,n;case om:return n=fr(13,t,e,r),n.elementType=om,n.lanes=s,n;case lm:return n=fr(19,t,e,r),n.elementType=lm,n.lanes=s,n;case wy:return bh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Ey:a=10;break e;case Ty:a=9;break e;case x_:a=11;break e;case S_:a=14;break e;case Os:a=16,i=null;break e}throw Error(ge(130,n==null?n:typeof n,""))}return e=fr(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Ga(n,e,t,i){return n=fr(7,n,i,e),n.lanes=t,n}function bh(n,e,t,i){return n=fr(22,n,i,e),n.elementType=wy,n.lanes=t,n.stateNode={isHidden:!1},n}function fp(n,e,t){return n=fr(6,n,null,e),n.lanes=t,n}function dp(n,e,t){return e=fr(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function rR(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=jh(0),this.expirationTimes=jh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function t0(n,e,t,i,r,s,a,o,l){return n=new rR(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=fr(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},k_(s),n}function sR(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ko,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function gE(n){if(!n)return da;n=n._reactInternals;e:{if(co(n)!==n||n.tag!==1)throw Error(ge(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(yi(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ge(171))}if(n.tag===1){var t=n.type;if(yi(t))return gM(n,t,e)}return e}function _E(n,e,t,i,r,s,a,o,l){return n=t0(t,i,!0,n,r,s,a,o,l),n.context=gE(null),t=n.current,i=fi(),r=ia(t),s=ms(i,r),s.callback=e??null,ta(t,s,r),n.current.lanes=r,Ic(n,r,i),Mi(n,i),n}function Ph(n,e,t,i){var r=e.current,s=fi(),a=ia(r);return t=gE(t),e.context===null?e.context=t:e.pendingContext=t,e=ms(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=ta(r,e,a),n!==null&&(Dr(n,r,a,s),nd(n,r,a)),a}function qd(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function dx(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function n0(n,e){dx(n,e),(n=n.alternate)&&dx(n,e)}function aR(){return null}var vE=typeof reportError=="function"?reportError:function(n){console.error(n)};function i0(n){this._internalRoot=n}Dh.prototype.render=i0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ge(409));Ph(n,e,null,null)};Dh.prototype.unmount=i0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;to(function(){Ph(null,n,null,null)}),e[ys]=null}};function Dh(n){this._internalRoot=n}Dh.prototype.unstable_scheduleHydration=function(n){if(n){var e=qy();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Bs.length&&e!==0&&e<Bs[t].priority;t++);Bs.splice(t,0,n),t===0&&Zy(n)}};function r0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Lh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function hx(){}function oR(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=qd(a);s.call(u)}}var a=_E(e,i,n,0,null,!1,!1,"",hx);return n._reactRootContainer=a,n[ys]=a.current,nc(n.nodeType===8?n.parentNode:n),to(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=qd(l);o.call(u)}}var l=t0(n,0,!1,null,null,!1,!1,"",hx);return n._reactRootContainer=l,n[ys]=l.current,nc(n.nodeType===8?n.parentNode:n),to(function(){Ph(e,l,t,i)}),l}function Nh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=qd(a);o.call(l)}}Ph(e,a,n,r)}else a=oR(t,e,n,r,i);return qd(a)}Yy=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=mu(e.pendingLanes);t!==0&&(E_(e,t|1),Mi(e,sn()),!(yt&6)&&(El=sn()+500,ya()))}break;case 13:to(function(){var i=Ms(n,1);if(i!==null){var r=fi();Dr(i,n,1,r)}}),n0(n,1)}};T_=function(n){if(n.tag===13){var e=Ms(n,134217728);if(e!==null){var t=fi();Dr(e,n,134217728,t)}n0(n,134217728)}};$y=function(n){if(n.tag===13){var e=ia(n),t=Ms(n,e);if(t!==null){var i=fi();Dr(t,n,e,i)}n0(n,e)}};qy=function(){return bt};Ky=function(n,e){var t=bt;try{return bt=n,e()}finally{bt=t}};vm=function(n,e,t){switch(e){case"input":if(fm(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Eh(i);if(!r)throw Error(ge(90));Ry(i),fm(i,r)}}}break;case"textarea":by(n,t);break;case"select":e=t.value,e!=null&&el(n,!!t.multiple,e,!1)}};Oy=Z_;Fy=to;var lR={usingClientEntryPoint:!1,Events:[Oc,Vo,Eh,Iy,Uy,Z_]},tu={findFiberByHostInstance:Oa,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},uR={bundleType:tu.bundleType,version:tu.version,rendererPackageName:tu.rendererPackageName,rendererConfig:tu.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:As.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=zy(n),n===null?null:n.stateNode},findFiberByHostInstance:tu.findFiberByHostInstance||aR,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var af=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!af.isDisabled&&af.supportsFiber)try{xh=af.inject(uR),$r=af}catch{}}er.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=lR;er.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!r0(e))throw Error(ge(200));return sR(n,e,null,t)};er.createRoot=function(n,e){if(!r0(n))throw Error(ge(299));var t=!1,i="",r=vE;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=t0(n,1,!1,null,null,t,!1,i,r),n[ys]=e.current,nc(n.nodeType===8?n.parentNode:n),new i0(e)};er.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ge(188)):(n=Object.keys(n).join(","),Error(ge(268,n)));return n=zy(e),n=n===null?null:n.stateNode,n};er.flushSync=function(n){return to(n)};er.hydrate=function(n,e,t){if(!Lh(e))throw Error(ge(200));return Nh(null,n,e,!0,t)};er.hydrateRoot=function(n,e,t){if(!r0(n))throw Error(ge(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=vE;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=_E(e,null,n,1,t??null,r,!1,s,a),n[ys]=e.current,nc(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Dh(e)};er.render=function(n,e,t){if(!Lh(e))throw Error(ge(200));return Nh(null,n,e,!1,t)};er.unmountComponentAtNode=function(n){if(!Lh(n))throw Error(ge(40));return n._reactRootContainer?(to(function(){Nh(null,null,n,!1,function(){n._reactRootContainer=null,n[ys]=null})}),!0):!1};er.unstable_batchedUpdates=Z_;er.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Lh(t))throw Error(ge(200));if(n==null||n._reactInternals===void 0)throw Error(ge(38));return Nh(n,e,t,!1,i)};er.version="18.3.1-next-f1338f8080-20240426";function xE(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xE)}catch(n){console.error(n)}}xE(),xy.exports=er;var cR=xy.exports,SE,px=cR;SE=px.createRoot,px.hydrateRoot;function as(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function yE(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var qi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},fc={duration:.5,overwrite:!1,delay:0},s0,On,Vt,dr=1e8,Pt=1/dr,Zm=Math.PI*2,fR=Zm/4,dR=0,ME=Math.sqrt,hR=Math.cos,pR=Math.sin,Pn=function(e){return typeof e=="string"},nn=function(e){return typeof e=="function"},Ts=function(e){return typeof e=="number"},a0=function(e){return typeof e>"u"},Zr=function(e){return typeof e=="object"},Ei=function(e){return e!==!1},o0=function(){return typeof window<"u"},of=function(e){return nn(e)||Pn(e)},EE=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Zn=Array.isArray,mR=/random\([^)]+\)/g,gR=/,\s*/g,mx=/(?:-?\.?\d|\.)+/gi,TE=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ko=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,hp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,wE=/[+-]=-?[.\d]+/,_R=/[^,'"\[\]\s]+/gi,vR=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Yt,Br,Qm,l0,Zi={},Kd={},AE,RE=function(e){return(Kd=Tl(e,Zi))&&Pi},u0=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},dc=function(e,t){return!t&&console.warn(e)},CE=function(e,t){return e&&(Zi[e]=t)&&Kd&&(Kd[e]=t)||Zi},hc=function(){return 0},xR={suppressEvents:!0,isStart:!0,kill:!1},ud={suppressEvents:!0,kill:!1},SR={suppressEvents:!0},c0={},sa=[],Jm={},bE,Bi={},pp={},gx=30,cd=[],f0="",d0=function(e){var t=e[0],i,r;if(Zr(t)||nn(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=cd.length;r--&&!cd[r].targetTest(t););i=cd[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new ZE(e[r],i)))||e.splice(r,1);return e},Va=function(e){return e._gsap||d0(hr(e))[0]._gsap},PE=function(e,t,i){return(i=e[t])&&nn(i)?e[t]():a0(i)&&e.getAttribute&&e.getAttribute(t)||i},Ti=function(e,t){return(e=e.split(",")).forEach(t)||e},rn=function(e){return Math.round(e*1e5)/1e5||0},Xt=function(e){return Math.round(e*1e7)/1e7||0},al=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},yR=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},Zd=function(){var e=sa.length,t=sa.slice(0),i,r;for(Jm={},sa.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},h0=function(e){return!!(e._initted||e._startAt||e.add)},DE=function(e,t,i,r){sa.length&&!On&&Zd(),e.render(t,i,!!(On&&t<0&&h0(e))),sa.length&&!On&&Zd()},LE=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(_R).length<2?t:Pn(e)?e.trim():e},NE=function(e){return e},Qi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},MR=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},Tl=function(e,t){for(var i in t)e[i]=t[i];return e},_x=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Zr(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},Qd=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Ou=function(e){var t=e.parent||Yt,i=e.keyframes?MR(Zn(e.keyframes)):Qi;if(Ei(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},ER=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},IE=function(e,t,i,r,s){var a=e[r],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Ih=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,a=t._next;s?s._next=a:e[i]===t&&(e[i]=a),a?a._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},ha=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Wa=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},TR=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},eg=function(e,t,i,r){return e._startAt&&(On?e._startAt.revert(ud):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},wR=function n(e){return!e||e._ts&&n(e.parent)},vx=function(e){return e._repeat?wl(e._tTime,e=e.duration()+e._rDelay)*e:0},wl=function(e,t){var i=Math.floor(e=Xt(e/t));return e&&i===e?i-1:i},Jd=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Uh=function(e){return e._end=Xt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Pt)||0))},Oh=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Xt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Uh(e),i._dirty||Wa(i,e)),e},UE=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Jd(e.rawTime(),t),(!t._dur||kc(0,t.totalDuration(),i)-t._tTime>Pt)&&t.render(i,!0)),Wa(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Pt}},Vr=function(e,t,i,r){return t.parent&&ha(t),t._start=Xt((Ts(i)?i:!i&&eh(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Yt?rr(e,i,t):e._time)+t._delay),t._end=Xt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),IE(e,t,"_first","_last",e._sort?"_start":0),eh(t)||(e._recent=t),r||UE(e,t),e._ts<0&&Oh(e,e._tTime),e},OE=function(e,t){return(Zi.ScrollTrigger||u0("scrollTrigger",t))&&Zi.ScrollTrigger.create(t,e)},FE=function(e,t,i,r,s){if(m0(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!On&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&bE!==Gi.frame)return sa.push(e),e._lazy=[s,r],1},AR=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},eh=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},RR=function(e,t,i,r){var s=e.ratio,a=t<0||!t&&(!e._start&&AR(e)&&!(!e._initted&&eh(e))||(e._ts<0||e._dp._ts<0)&&!eh(e))?0:1,o=e._rDelay,l=0,u,c,d;if(o&&e._repeat&&(l=kc(0,e._tDur,t),c=wl(l,o),e._yoyo&&c&1&&(a=1-a),c!==wl(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||On||r||e._zTime===Pt||!t&&e._zTime){if(!e._initted&&FE(e,t,r,i,l))return;for(d=e._zTime,e._zTime=t||(i?Pt:0),i||(i=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,u=e._pt;u;)u.r(a,u.d),u=u._next;t<0&&eg(e,t,i,!0),e._onUpdate&&!i&&Xi(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&Xi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&ha(e,1),!i&&!On&&(Xi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},CR=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Al=function(e,t,i,r){var s=e._repeat,a=Xt(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Xt(a*(s+1)+e._rDelay*s):a,o>0&&!r&&Oh(e,e._tTime=e._tDur*o),e.parent&&Uh(e),i||Wa(e.parent,e),e},xx=function(e){return e instanceof gi?Wa(e):Al(e,e._dur)},bR={_start:0,endTime:hc,totalDuration:hc},rr=function n(e,t,i){var r=e.labels,s=e._recent||bR,a=e.duration()>=dr?s.endTime(!1):e._dur,o,l,u;return Pn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),u=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(u?(o<0?s:i).totalDuration()/100:1)):o<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),u&&i&&(l=l/100*(Zn(i)?i[0]:i).totalDuration()),o>1?n(e,t.substr(0,o-1),i)+l:a+l)):t==null?a:+t},Fu=function(e,t,i){var r=Ts(t[1]),s=(r?2:1)+(e<2?0:1),a=t[s],o,l;if(r&&(a.duration=t[1]),a.parent=i,e){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Ei(l.vars.inherit)&&l.parent;a.immediateRender=Ei(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new dn(t[0],a,t[s+1])},Ma=function(e,t){return e||e===0?t(e):t},kc=function(e,t,i){return i<e?e:i>t?t:i},$n=function(e,t){return!Pn(e)||!(t=vR.exec(e))?"":t[1]},PR=function(e,t,i){return Ma(i,function(r){return kc(e,t,r)})},tg=[].slice,kE=function(e,t){return e&&Zr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Zr(e[0]))&&!e.nodeType&&e!==Br},DR=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return Pn(r)&&!t||kE(r,1)?(s=i).push.apply(s,hr(r)):i.push(r)})||i},hr=function(e,t,i){return Vt&&!t&&Vt.selector?Vt.selector(e):Pn(e)&&!i&&(Qm||!Rl())?tg.call((t||l0).querySelectorAll(e),0):Zn(e)?DR(e,i):kE(e)?tg.call(e,0):e?[e]:[]},ng=function(e){return e=hr(e)[0]||dc("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return hr(t,i.querySelectorAll?i:i===e?dc("Invalid scope")||l0.createElement("div"):e)}},BE=function(e){return e.sort(function(){return .5-Math.random()})},zE=function(e){if(nn(e))return e;var t=Zr(e)?e:{each:e},i=Xa(t.ease),r=t.from||0,s=parseFloat(t.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,u=t.axis,c=r,d=r;return Pn(r)?c=d={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(c=r[0],d=r[1]),function(f,h,m){var v=(m||t).length,_=a[v],p,g,S,y,E,T,x,M,D;if(!_){if(D=t.grid==="auto"?0:(t.grid||[1,dr])[1],!D){for(x=-dr;x<(x=m[D++].getBoundingClientRect().left)&&D<v;);D<v&&D--}for(_=a[v]=[],p=l?Math.min(D,v)*c-.5:r%D,g=D===dr?0:l?v*d/D-.5:r/D|0,x=0,M=dr,T=0;T<v;T++)S=T%D-p,y=g-(T/D|0),_[T]=E=u?Math.abs(u==="y"?y:S):ME(S*S+y*y),E>x&&(x=E),E<M&&(M=E);r==="random"&&BE(_),_.max=x-M,_.min=M,_.v=v=(parseFloat(t.amount)||parseFloat(t.each)*(D>v?v-1:u?u==="y"?v/D:D:Math.max(D,v/D))||0)*(r==="edges"?-1:1),_.b=v<0?s-v:s,_.u=$n(t.amount||t.each)||0,i=i&&v<0?WR(i):i}return v=(_[f]-_.min)/_.max||0,Xt(_.b+(i?i(v):v)*_.v)+_.u}},ig=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Xt(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Ts(i)?0:$n(i))}},HE=function(e,t){var i=Zn(e),r,s;return!i&&Zr(e)&&(r=i=e.radius||dr,e.values?(e=hr(e.values),(s=!Ts(e[0]))&&(r*=r)):e=ig(e.increment)),Ma(t,i?nn(e)?function(a){return s=e(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),u=dr,c=0,d=e.length,f,h;d--;)s?(f=e[d].x-o,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-o),f<u&&(u=f,c=d);return c=!r||u<=r?e[c]:a,s||c===a||Ts(a)?c:c+$n(a)}:ig(e))},GE=function(e,t,i,r){return Ma(Zn(e)?!t:i===!0?!!(i=0):!r,function(){return Zn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},LR=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,a){return a(s)},r)}},NR=function(e,t){return function(i){return e(parseFloat(i))+(t||$n(i))}},IR=function(e,t,i){return WE(e,t,0,1,i)},VE=function(e,t,i){return Ma(i,function(r){return e[~~t(r)]})},UR=function n(e,t,i){var r=t-e;return Zn(e)?VE(e,n(0,e.length),t):Ma(i,function(s){return(r+(s-e)%r)%r+e})},OR=function n(e,t,i){var r=t-e,s=r*2;return Zn(e)?VE(e,n(0,e.length-1),t):Ma(i,function(a){return a=(s+(a-e)%s)%s||0,e+(a>r?s-a:a)})},pc=function(e){return e.replace(mR,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(gR);return GE(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},WE=function(e,t,i,r,s){var a=t-e,o=r-i;return Ma(s,function(l){return i+((l-e)/a*o||0)})},FR=function n(e,t,i,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var a=Pn(e),o={},l,u,c,d,f;if(i===!0&&(r=1)&&(i=null),a)e={p:e},t={p:t};else if(Zn(e)&&!Zn(t)){for(c=[],d=e.length,f=d-2,u=1;u<d;u++)c.push(n(e[u-1],e[u]));d--,s=function(m){m*=d;var v=Math.min(f,~~m);return c[v](m-v)},i=t}else r||(e=Tl(Zn(e)?[]:{},e));if(!c){for(l in t)p0.call(o,e,l,"get",t[l]);s=function(m){return v0(m,o)||(a?e.p:e)}}}return Ma(i,s)},Sx=function(e,t,i){var r=e.labels,s=dr,a,o,l;for(a in r)o=r[a]-t,o<0==!!i&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Xi=function(e,t,i){var r=e.vars,s=r[t],a=Vt,o=e._ctx,l,u,c;if(s)return l=r[t+"Params"],u=r.callbackScope||e,i&&sa.length&&Zd(),o&&(Vt=o),c=l?s.apply(u,l):s.call(u),Vt=a,c},_u=function(e){return ha(e),e.scrollTrigger&&e.scrollTrigger.kill(!!On),e.progress()<1&&Xi(e,"onInterrupt"),e},Zo,XE=[],jE=function(e){if(e)if(e=!e.name&&e.default||e,o0()||e.headless){var t=e.name,i=nn(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:hc,render:v0,add:p0,kill:eC,modifier:JR,rawVars:0},a={targetTest:0,get:0,getSetter:_0,aliases:{},register:0};if(Rl(),e!==r){if(Bi[t])return;Qi(r,Qi(Qd(e,s),a)),Tl(r.prototype,Tl(s,Qd(e,a))),Bi[r.prop=t]=r,e.targetTest&&(cd.push(r),c0[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}CE(t,r),e.register&&e.register(Pi,r,wi)}else XE.push(e)},It=255,vu={aqua:[0,It,It],lime:[0,It,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,It],navy:[0,0,128],white:[It,It,It],olive:[128,128,0],yellow:[It,It,0],orange:[It,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[It,0,0],pink:[It,192,203],cyan:[0,It,It],transparent:[It,It,It,0]},mp=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*It+.5|0},YE=function(e,t,i){var r=e?Ts(e)?[e>>16,e>>8&It,e&It]:0:vu.black,s,a,o,l,u,c,d,f,h,m;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),vu[e])r=vu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&It,r&It,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&It,e&It]}else if(e.substr(0,3)==="hsl"){if(r=m=e.match(mx),!t)l=+r[0]%360/360,u=+r[1]/100,c=+r[2]/100,a=c<=.5?c*(u+1):c+u-c*u,s=c*2-a,r.length>3&&(r[3]*=1),r[0]=mp(l+1/3,s,a),r[1]=mp(l,s,a),r[2]=mp(l-1/3,s,a);else if(~e.indexOf("="))return r=e.match(TE),i&&r.length<4&&(r[3]=1),r}else r=e.match(mx)||vu.transparent;r=r.map(Number)}return t&&!m&&(s=r[0]/It,a=r[1]/It,o=r[2]/It,d=Math.max(s,a,o),f=Math.min(s,a,o),c=(d+f)/2,d===f?l=u=0:(h=d-f,u=c>.5?h/(2-d-f):h/(d+f),l=d===s?(a-o)/h+(a<o?6:0):d===a?(o-s)/h+2:(s-a)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(u*100+.5),r[2]=~~(c*100+.5)),i&&r.length<4&&(r[3]=1),r},$E=function(e){var t=[],i=[],r=-1;return e.split(aa).forEach(function(s){var a=s.match(Ko)||[];t.push.apply(t,a),i.push(r+=a.length+1)}),t.c=i,t},yx=function(e,t,i){var r="",s=(e+r).match(aa),a=t?"hsla(":"rgba(",o=0,l,u,c,d;if(!s)return e;if(s=s.map(function(f){return(f=YE(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(c=$E(e),l=i.c,l.join(r)!==c.c.join(r)))for(u=e.replace(aa,"1").split(Ko),d=u.length-1;o<d;o++)r+=u[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(c.length?c:s.length?s:i).shift());if(!u)for(u=e.split(aa),d=u.length-1;o<d;o++)r+=u[o]+s[o];return r+u[d]},aa=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in vu)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),kR=/hsl[a]?\(/,qE=function(e){var t=e.join(" "),i;if(aa.lastIndex=0,aa.test(t))return i=kR.test(t),e[1]=yx(e[1],i),e[0]=yx(e[0],i,$E(e[1])),!0},mc,Gi=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,a=s,o=[],l,u,c,d,f,h,m=function v(_){var p=n()-r,g=_===!0,S,y,E,T;if((p>e||p<0)&&(i+=p-t),r+=p,E=r-i,S=E-a,(S>0||g)&&(T=++d.frame,f=E-d.time*1e3,d.time=E=E/1e3,a+=S+(S>=s?0:s-S),y=1),g||(l=u(v)),y)for(h=0;h<o.length;h++)o[h](E,f,T,_)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(_){return f/(1e3/(_||60))},wake:function(){AE&&(!Qm&&o0()&&(Br=Qm=window,l0=Br.document||{},Zi.gsap=Pi,(Br.gsapVersions||(Br.gsapVersions=[])).push(Pi.version),RE(Kd||Br.GreenSockGlobals||!Br.gsap&&Br||{}),XE.forEach(jE)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),u=c||function(_){return setTimeout(_,a-d.time*1e3+1|0)},mc=1,m(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(l),mc=0,u=hc},lagSmoothing:function(_,p){e=_||1/0,t=Math.min(p||33,e)},fps:function(_){s=1e3/(_||240),a=d.time*1e3+s},add:function(_,p,g){var S=p?function(y,E,T,x){_(y,E,T,x),d.remove(S)}:_;return d.remove(_),o[g?"unshift":"push"](S),Rl(),S},remove:function(_,p){~(p=o.indexOf(_))&&o.splice(p,1)&&h>=p&&h--},_listeners:o},d}(),Rl=function(){return!mc&&Gi.wake()},xt={},BR=/^[\d.\-M][\d.\-,\s]/,zR=/["']/g,HR=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,a=i.length,o,l,u;s<a;s++)l=i[s],o=s!==a-1?l.lastIndexOf(","):l.length,u=l.substr(0,o),t[r]=isNaN(u)?u.replace(zR,"").trim():+u,r=l.substr(o+1).trim();return t},GR=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},VR=function(e){var t=(e+"").split("("),i=xt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[HR(t[1])]:GR(e).split(",").map(LE)):xt._CE&&BR.test(e)?xt._CE("",e):i},WR=function(e){return function(t){return 1-e(1-t)}},Xa=function(e,t){return e&&(nn(e)?e:xt[e]||VR(e))||t},fo=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},a;return Ti(e,function(o){xt[o]=Zi[o]=s,xt[a=o.toLowerCase()]=i;for(var l in s)xt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=xt[o+"."+l]=s[l]}),s},KE=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},gp=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),a=s/Zm*(Math.asin(1/r)||0),o=function(c){return c===1?1:r*Math.pow(2,-10*c)*pR((c-a)*s)+1},l=e==="out"?o:e==="in"?function(u){return 1-o(1-u)}:KE(o);return s=Zm/s,l.config=function(u,c){return n(e,u,c)},l},_p=function n(e,t){t===void 0&&(t=1.70158);var i=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:KE(i);return r.config=function(s){return n(e,s)},r};Ti("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;fo(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});xt.Linear.easeNone=xt.none=xt.Linear.easeIn;fo("Elastic",gp("in"),gp("out"),gp());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(o){return o<t?n*o*o:o<i?n*Math.pow(o-1.5/e,2)+.75:o<r?n*(o-=2.25/e)*o+.9375:n*Math.pow(o-2.625/e,2)+.984375};fo("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);fo("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});fo("Circ",function(n){return-(ME(1-n*n)-1)});fo("Sine",function(n){return n===1?1:-hR(n*fR)+1});fo("Back",_p("in"),_p("out"),_p());xt.SteppedEase=xt.steps=Zi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,a=1-Pt;return function(o){return((r*kc(0,a,o)|0)+s)*i}}};fc.ease=xt["quad.out"];Ti("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return f0+=n+","+n+"Params,"});var ZE=function(e,t){this.id=dR++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:PE,this.set=t?t.getSetter:_0},gc=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Al(this,+t.duration,1,1),this.data=t.data,Vt&&(this._ctx=Vt,Vt.data.push(this)),mc||Gi.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,Al(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(Rl(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Oh(this,i),!s._dp||s.parent||UE(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Vr(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Pt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),DE(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+vx(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+vx(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?wl(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-Pt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Jd(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Pt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(kc(-Math.abs(this._delay),o,s),r!==!1),Uh(this),TR(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Rl(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Pt,a;if(s)for(this._tTime-=Pt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=r+Pt){s=!1;break}a=a._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Xt(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Vr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Ei(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Jd(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=SR);var r=On;return On=i,h0(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),On=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,xx(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,xx(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(rr(this,i),Ei(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,Ei(r)),this._dur||(this._zTime=-Pt),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Pt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Pt,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-Pt)},e.eventCallback=function(i,r,s){var a=this.vars;return arguments.length>1?(r?(a[i]=r,s&&(a[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete a[i],this):a[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(a){var o=nn(i)?i:NE,l=function(){var c=r.then;r.then=null,s&&s(),nn(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=c),a(o),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){_u(this)},n}();Qi(gc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Pt,_prom:0,_ps:!1,_rts:1});var gi=function(n){yE(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Ei(i.sortChildren),Yt&&Vr(i.parent||Yt,as(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&OE(as(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,a){return Fu(0,arguments,this),this},t.from=function(r,s,a){return Fu(1,arguments,this),this},t.fromTo=function(r,s,a,o){return Fu(2,arguments,this),this},t.set=function(r,s,a){return s.duration=0,s.parent=this,Ou(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new dn(r,s,rr(this,a),1),this},t.call=function(r,s,a){return Vr(this,dn.delayedCall(0,r,s),a)},t.staggerTo=function(r,s,a,o,l,u,c){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=u,a.onCompleteParams=c,a.parent=this,new dn(r,a,rr(this,l)),this},t.staggerFrom=function(r,s,a,o,l,u,c){return a.runBackwards=1,Ou(a).immediateRender=Ei(a.immediateRender),this.staggerTo(r,s,a,o,l,u,c)},t.staggerFromTo=function(r,s,a,o,l,u,c,d){return o.startAt=a,Ou(o).immediateRender=Ei(o.immediateRender),this.staggerTo(r,s,o,l,u,c,d)},t.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,u=this._dur,c=r<=0?0:Xt(r),d=this._zTime<0!=r<0&&(this._initted||!u),f,h,m,v,_,p,g,S,y,E,T,x;if(this!==Yt&&c>l&&r>=0&&(c=l),c!==this._tTime||a||d){if(o!==this._time&&u&&(c+=this._time-o,r+=this._time-o),f=c,y=this._start,S=this._ts,p=!S,d&&(u||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(T=this._yoyo,_=u+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(_*100+r,s,a);if(f=Xt(c%_),c===l?(v=this._repeat,f=u):(E=Xt(c/_),v=~~E,v&&v===E&&(f=u,v--),f>u&&(f=u)),E=wl(this._tTime,_),!o&&this._tTime&&E!==v&&this._tTime-E*_-this._dur<=0&&(E=v),T&&v&1&&(f=u-f,x=1),v!==E&&!this._lock){var M=T&&E&1,D=M===(T&&v&1);if(v<E&&(M=!M),o=M?0:c%u?u:c,this._lock=1,this.render(o||(x?0:Xt(v*_)),s,!u)._lock=0,this._tTime=c,!s&&this.parent&&Xi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,E=v),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(u=this._dur,l=this._tDur,D&&(this._lock=2,o=M?u:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(g=CR(this,Xt(o),Xt(f)),g&&(c-=f-(f=g._start))),this._tTime=c,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&c&&u&&!s&&!E&&(Xi(this,"onStart"),this._tTime!==c))return this;if(f>=o&&r>=0)for(h=this._first;h;){if(m=h._next,(h._act||f>=h._start)&&h._ts&&g!==h){if(h.parent!==this)return this.render(r,s,a);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,a),f!==this._time||!this._ts&&!p){g=0,m&&(c+=this._zTime=-Pt);break}}h=m}else{h=this._last;for(var C=r<0?r:f;h;){if(m=h._prev,(h._act||C<=h._end)&&h._ts&&g!==h){if(h.parent!==this)return this.render(r,s,a);if(h.render(h._ts>0?(C-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(C-h._start)*h._ts,s,a||On&&h0(h)),f!==this._time||!this._ts&&!p){g=0,m&&(c+=this._zTime=C?-Pt:Pt);break}}h=m}}if(g&&!s&&(this.pause(),g.render(f>=o?0:-Pt)._zTime=f>=o?1:-1,this._ts))return this._start=y,Uh(this),this.render(r,s,a);this._onUpdate&&!s&&Xi(this,"onUpdate",!0),(c===l&&this._tTime>=this.totalDuration()||!c&&o)&&(y===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!u)&&(c===l&&this._ts>0||!c&&this._ts<0)&&ha(this,1),!s&&!(r<0&&!o)&&(c||o||!l)&&(Xi(this,c===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var a=this;if(Ts(s)||(s=rr(this,s,r)),!(r instanceof gc)){if(Zn(r))return r.forEach(function(o){return a.add(o,s)}),this;if(Pn(r))return this.addLabel(r,s);if(nn(r))r=dn.delayedCall(0,r);else return this}return this!==r?Vr(this,r,s):this},t.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-dr);for(var l=[],u=this._first;u;)u._start>=o&&(u instanceof dn?s&&l.push(u):(a&&l.push(u),r&&l.push.apply(l,u.getChildren(!0,s,a)))),u=u._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},t.remove=function(r){return Pn(r)?this.removeLabel(r):nn(r)?this.killTweensOf(r):(r.parent===this&&Ih(this,r),r===this._recent&&(this._recent=this._last),Wa(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Xt(Gi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=rr(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,a){var o=dn.delayedCall(0,s||hc,a);return o.data="isPause",this._hasPause=1,Vr(this,o,rr(this,r))},t.removePause=function(r){var s=this._first;for(r=rr(this,r);s;)s._start===r&&s.data==="isPause"&&ha(s),s=s._next},t.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)Ws!==o[l]&&o[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var a=[],o=hr(r),l=this._first,u=Ts(s),c;l;)l instanceof dn?yR(l._targets,o)&&(u?(!Ws||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(c=l.getTweensOf(o,s)).length&&a.push.apply(a,c),l=l._next;return a},t.tweenTo=function(r,s){s=s||{};var a=this,o=rr(a,r),l=s,u=l.startAt,c=l.onStart,d=l.onStartParams,f=l.immediateRender,h,m=dn.to(a,Qi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale())||Pt,onStart:function(){if(a.pause(),!h){var _=s.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale());m._dur!==_&&Al(m,_,0,1).render(m._time,!0,!0),h=1}c&&c.apply(m,d||[])}},s));return f?m.render(0):m},t.tweenFromTo=function(r,s,a){return this.tweenTo(s,Qi({startAt:{time:rr(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Sx(this,rr(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Sx(this,rr(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Pt)},t.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,u;for(r=Xt(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(u in l)l[u]>=a&&(l[u]+=r);return Wa(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Wa(this)},t.totalDuration=function(r){var s=0,a=this,o=a._last,l=dr,u,c,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(d=a.parent;o;)u=o._prev,o._dirty&&o.totalDuration(),c=o._start,c>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Vr(a,o,c-o._delay,1)._lock=0):l=c,c<0&&o._ts&&(s-=c,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Xt(c/a._ts),a._time-=c,a._tTime-=c),a.shiftChildren(-c,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=u;Al(a,a===Yt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if(Yt._ts&&(DE(Yt,Jd(r,Yt)),bE=Gi.frame),Gi.frame>=gx){gx+=qi.autoSleep||120;var s=Yt._first;if((!s||!s._ts)&&qi.autoSleep&&Gi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Gi.sleep()}}},e}(gc);Qi(gi.prototype,{_lock:0,_hasPause:0,_forcing:0});var XR=function(e,t,i,r,s,a,o){var l=new wi(this._pt,e,t,0,1,nT,null,s),u=0,c=0,d,f,h,m,v,_,p,g;for(l.b=i,l.e=r,i+="",r+="",(p=~r.indexOf("random("))&&(r=pc(r)),a&&(g=[i,r],a(g,e,t),i=g[0],r=g[1]),f=i.match(hp)||[];d=hp.exec(r);)m=d[0],v=r.substring(u,d.index),h?h=(h+1)%5:v.substr(-5)==="rgba("&&(h=1),m!==f[c++]&&(_=parseFloat(f[c-1])||0,l._pt={_next:l._pt,p:v||c===1?v:",",s:_,c:m.charAt(1)==="="?al(_,m)-_:parseFloat(m)-_,m:h&&h<4?Math.round:0},u=hp.lastIndex);return l.c=u<r.length?r.substring(u,r.length):"",l.fp=o,(wE.test(r)||p)&&(l.e=0),this._pt=l,l},p0=function(e,t,i,r,s,a,o,l,u,c){nn(r)&&(r=r(s||0,e,a));var d=e[t],f=i!=="get"?i:nn(d)?u?e[t.indexOf("set")||!nn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](u):e[t]():d,h=nn(d)?u?KR:eT:g0,m;if(Pn(r)&&(~r.indexOf("random(")&&(r=pc(r)),r.charAt(1)==="="&&(m=al(f,r)+($n(f)||0),(m||m===0)&&(r=m))),!c||f!==r||rg)return!isNaN(f*r)&&r!==""?(m=new wi(this._pt,e,t,+f||0,r-(f||0),typeof d=="boolean"?QR:tT,0,h),u&&(m.fp=u),o&&m.modifier(o,this,e),this._pt=m):(!d&&!(t in e)&&u0(t,r),XR.call(this,e,t,f,r,h,l||qi.stringFilter,u))},jR=function(e,t,i,r,s){if(nn(e)&&(e=ku(e,s,t,i,r)),!Zr(e)||e.style&&e.nodeType||Zn(e)||EE(e))return Pn(e)?ku(e,s,t,i,r):e;var a={},o;for(o in e)a[o]=ku(e[o],s,t,i,r);return a},QE=function(e,t,i,r,s,a){var o,l,u,c;if(Bi[e]&&(o=new Bi[e]).init(s,o.rawVars?t[e]:jR(t[e],r,s,a,i),i,r,a)!==!1&&(i._pt=l=new wi(i._pt,s,e,0,1,o.render,o,0,o.priority),i!==Zo))for(u=i._ptLookup[i._targets.indexOf(s)],c=o._props.length;c--;)u[o._props[c]]=l;return o},Ws,rg,m0=function n(e,t,i){var r=e.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,u=r.onUpdate,c=r.runBackwards,d=r.yoyoEase,f=r.keyframes,h=r.autoRevert,m=e._dur,v=e._startAt,_=e._targets,p=e.parent,g=p&&p.data==="nested"?p.vars.targets:_,S=e._overwrite==="auto"&&!s0,y=e.timeline,E=r.easeReverse||d,T,x,M,D,C,L,U,X,N,G,Y,F,z;if(y&&(!f||!s)&&(s="none"),e._ease=Xa(s,fc.ease),e._rEase=E&&(Xa(E)||e._ease),e._from=!y&&!!r.runBackwards,e._from&&(e.ratio=1),!y||f&&!r.stagger){if(X=_[0]?Va(_[0]).harness:0,F=X&&r[X.prop],T=Qd(r,c0),v&&(v._zTime<0&&v.progress(1),t<0&&c&&o&&!h?v.render(-1,!0):v.revert(c&&m?ud:xR),v._lazy=0),a){if(ha(e._startAt=dn.set(_,Qi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!v&&Ei(l),startAt:null,delay:0,onUpdate:u&&function(){return Xi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(On||!o&&!h)&&e._startAt.revert(ud),o&&m&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(c&&m&&!v){if(t&&(o=!1),M=Qi({overwrite:!1,data:"isFromStart",lazy:o&&!v&&Ei(l),immediateRender:o,stagger:0,parent:p},T),F&&(M[X.prop]=F),ha(e._startAt=dn.set(_,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(On?e._startAt.revert(ud):e._startAt.render(-1,!0)),e._zTime=t,!o)n(e._startAt,Pt,Pt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&Ei(l)||l&&!m,x=0;x<_.length;x++){if(C=_[x],U=C._gsap||d0(_)[x]._gsap,e._ptLookup[x]=G={},Jm[U.id]&&sa.length&&Zd(),Y=g===_?x:g.indexOf(C),X&&(N=new X).init(C,F||T,e,Y,g)!==!1&&(e._pt=D=new wi(e._pt,C,N.name,0,1,N.render,N,0,N.priority),N._props.forEach(function(k){G[k]=D}),N.priority&&(L=1)),!X||F)for(M in T)Bi[M]&&(N=QE(M,T,e,Y,C,g))?N.priority&&(L=1):G[M]=D=p0.call(e,C,M,"get",T[M],Y,g,0,r.stringFilter);e._op&&e._op[x]&&e.kill(C,e._op[x]),S&&e._pt&&(Ws=e,Yt.killTweensOf(C,G,e.globalTime(t)),z=!e.parent,Ws=0),e._pt&&l&&(Jm[U.id]=1)}L&&iT(e),e._onInit&&e._onInit(e)}e._onUpdate=u,e._initted=(!e._op||e._pt)&&!z,f&&t<=0&&y.render(dr,!0,!0)},YR=function(e,t,i,r,s,a,o,l){var u=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,d,f,h;if(!u)for(u=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(c=f[h][t],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return rg=1,e.vars[t]="+=0",m0(e,o),rg=0,l?dc(t+" not eligible for reset. Try splitting into individual properties"):1;u.push(c)}for(h=u.length;h--;)d=u[h],c=d._pt||d,c.s=(r||r===0)&&!s?r:c.s+(r||0)+a*c.c,c.c=i-c.s,d.e&&(d.e=rn(i)+$n(d.e)),d.b&&(d.b=c.s+$n(d.b))},$R=function(e,t){var i=e[0]?Va(e[0]).harness:0,r=i&&i.aliases,s,a,o,l;if(!r)return t;s=Tl({},t);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},qR=function(e,t,i,r){var s=t.ease||r||"power1.inOut",a,o;if(Zn(t))o=i[e]||(i[e]=[]),t.forEach(function(l,u){return o.push({t:u/(t.length-1)*100,v:l,e:s})});else for(a in t)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},ku=function(e,t,i,r,s){return nn(e)?e.call(t,i,r,s):Pn(e)&&~e.indexOf("random(")?pc(e):e},th=f0+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",JE={};Ti(th+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return JE[n]=1});th=th.split(",");var dn=function(n){yE(e,n);function e(i,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=n.call(this,a?r:Ou(r))||this;var l=o.vars,u=l.duration,c=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,m=l.keyframes,v=l.defaults,_=l.scrollTrigger,p=r.parent||Yt,g=(Zn(i)||EE(i)?Ts(i[0]):"length"in r)?[i]:hr(i),S,y,E,T,x,M,D,C;if(o._targets=g.length?d0(g):dc("GSAP target "+i+" not found. https://gsap.com",!qi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,m||f||of(u)||of(c)){r=o.vars;var L=r.easeReverse||r.yoyoEase;if(S=o.timeline=new gi({data:"nested",defaults:v||{},targets:p&&p.data==="nested"?p.vars.targets:g}),S.kill(),S.parent=S._dp=as(o),S._start=0,f||of(u)||of(c)){if(T=g.length,D=f&&zE(f),Zr(f))for(x in f)~th.indexOf(x)&&(C||(C={}),C[x]=f[x]);for(y=0;y<T;y++)E=Qd(r,JE),E.stagger=0,L&&(E.easeReverse=L),C&&Tl(E,C),M=g[y],E.duration=+ku(u,as(o),y,M,g),E.delay=(+ku(c,as(o),y,M,g)||0)-o._delay,!f&&T===1&&E.delay&&(o._delay=c=E.delay,o._start+=c,E.delay=0),S.to(M,E,D?D(y,M,g):0),S._ease=xt.none;S.duration()?u=c=0:o.timeline=0}else if(m){Ou(Qi(S.vars.defaults,{ease:"none"})),S._ease=Xa(m.ease||r.ease||"none");var U=0,X,N,G;if(Zn(m))m.forEach(function(Y){return S.to(g,Y,">")}),S.duration();else{E={};for(x in m)x==="ease"||x==="easeEach"||qR(x,m[x],E,m.easeEach);for(x in E)for(X=E[x].sort(function(Y,F){return Y.t-F.t}),U=0,y=0;y<X.length;y++)N=X[y],G={ease:N.e,duration:(N.t-(y?X[y-1].t:0))/100*u},G[x]=N.v,S.to(g,G,U),U+=G.duration;S.duration()<u&&S.to({},{duration:u-S.duration()})}}u||o.duration(u=S.duration())}else o.timeline=0;return h===!0&&!s0&&(Ws=as(o),Yt.killTweensOf(g),Ws=0),Vr(p,as(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(d||!u&&!m&&o._start===Xt(p._time)&&Ei(d)&&wR(as(o))&&p.data!=="nested")&&(o._tTime=-Pt,o.render(Math.max(0,-c)||0)),_&&OE(as(o),_),o}var t=e.prototype;return t.render=function(r,s,a){var o=this._time,l=this._tDur,u=this._dur,c=r<0,d=r>l-Pt&&!c?l:r<Pt?0:r,f,h,m,v,_,p,g,S;if(!u)RR(this,r,s,a);else if(d!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(f=d,S=this.timeline,this._repeat){if(v=u+this._rDelay,this._repeat<-1&&c)return this.totalTime(v*100+r,s,a);if(f=Xt(d%v),d===l?(m=this._repeat,f=u):(_=Xt(d/v),m=~~_,m&&m===_?(f=u,m--):f>u&&(f=u)),p=this._yoyo&&m&1,p&&(f=u-f),_=wl(this._tTime,v),f===o&&!a&&this._initted&&m===_)return this._tTime=d,this;m!==_&&this.vars.repeatRefresh&&!p&&!this._lock&&f!==v&&this._initted&&(this._lock=a=1,this.render(Xt(v*m),!0).invalidate()._lock=0)}if(!this._initted){if(FE(this,c?r:f,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==_))return this;if(u!==this._dur)return this.render(r,s,a)}if(this._rEase){var y=f<o;if(y!==this._inv){var E=y?o:u-o;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(y?-1:1)/E:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=g=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=g=this._ease(f/u);if(this._from&&(this.ratio=g=1-g),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!_&&(Xi(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(g,h.d),h=h._next;S&&S.render(r<0?r:S._dur*S._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(c&&eg(this,r,s,a),Xi(this,"onUpdate")),this._repeat&&m!==_&&this.vars.onRepeat&&!s&&this.parent&&Xi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(c&&!this._onUpdate&&eg(this,r,!0,!0),(r||!u)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&ha(this,1),!s&&!(c&&!o)&&(d||o||p)&&(Xi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,a,o,l){mc||Gi.wake(),this._ts||this.play();var u=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||m0(this,u),c=this._ease(u/this._dur),YR(this,r,s,a,o,c,u,l)?this.resetTo(r,s,a,o,1):(Oh(this,0),this.parent||IE(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?_u(this):this.scrollTrigger&&this.scrollTrigger.kill(!!On),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Ws&&Ws.vars.overwrite!==!0)._first||_u(this),this.parent&&a!==this.timeline.totalDuration()&&Al(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?hr(r):o,u=this._ptLookup,c=this._pt,d,f,h,m,v,_,p;if((!s||s==="all")&&ER(o,l))return s==="all"&&(this._pt=0),_u(this);for(d=this._op=this._op||[],s!=="all"&&(Pn(s)&&(v={},Ti(s,function(g){return v[g]=1}),s=v),s=$R(o,s)),p=o.length;p--;)if(~l.indexOf(o[p])){f=u[p],s==="all"?(d[p]=s,m=f,h={}):(h=d[p]=d[p]||{},m=s);for(v in m)_=f&&f[v],_&&((!("kill"in _.d)||_.d.kill(v)===!0)&&Ih(this,_,"_pt"),delete f[v]),h!=="all"&&(h[v]=1)}return this._initted&&!this._pt&&c&&_u(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Fu(1,arguments)},e.delayedCall=function(r,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(r,s,a){return Fu(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,a){return Yt.killTweensOf(r,s,a)},e}(gc);Qi(dn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ti("staggerTo,staggerFrom,staggerFromTo",function(n){dn[n]=function(){var e=new gi,t=tg.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var g0=function(e,t,i){return e[t]=i},eT=function(e,t,i){return e[t](i)},KR=function(e,t,i,r){return e[t](r.fp,i)},ZR=function(e,t,i){return e.setAttribute(t,i)},_0=function(e,t){return nn(e[t])?eT:a0(e[t])&&e.setAttribute?ZR:g0},tT=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},QR=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},nT=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},v0=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},JR=function(e,t,i,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(e,t,i),s=a},eC=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Ih(this,t,"_pt"):t.dep||(i=1),t=r;return!i},tC=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},iT=function(e){for(var t=e._pt,i,r,s,a;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:a=t,t=i}e._pt=s},wi=function(){function n(t,i,r,s,a,o,l,u,c){this.t=i,this.s=s,this.c=a,this.p=r,this.r=o||tT,this.d=l||this,this.set=u||g0,this.pr=c||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=tC,this.m=i,this.mt=s,this.tween=r},n}();Ti(f0+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return c0[n]=1});Zi.TweenMax=Zi.TweenLite=dn;Zi.TimelineLite=Zi.TimelineMax=gi;Yt=new gi({sortChildren:!1,defaults:fc,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});qi.stringFilter=qE;var ja=[],fd={},nC=[],Mx=0,iC=0,vp=function(e){return(fd[e]||nC).map(function(t){return t()})},_c=function(){var e=Date.now(),t=[];e-Mx>2&&(vp("matchMediaInit"),ja.forEach(function(i){var r=i.queries,s=i.conditions,a,o,l,u;for(o in r)a=Br.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,u=1);u&&(i.revert(),l&&t.push(i))}),vp("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),Mx=e,vp("matchMedia"))},rT=function(){function n(t,i){this.selector=i&&ng(i),this.data=[],this._r=[],this.isReverted=!1,this.id=iC++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){nn(i)&&(s=r,r=i,i=nn);var a=this,o=function(){var u=Vt,c=a.selector,d;return u&&u!==a&&u.data.push(a),s&&(a.selector=ng(s)),Vt=a,d=r.apply(a,arguments),nn(d)&&a._r.push(d),Vt=u,a.selector=c,a.isReverted=!1,d};return a.last=o,i===nn?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},e.ignore=function(i){var r=Vt;Vt=null,i(this),Vt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof dn&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var o=s.getTweens(),l=s.data.length,u;l--;)u=s.data[l],u.data==="isFlip"&&(u.revert(),u.getChildren(!0,!0,!1).forEach(function(c){return o.splice(o.indexOf(c),1)}));for(o.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,d){return d.g-c.g||-1/0}).forEach(function(c){return c.t.revert(i)}),l=s.data.length;l--;)u=s.data[l],u instanceof gi?u.data!=="nested"&&(u.scrollTrigger&&u.scrollTrigger.revert(),u.kill()):!(u instanceof dn)&&u.revert&&u.revert(i);s._r.forEach(function(c){return c(i,s)}),s.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r){for(var a=ja.length;a--;)ja[a].id===this.id&&ja.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(_c):o.removeEventListener("change",_c)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n}(),rC=function(){function n(t){this.contexts=[],this.scope=t,Vt&&Vt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){Zr(i)||(i={matches:i});var a=new rT(0,s||this.scope),o=a.conditions={},l,u,c;Vt&&!a.selector&&(a.selector=Vt.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=i;for(u in i)u==="all"?c=1:(l=Br.matchMedia(i[u]),l&&(ja.indexOf(a)<0&&ja.push(a),(o[u]=l.matches)&&(c=1),l.addListener?l.addListener(_c):l.addEventListener("change",_c),(a._mqs||(a._mqs=[])).push(l)));return c&&r(a,function(d){return a.add(null,d)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),nh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return jE(r)})},timeline:function(e){return new gi(e)},getTweensOf:function(e,t){return Yt.getTweensOf(e,t)},getProperty:function(e,t,i,r){Pn(e)&&(e=hr(e)[0]);var s=Va(e||{}).get,a=i?NE:LE;return i==="native"&&(i=""),e&&(t?a((Bi[t]&&Bi[t].get||s)(e,t,i,r)):function(o,l,u){return a((Bi[o]&&Bi[o].get||s)(e,o,l,u))})},quickSetter:function(e,t,i){if(e=hr(e),e.length>1){var r=e.map(function(c){return Pi.quickSetter(c,t,i)}),s=r.length;return function(c){for(var d=s;d--;)r[d](c)}}e=e[0]||{};var a=Bi[t],o=Va(e),l=o.harness&&(o.harness.aliases||{})[t]||t,u=a?function(c){var d=new a;Zo._pt=0,d.init(e,i?c+i:c,Zo,0,[e]),d.render(1,d),Zo._pt&&v0(1,Zo)}:o.set(e,l);return a?u:function(c){return u(e,l,i?c+i:c,o,1)}},quickTo:function(e,t,i){var r,s=Pi.to(e,Qi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),a=function(l,u,c){return s.resetTo(t,l,u,c)};return a.tween=s,a},isTweening:function(e){return Yt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Xa(e.ease,fc.ease)),_x(fc,e||{})},config:function(e){return _x(qi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!Bi[o]&&!Zi[o]&&dc(t+" effect requires "+o+" plugin.")}),pp[t]=function(o,l,u){return i(hr(o),Qi(l||{},s),u)},a&&(gi.prototype[t]=function(o,l,u){return this.add(pp[t](o,Zr(l)?l:(u=l)&&{},this),u)})},registerEase:function(e,t){xt[e]=Xa(t)},parseEase:function(e,t){return arguments.length?Xa(e,t):xt},getById:function(e){return Yt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new gi(e),r,s;for(i.smoothChildTiming=Ei(e.smoothChildTiming),Yt.remove(i),i._dp=0,i._time=i._tTime=Yt._time,r=Yt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof dn&&r.vars.onComplete===r._targets[0]))&&Vr(i,r,r._start-r._delay),r=s;return Vr(Yt,i,0),i},context:function(e,t){return e?new rT(e,t):Vt},matchMedia:function(e){return new rC(e)},matchMediaRefresh:function(){return ja.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||_c()},addEventListener:function(e,t){var i=fd[e]||(fd[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=fd[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:UR,wrapYoyo:OR,distribute:zE,random:GE,snap:HE,normalize:IR,getUnit:$n,clamp:PR,splitColor:YE,toArray:hr,selector:ng,mapRange:WE,pipe:LR,unitize:NR,interpolate:FR,shuffle:BE},install:RE,effects:pp,ticker:Gi,updateRoot:gi.updateRoot,plugins:Bi,globalTimeline:Yt,core:{PropTween:wi,globals:CE,Tween:dn,Timeline:gi,Animation:gc,getCache:Va,_removeLinkedListItem:Ih,reverting:function(){return On},context:function(e){return e&&Vt&&(Vt.data.push(e),e._ctx=Vt),Vt},suppressOverwrites:function(e){return s0=e}}};Ti("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return nh[n]=dn[n]});Gi.add(gi.updateRoot);Zo=nh.to({},{duration:0});var sC=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},aC=function(e,t){var i=e._targets,r,s,a;for(r in t)for(s=i.length;s--;)a=e._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=sC(a,r)),a&&a.modifier&&a.modifier(t[r],e,i[s],r))},xp=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,u;if(Pn(s)&&(l={},Ti(s,function(c){return l[c]=1}),s=l),t){l={};for(u in s)l[u]=t(s[u]);s=l}aC(o,s)}}}},Pi=nh.registerPlugin({name:"attr",init:function(e,t,i,r,s){var a,o,l;this.tween=i;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var i=t._pt;i;)On?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},xp("roundProps",ig),xp("modifiers"),xp("snap",HE))||nh;dn.version=gi.version=Pi.version="3.15.1";AE=1;o0()&&Rl();xt.Power0;xt.Power1;xt.Power2;xt.Power3;xt.Power4;xt.Linear;xt.Quad;xt.Cubic;xt.Quart;xt.Quint;xt.Strong;xt.Elastic;xt.Back;xt.SteppedEase;xt.Bounce;xt.Sine;xt.Expo;xt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ex,Xs,ol,x0,Ba,Tx,S0,oC=function(){return typeof window<"u"},ws={},Na=180/Math.PI,ll=Math.PI/180,_o=Math.atan2,wx=1e8,y0=/([A-Z])/g,lC=/(left|right|width|margin|padding|x)/i,uC=/[\s,\(]\S/,Wr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},sg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},cC=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},fC=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},dC=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},hC=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},sT=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},aT=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},pC=function(e,t,i){return e.style[t]=i},mC=function(e,t,i){return e.style.setProperty(t,i)},gC=function(e,t,i){return e._gsap[t]=i},_C=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},vC=function(e,t,i,r,s){var a=e._gsap;a.scaleX=a.scaleY=i,a.renderTransform(s,a)},xC=function(e,t,i,r,s){var a=e._gsap;a[t]=i,a.renderTransform(s,a)},$t="transform",Ai=$t+"Origin",SC=function n(e,t){var i=this,r=this.target,s=r.style,a=r._gsap;if(e in ws&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Wr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return i.tfm[o]=ls(r,o)}):this.tfm[e]=a.x?a[e]:ls(r,e),e===Ai&&(this.tfm.zOrigin=a.zOrigin);else return Wr.transform.split(",").forEach(function(o){return n.call(i,o,t)});if(this.props.indexOf($t)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Ai,t,"")),e=$t}(s||t)&&this.props.push(e,t,s[e])},oT=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},yC=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(y0,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=S0(),(!s||!s.isStart)&&!i[$t]&&(oT(i),r.zOrigin&&i[Ai]&&(i[Ai]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},lT=function(e,t){var i={target:e,props:[],revert:yC,save:SC};return e._gsap||Pi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},uT,ag=function(e,t){var i=Xs.createElementNS?Xs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Xs.createElement(e);return i&&i.style?i:Xs.createElement(e)},ji=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(y0,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,Cl(t)||t,1)||""},Ax="O,Moz,ms,Ms,Webkit".split(","),Cl=function(e,t,i){var r=t||Ba,s=r.style,a=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Ax[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Ax[a]:"")+e},og=function(){oC()&&window.document&&(Ex=window,Xs=Ex.document,ol=Xs.documentElement,Ba=ag("div")||{style:{}},ag("div"),$t=Cl($t),Ai=$t+"Origin",Ba.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",uT=!!Cl("perspective"),S0=Pi.core.reverting,x0=1)},Rx=function(e){var t=e.ownerSVGElement,i=ag("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),ol.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),ol.removeChild(i),s},Cx=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},cT=function(e){var t,i;try{t=e.getBBox()}catch{t=Rx(e),i=1}return t&&(t.width||t.height)||i||(t=Rx(e)),t&&!t.width&&!t.x&&!t.y?{x:+Cx(e,["x","cx","x1"])||0,y:+Cx(e,["y","cy","y1"])||0,width:0,height:0}:t},fT=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&cT(e))},pa=function(e,t){if(t){var i=e.style,r;t in ws&&t!==Ai&&(t=$t),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(y0,"-$1").toLowerCase())):i.removeAttribute(t)}},js=function(e,t,i,r,s,a){var o=new wi(e._pt,t,i,0,1,a?aT:sT);return e._pt=o,o.b=r,o.e=s,e._props.push(i),o},bx={deg:1,rad:1,turn:1},MC={grid:1,flex:1},ma=function n(e,t,i,r){var s=parseFloat(i)||0,a=(i+"").trim().substr((s+"").length)||"px",o=Ba.style,l=lC.test(t),u=e.tagName.toLowerCase()==="svg",c=(u?"client":"offset")+(l?"Width":"Height"),d=100,f=r==="px",h=r==="%",m,v,_,p;if(r===a||!s||bx[r]||bx[a])return s;if(a!=="px"&&!f&&(s=n(e,t,i,"px")),p=e.getCTM&&fT(e),(h||a==="%")&&(ws[t]||~t.indexOf("adius")))return m=p?e.getBBox()[l?"width":"height"]:e[c],rn(h?s/m*d:s/100*m);if(o[l?"width":"height"]=d+(f?a:r),v=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!u?e:e.parentNode,p&&(v=(e.ownerSVGElement||{}).parentNode),(!v||v===Xs||!v.appendChild)&&(v=Xs.body),_=v._gsap,_&&h&&_.width&&l&&_.time===Gi.time&&!_.uncache)return rn(s/_.width*d);if(h&&(t==="height"||t==="width")){var g=e.style[t];e.style[t]=d+r,m=e[c],g?e.style[t]=g:pa(e,t)}else(h||a==="%")&&!MC[ji(v,"display")]&&(o.position=ji(e,"position")),v===e&&(o.position="static"),v.appendChild(Ba),m=Ba[c],v.removeChild(Ba),o.position="absolute";return l&&h&&(_=Va(v),_.time=Gi.time,_.width=v[c]),rn(f?m*s/d:m&&s?d/m*s:0)},ls=function(e,t,i,r){var s;return x0||og(),t in Wr&&t!=="transform"&&(t=Wr[t],~t.indexOf(",")&&(t=t.split(",")[0])),ws[t]&&t!=="transform"?(s=xc(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:rh(ji(e,Ai))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=ih[t]&&ih[t](e,t,i)||ji(e,t)||PE(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?ma(e,t,s,i)+i:s},EC=function(e,t,i,r){if(!i||i==="none"){var s=Cl(t,e,1),a=s&&ji(e,s,1);a&&a!==i?(t=s,i=a):t==="borderColor"&&(i=ji(e,"borderTopColor"))}var o=new wi(this._pt,e.style,t,0,1,nT),l=0,u=0,c,d,f,h,m,v,_,p,g,S,y,E;if(o.b=i,o.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=ji(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(v=e.style[t],e.style[t]=r,r=ji(e,t)||r,v?e.style[t]=v:pa(e,t)),c=[i,r],qE(c),i=c[0],r=c[1],f=i.match(Ko)||[],E=r.match(Ko)||[],E.length){for(;d=Ko.exec(r);)_=d[0],g=r.substring(l,d.index),m?m=(m+1)%5:(g.substr(-5)==="rgba("||g.substr(-5)==="hsla(")&&(m=1),_!==(v=f[u++]||"")&&(h=parseFloat(v)||0,y=v.substr((h+"").length),_.charAt(1)==="="&&(_=al(h,_)+y),p=parseFloat(_),S=_.substr((p+"").length),l=Ko.lastIndex-S.length,S||(S=S||qi.units[t]||y,l===r.length&&(r+=S,o.e+=S)),y!==S&&(h=ma(e,t,v,S)||0),o._pt={_next:o._pt,p:g||u===1?g:",",s:h,c:p-h,m:m&&m<4||t==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=t==="display"&&r==="none"?aT:sT;return wE.test(r)&&(o.e=0),this._pt=o,o},Px={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},TC=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=Px[i]||i,t[1]=Px[r]||r,t.join(" ")},wC=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,a=i._gsap,o,l,u;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),u=s.length;--u>-1;)o=s[u],ws[o]&&(l=1,o=o==="transformOrigin"?Ai:$t),pa(i,o);l&&(pa(i,$t),a&&(a.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",xc(i,1),a.uncache=1,oT(r)))}},ih={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var a=e._pt=new wi(e._pt,t,i,0,0,wC);return a.u=r,a.pr=-10,a.tween=s,e._props.push(i),1}}},vc=[1,0,0,1,0,0],dT={},hT=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Dx=function(e){var t=ji(e,$t);return hT(t)?vc:t.substr(7).match(TE).map(rn)},M0=function(e,t){var i=e._gsap||Va(e),r=e.style,s=Dx(e),a,o,l,u;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?vc:s):(s===vc&&!e.offsetParent&&e!==ol&&!i.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(u=1,o=e.nextElementSibling,ol.appendChild(e)),s=Dx(e),l?r.display=l:pa(e,"display"),u&&(o?a.insertBefore(e,o):a?a.appendChild(e):ol.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},lg=function(e,t,i,r,s,a){var o=e._gsap,l=s||M0(e,!0),u=o.xOrigin||0,c=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,h=l[0],m=l[1],v=l[2],_=l[3],p=l[4],g=l[5],S=t.split(" "),y=parseFloat(S[0])||0,E=parseFloat(S[1])||0,T,x,M,D;i?l!==vc&&(x=h*_-m*v)&&(M=y*(_/x)+E*(-v/x)+(v*g-_*p)/x,D=y*(-m/x)+E*(h/x)-(h*g-m*p)/x,y=M,E=D):(T=cT(e),y=T.x+(~S[0].indexOf("%")?y/100*T.width:y),E=T.y+(~(S[1]||S[0]).indexOf("%")?E/100*T.height:E)),r||r!==!1&&o.smooth?(p=y-u,g=E-c,o.xOffset=d+(p*h+g*v)-p,o.yOffset=f+(p*m+g*_)-g):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=E,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!i,e.style[Ai]="0px 0px",a&&(js(a,o,"xOrigin",u,y),js(a,o,"yOrigin",c,E),js(a,o,"xOffset",d,o.xOffset),js(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",y+" "+E)},xc=function(e,t){var i=e._gsap||new ZE(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,a="px",o="deg",l=getComputedStyle(e),u=ji(e,Ai)||"0",c,d,f,h,m,v,_,p,g,S,y,E,T,x,M,D,C,L,U,X,N,G,Y,F,z,k,b,K,ce,Fe,q,le;return c=d=f=v=_=p=g=S=y=0,h=m=1,i.svg=!!(e.getCTM&&fT(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[$t]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[$t]!=="none"?l[$t]:"")),r.scale=r.rotate=r.translate="none"),x=M0(e,i.svg),i.svg&&(i.uncache?(z=e.getBBox(),u=i.xOrigin-z.x+"px "+(i.yOrigin-z.y)+"px",F=""):F=!t&&e.getAttribute("data-svg-origin"),lg(e,F||u,!!F||i.originIsAbsolute,i.smooth!==!1,x)),E=i.xOrigin||0,T=i.yOrigin||0,x!==vc&&(L=x[0],U=x[1],X=x[2],N=x[3],c=G=x[4],d=Y=x[5],x.length===6?(h=Math.sqrt(L*L+U*U),m=Math.sqrt(N*N+X*X),v=L||U?_o(U,L)*Na:0,g=X||N?_o(X,N)*Na+v:0,g&&(m*=Math.abs(Math.cos(g*ll))),i.svg&&(c-=E-(E*L+T*X),d-=T-(E*U+T*N))):(le=x[6],Fe=x[7],b=x[8],K=x[9],ce=x[10],q=x[11],c=x[12],d=x[13],f=x[14],M=_o(le,ce),_=M*Na,M&&(D=Math.cos(-M),C=Math.sin(-M),F=G*D+b*C,z=Y*D+K*C,k=le*D+ce*C,b=G*-C+b*D,K=Y*-C+K*D,ce=le*-C+ce*D,q=Fe*-C+q*D,G=F,Y=z,le=k),M=_o(-X,ce),p=M*Na,M&&(D=Math.cos(-M),C=Math.sin(-M),F=L*D-b*C,z=U*D-K*C,k=X*D-ce*C,q=N*C+q*D,L=F,U=z,X=k),M=_o(U,L),v=M*Na,M&&(D=Math.cos(M),C=Math.sin(M),F=L*D+U*C,z=G*D+Y*C,U=U*D-L*C,Y=Y*D-G*C,L=F,G=z),_&&Math.abs(_)+Math.abs(v)>359.9&&(_=v=0,p=180-p),h=rn(Math.sqrt(L*L+U*U+X*X)),m=rn(Math.sqrt(Y*Y+le*le)),M=_o(G,Y),g=Math.abs(M)>2e-4?M*Na:0,y=q?1/(q<0?-q:q):0),i.svg&&(F=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!hT(ji(e,$t)),F&&e.setAttribute("transform",F))),Math.abs(g)>90&&Math.abs(g)<270&&(s?(h*=-1,g+=v<=0?180:-180,v+=v<=0?180:-180):(m*=-1,g+=g<=0?180:-180)),t=t||i.uncache,i.x=c-((i.xPercent=c&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+a,i.y=d-((i.yPercent=d&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+a,i.z=f+a,i.scaleX=rn(h),i.scaleY=rn(m),i.rotation=rn(v)+o,i.rotationX=rn(_)+o,i.rotationY=rn(p)+o,i.skewX=g+o,i.skewY=S+o,i.transformPerspective=y+a,(i.zOrigin=parseFloat(u.split(" ")[2])||!t&&i.zOrigin||0)&&(r[Ai]=rh(u)),i.xOffset=i.yOffset=0,i.force3D=qi.force3D,i.renderTransform=i.svg?RC:uT?pT:AC,i.uncache=0,i},rh=function(e){return(e=e.split(" "))[0]+" "+e[1]},Sp=function(e,t,i){var r=$n(t);return rn(parseFloat(t)+parseFloat(ma(e,"x",i+"px",r)))+r},AC=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,pT(e,t)},wa="0deg",nu="0px",Aa=") ",pT=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.z,u=i.rotation,c=i.rotationY,d=i.rotationX,f=i.skewX,h=i.skewY,m=i.scaleX,v=i.scaleY,_=i.transformPerspective,p=i.force3D,g=i.target,S=i.zOrigin,y="",E=p==="auto"&&e&&e!==1||p===!0;if(S&&(d!==wa||c!==wa)){var T=parseFloat(c)*ll,x=Math.sin(T),M=Math.cos(T),D;T=parseFloat(d)*ll,D=Math.cos(T),a=Sp(g,a,x*D*-S),o=Sp(g,o,-Math.sin(T)*-S),l=Sp(g,l,M*D*-S+S)}_!==nu&&(y+="perspective("+_+Aa),(r||s)&&(y+="translate("+r+"%, "+s+"%) "),(E||a!==nu||o!==nu||l!==nu)&&(y+=l!==nu||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Aa),u!==wa&&(y+="rotate("+u+Aa),c!==wa&&(y+="rotateY("+c+Aa),d!==wa&&(y+="rotateX("+d+Aa),(f!==wa||h!==wa)&&(y+="skew("+f+", "+h+Aa),(m!==1||v!==1)&&(y+="scale("+m+", "+v+Aa),g.style[$t]=y||"translate(0, 0)"},RC=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.rotation,u=i.skewX,c=i.skewY,d=i.scaleX,f=i.scaleY,h=i.target,m=i.xOrigin,v=i.yOrigin,_=i.xOffset,p=i.yOffset,g=i.forceCSS,S=parseFloat(a),y=parseFloat(o),E,T,x,M,D;l=parseFloat(l),u=parseFloat(u),c=parseFloat(c),c&&(c=parseFloat(c),u+=c,l+=c),l||u?(l*=ll,u*=ll,E=Math.cos(l)*d,T=Math.sin(l)*d,x=Math.sin(l-u)*-f,M=Math.cos(l-u)*f,u&&(c*=ll,D=Math.tan(u-c),D=Math.sqrt(1+D*D),x*=D,M*=D,c&&(D=Math.tan(c),D=Math.sqrt(1+D*D),E*=D,T*=D)),E=rn(E),T=rn(T),x=rn(x),M=rn(M)):(E=d,M=f,T=x=0),(S&&!~(a+"").indexOf("px")||y&&!~(o+"").indexOf("px"))&&(S=ma(h,"x",a,"px"),y=ma(h,"y",o,"px")),(m||v||_||p)&&(S=rn(S+m-(m*E+v*x)+_),y=rn(y+v-(m*T+v*M)+p)),(r||s)&&(D=h.getBBox(),S=rn(S+r/100*D.width),y=rn(y+s/100*D.height)),D="matrix("+E+","+T+","+x+","+M+","+S+","+y+")",h.setAttribute("transform",D),g&&(h.style[$t]=D)},CC=function(e,t,i,r,s){var a=360,o=Pn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Na:1),u=l-r,c=r+u+"deg",d,f;return o&&(d=s.split("_")[1],d==="short"&&(u%=a,u!==u%(a/2)&&(u+=u<0?a:-a)),d==="cw"&&u<0?u=(u+a*wx)%a-~~(u/a)*a:d==="ccw"&&u>0&&(u=(u-a*wx)%a-~~(u/a)*a)),e._pt=f=new wi(e._pt,t,i,r,u,cC),f.e=c,f.u="deg",e._props.push(i),f},Lx=function(e,t){for(var i in t)e[i]=t[i];return e},bC=function(e,t,i){var r=Lx({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,u,c,d,f,h,m;r.svg?(u=i.getAttribute("transform"),i.setAttribute("transform",""),a[$t]=t,o=xc(i,1),pa(i,$t),i.setAttribute("transform",u)):(u=getComputedStyle(i)[$t],a[$t]=t,o=xc(i,1),a[$t]=u);for(l in ws)u=r[l],c=o[l],u!==c&&s.indexOf(l)<0&&(h=$n(u),m=$n(c),d=h!==m?ma(i,l,u,m):parseFloat(u),f=parseFloat(c),e._pt=new wi(e._pt,o,l,d,f-d,sg),e._pt.u=m||0,e._props.push(l));Lx(o,r)};Ti("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",a=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(o){return e<2?n+o:"border"+o+n});ih[e>1?"border"+n:n]=function(o,l,u,c,d){var f,h;if(arguments.length<4)return f=a.map(function(m){return ls(o,m,u)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(c+"").split(" "),h={},a.forEach(function(m,v){return h[m]=f[v]=f[v]||f[(v-1)/2|0]}),o.init(l,h,d)}});var mT={name:"css",register:og,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var a=this._props,o=e.style,l=i.vars.startAt,u,c,d,f,h,m,v,_,p,g,S,y,E,T,x,M,D;x0||og(),this.styles=this.styles||lT(e),M=this.styles.props,this.tween=i;for(v in t)if(v!=="autoRound"&&(c=t[v],!(Bi[v]&&QE(v,t,i,r,e,s)))){if(h=typeof c,m=ih[v],h==="function"&&(c=c.call(i,r,e,s),h=typeof c),h==="string"&&~c.indexOf("random(")&&(c=pc(c)),m)m(this,e,v,c,i)&&(x=1);else if(v.substr(0,2)==="--")u=(getComputedStyle(e).getPropertyValue(v)+"").trim(),c+="",aa.lastIndex=0,aa.test(u)||(_=$n(u),p=$n(c),p?_!==p&&(u=ma(e,v,u,p)+p):_&&(c+=_)),this.add(o,"setProperty",u,c,r,s,0,0,v),a.push(v),M.push(v,0,o[v]);else if(h!=="undefined"){if(l&&v in l?(u=typeof l[v]=="function"?l[v].call(i,r,e,s):l[v],Pn(u)&&~u.indexOf("random(")&&(u=pc(u)),$n(u+"")||u==="auto"||(u+=qi.units[v]||$n(ls(e,v))||""),(u+"").charAt(1)==="="&&(u=ls(e,v))):u=ls(e,v),f=parseFloat(u),g=h==="string"&&c.charAt(1)==="="&&c.substr(0,2),g&&(c=c.substr(2)),d=parseFloat(c),v in Wr&&(v==="autoAlpha"&&(f===1&&ls(e,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,o.visibility),js(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),v!=="scale"&&v!=="transform"&&(v=Wr[v],~v.indexOf(",")&&(v=v.split(",")[0]))),S=v in ws,S){if(this.styles.save(v),D=c,h==="string"&&c.substring(0,6)==="var(--"){if(c=ji(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=c,c=ji(e,"perspective"),C?e.style.perspective=C:pa(e,"perspective")}d=parseFloat(c)}if(y||(E=e._gsap,E.renderTransform&&!t.parseTransform||xc(e,t.parseTransform),T=t.smoothOrigin!==!1&&E.smooth,y=this._pt=new wi(this._pt,o,$t,0,1,E.renderTransform,E,0,-1),y.dep=1),v==="scale")this._pt=new wi(this._pt,E,"scaleY",E.scaleY,(g?al(E.scaleY,g+d):d)-E.scaleY||0,sg),this._pt.u=0,a.push("scaleY",v),v+="X";else if(v==="transformOrigin"){M.push(Ai,0,o[Ai]),c=TC(c),E.svg?lg(e,c,0,T,0,this):(p=parseFloat(c.split(" ")[2])||0,p!==E.zOrigin&&js(this,E,"zOrigin",E.zOrigin,p),js(this,o,v,rh(u),rh(c)));continue}else if(v==="svgOrigin"){lg(e,c,1,T,0,this);continue}else if(v in dT){CC(this,E,v,f,g?al(f,g+c):c);continue}else if(v==="smoothOrigin"){js(this,E,"smooth",E.smooth,c);continue}else if(v==="force3D"){E[v]=c;continue}else if(v==="transform"){bC(this,c,e);continue}}else v in o||(v=Cl(v)||v);if(S||(d||d===0)&&(f||f===0)&&!uC.test(c)&&v in o)_=(u+"").substr((f+"").length),d||(d=0),p=$n(c)||(v in qi.units?qi.units[v]:_),_!==p&&(f=ma(e,v,u,p)),this._pt=new wi(this._pt,S?E:o,v,f,(g?al(f,g+d):d)-f,!S&&(p==="px"||v==="zIndex")&&t.autoRound!==!1?hC:sg),this._pt.u=p||0,S&&D!==c?(this._pt.b=u,this._pt.e=D,this._pt.r=dC):_!==p&&p!=="%"&&(this._pt.b=u,this._pt.r=fC);else if(v in o)EC.call(this,e,v,u,g?g+c:c);else if(v in e)this.add(e,v,u||e[v],g?g+c:c,r,s);else if(v!=="parseTransform"){u0(v,c);continue}S||(v in o?M.push(v,0,o[v]):typeof e[v]=="function"?M.push(v,2,e[v]()):M.push(v,1,u||e[v])),a.push(v)}}x&&iT(this)},render:function(e,t){if(t.tween._time||!S0())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:ls,aliases:Wr,getSetter:function(e,t,i){var r=Wr[t];return r&&r.indexOf(",")<0&&(t=r),t in ws&&t!==Ai&&(e._gsap.x||ls(e,"x"))?i&&Tx===i?t==="scale"?_C:gC:(Tx=i||{})&&(t==="scale"?vC:xC):e.style&&!a0(e.style[t])?pC:~t.indexOf("-")?mC:_0(e,t)},core:{_removeProperty:pa,_getMatrix:M0}};Pi.utils.checkPrefix=Cl;Pi.core.getStyleSaver=lT;(function(n,e,t,i){var r=Ti(n+","+e+","+t,function(s){ws[s]=1});Ti(e,function(s){qi.units[s]="deg",dT[s]=1}),Wr[r[13]]=n+","+e,Ti(i,function(s){var a=s.split(":");Wr[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ti("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){qi.units[n]="px"});Pi.registerPlugin(mT);var Xe=Pi.registerPlugin(mT)||Pi;Xe.core.Tween;function PC(n,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(n,i.key,i)}}function DC(n,e,t){return e&&PC(n.prototype,e),n}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Nn,dd,_i,Ys,$s,ul,gT,Ia,cl,_T,hs,Er,vT,xT=function(){return Nn||typeof window<"u"&&(Nn=window.gsap)&&Nn.registerPlugin&&Nn},ST=1,Qo=[],lt=[],Kr=[],Bu=Date.now,ug=function(e,t){return t},LC=function(){var e=cl.core,t=e.bridge||{},i=e._scrollers,r=e._proxies;i.push.apply(i,lt),r.push.apply(r,Kr),lt=i,Kr=r,ug=function(a,o){return t[a](o)}},oa=function(e,t){return~Kr.indexOf(e)&&Kr[Kr.indexOf(e)+1][t]},zu=function(e){return!!~_T.indexOf(e)},ii=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:r!==!1,capture:!!s})},ni=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},lf="scrollLeft",uf="scrollTop",cg=function(){return hs&&hs.isPressed||lt.cache++},sh=function(e,t){var i=function r(s){if(s||s===0){ST&&_i.history.scrollRestoration!=="manual"&&(_i.history.scrollRestoration="manual");var a=hs&&hs.isPressed;s=r.v=Math.round(s)||(hs&&hs.iOS?1:0),e(s),r.cacheID=lt.cache,a&&ug("ss",s)}else(t||lt.cache!==r.cacheID||ug("ref"))&&(r.cacheID=lt.cache,r.v=e());return r.v+r.offset};return i.offset=0,e&&i},ci={s:lf,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:sh(function(n){return arguments.length?_i.scrollTo(n,Sn.sc()):_i.pageXOffset||Ys[lf]||$s[lf]||ul[lf]||0})},Sn={s:uf,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:ci,sc:sh(function(n){return arguments.length?_i.scrollTo(ci.sc(),n):_i.pageYOffset||Ys[uf]||$s[uf]||ul[uf]||0})},pi=function(e,t){return(t&&t._ctx&&t._ctx.selector||Nn.utils.toArray)(e)[0]||(typeof e=="string"&&Nn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},NC=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},ga=function(e,t){var i=t.s,r=t.sc;zu(e)&&(e=Ys.scrollingElement||$s);var s=lt.indexOf(e),a=r===Sn.sc?1:2;!~s&&(s=lt.push(e)-1),lt[s+a]||ii(e,"scroll",cg);var o=lt[s+a],l=o||(lt[s+a]=sh(oa(e,i),!0)||(zu(e)?r:sh(function(u){return arguments.length?e[i]=u:e[i]})));return l.target=e,o||(l.smooth=Nn.getProperty(e,"scrollBehavior")==="smooth"),l},fg=function(e,t,i){var r=e,s=e,a=Bu(),o=a,l=t||50,u=Math.max(500,l*3),c=function(m,v){var _=Bu();v||_-a>l?(s=r,r=m,o=a,a=_):i?r+=m:r=s+(m-s)/(_-o)*(a-o)},d=function(){s=r=i?0:r,o=a=0},f=function(m){var v=o,_=s,p=Bu();return(m||m===0)&&m!==r&&c(m),a===o||p-o>u?0:(r+(i?_:-_))/((i?p:a)-v)*1e3};return{update:c,reset:d,getVelocity:f}},iu=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Nx=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},yT=function(){cl=Nn.core.globals().ScrollTrigger,cl&&cl.core&&LC()},MT=function(e){return Nn=e||xT(),!dd&&Nn&&typeof document<"u"&&document.body&&(_i=window,Ys=document,$s=Ys.documentElement,ul=Ys.body,_T=[_i,Ys,$s,ul],Nn.utils.clamp,vT=Nn.core.context||function(){},Ia="onpointerenter"in ul?"pointer":"mouse",gT=an.isTouch=_i.matchMedia&&_i.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in _i||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Er=an.eventTypes=("ontouchstart"in $s?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in $s?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ST=0},500),dd=1),cl||yT(),dd};ci.op=Sn;lt.cache=0;var an=function(){function n(t){this.init(t)}var e=n.prototype;return e.init=function(i){dd||MT(Nn)||console.warn("Please gsap.registerPlugin(Observer)"),cl||yT();var r=i.tolerance,s=i.dragMinimum,a=i.type,o=i.target,l=i.lineHeight,u=i.debounce,c=i.preventDefault,d=i.onStop,f=i.onStopDelay,h=i.ignore,m=i.wheelSpeed,v=i.event,_=i.onDragStart,p=i.onDragEnd,g=i.onDrag,S=i.onPress,y=i.onRelease,E=i.onRight,T=i.onLeft,x=i.onUp,M=i.onDown,D=i.onChangeX,C=i.onChangeY,L=i.onChange,U=i.onToggleX,X=i.onToggleY,N=i.onHover,G=i.onHoverEnd,Y=i.onMove,F=i.ignoreCheck,z=i.isNormalizer,k=i.onGestureStart,b=i.onGestureEnd,K=i.onWheel,ce=i.onEnable,Fe=i.onDisable,q=i.onClick,le=i.scrollSpeed,he=i.capture,Ee=i.allowClicks,pe=i.lockAxis,De=i.onLockAxis;this.target=o=pi(o)||$s,this.vars=i,h&&(h=Nn.utils.toArray(h)),r=r||1e-9,s=s||0,m=m||1,le=le||1,a=a||"wheel,touch,pointer",u=u!==!1,l||(l=parseFloat(_i.getComputedStyle(ul).lineHeight)||22);var vt,we,$e,Ie,Ge,ut,ct,Z=this,He=0,qe=0,Pe=i.passive||!c&&i.passive!==!1,We=ga(o,ci),it=ga(o,Sn),Mt=We(),B=it(),nt=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Er[0]==="pointerdown",ft=zu(o),je=o.ownerDocument||Ys,ae=[0,0,0],Ye=[0,0,0],be=0,ze=function(){return be=Bu()},P=function(xe,se){return(Z.event=xe)&&h&&NC(xe.target,h)||se&&nt&&xe.pointerType!=="touch"||F&&F(xe,se)},w=function(){Z._vx.reset(),Z._vy.reset(),we.pause(),d&&d(Z)},H=function(){var xe=Z.deltaX=Nx(ae),se=Z.deltaY=Nx(Ye),ne=Math.abs(xe)>=r,ye=Math.abs(se)>=r;L&&(ne||ye)&&L(Z,xe,se,ae,Ye),ne&&(E&&Z.deltaX>0&&E(Z),T&&Z.deltaX<0&&T(Z),D&&D(Z),U&&Z.deltaX<0!=He<0&&U(Z),He=Z.deltaX,ae[0]=ae[1]=ae[2]=0),ye&&(M&&Z.deltaY>0&&M(Z),x&&Z.deltaY<0&&x(Z),C&&C(Z),X&&Z.deltaY<0!=qe<0&&X(Z),qe=Z.deltaY,Ye[0]=Ye[1]=Ye[2]=0),(Ie||$e)&&(Y&&Y(Z),$e&&(_&&$e===1&&_(Z),g&&g(Z),$e=0),Ie=!1),ut&&!(ut=!1)&&De&&De(Z),Ge&&(K(Z),Ge=!1),vt=0},oe=function(xe,se,ne){ae[ne]+=xe,Ye[ne]+=se,Z._vx.update(xe),Z._vy.update(se),u?vt||(vt=requestAnimationFrame(H)):H()},re=function(xe,se){pe&&!ct&&(Z.axis=ct=Math.abs(xe)>Math.abs(se)?"x":"y",ut=!0),ct!=="y"&&(ae[2]+=xe,Z._vx.update(xe,!0)),ct!=="x"&&(Ye[2]+=se,Z._vy.update(se,!0)),u?vt||(vt=requestAnimationFrame(H)):H()},me=function(xe){if(!P(xe,1)){xe=iu(xe,c);var se=xe.clientX,ne=xe.clientY,ye=se-Z.x,ie=ne-Z.y,Re=Z.isDragging;Z.x=se,Z.y=ne,(Re||(ye||ie)&&(Math.abs(Z.startX-se)>=s||Math.abs(Z.startY-ne)>=s))&&($e||($e=Re?2:1),Re||(Z.isDragging=!0),re(ye,ie))}},Se=Z.onPress=function(ue){P(ue,1)||ue&&ue.button||(Z.axis=ct=null,we.pause(),Z.isPressed=!0,ue=iu(ue),He=qe=0,Z.startX=Z.x=ue.clientX,Z.startY=Z.y=ue.clientY,Z._vx.reset(),Z._vy.reset(),ii(z?o:je,Er[1],me,Pe,!0),Z.deltaX=Z.deltaY=0,S&&S(Z))},j=Z.onRelease=function(ue){if(!P(ue,1)){ni(z?o:je,Er[1],me,!0);var xe=!isNaN(Z.y-Z.startY),se=Z.isDragging,ne=se&&(Math.abs(Z.x-Z.startX)>3||Math.abs(Z.y-Z.startY)>3),ye=iu(ue);!ne&&xe&&(Z._vx.reset(),Z._vy.reset(),c&&Ee&&Nn.delayedCall(.08,function(){if(Bu()-be>300&&!ue.defaultPrevented){if(ue.target.click)ue.target.click();else if(je.createEvent){var ie=je.createEvent("MouseEvents");ie.initMouseEvent("click",!0,!0,_i,1,ye.screenX,ye.screenY,ye.clientX,ye.clientY,!1,!1,!1,!1,0,null),ue.target.dispatchEvent(ie)}}})),Z.isDragging=Z.isGesturing=Z.isPressed=!1,d&&se&&!z&&we.restart(!0),$e&&H(),p&&se&&p(Z),y&&y(Z,ne)}},te=function(xe){return xe.touches&&xe.touches.length>1&&(Z.isGesturing=!0)&&k(xe,Z.isDragging)},de=function(){return(Z.isGesturing=!1)||b(Z)},I=function(xe){if(!P(xe)){var se=We(),ne=it();oe((se-Mt)*le,(ne-B)*le,1),Mt=se,B=ne,d&&we.restart(!0)}},ee=function(xe){if(!P(xe)){xe=iu(xe,c),K&&(Ge=!0);var se=(xe.deltaMode===1?l:xe.deltaMode===2?_i.innerHeight:1)*m;oe(xe.deltaX*se,xe.deltaY*se,0),d&&!z&&we.restart(!0)}},J=function(xe){if(!P(xe)){var se=xe.clientX,ne=xe.clientY,ye=se-Z.x,ie=ne-Z.y;Z.x=se,Z.y=ne,Ie=!0,d&&we.restart(!0),(ye||ie)&&re(ye,ie)}},_e=function(xe){Z.event=xe,N(Z)},fe=function(xe){Z.event=xe,G(Z)},ve=function(xe){return P(xe)||iu(xe,c)&&q(Z)};we=Z._dc=Nn.delayedCall(f||.25,w).pause(),Z.deltaX=Z.deltaY=0,Z._vx=fg(0,50,!0),Z._vy=fg(0,50,!0),Z.scrollX=We,Z.scrollY=it,Z.isDragging=Z.isGesturing=Z.isPressed=!1,vT(this),Z.enable=function(ue){return Z.isEnabled||(ii(ft?je:o,"scroll",cg),a.indexOf("scroll")>=0&&ii(ft?je:o,"scroll",I,Pe,he),a.indexOf("wheel")>=0&&ii(o,"wheel",ee,Pe,he),(a.indexOf("touch")>=0&&gT||a.indexOf("pointer")>=0)&&(ii(o,Er[0],Se,Pe,he),ii(je,Er[2],j),ii(je,Er[3],j),Ee&&ii(o,"click",ze,!0,!0),q&&ii(o,"click",ve),k&&ii(je,"gesturestart",te),b&&ii(je,"gestureend",de),N&&ii(o,Ia+"enter",_e),G&&ii(o,Ia+"leave",fe),Y&&ii(o,Ia+"move",J)),Z.isEnabled=!0,Z.isDragging=Z.isGesturing=Z.isPressed=Ie=$e=!1,Z._vx.reset(),Z._vy.reset(),Mt=We(),B=it(),ue&&ue.type&&Se(ue),ce&&ce(Z)),Z},Z.disable=function(){Z.isEnabled&&(Qo.filter(function(ue){return ue!==Z&&zu(ue.target)}).length||ni(ft?je:o,"scroll",cg),Z.isPressed&&(Z._vx.reset(),Z._vy.reset(),ni(z?o:je,Er[1],me,!0)),ni(ft?je:o,"scroll",I,he),ni(o,"wheel",ee,he),ni(o,Er[0],Se,he),ni(je,Er[2],j),ni(je,Er[3],j),ni(o,"click",ze,!0),ni(o,"click",ve),ni(je,"gesturestart",te),ni(je,"gestureend",de),ni(o,Ia+"enter",_e),ni(o,Ia+"leave",fe),ni(o,Ia+"move",J),Z.isEnabled=Z.isPressed=Z.isDragging=!1,Fe&&Fe(Z))},Z.kill=Z.revert=function(){Z.disable();var ue=Qo.indexOf(Z);ue>=0&&Qo.splice(ue,1),hs===Z&&(hs=0)},Qo.push(Z),z&&zu(o)&&(hs=Z),Z.enable(v)},DC(n,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),n}();an.version="3.15.1";an.create=function(n){return new an(n)};an.register=MT;an.getAll=function(){return Qo.slice()};an.getById=function(n){return Qo.filter(function(e){return e.vars.id===n})[0]};xT()&&Nn.registerPlugin(an);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ne,Uo,ot,Ct,Hi,Rt,E0,ah,Sc,Hu,xu,cf,Xn,Fh,dg,oi,Ix,Ux,Oo,ET,yp,TT,si,hg,wT,AT,Us,pg,T0,fl,w0,la,mg,Mp,ff=1,jn=Date.now,Ep=jn(),mr=0,Su=0,Ox=function(e,t,i){var r=ki(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},Fx=function(e,t){return t&&(!ki(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},IC=function n(){return Su&&requestAnimationFrame(n)},kx=function(){return Fh=1},Bx=function(){return Fh=0},zr=function(e){return e},yu=function(e){return Math.round(e*1e5)/1e5||0},RT=function(){return typeof window<"u"},CT=function(){return Ne||RT()&&(Ne=window.gsap)&&Ne.registerPlugin&&Ne},no=function(e){return!!~E0.indexOf(e)},bT=function(e){return(e==="Height"?w0:ot["inner"+e])||Hi["client"+e]||Rt["client"+e]},PT=function(e){return oa(e,"getBoundingClientRect")||(no(e)?function(){return _d.width=ot.innerWidth,_d.height=w0,_d}:function(){return us(e)})},UC=function(e,t,i){var r=i.d,s=i.d2,a=i.a;return(a=oa(e,"getBoundingClientRect"))?function(){return a()[r]}:function(){return(t?bT(s):e["client"+s])||0}},OC=function(e,t){return!t||~Kr.indexOf(e)?PT(e):function(){return _d}},Xr=function(e,t){var i=t.s,r=t.d2,s=t.d,a=t.a;return Math.max(0,(i="scroll"+r)&&(a=oa(e,i))?a()-PT(e)()[s]:no(e)?(Hi[i]||Rt[i])-bT(r):e[i]-e["offset"+r])},df=function(e,t){for(var i=0;i<Oo.length;i+=3)(!t||~t.indexOf(Oo[i+1]))&&e(Oo[i],Oo[i+1],Oo[i+2])},ki=function(e){return typeof e=="string"},qn=function(e){return typeof e=="function"},Mu=function(e){return typeof e=="number"},Ua=function(e){return typeof e=="object"},ru=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},vo=function(e,t,i){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);r&&r.totalTime&&(e.callbackAnimation=r)}},xo=Math.abs,DT="left",LT="top",A0="right",R0="bottom",Ya="width",$a="height",Gu="Right",Vu="Left",Wu="Top",Xu="Bottom",fn="padding",or="margin",bl="Width",C0="Height",vn="px",lr=function(e){return ot.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},FC=function(e){var t=lr(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},zx=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},us=function(e,t){var i=t&&lr(e)[dg]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ne.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),r},oh=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},NT=function(e){var t=[],i=e.labels,r=e.duration(),s;for(s in i)t.push(i[s]/r);return t},kC=function(e){return function(t){return Ne.utils.snap(NT(e),t)}},b0=function(e){var t=Ne.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return i?function(r,s,a){a===void 0&&(a=.001);var o;if(!s)return t(r);if(s>0){for(r-=a,o=0;o<i.length;o++)if(i[o]>=r)return i[o];return i[o-1]}else for(o=i.length,r+=a;o--;)if(i[o]<=r)return i[o];return i[0]}:function(r,s,a){a===void 0&&(a=.001);var o=t(r);return!s||Math.abs(o-r)<a||o-r<0==s<0?o:t(s<0?r-e:r+e)}},BC=function(e){return function(t,i){return b0(NT(e))(t,i.direction)}},hf=function(e,t,i,r){return i.split(",").forEach(function(s){return e(t,s,r)})},Rn=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:!r,capture:!!s})},An=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},pf=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},Hx={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},mf={toggleActions:"play",anticipatePin:0},lh={top:0,left:0,center:.5,bottom:1,right:1},hd=function(e,t){if(ki(e)){var i=e.indexOf("="),r=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(r*=t/100),e=e.substr(0,i-1)),e=r+(e in lh?lh[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},gf=function(e,t,i,r,s,a,o,l){var u=s.startColor,c=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,m=Ct.createElement("div"),v=no(i)||oa(i,"pinType")==="fixed",_=e.indexOf("scroller")!==-1,p=v?Rt:i.tagName==="IFRAME"?i.contentDocument.body:i,g=e.indexOf("start")!==-1,S=g?u:c,y="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((_||l)&&v?"fixed;":"absolute;"),(_||l||!v)&&(y+=(r===Sn?A0:R0)+":"+(a+parseFloat(f))+"px;"),o&&(y+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),m._isStart=g,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=y,m.innerText=t||t===0?e+"-"+t:e,p.children[0]?p.insertBefore(m,p.children[0]):p.appendChild(m),m._offset=m["offset"+r.op.d2],pd(m,0,r,g),m},pd=function(e,t,i,r){var s={display:"block"},a=i[r?"os2":"p2"],o=i[r?"p2":"os2"];e._isFlipped=r,s[i.a+"Percent"]=r?-100:0,s[i.a]=r?"1px":0,s["border"+a+bl]=1,s["border"+o+bl]=0,s[i.p]=t+"px",Ne.set(e,s)},at=[],gg={},yc,Gx=function(){return jn()-mr>34&&(yc||(yc=requestAnimationFrame(gs)))},So=function(){(!si||!si.isPressed||si.startX>Rt.clientWidth)&&(lt.cache++,si?yc||(yc=requestAnimationFrame(gs)):gs(),mr||ro("scrollStart"),mr=jn())},Tp=function(){AT=ot.innerWidth,wT=ot.innerHeight},Eu=function(e){lt.cache++,(e===!0||!Xn&&!TT&&!Ct.fullscreenElement&&!Ct.webkitFullscreenElement&&(!hg||AT!==ot.innerWidth||Math.abs(ot.innerHeight-wT)>ot.innerHeight*.25))&&ah.restart(!0)},io={},zC=[],IT=function n(){return An(st,"scrollEnd",n)||za(!0)},ro=function(e){return io[e]&&io[e].map(function(t){return t()})||zC},Oi=[],UT=function(e){for(var t=0;t<Oi.length;t+=5)(!e||Oi[t+4]&&Oi[t+4].query===e)&&(Oi[t].style.cssText=Oi[t+1],Oi[t].getBBox&&Oi[t].setAttribute("transform",Oi[t+2]||""),Oi[t+3].uncache=1)},OT=function(){lt.cache++,lt.forEach(function(e){return qn(e)&&(e.rec=e())})},P0=function(e,t){var i;for(oi=0;oi<at.length;oi++)i=at[oi],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));la=!0,t&&UT(t),t||ro("revert")},FT=function(e,t){lt.cache++,(t||!li)&&lt.forEach(function(i){return qn(i)&&i.cacheID++&&(i.rec=0)}),ki(e)&&(T0=e,ot.history.scrollRestoration!==e&&(ot.history.scrollRestoration=e))},li,qa=0,Vx,HC=function(){if(Vx!==qa){var e=Vx=qa;requestAnimationFrame(function(){return e===qa&&za(!0)})}},kT=function(){Rt.appendChild(fl),w0=!si&&fl.offsetHeight||ot.innerHeight,Rt.removeChild(fl)},Wx=function(e){return Sc(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},za=function(e,t){if(Hi=Ct.documentElement,Rt=Ct.body,E0=[ot,Ct,Hi,Rt],mr&&!e&&!la){Rn(st,"scrollEnd",IT);return}kT(),li=st.isRefreshing=!0,la||OT();var i=ro("refreshInit");ET&&st.sort(),t||P0(),lt.forEach(function(r){qn(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),at.slice(0).forEach(function(r){return r.refresh()}),la=!1,at.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",a=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-a),r.refresh()}}),mg=1,Wx(!0),at.forEach(function(r){var s=Xr(r.scroller,r._dir),a=r.vars.end==="max"||r._endClamp&&r.end>s,o=r._startClamp&&r.start>=s;(a||o)&&r.setPositions(o?s-1:r.start,a?Math.max(o?s:r.start+1,s):r.end,!0)}),Wx(!1),mg=0,i.forEach(function(r){return r&&r.render&&r.render(-1)}),lt.forEach(function(r){qn(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),FT(T0,1),ah.pause(),qa++,li=2,gs(2),at.forEach(function(r){return qn(r.vars.onRefresh)&&r.vars.onRefresh(r)}),li=st.isRefreshing=!1,ro("refresh")},_g=0,md=1,ju,gs=function(e){if(e===2||!li&&!la){st.isUpdating=!0,ju&&ju.update(0);var t=at.length,i=jn(),r=i-Ep>=50,s=t&&at[0].scroll();if(md=_g>s?-1:1,li||(_g=s),r&&(mr&&!Fh&&i-mr>200&&(mr=0,ro("scrollEnd")),xu=Ep,Ep=i),md<0){for(oi=t;oi-- >0;)at[oi]&&at[oi].update(0,r);md=1}else for(oi=0;oi<t;oi++)at[oi]&&at[oi].update(0,r);st.isUpdating=!1}yc=0},vg=[DT,LT,R0,A0,or+Xu,or+Gu,or+Wu,or+Vu,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],gd=vg.concat([Ya,$a,"boxSizing","max"+bl,"max"+C0,"position",or,fn,fn+Wu,fn+Gu,fn+Xu,fn+Vu]),GC=function(e,t,i){dl(i);var r=e._gsap;if(r.spacerIsNative)dl(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},wp=function(e,t,i,r){if(!e._gsap.swappedIn){for(var s=vg.length,a=t.style,o=e.style,l;s--;)l=vg[s],a[l]=i[l];a.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(a.display="inline-block"),o[R0]=o[A0]="auto",a.flexBasis=i.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Ya]=oh(e,ci)+vn,a[$a]=oh(e,Sn)+vn,a[fn]=o[or]=o[LT]=o[DT]="0",dl(r),o[Ya]=o["max"+bl]=i[Ya],o[$a]=o["max"+C0]=i[$a],o[fn]=i[fn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},VC=/([A-Z])/g,dl=function(e){if(e){var t=e.t.style,i=e.length,r=0,s,a;for((e.t._gsap||Ne.core.getCache(e.t)).uncache=1;r<i;r+=2)a=e[r+1],s=e[r],a?t[s]=a:t[s]&&t.removeProperty(s.replace(VC,"-$1").toLowerCase())}},_f=function(e){for(var t=gd.length,i=e.style,r=[],s=0;s<t;s++)r.push(gd[s],i[gd[s]]);return r.t=e,r},WC=function(e,t,i){for(var r=[],s=e.length,a=i?8:0,o;a<s;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},_d={left:0,top:0},Xx=function(e,t,i,r,s,a,o,l,u,c,d,f,h,m){qn(e)&&(e=e(l)),ki(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?hd("0"+e.substr(3),i):0));var v=h?h.time():0,_,p,g;if(h&&h.seek(0),isNaN(e)||(e=+e),Mu(e))h&&(e=Ne.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,e)),o&&pd(o,i,r,!0);else{qn(t)&&(t=t(l));var S=(e||"0").split(" "),y,E,T,x;g=pi(t,l)||Rt,y=us(g)||{},(!y||!y.left&&!y.top)&&lr(g).display==="none"&&(x=g.style.display,g.style.display="block",y=us(g),x?g.style.display=x:g.style.removeProperty("display")),E=hd(S[0],y[r.d]),T=hd(S[1]||"0",i),e=y[r.p]-u[r.p]-c+E+s-T,o&&pd(o,T,r,i-T<20||o._isStart&&T>20),i-=i-T}if(m&&(l[m]=e||-.001,e<0&&(e=0)),a){var M=e+i,D=a._isStart;_="scroll"+r.d2,pd(a,M,r,D&&M>20||!D&&(d?Math.max(Rt[_],Hi[_]):a.parentNode[_])<=M+1),d&&(u=us(o),d&&(a.style[r.op.p]=u[r.op.p]-r.op.m-a._offset+vn))}return h&&g&&(_=us(g),h.seek(f),p=us(g),h._caScrollDist=_[r.p]-p[r.p],e=e/h._caScrollDist*f),h&&h.seek(v),h?e:Math.round(e)},XC=/(webkit|moz|length|cssText|inset)/i,jx=function(e,t,i,r){if(e.parentNode!==t){var s=e.style,a,o;if(t===Rt){e._stOrig=s.cssText,o=lr(e);for(a in o)!+a&&!XC.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=i,s.left=r}else s.cssText=e._stOrig;Ne.core.getCache(e).uncache=1,t.appendChild(e)}},BT=function(e,t,i){var r=t,s=r;return function(a){var o=Math.round(e());return o!==r&&o!==s&&Math.abs(o-r)>3&&Math.abs(o-s)>3&&(a=o,i&&i()),s=r,r=Math.round(a),r}},vf=function(e,t,i){var r={};r[t.p]="+="+i,Ne.set(e,r)},Yx=function(e,t){var i=ga(e,t),r="_scroll"+t.p2,s=function a(o,l,u,c,d){var f=a.tween,h=l.onComplete,m={};u=u||i();var v=BT(i,u,function(){f.kill(),a.tween=0});return d=c&&d||0,c=c||o-u,f&&f.kill(),l[r]=o,l.inherit=!1,l.modifiers=m,m[r]=function(){return v(u+c*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){lt.cache++,a.tween&&gs()},l.onComplete=function(){a.tween=0,h&&h.call(f)},f=a.tween=Ne.to(e,l),f};return e[r]=i,i.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Rn(e,"wheel",i.wheelHandler),st.isTouch&&Rn(e,"touchmove",i.wheelHandler),s},st=function(){function n(t,i){Uo||n.register(Ne)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),pg(this),this.init(t,i)}var e=n.prototype;return e.init=function(i,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Su){this.update=this.refresh=this.kill=zr;return}i=zx(ki(i)||Mu(i)||i.nodeType?{trigger:i}:i,mf);var s=i,a=s.onUpdate,o=s.toggleClass,l=s.id,u=s.onToggle,c=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,m=s.pinSpacing,v=s.invalidateOnRefresh,_=s.anticipatePin,p=s.onScrubComplete,g=s.onSnapComplete,S=s.once,y=s.snap,E=s.pinReparent,T=s.pinSpacer,x=s.containerAnimation,M=s.fastScrollEnd,D=s.preventOverlaps,C=i.horizontal||i.containerAnimation&&i.horizontal!==!1?ci:Sn,L=!d&&d!==0,U=pi(i.scroller||ot),X=Ne.core.getCache(U),N=no(U),G=("pinType"in i?i.pinType:oa(U,"pinType")||N&&"fixed")==="fixed",Y=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],F=L&&i.toggleActions.split(" "),z="markers"in i?i.markers:mf.markers,k=N?0:parseFloat(lr(U)["border"+C.p2+bl])||0,b=this,K=i.onRefreshInit&&function(){return i.onRefreshInit(b)},ce=UC(U,N,C),Fe=OC(U,N),q=0,le=0,he=0,Ee=ga(U,C),pe,De,vt,we,$e,Ie,Ge,ut,ct,Z,He,qe,Pe,We,it,Mt,B,nt,ft,je,ae,Ye,be,ze,P,w,H,oe,re,me,Se,j,te,de,I,ee,J,_e,fe;if(b._startClamp=b._endClamp=!1,b._dir=C,_*=45,b.scroller=U,b.scroll=x?x.time.bind(x):Ee,we=Ee(),la&&Ee.rec==null&&(Ee.rec=we),b.vars=i,r=r||i.animation,"refreshPriority"in i&&(ET=1,i.refreshPriority===-9999&&(ju=b)),X.tweenScroll=X.tweenScroll||{top:Yx(U,Sn),left:Yx(U,ci)},b.tweenTo=pe=X.tweenScroll[C.p],b.scrubDuration=function(ne){te=Mu(ne)&&ne,te?j?j.duration(ne):j=Ne.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:te,paused:!0,onComplete:function(){return p&&p(b)}}):(j&&j.progress(1).kill(),j=0)},r&&(r.vars.lazy=!1,r._initted&&!b.isReverted||r.vars.immediateRender!==!1&&i.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),b.animation=r.pause(),r.scrollTrigger=b,b.scrubDuration(d),me=0,l||(l=r.vars.id)),y&&((!Ua(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Rt.style&&Ne.set(N?[Rt,Hi]:U,{scrollBehavior:"auto"}),lt.forEach(function(ne){return qn(ne)&&ne.target===(N?Ct.scrollingElement||Hi:U)&&(ne.smooth=!1)}),vt=qn(y.snapTo)?y.snapTo:y.snapTo==="labels"?kC(r):y.snapTo==="labelsDirectional"?BC(r):y.directional!==!1?function(ne,ye){return b0(y.snapTo)(ne,jn()-le<500?0:ye.direction)}:Ne.utils.snap(y.snapTo),de=y.duration||{min:.1,max:2},de=Ua(de)?Hu(de.min,de.max):Hu(de,de),I=Ne.delayedCall(y.delay||te/2||.1,function(){var ne=Ee(),ye=jn()-le<500,ie=pe.tween;if((ye||Math.abs(b.getVelocity())<10)&&!ie&&!Fh&&q!==ne){var Re=(ne-Ie)/We,dt=r&&!L?r.totalProgress():Re,et=ye?0:(dt-Se)/(jn()-xu)*1e3||0,zt=Ne.utils.clamp(-Re,1-Re,xo(et/2)*et/.185),on=Re+(y.inertia===!1?0:zt),Ht,Dt,wt=y,mn=wt.onStart,Lt=wt.onInterrupt,kn=wt.onComplete;if(Ht=vt(on,b),Mu(Ht)||(Ht=on),Dt=Math.max(0,Math.round(Ie+Ht*We)),ne<=Ge&&ne>=Ie&&Dt!==ne){if(ie&&!ie._initted&&ie.data<=xo(Dt-ne))return;y.inertia===!1&&(zt=Ht-Re),pe(Dt,{duration:de(xo(Math.max(xo(on-dt),xo(Ht-dt))*.185/et/.05||0)),ease:y.ease||"power3",data:xo(Dt-ne),onInterrupt:function(){return I.restart(!0)&&Lt&&vo(b,Lt)},onComplete:function(){b.update(),q=Ee(),r&&!L&&(j?j.resetTo("totalProgress",Ht,r._tTime/r._tDur):r.progress(Ht)),me=Se=r&&!L?r.totalProgress():b.progress,g&&g(b),kn&&vo(b,kn)}},ne,zt*We,Dt-ne-zt*We),mn&&vo(b,mn,pe.tween)}}else b.isActive&&q!==ne&&I.restart(!0)}).pause()),l&&(gg[l]=b),f=b.trigger=pi(f||h!==!0&&h),fe=f&&f._gsap&&f._gsap.stRevert,fe&&(fe=fe(b)),h=h===!0?f:pi(h),ki(o)&&(o={targets:f,className:o}),h&&(m===!1||m===or||(m=!m&&h.parentNode&&h.parentNode.style&&lr(h.parentNode).display==="flex"?!1:fn),b.pin=h,De=Ne.core.getCache(h),De.spacer?it=De.pinState:(T&&(T=pi(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),De.spacerIsNative=!!T,T&&(De.spacerState=_f(T))),De.spacer=nt=T||Ct.createElement("div"),nt.classList.add("pin-spacer"),l&&nt.classList.add("pin-spacer-"+l),De.pinState=it=_f(h)),i.force3D!==!1&&Ne.set(h,{force3D:!0}),b.spacer=nt=De.spacer,re=lr(h),ze=re[m+C.os2],je=Ne.getProperty(h),ae=Ne.quickSetter(h,C.a,vn),wp(h,nt,re),B=_f(h)),z){qe=Ua(z)?zx(z,Hx):Hx,Z=gf("scroller-start",l,U,C,qe,0),He=gf("scroller-end",l,U,C,qe,0,Z),ft=Z["offset"+C.op.d2];var ve=pi(oa(U,"content")||U);ut=this.markerStart=gf("start",l,ve,C,qe,ft,0,x),ct=this.markerEnd=gf("end",l,ve,C,qe,ft,0,x),x&&(_e=Ne.quickSetter([ut,ct],C.a,vn)),!G&&!(Kr.length&&oa(U,"fixedMarkers")===!0)&&(FC(N?Rt:U),Ne.set([Z,He],{force3D:!0}),w=Ne.quickSetter(Z,C.a,vn),oe=Ne.quickSetter(He,C.a,vn))}if(x){var ue=x.vars.onUpdate,xe=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){b.update(0,0,1),ue&&ue.apply(x,xe||[])})}if(b.previous=function(){return at[at.indexOf(b)-1]},b.next=function(){return at[at.indexOf(b)+1]},b.revert=function(ne,ye){if(!ye)return b.kill(!0);var ie=ne!==!1||!b.enabled,Re=Xn;ie!==b.isReverted&&(ie&&(ee=Math.max(Ee(),b.scroll.rec||0),he=b.progress,J=r&&r.progress()),ut&&[ut,ct,Z,He].forEach(function(dt){return dt.style.display=ie?"none":"block"}),ie&&(Xn=b,b.update(ie)),h&&(!E||!b.isActive)&&(ie?GC(h,nt,it):wp(h,nt,lr(h),P)),ie||b.update(ie),Xn=Re,b.isReverted=ie)},b.refresh=function(ne,ye,ie,Re){if(!((Xn||!b.enabled)&&!ye)){if(h&&ne&&mr){Rn(n,"scrollEnd",IT);return}!li&&K&&K(b),Xn=b,pe.tween&&!ie&&(pe.tween.kill(),pe.tween=0),j&&j.pause(),v&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),b.isReverted||b.revert(!0,!0),b._subPinOffset=!1;var dt=ce(),et=Fe(),zt=x?x.duration():Xr(U,C),on=We<=.01||!We,Ht=0,Dt=Re||0,wt=Ua(ie)?ie.end:i.end,mn=i.endTrigger||f,Lt=Ua(ie)?ie.start:i.start||(i.start===0||!f?0:h?"0 0":"0 100%"),kn=b.pinnedContainer=i.pinnedContainer&&pi(i.pinnedContainer,b),Li=f&&Math.max(0,at.indexOf(b))||0,Jt=Li,ln,gn,Ni,mo,_n,en,nr,Yl,Hc,Rs,A,O,Q;for(z&&Ua(ie)&&(O=Ne.getProperty(Z,C.p),Q=Ne.getProperty(He,C.p));Jt-- >0;)en=at[Jt],en.end||en.refresh(0,1)||(Xn=b),nr=en.pin,nr&&(nr===f||nr===h||nr===kn)&&!en.isReverted&&(Rs||(Rs=[]),Rs.unshift(en),en.revert(!0,!0)),en!==at[Jt]&&(Li--,Jt--);for(qn(Lt)&&(Lt=Lt(b)),Lt=Ox(Lt,"start",b),Ie=Xx(Lt,f,dt,C,Ee(),ut,Z,b,et,k,G,zt,x,b._startClamp&&"_startClamp")||(h?-.001:0),qn(wt)&&(wt=wt(b)),ki(wt)&&!wt.indexOf("+=")&&(~wt.indexOf(" ")?wt=(ki(Lt)?Lt.split(" ")[0]:"")+wt:(Ht=hd(wt.substr(2),dt),wt=ki(Lt)?Lt:(x?Ne.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ie):Ie)+Ht,mn=f)),wt=Ox(wt,"end",b),Ge=Math.max(Ie,Xx(wt||(mn?"100% 0":zt),mn,dt,C,Ee()+Ht,ct,He,b,et,k,G,zt,x,b._endClamp&&"_endClamp"))||-.001,Ht=0,Jt=Li;Jt--;)en=at[Jt]||{},nr=en.pin,nr&&en.start-en._pinPush<=Ie&&!x&&en.end>0&&(ln=en.end-(b._startClamp?Math.max(0,en.start):en.start),(nr===f&&en.start-en._pinPush<Ie||nr===kn)&&isNaN(Lt)&&(Ht+=ln*(1-en.progress)),nr===h&&(Dt+=ln));if(Ie+=Ht,Ge+=Ht,b._startClamp&&(b._startClamp+=Ht),b._endClamp&&!li&&(b._endClamp=Ge||-.001,Ge=Math.min(Ge,Xr(U,C))),We=Ge-Ie||(Ie-=.01)&&.001,on&&(he=Ne.utils.clamp(0,1,Ne.utils.normalize(Ie,Ge,ee))),b._pinPush=Dt,ut&&Ht&&(ln={},ln[C.a]="+="+Ht,kn&&(ln[C.p]="-="+Ee()),Ne.set([ut,ct],ln)),h&&!(mg&&b.end>=Xr(U,C)))ln=lr(h),mo=C===Sn,Ni=Ee(),Ye=parseFloat(je(C.a))+Dt,!zt&&Ge>1&&(A=(N?Ct.scrollingElement||Hi:U).style,A={style:A,value:A["overflow"+C.a.toUpperCase()]},N&&lr(Rt)["overflow"+C.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+C.a.toUpperCase()]="scroll")),wp(h,nt,ln),B=_f(h),gn=us(h,!0),Yl=G&&ga(U,mo?ci:Sn)(),m?(P=[m+C.os2,We+Dt+vn],P.t=nt,Jt=m===fn?oh(h,C)+We+Dt:0,Jt&&(P.push(C.d,Jt+vn),nt.style.flexBasis!=="auto"&&(nt.style.flexBasis=Jt+vn)),dl(P),kn&&at.forEach(function(V){V.pin===kn&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),G&&Ee(ee)):(Jt=oh(h,C),Jt&&nt.style.flexBasis!=="auto"&&(nt.style.flexBasis=Jt+vn)),G&&(_n={top:gn.top+(mo?Ni-Ie:Yl)+vn,left:gn.left+(mo?Yl:Ni-Ie)+vn,boxSizing:"border-box",position:"fixed"},_n[Ya]=_n["max"+bl]=Math.ceil(gn.width)+vn,_n[$a]=_n["max"+C0]=Math.ceil(gn.height)+vn,_n[or]=_n[or+Wu]=_n[or+Gu]=_n[or+Xu]=_n[or+Vu]="0",_n[fn]=ln[fn],_n[fn+Wu]=ln[fn+Wu],_n[fn+Gu]=ln[fn+Gu],_n[fn+Xu]=ln[fn+Xu],_n[fn+Vu]=ln[fn+Vu],Mt=WC(it,_n,E),li&&Ee(0)),r?(Hc=r._initted,yp(1),r.render(r.duration(),!0,!0),be=je(C.a)-Ye+We+Dt,H=Math.abs(We-be)>1,G&&H&&Mt.splice(Mt.length-2,2),r.render(0,!0,!0),Hc||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),yp(0)):be=We,A&&(A.value?A.style["overflow"+C.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+C.a));else if(f&&Ee()&&!x)for(gn=f.parentNode;gn&&gn!==Rt;)gn._pinOffset&&(Ie-=gn._pinOffset,Ge-=gn._pinOffset),gn=gn.parentNode;Rs&&Rs.forEach(function(V){return V.revert(!1,!0)}),b.start=Ie,b.end=Ge,we=$e=li?ee:Ee(),!x&&!li&&!la&&(we<ee&&Ee(ee),b.scroll.rec=0),b.revert(!1,!0),le=jn(),I&&(q=-1,I.restart(!0)),Xn=0,r&&L&&(r._initted||J)&&r.progress()!==J&&r.progress(J||0,!0).render(r.time(),!0,!0),(on||he!==b.progress||x||v||r&&!r._initted)&&(r&&!L&&(r._initted||he||r.vars.immediateRender!==!1)&&r.totalProgress(x&&Ie<-.001&&!he?Ne.utils.normalize(Ie,Ge,0):he,!0),b.progress=on||(we-Ie)/We===he?0:he),h&&m&&(nt._pinOffset=Math.round(b.progress*be)),j&&j.invalidate(),isNaN(O)||(O-=Ne.getProperty(Z,C.p),Q-=Ne.getProperty(He,C.p),vf(Z,C,O),vf(ut,C,O-(Re||0)),vf(He,C,Q),vf(ct,C,Q-(Re||0))),on&&!li&&b.update(),c&&!li&&!Pe&&(Pe=!0,c(b),Pe=!1)}},b.getVelocity=function(){return(Ee()-$e)/(jn()-xu)*1e3||0},b.endAnimation=function(){ru(b.callbackAnimation),r&&(j?j.progress(1):r.paused()?L||ru(r,b.direction<0,1):ru(r,r.reversed()))},b.labelToScroll=function(ne){return r&&r.labels&&(Ie||b.refresh()||Ie)+r.labels[ne]/r.duration()*We||0},b.getTrailing=function(ne){var ye=at.indexOf(b),ie=b.direction>0?at.slice(0,ye).reverse():at.slice(ye+1);return(ki(ne)?ie.filter(function(Re){return Re.vars.preventOverlaps===ne}):ie).filter(function(Re){return b.direction>0?Re.end<=Ie:Re.start>=Ge})},b.update=function(ne,ye,ie){if(!(x&&!ie&&!ne)){var Re=li===!0?ee:b.scroll(),dt=ne?0:(Re-Ie)/We,et=dt<0?0:dt>1?1:dt||0,zt=b.progress,on,Ht,Dt,wt,mn,Lt,kn,Li;if(ye&&($e=we,we=x?Ee():Re,y&&(Se=me,me=r&&!L?r.totalProgress():et)),_&&h&&!Xn&&!ff&&mr&&(!et&&Ie<Re+(Re-$e)/(jn()-xu)*_?et=1e-4:et===1&&Ge>Re+(Re-$e)/(jn()-xu)*_&&(et=.9999)),et!==zt&&b.enabled){if(on=b.isActive=!!et&&et<1,Ht=!!zt&&zt<1,Lt=on!==Ht,mn=Lt||!!et!=!!zt,b.direction=et>zt?1:-1,b.progress=et,mn&&!Xn&&(Dt=et&&!zt?0:et===1?1:zt===1?2:3,L&&(wt=!Lt&&F[Dt+1]!=="none"&&F[Dt+1]||F[Dt],Li=r&&(wt==="complete"||wt==="reset"||wt in r))),D&&(Lt||Li)&&(Li||d||!r)&&(qn(D)?D(b):b.getTrailing(D).forEach(function(Ni){return Ni.endAnimation()})),L||(j&&!Xn&&!ff?(j._dp._time-j._start!==j._time&&j.render(j._dp._time-j._start),j.resetTo?j.resetTo("totalProgress",et,r._tTime/r._tDur):(j.vars.totalProgress=et,j.invalidate().restart())):r&&r.totalProgress(et,!!(Xn&&(le||ne)))),h){if(ne&&m&&(nt.style[m+C.os2]=ze),!G)ae(yu(Ye+be*et));else if(mn){if(kn=!ne&&et>zt&&Ge+1>Re&&Re+1>=Xr(U,C),E)if(!ne&&(on||kn)){var Jt=us(h,!0),ln=Re-Ie;jx(h,Rt,Jt.top+(C===Sn?ln:0)+vn,Jt.left+(C===Sn?0:ln)+vn)}else jx(h,nt);dl(on||kn?Mt:B),H&&et<1&&on||ae(Ye+(et===1&&!kn?be:0))}}y&&!pe.tween&&!Xn&&!ff&&I.restart(!0),o&&(Lt||S&&et&&(et<1||!Mp))&&Sc(o.targets).forEach(function(Ni){return Ni.classList[on||S?"add":"remove"](o.className)}),a&&!L&&!ne&&a(b),mn&&!Xn?(L&&(Li&&(wt==="complete"?r.pause().totalProgress(1):wt==="reset"?r.restart(!0).pause():wt==="restart"?r.restart(!0):r[wt]()),a&&a(b)),(Lt||!Mp)&&(u&&Lt&&vo(b,u),Y[Dt]&&vo(b,Y[Dt]),S&&(et===1?b.kill(!1,1):Y[Dt]=0),Lt||(Dt=et===1?1:3,Y[Dt]&&vo(b,Y[Dt]))),M&&!on&&Math.abs(b.getVelocity())>(Mu(M)?M:2500)&&(ru(b.callbackAnimation),j?j.progress(1):ru(r,wt==="reverse"?1:!et,1))):L&&a&&!Xn&&a(b)}if(oe){var gn=x?Re/x.duration()*(x._caScrollDist||0):Re;w(gn+(Z._isFlipped?1:0)),oe(gn)}_e&&_e(-Re/x.duration()*(x._caScrollDist||0))}},b.enable=function(ne,ye){b.enabled||(b.enabled=!0,Rn(U,"resize",Eu),N||Rn(U,"scroll",So),K&&Rn(n,"refreshInit",K),ne!==!1&&(b.progress=he=0,we=$e=q=Ee()),ye!==!1&&b.refresh())},b.getTween=function(ne){return ne&&pe?pe.tween:j},b.setPositions=function(ne,ye,ie,Re){if(x){var dt=x.scrollTrigger,et=x.duration(),zt=dt.end-dt.start;ne=dt.start+zt*ne/et,ye=dt.start+zt*ye/et}b.refresh(!1,!1,{start:Fx(ne,ie&&!!b._startClamp),end:Fx(ye,ie&&!!b._endClamp)},Re),b.update()},b.adjustPinSpacing=function(ne){if(P&&ne){var ye=P.indexOf(C.d)+1;P[ye]=parseFloat(P[ye])+ne+vn,P[1]=parseFloat(P[1])+ne+vn,dl(P)}},b.disable=function(ne,ye){if(ne!==!1&&b.revert(!0,!0),b.enabled&&(b.enabled=b.isActive=!1,ye||j&&j.pause(),ee=0,De&&(De.uncache=1),K&&An(n,"refreshInit",K),I&&(I.pause(),pe.tween&&pe.tween.kill()&&(pe.tween=0)),!N)){for(var ie=at.length;ie--;)if(at[ie].scroller===U&&at[ie]!==b)return;An(U,"resize",Eu),N||An(U,"scroll",So)}},b.kill=function(ne,ye){b.disable(ne,ye),j&&!ye&&j.kill(),l&&delete gg[l];var ie=at.indexOf(b);ie>=0&&at.splice(ie,1),ie===oi&&md>0&&oi--,ie=0,at.forEach(function(Re){return Re.scroller===b.scroller&&(ie=1)}),ie||li||la||(b.scroll.rec=0),r&&(r.scrollTrigger=null,ne&&r.revert({kill:!1}),ye||r.kill()),ut&&[ut,ct,Z,He].forEach(function(Re){return Re.parentNode&&Re.parentNode.removeChild(Re)}),ju===b&&(ju=0),h&&(De&&(De.uncache=1),ie=0,at.forEach(function(Re){return Re.pin===h&&ie++}),ie||(De.spacer=0)),i.onKill&&i.onKill(b)},at.push(b),b.enable(!1,!1),fe&&fe(b),r&&r.add&&!We){var se=b.update;b.update=function(){b.update=se,lt.cache++,Ie||Ge||b.refresh()},Ne.delayedCall(.01,b.update),We=.01,Ie=Ge=0}else b.refresh();h&&HC()},n.register=function(i){return Uo||(Ne=i||CT(),RT()&&window.document&&n.enable(),Uo=Su),Uo},n.defaults=function(i){if(i)for(var r in i)mf[r]=i[r];return mf},n.disable=function(i,r){Su=0,at.forEach(function(a){return a[r?"kill":"disable"](i)}),An(ot,"wheel",So),An(Ct,"scroll",So),clearInterval(cf),An(Ct,"touchcancel",zr),An(Rt,"touchstart",zr),hf(An,Ct,"pointerdown,touchstart,mousedown",kx),hf(An,Ct,"pointerup,touchend,mouseup",Bx),ah.kill(),df(An);for(var s=0;s<lt.length;s+=3)pf(An,lt[s],lt[s+1]),pf(An,lt[s],lt[s+2])},n.enable=function(){if(ot=window,Ct=document,Hi=Ct.documentElement,Rt=Ct.body,Ne){if(Sc=Ne.utils.toArray,Hu=Ne.utils.clamp,pg=Ne.core.context||zr,yp=Ne.core.suppressOverwrites||zr,T0=ot.history.scrollRestoration||"auto",_g=ot.pageYOffset||0,Ne.core.globals("ScrollTrigger",n),Rt){Su=1,fl=document.createElement("div"),fl.style.height="100vh",fl.style.position="absolute",kT(),IC(),an.register(Ne),n.isTouch=an.isTouch,Us=an.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),hg=an.isTouch===1,Rn(ot,"wheel",So),E0=[ot,Ct,Hi,Rt],Ne.matchMedia?(n.matchMedia=function(c){var d=Ne.matchMedia(),f;for(f in c)d.add(f,c[f]);return d},Ne.addEventListener("matchMediaInit",function(){OT(),P0()}),Ne.addEventListener("matchMediaRevert",function(){return UT()}),Ne.addEventListener("matchMedia",function(){za(0,1),ro("matchMedia")}),Ne.matchMedia().add("(orientation: portrait)",function(){return Tp(),Tp})):console.warn("Requires GSAP 3.11.0 or later"),Tp(),Rn(Ct,"scroll",So);var i=Rt.hasAttribute("style"),r=Rt.style,s=r.borderTopStyle,a=Ne.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",o=us(Rt),Sn.m=Math.round(o.top+Sn.sc())||0,ci.m=Math.round(o.left+ci.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),i||(Rt.setAttribute("style",""),Rt.removeAttribute("style")),cf=setInterval(Gx,250),Ne.delayedCall(.5,function(){return ff=0}),Rn(Ct,"touchcancel",zr),Rn(Rt,"touchstart",zr),hf(Rn,Ct,"pointerdown,touchstart,mousedown",kx),hf(Rn,Ct,"pointerup,touchend,mouseup",Bx),dg=Ne.utils.checkPrefix("transform"),gd.push(dg),Uo=jn(),ah=Ne.delayedCall(.2,za).pause(),Oo=[Ct,"visibilitychange",function(){var c=ot.innerWidth,d=ot.innerHeight;Ct.hidden?(Ix=c,Ux=d):(Ix!==c||Ux!==d)&&Eu()},Ct,"DOMContentLoaded",za,ot,"load",za,ot,"resize",Eu],df(Rn),at.forEach(function(c){return c.enable(0,1)}),l=0;l<lt.length;l+=3)pf(An,lt[l],lt[l+1]),pf(An,lt[l],lt[l+2])}else if(Ct){var u=function c(){n.enable(),Ct.removeEventListener("DOMContentLoaded",c)};Ct.addEventListener("DOMContentLoaded",u)}}},n.config=function(i){"limitCallbacks"in i&&(Mp=!!i.limitCallbacks);var r=i.syncInterval;r&&clearInterval(cf)||(cf=r)&&setInterval(Gx,r),"ignoreMobileResize"in i&&(hg=n.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(df(An)||df(Rn,i.autoRefreshEvents||"none"),TT=(i.autoRefreshEvents+"").indexOf("resize")===-1)},n.scrollerProxy=function(i,r){var s=pi(i),a=lt.indexOf(s),o=no(s);~a&&lt.splice(a,o?6:2),r&&(o?Kr.unshift(ot,r,Rt,r,Hi,r):Kr.unshift(s,r))},n.clearMatchMedia=function(i){at.forEach(function(r){return r._ctx&&r._ctx.query===i&&r._ctx.kill(!0,!0)})},n.isInViewport=function(i,r,s){var a=(ki(i)?pi(i):i).getBoundingClientRect(),o=a[s?Ya:$a]*r||0;return s?a.right-o>0&&a.left+o<ot.innerWidth:a.bottom-o>0&&a.top+o<ot.innerHeight},n.positionInViewport=function(i,r,s){ki(i)&&(i=pi(i));var a=i.getBoundingClientRect(),o=a[s?Ya:$a],l=r==null?o/2:r in lh?lh[r]*o:~r.indexOf("%")?parseFloat(r)*o/100:parseFloat(r)||0;return s?(a.left+l)/ot.innerWidth:(a.top+l)/ot.innerHeight},n.killAll=function(i){if(at.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),i!==!0){var r=io.killAll||[];io={},r.forEach(function(s){return s()})}},n}();st.version="3.15.1";st.saveStyles=function(n){return n?Sc(n).forEach(function(e){if(e&&e.style){var t=Oi.indexOf(e);t>=0&&Oi.splice(t,5),Oi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ne.core.getCache(e),pg())}}):Oi};st.revert=function(n,e){return P0(!n,e)};st.create=function(n,e){return new st(n,e)};st.refresh=function(n){return n?Eu(!0):(Uo||st.register())&&za(!0)};st.update=function(n){return++lt.cache&&gs(n===!0?2:0)};st.clearScrollMemory=FT;st.maxScroll=function(n,e){return Xr(n,e?ci:Sn)};st.getScrollFunc=function(n,e){return ga(pi(n),e?ci:Sn)};st.getById=function(n){return gg[n]};st.getAll=function(){return at.filter(function(n){return n.vars.id!=="ScrollSmoother"})};st.isScrolling=function(){return!!mr};st.snapDirectional=b0;st.addEventListener=function(n,e){var t=io[n]||(io[n]=[]);~t.indexOf(e)||t.push(e)};st.removeEventListener=function(n,e){var t=io[n],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};st.batch=function(n,e){var t=[],i={},r=e.interval||.016,s=e.batchMax||1e9,a=function(u,c){var d=[],f=[],h=Ne.delayedCall(r,function(){c(d,f),d=[],f=[]}).pause();return function(m){d.length||h.restart(!0),d.push(m.trigger),f.push(m),s<=d.length&&h.progress(1)}},o;for(o in e)i[o]=o.substr(0,2)==="on"&&qn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return qn(s)&&(s=s(),Rn(st,"refresh",function(){return s=e.batchMax()})),Sc(n).forEach(function(l){var u={};for(o in i)u[o]=i[o];u.trigger=l,t.push(st.create(u))}),t};var $x=function(e,t,i,r){return t>r?e(r):t<0&&e(0),i>r?(r-t)/(i-t):i<0?t/(t-i):1},Ap=function n(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(an.isTouch?" pinch-zoom":""):"none",e===Hi&&n(Rt,t)},xf={auto:1,scroll:1},jC=function(e){var t=e.event,i=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Ne.core.getCache(s),o=jn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==Rt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(xf[(l=lr(s)).overflowY]||xf[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==i&&!no(s)&&(xf[(l=lr(s)).overflowY]||xf[l.overflowX]),a._isScrollT=o}(a._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},zT=function(e,t,i,r){return an.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&jC,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return i&&Rn(Ct,an.eventTypes[0],Kx,!1,!0)},onDisable:function(){return An(Ct,an.eventTypes[0],Kx,!0)}})},YC=/(input|label|select|textarea)/i,qx,Kx=function(e){var t=YC.test(e.target.tagName);(t||qx)&&(e._gsapAllow=!0,qx=t)},$C=function(e){Ua(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,u=pi(e.target)||Hi,c=Ne.core.globals().ScrollSmoother,d=c&&c.get(),f=Us&&(e.content&&pi(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),h=ga(u,Sn),m=ga(u,ci),v=1,_=(an.isTouch&&ot.visualViewport?ot.visualViewport.scale*ot.visualViewport.width:ot.outerWidth)/ot.innerWidth,p=0,g=qn(r)?function(){return r(o)}:function(){return r||2.8},S,y,E=zT(u,e.type,!0,s),T=function(){return y=!1},x=zr,M=zr,D=function(){l=Xr(u,Sn),M=Hu(Us?1:0,l),i&&(x=Hu(0,Xr(u,ci))),S=qa},C=function(){f._gsap.y=yu(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},L=function(){if(y){requestAnimationFrame(T);var z=yu(o.deltaY/2),k=M(h.v-z);if(f&&k!==h.v+h.offset){h.offset=k-h.v;var b=yu((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+b+", 0, 1)",f._gsap.y=b+"px",h.cacheID=lt.cache,gs()}return!0}h.offset&&C(),y=!0},U,X,N,G,Y=function(){D(),U.isActive()&&U.vars.scrollY>l&&(h()>l?U.progress(1)&&h(l):U.resetTo("scrollY",l))};return f&&Ne.set(f,{y:"+=0"}),e.ignoreCheck=function(F){return Us&&F.type==="touchmove"&&L()||v>1.05&&F.type!=="touchstart"||o.isGesturing||F.touches&&F.touches.length>1},e.onPress=function(){y=!1;var F=v;v=yu((ot.visualViewport&&ot.visualViewport.scale||1)/_),U.pause(),F!==v&&Ap(u,v>1.01?!0:i?!1:"x"),X=m(),N=h(),D(),S=qa},e.onRelease=e.onGestureStart=function(F,z){if(h.offset&&C(),!z)G.restart(!0);else{lt.cache++;var k=g(),b,K;i&&(b=m(),K=b+k*.05*-F.velocityX/.227,k*=$x(m,b,K,Xr(u,ci)),U.vars.scrollX=x(K)),b=h(),K=b+k*.05*-F.velocityY/.227,k*=$x(h,b,K,Xr(u,Sn)),U.vars.scrollY=M(K),U.invalidate().duration(k).play(.01),(Us&&U.vars.scrollY>=l||b>=l-1)&&Ne.to({},{onUpdate:Y,duration:k})}a&&a(F)},e.onWheel=function(){U._ts&&U.pause(),jn()-p>1e3&&(S=0,p=jn())},e.onChange=function(F,z,k,b,K){if(qa!==S&&D(),z&&i&&m(x(b[2]===z?X+(F.startX-F.x):m()+z-b[1])),k){h.offset&&C();var ce=K[2]===k,Fe=ce?N+F.startY-F.y:h()+k-K[1],q=M(Fe);ce&&Fe!==q&&(N+=q-Fe),h(q)}(k||z)&&gs()},e.onEnable=function(){Ap(u,i?!1:"x"),st.addEventListener("refresh",Y),Rn(ot,"resize",Y),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=m.smooth=!1),E.enable()},e.onDisable=function(){Ap(u,!0),An(ot,"resize",Y),st.removeEventListener("refresh",Y),E.kill()},e.lockAxis=e.lockAxis!==!1,o=new an(e),o.iOS=Us,Us&&!h()&&h(1),Us&&Ne.ticker.add(zr),G=o._dc,U=Ne.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:BT(h,h(),function(){return U.pause()})},onUpdate:gs,onComplete:G.vars.onComplete}),o};st.sort=function(n){if(qn(n))return at.sort(n);var e=ot.pageYOffset||0;return st.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ot.innerHeight}),at.sort(n||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};st.observe=function(n){return new an(n)};st.normalizeScroll=function(n){if(typeof n>"u")return si;if(n===!0&&si)return si.enable();if(n===!1){si&&si.kill(),si=n;return}var e=n instanceof an?n:$C(n);return si&&si.target===e.target&&si.kill(),no(e.target)&&(si=e),e};st.core={_getVelocityProp:fg,_inputObserver:zT,_scrollers:lt,_proxies:Kr,bridge:{ss:function(){mr||ro("scrollStart"),mr=jn()},ref:function(){return Xn}}};CT()&&Ne.registerPlugin(st);/*!
 * ScrollToPlugin 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Kn,HT,_s,jr,ua,GT,hl,Sf,VT=function(){return typeof window<"u"},WT=function(){return Kn||VT()&&(Kn=window.gsap)&&Kn.registerPlugin&&Kn},XT=function(e){return typeof e=="string"},Zx=function(e){return typeof e=="function"},Mc=function(e,t){var i=t==="x"?"Width":"Height",r="scroll"+i,s="client"+i;return e===_s||e===jr||e===ua?Math.max(jr[r],ua[r])-(_s["inner"+i]||jr[s]||ua[s]):e[r]-e["offset"+i]},Ec=function(e,t){var i="scroll"+(t==="x"?"Left":"Top");return e===_s&&(e.pageXOffset!=null?i="page"+t.toUpperCase()+"Offset":e=jr[i]!=null?jr:ua),function(){return e[i]}},qC=function(e,t,i,r){if(Zx(e)&&(e=e(t,i,r)),typeof e!="object")return XT(e)&&e!=="max"&&e.charAt(1)!=="="?{x:e,y:e}:{y:e};if(e.nodeType)return{y:e,x:e};var s={},a;for(a in e)s[a]=a!=="onAutoKill"&&Zx(e[a])?e[a](t,i,r):e[a];return s},jT=function(e,t){if(e=GT(e)[0],!e||!e.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};var i=e.getBoundingClientRect(),r=!t||t===_s||t===ua,s=r?{top:jr.clientTop-(_s.pageYOffset||jr.scrollTop||ua.scrollTop||0),left:jr.clientLeft-(_s.pageXOffset||jr.scrollLeft||ua.scrollLeft||0)}:t.getBoundingClientRect(),a={x:i.left-s.left,y:i.top-s.top};return!r&&t&&(a.x+=Ec(t,"x")(),a.y+=Ec(t,"y")()),a},Qx=function(e,t,i,r,s){return!isNaN(e)&&typeof e!="object"?parseFloat(e)-s:XT(e)&&e.charAt(1)==="="?parseFloat(e.substr(2))*(e.charAt(0)==="-"?-1:1)+r-s:e==="max"?Mc(t,i)-s:Math.min(Mc(t,i),jT(e,t)[i]-s)},xg=function(){Kn=WT(),VT()&&Kn&&typeof document<"u"&&document.body&&(_s=window,ua=document.body,jr=document.documentElement,GT=Kn.utils.toArray,Kn.config({autoKillThreshold:7}),hl=Kn.config(),HT=1)},Bl={version:"3.15.1",name:"scrollTo",rawVars:1,register:function(e){Kn=e,xg()},init:function(e,t,i,r,s){HT||xg();var a=this,o=Kn.getProperty(e,"scrollSnapType");a.isWin=e===_s,a.target=e,a.tween=i,t=qC(t,r,e,s),a.vars=t,a.autoKill=!!("autoKill"in t?t:hl).autoKill,a.getX=Ec(e,"x"),a.getY=Ec(e,"y"),a.x=a.xPrev=a.getX(),a.y=a.yPrev=a.getY(),Sf||(Sf=Kn.core.globals().ScrollTrigger),Kn.getProperty(e,"scrollBehavior")==="smooth"&&Kn.set(e,{scrollBehavior:"auto"}),o&&o!=="none"&&(a.snap=1,a.snapInline=e.style.scrollSnapType,e.style.scrollSnapType="none"),t.x!=null?(a.add(a,"x",a.x,Qx(t.x,e,"x",a.x,t.offsetX||0),r,s),a._props.push("scrollTo_x")):a.skipX=1,t.y!=null?(a.add(a,"y",a.y,Qx(t.y,e,"y",a.y,t.offsetY||0),r,s),a._props.push("scrollTo_y")):a.skipY=1},render:function(e,t){for(var i=t._pt,r=t.target,s=t.tween,a=t.autoKill,o=t.xPrev,l=t.yPrev,u=t.isWin,c=t.snap,d=t.snapInline,f,h,m,v,_;i;)i.r(e,i.d),i=i._next;f=u||!t.skipX?t.getX():o,h=u||!t.skipY?t.getY():l,m=h-l,v=f-o,_=hl.autoKillThreshold,t.x<0&&(t.x=0),t.y<0&&(t.y=0),a&&(!t.skipX&&(v>_||v<-_)&&f<Mc(r,"x")&&(t.skipX=1),!t.skipY&&(m>_||m<-_)&&h<Mc(r,"y")&&(t.skipY=1),t.skipX&&t.skipY&&(s.kill(),t.vars.onAutoKill&&t.vars.onAutoKill.apply(s,t.vars.onAutoKillParams||[]))),u?_s.scrollTo(t.skipX?f:t.x,t.skipY?h:t.y):(t.skipY||(r.scrollTop=t.y),t.skipX||(r.scrollLeft=t.x)),c&&(e===1||e===0)&&(h=r.scrollTop,f=r.scrollLeft,d?r.style.scrollSnapType=d:r.style.removeProperty("scroll-snap-type"),r.scrollTop=h+1,r.scrollLeft=f+1,r.scrollTop=h,r.scrollLeft=f),t.xPrev=t.x,t.yPrev=t.y,Sf&&Sf.update()},kill:function(e){var t=e==="scrollTo",i=this._props.indexOf(e);return(t||e==="scrollTo_x")&&(this.skipX=1),(t||e==="scrollTo_y")&&(this.skipY=1),i>-1&&this._props.splice(i,1),!this._props.length}};Bl.max=Mc;Bl.getOffset=jT;Bl.buildGetter=Ec;Bl.config=function(n){hl||xg()||(hl=Kn.config());for(var e in n)hl[e]=n[e]};WT()&&Kn.registerPlugin(Bl);Xe.registerPlugin(st,Bl);const Ji=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,YT=()=>window.matchMedia("(pointer: coarse)").matches,uh=n=>Xe.to(window,{duration:Ji()?0:1.3,scrollTo:{y:`#${n}`,autoKill:!0},ease:"power3.inOut"});function zl(n){Oe.useEffect(()=>{if(Ji())return;const e=Xe.context(()=>{Xe.utils.toArray(".mask__in").forEach(t=>{const i=[...t.parentElement.parentElement.children].indexOf(t.parentElement);Xe.from(t,{yPercent:115,duration:1.1,delay:Math.min(i,8)*.06,ease:"expo.out",scrollTrigger:{trigger:t.parentElement,start:"top 92%",once:!0}})}),Xe.utils.toArray("[data-fade]").forEach(t=>Xe.from(t,{y:40,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:t,start:"top 90%",once:!0}})),Xe.utils.toArray("[data-line]").forEach(t=>Xe.from(t,{scaleX:0,transformOrigin:"left center",duration:1.4,ease:"expo.out",scrollTrigger:{trigger:t,start:"top 95%",once:!0}}))},n);return()=>e.revert()},[n])}function KC(){const n=Oe.useRef(),e=Oe.useRef();return Oe.useEffect(()=>{if(YT())return;const t=document.documentElement;t.classList.add("has-cursor");const i=Xe.quickTo(n.current,"x",{duration:.1}),r=Xe.quickTo(n.current,"y",{duration:.1}),s=Xe.quickTo(e.current,"x",{duration:.5,ease:"power3"}),a=Xe.quickTo(e.current,"y",{duration:.5,ease:"power3"});let o=null,l={x:0,y:0};const u=d=>{var v,_,p,g,S;i(d.clientX),r(d.clientY),s(d.clientX),a(d.clientY),e.current.style.opacity=1,n.current.style.opacity=1;const f=(_=(v=d.target).closest)==null?void 0:_.call(v,"a,button,[data-cursor]"),h=((p=f==null?void 0:f.dataset)==null?void 0:p.cursor)||"";e.current.classList.toggle("is-hover",!!f&&!h),e.current.classList.toggle("is-label",!!h),e.current.dataset.label=h;const m=(S=(g=d.target).closest)==null?void 0:S.call(g,"[data-magnetic]");if(m!==o&&(o&&Xe.to(o,{x:0,y:0,duration:.8,ease:"elastic.out(1,0.4)"}),o=m,m)){const y=m.getBoundingClientRect();l={x:y.left+y.width/2,y:y.top+y.height/2}}m&&Xe.to(m,{x:(d.clientX-l.x)*.3,y:(d.clientY-l.y)*.3,duration:.4,ease:"power3.out"})},c=()=>{e.current.style.opacity=0,n.current.style.opacity=0};return window.addEventListener("mousemove",u,{passive:!0}),document.addEventListener("mouseleave",c),()=>{window.removeEventListener("mousemove",u),document.removeEventListener("mouseleave",c),t.classList.remove("has-cursor")}},[]),R.jsxs(R.Fragment,{children:[R.jsx("div",{ref:e,className:"cursor cursor-ring","aria-hidden":"true"}),R.jsx("div",{ref:n,className:"cursor cursor-dot","aria-hidden":"true"})]})}function ZC({onReveal:n,onDone:e}){const t=Oe.useRef(),i=Oe.useRef(),r=Oe.useRef();return Oe.useEffect(()=>{let s=!1;const a=Ji(),o=Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(d=>setTimeout(d,3e3))]),l={v:0},u=()=>{s||(n(),Xe.timeline({onComplete:e}).to(".pre__fade",{opacity:0,duration:.3},0).to(t.current,{clipPath:"inset(0 0 100% 0)",duration:a?.2:1.1,ease:"expo.inOut"},.2))},c=Xe.context(()=>{Xe.from(".pre__in",{yPercent:110,stagger:.08,duration:.9,ease:"expo.out"}),Xe.to(l,{v:100,duration:a?.3:2.4,ease:"power2.inOut",onUpdate:()=>{!i.current||!r.current||(i.current.textContent=String(Math.round(l.v)).padStart(3,"0"),r.current.style.transform=`scaleX(${l.v/100})`)},onComplete:()=>o.then(u)})},t);return()=>{s=!0,c.revert()}},[]),R.jsxs("div",{className:"pre",ref:t,role:"status","aria-label":"Loading",children:[R.jsxs("div",{className:"pre__top pre__fade mono",children:[R.jsx("span",{className:"mask",children:R.jsx("span",{className:"pre__in",children:"[A] ARJUN ADURKAR"})}),R.jsx("span",{className:"mask",children:R.jsx("span",{className:"pre__in",children:"LOADING EXPERIENCE"})})]}),R.jsxs("div",{className:"pre__count pre__fade",children:[R.jsx("span",{ref:i,children:"000"}),R.jsx("small",{children:"%"})]}),R.jsx("div",{className:"pre__bar",children:R.jsx("i",{ref:r})})]})}const cs="./",Pl={portrait:`${cs}images/portrait.png`,heroBg:`${cs}images/hero-bg.jpg`,about:`${cs}images/about.jpg`,resume:`${cs}resume.pdf`},yf={role:"Frontend Developer",location:"Kolhapur, Maharashtra, India",education:"B.Tech Computer Science & Engineering",status:"Open to Work"},ui={email:"arjunadurkar@gmail.com",phone:"+91 7745052030",linkedin:"https://www.linkedin.com/in/arjunadurkar/",github:"https://github.com/arjunadurkar19",portfolio:"https://arjun-portfolio-6p0k.onrender.com",instagram:""},QC=[{id:"about",label:"About"},{id:"skills",label:"Skills"},{id:"work",label:"Projects"},{id:"showreel",label:"Showreel"},{id:"experience",label:"Experience"},{id:"contact",label:"Contact"}],$T=n=>!n||/YOUR|example\.com|PLACEHOLDER/i.test(n),JC=[{name:"React.js",group:"Frontend Development",note:"Hooks, Components & State Management",cls:"c3 r2"},{name:"JavaScript",group:"Programming Language",note:"ES6+, DOM & Asynchronous Programming",cls:"c2"},{name:"HTML5",group:"Web Development",note:"Semantic HTML",cls:"c1"},{name:"CSS3",group:"Frontend Styling",note:"Responsive Design & Animations",cls:"c2"},{name:"Bootstrap",group:"CSS Framework",note:"Responsive UI Components",cls:"c1"},{name:"Tailwind CSS",group:"CSS Framework",note:"Utility-First Styling",cls:"c2"},{name:"React Router",group:"Application Routing",note:"Client-Side Navigation",cls:"c2"},{name:"React Hooks",group:"State & Lifecycle",note:"useState, useEffect & useContext",cls:"c2"},{name:"Axios",group:"HTTP Client",note:"API Requests & Data Integration",cls:"c1"},{name:"REST API",group:"API Integration",note:"GET, POST, PUT & DELETE",cls:"c2"},{name:"PHP",group:"Backend Development",note:"Server-Side Logic & REST APIs",cls:"c2"},{name:"MySQL",group:"Relational Database",note:"Database Management & SQL",cls:"c2"},{name:"SQLite",group:"Database",note:"Application Data Management",cls:"c1"},{name:"Node.js",group:"Backend Development",note:"Backend Fundamentals · Currently Learning",learning:!0,cls:"c2"},{name:"CRUD Operations",group:"Full-Stack Development",note:"Create, Read, Update & Delete",cls:"c2"},{name:"Git & GitHub",group:"Version Control",note:"Repositories & Source Code Management",cls:"c2"},{name:"Vite",group:"Build Tool",note:"Modern Frontend Development",cls:"c1"},{name:"LocalStorage",group:"Browser Storage",note:"Client-Side Data Persistence",cls:"c2"},{name:"Responsive Design",group:"Frontend Engineering",note:"Desktop, Tablet & Mobile Interfaces",cls:"c2"},{name:"Web Deployment",group:"Hosting & Deployment",note:"Render, Hostinger & Alwaysdata",cls:"c3"}],Tc=[{num:"01",short:"OFFMODE",name:"OFFMODE — Objects of Desire",category:"Full-Stack E-commerce & Retail POS",description:"A full-stack fashion e-commerce and retail POS application featuring a 150-product catalogue, shopping cart, demo payment workflows, barcode billing, inventory management and administrative controls.",stack:["React.js","JavaScript","Node.js","SQLite","Axios","REST API","Vite"],image:`${cs}images/project-1.jpg`,github:"https://github.com/arjunadurkar19/OFFMODE",live:"https://offmode.onrender.com",details:["Developed a full-stack fashion e-commerce application featuring a 150-product catalogue.","Designed responsive shopping interfaces optimized for desktop, tablet and mobile devices.","Developed reusable React components for navigation, product cards and shopping interfaces.","Implemented dynamic product browsing and shopping cart functionality.","Developed demo payment workflows and order management interfaces.","Implemented product invoices and barcode-based billing functionality.","Developed retail point-of-sale features for product billing.","Created an administrative dashboard for managing products and inventory.","Used Node.js for backend application development.","Integrated SQLite for application data storage and management.","Integrated REST APIs using Axios for frontend and backend communication.","Organized the application using a modular project architecture.","Managed source code using Git and GitHub version control.","Deployed the application on Render using GitHub integration.","Payment functionality is intended for demonstration purposes only."]},{num:"02",short:"BVR INSURANCE",name:"BVR Insurance Broking",category:"Corporate Website · Real-World Client Project",description:"A responsive corporate website developed for an insurance broking client, featuring interactive service sections, customer enquiries, WhatsApp integration, SEO-friendly architecture and custom-domain deployment.",stack:["HTML5","CSS3","JavaScript","Bootstrap","AOS","SEO"],image:`${cs}images/project-2.jpg`,github:"https://github.com/arjunadurkar19/BVR",live:"https://bvrinsurancebroking.com/",details:["Developed a real-world corporate website for an insurance broking client.","Designed a professional responsive interface for desktop, tablet and mobile devices.","Developed interactive hero sliders and service presentation sections.","Created company information and business experience sections.","Implemented animated business statistics and dynamic counters.","Integrated WhatsApp communication for direct customer enquiries.","Developed customer enquiry and contact interfaces.","Implemented customer review sections and insurance partner showcases.","Integrated business location and contact information.","Used Bootstrap to develop responsive and reusable interface components.","Implemented scroll-based animations using AOS.","Developed an SEO-friendly website structure with structured data.","Managed project source code using Git and GitHub.","Deployed the website on Hostinger using a custom business domain.","Delivered a professional website focused on usability and business requirements."]},{num:"03",short:"RØCKSTAR.",name:"RØCKSTAR — Immersive Cinema Experience",category:"Interactive Movie Discovery Web Application",description:"A React-based movie discovery application powered by the TMDB API, featuring dynamic movie collections, cinematic interfaces, search, genre filtering and persistent personalized watchlists.",stack:["React.js","JavaScript","CSS3","Vite","TMDB API","REST API","LocalStorage"],image:`${cs}images/project-3.jpg`,github:"https://github.com/arjunadurkar19/rockstar-cinema",live:"https://rockstar-cinema.onrender.com",details:["Developed an interactive movie discovery application using React.js.","Designed seven immersive vertical scroll sections with a cinematic interface.","Integrated the TMDB REST API for dynamic entertainment content.","Implemented dynamic movie and television show listings.","Integrated movie posters, ratings, descriptions and trailer information.","Developed movie search functionality for discovering entertainment content.","Implemented genre-based movie filtering interfaces.","Developed mood-based movie discovery functionality.","Created a Cinema Time Machine experience for exploring movies across different periods.","Implemented persistent movie watchlists using browser LocalStorage.","Developed reusable React components for movie cards and dynamic content.","Implemented interactive CSS animations and cinematic page transitions.","Created responsive layouts for desktop and mobile devices.","Managed source code using Git and GitHub version control.","Deployed the application on Render."]},{num:"04",short:"APPLE STORE",name:"Apple Store — Full-Stack E-commerce",category:"Full-Stack E-commerce & Inventory Management",description:"An Apple-inspired e-commerce application built with React.js, PHP and MySQL, featuring dynamic product catalogues, customer accounts, shopping cart interfaces and administrative inventory management.",stack:["React.js","JavaScript","PHP","MySQL","Axios","Bootstrap","REST API","React Router","Vite"],image:`${cs}images/project-4.jpg`,github:"https://github.com/arjunadurkar19/apple-store-fullstack",live:"https://arjunapplestore.alwaysdata.net/",details:["Developed a full-stack e-commerce application inspired by modern Apple product experiences.","Designed a premium responsive frontend using React.js and CSS.","Developed reusable React components for product cards, navigation and shopping interfaces.","Implemented dynamic product catalogues for smartphones, laptops, tablets, watches and accessories.","Developed product search and category-based filtering functionality.","Created individual product detail pages with dynamic product information.","Implemented client-side navigation using React Router.","Developed PHP REST APIs for communication between frontend and backend layers.","Integrated Axios for API requests and dynamic data management.","Implemented CRUD operations for application data management.","Developed customer registration and login interfaces.","Created shopping cart and customer account management interfaces.","Developed checkout, demo payment and invoice workflows.","Designed an administrative dashboard for product and category management.","Developed inventory, customer and order management interfaces.","Used MySQL for relational database management.","Managed project source code using Git and GitHub.","Deployed the React frontend, PHP backend and MySQL database on Alwaysdata using SSH and SCP.","The hosted product catalogue is available for demonstration.","Hosted checkout currently has a demo API restriction. Online order placement and invoice workflows remain pending verification.","No real financial transactions are processed by this demonstration application."]},{num:"05",short:"SMART TRAVEL",name:"SMART TRAVEL — Intelligence Meets Exploration",category:"AI & ML Travel Platform · Final Year Group Project",description:"An academic travel recommendation platform exploring personalized destination discovery, machine learning, user preferences, destination comparison and interactive trip planning through a modern React-based interface.",stack:["React.js","JavaScript","Tailwind CSS","Vite","REST API","Python","Machine Learning","Recommendation System"],image:`${cs}images/project-5.jpg`,github:"https://github.com/arjunadurkar19/travel-recommendation-system",live:"",details:["Developed as a final-year Computer Science and Engineering group project.","Focused on personalized travel recommendations and intelligent destination discovery.","Designed a modern responsive frontend using React.js, JavaScript and Tailwind CSS.","Developed an interactive landing page focused on travel exploration.","Explored artificial intelligence and machine learning approaches for travel recommendation.","Designed user preference collection interfaces for gathering travel interests and requirements.","Created destination recommendation interfaces based on personalized travel preferences.","Developed destination discovery interfaces for exploring travel locations.","Designed detailed destination pages to present relevant travel information.","Developed destination comparison interfaces for evaluating multiple travel options.","Created interactive trip planning interfaces for organizing travel itineraries.","Designed saved-trip management interfaces for accessing preferred travel plans.","Developed user registration and login interfaces.","Implemented protected route architecture for authenticated application sections.","Designed a personalized user dashboard for managing travel information.","Created a dedicated administrative dashboard interface.","Included a weather information component to support destination exploration.","Used reusable React components to maintain a modular frontend architecture.","Used context-based state management for application-level functionality.","Designed responsive layouts using Tailwind CSS.","Organized the project into separate frontend and backend architectures.","Explored Python-based backend and recommendation system integration.","Collaborated within an academic development team.","Maintained source code and project updates using Git and GitHub.","Preserved the original project contribution history and upstream repository relationship.","Successfully launched the frontend landing page in the local development environment.","Complete backend integration, recommendation accuracy and end-to-end functionality remain pending verification.","Currently presented as an academic project showcase through interface screenshots and GitHub source code.","Public live deployment is not currently available."]}],qT=[{type:"Internship",title:"React.js & Node.js Development Intern",org:"Soft Tech Innovations",period:"6 Months · Completed",text:"Gained hands-on experience in React.js, Node.js, React Hooks, reusable components, state management, Bootstrap, Axios, REST API integration and CRUD operations. Developed practical web applications while strengthening frontend and backend development fundamentals."},{type:"Internship",title:"Full-Stack Web Development Intern",org:"Plato Minds",period:"5 Months · Completed",text:"Worked on an online jersey e-commerce application using HTML5, CSS3, JavaScript, Bootstrap and PHP. Gained practical experience in responsive web development, database integration, product management and shopping workflows."},{type:"Client Project",title:"Corporate Website Development",org:"BVR Insurance Broking",period:"Real-World Client Project",text:"Developed and deployed a responsive corporate website featuring interactive service sections, customer enquiry interfaces, WhatsApp integration, SEO-friendly architecture and production deployment using Hostinger."},{type:"Education",title:"B.Tech Computer Science & Engineering",org:"Sanjay Ghodawat University",period:"2022 — 2026",text:"Academic foundation in computer science, programming, database management, software engineering and modern web development. Applied theoretical knowledge through practical software development projects."},{type:"Academic Project",title:"Travel Recommendation System",org:"Sanjay Ghodawat University",period:"Final Year Group Project",text:"Collaborated on an intelligent travel recommendation platform exploring personalized destination discovery, recommendation algorithms, responsive interfaces and interactive trip planning."},{type:"Leadership",title:"Social Media Executive Head",org:"Sanjay Ghodawat University",period:"Academic Experience",text:"Developed leadership, communication, teamwork and organizational skills through college event coordination and team management responsibilities."}];function eb({ready:n}){const[e,t]=Oe.useState(!1),[i,r]=Oe.useState(!1),s=Oe.useRef(null),a=Oe.useRef(null),o=Oe.useRef(!0),l=Oe.useRef(null);Oe.useEffect(()=>{const c=()=>{r(window.scrollY>80)};return c(),window.addEventListener("scroll",c,{passive:!0}),()=>{window.removeEventListener("scroll",c)}},[]),Oe.useEffect(()=>{document.documentElement.classList.toggle("menu-open",e);const c=s.current;if(!c||o.current&&(o.current=!1,!e))return;let d;const f=Xe.context(()=>{var h,m;if(Ji()){Xe.set(c,{visibility:e?"visible":"hidden",clipPath:e?"inset(0 0 0% 0)":"inset(0 0 100% 0)"}),e&&((h=c.querySelector("a"))==null||h.focus());return}e?(Xe.set(c,{visibility:"visible"}),Xe.fromTo(c,{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0% 0)",duration:.65,ease:"expo.inOut"}),Xe.fromTo(c.querySelectorAll(".menu__in"),{yPercent:110},{yPercent:0,stagger:.05,duration:.7,ease:"expo.out",delay:.2}),d=setTimeout(()=>{var v;(v=c.querySelector("a"))==null||v.focus()},400)):(Xe.to(c,{clipPath:"inset(0 0 100% 0)",duration:.5,ease:"expo.inOut",onComplete:()=>{Xe.set(c,{visibility:"hidden"})}}),(m=a.current)==null||m.focus({preventScroll:!0}))},c);return()=>{clearTimeout(d),f.revert(),document.documentElement.classList.remove("menu-open")}},[e]),Oe.useEffect(()=>{const c=d=>{var f,h,m;if(d.key==="Escape"&&t(!1),d.key==="Tab"&&e){const v=(f=s.current)==null?void 0:f.querySelectorAll('a[tabindex="0"]');if(!(v!=null&&v.length))return;const _=v[0],p=v[v.length-1];d.shiftKey&&document.activeElement===_?(d.preventDefault(),(h=a.current)==null||h.focus()):d.shiftKey&&document.activeElement===a.current?(d.preventDefault(),p.focus()):!d.shiftKey&&document.activeElement===p?(d.preventDefault(),(m=a.current)==null||m.focus()):!d.shiftKey&&document.activeElement===a.current&&(d.preventDefault(),_.focus())}};return window.addEventListener("keydown",c),()=>{window.removeEventListener("keydown",c)}},[e]),Oe.useEffect(()=>()=>{clearTimeout(l.current)},[]);const u=(c,d)=>{if(c.preventDefault(),clearTimeout(l.current),!e){uh(d);return}t(!1),l.current=setTimeout(()=>uh(d),Ji()?0:550)};return R.jsxs(R.Fragment,{children:[R.jsxs("header",{className:`
          nav
          ${n?"is-in":""}
          ${i?"nav--scrolled":""}
          ${e?"nav--open":""}
        `,children:[R.jsxs("a",{href:"#top",className:"nav__brand mono",onClick:c=>u(c,"top"),tabIndex:e?-1:0,children:[R.jsx("span",{className:"nav__logo",children:"[A]"}),R.jsxs("span",{className:"nav__identity",children:[R.jsx("strong",{children:"ARJUN ADURKAR"}),R.jsx("small",{children:"FRONTEND DEVELOPER"})]})]}),R.jsxs("div",{className:"nav__actions",children:[R.jsxs("span",{className:"nav__availability mono",children:[R.jsx("i",{}),"OPEN TO WORK"]}),R.jsx("a",{href:Pl.resume,target:"_blank",rel:"noopener noreferrer",className:"nav__resume mono",tabIndex:e?-1:0,children:"RESUME ↗"}),R.jsxs("button",{ref:a,className:`burger ${e?"is-open":""}`,onClick:()=>t(c=>!c),"aria-expanded":e,"aria-controls":"menu","aria-label":e?"Close menu":"Open menu","data-magnetic":!0,children:[R.jsx("span",{}),R.jsx("span",{})]})]})]}),R.jsxs("nav",{id:"menu",className:"menu",ref:s,"aria-hidden":!e,"aria-label":"Main navigation",children:[R.jsx("div",{className:"menu__intro mono",children:"PORTFOLIO / 2026 — NAVIGATION"}),R.jsxs("ul",{children:[R.jsx("li",{children:R.jsxs("a",{href:"#top",onClick:c=>u(c,"top"),tabIndex:e?0:-1,children:[R.jsx("small",{className:"mono",children:"00"}),R.jsx("span",{className:"mask",children:R.jsx("span",{className:"menu__in display",children:"Home"})})]})}),QC.map((c,d)=>R.jsx("li",{children:R.jsxs("a",{href:`#${c.id}`,onClick:f=>u(f,c.id),tabIndex:e?0:-1,children:[R.jsx("small",{className:"mono",children:String(d+1).padStart(2,"0")}),R.jsx("span",{className:"mask",children:R.jsx("span",{className:"menu__in display",children:c.label})})]})},c.id))]}),R.jsxs("div",{className:"menu__foot mono",children:[R.jsx("a",{href:`mailto:${ui.email}`,tabIndex:e?0:-1,children:ui.email}),R.jsxs("div",{className:"menu__socials",children:[R.jsx("a",{href:ui.github,target:"_blank",rel:"noopener noreferrer",tabIndex:e?0:-1,children:"GITHUB ↗"}),R.jsx("a",{href:ui.linkedin,target:"_blank",rel:"noopener noreferrer",tabIndex:e?0:-1,children:"LINKEDIN ↗"}),R.jsx("a",{href:Pl.resume,target:"_blank",rel:"noopener noreferrer",tabIndex:e?0:-1,children:"RESUME ↗"})]}),R.jsx("span",{children:"KOLHAPUR, INDIA"})]})]})]})}function tb({ready:n}){const e=Oe.useRef(null),[t,i]=Oe.useState("");Oe.useEffect(()=>{const s=()=>{i(new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit"}))};s();const a=setInterval(s,3e4);return()=>clearInterval(a)},[]),Oe.useEffect(()=>{const s=e.current;if(!s||Ji())return;let a;const o=Xe.context(()=>{if(Xe.to(".hero__bg",{scale:1.2,yPercent:8,ease:"none",scrollTrigger:{trigger:s,start:"top top",end:"bottom top",scrub:!0}}),Xe.to(".hero__ui",{opacity:0,ease:"none",scrollTrigger:{trigger:s,start:"20% top",end:"70% top",scrub:!0}}),YT())return;const l=[[".hero__bg",-14],[".hero__trails",28],[".hero__name",-24],[".hero__glow",40],[".hero__portrait-in",36]].map(([u,c])=>({depth:c,x:Xe.quickTo(u,"x",{duration:.9,ease:"power3"}),y:Xe.quickTo(u,"y",{duration:.9,ease:"power3"})}));a=u=>{const c=u.clientX/window.innerWidth-.5,d=u.clientY/window.innerHeight-.5;l.forEach(f=>{f.x(c*f.depth),f.y(d*f.depth*.6)})},s.addEventListener("mousemove",a)},s);return()=>{a&&s.removeEventListener("mousemove",a),o.revert()}},[]),Oe.useEffect(()=>{if(!n||Ji())return;const s=Xe.context(()=>{Xe.timeline({defaults:{ease:"expo.out"}}).from(".hero__bg",{opacity:0,duration:1.5,ease:"power2.out"},0).from(".hero__trails",{opacity:0,duration:1.8},.1).from(".hero__word-in",{yPercent:115,duration:1.2,stagger:.12},.15).from(".hero__portrait-in",{yPercent:14,opacity:0,scale:1.06,duration:1.3},.25).from(".hero__fade",{opacity:0,y:24,duration:.8,stagger:.06,ease:"power3.out"},.65)},e);return()=>s.revert()},[n]);const r=s=>{s.preventDefault(),uh("work")};return R.jsxs("section",{id:"top",className:"hero",ref:e,children:[R.jsx("div",{className:"hero__bg",style:{backgroundImage:`url(${Pl.heroBg})`}}),R.jsxs("div",{className:"hero__trails","aria-hidden":"true",children:[R.jsx("i",{}),R.jsx("i",{}),R.jsx("i",{}),R.jsx("i",{}),R.jsx("i",{})]}),R.jsx("div",{className:"hero__vignette","aria-hidden":"true"}),R.jsxs("h1",{className:"hero__name","aria-label":"Arjun Adurkar",children:[R.jsx("span",{className:"hero__word","aria-hidden":"true",children:R.jsx("span",{className:"hero__word-in",children:"ARJUN"})}),R.jsx("span",{className:"hero__word","aria-hidden":"true",children:R.jsx("span",{className:"hero__word-in",children:"ADURKAR"})})]}),R.jsx("div",{className:"hero__glow","aria-hidden":"true"}),R.jsx("div",{className:"hero__portrait",children:R.jsx("img",{className:"hero__portrait-in",src:Pl.portrait,alt:"Arjun Adurkar, Frontend Developer",fetchPriority:"high"})}),R.jsxs("div",{className:"hero__ui",children:[R.jsxs("p",{className:"hero__mid hero__mid--l hero__fade",children:[R.jsx("span",{className:"mono",children:"(01) PROFESSIONAL ROLE"}),"FRONTEND DEVELOPER",R.jsx("br",{}),"REACT.JS DEVELOPER",R.jsx("br",{}),"ASPIRING FULL-STACK ENGINEER"]}),R.jsxs("p",{className:"hero__mid hero__mid--r hero__fade",children:[R.jsx("span",{className:"mono",children:"(02) EXPERIENCE"}),"11 MONTHS",R.jsx("br",{}),"INTERNSHIP EXPERIENCE"]}),R.jsxs("div",{className:"hero__works hero__fade mono",children:[R.jsx("span",{className:"hero__works-title",children:"05 — DEVELOPMENT PROJECTS"}),R.jsx("ol",{children:Tc.slice(0,3).map(s=>R.jsx("li",{children:R.jsxs("a",{href:"#work",onClick:r,children:[s.num," — ",s.short]})},s.num))})]}),R.jsxs("div",{className:"hero__cta hero__fade",children:[R.jsxs("p",{className:"mono",children:["BUILDING MODERN WEB APPLICATIONS",R.jsx("br",{}),"WITH REACT, REST APIS",R.jsx("br",{}),"AND FULL-STACK TECHNOLOGIES."]}),R.jsxs("a",{href:"#work",className:"btn btn--solid",onClick:r,"data-magnetic":!0,children:["EXPLORE MY PROJECTS",R.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})]}),R.jsxs("div",{className:"hero__bar mono hero__fade",children:[R.jsxs("span",{className:"avail",children:[R.jsx("i",{"aria-hidden":"true"}),"OPEN TO WORK"]}),R.jsxs("span",{className:"hero__bar-mid",children:["KOLHAPUR, INDIA · ",t," IST"]}),R.jsxs("span",{children:["B.TECH COMPUTER SCIENCE",R.jsx("b",{"aria-hidden":"true",children:" ↓"})]})]})]})}function Hl({text:n}){return n.split("|").map((e,t)=>R.jsxs(Oe.Fragment,{children:[t>0&&R.jsx("br",{}),e.split(" ").map((i,r)=>R.jsxs(Oe.Fragment,{children:[R.jsx("span",{className:"mask",children:R.jsx("span",{className:"mask__in",children:i})})," "]},r))]},t))}function nb({items:n,reverse:e=!1,className:t=""}){const i=[...n,...n],r=s=>R.jsx("div",{className:"marquee__row","aria-hidden":s>0?"true":void 0,children:i.map((a,o)=>R.jsxs("span",{children:[a,R.jsx("b",{children:"—"})]},o))});return R.jsx("div",{className:`marquee ${e?"is-rev":""} ${t}`,children:R.jsxs("div",{className:"marquee__track",children:[r(0),r(1)]})})}function ib(){const n=Oe.useRef(null);return zl(n),Oe.useEffect(()=>{if(Ji())return;const e=Xe.context(()=>{Xe.fromTo(".about__img img",{scale:1.25},{scale:1,ease:"none",scrollTrigger:{trigger:".about__img",start:"top bottom",end:"bottom top",scrub:!0}}),Xe.fromTo(".about__img",{clipPath:"inset(12% 8% 12% 8%)"},{clipPath:"inset(0% 0% 0% 0%)",ease:"none",scrollTrigger:{trigger:".about__img",start:"top 92%",end:"top 35%",scrub:!0}})},n);return()=>e.revert()},[]),R.jsxs("section",{id:"about",className:"about",ref:n,children:[R.jsxs("div",{className:"sec",children:[R.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[R.jsx("span",{children:"(02) About Me"}),R.jsx("span",{children:"Frontend & Full-Stack Development"})]}),R.jsx("i",{className:"sec__line","data-line":!0}),R.jsx("h2",{className:"display h-xl glitch",children:R.jsx(Hl,{text:"BUILT TO|DEVELOP."})}),R.jsxs("div",{className:"about__grid",children:[R.jsxs("figure",{className:"about__img distort","data-cursor":"",children:[R.jsx("img",{src:Pl.about,alt:"Portrait of Arjun Adurkar",loading:"lazy"}),R.jsx("figcaption",{className:"mono",children:"FIG. 01 — KOLHAPUR, INDIA"})]}),R.jsxs("div",{className:"about__text",children:[R.jsx("p",{className:"about__lead","data-fade":!0,children:"Building modern web applications with clean code, intuitive interfaces and practical engineering solutions."}),R.jsx("p",{"data-fade":!0,children:"I'm Arjun Adurkar, a Frontend Developer with a B.Tech background in Computer Science and Engineering from Sanjay Ghodawat University. I focus on developing responsive, interactive and user-friendly web applications using React.js, JavaScript and modern web technologies."}),R.jsx("p",{"data-fade":!0,children:"With 11 months of combined internship experience at Plato Minds and Soft Tech Innovations, I have gained practical experience in frontend development, reusable components, React Hooks, REST API integration, CRUD operations and backend development fundamentals."}),R.jsx("p",{"data-fade":!0,children:"My project portfolio includes full-stack e-commerce applications, a real-world corporate client website, a movie discovery platform and an academic travel recommendation system. These projects have strengthened my understanding of application architecture, database integration and web deployment."}),R.jsx("p",{"data-fade":!0,children:"I am currently expanding my backend development skills with Node.js and working towards becoming a proficient Full-Stack Developer. I am open to opportunities where I can contribute, collaborate and grow as a software developer."}),R.jsxs("dl",{className:"about__facts mono","data-fade":!0,children:[R.jsxs("div",{children:[R.jsx("dt",{children:"Role"}),R.jsx("dd",{children:yf.role})]}),R.jsxs("div",{children:[R.jsx("dt",{children:"Specialization"}),R.jsx("dd",{children:"React.js & Web Development"})]}),R.jsxs("div",{children:[R.jsx("dt",{children:"Experience"}),R.jsx("dd",{children:"11 Months — Internships"})]}),R.jsxs("div",{children:[R.jsx("dt",{children:"Projects"}),R.jsx("dd",{children:"05 Featured Development Projects"})]}),R.jsxs("div",{children:[R.jsx("dt",{children:"Client Work"}),R.jsx("dd",{children:"BVR Insurance Broking"})]}),R.jsxs("div",{children:[R.jsx("dt",{children:"Education"}),R.jsx("dd",{children:yf.education})]}),R.jsxs("div",{children:[R.jsx("dt",{children:"Location"}),R.jsx("dd",{children:yf.location})]}),R.jsxs("div",{children:[R.jsx("dt",{children:"Status"}),R.jsx("dd",{className:"orange",children:yf.status})]})]})]})]})]}),R.jsx(nb,{items:["REACT.JS","JAVASCRIPT","DEVELOPMENT","REST API","FULL STACK","WEB ENGINEERING"]})]})}const rb=({text:n})=>[...n].map((e,t)=>R.jsx("span",{className:"ch",style:{"--i":t},"aria-hidden":"true",children:e===" "?" ":e},t));function sb(){const n=Oe.useRef();zl(n),Oe.useEffect(()=>{if(Ji())return;const t=Xe.context(()=>{Xe.set(".tile",{opacity:0,y:50}),st.batch(".tile",{start:"top 92%",once:!0,onEnter:i=>Xe.to(i,{opacity:1,y:0,duration:.9,stagger:.07,ease:"power3.out"})})},n);return()=>t.revert()},[]);const e=t=>{const i=t.currentTarget.getBoundingClientRect();t.currentTarget.style.setProperty("--mx",`${t.clientX-i.left}px`),t.currentTarget.style.setProperty("--my",`${t.clientY-i.top}px`)};return R.jsxs("section",{id:"skills",className:"sec skills",ref:n,children:[R.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[R.jsx("span",{children:"(03) Technical Skills"}),R.jsx("span",{children:"Tools I work with"})]}),R.jsx("i",{className:"sec__line","data-line":!0}),R.jsx("h2",{className:"display h-lg glitch",children:R.jsx(Hl,{text:"THE TOOLKIT."})}),R.jsx("ul",{className:"bento",children:JC.map((t,i)=>R.jsxs("li",{className:`tile ${t.cls} ${t.learning?"is-learning":""}`,onMouseMove:e,tabIndex:0,"aria-label":`${t.name} — ${t.group}${t.learning?", currently learning":""}`,children:[R.jsx("span",{className:"tile__idx mono",children:String(i+1).padStart(2,"0")}),R.jsx("span",{className:"tile__group mono",children:t.group}),R.jsx("strong",{className:"tile__name",children:R.jsx(rb,{text:t.name})}),t.note&&R.jsxs("span",{className:"tile__note mono",children:[t.learning?"● ":"",t.note]})]},t.name))})]})}const ab={"01":{label:"FULL-STACK PROJECT",color:"#ff451a",type:"DEVELOPMENT PROJECT"},"02":{label:"CLIENT PROJECT",color:"#35e88a",type:"REAL-WORLD CLIENT"},"03":{label:"REACT APPLICATION",color:"#9255ff",type:"FRONTEND PROJECT"},"04":{label:"FULL-STACK DEMO",color:"#568dff",type:"DEVELOPMENT PROJECT"},"05":{label:"FINAL YEAR PROJECT",color:"#f5c451",type:"ACADEMIC GROUP PROJECT"}};function Jx({href:n,label:e,fallback:t="NOT AVAILABLE"}){if($T(n))return R.jsx("span",{className:"btn btn--sm is-placeholder","aria-disabled":"true",children:t});const i=/^https?:/i.test(n);return R.jsxs("a",{className:"btn btn--sm",href:n,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,"data-magnetic":!0,children:[e,R.jsx("span",{"aria-hidden":"true",children:"↗"})]})}function ob({project:n}){const[e,t]=Oe.useState(!1);return e?R.jsxs("div",{className:"proj__fallback",children:[R.jsxs("span",{className:"mono",children:["PROJECT / ",n.num]}),R.jsx("strong",{className:"display",children:n.short}),R.jsx("span",{className:"mono",children:"PREVIEW NOT AVAILABLE"})]}):R.jsx("img",{src:n.image,alt:`${n.name} application screenshot`,loading:"lazy",decoding:"async",onError:()=>t(!0)})}function lb(){const n=Oe.useRef(null),e=Oe.useRef(null),t=Oe.useRef(null),i=Oe.useRef(null),[r,s]=Oe.useState(null);zl(n),Oe.useEffect(()=>{const o=Xe.matchMedia();return o.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)",()=>{if(!t.current||!e.current)return;const l=()=>Math.max(0,t.current.scrollWidth-e.current.clientWidth);if(l()===0)return;const u=Xe.to(t.current,{x:()=>-l(),ease:"none",scrollTrigger:{trigger:e.current,start:"top top",end:()=>`+=${l()}`,pin:!0,scrub:.8,anticipatePin:1,invalidateOnRefresh:!0}});return i.current={st:u.scrollTrigger,dist:l},t.current.querySelectorAll(".proj").forEach(d=>{const f=d.querySelector(".proj__img"),h=d.querySelector(".proj__img img"),m={trigger:d,containerAnimation:u,start:"left 95%",toggleActions:"play none none none"};f&&Xe.fromTo(f,{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)",duration:.9,ease:"expo.out",scrollTrigger:m}),h&&Xe.fromTo(h,{scale:1.15},{scale:1,duration:1.1,ease:"expo.out",scrollTrigger:m})}),Xe.fromTo(".projects__bar i",{scaleX:0},{scaleX:1,ease:"none",scrollTrigger:{trigger:e.current,start:"top top",end:()=>`+=${l()}`,scrub:!0}}),()=>{i.current=null}},n),()=>o.revert()},[]);const a=o=>{const l=i.current,u=o.target.closest(".proj");if(!l||!u)return;const c=l.dist();if(c<=0)return;const d=Math.min(1,Math.max(0,u.offsetLeft/c));window.scrollTo({top:l.st.start+d*(l.st.end-l.st.start)})};return Oe.useEffect(()=>{const o=l=>{l.key==="Escape"&&s(null)};return window.addEventListener("keydown",o),()=>{window.removeEventListener("keydown",o)}},[]),R.jsx("div",{id:"work",ref:n,children:R.jsxs("section",{className:"projects",ref:e,"aria-label":"Featured development projects",children:[R.jsxs("div",{className:"projects__head",children:[R.jsxs("div",{children:[R.jsx("span",{className:"mono",children:"(04) Featured Development Projects"}),R.jsx("h2",{className:"display h-lg glitch",children:R.jsx(Hl,{text:"SELECTED WORK."})})]}),R.jsxs("div",{className:"projects__info mono",children:[R.jsxs("span",{className:"projects__count",children:[String(Tc.length).padStart(2,"0")," ","FEATURED PROJECTS"]}),R.jsx("span",{className:"projects__hint",children:"SCROLL → / SWIPE →"})]})]}),R.jsx("div",{className:"projects__track",ref:t,onFocus:a,children:Tc.map(o=>{const l=r===o.num,u=!$T(o.live),c=ab[o.num]||{label:"WEB DEVELOPMENT",color:"#ff451a",type:"PROJECT"};return R.jsxs("article",{className:`proj ${l?"proj--expanded":""}`,style:{"--project-accent":c.color},children:[R.jsxs("div",{className:"proj__img distort","data-cursor":"",children:[R.jsx(ob,{project:o}),R.jsx("div",{className:"proj__image-overlay","aria-hidden":"true"}),R.jsx("span",{className:"proj__num display",children:o.num}),R.jsxs("span",{className:"proj__badge mono",children:[R.jsx("i",{"aria-hidden":"true"}),c.label]}),R.jsx("span",{className:"proj__preview-status mono",children:u?"● DEMO LINK":"◉ SOURCE CODE AVAILABLE"}),R.jsxs("div",{className:`proj__more ${l?"is-open":""}`,id:`more-${o.num}`,"aria-hidden":!l,tabIndex:l?0:-1,children:[R.jsxs("div",{className:"proj__details-head",children:[R.jsxs("div",{children:[R.jsxs("span",{className:"mono",children:["PROJECT / ",o.num]}),R.jsx("h4",{className:"display",children:o.short})]}),R.jsx("button",{className:"proj__close",onClick:()=>s(null),tabIndex:l?0:-1,"aria-label":"Close project details",children:"×"})]}),R.jsx("span",{className:"mono proj__details-label",children:"KEY FEATURES & IMPLEMENTATION"}),R.jsx("ol",{className:"proj__details-list",children:o.details.map((d,f)=>R.jsxs("li",{children:[R.jsx("span",{className:"mono",children:String(f+1).padStart(2,"0")}),R.jsx("p",{children:d})]},f))}),R.jsx("span",{className:"mono proj__details-label",children:"TECHNOLOGY STACK"}),R.jsx("ul",{className:"mono proj__details-stack",children:o.stack.map(d=>R.jsx("li",{children:d},d))})]})]}),R.jsxs("div",{className:"proj__meta",children:[R.jsxs("div",{className:"proj__category-row",children:[R.jsx("span",{className:"mono proj__cat",children:o.category}),R.jsx("span",{className:"mono proj__type",children:c.type})]}),R.jsx("h3",{className:"display",children:o.name}),R.jsx("p",{className:"proj__desc",children:o.description}),o.num==="04"&&R.jsx("p",{className:"proj__notice mono",children:"DEMO NOTE: HOSTED CHECKOUT IS LIMITED."}),o.num==="05"&&R.jsx("p",{className:"proj__notice mono",children:"ACADEMIC SHOWCASE · NO PUBLIC DEPLOYMENT"}),R.jsx("ul",{className:"proj__stack mono",children:o.stack.map(d=>R.jsx("li",{children:d},d))}),R.jsxs("div",{className:"proj__actions",children:[R.jsx(Jx,{href:o.github,label:"SOURCE CODE"}),R.jsx(Jx,{href:o.live,label:"LIVE DEMO",fallback:"NOT DEPLOYED"}),R.jsx("button",{className:"btn btn--sm proj__details-btn",onClick:()=>s(l?null:o.num),"aria-expanded":l,"aria-controls":`more-${o.num}`,children:l?"CLOSE −":"PROJECT DETAILS +"})]})]})]},o.num)})}),R.jsx("div",{className:"projects__bar","aria-hidden":"true",children:R.jsx("i",{})})]})})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const D0="187",ub=0,eS=1,cb=2,vd=1,fb=2,Tu=3,so=0,Ri=1,Rr=2,Ka=0,Yu=1,Sg=2,tS=3,nS=4,db=5,Fo=100,hb=101,pb=102,mb=103,gb=104,_b=200,vb=201,xb=202,Sb=203,KT=204,ZT=205,yb=206,Mb=207,Eb=208,Tb=209,wb=210,Ab=211,Rb=212,Cb=213,bb=214,yg=0,Mg=1,Eg=2,wc=3,Tg=4,wg=5,Ag=6,Rg=7,QT=0,Pb=1,Db=2,vs=0,L0=1,N0=2,I0=3,kh=4,U0=5,O0=6,F0=7,JT=300,Dl=301,Ac=302,Rp=303,Cp=304,Cg=1e3,ps=1001,bg=1002,In=1003,Lb=1004,Mf=1005,xi=1006,bp=1007,qs=1008,Vi=1009,e1=1010,t1=1011,Rc=1012,k0=1013,Qr=1014,Cr=1015,Ci=1016,B0=1017,z0=1018,Ll=1020,n1=35902,i1=35899,r1=1021,s1=1022,Yr=1023,_a=1026,Ks=1027,H0=1028,G0=1029,ao=1030,V0=1031,W0=1033,xd=33776,Sd=33777,yd=33778,Md=33779,Pg=35840,Dg=35841,Lg=35842,Ng=35843,Ig=36196,Ug=37492,Og=37496,Fg=37488,kg=37489,ch=37490,Bg=37491,zg=37808,Hg=37809,Gg=37810,Vg=37811,Wg=37812,Xg=37813,jg=37814,Yg=37815,$g=37816,qg=37817,Kg=37818,Zg=37819,Qg=37820,Jg=37821,e_=36492,t_=36494,n_=36495,i_=36283,r_=36284,fh=36285,s_=36286,Nb=3200,a_=0,Ib=1,Hs="",zi="srgb",dh="srgb-linear",hh="linear",At="srgb",Pp=7680,Ub=519,Ob=512,Fb=513,kb=514,a1=515,Bb=516,zb=517,o1=518,l1=519,Hb=35044,iS="300 es",br=2e3,Cc=2001;function Gb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function bc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vb(){const n=bc("canvas");return n.style.display="block",n}const rS={};function sS(...n){const e="THREE."+n.shift();console.log(e,...n)}function u1(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ke(...n){n=u1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Tt(...n){n=u1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function pl(...n){const e=n.join(" ");e in rS||(rS[e]=!0,Ke(...n))}function Wb(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Xb={[yg]:yg,[Eg]:Ag,[Tg]:Tg,[wc]:wg,[Mg]:Mg,[Ag]:Eg,[Rg]:Rg,[wg]:wc};class ho{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=Math.PI/180,o_=180/Math.PI;function Bc(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function jb(n,e){return(n%e+e)%e}function Dp(n,e,t){return(1-t)*n+t*e}function Yb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function X0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $b(n,e){if(e.constructor===Float32Array)return n;const t=X0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function qb(n,e){if(e.constructor===Float32Array)return n;const t=X0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const tv=class tv{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tv.prototype.isVector2=!0;let Qe=tv;class Gl{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3],f=s[a+0],h=s[a+1],m=s[a+2],v=s[a+3];if(d!==v||l!==f||u!==h||c!==m){let _=l*f+u*h+c*m+d*v;_<0&&(f=-f,h=-h,m=-m,v=-v,_=-_);let p=1-o;if(_<.9995){const g=Math.acos(_),S=Math.sin(g);p=Math.sin(p*g)/S,o=Math.sin(o*g)/S,l=l*p+f*o,u=u*p+h*o,c=c*p+m*o,d=d*p+v*o}else{l=l*p+f*o,u=u*p+h*o,c=c*p+m*o,d=d*p+v*o;const g=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=g,u*=g,c*=g,d*=g}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],c=i[r+3],d=s[a],f=s[a+1],h=s[a+2],m=s[a+3];return e[t]=o*m+c*d+l*h-u*f,e[t+1]=l*m+c*f+u*d-o*h,e[t+2]=u*m+c*h+o*f-l*d,e[t+3]=c*m-o*d-l*f-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(r/2),d=o(s/2),f=l(i/2),h=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=f*c*d+u*h*m,this._y=u*h*d-f*c*m,this._z=u*c*m+f*h*d,this._w=u*c*d-f*h*m;break;case"YXZ":this._x=f*c*d+u*h*m,this._y=u*h*d-f*c*m,this._z=u*c*m-f*h*d,this._w=u*c*d+f*h*m;break;case"ZXY":this._x=f*c*d-u*h*m,this._y=u*h*d+f*c*m,this._z=u*c*m+f*h*d,this._w=u*c*d-f*h*m;break;case"ZYX":this._x=f*c*d-u*h*m,this._y=u*h*d+f*c*m,this._z=u*c*m-f*h*d,this._w=u*c*d+f*h*m;break;case"YZX":this._x=f*c*d+u*h*m,this._y=u*h*d+f*c*m,this._z=u*c*m-f*h*d,this._w=u*c*d-f*h*m;break;case"XZY":this._x=f*c*d-u*h*m,this._y=u*h*d-f*c*m,this._z=u*c*m+f*h*d,this._w=u*c*d+f*h*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],u=t[2],c=t[6],d=t[10],f=i+o+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(c-l)*h,this._y=(s-u)*h,this._z=(a-r)*h}else if(i>o&&i>d){const h=2*Math.sqrt(1+i-o-d);this._w=(c-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+u)/h}else if(o>d){const h=2*Math.sqrt(1+o-i-d);this._w=(s-u)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+c)/h}else{const h=2*Math.sqrt(1+d-i-o);this._w=(a-r)/h,this._x=(s+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+a*o+r*u-s*l,this._y=r*c+a*l+s*o-i*u,this._z=s*c+a*u+i*l-r*o,this._w=a*c-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nv=class nv{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(aS.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(aS.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),c=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*u+a*d-o*c,this.y=i+l*c+o*u-s*d,this.z=r+l*d+s*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lp.copy(this).projectOnVector(e),this.sub(Lp)}reflect(e){return this.sub(Lp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nv.prototype.isVector3=!0;let W=nv;const Lp=new W,aS=new Gl,iv=class iv{constructor(e,t,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u)}set(e,t,i,r,s,a,o,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],d=i[7],f=i[2],h=i[5],m=i[8],v=r[0],_=r[3],p=r[6],g=r[1],S=r[4],y=r[7],E=r[2],T=r[5],x=r[8];return s[0]=a*v+o*g+l*E,s[3]=a*_+o*S+l*T,s[6]=a*p+o*y+l*x,s[1]=u*v+c*g+d*E,s[4]=u*_+c*S+d*T,s[7]=u*p+c*y+d*x,s[2]=f*v+h*g+m*E,s[5]=f*_+h*S+m*T,s[8]=f*p+h*y+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-i*s*c+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],d=c*a-o*u,f=o*l-c*s,h=u*s-a*l,m=t*d+i*f+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=d*v,e[1]=(r*u-c*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(c*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=h*v,e[7]=(i*l-u*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return pl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Np.makeScale(e,t)),this}rotate(e){return pl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Np.makeRotation(-e)),this}translate(e,t){return pl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Np.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};iv.prototype.isMatrix3=!0;let Je=iv;const Np=new Je,oS=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lS=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kb(){const n={enabled:!0,workingColorSpace:dh,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===At&&(r.r=xs(r.r),r.g=xs(r.g),r.b=xs(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(r.r=ml(r.r),r.g=ml(r.g),r.b=ml(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hs?hh:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dh]:{primaries:e,whitePoint:i,transfer:hh,toXYZ:oS,fromXYZ:lS,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zi},outputColorSpaceConfig:{drawingBufferColorSpace:zi}},[zi]:{primaries:e,whitePoint:i,transfer:At,toXYZ:oS,fromXYZ:lS,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zi}}}),n}const gt=Kb();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ml(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let yo;class Zb{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{yo===void 0&&(yo=bc("canvas")),yo.width=e.width,yo.height=e.height;const r=yo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=yo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=bc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=xs(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xs(t[i]/255)*255):t[i]=xs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qb=0;class j0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qb++}),this.uuid=Bc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ip(r[a].image)):s.push(Ip(r[a]))}else s=Ip(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ip(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zb.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let Jb=0;const Up=new W;class Qn extends ho{constructor(e=Qn.DEFAULT_IMAGE,t=Qn.DEFAULT_MAPPING,i=ps,r=ps,s=xi,a=qs,o=Yr,l=Vi,u=Qn.DEFAULT_ANISOTROPY,c=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jb++}),this.uuid=Bc(),this.name="",this.source=new j0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Up).x}get height(){return this.source.getSize(Up).y}get depth(){return this.source.getSize(Up).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==JT)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cg:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case bg:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cg:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case bg:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=JT;Qn.DEFAULT_ANISOTROPY=1;const rv=class rv{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],d=l[8],f=l[1],h=l[5],m=l[9],v=l[2],_=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(d-v)<.01&&Math.abs(m-_)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+v)<.1&&Math.abs(m+_)<.1&&Math.abs(u+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(u+1)/2,y=(h+1)/2,E=(p+1)/2,T=(c+f)/4,x=(d+v)/4,M=(m+_)/4;return S>y&&S>E?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=T/i,s=x/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=T/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=x/s,r=M/s),this.set(i,r,s,t),this}let g=Math.sqrt((_-m)*(_-m)+(d-v)*(d-v)+(f-c)*(f-c));return Math.abs(g)<.001&&(g=1),this.x=(_-m)/g,this.y=(d-v)/g,this.z=(f-c)/g,this.w=Math.acos((u+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rv.prototype.isVector4=!0;let qt=rv;class eP extends ho{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Qn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new j0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends eP{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class c1 extends Qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tP extends Qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const _h=class _h{constructor(e,t,i,r,s,a,o,l,u,c,d,f,h,m,v,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u,c,d,f,h,m,v,_)}set(e,t,i,r,s,a,o,l,u,c,d,f,h,m,v,_){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=u,p[6]=c,p[10]=d,p[14]=f,p[3]=h,p[7]=m,p[11]=v,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _h().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Mo.setFromMatrixColumn(e,0).length(),s=1/Mo.setFromMatrixColumn(e,1).length(),a=1/Mo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*c,h=a*d,m=o*c,v=o*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=h+m*u,t[5]=f-v*u,t[9]=-o*l,t[2]=v-f*u,t[6]=m+h*u,t[10]=a*l}else if(e.order==="YXZ"){const f=l*c,h=l*d,m=u*c,v=u*d;t[0]=f+v*o,t[4]=m*o-h,t[8]=a*u,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=h*o-m,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*c,h=l*d,m=u*c,v=u*d;t[0]=f-v*o,t[4]=-a*d,t[8]=m+h*o,t[1]=h+m*o,t[5]=a*c,t[9]=v-f*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*c,h=a*d,m=o*c,v=o*d;t[0]=l*c,t[4]=m*u-h,t[8]=f*u+v,t[1]=l*d,t[5]=v*u+f,t[9]=h*u-m,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,h=a*u,m=o*l,v=o*u;t[0]=l*c,t[4]=v-f*d,t[8]=m*d+h,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=h*d+m,t[10]=f-v*d}else if(e.order==="XZY"){const f=a*l,h=a*u,m=o*l,v=o*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=f*d+v,t[5]=a*c,t[9]=h*d-m,t[2]=m*d-h,t[6]=o*c,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nP,e,iP)}lookAt(e,t,i){const r=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Ps.crossVectors(i,Ii),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Ps.crossVectors(i,Ii)),Ps.normalize(),Ef.crossVectors(Ii,Ps),r[0]=Ps.x,r[4]=Ef.x,r[8]=Ii.x,r[1]=Ps.y,r[5]=Ef.y,r[9]=Ii.y,r[2]=Ps.z,r[6]=Ef.z,r[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],d=i[5],f=i[9],h=i[13],m=i[2],v=i[6],_=i[10],p=i[14],g=i[3],S=i[7],y=i[11],E=i[15],T=r[0],x=r[4],M=r[8],D=r[12],C=r[1],L=r[5],U=r[9],X=r[13],N=r[2],G=r[6],Y=r[10],F=r[14],z=r[3],k=r[7],b=r[11],K=r[15];return s[0]=a*T+o*C+l*N+u*z,s[4]=a*x+o*L+l*G+u*k,s[8]=a*M+o*U+l*Y+u*b,s[12]=a*D+o*X+l*F+u*K,s[1]=c*T+d*C+f*N+h*z,s[5]=c*x+d*L+f*G+h*k,s[9]=c*M+d*U+f*Y+h*b,s[13]=c*D+d*X+f*F+h*K,s[2]=m*T+v*C+_*N+p*z,s[6]=m*x+v*L+_*G+p*k,s[10]=m*M+v*U+_*Y+p*b,s[14]=m*D+v*X+_*F+p*K,s[3]=g*T+S*C+y*N+E*z,s[7]=g*x+S*L+y*G+E*k,s[11]=g*M+S*U+y*Y+E*b,s[15]=g*D+S*X+y*F+E*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],d=e[6],f=e[10],h=e[14],m=e[3],v=e[7],_=e[11],p=e[15],g=l*h-u*f,S=o*h-u*d,y=o*f-l*d,E=a*h-u*c,T=a*f-l*c,x=a*d-o*c;return t*(v*g-_*S+p*y)-i*(m*g-_*E+p*T)+r*(m*S-v*E+p*x)-s*(m*y-v*T+_*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return t*(a*c-o*u)-i*(s*c-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],d=e[9],f=e[10],h=e[11],m=e[12],v=e[13],_=e[14],p=e[15],g=t*o-i*a,S=t*l-r*a,y=t*u-s*a,E=i*l-r*o,T=i*u-s*o,x=r*u-s*l,M=c*v-d*m,D=c*_-f*m,C=c*p-h*m,L=d*_-f*v,U=d*p-h*v,X=f*p-h*_,N=g*X-S*U+y*L+E*C-T*D+x*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/N;return e[0]=(o*X-l*U+u*L)*G,e[1]=(r*U-i*X-s*L)*G,e[2]=(v*x-_*T+p*E)*G,e[3]=(f*T-d*x-h*E)*G,e[4]=(l*C-a*X-u*D)*G,e[5]=(t*X-r*C+s*D)*G,e[6]=(_*y-m*x-p*S)*G,e[7]=(c*x-f*y+h*S)*G,e[8]=(a*U-o*C+u*M)*G,e[9]=(i*C-t*U-s*M)*G,e[10]=(m*T-v*y+p*g)*G,e[11]=(d*y-c*T-h*g)*G,e[12]=(o*D-a*L-l*M)*G,e[13]=(t*L-i*D+r*M)*G,e[14]=(v*S-m*E-_*g)*G,e[15]=(c*E-d*S+f*g)*G,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,c=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,c*o+i,c*l-r*a,0,u*l-r*o,c*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,u=s+s,c=a+a,d=o+o,f=s*u,h=s*c,m=s*d,v=a*c,_=a*d,p=o*d,g=l*u,S=l*c,y=l*d,E=i.x,T=i.y,x=i.z;return r[0]=(1-(v+p))*E,r[1]=(h+y)*E,r[2]=(m-S)*E,r[3]=0,r[4]=(h-y)*T,r[5]=(1-(f+p))*T,r[6]=(_+g)*T,r[7]=0,r[8]=(m+S)*x,r[9]=(_-g)*x,r[10]=(1-(f+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Mo.set(r[0],r[1],r[2]).length();const o=Mo.set(r[4],r[5],r[6]).length(),l=Mo.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Sr.copy(this);const u=1/a,c=1/o,d=1/l;return Sr.elements[0]*=u,Sr.elements[1]*=u,Sr.elements[2]*=u,Sr.elements[4]*=c,Sr.elements[5]*=c,Sr.elements[6]*=c,Sr.elements[8]*=d,Sr.elements[9]*=d,Sr.elements[10]*=d,t.setFromRotationMatrix(Sr),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=br,l=!1){const u=this.elements,c=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let m,v;if(l)m=s/(a-s),v=a*s/(a-s);else if(o===br)m=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Cc)m=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=d,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=br,l=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r);let m,v;if(l)m=1/(a-s),v=a/(a-s);else if(o===br)m=-2/(a-s),v=-(a+s)/(a-s);else if(o===Cc)m=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=d,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};_h.prototype.isMatrix4=!0;let Ut=_h;const Mo=new W,Sr=new Ut,nP=new W(0,0,0),iP=new W(1,1,1),Ps=new W,Ef=new W,Ii=new W,uS=new Ut,cS=new Gl;class va{constructor(e=0,t=0,i=0,r=va.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],c=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uS,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cS.setFromEuler(this),this.setFromQuaternion(cS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}va.DEFAULT_ORDER="XYZ";class f1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rP=0;const fS=new W,Eo=new Gl,es=new Ut,Tf=new W,su=new W,sP=new W,aP=new Gl,dS=new W(1,0,0),hS=new W(0,1,0),pS=new W(0,0,1),mS={type:"added"},oP={type:"removed"},To={type:"childadded",child:null},Op={type:"childremoved",child:null};class Jn extends ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rP++}),this.uuid=Bc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jn.DEFAULT_UP.clone();const e=new W,t=new va,i=new Gl,r=new W(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Je}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new f1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.premultiply(Eo),this}rotateX(e){return this.rotateOnAxis(dS,e)}rotateY(e){return this.rotateOnAxis(hS,e)}rotateZ(e){return this.rotateOnAxis(pS,e)}translateOnAxis(e,t){return fS.copy(e).applyQuaternion(this.quaternion),this.position.add(fS.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dS,e)}translateY(e){return this.translateOnAxis(hS,e)}translateZ(e){return this.translateOnAxis(pS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Tf.copy(e):Tf.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),su.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(su,Tf,this.up):es.lookAt(Tf,su,this.up),this.quaternion.setFromRotationMatrix(es),r&&(es.extractRotation(r.matrixWorld),Eo.setFromRotationMatrix(es),this.quaternion.premultiply(Eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mS),To.child=e,this.dispatchEvent(To),To.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oP),Op.child=e,this.dispatchEvent(Op),Op.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mS),To.child=e,this.dispatchEvent(To),To.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(su,e,sP),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(su,aP,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const u in o){const c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jn.DEFAULT_UP=new W(0,1,0);Jn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jo extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lP={type:"move"};class Fp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const v of e.hand.values()){const _=t.getJointPose(v,i),p=this._getHandJoint(u,v);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],f=c.position.distanceTo(d.position),h=.02,m=.005;u.inputState.pinching&&f>h+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=h-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lP)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Jo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const d1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},wf={h:0,s:0,l:0};function kp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=jb(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=kp(a,s,e+1/3),this.g=kp(a,s,e),this.b=kp(a,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=zi){function i(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zi){const i=d1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=ml(e.r),this.g=ml(e.g),this.b=ml(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zi){return gt.workingToColorSpace(Wn.copy(this),e),Math.round(_t(Wn.r*255,0,255))*65536+Math.round(_t(Wn.g*255,0,255))*256+Math.round(_t(Wn.b*255,0,255))}getHexString(e=zi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Wn.copy(this),t);const i=Wn.r,r=Wn.g,s=Wn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const c=(o+a)/2;if(o===a)l=0,u=0;else{const d=a-o;switch(u=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=zi){gt.workingToColorSpace(Wn.copy(this),e);const t=Wn.r,i=Wn.g,r=Wn.b;return e!==zi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ds),this.setHSL(Ds.h+e,Ds.s+t,Ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ds),e.getHSL(wf);const i=Dp(Ds.h,wf.h,t),r=Dp(Ds.s,wf.s,t),s=Dp(Ds.l,wf.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new Ze;Ze.NAMES=d1;class Y0{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new Y0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class h1 extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new va,this.environmentIntensity=1,this.environmentRotation=new va,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yr=new W,ts=new W,Bp=new W,ns=new W,wo=new W,Ao=new W,gS=new W,zp=new W,Hp=new W,Gp=new W,Vp=new qt,Wp=new qt,Xp=new qt;class cr{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),yr.subVectors(e,t),r.cross(yr);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){yr.subVectors(r,t),ts.subVectors(i,t),Bp.subVectors(e,t);const a=yr.dot(yr),o=yr.dot(ts),l=yr.dot(Bp),u=ts.dot(ts),c=ts.dot(Bp),d=a*u-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(u*l-o*c)*f,m=(a*c-o*l)*f;return s.set(1-h-m,m,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Vp.setScalar(0),Wp.setScalar(0),Xp.setScalar(0),Vp.fromBufferAttribute(e,t),Wp.fromBufferAttribute(e,i),Xp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Vp,s.x),a.addScaledVector(Wp,s.y),a.addScaledVector(Xp,s.z),a}static isFrontFacing(e,t,i,r){return yr.subVectors(i,t),ts.subVectors(e,t),yr.cross(ts).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yr.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),yr.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return cr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return cr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return cr.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return cr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return cr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;wo.subVectors(r,i),Ao.subVectors(s,i),zp.subVectors(e,i);const l=wo.dot(zp),u=Ao.dot(zp);if(l<=0&&u<=0)return t.copy(i);Hp.subVectors(e,r);const c=wo.dot(Hp),d=Ao.dot(Hp);if(c>=0&&d<=c)return t.copy(r);const f=l*d-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(i).addScaledVector(wo,a);Gp.subVectors(e,s);const h=wo.dot(Gp),m=Ao.dot(Gp);if(m>=0&&h<=m)return t.copy(s);const v=h*u-l*m;if(v<=0&&u>=0&&m<=0)return o=u/(u-m),t.copy(i).addScaledVector(Ao,o);const _=c*m-h*d;if(_<=0&&d-c>=0&&h-m>=0)return gS.subVectors(s,r),o=(d-c)/(d-c+(h-m)),t.copy(r).addScaledVector(gS,o);const p=1/(_+v+f);return a=v*p,o=f*p,t.copy(i).addScaledVector(wo,a).addScaledVector(Ao,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class po{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mr):Mr.fromBufferAttribute(s,a),Mr.applyMatrix4(e.matrixWorld),this.expandByPoint(Mr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Af.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Af.copy(i.boundingBox)),Af.applyMatrix4(e.matrixWorld),this.union(Af)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mr),Mr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(au),Rf.subVectors(this.max,au),Ro.subVectors(e.a,au),Co.subVectors(e.b,au),bo.subVectors(e.c,au),Ls.subVectors(Co,Ro),Ns.subVectors(bo,Co),Ra.subVectors(Ro,bo);let t=[0,-Ls.z,Ls.y,0,-Ns.z,Ns.y,0,-Ra.z,Ra.y,Ls.z,0,-Ls.x,Ns.z,0,-Ns.x,Ra.z,0,-Ra.x,-Ls.y,Ls.x,0,-Ns.y,Ns.x,0,-Ra.y,Ra.x,0];return!jp(t,Ro,Co,bo,Rf)||(t=[1,0,0,0,1,0,0,0,1],!jp(t,Ro,Co,bo,Rf))?!1:(Cf.crossVectors(Ls,Ns),t=[Cf.x,Cf.y,Cf.z],jp(t,Ro,Co,bo,Rf))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const is=[new W,new W,new W,new W,new W,new W,new W,new W],Mr=new W,Af=new po,Ro=new W,Co=new W,bo=new W,Ls=new W,Ns=new W,Ra=new W,au=new W,Rf=new W,Cf=new W,Ca=new W;function jp(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ca.fromArray(n,s);const o=r.x*Math.abs(Ca.x)+r.y*Math.abs(Ca.y)+r.z*Math.abs(Ca.z),l=e.dot(Ca),u=t.dot(Ca),c=i.dot(Ca);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}const cn=new W,bf=new Qe;let uP=0;class ca extends ho{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uP++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hb,this.updateRanges=[],this.gpuType=Cr,this.version=0,this._normalizationScale=e!==void 0?X0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bf.fromBufferAttribute(this,t),bf.applyMatrix3(e),this.setXY(t,bf.x,bf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$b(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):qb(e,this.array)}}class p1 extends ca{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class m1 extends ca{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Zt extends ca{constructor(e,t,i){super(new Float32Array(e),t,i)}}const cP=new po,ou=new W,Yp=new W;class Vl{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):cP.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ou.subVectors(e,this.center);const t=ou.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ou,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ou.copy(e.center).add(Yp)),this.expandByPoint(ou.copy(e.center).sub(Yp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fP=0;const ir=new Ut,$p=new Jn,Po=new W,Ui=new po,lu=new po,wn=new W;class Di extends ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fP++}),this.uuid=Bc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gb(e)?m1:p1)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ir.makeRotationFromQuaternion(e),this.applyMatrix4(ir),this}rotateX(e){return ir.makeRotationX(e),this.applyMatrix4(ir),this}rotateY(e){return ir.makeRotationY(e),this.applyMatrix4(ir),this}rotateZ(e){return ir.makeRotationZ(e),this.applyMatrix4(ir),this}translate(e,t,i){return ir.makeTranslation(e,t,i),this.applyMatrix4(ir),this}scale(e,t,i){return ir.makeScale(e,t,i),this.applyMatrix4(ir),this}lookAt(e){return $p.lookAt(e),$p.updateMatrix(),this.applyMatrix4($p.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Ui.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];lu.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(Ui.min,lu.min),Ui.expandByPoint(wn),wn.addVectors(Ui.max,lu.max),Ui.expandByPoint(wn)):(Ui.expandByPoint(lu.min),Ui.expandByPoint(lu.max))}Ui.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)wn.fromBufferAttribute(o,u),l&&(Po.fromBufferAttribute(e,u),wn.add(Po)),r=Math.max(r,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ca(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new W,l[D]=new W;const c=new W,d=new W,f=new W,h=new Qe,m=new Qe,v=new Qe,_=new W,p=new W;function g(D,C,L){u[D]=u[C]=u[L]=1,c.fromBufferAttribute(i,D),d.fromBufferAttribute(i,C),f.fromBufferAttribute(i,L),h.fromBufferAttribute(s,D),m.fromBufferAttribute(s,C),v.fromBufferAttribute(s,L),d.sub(c),f.sub(c),m.sub(h),v.sub(h);const U=1/(m.x*v.y-v.x*m.y);isFinite(U)&&(_.copy(d).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(U),p.copy(f).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(U),o[D].add(_),o[C].add(_),o[L].add(_),l[D].add(p),l[C].add(p),l[L].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,C=S.length;D<C;++D){const L=S[D],U=L.start,X=L.count;for(let N=U,G=U+X;N<G;N+=3)g(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new W,E=new W,T=new W,x=new W;function M(D){T.fromBufferAttribute(r,D),x.copy(T);const C=o[D];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(x,C);const U=E.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,U)}for(let D=0,C=i.count;D<C;++D)u[D]&&M(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ca(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const r=new W,s=new W,a=new W,o=new W,l=new W,u=new W,c=new W,d=new W;if(e)for(let f=0,h=e.count;f<h;f+=3){const m=e.getX(f+0),v=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,_),c.subVectors(a,s),d.subVectors(r,s),c.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,_),o.add(c),l.add(c),u.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,s),d.subVectors(r,s),c.cross(d),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,l){const u=o.array,c=o.itemSize,d=o.normalized,f=new u.constructor(l.length*c);let h=0,m=0;for(let v=0,_=l.length;v<_;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*c;for(let p=0;p<c;p++)f[m++]=u[h++]}return new ca(f,c,d)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Di,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let c=0,d=u.length;c<d;c++){const f=u[c],h=e(f,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let d=0,f=u.length;d<f;d++){const h=u[d];c.push(h.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],d=s[u];for(let f=0,h=d.length;f<h;f++)c.push(d[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qp=new W,dP=new W,hP=new Je;class ks{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=qp.subVectors(i,t).cross(dP.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(qp),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||hP.getNormalMatrix(e),r=this.coplanarPoint(qp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let pP=0;class Wl extends ho{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pP++}),this.uuid=Bc(),this.name="",this.type="Material",this.blending=Yu,this.side=so,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=KT,this.blendDst=ZT,this.blendEquation=Fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=wc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ub,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pp,this.stencilZFail=Pp,this.stencilZPass=Pp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ks().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const rs=new W,Kp=new W,Pf=new W,Df=new W;class g1{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Kp.copy(e).add(t).multiplyScalar(.5),Pf.copy(t).sub(e).normalize(),Df.copy(this.origin).sub(Kp);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Pf),o=Df.dot(this.direction),l=-Df.dot(Pf),u=Df.lengthSq(),c=Math.abs(1-a*a);let d,f,h,m;if(c>0)if(d=a*l-o,f=a*o-l,m=s*c,d>=0)if(f>=-m)if(f<=m){const v=1/c;d*=v,f*=v,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+u}else f=s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+u;else f=-s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+u;else f<=-m?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+u):f<=m?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+u):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+u);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Kp).addScaledVector(Pf,f),h}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);const i=rs.dot(this.direction),r=rs.dot(rs)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,d=e.x-a.x,f=e.y-a.y,h=e.z-a.z,m=t.x-a.x,v=t.y-a.y,_=t.z-a.z,p=i.x-a.x,g=i.y-a.y,S=i.z-a.z,y=Math.abs(l),E=Math.abs(u),T=Math.abs(c);let x,M,D,C,L,U,X,N,G,Y,F,z;if(y>=E&&y>=T?(D=l,U=d,G=m,z=p,l>=0?(x=u,M=c,C=f,L=h,X=v,N=_,Y=g,F=S):(x=c,M=u,C=h,L=f,X=_,N=v,Y=S,F=g)):E>=T?(D=u,U=f,G=v,z=g,u>=0?(x=c,M=l,C=h,L=d,X=_,N=m,Y=S,F=p):(x=l,M=c,C=d,L=h,X=m,N=_,Y=p,F=S)):(D=c,U=h,G=_,z=S,c>=0?(x=l,M=u,C=d,L=f,X=m,N=v,Y=p,F=g):(x=u,M=l,C=f,L=d,X=v,N=m,Y=g,F=p)),D===0)return null;const k=x/D,b=M/D,K=1/D,ce=C-k*U,Fe=L-b*U,q=X-k*G,le=N-b*G,he=Y-k*z,Ee=F-b*z,pe=he*le-Ee*q,De=ce*Ee-Fe*he,vt=q*Fe-le*ce;if(r){if(pe<0||De<0||vt<0)return null}else if((pe<0||De<0||vt<0)&&(pe>0||De>0||vt>0))return null;const we=pe+De+vt;if(we===0)return null;const $e=K*(pe*U+De*G+vt*z);return(we>0?$e<0:$e>0)?null:this.at($e/we,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oo extends Wl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new va,this.combine=QT,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _S=new Ut,ba=new g1,Lf=new Vl,vS=new W,Nf=new W,If=new W,Uf=new W,Zp=new W,Of=new W,xS=new W,Ff=new W;class hn extends Jn{constructor(e=new Di,t=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Of.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=o[l],d=s[l];c!==0&&(Zp.fromBufferAttribute(d,e),a?Of.addScaledVector(Zp,c):Of.addScaledVector(Zp.sub(t),c))}t.add(Of)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lf.copy(i.boundingSphere),Lf.applyMatrix4(s),ba.copy(e.ray).recast(e.near),!(Lf.containsPoint(ba.origin)===!1&&(ba.intersectSphere(Lf,vS)===null||ba.origin.distanceToSquared(vS)>(e.far-e.near)**2))&&(_S.copy(s).invert(),ba.copy(e.ray).applyMatrix4(_S),!(i.boundingBox!==null&&ba.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ba)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const _=f[m],p=a[_.materialIndex],g=Math.max(_.start,h.start),S=Math.min(o.count,Math.min(_.start+_.count,h.start+h.count));for(let y=g,E=S;y<E;y+=3){const T=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);r=kf(this,p,e,i,u,c,d,T,x,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let _=m,p=v;_<p;_+=3){const g=o.getX(_),S=o.getX(_+1),y=o.getX(_+2);r=kf(this,a,e,i,u,c,d,g,S,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const _=f[m],p=a[_.materialIndex],g=Math.max(_.start,h.start),S=Math.min(l.count,Math.min(_.start+_.count,h.start+h.count));for(let y=g,E=S;y<E;y+=3){const T=y,x=y+1,M=y+2;r=kf(this,p,e,i,u,c,d,T,x,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let _=m,p=v;_<p;_+=3){const g=_,S=_+1,y=_+2;r=kf(this,a,e,i,u,c,d,g,S,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function mP(n,e,t,i,r,s,a,o){let l;if(e.side===Ri?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===so,o),l===null)return null;Ff.copy(o),Ff.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Ff);return u<t.near||u>t.far?null:{distance:u,point:Ff.clone(),object:n}}function kf(n,e,t,i,r,s,a,o,l,u){n.getVertexPosition(o,Nf),n.getVertexPosition(l,If),n.getVertexPosition(u,Uf);const c=mP(n,e,t,i,Nf,If,Uf,xS);if(c){const d=new W;cr.getBarycoord(xS,Nf,If,Uf,d),r&&(c.uv=cr.getInterpolatedAttribute(r,o,l,u,d,new Qe)),s&&(c.uv1=cr.getInterpolatedAttribute(s,o,l,u,d,new Qe)),a&&(c.normal=cr.getInterpolatedAttribute(a,o,l,u,d,new W),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new W,materialIndex:0};cr.getNormal(Nf,If,Uf,f.normal),c.face=f,c.barycoord=d}return c}class _1 extends Qn{constructor(e=null,t=1,i=1,r,s,a,o,l,u=In,c=In,d,f){super(null,a,o,l,u,c,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class SS extends ca{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Do=new Ut,yS=new Ut,Bf=[],MS=new po,gP=new Ut,uu=new hn,cu=new Vl;class _P extends hn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new SS(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gP)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new po),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Do),MS.copy(e.boundingBox).applyMatrix4(Do),this.boundingBox.union(MS)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Do),cu.copy(e.boundingSphere).applyMatrix4(Do),this.boundingSphere.union(cu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(uu.geometry=this.geometry,uu.material=this.material,uu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cu.copy(this.boundingSphere),cu.applyMatrix4(i),e.ray.intersectsSphere(cu)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Do),yS.multiplyMatrices(i,Do),uu.matrixWorld=yS,uu.raycast(e,Bf);for(let a=0,o=Bf.length;a<o;a++){const l=Bf[a];l.instanceId=s,l.object=this,t.push(l)}Bf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new SS(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new _1(new Float32Array(r*this.count),r,this.count,H0,Cr));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pa=new Vl,vP=new Qe(.5,.5),zf=new W;class Pc{constructor(e=new ks,t=new ks,i=new ks,r=new ks,s=new ks,a=new ks){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=br,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],c=s[4],d=s[5],f=s[6],h=s[7],m=s[8],v=s[9],_=s[10],p=s[11],g=s[12],S=s[13],y=s[14],E=s[15];if(r[0].setComponents(u-a,h-c,p-m,E-g).normalize(),r[1].setComponents(u+a,h+c,p+m,E+g).normalize(),r[2].setComponents(u+o,h+d,p+v,E+S).normalize(),r[3].setComponents(u-o,h-d,p-v,E-S).normalize(),i)r[4].setComponents(l,f,_,y).normalize(),r[5].setComponents(u-l,h-f,p-_,E-y).normalize();else if(r[4].setComponents(u-l,h-f,p-_,E-y).normalize(),t===br)r[5].setComponents(u+l,h+f,p+_,E+y).normalize();else if(t===Cc)r[5].setComponents(l,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pa)}intersectsSprite(e){Pa.center.set(0,0,0);const t=vP.distanceTo(e.center);return Pa.radius=.7071067811865476+t,Pa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pa)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(zf.x=r.normal.x>0?e.max.x:e.min.x,zf.y=r.normal.y>0?e.max.y:e.min.y,zf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zf)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ES=new Ut;class $0{constructor(){this.coordinateSystem=br,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];ES.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Pc),i[r].setFromProjectionMatrix(ES,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pc),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new $0().copy(this)}}class l_ extends Wl{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ph=new W,mh=new W,TS=new Ut,fu=new g1,Hf=new Vl,Qp=new W,wS=new W;class v1 extends Jn{constructor(e=new Di,t=new l_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ph.fromBufferAttribute(t,r-1),mh.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ph.distanceTo(mh);e.setAttribute("lineDistance",new Zt(i,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hf.copy(i.boundingSphere),Hf.applyMatrix4(r),Hf.radius+=s,e.ray.intersectsSphere(Hf)===!1)return;TS.copy(r).invert(),fu.copy(e.ray).applyMatrix4(TS);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=h,_=m-1;v<_;v+=u){const p=c.getX(v),g=c.getX(v+1),S=Gf(this,e,fu,l,p,g,v);S&&t.push(S)}if(this.isLineLoop){const v=c.getX(m-1),_=c.getX(h),p=Gf(this,e,fu,l,v,_,m-1);p&&t.push(p)}}else{const h=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=h,_=m-1;v<_;v+=u){const p=Gf(this,e,fu,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Gf(this,e,fu,l,m-1,h,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Gf(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(ph.fromBufferAttribute(o,r),mh.fromBufferAttribute(o,s),t.distanceSqToSegment(ph,mh,Qp,wS)>i)return;Qp.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Qp);if(!(u<e.near||u>e.far))return{distance:u,point:wS.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const AS=new W,RS=new W;class xP extends v1{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)AS.fromBufferAttribute(t,r),RS.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+AS.distanceTo(RS);e.setAttribute("lineDistance",new Zt(i,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class x1 extends Qn{constructor(e=[],t=Dl,i,r,s,a,o,l,u,c){super(e,t,i,r,s,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nl extends Qn{constructor(e,t,i=Qr,r,s,a,o=In,l=In,u,c=_a,d=1){if(c!==_a&&c!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,a,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new j0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class S1 extends Nl{constructor(e,t=Qr,i=Dl,r,s,a=In,o=In,l,u=_a){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,r,s,a,o,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class y1 extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Lr extends Di{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],c=[],d=[];let f=0,h=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(d,2));function m(v,_,p,g,S,y,E,T,x,M,D){const C=y/x,L=E/M,U=y/2,X=E/2,N=T/2,G=x+1,Y=M+1;let F=0,z=0;const k=new W;for(let b=0;b<Y;b++){const K=b*L-X;for(let ce=0;ce<G;ce++){const Fe=ce*C-U;k[v]=Fe*g,k[_]=K*S,k[p]=N,u.push(k.x,k.y,k.z),k[v]=0,k[_]=0,k[p]=T>0?1:-1,c.push(k.x,k.y,k.z),d.push(ce/x),d.push(1-b/M),F+=1}}for(let b=0;b<M;b++)for(let K=0;K<x;K++){const ce=f+K+G*b,Fe=f+K+G*(b+1),q=f+(K+1)+G*(b+1),le=f+(K+1)+G*b;l.push(ce,Fe,le),l.push(Fe,q,le),z+=6}o.addGroup(h,z,D),h+=z,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}const Vf=new W,Wf=new W,Jp=new W,Xf=new cr;class SP extends Di{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(Ed*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,u=[0,0,0],c=["a","b","c"],d=new Array(3),f=new Map,h=[];for(let m=0;m<l;m+=3){a?(u[0]=a.getX(m),u[1]=a.getX(m+1),u[2]=a.getX(m+2)):(u[0]=m,u[1]=m+1,u[2]=m+2);const{a:v,b:_,c:p}=Xf;if(v.fromBufferAttribute(o,u[0]),_.fromBufferAttribute(o,u[1]),p.fromBufferAttribute(o,u[2]),Xf.getNormal(Jp),d[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let g=0;g<3;g++){const S=(g+1)%3,y=d[g],E=d[S],T=Xf[c[g]],x=Xf[c[S]],M=`${y}_${E}`,D=`${E}_${y}`,C=f.get(D);C?(Jp.dot(C.normal)<=s&&(h.push(T.x,T.y,T.z),h.push(x.x,x.y,x.z)),f.set(D,null)):f.has(M)||f.set(M,{index0:u[g],index1:u[S],normal:Jp.clone()})}}for(const m of f.values())if(m){const{index0:v,index1:_}=m;Vf.fromBufferAttribute(o,v),Wf.fromBufferAttribute(o,_),h.push(Vf.x,Vf.y,Vf.z),h.push(Wf.x,Wf.y,Wf.z)}this.setAttribute("position",new Zt(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class lo extends Di{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),u=o+1,c=l+1,d=e/o,f=t/l,h=[],m=[],v=[],_=[];for(let p=0;p<c;p++){const g=p*f-a;for(let S=0;S<u;S++){const y=S*d-s;m.push(y,-g,0),v.push(0,0,1),_.push(S/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<o;g++){const S=g+u*p,y=g+u*(p+1),E=g+1+u*(p+1),T=g+1+u*p;h.push(S,y,T),h.push(y,E,T)}this.setIndex(h),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.width,e.height,e.widthSegments,e.heightSegments)}}class q0 extends Di{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const c=[],d=new W,f=new W,h=[],m=[],v=[],_=[];for(let p=0;p<=i;p++){const g=[],S=p/i,y=a+S*o,E=e*Math.cos(y),T=Math.sqrt(e*e-E*E);let x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){const D=M/t,C=r+D*s;d.x=-T*Math.cos(C),d.y=E,d.z=T*Math.sin(C),m.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),_.push(D+x,1-S),g.push(u++)}c.push(g)}for(let p=0;p<i;p++)for(let g=0;g<t;g++){const S=c[p][g+1],y=c[p][g],E=c[p+1][g],T=c[p+1][g+1];(p!==0||a>0)&&h.push(S,y,T),(p!==i-1||l<Math.PI)&&h.push(y,E,T)}this.setIndex(h),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new q0(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class K0 extends Di{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],d=[],f=new W,h=new W,m=new W;for(let v=0;v<=i;v++){const _=a+v/i*o;for(let p=0;p<=r;p++){const g=p/r*s;h.x=(e+t*Math.cos(_))*Math.cos(g),h.y=(e+t*Math.cos(_))*Math.sin(g),h.z=t*Math.sin(_),u.push(h.x,h.y,h.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),m.subVectors(h,f).normalize(),c.push(m.x,m.y,m.z),d.push(p/r),d.push(v/i)}}for(let v=1;v<=i;v++)for(let _=1;_<=r;_++){const p=(r+1)*v+_-1,g=(r+1)*(v-1)+_-1,S=(r+1)*(v-1)+_,y=(r+1)*v+_;l.push(p,g,y),l.push(g,S,y)}this.setIndex(l),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new K0(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Z0 extends Di{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);const o=[],l=[],u=[],c=[],d=new W,f=new W,h=new W,m=new W,v=new W,_=new W,p=new W;for(let S=0;S<=i;++S){const y=S/i*s*Math.PI*2;g(y,s,a,e,h),g(y+.01,s,a,e,m),_.subVectors(m,h),p.addVectors(m,h),v.crossVectors(_,p),p.crossVectors(v,_),v.normalize(),p.normalize();for(let E=0;E<=r;++E){const T=E/r*Math.PI*2,x=-t*Math.cos(T),M=t*Math.sin(T);d.x=h.x+(x*p.x+M*v.x),d.y=h.y+(x*p.y+M*v.y),d.z=h.z+(x*p.z+M*v.z),l.push(d.x,d.y,d.z),f.subVectors(d,h).normalize(),u.push(f.x,f.y,f.z),c.push(S/i),c.push(E/r)}}for(let S=1;S<=i;S++)for(let y=1;y<=r;y++){const E=(r+1)*(S-1)+(y-1),T=(r+1)*S+(y-1),x=(r+1)*S+y,M=(r+1)*(S-1)+y;o.push(E,T,M),o.push(T,x,M)}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(c,2));function g(S,y,E,T,x){const M=Math.cos(S),D=Math.sin(S),C=E/y*S,L=Math.cos(C);x.x=T*(2+L)*.5*M,x.y=T*(2+L)*D*.5,x.z=T*Math.sin(C)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Z0(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}function Il(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(CS(r))r.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(CS(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ri(n){const e={};for(let t=0;t<n.length;t++){const i=Il(n[t]);for(const r in i)e[r]=i[r]}return e}function CS(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function yP(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function M1(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const Dc={clone:Il,merge:ri};var MP=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,EP=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends Wl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=MP,this.fragmentShader=EP,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Il(e.uniforms),this.uniformsGroups=yP(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new W().fromArray(r.value);break;case"v4":this.uniforms[i].value=new qt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class E1 extends Yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gh extends Wl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=a_,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new va,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class TP extends gh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return pl('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){pl('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class wP extends Wl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class AP extends Wl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const em={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(bS(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!bS(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function bS(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class RP{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){const d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,f=u.length;d<f;d+=2){const h=u[d],m=u[d+1];if(h.global&&(h.lastIndex=0),h.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const CP=new RP;class Q0{constructor(e){this.manager=e!==void 0?e:CP,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Q0.DEFAULT_MATERIAL_NAME="__DEFAULT";const Lo=new WeakMap;class bP extends Q0{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=em.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Lo.get(a);d===void 0&&(d=[],Lo.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=bc("img");function l(){c(),t&&t(this);const d=Lo.get(this)||[];for(let f=0;f<d.length;f++){const h=d[f];h.onLoad&&h.onLoad(this)}Lo.delete(this),s.manager.itemEnd(e)}function u(d){c(),r&&r(d),em.remove(`image:${e}`);const f=Lo.get(this)||[];for(let h=0;h<f.length;h++){const m=f[h];m.onError&&m.onError(d)}Lo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),em.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class PP extends Q0{constructor(e){super(e)}load(e,t,i,r){const s=new Qn,a=new bP(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class T1 extends Jn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const tm=new Ut,PS=new W,DS=new W;class DP{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pc,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;PS.setFromMatrixPosition(e.matrixWorld),t.position.copy(PS),DS.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(DS),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){tm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(tm,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Cc||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(tm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const jf=new W,Yf=new Gl,Ur=new W;class w1 extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=br,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jf,Yf,Ur),Ur.x===1&&Ur.y===1&&Ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jf,Yf,Ur.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(jf,Yf,Ur),Ur.x===1&&Ur.y===1&&Ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jf,Yf,Ur.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Is=new W,LS=new Qe,NS=new Qe;class ur extends w1{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=o_*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ed*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return o_*2*Math.atan(Math.tan(Ed*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,LS,NS),t.subVectors(NS,LS)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ed*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class LP extends DP{constructor(){super(new ur(90,1,.5,500)),this.isPointLightShadow=!0}}class IS extends T1{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new LP}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class A1 extends w1{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class NP extends T1{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const No=-90,Io=1;class u_ extends Jn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ur(No,Io,e,t);r.layers=this.layers,this.add(r);const s=new ur(No,Io,e,t);s.layers=this.layers,this.add(s);const a=new ur(No,Io,e,t);a.layers=this.layers,this.add(a);const o=new ur(No,Io,e,t);o.layers=this.layers,this.add(o);const l=new ur(No,Io,e,t);l.layers=this.layers,this.add(l);const u=new ur(No,Io,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const u of t)this.remove(u);if(e===br)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,c]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,f,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class IP extends ur{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class UP{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=OP.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function OP(){this._document.hidden===!1&&this.reset()}class FP{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ke("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function US(n,e,t,i){const r=kP(i);switch(t){case r1:return n*e;case H0:return n*e/r.components*r.byteLength;case G0:return n*e/r.components*r.byteLength;case ao:return n*e*2/r.components*r.byteLength;case V0:return n*e*2/r.components*r.byteLength;case s1:return n*e*3/r.components*r.byteLength;case Yr:return n*e*4/r.components*r.byteLength;case W0:return n*e*4/r.components*r.byteLength;case xd:case Sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yd:case Md:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dg:case Ng:return Math.max(n,16)*Math.max(e,8)/4;case Pg:case Lg:return Math.max(n,8)*Math.max(e,8)/2;case Ig:case Ug:case Fg:case kg:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Og:case ch:case Bg:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zg:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hg:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gg:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vg:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wg:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xg:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case jg:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yg:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $g:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qg:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kg:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zg:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qg:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jg:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case e_:case t_:case n_:return Math.ceil(n/4)*Math.ceil(e/4)*16;case i_:case r_:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fh:case s_:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kP(n){switch(n){case Vi:case e1:return{byteLength:1,components:1};case Rc:case t1:case Ci:return{byteLength:2,components:1};case B0:case z0:return{byteLength:2,components:4};case Qr:case k0:case Cr:return{byteLength:4,components:1};case n1:case i1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:D0}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=D0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function R1(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function BP(n){const e=new WeakMap;function t(o,l){const u=o.array,c=o.usage,d=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),o.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=n.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,u){const c=l.array,d=l.updateRanges;if(n.bindBuffer(u,o),d.length===0)n.bufferSubData(u,0,c);else{d.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<d.length;h++){const m=d[f],v=d[h];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,d[f]=v)}d.length=f+1;for(let h=0,m=d.length;h<m;h++){const v=d[h];n.bufferSubData(u,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var zP=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,HP=`#ifdef USE_ALPHAHASH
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
#endif`,GP=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VP=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,WP=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XP=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jP=`#ifdef USE_AOMAP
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
#endif`,YP=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$P=`#ifdef USE_BATCHING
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
#endif`,qP=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KP=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZP=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QP=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,JP=`#ifdef USE_IRIDESCENCE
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
#endif`,eD=`#ifdef USE_BUMPMAP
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
#endif`,tD=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rD=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,aD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,oD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uD=`#define PI 3.141592653589793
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
} // validated`,cD=`vec3 transformedNormal = objectNormal;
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
#endif`,fD=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dD=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hD=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pD=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mD="gl_FragColor = linearToOutputTexel( gl_FragColor );",gD=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_D=`#ifdef USE_ENVMAP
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
#endif`,vD=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xD=`#ifdef USE_ENVMAP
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
#endif`,SD=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yD=`#ifdef USE_ENVMAP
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
#endif`,MD=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ED=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,TD=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wD=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,AD=`#ifdef USE_GRADIENTMAP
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
}`,RD=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,CD=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,PD=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,DD=`#ifdef USE_ENVMAP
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
#endif`,LD=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ND=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ID=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,OD=`PhysicalMaterial material;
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
#endif`,FD=`uniform sampler2D dfgLUT;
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
}`,kD=`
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
#endif`,BD=`#if defined( RE_IndirectDiffuse )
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
#endif`,zD=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HD=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,GD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$D=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qD=`#if defined( USE_POINTS_UV )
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
#endif`,KD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,QD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,JD=`#if defined( USE_MORPHCOLORS )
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
#endif`,eL=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tL=`#ifdef USE_MORPHTARGETS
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
#endif`,nL=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iL=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rL=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sL=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aL=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oL=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lL=`#ifdef USE_NORMALMAP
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
#endif`,uL=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cL=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fL=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dL=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hL=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pL=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mL=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gL=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_L=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vL=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xL=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SL=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yL=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ML=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,EL=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,TL=`float getShadowMask() {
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
}`,wL=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,AL=`#ifdef USE_SKINNING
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
#endif`,RL=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,CL=`#ifdef USE_SKINNING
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
#endif`,bL=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,PL=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,DL=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LL=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,NL=`#ifdef USE_TRANSMISSION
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
#endif`,IL=`#ifdef USE_TRANSMISSION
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
#endif`,UL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kL=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const BL=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zL=`uniform sampler2D t2D;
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
}`,HL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GL=`uniform float backgroundBlurriness;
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
}`,VL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WL=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XL=`#include <common>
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
}`,jL=`#if DEPTH_PACKING == 3200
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
}`,YL=`#define DISTANCE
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
}`,$L=`#define DISTANCE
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
}`,qL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KL=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZL=`uniform float scale;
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
}`,QL=`uniform vec3 diffuse;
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
}`,JL=`#include <common>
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
}`,eN=`uniform vec3 diffuse;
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
}`,tN=`#define LAMBERT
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
}`,nN=`#define LAMBERT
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
}`,iN=`#define MATCAP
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
}`,rN=`#define MATCAP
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
}`,sN=`#define NORMAL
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
}`,aN=`#define NORMAL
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
}`,oN=`#define PHONG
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
}`,lN=`#define PHONG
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
}`,uN=`#define STANDARD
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
}`,cN=`#define STANDARD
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
}`,fN=`#define TOON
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
}`,dN=`#define TOON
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
}`,hN=`uniform float size;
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
}`,pN=`uniform vec3 diffuse;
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
}`,mN=`#include <common>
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
}`,gN=`uniform vec3 color;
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
}`,_N=`uniform float rotation;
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
}`,vN=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:zP,alphahash_pars_fragment:HP,alphamap_fragment:GP,alphamap_pars_fragment:VP,alphatest_fragment:WP,alphatest_pars_fragment:XP,aomap_fragment:jP,aomap_pars_fragment:YP,batching_pars_vertex:$P,batching_vertex:qP,begin_vertex:KP,beginnormal_vertex:ZP,bsdfs:QP,iridescence_fragment:JP,bumpmap_pars_fragment:eD,clipping_planes_fragment:tD,clipping_planes_pars_fragment:nD,clipping_planes_pars_vertex:iD,clipping_planes_vertex:rD,color_fragment:sD,color_pars_fragment:aD,color_pars_vertex:oD,color_vertex:lD,common:uD,defaultnormal_vertex:cD,displacementmap_pars_vertex:fD,displacementmap_vertex:dD,emissivemap_fragment:hD,emissivemap_pars_fragment:pD,colorspace_fragment:mD,colorspace_pars_fragment:gD,envmap_fragment:_D,envmap_common_pars_fragment:vD,envmap_pars_fragment:xD,envmap_pars_vertex:SD,envmap_physical_pars_fragment:DD,envmap_vertex:yD,fog_vertex:MD,fog_pars_vertex:ED,fog_fragment:TD,fog_pars_fragment:wD,gradientmap_pars_fragment:AD,lightmap_pars_fragment:RD,lights_lambert_fragment:CD,lights_lambert_pars_fragment:bD,lights_pars_begin:PD,lights_toon_fragment:LD,lights_toon_pars_fragment:ND,lights_phong_fragment:ID,lights_phong_pars_fragment:UD,lights_physical_fragment:OD,lights_physical_pars_fragment:FD,lights_fragment_begin:kD,lights_fragment_maps:BD,lights_fragment_end:zD,lightprobes_pars_fragment:HD,logdepthbuf_fragment:GD,logdepthbuf_pars_fragment:VD,logdepthbuf_pars_vertex:WD,logdepthbuf_vertex:XD,map_fragment:jD,map_pars_fragment:YD,map_particle_fragment:$D,map_particle_pars_fragment:qD,metalnessmap_fragment:KD,metalnessmap_pars_fragment:ZD,morphinstance_vertex:QD,morphcolor_vertex:JD,morphnormal_vertex:eL,morphtarget_pars_vertex:tL,morphtarget_vertex:nL,normal_fragment_begin:iL,normal_fragment_maps:rL,normal_pars_fragment:sL,normal_pars_vertex:aL,normal_vertex:oL,normalmap_pars_fragment:lL,clearcoat_normal_fragment_begin:uL,clearcoat_normal_fragment_maps:cL,clearcoat_pars_fragment:fL,iridescence_pars_fragment:dL,opaque_fragment:hL,packing:pL,premultiplied_alpha_fragment:mL,project_vertex:gL,dithering_fragment:_L,dithering_pars_fragment:vL,roughnessmap_fragment:xL,roughnessmap_pars_fragment:SL,shadowmap_pars_fragment:yL,shadowmap_pars_vertex:ML,shadowmap_vertex:EL,shadowmask_pars_fragment:TL,skinbase_vertex:wL,skinning_pars_vertex:AL,skinning_vertex:RL,skinnormal_vertex:CL,specularmap_fragment:bL,specularmap_pars_fragment:PL,tonemapping_fragment:DL,tonemapping_pars_fragment:LL,transmission_fragment:NL,transmission_pars_fragment:IL,uv_pars_fragment:UL,uv_pars_vertex:OL,uv_vertex:FL,worldpos_vertex:kL,background_vert:BL,background_frag:zL,backgroundCube_vert:HL,backgroundCube_frag:GL,cube_vert:VL,cube_frag:WL,depth_vert:XL,depth_frag:jL,distance_vert:YL,distance_frag:$L,equirect_vert:qL,equirect_frag:KL,linedashed_vert:ZL,linedashed_frag:QL,meshbasic_vert:JL,meshbasic_frag:eN,meshlambert_vert:tN,meshlambert_frag:nN,meshmatcap_vert:iN,meshmatcap_frag:rN,meshnormal_vert:sN,meshnormal_frag:aN,meshphong_vert:oN,meshphong_frag:lN,meshphysical_vert:uN,meshphysical_frag:cN,meshtoon_vert:fN,meshtoon_frag:dN,points_vert:hN,points_frag:pN,shadow_vert:mN,shadow_frag:gN,sprite_vert:_N,sprite_frag:vN},Ae={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Hr={basic:{uniforms:ri([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:ri([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:ri([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:ri([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:ri([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:ri([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:ri([Ae.points,Ae.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:ri([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:ri([Ae.common,Ae.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:ri([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:ri([Ae.sprite,Ae.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:ri([Ae.common,Ae.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:ri([Ae.lights,Ae.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Hr.physical={uniforms:ri([Hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const $f={r:0,b:0,g:0},xN=new Ut,C1=new Je;C1.set(-1,0,0,0,1,0,0,0,1);function SN(n,e,t,i,r,s){const a=new Ze(0);let o=r===!0?0:1,l,u,c=null,d=0,f=null;function h(g){let S=g.isScene===!0?g.background:null;if(S&&S.isTexture){const y=g.backgroundBlurriness>0;S=e.get(S,y)}return S}function m(g){let S=!1;const y=h(g);y===null?_(a,o):y&&y.isColor&&(_(y,1),S=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(g,S){const y=h(S);y&&y.isCubeTexture?(u===void 0&&(u=new hn(new Lr(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Il(Hr.backgroundCube.uniforms),vertexShader:Hr.backgroundCube.vertexShader,fragmentShader:Hr.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xN.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(C1),u.material.toneMapped=gt.getTransfer(y.colorSpace)!==At,(c!==y||d!==y.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,d=y.version,f=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new hn(new lo(2,2),new Yi({name:"BackgroundMaterial",uniforms:Il(Hr.background.uniforms),vertexShader:Hr.background.vertexShader,fragmentShader:Hr.background.fragmentShader,side:so,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=gt.getTransfer(y.colorSpace)!==At,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function _(g,S){g.getRGB($f,M1(n)),t.buffers.color.setClear($f.r,$f.g,$f.b,S,s)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,S=1){a.set(g),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,_(a,o)},render:m,addToRenderList:v,dispose:p}}function yN(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(L,U,X,N,G){let Y=!1;const F=d(L,N,X,U);s!==F&&(s=F,u(s.object)),Y=h(L,N,X,G),Y&&m(L,N,X,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(L,U,X,N),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function u(L){return n.bindVertexArray(L)}function c(L){return n.deleteVertexArray(L)}function d(L,U,X,N){const G=N.wireframe===!0;let Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);const F=L.isInstancedMesh===!0?L.id:0;let z=Y[F];z===void 0&&(z={},Y[F]=z);let k=z[X.id];k===void 0&&(k={},z[X.id]=k);let b=k[G];return b===void 0&&(b=f(l()),k[G]=b),b}function f(L){const U=[],X=[],N=[];for(let G=0;G<t;G++)U[G]=0,X[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:N,object:L,attributes:{},index:null}}function h(L,U,X,N){const G=s.attributes,Y=U.attributes;let F=0;const z=X.getAttributes();for(const k in z)if(z[k].location>=0){const K=G[k];let ce=Y[k];if(ce===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor)),K===void 0||K.attribute!==ce||ce&&K.data!==ce.data)return!0;F++}return s.attributesNum!==F||s.index!==N}function m(L,U,X,N){const G={},Y=U.attributes;let F=0;const z=X.getAttributes();for(const k in z)if(z[k].location>=0){let K=Y[k];K===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));const ce={};ce.attribute=K,K&&K.data&&(ce.data=K.data),G[k]=ce,F++}s.attributes=G,s.attributesNum=F,s.index=N}function v(){const L=s.newAttributes;for(let U=0,X=L.length;U<X;U++)L[U]=0}function _(L){p(L,0)}function p(L,U){const X=s.newAttributes,N=s.enabledAttributes,G=s.attributeDivisors;X[L]=1,N[L]===0&&(n.enableVertexAttribArray(L),N[L]=1),G[L]!==U&&(n.vertexAttribDivisor(L,U),G[L]=U)}function g(){const L=s.newAttributes,U=s.enabledAttributes;for(let X=0,N=U.length;X<N;X++)U[X]!==L[X]&&(n.disableVertexAttribArray(X),U[X]=0)}function S(L,U,X,N,G,Y,F){F===!0?n.vertexAttribIPointer(L,U,X,G,Y):n.vertexAttribPointer(L,U,X,N,G,Y)}function y(L,U,X,N){v();const G=N.attributes,Y=X.getAttributes(),F=U.defaultAttributeValues;for(const z in Y){const k=Y[z];if(k.location>=0){let b=G[z];if(b===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(b=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(b=L.instanceColor)),b!==void 0){const K=b.normalized,ce=b.itemSize,Fe=e.get(b);if(Fe===void 0)continue;const q=Fe.buffer,le=Fe.type,he=Fe.bytesPerElement,Ee=le===n.INT||le===n.UNSIGNED_INT||b.gpuType===k0;if(b.isInterleavedBufferAttribute){const pe=b.data,De=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,vt=b.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let we=0;we<k.locationSize;we++)p(k.location+we,pe.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let we=0;we<k.locationSize;we++)_(k.location+we);n.bindBuffer(n.ARRAY_BUFFER,q);for(let we=0;we<k.locationSize;we++)S(k.location+we,ce/k.locationSize,le,K,De*he,(vt+ce/k.locationSize*we)*he,Ee)}else{if(b.isInstancedBufferAttribute){for(let pe=0;pe<k.locationSize;pe++)p(k.location+pe,b.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let pe=0;pe<k.locationSize;pe++)_(k.location+pe);n.bindBuffer(n.ARRAY_BUFFER,q);for(let pe=0;pe<k.locationSize;pe++)S(k.location+pe,ce/k.locationSize,le,K,ce*he,ce/k.locationSize*pe*he,Ee)}}else if(F!==void 0){const K=F[z];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(k.location,K);break;case 3:n.vertexAttrib3fv(k.location,K);break;case 4:n.vertexAttrib4fv(k.location,K);break;default:n.vertexAttrib1fv(k.location,K)}}}}g()}function E(){D();for(const L in i){const U=i[L];for(const X in U){const N=U[X];for(const G in N){const Y=N[G];for(const F in Y)c(Y[F].object),delete Y[F];delete N[G]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;const U=i[L.id];for(const X in U){const N=U[X];for(const G in N){const Y=N[G];for(const F in Y)c(Y[F].object),delete Y[F];delete N[G]}}delete i[L.id]}function x(L){for(const U in i){const X=i[U];for(const N in X){const G=X[N];if(G[L.id]===void 0)continue;const Y=G[L.id];for(const F in Y)c(Y[F].object),delete Y[F];delete G[L.id]}}}function M(L){for(const U in i){const X=i[U],N=L.isInstancedMesh===!0?L.id:0,G=X[N];if(G!==void 0){for(const Y in G){const F=G[Y];for(const z in F)c(F[z].object),delete F[z];delete G[Y]}delete X[N],Object.keys(X).length===0&&delete i[U]}}}function D(){C(),a=!0,s!==r&&(s=r,u(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:_,disableUnusedAttributes:g}}function MN(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let h=0;h<c;h++)f+=u[h];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function EN(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Yr&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const M=x===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Vi&&x!==Cr&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Ke("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:g,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:T}}function TN(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ks,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=c(d,f,0)},this.setState=function(d,f,h){const m=d.clippingPlanes,v=d.clipIntersection,_=d.clipShadows,p=n.get(d);if(!r||m===null||m.length===0||s&&!_)s?c(null):u();else{const g=s?0:i,S=g*4;let y=p.clippingState||null;l.value=y,y=c(m,f,S,h);for(let E=0;E!==S;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,f,h,m){const v=d!==null?d.length:0;let _=null;if(v!==0){if(_=l.value,m!==!0||_===null){const p=h+v*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(_===null||_.length<p)&&(_=new Float32Array(p));for(let S=0,y=h;S!==v;++S,y+=4)a.copy(d[S]).applyMatrix4(g,o),a.normal.toArray(_,y),_[y+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,_}}class J0 extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new x1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Lr(5,5,5),s=new Yi({name:"CubemapFromEquirect",uniforms:Il(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ri,blending:Ka});s.uniforms.tEquirect.value=t;const a=new hn(r,s),o=t.minFilter;return t.minFilter===qs&&(t.minFilter=xi),new u_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const OS=256,wN=3,AN=20,b1=256,P1=16,RN=3,CN=new W,bN=new Ze;class Lc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new u_(1,10,null),this._boxMesh=new hn(new Lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=CN}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(bN));const _=new u_(i,r,c);return _.position.copy(o),_.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=m,e.background=v,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=BS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(OS,Yb(e))}_fromTexture(e,t){e.mapping===Dl||e.mapping===Ac?this._setSize(e.image.length===0?OS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=FS(e,!1,!1),i=Math.log2(e)-wN;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=FS(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Dl||e.mapping===Ac?(this._cubemapMaterial===null&&(this._cubemapMaterial=BS()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kS()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=PN(),this._integrationMaterial=DN());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/P1);for(let a=0;a<=i;a++){const o=Lc.lodToRoughness(a,i);if(a>i-RN)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(b1*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=LN());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function FS(n,e,t){return new J0(n,{minFilter:qs,generateMipmaps:e,type:Ci,colorSpace:dh,depthBuffer:t})}function zc(n,e,t){return new Yi({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Ri,blending:Ka,depthTest:!1,depthWrite:!1})}function PN(){return zc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b1}u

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
	`)}function DN(){return zc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:P1}},`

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
	`)}function LN(){return zc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${AN}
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
	`)}function kS(){return zc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function BS(){return zc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function NN(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===Rp||h===Cp)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const v=new J0(m.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",u),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,m=h===Rp||h===Cp,v=h===Dl||h===Ac;if(m||v){let _=t.get(f);const p=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Lc(n)),_=m?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{const g=f.image;return m&&g&&g.height>0||v&&g&&l(g)?(i===null&&(i=new Lc(n)),_=m?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",c),_.texture):null}}}return f}function o(f,h){return h===Rp?f.mapping=Dl:h===Cp&&(f.mapping=Ac),f}function l(f){let h=0;const m=6;for(let v=0;v<m;v++)f[v]!==void 0&&h++;return h===m}function u(f){const h=f.target;h.removeEventListener("dispose",u);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function c(f){const h=f.target;h.removeEventListener("dispose",c);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function IN(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&pl("WebGLRenderer: "+i+" extension not supported."),r}}}function UN(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const v=s.get(m);v&&(e.remove(v),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function c(m){const v=m.attributes;for(const _ in v)e.update(v[_],n.ARRAY_BUFFER)}function d(m){const v=m.index,_=m.attributes.position;let p=0;if(_===void 0)return;const g=v!==null?v.array.length:_.array.length/3-1,S=_.count>=65535?m1:p1,y=new S(Math.ceil(g/3)*6,1),E=y.array;if(v!==null){const x=v.array;p=v.version;for(let M=0,D=0;M<g;M+=3){const C=x[M+0],L=x[M+1],U=x[M+2];E[D++]=C,E[D++]=L,E[D++]=L,E[D++]=U,E[D++]=U,E[D++]=C}}else{p=_.version;for(let x=0,M=0;x<g;x+=3){const D=x+0,C=x+1,L=x+2;E[M++]=D,E[M++]=C,E[M++]=C,E[M++]=L,E[M++]=L,E[M++]=D}}y.version=p;const T=s.get(m);T&&e.remove(T),s.set(m,y)}function f(m){const v=s.get(m);if(v){const _=m.index;_!==null&&v.version<_.version&&d(m)}else d(m);return s.get(m)}function h(){for(const m in r){const v=r[m].deref();v!==void 0&&l(v)}}return{get:u,update:c,getWireframeAttribute:f,dispose:h}}function ON(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function u(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,s,d*a,h),t.update(f,i,h))}function c(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,h);let v=0;for(let _=0;_<h;_++)v+=f[_];t.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function FN(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Tt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function kN(n,e,t){const i=new WeakMap,r=new qt;function s(a,o,l){const u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let C=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var h=C;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;m===!0&&(y=1),v===!0&&(y=2),_===!0&&(y=3);let E=o.attributes.position.count*y,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*T*4*d),M=new c1(x,E,T,d);M.type=Cr,M.needsUpdate=!0;const D=y*4;for(let L=0;L<d;L++){const U=p[L],X=g[L],N=S[L],G=E*T*4*L;for(let Y=0;Y<U.count;Y++){const F=Y*D;m===!0&&(r.fromBufferAttribute(U,Y),x[G+F+0]=r.x,x[G+F+1]=r.y,x[G+F+2]=r.z,x[G+F+3]=0),v===!0&&(r.fromBufferAttribute(X,Y),x[G+F+4]=r.x,x[G+F+5]=r.y,x[G+F+6]=r.z,x[G+F+7]=0),_===!0&&(r.fromBufferAttribute(N,Y),x[G+F+8]=r.x,x[G+F+9]=r.y,x[G+F+10]=r.z,x[G+F+11]=N.itemSize===4?r.w:1)}}f={count:d,texture:M,size:new Qe(E,T)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<u.length;_++)m+=u[_];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function BN(n,e,t,i,r){let s=new WeakMap;function a(u){const c=r.render.frame,d=u.geometry,f=e.get(u,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const h=u.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}const zN={[L0]:"LINEAR_TONE_MAPPING",[N0]:"REINHARD_TONE_MAPPING",[I0]:"CINEON_TONE_MAPPING",[kh]:"ACES_FILMIC_TONE_MAPPING",[O0]:"AGX_TONE_MAPPING",[F0]:"NEUTRAL_TONE_MAPPING",[U0]:"CUSTOM_TONE_MAPPING"};function HN(n,e,t,i,r,s){const a=new bi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const c=new Di;c.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Zt([0,2,0,0,2,0],2));const d=new E1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new hn(c,d),h=new A1(-1,1,1,-1,0,1);let m=null,v=null,_=!1,p,g=null,S=[],y=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let x=0;x<S.length;x++){const M=S[x];M.setSize&&M.setSize(E,T)}},this.setEffects=function(E){S=E,y=S.length>0&&S[0].isRenderPass===!0;const T=a.width,x=a.height;S.length>0&&o===null&&(o=new bi(T,x,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new bi(T,x,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&S.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&u===null&&(u=new Nl(T,x),s===!0&&(u.format=Ks,u.type=Ll)),a.dispose(),a.depthTexture=M?u:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<S.length;D++){const C=S[D];C.setSize&&C.setSize(T,x),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(E,T){if(_||E.toneMapping===vs&&S.length===0)return!1;if(g=T,T!==null){const x=T.width,M=T.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return y===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=vs,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=p,_=!0;let x=a,M=o;for(let D=0;D<S.length;D++){const C=S[D];C.enabled!==!1&&(C.render(E,M,x,T),C.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(m!==E.outputColorSpace||v!==E.toneMapping){m=E.outputColorSpace,v=E.toneMapping,d.defines={},gt.getTransfer(m)===At&&(d.defines.SRGB_TRANSFER="");const D=zN[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(g),E.render(f,h),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const D1=new Qn,L1=new Nl(1,1),N1=new S1(1),I1=new c1,U1=new tP,O1=new x1,zS=[],HS=[],GS=new Float32Array(16),VS=new Float32Array(9),WS=new Float32Array(4);function Xl(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=zS[r];if(s===void 0&&(s=new Float32Array(r),zS[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bh(n,e){let t=HS[e];t===void 0&&(t=new Int32Array(e),HS[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function GN(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function VN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function WN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function XN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function jN(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;WS.set(i),n.uniformMatrix2fv(this.addr,!1,WS),En(t,i)}}function YN(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;VS.set(i),n.uniformMatrix3fv(this.addr,!1,VS),En(t,i)}}function $N(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;GS.set(i),n.uniformMatrix4fv(this.addr,!1,GS),En(t,i)}}function qN(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function KN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function ZN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function QN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function JN(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function e2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function t2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function n2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function zh(n){return n.version===0&&(n.compareFunction=l1,n.needsUpdate=!0),n}function i2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=zh(L1):s=D1,t.setTexture2D(e||s,r)}function r2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||U1,r)}function s2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=zh(N1):s=O1,t.setTextureCube(e||s,r)}function a2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||I1,r)}function o2(n){switch(n){case 5126:return GN;case 35664:return VN;case 35665:return WN;case 35666:return XN;case 35674:return jN;case 35675:return YN;case 35676:return $N;case 5124:case 35670:return qN;case 35667:case 35671:return KN;case 35668:case 35672:return ZN;case 35669:case 35673:return QN;case 5125:return JN;case 36294:return e2;case 36295:return t2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return a2}}function l2(n,e){n.uniform1fv(this.addr,e)}function u2(n,e){const t=Xl(e,this.size,2);n.uniform2fv(this.addr,t)}function c2(n,e){const t=Xl(e,this.size,3);n.uniform3fv(this.addr,t)}function f2(n,e){const t=Xl(e,this.size,4);n.uniform4fv(this.addr,t)}function d2(n,e){const t=Xl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function h2(n,e){const t=Xl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function p2(n,e){const t=Xl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function m2(n,e){n.uniform1iv(this.addr,e)}function g2(n,e){n.uniform2iv(this.addr,e)}function _2(n,e){n.uniform3iv(this.addr,e)}function v2(n,e){n.uniform4iv(this.addr,e)}function x2(n,e){n.uniform1uiv(this.addr,e)}function S2(n,e){n.uniform2uiv(this.addr,e)}function y2(n,e){n.uniform3uiv(this.addr,e)}function M2(n,e){n.uniform4uiv(this.addr,e)}function E2(n,e,t){const i=this.cache,r=e.length,s=Bh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=zh(L1):a=D1;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function T2(n,e,t){const i=this.cache,r=e.length,s=Bh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||U1,s[a])}function w2(n,e,t){const i=this.cache,r=e.length,s=Bh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zh(N1):a=O1;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function A2(n,e,t){const i=this.cache,r=e.length,s=Bh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||I1,s[a])}function R2(n){switch(n){case 5126:return l2;case 35664:return u2;case 35665:return c2;case 35666:return f2;case 35674:return d2;case 35675:return h2;case 35676:return p2;case 5124:case 35670:return m2;case 35667:case 35671:return g2;case 35668:case 35672:return _2;case 35669:case 35673:return v2;case 5125:return x2;case 36294:return S2;case 36295:return y2;case 36296:return M2;case 35678:case 36198:case 36298:case 36306:case 35682:return E2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return A2}}class C2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=o2(t.type)}}class b2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R2(t.type)}}class P2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const nm=/(\w+)(\])?(\[|\.)?/g;function XS(n,e){n.seq.push(e),n.map[e.id]=e}function D2(n,e,t){const i=n.name,r=i.length;for(nm.lastIndex=0;;){const s=nm.exec(i),a=nm.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){XS(t,u===void 0?new C2(o,n,e):new b2(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new P2(o),XS(t,d)),t=d}}}class Td{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);D2(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function jS(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const L2=37297;let N2=0;function I2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const YS=new Je;function U2(n){gt._getMatrix(YS,gt.workingColorSpace,n);const e=`mat3( ${YS.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case hh:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $S(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+I2(n.getShaderSource(e),o)}else return s}function O2(n,e){const t=U2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const F2={[L0]:"Linear",[N0]:"Reinhard",[I0]:"Cineon",[kh]:"ACESFilmic",[O0]:"AgX",[F0]:"Neutral",[U0]:"Custom"};function k2(n,e){const t=F2[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qf=new W;function B2(){gt.getLuminanceCoefficients(qf);const n=qf.x.toFixed(4),e=qf.y.toFixed(4),t=qf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wu).join(`
`)}function H2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function wu(n){return n!==""}function qS(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function KS(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const V2=/^[ \t]*#include +<([\w\d./]+)>/gm;function c_(n){return n.replace(V2,W2)}function W2(n,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return c_(t)}const X2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ZS(n){return n.replace(X2,j2)}function j2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function QS(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Y2={[vd]:"SHADOWMAP_TYPE_PCF",[Tu]:"SHADOWMAP_TYPE_VSM"};function $2(n){return Y2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const q2={[Ac]:"ENVMAP_MODE_REFRACTION"};function K2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":q2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Z2={[QT]:"ENVMAP_BLENDING_MULTIPLY",[Pb]:"ENVMAP_BLENDING_MIX",[Db]:"ENVMAP_BLENDING_ADD"};function Q2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Z2[n.combine]||"ENVMAP_BLENDING_NONE"}function J2(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=$2(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=K2(t),d=Q2(t),f=z2(t),h=H2(s),m=r.createProgram();let v,_,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(wu).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(wu).join(`
`),_.length>0&&(_+=`
`)):(v=[QS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wu).join(`
`),_=[QS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?rt.tonemapping_pars_fragment:"",t.toneMapping!==vs?k2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,O2("linearToOutputTexel",t.outputColorSpace),B2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wu).join(`
`)),a=c_(a),a=qS(a,t),a=KS(a,t),o=c_(o),o=qS(o,t),o=KS(o,t),a=ZS(a),o=ZS(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",t.glslVersion===iS?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iS?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const g=p+v+a,S=p+_+o,y=jS(r,r.VERTEX_SHADER,g),E=jS(r,r.FRAGMENT_SHADER,S);r.attachShader(m,y),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(C){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(m)||"",U=r.getShaderInfoLog(y)||"",X=r.getShaderInfoLog(E)||"",N=L.trim(),G=U.trim(),Y=X.trim();let F=!0,z=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,E);else{const k=$S(r,y,"vertex"),b=$S(r,E,"fragment");Tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+k+`
`+b)}else N!==""?Ke("WebGLProgram: Program Info Log:",N):(G===""||Y==="")&&(z=!1);z&&(C.diagnostics={runnable:F,programLog:N,vertexShader:{log:G,prefix:v},fragmentShader:{log:Y,prefix:_}})}r.deleteShader(y),r.deleteShader(E),x=new Td(r,m),M=G2(r,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(m,L2)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}let e3=0;class t3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new n3(e),t.set(e,i)),i}}class n3{constructor(e){this.id=e3++,this.code=e,this.usedTimes=0}}function i3(n){return n===ao||n===ch||n===fh}function r3(n,e,t,i,r,s){const a=new f1,o=new t3,l=new Set,u=[],c=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,D,C,L,U){const X=C.fog,N=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||G,Y),z=f[x.type];let k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));const b=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=b!==void 0?b.length:0;let ce=0;N.morphAttributes.position!==void 0&&(ce=1),N.morphAttributes.normal!==void 0&&(ce=2),N.morphAttributes.color!==void 0&&(ce=3);let Fe,q,le,he;if(z){const ie=Hr[z];Fe=ie.vertexShader,q=ie.fragmentShader}else{Fe=x.vertexShader,q=x.fragmentShader;const ie=o.getVertexShaderStage(x),Re=o.getFragmentShaderStage(x);o.update(x,ie,Re),le=ie.id,he=Re.id}const Ee=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,vt=L.isBatchedMesh===!0,we=!!x.map,$e=!!x.matcap,Ie=!!F,Ge=Ie&&F.isPMREMTexture===!0,ut=!!x.aoMap,ct=!!x.lightMap,Z=!!x.bumpMap&&x.wireframe===!1,He=!!x.normalMap,qe=!!x.displacementMap,Pe=!!x.emissiveMap,We=!!x.metalnessMap,it=!!x.roughnessMap,Mt=x.anisotropy>0,B=x.clearcoat>0,nt=x.diffuseRoughness>0,ft=x.dispersion>0,je=x.retroreflectivity>0,ae=x.iridescence>0,Ye=x.sheen>0,be=x.transmission>0,ze=Mt&&!!x.anisotropyMap,P=B&&!!x.clearcoatMap,w=B&&!!x.clearcoatNormalMap,H=B&&!!x.clearcoatRoughnessMap,oe=nt&&!!x.diffuseRoughnessMap,re=ae&&!!x.iridescenceMap,me=ae&&!!x.iridescenceThicknessMap,Se=Ye&&!!x.sheenColorMap,j=Ye&&!!x.sheenRoughnessMap,te=!!x.specularMap,de=!!x.specularColorMap,I=!!x.specularIntensityMap,ee=be&&!!x.transmissionMap,J=be&&!!x.thicknessMap,_e=!!x.gradientMap,fe=!!x.alphaMap,ve=x.alphaTest>0,ue=!!x.alphaHash,xe=!!x.extensions;let se=vs;x.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(se=n.toneMapping);const ne=Ge?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ye={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:q,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:he,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:vt,batchingColor:vt&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:we,matcap:$e,envMap:Ie,envMapMode:Ie&&F.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?ne.length-1:null,envMapSize:Ge?ne[0].width:null,aoMap:ut,lightMap:ct,bumpMap:Z,normalMap:He,displacementMap:qe,emissiveMap:Pe,normalMapObjectSpace:He&&x.normalMapType===Ib,normalMapTangentSpace:He&&x.normalMapType===a_,packedNormalMap:He&&x.normalMapType===a_&&i3(x.normalMap.format),metalnessMap:We,roughnessMap:it,anisotropy:Mt,anisotropyMap:ze,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:nt,diffuseRoughnessMap:oe,dispersion:ft,retroreflection:je,iridescence:ae,iridescenceMap:re,iridescenceThicknessMap:me,sheen:Ye,sheenColorMap:Se,sheenRoughnessMap:j,specularMap:te,specularColorMap:de,specularIntensityMap:I,transmission:be,transmissionMap:ee,thicknessMap:J,gradientMap:_e,opaque:x.transparent===!1&&x.blending===Yu&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:ve,alphaHash:ue,combine:x.combine,mapUv:we&&h(x.map.channel),aoMapUv:ut&&h(x.aoMap.channel),lightMapUv:ct&&h(x.lightMap.channel),bumpMapUv:Z&&h(x.bumpMap.channel),normalMapUv:He&&h(x.normalMap.channel),displacementMapUv:qe&&h(x.displacementMap.channel),emissiveMapUv:Pe&&h(x.emissiveMap.channel),metalnessMapUv:We&&h(x.metalnessMap.channel),roughnessMapUv:it&&h(x.roughnessMap.channel),anisotropyMapUv:ze&&h(x.anisotropyMap.channel),clearcoatMapUv:P&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&h(x.sheenRoughnessMap.channel),specularMapUv:te&&h(x.specularMap.channel),specularColorMapUv:de&&h(x.specularColorMap.channel),specularIntensityMapUv:I&&h(x.specularIntensityMap.channel),transmissionMapUv:ee&&h(x.transmissionMap.channel),thicknessMapUv:J&&h(x.thicknessMap.channel),alphaMapUv:fe&&h(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(He||Mt),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(we||fe),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&He===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(ie=>ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:we&&x.map.isVideoTexture===!0&&gt.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&gt.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Rr,flipSided:x.side===Ri,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function v(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)M.push(D),M.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(_(M,x),p(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function _(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function g(x){const M=f[x.type];let D;if(M){const C=Hr[M];D=Dc.clone(C.uniforms)}else D=x.uniforms;return D}function S(x,M){let D=c.get(M);return D!==void 0?++D.usedTimes:(D=new J2(n,M,x,r),u.push(D),c.set(M,D)),D}function y(x){if(--x.usedTimes===0){const M=u.indexOf(x);u[M]=u[u.length-1],u.pop(),c.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:g,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:u,dispose:T}}function s3(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function a3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function JS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ey(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,m,v,_,p){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:h,material:m,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:_,group:p},n[e]=g):(g.id=f.id,g.object=f,g.geometry=h,g.material=m,g.materialVariant=a(f),g.groupOrder=v,g.renderOrder=f.renderOrder,g.z=_,g.group=p),e++,g}function l(f,h,m,v,_,p,g){g.reversedDepth===!0&&(_=-_);const S=o(f,h,m,v,_,p);m.transmission>0?i.push(S):m.transparent===!0?r.push(S):t.push(S)}function u(f,h,m,v,_,p){const g=o(f,h,m,v,_,p);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function c(f,h){t.length>1&&t.sort(f||a3),i.length>1&&i.sort(h||JS),r.length>1&&r.sort(h||JS)}function d(){for(let f=e,h=n.length;f<h;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:c}}function o3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new ey,n.set(i,[a])):r>=s.length?(a=new ey,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function l3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ze};break;case"SpotLight":t={position:new W,direction:new W,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function u3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let c3=0;function f3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function d3(n){const e=new l3,t=u3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new W);const r=new W,s=new Ut,a=new Ut;function o(u){let c=0,d=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let h=0,m=0,v=0,_=0,p=0,g=0,S=0,y=0,E=0,T=0,x=0,M=0,D=0,C=0;u.sort(f3);for(let U=0,X=u.length;U<X;U++){const N=u[U],G=N.color,Y=N.intensity,F=N.distance;let z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ao?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=G.r*Y,d+=G.g*Y,f+=G.b*Y;else if(N.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(N.sh.coefficients[k],Y);C++}else if(N.isSunLight){const k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const b=N.shadow,K=t.get(N);K.shadowIntensity=b.intensity,K.shadowBias=b.bias,K.shadowNormalBias=b.normalBias,K.shadowRadius=b.radius,K.shadowMapSize.copy(b.mapSize).multiply(b.getFrameExtents()),i.sunShadow[m]=K,i.sunShadowMap[m]=z;const ce=b.getViewportCount();for(let Fe=0;Fe<ce;Fe++)i.sunShadowMatrix[v+Fe]=b.getMatrix(Fe),i.sunShadowCascade[v+Fe]=b._cascadeData[Fe];v+=ce,m++}i.sun[h]=k,h++}else if(N.isDirectionalLight){const k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const b=N.shadow,K=t.get(N);K.shadowIntensity=b.intensity,K.shadowBias=b.bias,K.shadowNormalBias=b.normalBias,K.shadowRadius=b.radius,K.shadowMapSize=b.mapSize,i.directionalShadow[_]=K,i.directionalShadowMap[_]=z,i.directionalShadowMatrix[_]=N.shadow.matrix,E++}i.directional[_]=k,_++}else if(N.isSpotLight){const k=e.get(N);k.position.setFromMatrixPosition(N.matrixWorld),k.color.copy(G).multiplyScalar(Y),k.distance=F,k.coneCos=Math.cos(N.angle),k.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),k.decay=N.decay,i.spot[g]=k;const b=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,b.updateMatrices(N),N.castShadow&&D++),i.spotLightMatrix[g]=b.matrix,N.castShadow){const K=t.get(N);K.shadowIntensity=b.intensity,K.shadowBias=b.bias,K.shadowNormalBias=b.normalBias,K.shadowRadius=b.radius,K.shadowMapSize=b.mapSize,i.spotShadow[g]=K,i.spotShadowMap[g]=z,x++}g++}else if(N.isRectAreaLight){const k=e.get(N);k.color.copy(G).multiplyScalar(Y),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),i.rectArea[S]=k,S++}else if(N.isPointLight){const k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),k.distance=N.distance,k.decay=N.decay,N.castShadow){const b=N.shadow,K=t.get(N);K.shadowIntensity=b.intensity,K.shadowBias=b.bias,K.shadowNormalBias=b.normalBias,K.shadowRadius=b.radius,K.shadowMapSize=b.mapSize,K.shadowCameraNear=b.camera.near,K.shadowCameraFar=b.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=N.shadow.matrix,T++}i.point[p]=k,p++}else if(N.isHemisphereLight){const k=e.get(N);k.skyColor.copy(N.color).multiplyScalar(Y),k.groundColor.copy(N.groundColor).multiplyScalar(Y),i.hemi[y]=k,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=f;const L=i.hash;(L.sunLength!==h||L.directionalLength!==_||L.pointLength!==p||L.spotLength!==g||L.rectAreaLength!==S||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==x||L.numSpotMaps!==M||L.numLightProbes!==C)&&(i.sun.length=h,i.directional.length=_,i.spot.length=g,i.rectArea.length=S,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,L.sunLength=h,L.directionalLength=_,L.pointLength=p,L.spotLength=g,L.rectAreaLength=S,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=x,L.numSpotMaps=M,L.numLightProbes=C,i.version=c3++)}function l(u,c){let d=0,f=0,h=0,m=0,v=0,_=0;const p=c.matrixWorldInverse;for(let g=0,S=u.length;g<S;g++){const y=u[g];if(y.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),d++}else if(y.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(y.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const E=i.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),s.copy(y.matrixWorld),s.premultiply(p),a.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const E=i.point[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:i}}function ty(n){const e=new d3(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function h3(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new ty(n),e.set(r,[o])):s>=a.length?(o=new ty(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const p3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m3=`uniform sampler2D shadow_pass;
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
}`,g3=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],_3=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ny=new Ut,du=new W,im=new W;function v3(n,e,t){let i=new Pc;const r=new Qe,s=new Qe,a=new qt,o=new wP,l=new AP,u={},c=t.maxTextureSize,d={[so]:Ri,[Ri]:so,[Rr]:Rr},f=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:p3,fragmentShader:m3}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const m=new Di;m.setAttribute("position",new ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new hn(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vd;let p=this.type;this.render=function(T,x,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===fb&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vd);const D=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ka),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const X=p!==this.type;X&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(G=>G.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,G=T.length;N<G;N++){const Y=T[N],F=Y.shadow;if(F===void 0){Ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const z=F.getFrameExtents();r.multiply(z),s.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/z.x),r.x=s.x*z.x,F.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/z.y),r.y=s.y*z.y,F.mapSize.y=s.y));const k=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||X===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Tu){if(Y.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new bi(r.x,r.y,{format:ao,type:Ci,minFilter:xi,magFilter:xi,generateMipmaps:!1}),F.map.texture.name=Y.name+".shadowMap",F.map.depthTexture=new Nl(r.x,r.y,Cr),F.map.depthTexture.name=Y.name+".shadowMapDepth",F.map.depthTexture.format=_a,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=In,F.map.depthTexture.magFilter=In}else Y.isPointLight?(F.map=new J0(r.x),F.map.depthTexture=new S1(r.x,Qr)):(F.map=new bi(r.x,r.y),F.map.depthTexture=new Nl(r.x,r.y,Qr)),F.map.depthTexture.name=Y.name+".shadowMap",F.map.depthTexture.format=_a,this.type===vd?(F.map.depthTexture.compareFunction=k?o1:a1,F.map.depthTexture.minFilter=xi,F.map.depthTexture.magFilter=xi):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=In,F.map.depthTexture.magFilter=In);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);const b=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();Y.isPointLight!==!0&&F.updateMatrices(Y,M);const K=F.camera.layers.mask&4294967294?F.camera.layers:M.layers;for(let ce=0;ce<b;ce++){const Fe=F.getCamera(ce);if(Y.isPointLight){const q=F.camera,le=F.matrix,he=Y.distance||q.far;he!==q.far&&(q.far=he,q.updateProjectionMatrix()),du.setFromMatrixPosition(Y.matrixWorld),q.position.copy(du),im.copy(q.position),im.add(g3[ce]),q.up.copy(_3[ce]),q.lookAt(im),q.updateMatrixWorld(),le.makeTranslation(-du.x,-du.y,-du.z),ny.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ny,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(F.map),n.clear());const q=F.getViewport(ce);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),U.viewport(a)}i=F.getFrustum(ce),y(x,M,Fe,Y,K,this.type)}F.isPointLightShadow!==!0&&this.type===Tu&&g(F,M),F.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(D,C,L)};function g(T,x){const M=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new bi(r.x,r.y,{format:ao,type:Ci}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,v,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,M,h,v,null)}function S(T,x,M,D){let C=null;const L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)C=L;else if(C=M.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=C.uuid,X=x.uuid;let N=u[U];N===void 0&&(N={},u[U]=N);let G=N[X];G===void 0&&(G=C.clone(),N[X]=G,x.addEventListener("dispose",E)),C=G}if(C.visible=x.visible,C.wireframe=x.wireframe,D===Tu?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const U=n.properties.get(C);U.light=M}return C}function y(T,x,M,D,C,L){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Tu)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const N=e.update(T),G=T.material;if(Array.isArray(G)){const Y=N.groups;for(let F=0,z=Y.length;F<z;F++){const k=Y[F],b=G[k.materialIndex];if(b&&b.visible){const K=S(T,b,D,L);T.onBeforeShadow(n,T,x,M,N,K,k),n.renderBufferDirect(M,null,N,K,T,k),T.onAfterShadow(n,T,x,M,N,K,k)}}}else if(G.visible){const Y=S(T,G,D,L);T.onBeforeShadow(n,T,x,M,N,Y,null),n.renderBufferDirect(M,null,N,Y,T,null),T.onAfterShadow(n,T,x,M,N,Y,null)}}const X=T.children;for(let N=0,G=X.length;N<G;N++)y(X[N],x,M,D,C,L)}function E(T){T.target.removeEventListener("dispose",E);for(const M in u){const D=u[M],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function x3(n,e){function t(){let I=!1;const ee=new qt;let J=null;const _e=new qt(0,0,0,0);return{setMask:function(fe){J!==fe&&!I&&(n.colorMask(fe,fe,fe,fe),J=fe)},setLocked:function(fe){I=fe},setClear:function(fe,ve,ue,xe,se){se===!0&&(fe*=xe,ve*=xe,ue*=xe),ee.set(fe,ve,ue,xe),_e.equals(ee)===!1&&(n.clearColor(fe,ve,ue,xe),_e.copy(ee))},reset:function(){I=!1,J=null,_e.set(-1,0,0,0)}}}function i(){let I=!1,ee=!1,J=null,_e=null,fe=null;return{setReversed:function(ve){if(ee!==ve){const ue=e.get("EXT_clip_control");ve?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),ee=ve;const xe=fe;fe=null,this.setClear(xe)}},getReversed:function(){return ee},setTest:function(ve){ve?pe(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(ve){J!==ve&&!I&&(n.depthMask(ve),J=ve)},setFunc:function(ve){if(ee&&(ve=Xb[ve]),_e!==ve){switch(ve){case yg:n.depthFunc(n.NEVER);break;case Mg:n.depthFunc(n.ALWAYS);break;case Eg:n.depthFunc(n.LESS);break;case wc:n.depthFunc(n.LEQUAL);break;case Tg:n.depthFunc(n.EQUAL);break;case wg:n.depthFunc(n.GEQUAL);break;case Ag:n.depthFunc(n.GREATER);break;case Rg:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=ve}},setLocked:function(ve){I=ve},setClear:function(ve){fe!==ve&&(fe=ve,ee&&(ve=1-ve),n.clearDepth(ve))},reset:function(){I=!1,J=null,_e=null,fe=null,ee=!1}}}function r(){let I=!1,ee=null,J=null,_e=null,fe=null,ve=null,ue=null,xe=null,se=null;return{setTest:function(ne){I||(ne?pe(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(ne){ee!==ne&&!I&&(n.stencilMask(ne),ee=ne)},setFunc:function(ne,ye,ie){(J!==ne||_e!==ye||fe!==ie)&&(n.stencilFunc(ne,ye,ie),J=ne,_e=ye,fe=ie)},setOp:function(ne,ye,ie){(ve!==ne||ue!==ye||xe!==ie)&&(n.stencilOp(ne,ye,ie),ve=ne,ue=ye,xe=ie)},setLocked:function(ne){I=ne},setClear:function(ne){se!==ne&&(n.clearStencil(ne),se=ne)},reset:function(){I=!1,ee=null,J=null,_e=null,fe=null,ve=null,ue=null,xe=null,se=null}}}const s=new t,a=new i,o=new r;let l={};const u=new WeakMap;let c={},d={},f={},h=new WeakMap,m=[],v=null,_=!1,p=null,g=null,S=null,y=null,E=null,T=null,x=null,M=new Ze(0,0,0),D=0,C=!1,L=null,U=null,X=null,N=null,G=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,z=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=z>=2);let b=null,K={};const ce=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),q=new qt().fromArray(ce),le=new qt().fromArray(Fe);function he(I,ee,J,_e){const fe=new Uint8Array(4),ve=n.createTexture();n.bindTexture(I,ve),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<J;ue++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(ee+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ve}const Ee={};Ee[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(n.DEPTH_TEST),a.setFunc(wc),Z(!1),He(eS),pe(n.CULL_FACE),ut(Ka);function pe(I){c[I]!==!0&&(n.enable(I),c[I]=!0)}function De(I){c[I]!==!1&&(n.disable(I),c[I]=!1)}function vt(I,ee){return f[I]!==ee?(n.bindFramebuffer(I,ee),f[I]=ee,I===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ee),I===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function we(I,ee){let J=m,_e=!1;if(I){J=h.get(ee),J===void 0&&(J=[],h.set(ee,J));const fe=I.textures;if(J.length!==fe.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,ue=fe.length;ve<ue;ve++)J[ve]=n.COLOR_ATTACHMENT0+ve;J.length=fe.length,_e=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,_e=!0);_e&&n.drawBuffers(J)}function $e(I){return v!==I?(n.useProgram(I),v=I,!0):!1}const Ie={[Fo]:n.FUNC_ADD,[hb]:n.FUNC_SUBTRACT,[pb]:n.FUNC_REVERSE_SUBTRACT};Ie[mb]=n.MIN,Ie[gb]=n.MAX;const Ge={[_b]:n.ZERO,[vb]:n.ONE,[xb]:n.SRC_COLOR,[KT]:n.SRC_ALPHA,[wb]:n.SRC_ALPHA_SATURATE,[Eb]:n.DST_COLOR,[yb]:n.DST_ALPHA,[Sb]:n.ONE_MINUS_SRC_COLOR,[ZT]:n.ONE_MINUS_SRC_ALPHA,[Tb]:n.ONE_MINUS_DST_COLOR,[Mb]:n.ONE_MINUS_DST_ALPHA,[Ab]:n.CONSTANT_COLOR,[Rb]:n.ONE_MINUS_CONSTANT_COLOR,[Cb]:n.CONSTANT_ALPHA,[bb]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(I,ee,J,_e,fe,ve,ue,xe,se,ne){if(I===Ka){_===!0&&(De(n.BLEND),_=!1);return}if(_===!1&&(pe(n.BLEND),_=!0),I!==db){if(I!==p||ne!==C){if((g!==Fo||E!==Fo)&&(n.blendEquation(n.FUNC_ADD),g=Fo,E=Fo),ne)switch(I){case Yu:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sg:n.blendFunc(n.ONE,n.ONE);break;case tS:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nS:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Tt("WebGLState: Invalid blending: ",I);break}else switch(I){case Yu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sg:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tS:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nS:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",I);break}S=null,y=null,T=null,x=null,M.set(0,0,0),D=0,p=I,C=ne}return}fe=fe||ee,ve=ve||J,ue=ue||_e,(ee!==g||fe!==E)&&(n.blendEquationSeparate(Ie[ee],Ie[fe]),g=ee,E=fe),(J!==S||_e!==y||ve!==T||ue!==x)&&(n.blendFuncSeparate(Ge[J],Ge[_e],Ge[ve],Ge[ue]),S=J,y=_e,T=ve,x=ue),(xe.equals(M)===!1||se!==D)&&(n.blendColor(xe.r,xe.g,xe.b,se),M.copy(xe),D=se),p=I,C=!1}function ct(I,ee){I.side===Rr?De(n.CULL_FACE):pe(n.CULL_FACE);let J=I.side===Ri;ee&&(J=!J),Z(J),I.blending===Yu&&I.transparent===!1?ut(Ka):ut(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const _e=I.stencilWrite;o.setTest(_e),_e&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Pe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function He(I){I!==ub?(pe(n.CULL_FACE),I!==U&&(I===eS?n.cullFace(n.BACK):I===cb?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),U=I}function qe(I){I!==X&&(F&&n.lineWidth(I),X=I)}function Pe(I,ee,J){I?(pe(n.POLYGON_OFFSET_FILL),(N!==ee||G!==J)&&(N=ee,G=J,a.getReversed()&&(ee=-ee,J=-J),n.polygonOffset(ee,J))):De(n.POLYGON_OFFSET_FILL)}function We(I){I?pe(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function it(I){I===void 0&&(I=n.TEXTURE0+Y-1),b!==I&&(n.activeTexture(I),b=I)}function Mt(I,ee,J){J===void 0&&(b===null?J=n.TEXTURE0+Y-1:J=b);let _e=K[J];_e===void 0&&(_e={type:void 0,texture:void 0},K[J]=_e),(_e.type!==I||_e.texture!==ee)&&(b!==J&&(n.activeTexture(J),b=J),n.bindTexture(I,ee||Ee[I]),_e.type=I,_e.texture=ee)}function B(){const I=K[b];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function nt(){try{n.compressedTexImage2D(...arguments)}catch(I){Tt("WebGLState:",I)}}function ft(){try{n.compressedTexImage3D(...arguments)}catch(I){Tt("WebGLState:",I)}}function je(){try{n.texSubImage2D(...arguments)}catch(I){Tt("WebGLState:",I)}}function ae(){try{n.texSubImage3D(...arguments)}catch(I){Tt("WebGLState:",I)}}function Ye(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Tt("WebGLState:",I)}}function be(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Tt("WebGLState:",I)}}function ze(){try{n.texStorage2D(...arguments)}catch(I){Tt("WebGLState:",I)}}function P(){try{n.texStorage3D(...arguments)}catch(I){Tt("WebGLState:",I)}}function w(){try{n.texImage2D(...arguments)}catch(I){Tt("WebGLState:",I)}}function H(){try{n.texImage3D(...arguments)}catch(I){Tt("WebGLState:",I)}}function oe(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function re(I,ee){d[I]!==ee&&(n.pixelStorei(I,ee),d[I]=ee)}function me(I){q.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function Se(I){le.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),le.copy(I))}function j(I,ee){let J=u.get(ee);J===void 0&&(J=new WeakMap,u.set(ee,J));let _e=J.get(I);_e===void 0&&(_e=n.getUniformBlockIndex(ee,I.name),n.uniformBlockBinding(ee,_e,_e),J.set(I,_e))}function te(I,ee,J){const fe=u.get(ee).get(I);l[fe]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,J),l[fe]=J)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},b=null,K={},f={},l={},h=new WeakMap,m=[],v=null,_=!1,p=null,g=null,S=null,y=null,E=null,T=null,x=null,M=new Ze(0,0,0),D=0,C=!1,L=null,U=null,X=null,N=null,G=null,q.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pe,disable:De,bindFramebuffer:vt,drawBuffers:we,useProgram:$e,setBlending:ut,setMaterial:ct,setFlipSided:Z,setCullFace:He,setLineWidth:qe,setPolygonOffset:Pe,setScissorTest:We,activeTexture:it,bindTexture:Mt,unbindTexture:B,compressedTexImage2D:nt,compressedTexImage3D:ft,texImage2D:w,texImage3D:H,pixelStorei:re,getParameter:oe,updateUBOMapping:j,uniformBlockBinding:te,texStorage2D:ze,texStorage3D:P,texSubImage2D:je,texSubImage3D:ae,compressedTexSubImage2D:Ye,compressedTexSubImage3D:be,scissor:me,viewport:Se,reset:de}}function S3(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Qe,c=new WeakMap,d=new Set;let f;const h=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return _?new OffscreenCanvas(P,w):bc("canvas")}function g(P,w,H){let oe=1;const re=ze(P);if((re.width>H||re.height>H)&&(oe=H/Math.max(re.width,re.height)),oe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const me=Math.floor(oe*re.width),Se=Math.floor(oe*re.height);f===void 0&&(f=p(me,Se));const j=w?p(me,Se):f;return j.width=me,j.height=Se,j.getContext("2d").drawImage(P,0,0,me,Se),Ke("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+me+"x"+Se+")."),j}else return"data"in P&&Ke("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function S(P){return P.generateMipmaps}function y(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(P,w,H,oe,re,me=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Se;oe&&(Se=e.get("EXT_texture_norm16"),Se||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8),H===n.UNSIGNED_SHORT&&Se&&(j=Se.R16_EXT),H===n.SHORT&&Se&&(j=Se.R16_SNORM_EXT)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),w===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8),H===n.UNSIGNED_SHORT&&Se&&(j=Se.RG16_EXT),H===n.SHORT&&Se&&(j=Se.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),w===n.RGB&&(H===n.UNSIGNED_SHORT&&Se&&(j=Se.RGB16_EXT),H===n.SHORT&&Se&&(j=Se.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),w===n.RGBA){const te=me?hh:gt.getTransfer(re);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=te===At?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&Se&&(j=Se.RGBA16_EXT),H===n.SHORT&&Se&&(j=Se.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(P,w){let H;return P?w===null||w===Qr||w===Ll?H=n.DEPTH24_STENCIL8:w===Cr?H=n.DEPTH32F_STENCIL8:w===Rc&&(H=n.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qr||w===Ll?H=n.DEPTH_COMPONENT24:w===Cr?H=n.DEPTH_COMPONENT32F:w===Rc&&(H=n.DEPTH_COMPONENT16),H}function M(P,w){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==In&&P.minFilter!==xi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function D(P){const w=new WeakRef(P);i.get(P).__ref=w,m.add(w),v.register(P,w,w)}function C(P){const w=i.get(P).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function L(P){X(P.target)}function U(P){N(P.target)}function X(P){P.removeEventListener("dispose",L),C(P),Y(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&d.delete(P)}function N(P){P.removeEventListener("dispose",U),C(P),z(P)}function G(){for(const P of m){const w=P.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):X(w))}m.clear(),d.clear()}function Y(P){const w=i.get(P);if(w.__webglInit===void 0)return;const H=P.source,oe=h.get(H);if(oe){const re=oe[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&F(P),Object.keys(oe).length===0&&h.delete(H)}i.remove(P)}function F(P){const w=i.get(P);n.deleteTexture(w.__webglTexture);const H=P.source,oe=h.get(H);delete oe[w.__cacheKey],a.memory.textures--}function z(P){const w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();const H=P.depthTexture;if(H&&H.renderTarget===P&&X(H),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let me=0;me<w.__webglFramebuffer[re].length;me++)n.deleteFramebuffer(w.__webglFramebuffer[re][me]);else n.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)n.deleteFramebuffer(w.__webglFramebuffer[re]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const oe=P.textures;for(let re=0,me=oe.length;re<me;re++){const Se=i.get(oe[re]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(oe[re])}i.remove(P)}let k=0;function b(){k=0}function K(){return k}function ce(P){k=P}function Fe(){const P=k;return P>=r.maxTextures&&Ke("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,P}function q(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function le(P,w){const H=i.get(P);if(P.isVideoTexture&&Ye(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){const oe=P.image;if(oe===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(H,P,w);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function he(P,w){const H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ct(H,P,w);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function Ee(P,w){const H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ct(H,P,w);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function pe(P,w){const H=i.get(P);if(P.version>0&&H.__version!==P.version){Z(H,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}const De={[Cg]:n.REPEAT,[ps]:n.CLAMP_TO_EDGE,[bg]:n.MIRRORED_REPEAT},vt={[In]:n.NEAREST,[Lb]:n.NEAREST_MIPMAP_NEAREST,[Mf]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[bp]:n.LINEAR_MIPMAP_NEAREST,[qs]:n.LINEAR_MIPMAP_LINEAR},we={[Ob]:n.NEVER,[l1]:n.ALWAYS,[Fb]:n.LESS,[a1]:n.LEQUAL,[kb]:n.EQUAL,[o1]:n.GEQUAL,[Bb]:n.GREATER,[zb]:n.NOTEQUAL};function $e(P,w){if(w.type===Cr&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===xi||w.magFilter===bp||w.magFilter===Mf||w.magFilter===qs||w.minFilter===xi||w.minFilter===bp||w.minFilter===Mf||w.minFilter===qs)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,De[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,De[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,De[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,vt[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,vt[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,we[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===In||w.minFilter!==Mf&&w.minFilter!==qs||w.type===Cr&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ie(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L),D(w));const oe=w.source;let re=h.get(oe);re===void 0&&(re={},h.set(oe,re));const me=q(w);if(me!==P.__cacheKey){re[me]===void 0&&(re[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),re[me].usedTimes++;const Se=re[P.__cacheKey];Se!==void 0&&(re[P.__cacheKey].usedTimes--,Se.usedTimes===0&&F(w)),P.__cacheKey=me,P.__webglTexture=re[me].texture}return H}function Ge(P,w,H){return Math.floor(Math.floor(P/H)/w)}function ut(P,w,H,oe){const me=P.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,H,oe,w.data);else{me.sort((I,ee)=>I.start-ee.start);let Se=0;for(let I=1;I<me.length;I++){const ee=me[Se],J=me[I],_e=ee.start+ee.count,fe=Ge(J.start,w.width,4),ve=Ge(ee.start,w.width,4);J.start<=_e+1&&fe===ve&&Ge(J.start+J.count-1,w.width,4)===fe?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++Se,me[Se]=J)}me.length=Se+1;const j=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let I=0,ee=me.length;I<ee;I++){const J=me[I],_e=Math.floor(J.start/4),fe=Math.ceil(J.count/4),ve=_e%w.width,ue=Math.floor(_e/w.width),xe=fe,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(n.TEXTURE_2D,0,ve,ue,xe,se,H,oe,w.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function ct(P,w,H){let oe=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=n.TEXTURE_3D);const re=Ie(P,w),me=w.source;t.bindTexture(oe,P.__webglTexture,n.TEXTURE0+H);const Se=i.get(me);if(me.version!==Se.__version||re===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const se=gt.getPrimaries(gt.workingColorSpace),ne=w.colorSpace===Hs?null:gt.getPrimaries(w.colorSpace),ye=w.colorSpace===Hs||se===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let te=g(w.image,!1,r.maxTextureSize);te=be(w,te);const de=s.convert(w.format,w.colorSpace),I=s.convert(w.type);let ee=T(w.internalFormat,de,I,w.normalized,w.colorSpace,w.isVideoTexture);$e(oe,w);let J;const _e=w.mipmaps,fe=w.isVideoTexture!==!0,ve=Se.__version===void 0||re===!0,ue=me.dataReady,xe=M(w,te);if(w.isDepthTexture)ee=x(w.format===Ks,w.type),ve&&(fe?t.texStorage2D(n.TEXTURE_2D,1,ee,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ee,te.width,te.height,0,de,I,null));else if(w.isDataTexture)if(_e.length>0){fe&&ve&&t.texStorage2D(n.TEXTURE_2D,xe,ee,_e[0].width,_e[0].height);for(let se=0,ne=_e.length;se<ne;se++)J=_e[se],fe?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,de,I,J.data):t.texImage2D(n.TEXTURE_2D,se,ee,J.width,J.height,0,de,I,J.data);w.generateMipmaps=!1}else fe?(ve&&t.texStorage2D(n.TEXTURE_2D,xe,ee,te.width,te.height),ue&&ut(w,te,de,I)):t.texImage2D(n.TEXTURE_2D,0,ee,te.width,te.height,0,de,I,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){fe&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,ee,_e[0].width,_e[0].height,te.depth);for(let se=0,ne=_e.length;se<ne;se++)if(J=_e[se],w.format!==Yr)if(de!==null)if(fe){if(ue)if(w.layerUpdates.size>0){const ye=US(J.width,J.height,w.format,w.type);for(const ie of w.layerUpdates){const Re=J.data.subarray(ie*ye/J.data.BYTES_PER_ELEMENT,(ie+1)*ye/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ie,J.width,J.height,1,de,Re)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,te.depth,de,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,ee,J.width,J.height,te.depth,0,J.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,te.depth,de,I,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,ee,J.width,J.height,te.depth,0,de,I,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{fe&&ve&&t.texStorage2D(n.TEXTURE_2D,xe,ee,_e[0].width,_e[0].height);for(let se=0,ne=_e.length;se<ne;se++)J=_e[se],w.format!==Yr?de!==null?fe?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,de,J.data):t.compressedTexImage2D(n.TEXTURE_2D,se,ee,J.width,J.height,0,J.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,de,I,J.data):t.texImage2D(n.TEXTURE_2D,se,ee,J.width,J.height,0,de,I,J.data)}else if(w.isDataArrayTexture)if(fe){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,ee,te.width,te.height,te.depth),ue)if(w.layerUpdates.size>0){const se=US(te.width,te.height,w.format,w.type);for(const ne of w.layerUpdates){const ye=te.data.subarray(ne*se/te.data.BYTES_PER_ELEMENT,(ne+1)*se/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,te.width,te.height,1,de,I,ye)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,I,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,te.width,te.height,te.depth,0,de,I,te.data);else if(w.isData3DTexture)fe?(ve&&t.texStorage3D(n.TEXTURE_3D,xe,ee,te.width,te.height,te.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,I,te.data)):t.texImage3D(n.TEXTURE_3D,0,ee,te.width,te.height,te.depth,0,de,I,te.data);else if(w.isFramebufferTexture){if(ve)if(fe)t.texStorage2D(n.TEXTURE_2D,xe,ee,te.width,te.height);else{let se=te.width,ne=te.height;for(let ye=0;ye<xe;ye++)t.texImage2D(n.TEXTURE_2D,ye,ee,se,ne,0,de,I,null),se>>=1,ne>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),te.parentNode!==se){se.appendChild(te),d.add(w),se.onpaint=ne=>{const ye=ne.changedElements;for(const ie of d)ye.includes(ie.image)&&(ie.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{const ye=n.RGBA,ie=n.RGBA,Re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ye,ie,Re,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(fe&&ve){const se=ze(_e[0]);t.texStorage2D(n.TEXTURE_2D,xe,ee,se.width,se.height)}for(let se=0,ne=_e.length;se<ne;se++)J=_e[se],fe?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,de,I,J):t.texImage2D(n.TEXTURE_2D,se,ee,de,I,J);w.generateMipmaps=!1}else if(fe){if(ve){const se=ze(te);t.texStorage2D(n.TEXTURE_2D,xe,ee,se.width,se.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,I,te)}else t.texImage2D(n.TEXTURE_2D,0,ee,de,I,te);S(w)&&w.mipmapsAutoUpdate===!0&&y(oe),Se.__version=me.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Z(P,w,H){if(w.image.length!==6)return;const oe=Ie(P,w),re=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);const me=i.get(re);if(re.version!==me.__version||oe===!0){t.activeTexture(n.TEXTURE0+H);const Se=gt.getPrimaries(gt.workingColorSpace),j=w.colorSpace===Hs?null:gt.getPrimaries(w.colorSpace),te=w.colorSpace===Hs||Se===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const de=w.isCompressedTexture||w.image[0].isCompressedTexture,I=w.image[0]&&w.image[0].isDataTexture,ee=[];for(let ie=0;ie<6;ie++)!de&&!I?ee[ie]=g(w.image[ie],!0,r.maxCubemapSize):ee[ie]=I?w.image[ie].image:w.image[ie],ee[ie]=be(w,ee[ie]);const J=ee[0],_e=s.convert(w.format,w.colorSpace),fe=s.convert(w.type);let ve=T(w.internalFormat,_e,fe,w.normalized,w.colorSpace);const ue=w.isVideoTexture!==!0,xe=me.__version===void 0||oe===!0,se=re.dataReady;let ne=M(w,J);$e(n.TEXTURE_CUBE_MAP,w);let ye;if(w.isDepthTexture){if(ve=x(w.format===Ks,w.type),xe)if(ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let ie=0;ie<6;ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,J.width,J.height,0,_e,fe,null)}else if(de){ue&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ne,ve,J.width,J.height);for(let ie=0;ie<6;ie++){ye=ee[ie].mipmaps;for(let Re=0;Re<ye.length;Re++){const dt=ye[Re];w.format!==Yr?_e!==null?ue?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,dt.width,dt.height,_e,dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,ve,dt.width,dt.height,0,dt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,dt.width,dt.height,_e,fe,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,ve,dt.width,dt.height,0,_e,fe,dt.data)}}}else{if(ye=w.mipmaps,ue&&xe){ye.length>0&&ne++;const ie=ze(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ne,ve,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(I){ue?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ee[ie].width,ee[ie].height,_e,fe,ee[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,ee[ie].width,ee[ie].height,0,_e,fe,ee[ie].data);for(let Re=0;Re<ye.length;Re++){const et=ye[Re].image[ie].image;ue?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,et.width,et.height,_e,fe,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,ve,et.width,et.height,0,_e,fe,et.data)}}else{ue?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,_e,fe,ee[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,_e,fe,ee[ie]);for(let Re=0;Re<ye.length;Re++){const dt=ye[Re];ue?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,_e,fe,dt.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,ve,_e,fe,dt.image[ie])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),me.__version=re.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function He(P,w,H,oe,re,me){const Se=s.convert(H.format,H.colorSpace),j=s.convert(H.type),te=T(H.internalFormat,Se,j,H.normalized,H.colorSpace),de=i.get(w),I=i.get(H);if(I.__renderTarget=w,!de.__hasExternalTextures){const ee=Math.max(1,w.width>>me),J=Math.max(1,w.height>>me);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,me,te,ee,J,w.depth,0,Se,j,null):t.texImage2D(re,me,te,ee,J,0,Se,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,re,I.__webglTexture,0,je(w)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,re,I.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(P,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){const oe=w.depthTexture,re=oe&&oe.isDepthTexture?oe.type:null,me=x(w.stencilBuffer,re),Se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ae(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(w),me,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(w),me,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,me,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,P)}else{const oe=w.textures;for(let re=0;re<oe.length;re++){const me=oe[re],Se=s.convert(me.format,me.colorSpace),j=s.convert(me.type),te=T(me.internalFormat,Se,j,me.normalized,me.colorSpace);ae(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(w),te,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(w),te,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,te,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(P,w,H){const oe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=i.get(w.depthTexture);re.__renderTarget=w;const me=oe?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||me.width!==w.width||me.height!==w.height)&&(me.width=w.width,me.height=w.height,w.depthTexture.needsUpdate=!0),oe?pe(w.depthTexture,0):le(w.depthTexture,0);const Se=re.__webglTexture,j=je(w),te=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,de=w.depthTexture.format===Ks?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===_a)ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,te,Se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,de,te,Se,0);else if(w.depthTexture.format===Ks)ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,te,Se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,de,te,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(P){const w=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const oe=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",re)};oe.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=oe}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)Pe(w.__webglFramebuffer[oe],P,oe);else P.texture.mipmaps.length>0?Pe(w.__webglFramebuffer[0],P,0):Pe(w.__webglFramebuffer,P,0);else if(H){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=n.createRenderbuffer(),qe(w.__webglDepthbuffer[oe],P,!1);else{const re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),qe(w.__webglDepthbuffer,P,!1);else{const re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(P,w,H){const oe=i.get(P);w!==void 0&&He(oe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&We(P)}function Mt(P){const w=P.texture,H=i.get(P),oe=i.get(w);P.addEventListener("dispose",U),D(P);const re=P.textures,me=P.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=w.version,a.memory.textures++),me){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let te=0;te<w.mipmaps.length;te++)H.__webglFramebuffer[j][te]=n.createFramebuffer()}else H.__webglFramebuffer[j]=n.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)H.__webglFramebuffer[j]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Se)for(let j=0,te=re.length;j<te;j++){const de=i.get(re[j]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&ae(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<re.length;j++){const te=re[j];H.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[j]);const de=s.convert(te.format,te.colorSpace),I=s.convert(te.type),ee=T(te.internalFormat,de,I,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),J=je(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,ee,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,H.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),$e(n.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)He(H.__webglFramebuffer[j][te],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,te);else He(H.__webglFramebuffer[j],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(w)?y(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let j=0,te=re.length;j<te;j++){const de=re[j],I=i.get(de);let ee=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,I.__webglTexture),$e(ee,de),He(H.__webglFramebuffer,P,de,n.COLOR_ATTACHMENT0+j,ee,0),S(de)&&y(ee)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,oe.__webglTexture),$e(j,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)He(H.__webglFramebuffer[te],P,w,n.COLOR_ATTACHMENT0,j,te);else He(H.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,j,0);S(w)?y(j):w.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&We(P)}function B(P){const w=P.textures;for(let H=0,oe=w.length;H<oe;H++){const re=w[H];if(S(re)&&re.mipmapsAutoUpdate===!0){const me=E(P),Se=i.get(re).__webglTexture;t.bindTexture(me,Se),y(me),t.unbindTexture()}}}const nt=[];function ft(P){if(P.samples>0){if(ae(P)===!1){const w=P.textures,H=P.width,oe=P.height;let re=n.COLOR_BUFFER_BIT;const me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(P),j=w.length>1;if(j)for(let de=0;de<w.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let de=0;de<w.length;de++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[de]);const I=i.get(w[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,H,oe,0,0,H,oe,re,n.NEAREST),l===!0&&(nt.length=0,nt.push(n.COLOR_ATTACHMENT0+de),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&nt.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let de=0;de<w.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,Se.__webglColorRenderbuffer[de]);const I=i.get(w[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function je(P){return Math.min(r.maxSamples,P.samples)}function ae(P){const w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ye(P){const w=a.render.frame;c.get(P)!==w&&(c.set(P,w),P.update())}function be(P,w){const H=P.colorSpace,oe=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==dh&&H!==Hs&&(gt.getTransfer(H)===At?(oe!==Yr||re!==Vi)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",H)),w}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=Fe,this.resetTextureUnits=b,this.getTextureUnits=K,this.setTextureUnits=ce,this.setTexture2D=le,this.setTexture2DArray=he,this.setTexture3D=Ee,this.setTextureCube=pe,this.rebindTextures=it,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=He,this.useMultisampledRTT=ae,this.dispose=G}function y3(n,e){function t(i,r=Hs){let s;const a=gt.getTransfer(r);if(i===Vi)return n.UNSIGNED_BYTE;if(i===B0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===z0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===n1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===i1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===e1)return n.BYTE;if(i===t1)return n.SHORT;if(i===Rc)return n.UNSIGNED_SHORT;if(i===k0)return n.INT;if(i===Qr)return n.UNSIGNED_INT;if(i===Cr)return n.FLOAT;if(i===Ci)return n.HALF_FLOAT;if(i===r1)return n.ALPHA;if(i===s1)return n.RGB;if(i===Yr)return n.RGBA;if(i===_a)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===H0)return n.RED;if(i===G0)return n.RED_INTEGER;if(i===ao)return n.RG;if(i===V0)return n.RG_INTEGER;if(i===W0)return n.RGBA_INTEGER;if(i===xd||i===Sd||i===yd||i===Md)if(a===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xd)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Md)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xd)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sd)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yd)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Md)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pg||i===Dg||i===Lg||i===Ng)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Pg)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dg)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lg)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ng)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ig||i===Ug||i===Og||i===Fg||i===kg||i===ch||i===Bg)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ig||i===Ug)return a===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Og)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fg)return s.COMPRESSED_R11_EAC;if(i===kg)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ch)return s.COMPRESSED_RG11_EAC;if(i===Bg)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zg||i===Hg||i===Gg||i===Vg||i===Wg||i===Xg||i===jg||i===Yg||i===$g||i===qg||i===Kg||i===Zg||i===Qg||i===Jg)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$g)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===e_||i===t_||i===n_)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===e_)return a===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===t_)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===n_)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===i_||i===r_||i===fh||i===s_)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===i_)return s.COMPRESSED_RED_RGTC1_EXT;if(i===r_)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===s_)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ll?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const M3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E3=`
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

}`;class T3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new y1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yi({vertexShader:M3,fragmentShader:E3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hn(new lo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w3 extends ho{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,c=null,d=null,f=null,h=null,m=null;const v=typeof XRWebGLBinding<"u",_=new T3,p={},g=t.getContextAttributes();let S=null,y=null;const E=[],T=[],x=new Qe;let M=null,D=null;const C=new ur;C.viewport=new qt;const L=new ur;L.viewport=new qt;const U=[C,L],X=new IP;let N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=E[q];return le===void 0&&(le=new Fp,E[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=E[q];return le===void 0&&(le=new Fp,E[q]=le),le.getGripSpace()},this.getHand=function(q){let le=E[q];return le===void 0&&(le=new Fp,E[q]=le),le.getHandSpace()};function Y(q){const le=T.indexOf(q.inputSource);if(le===-1)return;const he=E[le];he!==void 0&&(he.update(q.inputSource,q.frame,u||a),he.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",z);for(let q=0;q<E.length;q++){const le=T[q];le!==null&&(T[q]=null,E[q].disconnect(le))}N=null,G=null,_.reset();for(const q in p)delete p[q];if(e.setRenderTarget(S),h=null,f=null,d=null,r=null,y=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),D!==null){const q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",F),r.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ee=null,pe=null;g.depth&&(pe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=g.stencil?Ks:_a,Ee=g.stencil?Ll:Qr);const De={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(De),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new bi(f.textureWidth,f.textureHeight,{format:Yr,type:Vi,depthTexture:new Nl(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const he={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new bi(h.framebufferWidth,h.framebufferHeight,{format:Yr,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),Fe.setContext(r),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(q){for(let le=0;le<q.removed.length;le++){const he=q.removed[le],Ee=T.indexOf(he);Ee>=0&&(T[Ee]=null,E[Ee].disconnect(he))}for(let le=0;le<q.added.length;le++){const he=q.added[le];let Ee=T.indexOf(he);if(Ee===-1){for(let De=0;De<E.length;De++)if(De>=T.length){T.push(he),Ee=De;break}else if(T[De]===null){T[De]=he,Ee=De;break}if(Ee===-1)break}const pe=E[Ee];pe&&pe.connect(he)}}function k(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let le=q.near,he=q.far;_.texture!==null&&(_.depthNear>0&&(le=_.depthNear),_.depthFar>0&&(he=_.depthFar)),X.near=L.near=C.near=le,X.far=L.far=C.far=he,(N!==X.near||G!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,G=X.far),X.layers.mask=q.layers.mask|6,C.layers.mask=X.layers.mask&-5,L.layers.mask=X.layers.mask&-3;const Ee=q.parent,pe=X.cameras;k(X,Ee);for(let De=0;De<pe.length;De++)k(pe[De],Ee);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),b(q,X,Ee)};function b(q,le,he){he===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(he.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=o_*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(X)},this.getCameraTexture=function(q){return p[q]};let K=null;function ce(q,le){if(c=le.getViewerPose(u||a),m=le,c!==null){const he=c.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Ee=!1;he.length!==X.cameras.length&&(X.cameras.length=0,Ee=!0);for(let we=0;we<he.length;we++){const $e=he[we];let Ie=null;if(h!==null)Ie=h.getViewport($e);else{const ut=d.getViewSubImage(f,$e);Ie=ut.viewport,we===0&&(e.setRenderTargetTextures(y,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(y))}let Ge=U[we];Ge===void 0&&(Ge=new ur,Ge.layers.enable(we),Ge.viewport=new qt,U[we]=Ge),Ge.matrix.fromArray($e.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray($e.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),we===0&&(X.matrix.copy(Ge.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ee===!0&&X.cameras.push(Ge)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const we=d.getDepthInformation(he[0]);we&&we.isValid&&we.texture&&_.init(we,r.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let we=0;we<he.length;we++){const $e=he[we].camera;if($e){let Ie=p[$e];Ie||(Ie=new y1,p[$e]=Ie);const Ge=d.getCameraImage($e);Ie.sourceTexture=Ge}}}}for(let he=0;he<E.length;he++){const Ee=T[he],pe=E[he];Ee!==null&&pe!==void 0&&pe.update(Ee,le,u||a)}K&&K(q,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),m=null}const Fe=new R1;Fe.setAnimationLoop(ce),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}}const A3=new Ut,F1=new Je;F1.set(-1,0,0,0,1,0,0,0,1);function R3(n,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,M1(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function r(_,p,g,S,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(_,p):p.isMeshLambertMaterial?(s(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(_,p),d(_,p)):p.isMeshPhongMaterial?(s(_,p),c(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(_,p),f(_,p),p.isMeshPhysicalMaterial&&h(_,p,y)):p.isMeshMatcapMaterial?(s(_,p),m(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),v(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,g,S):p.isSpriteMaterial?u(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Ri&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Ri&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const g=e.get(p),S=g.envMap,y=g.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(A3.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(F1),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,g,S){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*g,_.scale.value=S*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function d(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function h(_,p,g){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ri&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=g.texture,_.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,p){p.matcap&&(_.matcap.value=p.matcap)}function v(_,p){const g=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(g.matrixWorld),_.nearDistance.value=g.shadow.camera.near,_.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function C3(n,e,t,i){let r={},s={};function a(g,S){const y=S.program;i.uniformBlockBinding(g,y,r[g.id])}function o(g,S){let y=r[g.id];y===void 0&&(m(g),y=l(g),r[g.id]=y,g.addEventListener("dispose",_));const E=S.program;i.updateUBOMapping(g,E);const T=e.render.frame;s[g.id]!==T&&(u(g),s[g.id]=T)}function l(g){const S=n.createBuffer(),y=g.__size,E=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function u(g){const S=r[g.id],y=g.uniforms,E=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,x=y.length;T<x;T++){const M=y[T];if(Array.isArray(M))for(let D=0,C=M.length;D<C;D++)c(M[D],T,D,E);else c(M,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(g,S,y,E){if(f(g,S,y,E)===!0){const T=g.__offset,x=g.value;if(Array.isArray(x)){let M=0;for(let D=0;D<x.length;D++){const C=x[D],L=v(C,!0);d(C,g.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,g.__data)}}function d(g,S,y){typeof g=="number"||typeof g=="boolean"?S[y]=g:g.isMatrix3?(S[y]=g.elements[0],S[y+1]=g.elements[1],S[y+2]=g.elements[2],S[y+3]=0,S[y+4]=g.elements[3],S[y+5]=g.elements[4],S[y+6]=g.elements[5],S[y+7]=0,S[y+8]=g.elements[6],S[y+9]=g.elements[7],S[y+10]=g.elements[8],S[y+11]=0):ArrayBuffer.isView(g)?S.set(g.subarray(0,S.length-y),y):g.toArray(S,y)}function f(g,S,y,E){const T=g.value,x=S+"_"+y;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);const M=E[x];let D=!1;for(let C=0;C<T.length;C++)h(T[C],M,C)===!0&&(D=!0);return D}return h(T,E,x)}function h(g,S,y){if(S[y]===void 0)return typeof g=="number"||typeof g=="boolean"?S[y]=g:ArrayBuffer.isView(g)?S[y]=g.slice():S[y]=g.clone(),!0;{const E=S[y];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return S[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function m(g){const S=g.uniforms;let y=0;const E=16;for(let x=0,M=S.length;x<M;x++){const D=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,L=D.length;C<L;C++){const U=D[C],X=Array.isArray(U.value)?U.value:[U.value],N=Array.isArray(S[x])||Array.isArray(U.value);let G=y;for(let F=0,z=X.length;F<z;F++){const k=X[F],b=v(k,N),K=y%E,ce=K%b.boundary,Fe=K+ce;y+=ce,Fe!==0&&E-Fe<b.storage&&(y+=E-Fe),F===0&&(G=y),y+=b.storage}const Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((y-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}const T=y%E;return T>0&&(y+=E-T),g.__size=y,g.__cache={},this}function v(g,S){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",g),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(g){const S=g.target;S.removeEventListener("dispose",_),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:a,update:o,dispose:p}}const b3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Or=null;function P3(){return Or===null&&(Or=new _1(b3,16,16,ao,Ci),Or.name="DFG_LUT",Or.minFilter=xi,Or.magFilter=xi,Or.wrapS=ps,Or.wrapT=ps,Or.generateMipmaps=!1,Or.needsUpdate=!0),Or}class D3{constructor(e={}){const{canvas:t=Vb(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Vi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const v=h,_=new Set([W0,V0,G0]),p=new Set([Vi,Qr,Rc,Ll,B0,z0]),g=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const x=[],M=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let L=!1,U=null,X=null,N=null,G=null;this._outputColorSpace=zi;let Y=0,F=0,z=null,k=-1,b=null;const K=new qt,ce=new qt;let Fe=null;const q=new Ze(0);let le=0,he=t.width,Ee=t.height,pe=1,De=null,vt=null;const we=new qt(0,0,he,Ee),$e=new qt(0,0,he,Ee);let Ie=!1;const Ge=new Pc,ut=new $0;let ct=!1,Z=!1;const He=new Ut,qe=new W,Pe=new qt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function Mt(){return z===null?pe:1}let B=i;function nt(A,O){return t.getContext(A,O)}let ft,je,ae,Ye,be,ze,P,w,H,oe,re,me,Se,j,te,de,I,ee,J,_e,fe,ve,ue;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${D0}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ie,!1),B===null){const O="webgl2";if(B=nt(O,A),B===null)throw nt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(A){throw t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Tt("WebGLRenderer: "+A.message),A}function xe(){ft=new IN(B),ft.init(),fe=new y3(B,ft),je=new EN(B,ft,e,fe),ae=new x3(B,ft),je.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),X=B.createFramebuffer(),N=B.createFramebuffer(),G=B.createFramebuffer(),Ye=new FN(B),be=new s3,ze=new S3(B,ft,ae,be,je,fe,Ye),P=new NN(C),w=new BP(B),ve=new yN(B,w),H=new UN(B,w,Ye,ve),oe=new BN(B,H,w,ve,Ye),ee=new kN(B,je,ze),te=new TN(be),re=new r3(C,P,ft,je,ve,te),me=new R3(C,be),Se=new o3,j=new h3(ft),I=new SN(C,P,ae,oe,m,l),de=new v3(C,oe,je),ue=new C3(B,Ye,je,ae),J=new MN(B,ft,Ye),_e=new ON(B,ft,Ye),Ye.programs=re.programs,C.capabilities=je,C.extensions=ft,C.properties=be,C.renderLists=Se,C.shadowMap=de,C.state=ae,C.info=Ye}v!==Vi&&(D=new HN(v,t.width,t.height,o,r,s));const se=new w3(C,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A!==void 0&&(pe=A,this.setSize(he,Ee,!1))},this.getSize=function(A){return A.set(he,Ee)},this.setSize=function(A,O,Q=!0){if(se.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}he=A,Ee=O,t.width=Math.floor(A*pe),t.height=Math.floor(O*pe),Q===!0&&(t.style.width=A+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(he*pe,Ee*pe).floor()},this.setDrawingBufferSize=function(A,O,Q){he=A,Ee=O,pe=Q,t.width=Math.floor(A*Q),t.height=Math.floor(O*Q),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(v===Vi){Tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(we)},this.setViewport=function(A,O,Q,V){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,O,Q,V),ae.viewport(K.copy(we).multiplyScalar(Mt()).round())},this.getScissor=function(A){return A.copy($e)},this.setScissor=function(A,O,Q,V){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,O,Q,V),ae.scissor(ce.copy($e).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(A){ae.setScissorTest(Ie=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){vt=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,Q=!0){let V=0;if(A){let $=!1;if(z!==null){const Te=z.texture.format;$=_.has(Te)}if($){const Te=z.texture.type,Ue=p.has(Te),Me=I.getClearColor(),Ce=I.getClearAlpha(),Ve=Me.r,tt=Me.g,pt=Me.b;Ue?(g[0]=Ve,g[1]=tt,g[2]=pt,g[3]=Ce,B.clearBufferuiv(B.COLOR,0,g)):(S[0]=Ve,S[1]=tt,S[2]=pt,S[3]=Ce,B.clearBufferiv(B.COLOR,0,S))}else V|=B.COLOR_BUFFER_BIT}O&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),I.dispose(),Se.dispose(),j.dispose(),ze.dispose(),be.dispose(),P.dispose(),oe.dispose(),H.dispose(),ve.dispose(),ue.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",Dt),se.removeEventListener("sessionend",wt),mn.stop()};function ne(A){A.preventDefault(),sS("WebGLRenderer: Context Lost."),L=!0}function ye(){sS("WebGLRenderer: Context Restored."),L=!1;const A=Ye.autoReset,O=de.enabled,Q=de.autoUpdate,V=de.needsUpdate,$=de.type;xe(),Ye.autoReset=A,de.enabled=O,de.autoUpdate=Q,de.needsUpdate=V,de.type=$}function ie(A){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Re(A){const O=A.target;O.removeEventListener("dispose",Re),dt(O)}function dt(A){et(A),be.remove(A)}function et(A){const O=be.get(A).programs;O!==void 0&&(O.forEach(function(Q){re.releaseProgram(Q)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Q,V,$,Te){O===null&&(O=We);const Ue=$.isMesh&&$.matrixWorld.determinantAffine()<0,Me=nr(A,O,Q,V,$);ae.setMaterial(V,Ue);let Ce=Q.index,Ve=1;if(V.wireframe===!0){if(Ce=H.getWireframeAttribute(Q),Ce===void 0)return;Ve=2}const tt=Q.drawRange,pt=Q.attributes.position;let ke=tt.start*Ve,mt=(tt.start+tt.count)*Ve;Te!==null&&(ke=Math.max(ke,Te.start*Ve),mt=Math.min(mt,(Te.start+Te.count)*Ve)),Ce!==null?(ke=Math.max(ke,0),mt=Math.min(mt,Ce.count)):pt!=null&&(ke=Math.max(ke,0),mt=Math.min(mt,pt.count));const un=mt-ke;if(un<0||un===1/0)return;ve.setup($,V,Me,Q,Ce);let Ot,Nt=J;if(Ce!==null&&(Ot=w.get(Ce),Nt=_e,Nt.setIndex(Ot)),$.isMesh)V.wireframe===!0?(ae.setLineWidth(V.wireframeLinewidth*Mt()),Nt.setMode(B.LINES)):Nt.setMode(B.TRIANGLES);else if($.isLine){let Bn=V.linewidth;Bn===void 0&&(Bn=1),ae.setLineWidth(Bn*Mt()),$.isLineSegments?Nt.setMode(B.LINES):$.isLineLoop?Nt.setMode(B.LINE_LOOP):Nt.setMode(B.LINE_STRIP)}else $.isPoints?Nt.setMode(B.POINTS):$.isSprite&&Nt.setMode(B.TRIANGLES);if($.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Nt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Bn=$._multiDrawStarts,Be=$._multiDrawCounts,ti=$._multiDrawCount,Et=Ce?w.get(Ce).bytesPerElement:1,Ea=be.get(V).currentProgram.getUniforms();for(let zn=0;zn<ti;zn++)Ea.setValue(B,"_gl_DrawID",zn),Nt.render(Bn[zn]/Et,Be[zn])}else if($.isInstancedMesh)Nt.renderInstances(ke,un,$.count);else if(Q.isInstancedBufferGeometry){const Bn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Be=Math.min(Q.instanceCount,Bn);Nt.renderInstances(ke,un,Be)}else Nt.render(ke,un)};function zt(A,O,Q,V){U!==null&&A.isNodeMaterial&&U.setObject(V,A),ct===!0&&te.setState(A,Q,!1),A.transparent===!0&&A.side===Rr&&A.forceSinglePass===!1?(A.side=Ri,A.needsUpdate=!0,Ni(A,O,V),A.side=so,A.needsUpdate=!0,Ni(A,O,V),A.side=Rr):Ni(A,O,V)}this.compile=function(A,O,Q=null){Q===null&&(Q=A),U!==null&&U.renderStart(A,O,Q),T=j.get(Q),T.init(O),M.push(T),Q.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),A!==Q&&A.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Z=this.localClippingEnabled,ct=te.init(this.clippingPlanes,Z),ct===!0&&te.setGlobalState(this.clippingPlanes,O),U!==null&&de.render(T.state.shadowsArray,Q,O);const V=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Te=$.material;if(Te)if(Array.isArray(Te))for(let Ue=0;Ue<Te.length;Ue++){const Me=Te[Ue];zt(Me,Q,O,$),V.add(Me)}else zt(Te,Q,O,$),V.add(Te)}),T=M.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(A,O,Q=null){const V=this.compile(A,O,Q);return new Promise($=>{function Te(){if(V.forEach(function(Ue){const Ce=be.get(Ue).currentProgram;(Ce===void 0||Ce.isReady())&&V.delete(Ue)}),V.size===0){$(A);return}setTimeout(Te,10)}ft.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let on=null;function Ht(A){on&&on(A)}function Dt(){mn.stop()}function wt(){mn.start()}const mn=new R1;mn.setAnimationLoop(Ht),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(A){on=A,se.setAnimationLoop(A),A===null?mn.stop():mn.start()},se.addEventListener("sessionstart",Dt),se.addEventListener("sessionend",wt),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(A,O);const Q=se.enabled===!0&&se.isPresenting===!0,V=D!==null&&(z===null||Q)&&D.begin(C,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,O,z),T=j.get(A,M.length),T.init(O),T.state.textureUnits=ze.getTextureUnits(),M.push(T),He.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ut.setFromArrayCamera(O):Ge.setFromProjectionMatrix(He,br,O.reversedDepth),Z=this.localClippingEnabled,ct=te.init(this.clippingPlanes,Z),E=Se.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ue=C.xr.getDepthSensingMesh();Ue!==null&&Lt(Ue,O,-1/0,C.sortObjects)}Lt(A,O,0,C.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(De,vt),it=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,it&&I.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&te.beginShadows();const $=T.state.shadowsArray;if(de.render($,A,O),ct===!0&&te.endShadows(),(V&&D.hasRenderPass())===!1){const Ue=E.opaque,Me=E.transmissive;if(T.setupLights(),O.isArrayCamera){const Ce=O.cameras;if(Me.length>0)for(let Ve=0,tt=Ce.length;Ve<tt;Ve++){const pt=Ce[Ve];Li(Ue,Me,A,pt)}it&&I.render(A);for(let Ve=0,tt=Ce.length;Ve<tt;Ve++){const pt=Ce[Ve];kn(E,A,pt,pt.viewport)}}else Me.length>0&&Li(Ue,Me,A,O),it&&I.render(A),kn(E,A,O)}z!==null&&F===0&&(ze.updateMultisampleRenderTarget(z),ze.updateRenderTargetMipmap(z)),V&&D.end(C),A.isScene===!0&&A.onAfterRender(C,A,O),ve.resetDefaultState(),k=-1,b=null,M.pop(),M.length>0?(T=M[M.length-1],ze.setTextureUnits(T.state.textureUnits),ct===!0&&te.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function Lt(A,O,Q,V){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const Ue=O.isArrayCamera?ut:Ge;if(!A.frustumCulled||A.intersectsFrustum(Ue)){V&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(He);const Me=oe.update(A),Ce=A.material;Ce.visible&&E.push(A,Me,Ce,Q,Pe.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){const Ue=O.isArrayCamera?ut:Ge;if(!A.frustumCulled||A.intersectsFrustum(Ue)){const Me=oe.update(A),Ce=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Pe.copy(Me.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(He)),Array.isArray(Ce)){const Ve=Me.groups;for(let tt=0,pt=Ve.length;tt<pt;tt++){const ke=Ve[tt],mt=Ce[ke.materialIndex];mt&&mt.visible&&E.push(A,Me,mt,Q,Pe.z,ke,O)}}else Ce.visible&&E.push(A,Me,Ce,Q,Pe.z,null,O)}}}const Te=A.children;for(let Ue=0,Me=Te.length;Ue<Me;Ue++)Lt(Te[Ue],O,Q,V)}function kn(A,O,Q,V){const{opaque:$,transmissive:Te,transparent:Ue}=A;T.setupLightsView(Q),ct===!0&&te.setGlobalState(C.clippingPlanes,Q),V&&ae.viewport(K.copy(V)),$.length>0&&Jt($,O,Q),Te.length>0&&Jt(Te,O,Q),Ue.length>0&&Jt(Ue,O,Q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Li(A,O,Q,V){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){const ke=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new bi(1,1,{generateMipmaps:!0,type:ke?Ci:Vi,minFilter:qs,samples:Math.max(4,je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const Te=T.state.transmissionRenderTarget[V.id],Ue=V.viewport||K;Te.setSize(Ue.z*C.transmissionResolutionScale,Ue.w*C.transmissionResolutionScale);const Me=C.getRenderTarget(),Ce=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(Te),C.getClearColor(q),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),it&&I.render(Q);const tt=C.toneMapping;C.toneMapping=vs;const pt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),ct===!0&&te.setGlobalState(C.clippingPlanes,V),Jt(A,Q,V),ze.updateMultisampleRenderTarget(Te),ze.updateRenderTargetMipmap(Te),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let mt=0,un=O.length;mt<un;mt++){const Ot=O[mt],{object:Nt,geometry:Bn,material:Be,group:ti}=Ot;if(Be.side===Rr&&Nt.layers.test(V.layers)){const Et=Be.side;Be.side=Ri,Be.needsUpdate=!0,ln(Nt,Q,V,Bn,Be,ti),Be.side=Et,Be.needsUpdate=!0,ke=!0}}ke===!0&&(ze.updateMultisampleRenderTarget(Te),ze.updateRenderTargetMipmap(Te))}C.setRenderTarget(Me,Ce,Ve),C.setClearColor(q,le),pt!==void 0&&(V.viewport=pt),C.toneMapping=tt}function Jt(A,O,Q){const V=O.isScene===!0?O.overrideMaterial:null;for(let $=0,Te=A.length;$<Te;$++){const Ue=A[$],{object:Me,geometry:Ce,group:Ve}=Ue;let tt=Ue.material;tt.allowOverride===!0&&V!==null&&(tt=V),Me.layers.test(Q.layers)&&ln(Me,O,Q,Ce,tt,Ve)}}function ln(A,O,Q,V,$,Te){U!==null&&$.isNodeMaterial&&U.setObject(A,$),A.onBeforeRender(C,O,Q,V,$,Te),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(C,O,Q,V,A,Te),$.transparent===!0&&$.side===Rr&&$.forceSinglePass===!1?($.side=Ri,$.needsUpdate=!0,C.renderBufferDirect(Q,O,V,$,A,Te),$.side=so,$.needsUpdate=!0,C.renderBufferDirect(Q,O,V,$,A,Te),$.side=Rr):C.renderBufferDirect(Q,O,V,$,A,Te),A.onAfterRender(C,O,Q,V,$,Te)}function gn(A){let O=0;for(const Q of A)Q.texture!==null&&O++;return O}function Ni(A,O,Q){O.isScene!==!0&&(O=We);const V=be.get(A),$=T.state.lights,Te=T.state.shadowsArray,Ue=$.state.version,Me=re.getParameters(A,$.state,Te,O,Q,T.state.lightProbeGridArray),Ce=re.getProgramCacheKey(Me);let Ve=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=P.get(A.envMap||V.environment,tt),V.envMapRotation=V.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",Re),Ve=new Map,V.programs=Ve,V.programVariants=new Map);let pt=Ve.get(Ce);if(pt!==void 0){if(V.currentProgram===pt&&V.lightsStateVersion===Ue)return en(A,Me),pt}else Me.uniforms=re.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,Q,Me),A.onBeforeCompile(Me,C),pt=re.acquireProgram(Me,Ce),Ve.set(Ce,pt),V.uniforms=Me.uniforms;const ke=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=te.uniform),en(A,Me),V.needsLights=Hc(A),V.lightsStateVersion=Ue,V.needsLights&&(ke.ambientLightColor.value=$.state.ambient,ke.lightProbe.value=$.state.probe,ke.sunLights.value=$.state.sun,ke.sunLightShadows.value=$.state.sunShadow,ke.directionalLights.value=$.state.directional,ke.directionalLightShadows.value=$.state.directionalShadow,ke.spotLights.value=$.state.spot,ke.spotLightShadows.value=$.state.spotShadow,ke.rectAreaLights.value=$.state.rectArea,ke.ltc_1.value=$.state.rectAreaLTC1,ke.ltc_2.value=$.state.rectAreaLTC2,ke.pointLights.value=$.state.point,ke.pointLightShadows.value=$.state.pointShadow,ke.hemisphereLights.value=$.state.hemi,ke.sunShadowMatrix.value=$.state.sunShadowMatrix,ke.sunShadowCascade.value=$.state.sunShadowCascade,ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ke.spotLightMatrix.value=$.state.spotLightMatrix,ke.spotLightMap.value=$.state.spotLightMap,ke.pointShadowMatrix.value=$.state.pointShadowMatrix),V.numLightProbeGrids=gn(T.state.lightProbeGridArray),V.currentProgram=pt,V.uniformsList=null,pt}function mo(A,O,Q,V,$){const Te=be.get(A),Ue=Te.currentProgram.id+","+V+","+$;let Me=Te.programVariants.get(Ue);return Me===void 0?(Me=Ni(A,O,Q),Te.programVariants.set(Ue,Me)):(Te.currentProgram=Me,Te.uniformsList=null,Te.outputColorSpace=V,Te.toneMapping=$),Me}function _n(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Td.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function en(A,O){const Q=be.get(A);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function nr(A,O,Q,V,$){O.isScene!==!0&&(O=We),ze.resetTextureUnits();const Te=O.fog,Ue=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,Me=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:gt.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ve=P.get(V.envMap||Ue,Ce),tt=V.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pt=!!Q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ke=!!Q.morphAttributes.position,mt=!!Q.morphAttributes.normal,un=!!Q.morphAttributes.color;let Ot=vs;V.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ot=C.toneMapping);const Nt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Bn=Nt!==void 0?Nt.length:0,Be=be.get(V),ti=T.state.lights;if(ct===!0&&(Z===!0||A!==b)){const Wt=A===b&&V.id===k;te.setState(V,A,Wt)}let Et=!1,Ea=!1;V.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==ti.state.version||$.isBatchedMesh&&Be.batching===!1||!$.isBatchedMesh&&Be.batching===!0||$.isBatchedMesh&&Be.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Be.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Be.instancing===!1||!$.isInstancedMesh&&Be.instancing===!0||$.isSkinnedMesh&&Be.skinning===!1||!$.isSkinnedMesh&&Be.skinning===!0||$.isInstancedMesh&&Be.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Be.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Be.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Be.instancingMorph===!1&&$.morphTexture!==null||Be.envMap!==Ve||V.fog===!0&&Be.fog!==Te||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==te.numPlanes||Be.numIntersection!==te.numIntersection)||Be.vertexAlphas!==tt||Be.vertexTangents!==pt||Be.morphTargets!==ke||Be.morphNormals!==mt||Be.morphColors!==un||Be.morphTargetsCount!==Bn||Be.numLightProbeGrids!==gn(T.state.lightProbeGridArray)?Et=!0:(Be.outputColorSpace!==Me||Be.toneMapping!==Ot)&&(Ea=!0):(Et=!0,Be.__version=V.version);let zn=Be.currentProgram;(Et===!0||Ea===!0)&&(zn=Ea===!0?mo(V,O,$,Me,Ot):Ni(V,O,$),U&&V.isNodeMaterial&&U.onUpdateProgram(V,zn,Be));let Gc=!1,Cs=!1,Ta=!1;const St=zn.getUniforms(),Dn=Be.uniforms;if(ae.useProgram(zn.program)&&(Gc=!0,Cs=!0,Ta=!0),V.id!==k&&(k=V.id,Cs=!0),Gc||b!==A){ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(B,"projectionMatrix",A.projectionMatrix),St.setValue(B,"viewMatrix",A.matrixWorldInverse);const Tn=St.map.cameraPosition;Tn!==void 0&&Tn.setValue(B,qe.setFromMatrixPosition(A.matrixWorld)),je.logarithmicDepthBuffer&&St.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Cs=!0,Ta=!0)}if(Be.needsLights&&(ti.state.sunShadowMap.length>0&&St.setValue(B,"sunShadowMap",ti.state.sunShadowMap,ze),ti.state.directionalShadowMap.length>0&&St.setValue(B,"directionalShadowMap",ti.state.directionalShadowMap,ze),ti.state.spotShadowMap.length>0&&St.setValue(B,"spotShadowMap",ti.state.spotShadowMap,ze),ti.state.pointShadowMap.length>0&&St.setValue(B,"pointShadowMap",ti.state.pointShadowMap,ze)),$.isSkinnedMesh){St.setOptional(B,$,"bindMatrix"),St.setOptional(B,$,"bindMatrixInverse");const Wt=$.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),St.setValue(B,"boneTexture",Wt.boneTexture,ze))}$.isBatchedMesh&&(St.setOptional(B,$,"batchingTexture"),St.setValue(B,"batchingTexture",$._matricesTexture,ze),St.setOptional(B,$,"batchingIdTexture"),St.setValue(B,"batchingIdTexture",$._indirectTexture,ze),St.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&St.setValue(B,"batchingColorTexture",$._colorsTexture,ze));const vr=Q.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&ee.update($,Q,zn),(Cs||Be.receiveShadow!==$.receiveShadow)&&(Be.receiveShadow=$.receiveShadow,St.setValue(B,"receiveShadow",$.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(Dn.envMapIntensity.value=O.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=P3()),Cs){if(St.setValue(B,"toneMappingExposure",C.toneMappingExposure),Be.needsLights&&Yl(Dn,Ta),Te&&V.fog===!0&&me.refreshFogUniforms(Dn,Te),me.refreshMaterialUniforms(Dn,V,pe,Ee,T.state.transmissionRenderTarget[A.id]),Be.needsLights&&Be.numLightProbeGrids>0){const Wt=y;let Tn=0;for(const Jr of T.state.lightProbeGridArray)Jr.texture!==null&&(Wt.textures[Tn]=Jr.texture,Wt.min[Tn]=Jr.boundingBox.min,Wt.max[Tn]=Jr.boundingBox.max,Wt.resolution[Tn]=Jr.resolution,Tn++);for(const Jr in Wt)Wt[Jr].length=Tn;Dn.probesSH.value=Wt.textures,Dn.probesMin.value=Wt.min,Dn.probesMax.value=Wt.max,Dn.probesResolution.value=Wt.resolution}Td.upload(B,_n(Be),Dn,ze)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Td.upload(B,_n(Be),Dn,ze),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(B,"center",$.center),St.setValue(B,"modelViewMatrix",$.modelViewMatrix),St.setValue(B,"normalMatrix",$.normalMatrix),St.setValue(B,"modelMatrix",$.matrixWorld),V.uniformsGroups!==void 0){const Wt=V.uniformsGroups;for(let Tn=0,Jr=Wt.length;Tn<Jr;Tn++){const sv=Wt[Tn];ue.update(sv,zn),ue.bind(sv,zn)}}return zn}function Yl(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Hc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,O,Q){const V=be.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),be.get(A.texture).__webglTexture=O,be.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const Q=be.get(A);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Q=0){z=A,Y=O,F=Q;let V=null,$=!1,Te=!1;if(A){const Me=be.get(A);if(Me.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(B.FRAMEBUFFER,Me.__webglFramebuffer),K.copy(A.viewport),ce.copy(A.scissor),Fe=A.scissorTest,ae.viewport(K),ae.scissor(ce),ae.setScissorTest(Fe),k=-1;return}else if(Me.__webglFramebuffer===void 0)ze.setupRenderTarget(A);else if(Me.__hasExternalTextures)ze.rebindTextures(A,be.get(A.texture).__webglTexture,be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(Me.__boundDepthTexture!==tt){if(tt!==null&&be.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(A)}}const Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);const Ve=be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[O])?V=Ve[O][Q]:V=Ve[O],$=!0):A.samples>0&&ze.useMultisampledRTT(A)===!1?V=be.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?V=Ve[Q]:V=Ve,K.copy(A.viewport),ce.copy(A.scissor),Fe=A.scissorTest}else K.copy(we).multiplyScalar(pe).floor(),ce.copy($e).multiplyScalar(pe).floor(),Fe=Ie;if(Q!==0&&(V=X),ae.bindFramebuffer(B.FRAMEBUFFER,V)&&ae.drawBuffers(A,V),ae.viewport(K),ae.scissor(ce),ae.setScissorTest(Fe),$){const Me=be.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,Q)}else if(Te){const Me=O;for(let Ce=0;Ce<A.textures.length;Ce++){const Ve=be.get(A.textures[Ce]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ce,Ve.__webglTexture,Q,Me)}}else if(A!==null&&Q!==0){const Me=be.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Me.__webglTexture,Q)}k=-1};function Rs(A){const O=be.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=je.textureFormatReadable(A.format),O.__typeReadable=je.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,Q,V,$,Te,Ue,Me=0){if(!(A&&A.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ce=Ce[Ue],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ae.bindFramebuffer(B.FRAMEBUFFER,Ce);try{const Ve=A.textures[Me],tt=Ve.format,pt=Ve.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Me);const ke=Rs(Ve);if(ke.__formatReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-V&&Q>=0&&Q<=A.height-$&&B.readPixels(O,Q,V,$,fe.convert(tt),fe.convert(pt),Te)}finally{const Ve=z!==null?be.get(z).__webglFramebuffer:null;ae.bindFramebuffer(B.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,O,Q,V,$,Te,Ue,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ce=Ce[Ue],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(O>=0&&O<=A.width-V&&Q>=0&&Q<=A.height-$){ae.bindFramebuffer(B.FRAMEBUFFER,Ce);const Ve=A.textures[Me],tt=Ve.format,pt=Ve.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Me);const ke=Rs(Ve);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),B.readPixels(O,Q,V,$,fe.convert(tt),fe.convert(pt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const un=z!==null?be.get(z).__webglFramebuffer:null;ae.bindFramebuffer(B.FRAMEBUFFER,un);const Ot=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Wb(B,Ot,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(mt),B.deleteSync(Ot),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,Q=0){const V=Math.pow(2,-Q),$=Math.floor(A.image.width*V),Te=Math.floor(A.image.height*V),Ue=O!==null?O.x:0,Me=O!==null?O.y:0;ze.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ue,Me,$,Te),ae.unbindTexture()},this.copyTextureToTexture=function(A,O,Q=null,V=null,$=0,Te=0){let Ue,Me,Ce,Ve,tt,pt,ke,mt,un;const Ot=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(Q!==null)Ue=Q.max.x-Q.min.x,Me=Q.max.y-Q.min.y,Ce=Q.isBox3?Q.max.z-Q.min.z:1,Ve=Q.min.x,tt=Q.min.y,pt=Q.isBox3?Q.min.z:0;else{const St=Math.pow(2,-$);Ue=Math.floor(Ot.width*St),Me=Math.floor(Ot.height*St),A.isDataArrayTexture?Ce=Ot.depth:A.isData3DTexture?Ce=Math.floor(Ot.depth*St):Ce=1,Ve=0,tt=0,pt=0}V!==null?(ke=V.x,mt=V.y,un=V.z):(ke=0,mt=0,un=0);const Nt=fe.convert(O.format),Bn=fe.convert(O.type);let Be;O.isData3DTexture?(ze.setTexture3D(O,0),Be=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ze.setTexture2DArray(O,0),Be=B.TEXTURE_2D_ARRAY):(ze.setTexture2D(O,0),Be=B.TEXTURE_2D),ae.activeTexture(B.TEXTURE0),ae.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ae.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ae.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const ti=ae.getParameter(B.UNPACK_ROW_LENGTH),Et=ae.getParameter(B.UNPACK_IMAGE_HEIGHT),Ea=ae.getParameter(B.UNPACK_SKIP_PIXELS),zn=ae.getParameter(B.UNPACK_SKIP_ROWS),Gc=ae.getParameter(B.UNPACK_SKIP_IMAGES);ae.pixelStorei(B.UNPACK_ROW_LENGTH,Ot.width),ae.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ot.height),ae.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),ae.pixelStorei(B.UNPACK_SKIP_ROWS,tt),ae.pixelStorei(B.UNPACK_SKIP_IMAGES,pt);const Cs=A.isDataArrayTexture||A.isData3DTexture,Ta=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const St=be.get(A),Dn=be.get(O),vr=be.get(St.__renderTarget),Wt=be.get(Dn.__renderTarget);ae.bindFramebuffer(B.READ_FRAMEBUFFER,vr.__webglFramebuffer),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Tn=0;Tn<Ce;Tn++)Cs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(A).__webglTexture,$,pt+Tn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(O).__webglTexture,Te,un+Tn)),B.blitFramebuffer(Ve,tt,Ve+Ue,tt+Me,ke,mt,ke+Ue,mt+Me,B.DEPTH_BUFFER_BIT,B.NEAREST);ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||be.has(A)){const St=be.get(A),Dn=be.get(O);ae.bindFramebuffer(B.READ_FRAMEBUFFER,N),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let vr=0;vr<Ce;vr++)Cs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.__webglTexture,$,pt+vr):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,$),Ta?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dn.__webglTexture,Te,un+vr):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dn.__webglTexture,Te),$!==0?B.blitFramebuffer(Ve,tt,Ve+Ue,tt+Me,ke,mt,ke+Ue,mt+Me,B.COLOR_BUFFER_BIT,B.NEAREST):Ta?B.copyTexSubImage3D(Be,Te,ke,mt,un+vr,Ve,tt,Ue,Me):B.copyTexSubImage2D(Be,Te,ke,mt,Ve,tt,Ue,Me);ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ta?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Be,Te,ke,mt,un,Ue,Me,Ce,Nt,Bn,Ot.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Be,Te,ke,mt,un,Ue,Me,Ce,Nt,Ot.data):B.texSubImage3D(Be,Te,ke,mt,un,Ue,Me,Ce,Nt,Bn,Ot):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,ke,mt,Ue,Me,Nt,Bn,Ot.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,ke,mt,Ot.width,Ot.height,Nt,Ot.data):B.texSubImage2D(B.TEXTURE_2D,Te,ke,mt,Ue,Me,Nt,Bn,Ot);ae.pixelStorei(B.UNPACK_ROW_LENGTH,ti),ae.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et),ae.pixelStorei(B.UNPACK_SKIP_PIXELS,Ea),ae.pixelStorei(B.UNPACK_SKIP_ROWS,zn),ae.pixelStorei(B.UNPACK_SKIP_IMAGES,Gc),Te===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Be),ae.unbindTexture()},this.initRenderTarget=function(A){be.get(A).__webglFramebuffer===void 0&&ze.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ze.setTextureCube(A,0):A.isData3DTexture?ze.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ze.setTexture2DArray(A,0):ze.setTexture2D(A,0),ae.unbindTexture()},this.resetState=function(){Y=0,F=0,z=null,ae.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}const wd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class jl{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const L3=new A1(-1,1,1,-1,0,1);class N3 extends Di{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}}const I3=new N3;class ev{constructor(e){this._mesh=new hn(I3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,L3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class k1 extends jl{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Yi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Dc.clone(e.uniforms),this.material=new Yi({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ev(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class iy extends jl{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class U3 extends jl{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class O3{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Qe);this._width=i.width,this._height=i.height,t=new bi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ci}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new k1(wd),this.copyPass.material.blending=Ka,this.timer=new UP}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}iy!==void 0&&(a instanceof iy?i=!0:a instanceof U3&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Qe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class F3 extends jl{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const k3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ul extends jl{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Qe(e.x,e.y):new Qe(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bi(s,a,{type:Ci,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new bi(s,a,{type:Ci,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new bi(s,a,{type:Ci,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=k3;this.highPassUniforms=Dc.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yi({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Qe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Dc.clone(wd.uniforms),this.blendMaterial=new Yi({uniforms:this.copyUniforms,vertexShader:wd.vertexShader,fragmentShader:wd.fragmentShader,premultipliedAlpha:!0,blending:Sg,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new oo,this._fsQuad=new ev(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Qe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ul.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ul.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,u=o+l;r.push((a*o+(a+1)*l)/u),s.push(u)}return new Yi({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Qe(.5,.5)},direction:{value:new Qe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}}Ul.BlurDirectionX=new Qe(1,0);Ul.BlurDirectionY=new Qe(0,1);const Kf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class B3 extends jl{constructor(){super(),this.isOutputPass=!0,this.uniforms=Dc.clone(Kf.uniforms),this.material=new E1({name:Kf.name,uniforms:this.uniforms,vertexShader:Kf.vertexShader,fragmentShader:Kf.fragmentShader}),this._fsQuad=new ev(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===L0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===N0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===I0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===kh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===O0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===F0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===U0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ry=[{color:"#ff451a",mode:"ARCHITECTURE"},{color:"#9255ff",mode:"MONOLITH"},{color:"#ff1744",mode:"CINEMA"},{color:"#68baff",mode:"CHROME"},{color:"#00ffb3",mode:"ORBITAL"}],Fr=Tc.filter(n=>["01","02","03","04","05"].includes(n.num)).map((n,e)=>({...n,...ry[e%ry.length]})),Au=2,rm=Fr.length*Au,gl=Math.PI*2,z3={uniforms:{tDiffuse:{value:null},strength:{value:0},time:{value:0}},vertexShader:`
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
  `};function H3(n){const e=new Lc(n),t=new h1;t.background=new Ze("#111111"),[[0,8,0,"#ffffff"],[-8,0,0,"#ff451a"],[8,0,0,"#4477ff"],[0,0,-8,"#ffffff"]].forEach(([s,a,o,l])=>{const u=new hn(new lo(8,8),new oo({color:l,side:Rr}));u.position.set(s,a,o),u.lookAt(0,0,0),t.add(u)});const r=e.fromScene(t,.04);return t.traverse(s=>{var a,o;(a=s.geometry)==null||a.dispose(),(o=s.material)==null||o.dispose()}),e.dispose(),r}function G3(n,e,t){const i=new Jo,r=new gh({color:"#b8c0cc",metalness:1,roughness:.12}),s=new TP({color:e,metalness:.35,roughness:.08,transparent:!0,opacity:.35,clearcoat:1,side:Rr}),a=new oo({color:new Ze(e).multiplyScalar(2)});if(n==="ARCHITECTURE")for(let o=0;o<12;o++){const l=new hn(new Lr(1.2,4+Math.random()*3,1.2),o%2===0?s:r),u=o/12*gl;l.position.set(Math.cos(u)*7,Math.sin(u)*4,-2-Math.random()*5),l.rotation.set(u,u*.5,u),i.add(l)}if(n==="MONOLITH")for(let o=0;o<10;o++){const l=new hn(new Lr(.7,10,2),o%3===0?a:r);l.position.set((o%2?1:-1)*(5+o*.35),0,-o*1.8),l.rotation.z=o%2?.25:-.25,i.add(l)}if(n==="CINEMA")for(let o=0;o<18;o++){const l=new hn(new Lr(.035,.035,24),a),u=o/18*gl;l.position.set(Math.cos(u)*7,Math.sin(u)*5,-8),l.rotation.y=Math.sin(u)*.25,l.rotation.x=Math.cos(u)*.25,i.add(l)}if(n==="CHROME")for(let o=0;o<5;o++){const l=new hn(new Z0(1.4,.45,t?48:100,12,2,3),r),u=o/5*gl;l.position.set(Math.cos(u)*7,Math.sin(u)*4,-3),l.rotation.set(u,u*2,0),i.add(l)}if(n==="ORBITAL"){const o=new hn(new q0(3.5,t?18:32,t?18:32),new oo({color:e,wireframe:!0,transparent:!0,opacity:.18}));o.position.set(5,0,-4),i.add(o);for(let l=0;l<6;l++){const u=new hn(new K0(4+l*.3,.025,6,80),a);u.position.copy(o.position),u.rotation.set(l*.55,l*.8,l*.3),i.add(u)}}return i.userData.materials=[r,s,a],i}function V3(){const n=Oe.useRef(null),e=Oe.useRef(null),t=Oe.useRef(null),i=Oe.useRef(null),r=Oe.useRef(null),s=Oe.useRef(!0),a=Oe.useRef(!0),o=Oe.useRef(!1),[l,u]=Oe.useState(0),[c,d]=Oe.useState(!0),[f,h]=Oe.useState(!1),m=Fr[l];zl(n),Oe.useEffect(()=>{const g=t.current;if(!g||!Fr.length)return;if(Ji()){h(!0),d(!1),s.current=!1;return}const S=window.innerWidth<768,y=new h1;y.background=new Ze("#030303"),y.fog=new Y0("#030303",.018);const E=new ur(55,Math.max(g.clientWidth,1)/Math.max(g.clientHeight,1),.1,250);E.position.set(0,0,16);let T;try{T=new D3({antialias:!S,powerPreference:"high-performance"})}catch{h(!0);return}T.setPixelRatio(Math.min(window.devicePixelRatio||1,S?1:1.5)),T.setSize(Math.max(g.clientWidth,1),Math.max(g.clientHeight,1)),T.toneMapping=kh,T.toneMappingExposure=1.1,g.appendChild(T.domElement);const x=new NP("#ffffff",1.5);y.add(x);const M=new IS("#ff451a",65,50);M.position.set(0,5,10),y.add(M);const D=new IS("#ffffff",45,60);D.position.set(-8,4,-5),y.add(D);const C=H3(T);y.environment=C.texture;const L=new O3(T);L.addPass(new F3(y,E));const U=new Ul(new Qe(g.clientWidth,g.clientHeight),S?.45:.85,.55,.75);S||L.addPass(U);const X=new k1(z3);L.addPass(X),L.addPass(new B3);const N=new PP,G=[],Y=[],F=[];let z=!1;Fr.forEach(He=>{const qe=new Jo,Pe=11.5,We=Pe*.5625,it=N.load(He.image,P=>{if(z)return;const w=P.image.width/P.image.height,H=Pe/We;w>H?(P.repeat.x=H/w,P.offset.x=(1-P.repeat.x)/2):(P.repeat.y=w/H,P.offset.y=(1-P.repeat.y)/2)});it.colorSpace=zi,G.push(it);const Mt=new hn(new lo(Pe,We),new oo({map:it,toneMapped:!1}));qe.add(Mt);const B=new hn(new Lr(Pe+.3,We+.3,.18),new gh({color:"#222222",metalness:.9,roughness:.15}));B.position.z=-.12,qe.add(B);const nt=new lo(Pe+.1,We+.1),ft=new SP(nt);nt.dispose();const je=new xP(ft,new l_({color:new Ze(He.color).multiplyScalar(2)}));je.position.z=.04,qe.add(je);const ae=[],Ye=S?4:8,be=S?3:5;for(let P=0;P<be;P++)for(let w=0;w<Ye;w++){const H=new hn(new Lr(Pe/Ye*.94,We/be*.94,.12),new gh({color:He.color,metalness:.85,roughness:.18}));H.userData.origin=new W((w+.5)*Pe/Ye-Pe/2,(P+.5)*We/be-We/2,0),H.visible=!1,qe.add(H),ae.push(H)}qe.visible=!1,y.add(qe),F.push({group:qe,screen:Mt,back:B,edge:je,fragments:ae});const ze=G3(He.mode,He.color,S);ze.visible=!1,y.add(ze),Y.push(ze)});const k=S?12:24,b=[],K=new l_({color:"#ff451a",transparent:!0,opacity:.3});for(let He=0;He<k;He++){const qe=[];for(let We=0;We<=8;We++){const it=We/8*gl;qe.push(new W(Math.cos(it)*11,Math.sin(it)*8,0))}const Pe=new v1(new Di().setFromPoints(qe),K);y.add(Pe),b.push(Pe)}const ce=S?100:350,Fe=new Lr(.025,.025,1.8),q=new oo({color:"#ff451a"}),le=new _P(Fe,q,ce);le.frustumCulled=!1;const he=new Jn,Ee=Array.from({length:ce},()=>({x:(Math.random()-.5)*35,y:(Math.random()-.5)*22,z:Math.random()*120,speed:.7+Math.random()*1.8}));y.add(le);const pe=()=>{const He=Math.max(g.clientWidth,1),qe=Math.max(g.clientHeight,1);E.aspect=He/qe,E.updateProjectionMatrix(),T.setSize(He,qe),L.setSize(He,qe)};let De;typeof ResizeObserver<"u"?(De=new ResizeObserver(pe),De.observe(g)):window.addEventListener("resize",pe);let vt;typeof IntersectionObserver<"u"&&(vt=new IntersectionObserver(([He])=>{a.current=He.isIntersecting}),vt.observe(g));let we=0,$e=-1,Ie;const Ge=new FP,ut=new Ze,ct=()=>{const He=we%rm,qe=Math.min(Fr.length-1,Math.floor(He/Au)),Pe=He%Au/Au,We=Math.max(0,1-Pe/.12),it=Math.max(0,(Pe-.85)/.15),Mt=Math.max(We,it);qe!==$e&&($e=qe,u(qe),F.forEach(({group:ae},Ye)=>{ae.visible=Ye===qe}),Y.forEach((ae,Ye)=>{ae.visible=Ye===qe}));const B=Fr[qe];ut.set(B.color),M.color.copy(ut),K.color.copy(ut),q.color.copy(ut);const nt=F[qe],ft=Math.max(1,1.35/E.aspect);E.position.set(Math.sin(Pe*gl)*1.1,Math.cos(Pe*Math.PI)*.6,(17-Pe*3.5+Mt*3)*ft),E.lookAt(0,0,0),E.rotateZ(Math.sin(Pe*gl)*.045+Mt*.08),nt.group.rotation.y=Math.sin(Pe*Math.PI)*.16,nt.group.rotation.x=Math.cos(Pe*Math.PI)*.08,nt.group.scale.setScalar(.9+Pe*.15),nt.screen.visible=it<.65,nt.back.visible=it<.65,nt.edge.visible=it<.65,nt.fragments.forEach((ae,Ye)=>{ae.visible=it>=.65;const be=ae.userData.origin,ze=Math.max(0,(it-.65)/.35);ae.position.set(be.x*(1+ze*2),be.y*(1+ze*2),ze*(3+Ye%5)),ae.rotation.set(ze*Ye*.25,ze*Ye*.15,ze*Ye*.08)});const je=Y[qe];je.rotation.z=we*.18,je.rotation.y=Math.sin(we*.6)*.3,je.children.forEach((ae,Ye)=>{ae.rotation.z+=.002*(Ye%3+1)}),b.forEach((ae,Ye)=>{const be=(we*35+Ye*7)%(k*7);ae.position.z=be-k*7+12,ae.rotation.z=Ye*.08+we*.25,ae.scale.setScalar(1+Mt*.2)}),Ee.forEach((ae,Ye)=>{he.position.set(ae.x,ae.y,(ae.z+we*45*ae.speed)%120-100),he.scale.set(1,1,1+Mt*7),he.updateMatrix(),le.setMatrixAt(Ye,he.matrix)}),le.instanceMatrix.needsUpdate=!0,X.uniforms.strength.value=Mt*.85,X.uniforms.time.value=we,U.strength=.65+Mt*.6,r.current&&(r.current.style.transform=`scaleX(${He/rm})`),L.render()},Z=()=>{Ie=requestAnimationFrame(Z);const He=Math.min(Ge.getDelta(),.05);o.current&&(we=0,$e=-1,o.current=!1,ct()),!(!s.current||!a.current||document.hidden)&&(we+=He,ct())};return ct(),Z(),()=>{z=!0,cancelAnimationFrame(Ie),vt==null||vt.disconnect(),De==null||De.disconnect(),window.removeEventListener("resize",pe),G.forEach(Pe=>{Pe.dispose()});const He=new Set,qe=new Set;y.traverse(Pe=>{var We;Pe.geometry&&He.add(Pe.geometry),Array.isArray(Pe.material)?Pe.material.forEach(it=>qe.add(it)):Pe.material&&qe.add(Pe.material),(We=Pe.userData.materials)==null||We.forEach(it=>qe.add(it))}),He.forEach(Pe=>Pe.dispose()),qe.forEach(Pe=>Pe.dispose()),C.dispose(),L.passes.forEach(Pe=>{var We;return(We=Pe.dispose)==null?void 0:We.call(Pe)}),S&&U.dispose(),L.dispose(),T.dispose(),T.domElement.remove()}},[]),Oe.useEffect(()=>{if(!f||!c)return;const g=setInterval(()=>{document.hidden||u(S=>(S+1)%Fr.length)},Au*1e3);return()=>clearInterval(g)},[f,c]),Oe.useEffect(()=>{if(!i.current||Ji())return;const g=Xe.context(()=>{Xe.fromTo(".hx-title",{y:70,scale:1.12,opacity:0,skewY:5},{y:0,scale:1,opacity:1,skewY:0,duration:.3,ease:"expo.out"}),Xe.fromTo(".hx-category, .hx-stack span",{x:-20,opacity:0},{x:0,opacity:1,duration:.25,stagger:.02})},i);return()=>g.revert()},[l]);const v=()=>{s.current=!s.current,d(s.current)},_=()=>{o.current=!0,s.current=!0,d(!0),u(0)},p=async()=>{var g,S;try{document.fullscreenElement?await document.exitFullscreen():await((S=(g=e.current)==null?void 0:g.requestFullscreen)==null?void 0:S.call(g))}catch{}};return m?R.jsxs("section",{id:"showreel",className:"sec reel",ref:n,children:[R.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[R.jsx("span",{children:"(05) Selected Projects"}),R.jsx("span",{children:"Real-Time Developer Showcase"})]}),R.jsx("i",{className:"sec__line","data-line":!0}),R.jsx("h2",{className:"display h-xl glitch",children:R.jsx(Hl,{text:"BEYOND|THE CODE."})}),R.jsxs("div",{className:"hx-frame",ref:e,style:{"--hx-color":m.color},children:[R.jsx("div",{className:"hx-canvas",ref:t,"aria-hidden":"true"}),f&&R.jsx("img",{className:"hx-fallback",src:m.image,alt:m.name}),R.jsx("div",{className:"hx-vignette"}),R.jsx("div",{className:"hx-gradient"}),R.jsxs("div",{className:"hx-header",children:[R.jsxs("div",{children:[R.jsx("i",{}),"ARJUN ADURKAR",R.jsx("small",{children:"SOFTWARE DEVELOPER / 2026"})]}),R.jsx("span",{className:"hx-engine",children:f?"PROJECT SHOWCASE":"HYPERSPACE ENGINE"}),R.jsx("span",{children:"V.04"})]}),R.jsx("div",{className:"hx-watermark","aria-hidden":"true",children:m.num}),R.jsxs("div",{className:"hx-copy",ref:i,children:[R.jsxs("div",{className:"hx-label",children:[R.jsxs("span",{children:["PROJECT / ",m.num]}),R.jsx("span",{children:m.mode})]}),R.jsx("div",{className:"hx-mask",children:R.jsx("h3",{className:"hx-title",children:m.short})}),R.jsx("p",{className:"hx-category",children:m.category}),R.jsx("div",{className:"hx-stack",children:m.stack.slice(0,4).map(g=>R.jsx("span",{children:g},g))})]}),R.jsx("div",{className:"hx-index",children:Fr.map((g,S)=>R.jsx("span",{className:l===S?"active":"",children:g.num},g.num))}),R.jsxs("div",{className:"hx-controls",children:[R.jsx("div",{className:"hx-progress",children:R.jsx("div",{ref:r,style:f?{transform:`scaleX(${(l+1)/Fr.length})`}:void 0})}),R.jsxs("div",{className:"hx-control-row",children:[R.jsx("button",{type:"button",onClick:v,"aria-label":c?"Pause":"Play",children:c?"Ⅱ":"▶"}),R.jsx("button",{type:"button",onClick:_,"aria-label":"Restart",children:"↻"}),R.jsxs("span",{className:"hx-counter",children:[m.num," / ",Fr.length]}),R.jsxs("span",{className:"hx-loop",children:[rm," SEC / ∞ LOOP"]}),R.jsx("button",{type:"button",onClick:p,"aria-label":"Fullscreen",children:"⛶"})]})]})]}),R.jsxs("div",{className:"hx-footer mono",children:[R.jsx("span",{children:"ENGINEERED BY ARJUN ADURKAR"}),R.jsx("span",{children:"REACT / THREE.JS / GLSL / GSAP"})]})]}):null}const W3=[{value:"11",unit:"MONTHS",label:"Combined Internship Experience"},{value:String(qT.filter(n=>n.type==="Internship").length).padStart(2,"0"),unit:"",label:"Technical Internships"},{value:String(Tc.length).padStart(2,"0"),unit:"",label:"Featured Development Projects"},{value:"01",unit:"",label:"Real-World Client Project"}],X3={Education:"#9255ff",Internship:"#ff451a","Project Experience":"#35e88a","Academic Project":"#568dff",Leadership:"#f5c451"};function j3(){const n=Oe.useRef(null);return zl(n),Oe.useEffect(()=>{if(!n.current)return;if(Ji()){n.current.querySelectorAll(".tl__item").forEach(t=>{t.classList.add("is-on")});return}const e=Xe.context(()=>{Xe.fromTo(".tl__fill",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:".tl",start:"top 65%",end:"bottom 65%",scrub:!0}}),Xe.from(".exp__stat",{y:35,opacity:0,stagger:.1,duration:.8,ease:"power3.out",scrollTrigger:{trigger:".exp__stats",start:"top 88%",once:!0}}),Xe.utils.toArray(".tl__item").forEach((t,i)=>{Xe.from(t.querySelector(".tl__body"),{opacity:0,x:i%2?45:-45,duration:.85,ease:"expo.out",scrollTrigger:{trigger:t,start:"top 85%",once:!0,onEnter:()=>{t.classList.add("is-on")}}})})},n);return()=>e.revert()},[]),R.jsxs("section",{id:"experience",className:"sec exp",ref:n,children:[R.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[R.jsx("span",{children:"(06) Education & Experience"}),R.jsx("span",{children:"PROFESSIONAL DEVELOPMENT / 2022 — 2026"})]}),R.jsx("i",{className:"sec__line","data-line":!0}),R.jsx("h2",{className:"display h-lg glitch",children:R.jsx(Hl,{text:"THE JOURNEY."})}),R.jsxs("div",{className:"exp__intro","data-fade":!0,children:[R.jsx("span",{className:"mono orange",children:"LEARNING. BUILDING. EVOLVING."}),R.jsx("p",{children:"From computer science fundamentals to practical software development, technical internships, full-stack applications and real-world client projects — a journey focused on continuous learning and professional growth."})]}),R.jsx("div",{className:"exp__stats",children:W3.map((e,t)=>R.jsxs("article",{className:"exp__stat",children:[R.jsxs("span",{className:"exp__stat-index mono",children:["/ ",String(t+1).padStart(2,"0")]}),R.jsxs("div",{className:"exp__stat-value",children:[R.jsx("strong",{className:"display",children:e.value}),e.unit&&R.jsx("span",{className:"mono",children:e.unit})]}),R.jsx("p",{children:e.label})]},e.label))}),R.jsxs("div",{className:"exp__timeline-head","data-fade":!0,children:[R.jsx("span",{className:"mono orange",children:"CAREER TIMELINE"}),R.jsx("span",{className:"mono",children:"EDUCATION × EXPERIENCE × DEVELOPMENT"})]}),R.jsxs("ol",{className:"tl",children:[R.jsx("li",{className:"tl__rail","aria-hidden":"true",children:R.jsx("i",{className:"tl__fill"})}),qT.map((e,t)=>{const i=X3[e.type]||"#ff451a";return R.jsxs("li",{className:"tl__item",style:{"--timeline-accent":i},children:[R.jsx("span",{className:"tl__dot","aria-hidden":"true"}),R.jsxs("article",{className:"tl__body",children:[R.jsxs("div",{className:"tl__header",children:[R.jsxs("span",{className:"mono tl__type",children:[String(t+1).padStart(2,"0")," / ",e.type]}),e.period&&R.jsx("span",{className:"tl__badge mono",children:e.period})]}),R.jsx("h3",{className:"display",children:e.title}),R.jsx("p",{className:"tl__org",children:e.org}),R.jsx("p",{className:"tl__text",children:e.text}),R.jsx("div",{className:"tl__footer mono",children:R.jsxs("span",{children:[R.jsx("i",{}),e.type==="Education"?"ACADEMIC BACKGROUND":e.type==="Internship"?"PRACTICAL EXPERIENCE":e.type==="Leadership"?"TEAMWORK & LEADERSHIP":"PROJECT EXPERIENCE"]})})]})]},`${e.org}-${e.title}`)})]}),R.jsxs("div",{className:"exp__end","data-fade":!0,children:[R.jsx("span",{className:"mono",children:"NEXT CHAPTER / PROFESSIONAL CAREER"}),R.jsx("h3",{className:"display",children:"READY TO BUILD."}),R.jsx("p",{children:"Open to Frontend Developer, React.js Developer and entry-level Full-Stack Developer opportunities."}),R.jsxs("span",{className:"avail mono",children:[R.jsx("i",{"aria-hidden":"true"}),"AVAILABLE FOR WORK"]})]})]})}var sy,ay,oy;const Y3=[{label:"Email",value:ui.email,href:`mailto:${ui.email}`},{label:"Phone",value:ui.phone,href:`tel:${(sy=ui.phone)==null?void 0:sy.replace(/[^\d+]/g,"")}`},{label:"LinkedIn",value:(ay=ui.linkedin)==null?void 0:ay.replace(/^https?:\/\/(www\.)?/,""),href:ui.linkedin},{label:"GitHub",value:(oy=ui.github)==null?void 0:oy.replace(/^https?:\/\/(www\.)?/,""),href:ui.github}].filter(n=>n.value&&n.href);function $3(){const n=Oe.useRef(null),e=Oe.useRef(null),[t,i]=Oe.useState("idle");zl(n),Oe.useEffect(()=>{if(Ji())return;const o=Xe.context(()=>{Xe.from(".foot__big .ch",{yPercent:105,stagger:.04,duration:1,ease:"expo.out",scrollTrigger:{trigger:".foot__big",start:"top 92%",once:!0}})},n);return()=>o.revert()},[]),Oe.useEffect(()=>()=>clearTimeout(e.current),[]);const r=async()=>{clearTimeout(e.current);try{await navigator.clipboard.writeText(ui.email),i("success")}catch{const o=document.createElement("textarea");o.value=ui.email,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select();try{const l=document.execCommand("copy");i(l?"success":"error")}catch{i("error")}finally{o.remove()}}e.current=setTimeout(()=>{i("idle")},2500)},s=o=>[...o].map((l,u)=>R.jsx("span",{className:"ch-wrap",children:R.jsx("span",{className:"ch",children:l})},u)),a=o=>{o.preventDefault(),uh("top")};return R.jsxs("section",{id:"contact",className:"contact",ref:n,children:[R.jsxs("div",{className:"sec",children:[R.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[R.jsx("span",{children:"(07) Contact & Opportunities"}),R.jsxs("span",{className:"avail",children:[R.jsx("i",{"aria-hidden":"true"}),"OPEN TO WORK"]})]}),R.jsx("i",{className:"sec__line","data-line":!0}),R.jsx("h2",{className:"display h-xl glitch",children:R.jsx(Hl,{text:"LET'S BUILD|SOMETHING."})}),R.jsx("p",{"data-fade":!0,style:{maxWidth:"750px",marginTop:"32px",color:"#b8b8b8",fontSize:"clamp(1rem, 1.5vw, 1.3rem)",lineHeight:"1.8"},children:"I'm currently open to Frontend Developer, React.js Developer and entry-level Full-Stack Developer opportunities. I'm interested in building modern web applications, solving real-world problems and contributing to collaborative development teams."}),R.jsxs("div",{className:"contact__grid",children:[R.jsx("ul",{className:"contact__links","data-fade":!0,children:Y3.map(o=>{const l=/^https?:\/\//i.test(o.href);return R.jsx("li",{children:R.jsxs("a",{href:o.href,...l?{target:"_blank",rel:"noopener noreferrer"}:{},children:[R.jsx("span",{className:"mono",children:o.label}),R.jsx("em",{children:o.value}),R.jsx("b",{"aria-hidden":"true",children:"↗"})]})},o.label)})}),R.jsxs("div",{className:"contact__actions","data-fade":!0,children:[R.jsx("span",{className:"mono orange",children:"CAREER OPPORTUNITIES"}),R.jsxs("a",{className:"btn btn--solid",href:Pl.resume,download:"Arjun-Adurkar-Resume.pdf","data-magnetic":!0,children:["DOWNLOAD RESUME",R.jsx("span",{"aria-hidden":"true",children:"↓"})]}),R.jsxs("a",{className:"btn",href:`mailto:${ui.email}`,"data-magnetic":!0,children:["SEND AN EMAIL",R.jsx("span",{"aria-hidden":"true",children:"↗"})]}),R.jsx("button",{type:"button",className:"btn",onClick:r,"data-magnetic":!0,children:t==="success"?"EMAIL COPIED ✓":t==="error"?"COPY FAILED — RETRY":"COPY EMAIL ⧉"}),R.jsx("span",{className:"mono sr-live",role:"status","aria-live":"polite",children:t==="success"?"Email copied to clipboard.":t==="error"?"Unable to copy email.":""}),R.jsxs("span",{className:"mono",style:{color:"#858585",lineHeight:"1.8"},children:["AVAILABLE FOR FULL-TIME OPPORTUNITIES",R.jsx("br",{}),"PUNE · KOLHAPUR · REMOTE"]})]})]})]}),R.jsxs("footer",{className:"foot",children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"16px",paddingBottom:"24px"},children:[R.jsx("span",{className:"mono orange",children:"FRONTEND DEVELOPER / REACT.JS"}),R.jsx("span",{className:"mono",style:{color:"#858585"},children:"DESIGN. DEVELOP. DEPLOY."})]}),R.jsxs("div",{className:"foot__big display","aria-hidden":"true",children:[R.jsx("span",{children:s("ARJUN")}),R.jsx("span",{children:s("ADURKAR")})]}),R.jsxs("div",{className:"foot__row mono",children:[R.jsxs("span",{children:["© ",new Date().getFullYear()," ARJUN ADURKAR"]}),R.jsx("span",{children:"BUILT WITH REACT.JS & GSAP"}),R.jsx("span",{children:"KOLHAPUR, INDIA"}),R.jsx("a",{href:"#top",onClick:a,children:"BACK TO TOP ↑"})]})]})]})}function q3(){const[n,e]=Oe.useState(!1),[t,i]=Oe.useState(!1);return Oe.useEffect(()=>{document.documentElement.classList.toggle("is-loading",!t),t&&(window.scrollTo(0,0),st.refresh())},[t]),Oe.useEffect(()=>{const r=()=>st.refresh();return window.addEventListener("load",r),()=>window.removeEventListener("load",r)},[]),R.jsxs(R.Fragment,{children:[R.jsx("a",{className:"skip mono",href:"#about",children:"Skip to content"}),R.jsx(KC,{}),R.jsx("div",{className:"grain","aria-hidden":"true"}),!t&&R.jsx(ZC,{onReveal:()=>e(!0),onDone:()=>i(!0)}),R.jsx(eb,{ready:n}),R.jsxs("main",{children:[R.jsx(tb,{ready:n}),R.jsx(ib,{}),R.jsx(sb,{}),R.jsx(lb,{}),R.jsx(V3,{}),R.jsx(j3,{}),R.jsx($3,{})]})]})}SE(document.getElementById("root")).render(R.jsx(q3,{}));
