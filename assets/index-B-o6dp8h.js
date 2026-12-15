(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();function hd(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Js={exports:{}},oa={},Zs={exports:{}},z={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jt=Symbol.for("react.element"),md=Symbol.for("react.portal"),vd=Symbol.for("react.fragment"),xd=Symbol.for("react.strict_mode"),bd=Symbol.for("react.profiler"),yd=Symbol.for("react.provider"),wd=Symbol.for("react.context"),kd=Symbol.for("react.forward_ref"),Ad=Symbol.for("react.suspense"),Ed=Symbol.for("react.memo"),Cd=Symbol.for("react.lazy"),Oo=Symbol.iterator;function Bd(e){return e===null||typeof e!="object"?null:(e=Oo&&e[Oo]||e["@@iterator"],typeof e=="function"?e:null)}var el={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},nl=Object.assign,tl={};function pt(e,n,t){this.props=e,this.context=n,this.refs=tl,this.updater=t||el}pt.prototype.isReactComponent={};pt.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};pt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function rl(){}rl.prototype=pt.prototype;function Hi(e,n,t){this.props=e,this.context=n,this.refs=tl,this.updater=t||el}var Xi=Hi.prototype=new rl;Xi.constructor=Hi;nl(Xi,pt.prototype);Xi.isPureReactComponent=!0;var qo=Array.isArray,al=Object.prototype.hasOwnProperty,Wi={current:null},il={key:!0,ref:!0,__self:!0,__source:!0};function ol(e,n,t){var r,a={},i=null,o=null;if(n!=null)for(r in n.ref!==void 0&&(o=n.ref),n.key!==void 0&&(i=""+n.key),n)al.call(n,r)&&!il.hasOwnProperty(r)&&(a[r]=n[r]);var l=arguments.length-2;if(l===1)a.children=t;else if(1<l){for(var s=Array(l),p=0;p<l;p++)s[p]=arguments[p+2];a.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)a[r]===void 0&&(a[r]=l[r]);return{$$typeof:Jt,type:e,key:i,ref:o,props:a,_owner:Wi.current}}function Sd(e,n){return{$$typeof:Jt,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function ji(e){return typeof e=="object"&&e!==null&&e.$$typeof===Jt}function Ld(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Do=/\/+/g;function Ea(e,n){return typeof e=="object"&&e!==null&&e.key!=null?Ld(""+e.key):n.toString(36)}function Ar(e,n,t,r,a){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Jt:case md:o=!0}}if(o)return o=e,a=a(o),e=r===""?"."+Ea(o,0):r,qo(a)?(t="",e!=null&&(t=e.replace(Do,"$&/")+"/"),Ar(a,n,t,"",function(p){return p})):a!=null&&(ji(a)&&(a=Sd(a,t+(!a.key||o&&o.key===a.key?"":(""+a.key).replace(Do,"$&/")+"/")+e)),n.push(a)),1;if(o=0,r=r===""?".":r+":",qo(e))for(var l=0;l<e.length;l++){i=e[l];var s=r+Ea(i,l);o+=Ar(i,n,t,s,a)}else if(s=Bd(e),typeof s=="function")for(e=s.call(e),l=0;!(i=e.next()).done;)i=i.value,s=r+Ea(i,l++),o+=Ar(i,n,t,s,a);else if(i==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return o}function ir(e,n,t){if(e==null)return e;var r=[],a=0;return Ar(e,r,"","",function(i){return n.call(t,i,a++)}),r}function Qd(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var pe={current:null},Er={transition:null},Td={ReactCurrentDispatcher:pe,ReactCurrentBatchConfig:Er,ReactCurrentOwner:Wi};function sl(){throw Error("act(...) is not supported in production builds of React.")}z.Children={map:ir,forEach:function(e,n,t){ir(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return ir(e,function(){n++}),n},toArray:function(e){return ir(e,function(n){return n})||[]},only:function(e){if(!ji(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};z.Component=pt;z.Fragment=vd;z.Profiler=bd;z.PureComponent=Hi;z.StrictMode=xd;z.Suspense=Ad;z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Td;z.act=sl;z.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=nl({},e.props),a=e.key,i=e.ref,o=e._owner;if(n!=null){if(n.ref!==void 0&&(i=n.ref,o=Wi.current),n.key!==void 0&&(a=""+n.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in n)al.call(n,s)&&!il.hasOwnProperty(s)&&(r[s]=n[s]===void 0&&l!==void 0?l[s]:n[s])}var s=arguments.length-2;if(s===1)r.children=t;else if(1<s){l=Array(s);for(var p=0;p<s;p++)l[p]=arguments[p+2];r.children=l}return{$$typeof:Jt,type:e.type,key:a,ref:i,props:r,_owner:o}};z.createContext=function(e){return e={$$typeof:wd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:yd,_context:e},e.Consumer=e};z.createElement=ol;z.createFactory=function(e){var n=ol.bind(null,e);return n.type=e,n};z.createRef=function(){return{current:null}};z.forwardRef=function(e){return{$$typeof:kd,render:e}};z.isValidElement=ji;z.lazy=function(e){return{$$typeof:Cd,_payload:{_status:-1,_result:e},_init:Qd}};z.memo=function(e,n){return{$$typeof:Ed,type:e,compare:n===void 0?null:n}};z.startTransition=function(e){var n=Er.transition;Er.transition={};try{e()}finally{Er.transition=n}};z.unstable_act=sl;z.useCallback=function(e,n){return pe.current.useCallback(e,n)};z.useContext=function(e){return pe.current.useContext(e)};z.useDebugValue=function(){};z.useDeferredValue=function(e){return pe.current.useDeferredValue(e)};z.useEffect=function(e,n){return pe.current.useEffect(e,n)};z.useId=function(){return pe.current.useId()};z.useImperativeHandle=function(e,n,t){return pe.current.useImperativeHandle(e,n,t)};z.useInsertionEffect=function(e,n){return pe.current.useInsertionEffect(e,n)};z.useLayoutEffect=function(e,n){return pe.current.useLayoutEffect(e,n)};z.useMemo=function(e,n){return pe.current.useMemo(e,n)};z.useReducer=function(e,n,t){return pe.current.useReducer(e,n,t)};z.useRef=function(e){return pe.current.useRef(e)};z.useState=function(e){return pe.current.useState(e)};z.useSyncExternalStore=function(e,n,t){return pe.current.useSyncExternalStore(e,n,t)};z.useTransition=function(){return pe.current.useTransition()};z.version="18.3.1";Zs.exports=z;var M=Zs.exports;const Fd=hd(M);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ud=M,zd=Symbol.for("react.element"),Id=Symbol.for("react.fragment"),Pd=Object.prototype.hasOwnProperty,Rd=Ud.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Md={key:!0,ref:!0,__self:!0,__source:!0};function ll(e,n,t){var r,a={},i=null,o=null;t!==void 0&&(i=""+t),n.key!==void 0&&(i=""+n.key),n.ref!==void 0&&(o=n.ref);for(r in n)Pd.call(n,r)&&!Md.hasOwnProperty(r)&&(a[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)a[r]===void 0&&(a[r]=n[r]);return{$$typeof:zd,type:e,key:i,ref:o,props:a,_owner:Rd.current}}oa.Fragment=Id;oa.jsx=ll;oa.jsxs=ll;Js.exports=oa;var f=Js.exports,cl={exports:{}},ke={},dl={exports:{}},pl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(B,T){var U=B.length;B.push(T);e:for(;0<U;){var W=U-1>>>1,J=B[W];if(0<a(J,T))B[W]=T,B[U]=J,U=W;else break e}}function t(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var T=B[0],U=B.pop();if(U!==T){B[0]=U;e:for(var W=0,J=B.length,rr=J>>>1;W<rr;){var kn=2*(W+1)-1,Aa=B[kn],An=kn+1,ar=B[An];if(0>a(Aa,U))An<J&&0>a(ar,Aa)?(B[W]=ar,B[An]=U,W=An):(B[W]=Aa,B[kn]=U,W=kn);else if(An<J&&0>a(ar,U))B[W]=ar,B[An]=U,W=An;else break e}}return T}function a(B,T){var U=B.sortIndex-T.sortIndex;return U!==0?U:B.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,l=o.now();e.unstable_now=function(){return o.now()-l}}var s=[],p=[],m=1,h=null,g=3,k=!1,A=!1,C=!1,P=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function u(B){for(var T=t(p);T!==null;){if(T.callback===null)r(p);else if(T.startTime<=B)r(p),T.sortIndex=T.expirationTime,n(s,T);else break;T=t(p)}}function v(B){if(C=!1,u(B),!A)if(t(s)!==null)A=!0,Vn(E);else{var T=t(p);T!==null&&Ce(v,T.startTime-B)}}function E(B,T){A=!1,C&&(C=!1,c(Q),Q=-1),k=!0;var U=g;try{for(u(T),h=t(s);h!==null&&(!(h.expirationTime>T)||B&&!F());){var W=h.callback;if(typeof W=="function"){h.callback=null,g=h.priorityLevel;var J=W(h.expirationTime<=T);T=e.unstable_now(),typeof J=="function"?h.callback=J:h===t(s)&&r(s),u(T)}else r(s);h=t(s)}if(h!==null)var rr=!0;else{var kn=t(p);kn!==null&&Ce(v,kn.startTime-T),rr=!1}return rr}finally{h=null,g=U,k=!1}}var w=!1,L=null,Q=-1,x=5,y=-1;function F(){return!(e.unstable_now()-y<x)}function Ee(){if(L!==null){var B=e.unstable_now();y=B;var T=!0;try{T=L(!0,B)}finally{T?D():(w=!1,L=null)}}else w=!1}var D;if(typeof d=="function")D=function(){d(Ee)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,ka=ae.port2;ae.port1.onmessage=Ee,D=function(){ka.postMessage(null)}}else D=function(){P(Ee,0)};function Vn(B){L=B,w||(w=!0,D())}function Ce(B,T){Q=P(function(){B(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(B){B.callback=null},e.unstable_continueExecution=function(){A||k||(A=!0,Vn(E))},e.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):x=0<B?Math.floor(1e3/B):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_getFirstCallbackNode=function(){return t(s)},e.unstable_next=function(B){switch(g){case 1:case 2:case 3:var T=3;break;default:T=g}var U=g;g=T;try{return B()}finally{g=U}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(B,T){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var U=g;g=B;try{return T()}finally{g=U}},e.unstable_scheduleCallback=function(B,T,U){var W=e.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?W+U:W):U=W,B){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=U+J,B={id:m++,callback:T,priorityLevel:B,startTime:U,expirationTime:J,sortIndex:-1},U>W?(B.sortIndex=U,n(p,B),t(s)===null&&B===t(p)&&(C?(c(Q),Q=-1):C=!0,Ce(v,U-W))):(B.sortIndex=J,n(s,B),A||k||(A=!0,Vn(E))),B},e.unstable_shouldYield=F,e.unstable_wrapCallback=function(B){var T=g;return function(){var U=g;g=T;try{return B.apply(this,arguments)}finally{g=U}}}})(pl);dl.exports=pl;var Vd=dl.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _d=M,we=Vd;function b(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ul=new Set,Pt={};function Rn(e,n){at(e,n),at(e+"Capture",n)}function at(e,n){for(Pt[e]=n,e=0;e<n.length;e++)ul.add(n[e])}var Ge=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ja=Object.prototype.hasOwnProperty,Od=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,No={},Ko={};function qd(e){return Ja.call(Ko,e)?!0:Ja.call(No,e)?!1:Od.test(e)?Ko[e]=!0:(No[e]=!0,!1)}function Dd(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Nd(e,n,t,r){if(n===null||typeof n>"u"||Dd(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function ue(e,n,t,r,a,i,o){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=i,this.removeEmptyString=o}var re={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){re[e]=new ue(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];re[n]=new ue(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){re[e]=new ue(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){re[e]=new ue(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){re[e]=new ue(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){re[e]=new ue(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){re[e]=new ue(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){re[e]=new ue(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){re[e]=new ue(e,5,!1,e.toLowerCase(),null,!1,!1)});var $i=/[\-:]([a-z])/g;function Gi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace($i,Gi);re[n]=new ue(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace($i,Gi);re[n]=new ue(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace($i,Gi);re[n]=new ue(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){re[e]=new ue(e,1,!1,e.toLowerCase(),null,!1,!1)});re.xlinkHref=new ue("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){re[e]=new ue(e,1,!1,e.toLowerCase(),null,!0,!0)});function Yi(e,n,t,r){var a=re.hasOwnProperty(n)?re[n]:null;(a!==null?a.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Nd(n,t,a,r)&&(t=null),r||a===null?qd(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):a.mustUseProperty?e[a.propertyName]=t===null?a.type===3?!1:"":t:(n=a.attributeName,r=a.attributeNamespace,t===null?e.removeAttribute(n):(a=a.type,t=a===3||a===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var en=_d.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,or=Symbol.for("react.element"),On=Symbol.for("react.portal"),qn=Symbol.for("react.fragment"),Ji=Symbol.for("react.strict_mode"),Za=Symbol.for("react.profiler"),fl=Symbol.for("react.provider"),gl=Symbol.for("react.context"),Zi=Symbol.for("react.forward_ref"),ei=Symbol.for("react.suspense"),ni=Symbol.for("react.suspense_list"),eo=Symbol.for("react.memo"),tn=Symbol.for("react.lazy"),hl=Symbol.for("react.offscreen"),Ho=Symbol.iterator;function gt(e){return e===null||typeof e!="object"?null:(e=Ho&&e[Ho]||e["@@iterator"],typeof e=="function"?e:null)}var H=Object.assign,Ca;function kt(e){if(Ca===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Ca=n&&n[1]||""}return`
`+Ca+e}var Ba=!1;function Sa(e,n){if(!e||Ba)return"";Ba=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(p){var r=p}Reflect.construct(e,[],n)}else{try{n.call()}catch(p){r=p}e.call(n.prototype)}else{try{throw Error()}catch(p){r=p}e()}}catch(p){if(p&&r&&typeof p.stack=="string"){for(var a=p.stack.split(`
`),i=r.stack.split(`
`),o=a.length-1,l=i.length-1;1<=o&&0<=l&&a[o]!==i[l];)l--;for(;1<=o&&0<=l;o--,l--)if(a[o]!==i[l]){if(o!==1||l!==1)do if(o--,l--,0>l||a[o]!==i[l]){var s=`
`+a[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=l);break}}}finally{Ba=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?kt(e):""}function Kd(e){switch(e.tag){case 5:return kt(e.type);case 16:return kt("Lazy");case 13:return kt("Suspense");case 19:return kt("SuspenseList");case 0:case 2:case 15:return e=Sa(e.type,!1),e;case 11:return e=Sa(e.type.render,!1),e;case 1:return e=Sa(e.type,!0),e;default:return""}}function ti(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case qn:return"Fragment";case On:return"Portal";case Za:return"Profiler";case Ji:return"StrictMode";case ei:return"Suspense";case ni:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case gl:return(e.displayName||"Context")+".Consumer";case fl:return(e._context.displayName||"Context")+".Provider";case Zi:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case eo:return n=e.displayName||null,n!==null?n:ti(e.type)||"Memo";case tn:n=e._payload,e=e._init;try{return ti(e(n))}catch{}}return null}function Hd(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ti(n);case 8:return n===Ji?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function vn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ml(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Xd(e){var n=ml(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var a=t.get,i=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return a.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function sr(e){e._valueTracker||(e._valueTracker=Xd(e))}function vl(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ml(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Rr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ri(e,n){var t=n.checked;return H({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Xo(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=vn(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function xl(e,n){n=n.checked,n!=null&&Yi(e,"checked",n,!1)}function ai(e,n){xl(e,n);var t=vn(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?ii(e,n.type,t):n.hasOwnProperty("defaultValue")&&ii(e,n.type,vn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Wo(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function ii(e,n,t){(n!=="number"||Rr(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var At=Array.isArray;function Jn(e,n,t,r){if(e=e.options,n){n={};for(var a=0;a<t.length;a++)n["$"+t[a]]=!0;for(t=0;t<e.length;t++)a=n.hasOwnProperty("$"+e[t].value),e[t].selected!==a&&(e[t].selected=a),a&&r&&(e[t].defaultSelected=!0)}else{for(t=""+vn(t),n=null,a=0;a<e.length;a++){if(e[a].value===t){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}n!==null||e[a].disabled||(n=e[a])}n!==null&&(n.selected=!0)}}function oi(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(b(91));return H({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function jo(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(b(92));if(At(t)){if(1<t.length)throw Error(b(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:vn(t)}}function bl(e,n){var t=vn(n.value),r=vn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function $o(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function yl(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function si(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?yl(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var lr,wl=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,a){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,a)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(lr=lr||document.createElement("div"),lr.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=lr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Rt(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Bt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Wd=["Webkit","ms","Moz","O"];Object.keys(Bt).forEach(function(e){Wd.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Bt[n]=Bt[e]})});function kl(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Bt.hasOwnProperty(e)&&Bt[e]?(""+n).trim():n+"px"}function Al(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,a=kl(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,a):e[t]=a}}var jd=H({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function li(e,n){if(n){if(jd[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(b(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(b(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(b(61))}if(n.style!=null&&typeof n.style!="object")throw Error(b(62))}}function ci(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var di=null;function no(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pi=null,Zn=null,et=null;function Go(e){if(e=nr(e)){if(typeof pi!="function")throw Error(b(280));var n=e.stateNode;n&&(n=pa(n),pi(e.stateNode,e.type,n))}}function El(e){Zn?et?et.push(e):et=[e]:Zn=e}function Cl(){if(Zn){var e=Zn,n=et;if(et=Zn=null,Go(e),n)for(e=0;e<n.length;e++)Go(n[e])}}function Bl(e,n){return e(n)}function Sl(){}var La=!1;function Ll(e,n,t){if(La)return e(n,t);La=!0;try{return Bl(e,n,t)}finally{La=!1,(Zn!==null||et!==null)&&(Sl(),Cl())}}function Mt(e,n){var t=e.stateNode;if(t===null)return null;var r=pa(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(b(231,n,typeof t));return t}var ui=!1;if(Ge)try{var ht={};Object.defineProperty(ht,"passive",{get:function(){ui=!0}}),window.addEventListener("test",ht,ht),window.removeEventListener("test",ht,ht)}catch{ui=!1}function $d(e,n,t,r,a,i,o,l,s){var p=Array.prototype.slice.call(arguments,3);try{n.apply(t,p)}catch(m){this.onError(m)}}var St=!1,Mr=null,Vr=!1,fi=null,Gd={onError:function(e){St=!0,Mr=e}};function Yd(e,n,t,r,a,i,o,l,s){St=!1,Mr=null,$d.apply(Gd,arguments)}function Jd(e,n,t,r,a,i,o,l,s){if(Yd.apply(this,arguments),St){if(St){var p=Mr;St=!1,Mr=null}else throw Error(b(198));Vr||(Vr=!0,fi=p)}}function Mn(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function Ql(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Yo(e){if(Mn(e)!==e)throw Error(b(188))}function Zd(e){var n=e.alternate;if(!n){if(n=Mn(e),n===null)throw Error(b(188));return n!==e?null:e}for(var t=e,r=n;;){var a=t.return;if(a===null)break;var i=a.alternate;if(i===null){if(r=a.return,r!==null){t=r;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===t)return Yo(a),e;if(i===r)return Yo(a),n;i=i.sibling}throw Error(b(188))}if(t.return!==r.return)t=a,r=i;else{for(var o=!1,l=a.child;l;){if(l===t){o=!0,t=a,r=i;break}if(l===r){o=!0,r=a,t=i;break}l=l.sibling}if(!o){for(l=i.child;l;){if(l===t){o=!0,t=i,r=a;break}if(l===r){o=!0,r=i,t=a;break}l=l.sibling}if(!o)throw Error(b(189))}}if(t.alternate!==r)throw Error(b(190))}if(t.tag!==3)throw Error(b(188));return t.stateNode.current===t?e:n}function Tl(e){return e=Zd(e),e!==null?Fl(e):null}function Fl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Fl(e);if(n!==null)return n;e=e.sibling}return null}var Ul=we.unstable_scheduleCallback,Jo=we.unstable_cancelCallback,ep=we.unstable_shouldYield,np=we.unstable_requestPaint,j=we.unstable_now,tp=we.unstable_getCurrentPriorityLevel,to=we.unstable_ImmediatePriority,zl=we.unstable_UserBlockingPriority,_r=we.unstable_NormalPriority,rp=we.unstable_LowPriority,Il=we.unstable_IdlePriority,sa=null,Ne=null;function ap(e){if(Ne&&typeof Ne.onCommitFiberRoot=="function")try{Ne.onCommitFiberRoot(sa,e,void 0,(e.current.flags&128)===128)}catch{}}var Re=Math.clz32?Math.clz32:sp,ip=Math.log,op=Math.LN2;function sp(e){return e>>>=0,e===0?32:31-(ip(e)/op|0)|0}var cr=64,dr=4194304;function Et(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Or(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,a=e.suspendedLanes,i=e.pingedLanes,o=t&268435455;if(o!==0){var l=o&~a;l!==0?r=Et(l):(i&=o,i!==0&&(r=Et(i)))}else o=t&~a,o!==0?r=Et(o):i!==0&&(r=Et(i));if(r===0)return 0;if(n!==0&&n!==r&&!(n&a)&&(a=r&-r,i=n&-n,a>=i||a===16&&(i&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-Re(n),a=1<<t,r|=e[t],n&=~a;return r}function lp(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cp(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Re(i),l=1<<o,s=a[o];s===-1?(!(l&t)||l&r)&&(a[o]=lp(l,n)):s<=n&&(e.expiredLanes|=l),i&=~l}}function gi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Pl(){var e=cr;return cr<<=1,!(cr&4194240)&&(cr=64),e}function Qa(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Zt(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Re(n),e[n]=t}function dp(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var a=31-Re(t),i=1<<a;n[a]=0,r[a]=-1,e[a]=-1,t&=~i}}function ro(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-Re(t),a=1<<r;a&n|e[r]&n&&(e[r]|=n),t&=~a}}var R=0;function Rl(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ml,ao,Vl,_l,Ol,hi=!1,pr=[],cn=null,dn=null,pn=null,Vt=new Map,_t=new Map,an=[],pp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Zo(e,n){switch(e){case"focusin":case"focusout":cn=null;break;case"dragenter":case"dragleave":dn=null;break;case"mouseover":case"mouseout":pn=null;break;case"pointerover":case"pointerout":Vt.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":_t.delete(n.pointerId)}}function mt(e,n,t,r,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[a]},n!==null&&(n=nr(n),n!==null&&ao(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,a!==null&&n.indexOf(a)===-1&&n.push(a),e)}function up(e,n,t,r,a){switch(n){case"focusin":return cn=mt(cn,e,n,t,r,a),!0;case"dragenter":return dn=mt(dn,e,n,t,r,a),!0;case"mouseover":return pn=mt(pn,e,n,t,r,a),!0;case"pointerover":var i=a.pointerId;return Vt.set(i,mt(Vt.get(i)||null,e,n,t,r,a)),!0;case"gotpointercapture":return i=a.pointerId,_t.set(i,mt(_t.get(i)||null,e,n,t,r,a)),!0}return!1}function ql(e){var n=Bn(e.target);if(n!==null){var t=Mn(n);if(t!==null){if(n=t.tag,n===13){if(n=Ql(t),n!==null){e.blockedOn=n,Ol(e.priority,function(){Vl(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Cr(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=mi(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);di=r,t.target.dispatchEvent(r),di=null}else return n=nr(t),n!==null&&ao(n),e.blockedOn=t,!1;n.shift()}return!0}function es(e,n,t){Cr(e)&&t.delete(n)}function fp(){hi=!1,cn!==null&&Cr(cn)&&(cn=null),dn!==null&&Cr(dn)&&(dn=null),pn!==null&&Cr(pn)&&(pn=null),Vt.forEach(es),_t.forEach(es)}function vt(e,n){e.blockedOn===n&&(e.blockedOn=null,hi||(hi=!0,we.unstable_scheduleCallback(we.unstable_NormalPriority,fp)))}function Ot(e){function n(a){return vt(a,e)}if(0<pr.length){vt(pr[0],e);for(var t=1;t<pr.length;t++){var r=pr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(cn!==null&&vt(cn,e),dn!==null&&vt(dn,e),pn!==null&&vt(pn,e),Vt.forEach(n),_t.forEach(n),t=0;t<an.length;t++)r=an[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<an.length&&(t=an[0],t.blockedOn===null);)ql(t),t.blockedOn===null&&an.shift()}var nt=en.ReactCurrentBatchConfig,qr=!0;function gp(e,n,t,r){var a=R,i=nt.transition;nt.transition=null;try{R=1,io(e,n,t,r)}finally{R=a,nt.transition=i}}function hp(e,n,t,r){var a=R,i=nt.transition;nt.transition=null;try{R=4,io(e,n,t,r)}finally{R=a,nt.transition=i}}function io(e,n,t,r){if(qr){var a=mi(e,n,t,r);if(a===null)_a(e,n,r,Dr,t),Zo(e,r);else if(up(a,e,n,t,r))r.stopPropagation();else if(Zo(e,r),n&4&&-1<pp.indexOf(e)){for(;a!==null;){var i=nr(a);if(i!==null&&Ml(i),i=mi(e,n,t,r),i===null&&_a(e,n,r,Dr,t),i===a)break;a=i}a!==null&&r.stopPropagation()}else _a(e,n,r,null,t)}}var Dr=null;function mi(e,n,t,r){if(Dr=null,e=no(r),e=Bn(e),e!==null)if(n=Mn(e),n===null)e=null;else if(t=n.tag,t===13){if(e=Ql(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Dr=e,null}function Dl(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(tp()){case to:return 1;case zl:return 4;case _r:case rp:return 16;case Il:return 536870912;default:return 16}default:return 16}}var sn=null,oo=null,Br=null;function Nl(){if(Br)return Br;var e,n=oo,t=n.length,r,a="value"in sn?sn.value:sn.textContent,i=a.length;for(e=0;e<t&&n[e]===a[e];e++);var o=t-e;for(r=1;r<=o&&n[t-r]===a[i-r];r++);return Br=a.slice(e,1<r?1-r:void 0)}function Sr(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ur(){return!0}function ns(){return!1}function Ae(e){function n(t,r,a,i,o){this._reactName=t,this._targetInst=a,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(t=e[l],this[l]=t?t(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ur:ns,this.isPropagationStopped=ns,this}return H(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ur)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ur)},persist:function(){},isPersistent:ur}),n}var ut={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},so=Ae(ut),er=H({},ut,{view:0,detail:0}),mp=Ae(er),Ta,Fa,xt,la=H({},er,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==xt&&(xt&&e.type==="mousemove"?(Ta=e.screenX-xt.screenX,Fa=e.screenY-xt.screenY):Fa=Ta=0,xt=e),Ta)},movementY:function(e){return"movementY"in e?e.movementY:Fa}}),ts=Ae(la),vp=H({},la,{dataTransfer:0}),xp=Ae(vp),bp=H({},er,{relatedTarget:0}),Ua=Ae(bp),yp=H({},ut,{animationName:0,elapsedTime:0,pseudoElement:0}),wp=Ae(yp),kp=H({},ut,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ap=Ae(kp),Ep=H({},ut,{data:0}),rs=Ae(Ep),Cp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Sp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Lp(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Sp[e])?!!n[e]:!1}function lo(){return Lp}var Qp=H({},er,{key:function(e){if(e.key){var n=Cp[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Sr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Bp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lo,charCode:function(e){return e.type==="keypress"?Sr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Sr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Tp=Ae(Qp),Fp=H({},la,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),as=Ae(Fp),Up=H({},er,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lo}),zp=Ae(Up),Ip=H({},ut,{propertyName:0,elapsedTime:0,pseudoElement:0}),Pp=Ae(Ip),Rp=H({},la,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Mp=Ae(Rp),Vp=[9,13,27,32],co=Ge&&"CompositionEvent"in window,Lt=null;Ge&&"documentMode"in document&&(Lt=document.documentMode);var _p=Ge&&"TextEvent"in window&&!Lt,Kl=Ge&&(!co||Lt&&8<Lt&&11>=Lt),is=" ",os=!1;function Hl(e,n){switch(e){case"keyup":return Vp.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Dn=!1;function Op(e,n){switch(e){case"compositionend":return Xl(n);case"keypress":return n.which!==32?null:(os=!0,is);case"textInput":return e=n.data,e===is&&os?null:e;default:return null}}function qp(e,n){if(Dn)return e==="compositionend"||!co&&Hl(e,n)?(e=Nl(),Br=oo=sn=null,Dn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Kl&&n.locale!=="ko"?null:n.data;default:return null}}var Dp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ss(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Dp[e.type]:n==="textarea"}function Wl(e,n,t,r){El(r),n=Nr(n,"onChange"),0<n.length&&(t=new so("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Qt=null,qt=null;function Np(e){ac(e,0)}function ca(e){var n=Hn(e);if(vl(n))return e}function Kp(e,n){if(e==="change")return n}var jl=!1;if(Ge){var za;if(Ge){var Ia="oninput"in document;if(!Ia){var ls=document.createElement("div");ls.setAttribute("oninput","return;"),Ia=typeof ls.oninput=="function"}za=Ia}else za=!1;jl=za&&(!document.documentMode||9<document.documentMode)}function cs(){Qt&&(Qt.detachEvent("onpropertychange",$l),qt=Qt=null)}function $l(e){if(e.propertyName==="value"&&ca(qt)){var n=[];Wl(n,qt,e,no(e)),Ll(Np,n)}}function Hp(e,n,t){e==="focusin"?(cs(),Qt=n,qt=t,Qt.attachEvent("onpropertychange",$l)):e==="focusout"&&cs()}function Xp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ca(qt)}function Wp(e,n){if(e==="click")return ca(n)}function jp(e,n){if(e==="input"||e==="change")return ca(n)}function $p(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ve=typeof Object.is=="function"?Object.is:$p;function Dt(e,n){if(Ve(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var a=t[r];if(!Ja.call(n,a)||!Ve(e[a],n[a]))return!1}return!0}function ds(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ps(e,n){var t=ds(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=ds(t)}}function Gl(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Gl(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Yl(){for(var e=window,n=Rr();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Rr(e.document)}return n}function po(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Gp(e){var n=Yl(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Gl(t.ownerDocument.documentElement,t)){if(r!==null&&po(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var a=t.textContent.length,i=Math.min(r.start,a);r=r.end===void 0?i:Math.min(r.end,a),!e.extend&&i>r&&(a=r,r=i,i=a),a=ps(t,i);var o=ps(t,r);a&&o&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(a.node,a.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Yp=Ge&&"documentMode"in document&&11>=document.documentMode,Nn=null,vi=null,Tt=null,xi=!1;function us(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;xi||Nn==null||Nn!==Rr(r)||(r=Nn,"selectionStart"in r&&po(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Tt&&Dt(Tt,r)||(Tt=r,r=Nr(vi,"onSelect"),0<r.length&&(n=new so("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Nn)))}function fr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Kn={animationend:fr("Animation","AnimationEnd"),animationiteration:fr("Animation","AnimationIteration"),animationstart:fr("Animation","AnimationStart"),transitionend:fr("Transition","TransitionEnd")},Pa={},Jl={};Ge&&(Jl=document.createElement("div").style,"AnimationEvent"in window||(delete Kn.animationend.animation,delete Kn.animationiteration.animation,delete Kn.animationstart.animation),"TransitionEvent"in window||delete Kn.transitionend.transition);function da(e){if(Pa[e])return Pa[e];if(!Kn[e])return e;var n=Kn[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Jl)return Pa[e]=n[t];return e}var Zl=da("animationend"),ec=da("animationiteration"),nc=da("animationstart"),tc=da("transitionend"),rc=new Map,fs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function bn(e,n){rc.set(e,n),Rn(n,[e])}for(var Ra=0;Ra<fs.length;Ra++){var Ma=fs[Ra],Jp=Ma.toLowerCase(),Zp=Ma[0].toUpperCase()+Ma.slice(1);bn(Jp,"on"+Zp)}bn(Zl,"onAnimationEnd");bn(ec,"onAnimationIteration");bn(nc,"onAnimationStart");bn("dblclick","onDoubleClick");bn("focusin","onFocus");bn("focusout","onBlur");bn(tc,"onTransitionEnd");at("onMouseEnter",["mouseout","mouseover"]);at("onMouseLeave",["mouseout","mouseover"]);at("onPointerEnter",["pointerout","pointerover"]);at("onPointerLeave",["pointerout","pointerover"]);Rn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Rn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Rn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Rn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Rn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Rn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ct="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),eu=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ct));function gs(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Jd(r,n,void 0,e),e.currentTarget=null}function ac(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],a=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var o=r.length-1;0<=o;o--){var l=r[o],s=l.instance,p=l.currentTarget;if(l=l.listener,s!==i&&a.isPropagationStopped())break e;gs(a,l,p),i=s}else for(o=0;o<r.length;o++){if(l=r[o],s=l.instance,p=l.currentTarget,l=l.listener,s!==i&&a.isPropagationStopped())break e;gs(a,l,p),i=s}}}if(Vr)throw e=fi,Vr=!1,fi=null,e}function _(e,n){var t=n[Ai];t===void 0&&(t=n[Ai]=new Set);var r=e+"__bubble";t.has(r)||(ic(n,e,2,!1),t.add(r))}function Va(e,n,t){var r=0;n&&(r|=4),ic(t,e,r,n)}var gr="_reactListening"+Math.random().toString(36).slice(2);function Nt(e){if(!e[gr]){e[gr]=!0,ul.forEach(function(t){t!=="selectionchange"&&(eu.has(t)||Va(t,!1,e),Va(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[gr]||(n[gr]=!0,Va("selectionchange",!1,n))}}function ic(e,n,t,r){switch(Dl(n)){case 1:var a=gp;break;case 4:a=hp;break;default:a=io}t=a.bind(null,n,t,e),a=void 0,!ui||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(n,t,{capture:!0,passive:a}):e.addEventListener(n,t,!0):a!==void 0?e.addEventListener(n,t,{passive:a}):e.addEventListener(n,t,!1)}function _a(e,n,t,r,a){var i=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var l=r.stateNode.containerInfo;if(l===a||l.nodeType===8&&l.parentNode===a)break;if(o===4)for(o=r.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===a||s.nodeType===8&&s.parentNode===a))return;o=o.return}for(;l!==null;){if(o=Bn(l),o===null)return;if(s=o.tag,s===5||s===6){r=i=o;continue e}l=l.parentNode}}r=r.return}Ll(function(){var p=i,m=no(t),h=[];e:{var g=rc.get(e);if(g!==void 0){var k=so,A=e;switch(e){case"keypress":if(Sr(t)===0)break e;case"keydown":case"keyup":k=Tp;break;case"focusin":A="focus",k=Ua;break;case"focusout":A="blur",k=Ua;break;case"beforeblur":case"afterblur":k=Ua;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=ts;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=xp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=zp;break;case Zl:case ec:case nc:k=wp;break;case tc:k=Pp;break;case"scroll":k=mp;break;case"wheel":k=Mp;break;case"copy":case"cut":case"paste":k=Ap;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=as}var C=(n&4)!==0,P=!C&&e==="scroll",c=C?g!==null?g+"Capture":null:g;C=[];for(var d=p,u;d!==null;){u=d;var v=u.stateNode;if(u.tag===5&&v!==null&&(u=v,c!==null&&(v=Mt(d,c),v!=null&&C.push(Kt(d,v,u)))),P)break;d=d.return}0<C.length&&(g=new k(g,A,null,t,m),h.push({event:g,listeners:C}))}}if(!(n&7)){e:{if(g=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",g&&t!==di&&(A=t.relatedTarget||t.fromElement)&&(Bn(A)||A[Ye]))break e;if((k||g)&&(g=m.window===m?m:(g=m.ownerDocument)?g.defaultView||g.parentWindow:window,k?(A=t.relatedTarget||t.toElement,k=p,A=A?Bn(A):null,A!==null&&(P=Mn(A),A!==P||A.tag!==5&&A.tag!==6)&&(A=null)):(k=null,A=p),k!==A)){if(C=ts,v="onMouseLeave",c="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(C=as,v="onPointerLeave",c="onPointerEnter",d="pointer"),P=k==null?g:Hn(k),u=A==null?g:Hn(A),g=new C(v,d+"leave",k,t,m),g.target=P,g.relatedTarget=u,v=null,Bn(m)===p&&(C=new C(c,d+"enter",A,t,m),C.target=u,C.relatedTarget=P,v=C),P=v,k&&A)n:{for(C=k,c=A,d=0,u=C;u;u=_n(u))d++;for(u=0,v=c;v;v=_n(v))u++;for(;0<d-u;)C=_n(C),d--;for(;0<u-d;)c=_n(c),u--;for(;d--;){if(C===c||c!==null&&C===c.alternate)break n;C=_n(C),c=_n(c)}C=null}else C=null;k!==null&&hs(h,g,k,C,!1),A!==null&&P!==null&&hs(h,P,A,C,!0)}}e:{if(g=p?Hn(p):window,k=g.nodeName&&g.nodeName.toLowerCase(),k==="select"||k==="input"&&g.type==="file")var E=Kp;else if(ss(g))if(jl)E=jp;else{E=Xp;var w=Hp}else(k=g.nodeName)&&k.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(E=Wp);if(E&&(E=E(e,p))){Wl(h,E,t,m);break e}w&&w(e,g,p),e==="focusout"&&(w=g._wrapperState)&&w.controlled&&g.type==="number"&&ii(g,"number",g.value)}switch(w=p?Hn(p):window,e){case"focusin":(ss(w)||w.contentEditable==="true")&&(Nn=w,vi=p,Tt=null);break;case"focusout":Tt=vi=Nn=null;break;case"mousedown":xi=!0;break;case"contextmenu":case"mouseup":case"dragend":xi=!1,us(h,t,m);break;case"selectionchange":if(Yp)break;case"keydown":case"keyup":us(h,t,m)}var L;if(co)e:{switch(e){case"compositionstart":var Q="onCompositionStart";break e;case"compositionend":Q="onCompositionEnd";break e;case"compositionupdate":Q="onCompositionUpdate";break e}Q=void 0}else Dn?Hl(e,t)&&(Q="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(Q="onCompositionStart");Q&&(Kl&&t.locale!=="ko"&&(Dn||Q!=="onCompositionStart"?Q==="onCompositionEnd"&&Dn&&(L=Nl()):(sn=m,oo="value"in sn?sn.value:sn.textContent,Dn=!0)),w=Nr(p,Q),0<w.length&&(Q=new rs(Q,e,null,t,m),h.push({event:Q,listeners:w}),L?Q.data=L:(L=Xl(t),L!==null&&(Q.data=L)))),(L=_p?Op(e,t):qp(e,t))&&(p=Nr(p,"onBeforeInput"),0<p.length&&(m=new rs("onBeforeInput","beforeinput",null,t,m),h.push({event:m,listeners:p}),m.data=L))}ac(h,n)})}function Kt(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Nr(e,n){for(var t=n+"Capture",r=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=Mt(e,t),i!=null&&r.unshift(Kt(e,i,a)),i=Mt(e,n),i!=null&&r.push(Kt(e,i,a))),e=e.return}return r}function _n(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function hs(e,n,t,r,a){for(var i=n._reactName,o=[];t!==null&&t!==r;){var l=t,s=l.alternate,p=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&p!==null&&(l=p,a?(s=Mt(t,i),s!=null&&o.unshift(Kt(t,s,l))):a||(s=Mt(t,i),s!=null&&o.push(Kt(t,s,l)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var nu=/\r\n?/g,tu=/\u0000|\uFFFD/g;function ms(e){return(typeof e=="string"?e:""+e).replace(nu,`
`).replace(tu,"")}function hr(e,n,t){if(n=ms(n),ms(e)!==n&&t)throw Error(b(425))}function Kr(){}var bi=null,yi=null;function wi(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ki=typeof setTimeout=="function"?setTimeout:void 0,ru=typeof clearTimeout=="function"?clearTimeout:void 0,vs=typeof Promise=="function"?Promise:void 0,au=typeof queueMicrotask=="function"?queueMicrotask:typeof vs<"u"?function(e){return vs.resolve(null).then(e).catch(iu)}:ki;function iu(e){setTimeout(function(){throw e})}function Oa(e,n){var t=n,r=0;do{var a=t.nextSibling;if(e.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(r===0){e.removeChild(a),Ot(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=a}while(t);Ot(n)}function un(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function xs(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var ft=Math.random().toString(36).slice(2),qe="__reactFiber$"+ft,Ht="__reactProps$"+ft,Ye="__reactContainer$"+ft,Ai="__reactEvents$"+ft,ou="__reactListeners$"+ft,su="__reactHandles$"+ft;function Bn(e){var n=e[qe];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Ye]||t[qe]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=xs(e);e!==null;){if(t=e[qe])return t;e=xs(e)}return n}e=t,t=e.parentNode}return null}function nr(e){return e=e[qe]||e[Ye],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Hn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(b(33))}function pa(e){return e[Ht]||null}var Ei=[],Xn=-1;function yn(e){return{current:e}}function O(e){0>Xn||(e.current=Ei[Xn],Ei[Xn]=null,Xn--)}function V(e,n){Xn++,Ei[Xn]=e.current,e.current=n}var xn={},le=yn(xn),he=yn(!1),Fn=xn;function it(e,n){var t=e.type.contextTypes;if(!t)return xn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in t)a[i]=n[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=a),a}function me(e){return e=e.childContextTypes,e!=null}function Hr(){O(he),O(le)}function bs(e,n,t){if(le.current!==xn)throw Error(b(168));V(le,n),V(he,t)}function oc(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var a in r)if(!(a in n))throw Error(b(108,Hd(e)||"Unknown",a));return H({},t,r)}function Xr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||xn,Fn=le.current,V(le,e),V(he,he.current),!0}function ys(e,n,t){var r=e.stateNode;if(!r)throw Error(b(169));t?(e=oc(e,n,Fn),r.__reactInternalMemoizedMergedChildContext=e,O(he),O(le),V(le,e)):O(he),V(he,t)}var Xe=null,ua=!1,qa=!1;function sc(e){Xe===null?Xe=[e]:Xe.push(e)}function lu(e){ua=!0,sc(e)}function wn(){if(!qa&&Xe!==null){qa=!0;var e=0,n=R;try{var t=Xe;for(R=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Xe=null,ua=!1}catch(a){throw Xe!==null&&(Xe=Xe.slice(e+1)),Ul(to,wn),a}finally{R=n,qa=!1}}return null}var Wn=[],jn=0,Wr=null,jr=0,Be=[],Se=0,Un=null,We=1,je="";function En(e,n){Wn[jn++]=jr,Wn[jn++]=Wr,Wr=e,jr=n}function lc(e,n,t){Be[Se++]=We,Be[Se++]=je,Be[Se++]=Un,Un=e;var r=We;e=je;var a=32-Re(r)-1;r&=~(1<<a),t+=1;var i=32-Re(n)+a;if(30<i){var o=a-a%5;i=(r&(1<<o)-1).toString(32),r>>=o,a-=o,We=1<<32-Re(n)+a|t<<a|r,je=i+e}else We=1<<i|t<<a|r,je=e}function uo(e){e.return!==null&&(En(e,1),lc(e,1,0))}function fo(e){for(;e===Wr;)Wr=Wn[--jn],Wn[jn]=null,jr=Wn[--jn],Wn[jn]=null;for(;e===Un;)Un=Be[--Se],Be[Se]=null,je=Be[--Se],Be[Se]=null,We=Be[--Se],Be[Se]=null}var ye=null,be=null,q=!1,Pe=null;function cc(e,n){var t=Le(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function ws(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,ye=e,be=un(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,ye=e,be=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=Un!==null?{id:We,overflow:je}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Le(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,ye=e,be=null,!0):!1;default:return!1}}function Ci(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Bi(e){if(q){var n=be;if(n){var t=n;if(!ws(e,n)){if(Ci(e))throw Error(b(418));n=un(t.nextSibling);var r=ye;n&&ws(e,n)?cc(r,t):(e.flags=e.flags&-4097|2,q=!1,ye=e)}}else{if(Ci(e))throw Error(b(418));e.flags=e.flags&-4097|2,q=!1,ye=e}}}function ks(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ye=e}function mr(e){if(e!==ye)return!1;if(!q)return ks(e),q=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!wi(e.type,e.memoizedProps)),n&&(n=be)){if(Ci(e))throw dc(),Error(b(418));for(;n;)cc(e,n),n=un(n.nextSibling)}if(ks(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(b(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){be=un(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}be=null}}else be=ye?un(e.stateNode.nextSibling):null;return!0}function dc(){for(var e=be;e;)e=un(e.nextSibling)}function ot(){be=ye=null,q=!1}function go(e){Pe===null?Pe=[e]:Pe.push(e)}var cu=en.ReactCurrentBatchConfig;function bt(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(b(309));var r=t.stateNode}if(!r)throw Error(b(147,e));var a=r,i=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===i?n.ref:(n=function(o){var l=a.refs;o===null?delete l[i]:l[i]=o},n._stringRef=i,n)}if(typeof e!="string")throw Error(b(284));if(!t._owner)throw Error(b(290,e))}return e}function vr(e,n){throw e=Object.prototype.toString.call(n),Error(b(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function As(e){var n=e._init;return n(e._payload)}function pc(e){function n(c,d){if(e){var u=c.deletions;u===null?(c.deletions=[d],c.flags|=16):u.push(d)}}function t(c,d){if(!e)return null;for(;d!==null;)n(c,d),d=d.sibling;return null}function r(c,d){for(c=new Map;d!==null;)d.key!==null?c.set(d.key,d):c.set(d.index,d),d=d.sibling;return c}function a(c,d){return c=mn(c,d),c.index=0,c.sibling=null,c}function i(c,d,u){return c.index=u,e?(u=c.alternate,u!==null?(u=u.index,u<d?(c.flags|=2,d):u):(c.flags|=2,d)):(c.flags|=1048576,d)}function o(c){return e&&c.alternate===null&&(c.flags|=2),c}function l(c,d,u,v){return d===null||d.tag!==6?(d=ja(u,c.mode,v),d.return=c,d):(d=a(d,u),d.return=c,d)}function s(c,d,u,v){var E=u.type;return E===qn?m(c,d,u.props.children,v,u.key):d!==null&&(d.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===tn&&As(E)===d.type)?(v=a(d,u.props),v.ref=bt(c,d,u),v.return=c,v):(v=Ir(u.type,u.key,u.props,null,c.mode,v),v.ref=bt(c,d,u),v.return=c,v)}function p(c,d,u,v){return d===null||d.tag!==4||d.stateNode.containerInfo!==u.containerInfo||d.stateNode.implementation!==u.implementation?(d=$a(u,c.mode,v),d.return=c,d):(d=a(d,u.children||[]),d.return=c,d)}function m(c,d,u,v,E){return d===null||d.tag!==7?(d=Tn(u,c.mode,v,E),d.return=c,d):(d=a(d,u),d.return=c,d)}function h(c,d,u){if(typeof d=="string"&&d!==""||typeof d=="number")return d=ja(""+d,c.mode,u),d.return=c,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case or:return u=Ir(d.type,d.key,d.props,null,c.mode,u),u.ref=bt(c,null,d),u.return=c,u;case On:return d=$a(d,c.mode,u),d.return=c,d;case tn:var v=d._init;return h(c,v(d._payload),u)}if(At(d)||gt(d))return d=Tn(d,c.mode,u,null),d.return=c,d;vr(c,d)}return null}function g(c,d,u,v){var E=d!==null?d.key:null;if(typeof u=="string"&&u!==""||typeof u=="number")return E!==null?null:l(c,d,""+u,v);if(typeof u=="object"&&u!==null){switch(u.$$typeof){case or:return u.key===E?s(c,d,u,v):null;case On:return u.key===E?p(c,d,u,v):null;case tn:return E=u._init,g(c,d,E(u._payload),v)}if(At(u)||gt(u))return E!==null?null:m(c,d,u,v,null);vr(c,u)}return null}function k(c,d,u,v,E){if(typeof v=="string"&&v!==""||typeof v=="number")return c=c.get(u)||null,l(d,c,""+v,E);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case or:return c=c.get(v.key===null?u:v.key)||null,s(d,c,v,E);case On:return c=c.get(v.key===null?u:v.key)||null,p(d,c,v,E);case tn:var w=v._init;return k(c,d,u,w(v._payload),E)}if(At(v)||gt(v))return c=c.get(u)||null,m(d,c,v,E,null);vr(d,v)}return null}function A(c,d,u,v){for(var E=null,w=null,L=d,Q=d=0,x=null;L!==null&&Q<u.length;Q++){L.index>Q?(x=L,L=null):x=L.sibling;var y=g(c,L,u[Q],v);if(y===null){L===null&&(L=x);break}e&&L&&y.alternate===null&&n(c,L),d=i(y,d,Q),w===null?E=y:w.sibling=y,w=y,L=x}if(Q===u.length)return t(c,L),q&&En(c,Q),E;if(L===null){for(;Q<u.length;Q++)L=h(c,u[Q],v),L!==null&&(d=i(L,d,Q),w===null?E=L:w.sibling=L,w=L);return q&&En(c,Q),E}for(L=r(c,L);Q<u.length;Q++)x=k(L,c,Q,u[Q],v),x!==null&&(e&&x.alternate!==null&&L.delete(x.key===null?Q:x.key),d=i(x,d,Q),w===null?E=x:w.sibling=x,w=x);return e&&L.forEach(function(F){return n(c,F)}),q&&En(c,Q),E}function C(c,d,u,v){var E=gt(u);if(typeof E!="function")throw Error(b(150));if(u=E.call(u),u==null)throw Error(b(151));for(var w=E=null,L=d,Q=d=0,x=null,y=u.next();L!==null&&!y.done;Q++,y=u.next()){L.index>Q?(x=L,L=null):x=L.sibling;var F=g(c,L,y.value,v);if(F===null){L===null&&(L=x);break}e&&L&&F.alternate===null&&n(c,L),d=i(F,d,Q),w===null?E=F:w.sibling=F,w=F,L=x}if(y.done)return t(c,L),q&&En(c,Q),E;if(L===null){for(;!y.done;Q++,y=u.next())y=h(c,y.value,v),y!==null&&(d=i(y,d,Q),w===null?E=y:w.sibling=y,w=y);return q&&En(c,Q),E}for(L=r(c,L);!y.done;Q++,y=u.next())y=k(L,c,Q,y.value,v),y!==null&&(e&&y.alternate!==null&&L.delete(y.key===null?Q:y.key),d=i(y,d,Q),w===null?E=y:w.sibling=y,w=y);return e&&L.forEach(function(Ee){return n(c,Ee)}),q&&En(c,Q),E}function P(c,d,u,v){if(typeof u=="object"&&u!==null&&u.type===qn&&u.key===null&&(u=u.props.children),typeof u=="object"&&u!==null){switch(u.$$typeof){case or:e:{for(var E=u.key,w=d;w!==null;){if(w.key===E){if(E=u.type,E===qn){if(w.tag===7){t(c,w.sibling),d=a(w,u.props.children),d.return=c,c=d;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===tn&&As(E)===w.type){t(c,w.sibling),d=a(w,u.props),d.ref=bt(c,w,u),d.return=c,c=d;break e}t(c,w);break}else n(c,w);w=w.sibling}u.type===qn?(d=Tn(u.props.children,c.mode,v,u.key),d.return=c,c=d):(v=Ir(u.type,u.key,u.props,null,c.mode,v),v.ref=bt(c,d,u),v.return=c,c=v)}return o(c);case On:e:{for(w=u.key;d!==null;){if(d.key===w)if(d.tag===4&&d.stateNode.containerInfo===u.containerInfo&&d.stateNode.implementation===u.implementation){t(c,d.sibling),d=a(d,u.children||[]),d.return=c,c=d;break e}else{t(c,d);break}else n(c,d);d=d.sibling}d=$a(u,c.mode,v),d.return=c,c=d}return o(c);case tn:return w=u._init,P(c,d,w(u._payload),v)}if(At(u))return A(c,d,u,v);if(gt(u))return C(c,d,u,v);vr(c,u)}return typeof u=="string"&&u!==""||typeof u=="number"?(u=""+u,d!==null&&d.tag===6?(t(c,d.sibling),d=a(d,u),d.return=c,c=d):(t(c,d),d=ja(u,c.mode,v),d.return=c,c=d),o(c)):t(c,d)}return P}var st=pc(!0),uc=pc(!1),$r=yn(null),Gr=null,$n=null,ho=null;function mo(){ho=$n=Gr=null}function vo(e){var n=$r.current;O($r),e._currentValue=n}function Si(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function tt(e,n){Gr=e,ho=$n=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(ge=!0),e.firstContext=null)}function Te(e){var n=e._currentValue;if(ho!==e)if(e={context:e,memoizedValue:n,next:null},$n===null){if(Gr===null)throw Error(b(308));$n=e,Gr.dependencies={lanes:0,firstContext:e}}else $n=$n.next=e;return n}var Sn=null;function xo(e){Sn===null?Sn=[e]:Sn.push(e)}function fc(e,n,t,r){var a=n.interleaved;return a===null?(t.next=t,xo(n)):(t.next=a.next,a.next=t),n.interleaved=t,Je(e,r)}function Je(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var rn=!1;function bo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function gc(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function $e(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function fn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,I&2){var a=r.pending;return a===null?n.next=n:(n.next=a.next,a.next=n),r.pending=n,Je(e,t)}return a=r.interleaved,a===null?(n.next=n,xo(r)):(n.next=a.next,a.next=n),r.interleaved=n,Je(e,t)}function Lr(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,ro(e,t)}}function Es(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var a=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};i===null?a=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?a=i=n:i=i.next=n}else a=i=n;t={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Yr(e,n,t,r){var a=e.updateQueue;rn=!1;var i=a.firstBaseUpdate,o=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var s=l,p=s.next;s.next=null,o===null?i=p:o.next=p,o=s;var m=e.alternate;m!==null&&(m=m.updateQueue,l=m.lastBaseUpdate,l!==o&&(l===null?m.firstBaseUpdate=p:l.next=p,m.lastBaseUpdate=s))}if(i!==null){var h=a.baseState;o=0,m=p=s=null,l=i;do{var g=l.lane,k=l.eventTime;if((r&g)===g){m!==null&&(m=m.next={eventTime:k,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var A=e,C=l;switch(g=n,k=t,C.tag){case 1:if(A=C.payload,typeof A=="function"){h=A.call(k,h,g);break e}h=A;break e;case 3:A.flags=A.flags&-65537|128;case 0:if(A=C.payload,g=typeof A=="function"?A.call(k,h,g):A,g==null)break e;h=H({},h,g);break e;case 2:rn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,g=a.effects,g===null?a.effects=[l]:g.push(l))}else k={eventTime:k,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},m===null?(p=m=k,s=h):m=m.next=k,o|=g;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;g=l,l=g.next,g.next=null,a.lastBaseUpdate=g,a.shared.pending=null}}while(!0);if(m===null&&(s=h),a.baseState=s,a.firstBaseUpdate=p,a.lastBaseUpdate=m,n=a.shared.interleaved,n!==null){a=n;do o|=a.lane,a=a.next;while(a!==n)}else i===null&&(a.shared.lanes=0);In|=o,e.lanes=o,e.memoizedState=h}}function Cs(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],a=r.callback;if(a!==null){if(r.callback=null,r=t,typeof a!="function")throw Error(b(191,a));a.call(r)}}}var tr={},Ke=yn(tr),Xt=yn(tr),Wt=yn(tr);function Ln(e){if(e===tr)throw Error(b(174));return e}function yo(e,n){switch(V(Wt,n),V(Xt,e),V(Ke,tr),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:si(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=si(n,e)}O(Ke),V(Ke,n)}function lt(){O(Ke),O(Xt),O(Wt)}function hc(e){Ln(Wt.current);var n=Ln(Ke.current),t=si(n,e.type);n!==t&&(V(Xt,e),V(Ke,t))}function wo(e){Xt.current===e&&(O(Ke),O(Xt))}var N=yn(0);function Jr(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Da=[];function ko(){for(var e=0;e<Da.length;e++)Da[e]._workInProgressVersionPrimary=null;Da.length=0}var Qr=en.ReactCurrentDispatcher,Na=en.ReactCurrentBatchConfig,zn=0,K=null,G=null,Z=null,Zr=!1,Ft=!1,jt=0,du=0;function ie(){throw Error(b(321))}function Ao(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Ve(e[t],n[t]))return!1;return!0}function Eo(e,n,t,r,a,i){if(zn=i,K=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Qr.current=e===null||e.memoizedState===null?gu:hu,e=t(r,a),Ft){i=0;do{if(Ft=!1,jt=0,25<=i)throw Error(b(301));i+=1,Z=G=null,n.updateQueue=null,Qr.current=mu,e=t(r,a)}while(Ft)}if(Qr.current=ea,n=G!==null&&G.next!==null,zn=0,Z=G=K=null,Zr=!1,n)throw Error(b(300));return e}function Co(){var e=jt!==0;return jt=0,e}function Oe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Z===null?K.memoizedState=Z=e:Z=Z.next=e,Z}function Fe(){if(G===null){var e=K.alternate;e=e!==null?e.memoizedState:null}else e=G.next;var n=Z===null?K.memoizedState:Z.next;if(n!==null)Z=n,G=e;else{if(e===null)throw Error(b(310));G=e,e={memoizedState:G.memoizedState,baseState:G.baseState,baseQueue:G.baseQueue,queue:G.queue,next:null},Z===null?K.memoizedState=Z=e:Z=Z.next=e}return Z}function $t(e,n){return typeof n=="function"?n(e):n}function Ka(e){var n=Fe(),t=n.queue;if(t===null)throw Error(b(311));t.lastRenderedReducer=e;var r=G,a=r.baseQueue,i=t.pending;if(i!==null){if(a!==null){var o=a.next;a.next=i.next,i.next=o}r.baseQueue=a=i,t.pending=null}if(a!==null){i=a.next,r=r.baseState;var l=o=null,s=null,p=i;do{var m=p.lane;if((zn&m)===m)s!==null&&(s=s.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),r=p.hasEagerState?p.eagerState:e(r,p.action);else{var h={lane:m,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};s===null?(l=s=h,o=r):s=s.next=h,K.lanes|=m,In|=m}p=p.next}while(p!==null&&p!==i);s===null?o=r:s.next=l,Ve(r,n.memoizedState)||(ge=!0),n.memoizedState=r,n.baseState=o,n.baseQueue=s,t.lastRenderedState=r}if(e=t.interleaved,e!==null){a=e;do i=a.lane,K.lanes|=i,In|=i,a=a.next;while(a!==e)}else a===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Ha(e){var n=Fe(),t=n.queue;if(t===null)throw Error(b(311));t.lastRenderedReducer=e;var r=t.dispatch,a=t.pending,i=n.memoizedState;if(a!==null){t.pending=null;var o=a=a.next;do i=e(i,o.action),o=o.next;while(o!==a);Ve(i,n.memoizedState)||(ge=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,r]}function mc(){}function vc(e,n){var t=K,r=Fe(),a=n(),i=!Ve(r.memoizedState,a);if(i&&(r.memoizedState=a,ge=!0),r=r.queue,Bo(yc.bind(null,t,r,e),[e]),r.getSnapshot!==n||i||Z!==null&&Z.memoizedState.tag&1){if(t.flags|=2048,Gt(9,bc.bind(null,t,r,a,n),void 0,null),ee===null)throw Error(b(349));zn&30||xc(t,n,a)}return a}function xc(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=K.updateQueue,n===null?(n={lastEffect:null,stores:null},K.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function bc(e,n,t,r){n.value=t,n.getSnapshot=r,wc(n)&&kc(e)}function yc(e,n,t){return t(function(){wc(n)&&kc(e)})}function wc(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Ve(e,t)}catch{return!0}}function kc(e){var n=Je(e,1);n!==null&&Me(n,e,1,-1)}function Bs(e){var n=Oe();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$t,lastRenderedState:e},n.queue=e,e=e.dispatch=fu.bind(null,K,e),[n.memoizedState,e]}function Gt(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=K.updateQueue,n===null?(n={lastEffect:null,stores:null},K.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function Ac(){return Fe().memoizedState}function Tr(e,n,t,r){var a=Oe();K.flags|=e,a.memoizedState=Gt(1|n,t,void 0,r===void 0?null:r)}function fa(e,n,t,r){var a=Fe();r=r===void 0?null:r;var i=void 0;if(G!==null){var o=G.memoizedState;if(i=o.destroy,r!==null&&Ao(r,o.deps)){a.memoizedState=Gt(n,t,i,r);return}}K.flags|=e,a.memoizedState=Gt(1|n,t,i,r)}function Ss(e,n){return Tr(8390656,8,e,n)}function Bo(e,n){return fa(2048,8,e,n)}function Ec(e,n){return fa(4,2,e,n)}function Cc(e,n){return fa(4,4,e,n)}function Bc(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Sc(e,n,t){return t=t!=null?t.concat([e]):null,fa(4,4,Bc.bind(null,n,e),t)}function So(){}function Lc(e,n){var t=Fe();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Ao(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function Qc(e,n){var t=Fe();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Ao(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function Tc(e,n,t){return zn&21?(Ve(t,n)||(t=Pl(),K.lanes|=t,In|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,ge=!0),e.memoizedState=t)}function pu(e,n){var t=R;R=t!==0&&4>t?t:4,e(!0);var r=Na.transition;Na.transition={};try{e(!1),n()}finally{R=t,Na.transition=r}}function Fc(){return Fe().memoizedState}function uu(e,n,t){var r=hn(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Uc(e))zc(n,t);else if(t=fc(e,n,t,r),t!==null){var a=de();Me(t,e,r,a),Ic(t,n,r)}}function fu(e,n,t){var r=hn(e),a={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Uc(e))zc(n,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,l=i(o,t);if(a.hasEagerState=!0,a.eagerState=l,Ve(l,o)){var s=n.interleaved;s===null?(a.next=a,xo(n)):(a.next=s.next,s.next=a),n.interleaved=a;return}}catch{}finally{}t=fc(e,n,a,r),t!==null&&(a=de(),Me(t,e,r,a),Ic(t,n,r))}}function Uc(e){var n=e.alternate;return e===K||n!==null&&n===K}function zc(e,n){Ft=Zr=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Ic(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,ro(e,t)}}var ea={readContext:Te,useCallback:ie,useContext:ie,useEffect:ie,useImperativeHandle:ie,useInsertionEffect:ie,useLayoutEffect:ie,useMemo:ie,useReducer:ie,useRef:ie,useState:ie,useDebugValue:ie,useDeferredValue:ie,useTransition:ie,useMutableSource:ie,useSyncExternalStore:ie,useId:ie,unstable_isNewReconciler:!1},gu={readContext:Te,useCallback:function(e,n){return Oe().memoizedState=[e,n===void 0?null:n],e},useContext:Te,useEffect:Ss,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Tr(4194308,4,Bc.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Tr(4194308,4,e,n)},useInsertionEffect:function(e,n){return Tr(4,2,e,n)},useMemo:function(e,n){var t=Oe();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=Oe();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=uu.bind(null,K,e),[r.memoizedState,e]},useRef:function(e){var n=Oe();return e={current:e},n.memoizedState=e},useState:Bs,useDebugValue:So,useDeferredValue:function(e){return Oe().memoizedState=e},useTransition:function(){var e=Bs(!1),n=e[0];return e=pu.bind(null,e[1]),Oe().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=K,a=Oe();if(q){if(t===void 0)throw Error(b(407));t=t()}else{if(t=n(),ee===null)throw Error(b(349));zn&30||xc(r,n,t)}a.memoizedState=t;var i={value:t,getSnapshot:n};return a.queue=i,Ss(yc.bind(null,r,i,e),[e]),r.flags|=2048,Gt(9,bc.bind(null,r,i,t,n),void 0,null),t},useId:function(){var e=Oe(),n=ee.identifierPrefix;if(q){var t=je,r=We;t=(r&~(1<<32-Re(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=jt++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=du++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},hu={readContext:Te,useCallback:Lc,useContext:Te,useEffect:Bo,useImperativeHandle:Sc,useInsertionEffect:Ec,useLayoutEffect:Cc,useMemo:Qc,useReducer:Ka,useRef:Ac,useState:function(){return Ka($t)},useDebugValue:So,useDeferredValue:function(e){var n=Fe();return Tc(n,G.memoizedState,e)},useTransition:function(){var e=Ka($t)[0],n=Fe().memoizedState;return[e,n]},useMutableSource:mc,useSyncExternalStore:vc,useId:Fc,unstable_isNewReconciler:!1},mu={readContext:Te,useCallback:Lc,useContext:Te,useEffect:Bo,useImperativeHandle:Sc,useInsertionEffect:Ec,useLayoutEffect:Cc,useMemo:Qc,useReducer:Ha,useRef:Ac,useState:function(){return Ha($t)},useDebugValue:So,useDeferredValue:function(e){var n=Fe();return G===null?n.memoizedState=e:Tc(n,G.memoizedState,e)},useTransition:function(){var e=Ha($t)[0],n=Fe().memoizedState;return[e,n]},useMutableSource:mc,useSyncExternalStore:vc,useId:Fc,unstable_isNewReconciler:!1};function ze(e,n){if(e&&e.defaultProps){n=H({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function Li(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:H({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var ga={isMounted:function(e){return(e=e._reactInternals)?Mn(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=de(),a=hn(e),i=$e(r,a);i.payload=n,t!=null&&(i.callback=t),n=fn(e,i,a),n!==null&&(Me(n,e,a,r),Lr(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=de(),a=hn(e),i=$e(r,a);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=fn(e,i,a),n!==null&&(Me(n,e,a,r),Lr(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=de(),r=hn(e),a=$e(t,r);a.tag=2,n!=null&&(a.callback=n),n=fn(e,a,r),n!==null&&(Me(n,e,r,t),Lr(n,e,r))}};function Ls(e,n,t,r,a,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):n.prototype&&n.prototype.isPureReactComponent?!Dt(t,r)||!Dt(a,i):!0}function Pc(e,n,t){var r=!1,a=xn,i=n.contextType;return typeof i=="object"&&i!==null?i=Te(i):(a=me(n)?Fn:le.current,r=n.contextTypes,i=(r=r!=null)?it(e,a):xn),n=new n(t,i),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=ga,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),n}function Qs(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&ga.enqueueReplaceState(n,n.state,null)}function Qi(e,n,t,r){var a=e.stateNode;a.props=t,a.state=e.memoizedState,a.refs={},bo(e);var i=n.contextType;typeof i=="object"&&i!==null?a.context=Te(i):(i=me(n)?Fn:le.current,a.context=it(e,i)),a.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(Li(e,n,i,t),a.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(n=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),n!==a.state&&ga.enqueueReplaceState(a,a.state,null),Yr(e,t,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function ct(e,n){try{var t="",r=n;do t+=Kd(r),r=r.return;while(r);var a=t}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:n,stack:a,digest:null}}function Xa(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function Ti(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var vu=typeof WeakMap=="function"?WeakMap:Map;function Rc(e,n,t){t=$e(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){ta||(ta=!0,Oi=r),Ti(e,n)},t}function Mc(e,n,t){t=$e(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=n.value;t.payload=function(){return r(a)},t.callback=function(){Ti(e,n)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){Ti(e,n),typeof r!="function"&&(gn===null?gn=new Set([this]):gn.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function Ts(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new vu;var a=new Set;r.set(n,a)}else a=r.get(n),a===void 0&&(a=new Set,r.set(n,a));a.has(t)||(a.add(t),e=Fu.bind(null,e,n,t),n.then(e,e))}function Fs(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Us(e,n,t,r,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=$e(-1,1),n.tag=2,fn(t,n,1))),t.lanes|=1),e)}var xu=en.ReactCurrentOwner,ge=!1;function ce(e,n,t,r){n.child=e===null?uc(n,null,t,r):st(n,e.child,t,r)}function zs(e,n,t,r,a){t=t.render;var i=n.ref;return tt(n,a),r=Eo(e,n,t,r,i,a),t=Co(),e!==null&&!ge?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,Ze(e,n,a)):(q&&t&&uo(n),n.flags|=1,ce(e,n,r,a),n.child)}function Is(e,n,t,r,a){if(e===null){var i=t.type;return typeof i=="function"&&!Po(i)&&i.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=i,Vc(e,n,i,r,a)):(e=Ir(t.type,null,r,n,n.mode,a),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!(e.lanes&a)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Dt,t(o,r)&&e.ref===n.ref)return Ze(e,n,a)}return n.flags|=1,e=mn(i,r),e.ref=n.ref,e.return=n,n.child=e}function Vc(e,n,t,r,a){if(e!==null){var i=e.memoizedProps;if(Dt(i,r)&&e.ref===n.ref)if(ge=!1,n.pendingProps=r=i,(e.lanes&a)!==0)e.flags&131072&&(ge=!0);else return n.lanes=e.lanes,Ze(e,n,a)}return Fi(e,n,t,r,a)}function _c(e,n,t){var r=n.pendingProps,a=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},V(Yn,xe),xe|=t;else{if(!(t&1073741824))return e=i!==null?i.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,V(Yn,xe),xe|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:t,V(Yn,xe),xe|=r}else i!==null?(r=i.baseLanes|t,n.memoizedState=null):r=t,V(Yn,xe),xe|=r;return ce(e,n,a,t),n.child}function Oc(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function Fi(e,n,t,r,a){var i=me(t)?Fn:le.current;return i=it(n,i),tt(n,a),t=Eo(e,n,t,r,i,a),r=Co(),e!==null&&!ge?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,Ze(e,n,a)):(q&&r&&uo(n),n.flags|=1,ce(e,n,t,a),n.child)}function Ps(e,n,t,r,a){if(me(t)){var i=!0;Xr(n)}else i=!1;if(tt(n,a),n.stateNode===null)Fr(e,n),Pc(n,t,r),Qi(n,t,r,a),r=!0;else if(e===null){var o=n.stateNode,l=n.memoizedProps;o.props=l;var s=o.context,p=t.contextType;typeof p=="object"&&p!==null?p=Te(p):(p=me(t)?Fn:le.current,p=it(n,p));var m=t.getDerivedStateFromProps,h=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==r||s!==p)&&Qs(n,o,r,p),rn=!1;var g=n.memoizedState;o.state=g,Yr(n,r,o,a),s=n.memoizedState,l!==r||g!==s||he.current||rn?(typeof m=="function"&&(Li(n,t,m,r),s=n.memoizedState),(l=rn||Ls(n,t,l,r,g,s,p))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=s),o.props=r,o.state=s,o.context=p,r=l):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,gc(e,n),l=n.memoizedProps,p=n.type===n.elementType?l:ze(n.type,l),o.props=p,h=n.pendingProps,g=o.context,s=t.contextType,typeof s=="object"&&s!==null?s=Te(s):(s=me(t)?Fn:le.current,s=it(n,s));var k=t.getDerivedStateFromProps;(m=typeof k=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==h||g!==s)&&Qs(n,o,r,s),rn=!1,g=n.memoizedState,o.state=g,Yr(n,r,o,a);var A=n.memoizedState;l!==h||g!==A||he.current||rn?(typeof k=="function"&&(Li(n,t,k,r),A=n.memoizedState),(p=rn||Ls(n,t,p,r,g,A,s)||!1)?(m||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,A,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,A,s)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=A),o.props=r,o.state=A,o.context=s,r=p):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),r=!1)}return Ui(e,n,t,r,i,a)}function Ui(e,n,t,r,a,i){Oc(e,n);var o=(n.flags&128)!==0;if(!r&&!o)return a&&ys(n,t,!1),Ze(e,n,i);r=n.stateNode,xu.current=n;var l=o&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&o?(n.child=st(n,e.child,null,i),n.child=st(n,null,l,i)):ce(e,n,l,i),n.memoizedState=r.state,a&&ys(n,t,!0),n.child}function qc(e){var n=e.stateNode;n.pendingContext?bs(e,n.pendingContext,n.pendingContext!==n.context):n.context&&bs(e,n.context,!1),yo(e,n.containerInfo)}function Rs(e,n,t,r,a){return ot(),go(a),n.flags|=256,ce(e,n,t,r),n.child}var zi={dehydrated:null,treeContext:null,retryLane:0};function Ii(e){return{baseLanes:e,cachePool:null,transitions:null}}function Dc(e,n,t){var r=n.pendingProps,a=N.current,i=!1,o=(n.flags&128)!==0,l;if((l=o)||(l=e!==null&&e.memoizedState===null?!1:(a&2)!==0),l?(i=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),V(N,a&1),e===null)return Bi(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(o=r.children,e=r.fallback,i?(r=n.mode,i=n.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=va(o,r,0,null),e=Tn(e,r,t,null),i.return=n,e.return=n,i.sibling=e,n.child=i,n.child.memoizedState=Ii(t),n.memoizedState=zi,e):Lo(n,o));if(a=e.memoizedState,a!==null&&(l=a.dehydrated,l!==null))return bu(e,n,o,r,l,a,t);if(i){i=r.fallback,o=n.mode,a=e.child,l=a.sibling;var s={mode:"hidden",children:r.children};return!(o&1)&&n.child!==a?(r=n.child,r.childLanes=0,r.pendingProps=s,n.deletions=null):(r=mn(a,s),r.subtreeFlags=a.subtreeFlags&14680064),l!==null?i=mn(l,i):(i=Tn(i,o,t,null),i.flags|=2),i.return=n,r.return=n,r.sibling=i,n.child=r,r=i,i=n.child,o=e.child.memoizedState,o=o===null?Ii(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~t,n.memoizedState=zi,r}return i=e.child,e=i.sibling,r=mn(i,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function Lo(e,n){return n=va({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function xr(e,n,t,r){return r!==null&&go(r),st(n,e.child,null,t),e=Lo(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function bu(e,n,t,r,a,i,o){if(t)return n.flags&256?(n.flags&=-257,r=Xa(Error(b(422))),xr(e,n,o,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(i=r.fallback,a=n.mode,r=va({mode:"visible",children:r.children},a,0,null),i=Tn(i,a,o,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,n.mode&1&&st(n,e.child,null,o),n.child.memoizedState=Ii(o),n.memoizedState=zi,i);if(!(n.mode&1))return xr(e,n,o,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,i=Error(b(419)),r=Xa(i,r,void 0),xr(e,n,o,r)}if(l=(o&e.childLanes)!==0,ge||l){if(r=ee,r!==null){switch(o&-o){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(r.suspendedLanes|o)?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,Je(e,a),Me(r,e,a,-1))}return Io(),r=Xa(Error(b(421))),xr(e,n,o,r)}return a.data==="$?"?(n.flags|=128,n.child=e.child,n=Uu.bind(null,e),a._reactRetry=n,null):(e=i.treeContext,be=un(a.nextSibling),ye=n,q=!0,Pe=null,e!==null&&(Be[Se++]=We,Be[Se++]=je,Be[Se++]=Un,We=e.id,je=e.overflow,Un=n),n=Lo(n,r.children),n.flags|=4096,n)}function Ms(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Si(e.return,n,t)}function Wa(e,n,t,r,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:a}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=t,i.tailMode=a)}function Nc(e,n,t){var r=n.pendingProps,a=r.revealOrder,i=r.tail;if(ce(e,n,r.children,t),r=N.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ms(e,t,n);else if(e.tag===19)Ms(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(V(N,r),!(n.mode&1))n.memoizedState=null;else switch(a){case"forwards":for(t=n.child,a=null;t!==null;)e=t.alternate,e!==null&&Jr(e)===null&&(a=t),t=t.sibling;t=a,t===null?(a=n.child,n.child=null):(a=t.sibling,t.sibling=null),Wa(n,!1,a,t,i);break;case"backwards":for(t=null,a=n.child,n.child=null;a!==null;){if(e=a.alternate,e!==null&&Jr(e)===null){n.child=a;break}e=a.sibling,a.sibling=t,t=a,a=e}Wa(n,!0,t,null,i);break;case"together":Wa(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Fr(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Ze(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),In|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(b(153));if(n.child!==null){for(e=n.child,t=mn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=mn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function yu(e,n,t){switch(n.tag){case 3:qc(n),ot();break;case 5:hc(n);break;case 1:me(n.type)&&Xr(n);break;case 4:yo(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,a=n.memoizedProps.value;V($r,r._currentValue),r._currentValue=a;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(V(N,N.current&1),n.flags|=128,null):t&n.child.childLanes?Dc(e,n,t):(V(N,N.current&1),e=Ze(e,n,t),e!==null?e.sibling:null);V(N,N.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Nc(e,n,t);n.flags|=128}if(a=n.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),V(N,N.current),r)break;return null;case 22:case 23:return n.lanes=0,_c(e,n,t)}return Ze(e,n,t)}var Kc,Pi,Hc,Xc;Kc=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Pi=function(){};Hc=function(e,n,t,r){var a=e.memoizedProps;if(a!==r){e=n.stateNode,Ln(Ke.current);var i=null;switch(t){case"input":a=ri(e,a),r=ri(e,r),i=[];break;case"select":a=H({},a,{value:void 0}),r=H({},r,{value:void 0}),i=[];break;case"textarea":a=oi(e,a),r=oi(e,r),i=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Kr)}li(t,r);var o;t=null;for(p in a)if(!r.hasOwnProperty(p)&&a.hasOwnProperty(p)&&a[p]!=null)if(p==="style"){var l=a[p];for(o in l)l.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(Pt.hasOwnProperty(p)?i||(i=[]):(i=i||[]).push(p,null));for(p in r){var s=r[p];if(l=a!=null?a[p]:void 0,r.hasOwnProperty(p)&&s!==l&&(s!=null||l!=null))if(p==="style")if(l){for(o in l)!l.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in s)s.hasOwnProperty(o)&&l[o]!==s[o]&&(t||(t={}),t[o]=s[o])}else t||(i||(i=[]),i.push(p,t)),t=s;else p==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(i=i||[]).push(p,s)):p==="children"?typeof s!="string"&&typeof s!="number"||(i=i||[]).push(p,""+s):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(Pt.hasOwnProperty(p)?(s!=null&&p==="onScroll"&&_("scroll",e),i||l===s||(i=[])):(i=i||[]).push(p,s))}t&&(i=i||[]).push("style",t);var p=i;(n.updateQueue=p)&&(n.flags|=4)}};Xc=function(e,n,t,r){t!==r&&(n.flags|=4)};function yt(e,n){if(!q)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function oe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var a=e.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function wu(e,n,t){var r=n.pendingProps;switch(fo(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return oe(n),null;case 1:return me(n.type)&&Hr(),oe(n),null;case 3:return r=n.stateNode,lt(),O(he),O(le),ko(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(mr(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Pe!==null&&(Ni(Pe),Pe=null))),Pi(e,n),oe(n),null;case 5:wo(n);var a=Ln(Wt.current);if(t=n.type,e!==null&&n.stateNode!=null)Hc(e,n,t,r,a),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(b(166));return oe(n),null}if(e=Ln(Ke.current),mr(n)){r=n.stateNode,t=n.type;var i=n.memoizedProps;switch(r[qe]=n,r[Ht]=i,e=(n.mode&1)!==0,t){case"dialog":_("cancel",r),_("close",r);break;case"iframe":case"object":case"embed":_("load",r);break;case"video":case"audio":for(a=0;a<Ct.length;a++)_(Ct[a],r);break;case"source":_("error",r);break;case"img":case"image":case"link":_("error",r),_("load",r);break;case"details":_("toggle",r);break;case"input":Xo(r,i),_("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},_("invalid",r);break;case"textarea":jo(r,i),_("invalid",r)}li(t,i),a=null;for(var o in i)if(i.hasOwnProperty(o)){var l=i[o];o==="children"?typeof l=="string"?r.textContent!==l&&(i.suppressHydrationWarning!==!0&&hr(r.textContent,l,e),a=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(i.suppressHydrationWarning!==!0&&hr(r.textContent,l,e),a=["children",""+l]):Pt.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&_("scroll",r)}switch(t){case"input":sr(r),Wo(r,i,!0);break;case"textarea":sr(r),$o(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Kr)}r=a,n.updateQueue=r,r!==null&&(n.flags|=4)}else{o=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=yl(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(t,{is:r.is}):(e=o.createElement(t),t==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,t),e[qe]=n,e[Ht]=r,Kc(e,n,!1,!1),n.stateNode=e;e:{switch(o=ci(t,r),t){case"dialog":_("cancel",e),_("close",e),a=r;break;case"iframe":case"object":case"embed":_("load",e),a=r;break;case"video":case"audio":for(a=0;a<Ct.length;a++)_(Ct[a],e);a=r;break;case"source":_("error",e),a=r;break;case"img":case"image":case"link":_("error",e),_("load",e),a=r;break;case"details":_("toggle",e),a=r;break;case"input":Xo(e,r),a=ri(e,r),_("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=H({},r,{value:void 0}),_("invalid",e);break;case"textarea":jo(e,r),a=oi(e,r),_("invalid",e);break;default:a=r}li(t,a),l=a;for(i in l)if(l.hasOwnProperty(i)){var s=l[i];i==="style"?Al(e,s):i==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&wl(e,s)):i==="children"?typeof s=="string"?(t!=="textarea"||s!=="")&&Rt(e,s):typeof s=="number"&&Rt(e,""+s):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Pt.hasOwnProperty(i)?s!=null&&i==="onScroll"&&_("scroll",e):s!=null&&Yi(e,i,s,o))}switch(t){case"input":sr(e),Wo(e,r,!1);break;case"textarea":sr(e),$o(e);break;case"option":r.value!=null&&e.setAttribute("value",""+vn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Jn(e,!!r.multiple,i,!1):r.defaultValue!=null&&Jn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=Kr)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return oe(n),null;case 6:if(e&&n.stateNode!=null)Xc(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(b(166));if(t=Ln(Wt.current),Ln(Ke.current),mr(n)){if(r=n.stateNode,t=n.memoizedProps,r[qe]=n,(i=r.nodeValue!==t)&&(e=ye,e!==null))switch(e.tag){case 3:hr(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&hr(r.nodeValue,t,(e.mode&1)!==0)}i&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[qe]=n,n.stateNode=r}return oe(n),null;case 13:if(O(N),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(q&&be!==null&&n.mode&1&&!(n.flags&128))dc(),ot(),n.flags|=98560,i=!1;else if(i=mr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(b(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(b(317));i[qe]=n}else ot(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;oe(n),i=!1}else Pe!==null&&(Ni(Pe),Pe=null),i=!0;if(!i)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||N.current&1?Y===0&&(Y=3):Io())),n.updateQueue!==null&&(n.flags|=4),oe(n),null);case 4:return lt(),Pi(e,n),e===null&&Nt(n.stateNode.containerInfo),oe(n),null;case 10:return vo(n.type._context),oe(n),null;case 17:return me(n.type)&&Hr(),oe(n),null;case 19:if(O(N),i=n.memoizedState,i===null)return oe(n),null;if(r=(n.flags&128)!==0,o=i.rendering,o===null)if(r)yt(i,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(o=Jr(e),o!==null){for(n.flags|=128,yt(i,!1),r=o.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)i=t,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return V(N,N.current&1|2),n.child}e=e.sibling}i.tail!==null&&j()>dt&&(n.flags|=128,r=!0,yt(i,!1),n.lanes=4194304)}else{if(!r)if(e=Jr(o),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),yt(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!q)return oe(n),null}else 2*j()-i.renderingStartTime>dt&&t!==1073741824&&(n.flags|=128,r=!0,yt(i,!1),n.lanes=4194304);i.isBackwards?(o.sibling=n.child,n.child=o):(t=i.last,t!==null?t.sibling=o:n.child=o,i.last=o)}return i.tail!==null?(n=i.tail,i.rendering=n,i.tail=n.sibling,i.renderingStartTime=j(),n.sibling=null,t=N.current,V(N,r?t&1|2:t&1),n):(oe(n),null);case 22:case 23:return zo(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?xe&1073741824&&(oe(n),n.subtreeFlags&6&&(n.flags|=8192)):oe(n),null;case 24:return null;case 25:return null}throw Error(b(156,n.tag))}function ku(e,n){switch(fo(n),n.tag){case 1:return me(n.type)&&Hr(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return lt(),O(he),O(le),ko(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return wo(n),null;case 13:if(O(N),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(b(340));ot()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return O(N),null;case 4:return lt(),null;case 10:return vo(n.type._context),null;case 22:case 23:return zo(),null;case 24:return null;default:return null}}var br=!1,se=!1,Au=typeof WeakSet=="function"?WeakSet:Set,S=null;function Gn(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){X(e,n,r)}else t.current=null}function Ri(e,n,t){try{t()}catch(r){X(e,n,r)}}var Vs=!1;function Eu(e,n){if(bi=qr,e=Yl(),po(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var a=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var o=0,l=-1,s=-1,p=0,m=0,h=e,g=null;n:for(;;){for(var k;h!==t||a!==0&&h.nodeType!==3||(l=o+a),h!==i||r!==0&&h.nodeType!==3||(s=o+r),h.nodeType===3&&(o+=h.nodeValue.length),(k=h.firstChild)!==null;)g=h,h=k;for(;;){if(h===e)break n;if(g===t&&++p===a&&(l=o),g===i&&++m===r&&(s=o),(k=h.nextSibling)!==null)break;h=g,g=h.parentNode}h=k}t=l===-1||s===-1?null:{start:l,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;for(yi={focusedElem:e,selectionRange:t},qr=!1,S=n;S!==null;)if(n=S,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,S=e;else for(;S!==null;){n=S;try{var A=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(A!==null){var C=A.memoizedProps,P=A.memoizedState,c=n.stateNode,d=c.getSnapshotBeforeUpdate(n.elementType===n.type?C:ze(n.type,C),P);c.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var u=n.stateNode.containerInfo;u.nodeType===1?u.textContent="":u.nodeType===9&&u.documentElement&&u.removeChild(u.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(b(163))}}catch(v){X(n,n.return,v)}if(e=n.sibling,e!==null){e.return=n.return,S=e;break}S=n.return}return A=Vs,Vs=!1,A}function Ut(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&Ri(n,t,i)}a=a.next}while(a!==r)}}function ha(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Mi(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Wc(e){var n=e.alternate;n!==null&&(e.alternate=null,Wc(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[qe],delete n[Ht],delete n[Ai],delete n[ou],delete n[su])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function jc(e){return e.tag===5||e.tag===3||e.tag===4}function _s(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||jc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Vi(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Kr));else if(r!==4&&(e=e.child,e!==null))for(Vi(e,n,t),e=e.sibling;e!==null;)Vi(e,n,t),e=e.sibling}function _i(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(_i(e,n,t),e=e.sibling;e!==null;)_i(e,n,t),e=e.sibling}var ne=null,Ie=!1;function nn(e,n,t){for(t=t.child;t!==null;)$c(e,n,t),t=t.sibling}function $c(e,n,t){if(Ne&&typeof Ne.onCommitFiberUnmount=="function")try{Ne.onCommitFiberUnmount(sa,t)}catch{}switch(t.tag){case 5:se||Gn(t,n);case 6:var r=ne,a=Ie;ne=null,nn(e,n,t),ne=r,Ie=a,ne!==null&&(Ie?(e=ne,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):ne.removeChild(t.stateNode));break;case 18:ne!==null&&(Ie?(e=ne,t=t.stateNode,e.nodeType===8?Oa(e.parentNode,t):e.nodeType===1&&Oa(e,t),Ot(e)):Oa(ne,t.stateNode));break;case 4:r=ne,a=Ie,ne=t.stateNode.containerInfo,Ie=!0,nn(e,n,t),ne=r,Ie=a;break;case 0:case 11:case 14:case 15:if(!se&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var i=a,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Ri(t,n,o),a=a.next}while(a!==r)}nn(e,n,t);break;case 1:if(!se&&(Gn(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(l){X(t,n,l)}nn(e,n,t);break;case 21:nn(e,n,t);break;case 22:t.mode&1?(se=(r=se)||t.memoizedState!==null,nn(e,n,t),se=r):nn(e,n,t);break;default:nn(e,n,t)}}function Os(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new Au),n.forEach(function(r){var a=zu.bind(null,e,r);t.has(r)||(t.add(r),r.then(a,a))})}}function Ue(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var a=t[r];try{var i=e,o=n,l=o;e:for(;l!==null;){switch(l.tag){case 5:ne=l.stateNode,Ie=!1;break e;case 3:ne=l.stateNode.containerInfo,Ie=!0;break e;case 4:ne=l.stateNode.containerInfo,Ie=!0;break e}l=l.return}if(ne===null)throw Error(b(160));$c(i,o,a),ne=null,Ie=!1;var s=a.alternate;s!==null&&(s.return=null),a.return=null}catch(p){X(a,n,p)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Gc(n,e),n=n.sibling}function Gc(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ue(n,e),_e(e),r&4){try{Ut(3,e,e.return),ha(3,e)}catch(C){X(e,e.return,C)}try{Ut(5,e,e.return)}catch(C){X(e,e.return,C)}}break;case 1:Ue(n,e),_e(e),r&512&&t!==null&&Gn(t,t.return);break;case 5:if(Ue(n,e),_e(e),r&512&&t!==null&&Gn(t,t.return),e.flags&32){var a=e.stateNode;try{Rt(a,"")}catch(C){X(e,e.return,C)}}if(r&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,o=t!==null?t.memoizedProps:i,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&i.type==="radio"&&i.name!=null&&xl(a,i),ci(l,o);var p=ci(l,i);for(o=0;o<s.length;o+=2){var m=s[o],h=s[o+1];m==="style"?Al(a,h):m==="dangerouslySetInnerHTML"?wl(a,h):m==="children"?Rt(a,h):Yi(a,m,h,p)}switch(l){case"input":ai(a,i);break;case"textarea":bl(a,i);break;case"select":var g=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var k=i.value;k!=null?Jn(a,!!i.multiple,k,!1):g!==!!i.multiple&&(i.defaultValue!=null?Jn(a,!!i.multiple,i.defaultValue,!0):Jn(a,!!i.multiple,i.multiple?[]:"",!1))}a[Ht]=i}catch(C){X(e,e.return,C)}}break;case 6:if(Ue(n,e),_e(e),r&4){if(e.stateNode===null)throw Error(b(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch(C){X(e,e.return,C)}}break;case 3:if(Ue(n,e),_e(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Ot(n.containerInfo)}catch(C){X(e,e.return,C)}break;case 4:Ue(n,e),_e(e);break;case 13:Ue(n,e),_e(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||(Fo=j())),r&4&&Os(e);break;case 22:if(m=t!==null&&t.memoizedState!==null,e.mode&1?(se=(p=se)||m,Ue(n,e),se=p):Ue(n,e),_e(e),r&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!m&&e.mode&1)for(S=e,m=e.child;m!==null;){for(h=S=m;S!==null;){switch(g=S,k=g.child,g.tag){case 0:case 11:case 14:case 15:Ut(4,g,g.return);break;case 1:Gn(g,g.return);var A=g.stateNode;if(typeof A.componentWillUnmount=="function"){r=g,t=g.return;try{n=r,A.props=n.memoizedProps,A.state=n.memoizedState,A.componentWillUnmount()}catch(C){X(r,t,C)}}break;case 5:Gn(g,g.return);break;case 22:if(g.memoizedState!==null){Ds(h);continue}}k!==null?(k.return=g,S=k):Ds(h)}m=m.sibling}e:for(m=null,h=e;;){if(h.tag===5){if(m===null){m=h;try{a=h.stateNode,p?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(l=h.stateNode,s=h.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=kl("display",o))}catch(C){X(e,e.return,C)}}}else if(h.tag===6){if(m===null)try{h.stateNode.nodeValue=p?"":h.memoizedProps}catch(C){X(e,e.return,C)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;m===h&&(m=null),h=h.return}m===h&&(m=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ue(n,e),_e(e),r&4&&Os(e);break;case 21:break;default:Ue(n,e),_e(e)}}function _e(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(jc(t)){var r=t;break e}t=t.return}throw Error(b(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(Rt(a,""),r.flags&=-33);var i=_s(e);_i(e,i,a);break;case 3:case 4:var o=r.stateNode.containerInfo,l=_s(e);Vi(e,l,o);break;default:throw Error(b(161))}}catch(s){X(e,e.return,s)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Cu(e,n,t){S=e,Yc(e)}function Yc(e,n,t){for(var r=(e.mode&1)!==0;S!==null;){var a=S,i=a.child;if(a.tag===22&&r){var o=a.memoizedState!==null||br;if(!o){var l=a.alternate,s=l!==null&&l.memoizedState!==null||se;l=br;var p=se;if(br=o,(se=s)&&!p)for(S=a;S!==null;)o=S,s=o.child,o.tag===22&&o.memoizedState!==null?Ns(a):s!==null?(s.return=o,S=s):Ns(a);for(;i!==null;)S=i,Yc(i),i=i.sibling;S=a,br=l,se=p}qs(e)}else a.subtreeFlags&8772&&i!==null?(i.return=a,S=i):qs(e)}}function qs(e){for(;S!==null;){var n=S;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:se||ha(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!se)if(t===null)r.componentDidMount();else{var a=n.elementType===n.type?t.memoizedProps:ze(n.type,t.memoizedProps);r.componentDidUpdate(a,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=n.updateQueue;i!==null&&Cs(n,i,r);break;case 3:var o=n.updateQueue;if(o!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Cs(n,o,t)}break;case 5:var l=n.stateNode;if(t===null&&n.flags&4){t=l;var s=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&t.focus();break;case"img":s.src&&(t.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var p=n.alternate;if(p!==null){var m=p.memoizedState;if(m!==null){var h=m.dehydrated;h!==null&&Ot(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(b(163))}se||n.flags&512&&Mi(n)}catch(g){X(n,n.return,g)}}if(n===e){S=null;break}if(t=n.sibling,t!==null){t.return=n.return,S=t;break}S=n.return}}function Ds(e){for(;S!==null;){var n=S;if(n===e){S=null;break}var t=n.sibling;if(t!==null){t.return=n.return,S=t;break}S=n.return}}function Ns(e){for(;S!==null;){var n=S;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{ha(4,n)}catch(s){X(n,t,s)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var a=n.return;try{r.componentDidMount()}catch(s){X(n,a,s)}}var i=n.return;try{Mi(n)}catch(s){X(n,i,s)}break;case 5:var o=n.return;try{Mi(n)}catch(s){X(n,o,s)}}}catch(s){X(n,n.return,s)}if(n===e){S=null;break}var l=n.sibling;if(l!==null){l.return=n.return,S=l;break}S=n.return}}var Bu=Math.ceil,na=en.ReactCurrentDispatcher,Qo=en.ReactCurrentOwner,Qe=en.ReactCurrentBatchConfig,I=0,ee=null,$=null,te=0,xe=0,Yn=yn(0),Y=0,Yt=null,In=0,ma=0,To=0,zt=null,fe=null,Fo=0,dt=1/0,He=null,ta=!1,Oi=null,gn=null,yr=!1,ln=null,ra=0,It=0,qi=null,Ur=-1,zr=0;function de(){return I&6?j():Ur!==-1?Ur:Ur=j()}function hn(e){return e.mode&1?I&2&&te!==0?te&-te:cu.transition!==null?(zr===0&&(zr=Pl()),zr):(e=R,e!==0||(e=window.event,e=e===void 0?16:Dl(e.type)),e):1}function Me(e,n,t,r){if(50<It)throw It=0,qi=null,Error(b(185));Zt(e,t,r),(!(I&2)||e!==ee)&&(e===ee&&(!(I&2)&&(ma|=t),Y===4&&on(e,te)),ve(e,r),t===1&&I===0&&!(n.mode&1)&&(dt=j()+500,ua&&wn()))}function ve(e,n){var t=e.callbackNode;cp(e,n);var r=Or(e,e===ee?te:0);if(r===0)t!==null&&Jo(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&Jo(t),n===1)e.tag===0?lu(Ks.bind(null,e)):sc(Ks.bind(null,e)),au(function(){!(I&6)&&wn()}),t=null;else{switch(Rl(r)){case 1:t=to;break;case 4:t=zl;break;case 16:t=_r;break;case 536870912:t=Il;break;default:t=_r}t=id(t,Jc.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Jc(e,n){if(Ur=-1,zr=0,I&6)throw Error(b(327));var t=e.callbackNode;if(rt()&&e.callbackNode!==t)return null;var r=Or(e,e===ee?te:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=aa(e,r);else{n=r;var a=I;I|=2;var i=ed();(ee!==e||te!==n)&&(He=null,dt=j()+500,Qn(e,n));do try{Qu();break}catch(l){Zc(e,l)}while(!0);mo(),na.current=i,I=a,$!==null?n=0:(ee=null,te=0,n=Y)}if(n!==0){if(n===2&&(a=gi(e),a!==0&&(r=a,n=Di(e,a))),n===1)throw t=Yt,Qn(e,0),on(e,r),ve(e,j()),t;if(n===6)on(e,r);else{if(a=e.current.alternate,!(r&30)&&!Su(a)&&(n=aa(e,r),n===2&&(i=gi(e),i!==0&&(r=i,n=Di(e,i))),n===1))throw t=Yt,Qn(e,0),on(e,r),ve(e,j()),t;switch(e.finishedWork=a,e.finishedLanes=r,n){case 0:case 1:throw Error(b(345));case 2:Cn(e,fe,He);break;case 3:if(on(e,r),(r&130023424)===r&&(n=Fo+500-j(),10<n)){if(Or(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){de(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=ki(Cn.bind(null,e,fe,He),n);break}Cn(e,fe,He);break;case 4:if(on(e,r),(r&4194240)===r)break;for(n=e.eventTimes,a=-1;0<r;){var o=31-Re(r);i=1<<o,o=n[o],o>a&&(a=o),r&=~i}if(r=a,r=j()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Bu(r/1960))-r,10<r){e.timeoutHandle=ki(Cn.bind(null,e,fe,He),r);break}Cn(e,fe,He);break;case 5:Cn(e,fe,He);break;default:throw Error(b(329))}}}return ve(e,j()),e.callbackNode===t?Jc.bind(null,e):null}function Di(e,n){var t=zt;return e.current.memoizedState.isDehydrated&&(Qn(e,n).flags|=256),e=aa(e,n),e!==2&&(n=fe,fe=t,n!==null&&Ni(n)),e}function Ni(e){fe===null?fe=e:fe.push.apply(fe,e)}function Su(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var a=t[r],i=a.getSnapshot;a=a.value;try{if(!Ve(i(),a))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function on(e,n){for(n&=~To,n&=~ma,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Re(n),r=1<<t;e[t]=-1,n&=~r}}function Ks(e){if(I&6)throw Error(b(327));rt();var n=Or(e,0);if(!(n&1))return ve(e,j()),null;var t=aa(e,n);if(e.tag!==0&&t===2){var r=gi(e);r!==0&&(n=r,t=Di(e,r))}if(t===1)throw t=Yt,Qn(e,0),on(e,n),ve(e,j()),t;if(t===6)throw Error(b(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Cn(e,fe,He),ve(e,j()),null}function Uo(e,n){var t=I;I|=1;try{return e(n)}finally{I=t,I===0&&(dt=j()+500,ua&&wn())}}function Pn(e){ln!==null&&ln.tag===0&&!(I&6)&&rt();var n=I;I|=1;var t=Qe.transition,r=R;try{if(Qe.transition=null,R=1,e)return e()}finally{R=r,Qe.transition=t,I=n,!(I&6)&&wn()}}function zo(){xe=Yn.current,O(Yn)}function Qn(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,ru(t)),$!==null)for(t=$.return;t!==null;){var r=t;switch(fo(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Hr();break;case 3:lt(),O(he),O(le),ko();break;case 5:wo(r);break;case 4:lt();break;case 13:O(N);break;case 19:O(N);break;case 10:vo(r.type._context);break;case 22:case 23:zo()}t=t.return}if(ee=e,$=e=mn(e.current,null),te=xe=n,Y=0,Yt=null,To=ma=In=0,fe=zt=null,Sn!==null){for(n=0;n<Sn.length;n++)if(t=Sn[n],r=t.interleaved,r!==null){t.interleaved=null;var a=r.next,i=t.pending;if(i!==null){var o=i.next;i.next=a,r.next=o}t.pending=r}Sn=null}return e}function Zc(e,n){do{var t=$;try{if(mo(),Qr.current=ea,Zr){for(var r=K.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}Zr=!1}if(zn=0,Z=G=K=null,Ft=!1,jt=0,Qo.current=null,t===null||t.return===null){Y=1,Yt=n,$=null;break}e:{var i=e,o=t.return,l=t,s=n;if(n=te,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var p=s,m=l,h=m.tag;if(!(m.mode&1)&&(h===0||h===11||h===15)){var g=m.alternate;g?(m.updateQueue=g.updateQueue,m.memoizedState=g.memoizedState,m.lanes=g.lanes):(m.updateQueue=null,m.memoizedState=null)}var k=Fs(o);if(k!==null){k.flags&=-257,Us(k,o,l,i,n),k.mode&1&&Ts(i,p,n),n=k,s=p;var A=n.updateQueue;if(A===null){var C=new Set;C.add(s),n.updateQueue=C}else A.add(s);break e}else{if(!(n&1)){Ts(i,p,n),Io();break e}s=Error(b(426))}}else if(q&&l.mode&1){var P=Fs(o);if(P!==null){!(P.flags&65536)&&(P.flags|=256),Us(P,o,l,i,n),go(ct(s,l));break e}}i=s=ct(s,l),Y!==4&&(Y=2),zt===null?zt=[i]:zt.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,n&=-n,i.lanes|=n;var c=Rc(i,s,n);Es(i,c);break e;case 1:l=s;var d=i.type,u=i.stateNode;if(!(i.flags&128)&&(typeof d.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(gn===null||!gn.has(u)))){i.flags|=65536,n&=-n,i.lanes|=n;var v=Mc(i,l,n);Es(i,v);break e}}i=i.return}while(i!==null)}td(t)}catch(E){n=E,$===t&&t!==null&&($=t=t.return);continue}break}while(!0)}function ed(){var e=na.current;return na.current=ea,e===null?ea:e}function Io(){(Y===0||Y===3||Y===2)&&(Y=4),ee===null||!(In&268435455)&&!(ma&268435455)||on(ee,te)}function aa(e,n){var t=I;I|=2;var r=ed();(ee!==e||te!==n)&&(He=null,Qn(e,n));do try{Lu();break}catch(a){Zc(e,a)}while(!0);if(mo(),I=t,na.current=r,$!==null)throw Error(b(261));return ee=null,te=0,Y}function Lu(){for(;$!==null;)nd($)}function Qu(){for(;$!==null&&!ep();)nd($)}function nd(e){var n=ad(e.alternate,e,xe);e.memoizedProps=e.pendingProps,n===null?td(e):$=n,Qo.current=null}function td(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=ku(t,n),t!==null){t.flags&=32767,$=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Y=6,$=null;return}}else if(t=wu(t,n,xe),t!==null){$=t;return}if(n=n.sibling,n!==null){$=n;return}$=n=e}while(n!==null);Y===0&&(Y=5)}function Cn(e,n,t){var r=R,a=Qe.transition;try{Qe.transition=null,R=1,Tu(e,n,t,r)}finally{Qe.transition=a,R=r}return null}function Tu(e,n,t,r){do rt();while(ln!==null);if(I&6)throw Error(b(327));t=e.finishedWork;var a=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(b(177));e.callbackNode=null,e.callbackPriority=0;var i=t.lanes|t.childLanes;if(dp(e,i),e===ee&&($=ee=null,te=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||yr||(yr=!0,id(_r,function(){return rt(),null})),i=(t.flags&15990)!==0,t.subtreeFlags&15990||i){i=Qe.transition,Qe.transition=null;var o=R;R=1;var l=I;I|=4,Qo.current=null,Eu(e,t),Gc(t,e),Gp(yi),qr=!!bi,yi=bi=null,e.current=t,Cu(t),np(),I=l,R=o,Qe.transition=i}else e.current=t;if(yr&&(yr=!1,ln=e,ra=a),i=e.pendingLanes,i===0&&(gn=null),ap(t.stateNode),ve(e,j()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)a=n[t],r(a.value,{componentStack:a.stack,digest:a.digest});if(ta)throw ta=!1,e=Oi,Oi=null,e;return ra&1&&e.tag!==0&&rt(),i=e.pendingLanes,i&1?e===qi?It++:(It=0,qi=e):It=0,wn(),null}function rt(){if(ln!==null){var e=Rl(ra),n=Qe.transition,t=R;try{if(Qe.transition=null,R=16>e?16:e,ln===null)var r=!1;else{if(e=ln,ln=null,ra=0,I&6)throw Error(b(331));var a=I;for(I|=4,S=e.current;S!==null;){var i=S,o=i.child;if(S.flags&16){var l=i.deletions;if(l!==null){for(var s=0;s<l.length;s++){var p=l[s];for(S=p;S!==null;){var m=S;switch(m.tag){case 0:case 11:case 15:Ut(8,m,i)}var h=m.child;if(h!==null)h.return=m,S=h;else for(;S!==null;){m=S;var g=m.sibling,k=m.return;if(Wc(m),m===p){S=null;break}if(g!==null){g.return=k,S=g;break}S=k}}}var A=i.alternate;if(A!==null){var C=A.child;if(C!==null){A.child=null;do{var P=C.sibling;C.sibling=null,C=P}while(C!==null)}}S=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,S=o;else e:for(;S!==null;){if(i=S,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Ut(9,i,i.return)}var c=i.sibling;if(c!==null){c.return=i.return,S=c;break e}S=i.return}}var d=e.current;for(S=d;S!==null;){o=S;var u=o.child;if(o.subtreeFlags&2064&&u!==null)u.return=o,S=u;else e:for(o=d;S!==null;){if(l=S,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:ha(9,l)}}catch(E){X(l,l.return,E)}if(l===o){S=null;break e}var v=l.sibling;if(v!==null){v.return=l.return,S=v;break e}S=l.return}}if(I=a,wn(),Ne&&typeof Ne.onPostCommitFiberRoot=="function")try{Ne.onPostCommitFiberRoot(sa,e)}catch{}r=!0}return r}finally{R=t,Qe.transition=n}}return!1}function Hs(e,n,t){n=ct(t,n),n=Rc(e,n,1),e=fn(e,n,1),n=de(),e!==null&&(Zt(e,1,n),ve(e,n))}function X(e,n,t){if(e.tag===3)Hs(e,e,t);else for(;n!==null;){if(n.tag===3){Hs(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(gn===null||!gn.has(r))){e=ct(t,e),e=Mc(n,e,1),n=fn(n,e,1),e=de(),n!==null&&(Zt(n,1,e),ve(n,e));break}}n=n.return}}function Fu(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=de(),e.pingedLanes|=e.suspendedLanes&t,ee===e&&(te&t)===t&&(Y===4||Y===3&&(te&130023424)===te&&500>j()-Fo?Qn(e,0):To|=t),ve(e,n)}function rd(e,n){n===0&&(e.mode&1?(n=dr,dr<<=1,!(dr&130023424)&&(dr=4194304)):n=1);var t=de();e=Je(e,n),e!==null&&(Zt(e,n,t),ve(e,t))}function Uu(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),rd(e,t)}function zu(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(t=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(b(314))}r!==null&&r.delete(n),rd(e,t)}var ad;ad=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||he.current)ge=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return ge=!1,yu(e,n,t);ge=!!(e.flags&131072)}else ge=!1,q&&n.flags&1048576&&lc(n,jr,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Fr(e,n),e=n.pendingProps;var a=it(n,le.current);tt(n,t),a=Eo(null,n,r,e,a,t);var i=Co();return n.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,me(r)?(i=!0,Xr(n)):i=!1,n.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,bo(n),a.updater=ga,n.stateNode=a,a._reactInternals=n,Qi(n,r,e,t),n=Ui(null,n,r,!0,i,t)):(n.tag=0,q&&i&&uo(n),ce(null,n,a,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Fr(e,n),e=n.pendingProps,a=r._init,r=a(r._payload),n.type=r,a=n.tag=Pu(r),e=ze(r,e),a){case 0:n=Fi(null,n,r,e,t);break e;case 1:n=Ps(null,n,r,e,t);break e;case 11:n=zs(null,n,r,e,t);break e;case 14:n=Is(null,n,r,ze(r.type,e),t);break e}throw Error(b(306,r,""))}return n;case 0:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:ze(r,a),Fi(e,n,r,a,t);case 1:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:ze(r,a),Ps(e,n,r,a,t);case 3:e:{if(qc(n),e===null)throw Error(b(387));r=n.pendingProps,i=n.memoizedState,a=i.element,gc(e,n),Yr(n,r,null,t);var o=n.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){a=ct(Error(b(423)),n),n=Rs(e,n,r,t,a);break e}else if(r!==a){a=ct(Error(b(424)),n),n=Rs(e,n,r,t,a);break e}else for(be=un(n.stateNode.containerInfo.firstChild),ye=n,q=!0,Pe=null,t=uc(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(ot(),r===a){n=Ze(e,n,t);break e}ce(e,n,r,t)}n=n.child}return n;case 5:return hc(n),e===null&&Bi(n),r=n.type,a=n.pendingProps,i=e!==null?e.memoizedProps:null,o=a.children,wi(r,a)?o=null:i!==null&&wi(r,i)&&(n.flags|=32),Oc(e,n),ce(e,n,o,t),n.child;case 6:return e===null&&Bi(n),null;case 13:return Dc(e,n,t);case 4:return yo(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=st(n,null,r,t):ce(e,n,r,t),n.child;case 11:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:ze(r,a),zs(e,n,r,a,t);case 7:return ce(e,n,n.pendingProps,t),n.child;case 8:return ce(e,n,n.pendingProps.children,t),n.child;case 12:return ce(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,a=n.pendingProps,i=n.memoizedProps,o=a.value,V($r,r._currentValue),r._currentValue=o,i!==null)if(Ve(i.value,o)){if(i.children===a.children&&!he.current){n=Ze(e,n,t);break e}}else for(i=n.child,i!==null&&(i.return=n);i!==null;){var l=i.dependencies;if(l!==null){o=i.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(i.tag===1){s=$e(-1,t&-t),s.tag=2;var p=i.updateQueue;if(p!==null){p=p.shared;var m=p.pending;m===null?s.next=s:(s.next=m.next,m.next=s),p.pending=s}}i.lanes|=t,s=i.alternate,s!==null&&(s.lanes|=t),Si(i.return,t,n),l.lanes|=t;break}s=s.next}}else if(i.tag===10)o=i.type===n.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(b(341));o.lanes|=t,l=o.alternate,l!==null&&(l.lanes|=t),Si(o,t,n),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===n){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}ce(e,n,a.children,t),n=n.child}return n;case 9:return a=n.type,r=n.pendingProps.children,tt(n,t),a=Te(a),r=r(a),n.flags|=1,ce(e,n,r,t),n.child;case 14:return r=n.type,a=ze(r,n.pendingProps),a=ze(r.type,a),Is(e,n,r,a,t);case 15:return Vc(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:ze(r,a),Fr(e,n),n.tag=1,me(r)?(e=!0,Xr(n)):e=!1,tt(n,t),Pc(n,r,a),Qi(n,r,a,t),Ui(null,n,r,!0,e,t);case 19:return Nc(e,n,t);case 22:return _c(e,n,t)}throw Error(b(156,n.tag))};function id(e,n){return Ul(e,n)}function Iu(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Le(e,n,t,r){return new Iu(e,n,t,r)}function Po(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Pu(e){if(typeof e=="function")return Po(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Zi)return 11;if(e===eo)return 14}return 2}function mn(e,n){var t=e.alternate;return t===null?(t=Le(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Ir(e,n,t,r,a,i){var o=2;if(r=e,typeof e=="function")Po(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case qn:return Tn(t.children,a,i,n);case Ji:o=8,a|=8;break;case Za:return e=Le(12,t,n,a|2),e.elementType=Za,e.lanes=i,e;case ei:return e=Le(13,t,n,a),e.elementType=ei,e.lanes=i,e;case ni:return e=Le(19,t,n,a),e.elementType=ni,e.lanes=i,e;case hl:return va(t,a,i,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case fl:o=10;break e;case gl:o=9;break e;case Zi:o=11;break e;case eo:o=14;break e;case tn:o=16,r=null;break e}throw Error(b(130,e==null?e:typeof e,""))}return n=Le(o,t,n,a),n.elementType=e,n.type=r,n.lanes=i,n}function Tn(e,n,t,r){return e=Le(7,e,r,n),e.lanes=t,e}function va(e,n,t,r){return e=Le(22,e,r,n),e.elementType=hl,e.lanes=t,e.stateNode={isHidden:!1},e}function ja(e,n,t){return e=Le(6,e,null,n),e.lanes=t,e}function $a(e,n,t){return n=Le(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Ru(e,n,t,r,a){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qa(0),this.expirationTimes=Qa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qa(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Ro(e,n,t,r,a,i,o,l,s){return e=new Ru(e,n,t,l,s),n===1?(n=1,i===!0&&(n|=8)):n=0,i=Le(3,null,null,n),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},bo(i),e}function Mu(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:On,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function od(e){if(!e)return xn;e=e._reactInternals;e:{if(Mn(e)!==e||e.tag!==1)throw Error(b(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(me(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(b(171))}if(e.tag===1){var t=e.type;if(me(t))return oc(e,t,n)}return n}function sd(e,n,t,r,a,i,o,l,s){return e=Ro(t,r,!0,e,a,i,o,l,s),e.context=od(null),t=e.current,r=de(),a=hn(t),i=$e(r,a),i.callback=n??null,fn(t,i,a),e.current.lanes=a,Zt(e,a,r),ve(e,r),e}function xa(e,n,t,r){var a=n.current,i=de(),o=hn(a);return t=od(t),n.context===null?n.context=t:n.pendingContext=t,n=$e(i,o),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=fn(a,n,o),e!==null&&(Me(e,a,o,i),Lr(e,a,o)),o}function ia(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Xs(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Mo(e,n){Xs(e,n),(e=e.alternate)&&Xs(e,n)}function Vu(){return null}var ld=typeof reportError=="function"?reportError:function(e){console.error(e)};function Vo(e){this._internalRoot=e}ba.prototype.render=Vo.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(b(409));xa(e,n,null,null)};ba.prototype.unmount=Vo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Pn(function(){xa(null,e,null,null)}),n[Ye]=null}};function ba(e){this._internalRoot=e}ba.prototype.unstable_scheduleHydration=function(e){if(e){var n=_l();e={blockedOn:null,target:e,priority:n};for(var t=0;t<an.length&&n!==0&&n<an[t].priority;t++);an.splice(t,0,e),t===0&&ql(e)}};function _o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ya(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ws(){}function _u(e,n,t,r,a){if(a){if(typeof r=="function"){var i=r;r=function(){var p=ia(o);i.call(p)}}var o=sd(n,r,e,0,null,!1,!1,"",Ws);return e._reactRootContainer=o,e[Ye]=o.current,Nt(e.nodeType===8?e.parentNode:e),Pn(),o}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var l=r;r=function(){var p=ia(s);l.call(p)}}var s=Ro(e,0,!1,null,null,!1,!1,"",Ws);return e._reactRootContainer=s,e[Ye]=s.current,Nt(e.nodeType===8?e.parentNode:e),Pn(function(){xa(n,s,t,r)}),s}function wa(e,n,t,r,a){var i=t._reactRootContainer;if(i){var o=i;if(typeof a=="function"){var l=a;a=function(){var s=ia(o);l.call(s)}}xa(n,o,e,a)}else o=_u(t,n,e,a,r);return ia(o)}Ml=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Et(n.pendingLanes);t!==0&&(ro(n,t|1),ve(n,j()),!(I&6)&&(dt=j()+500,wn()))}break;case 13:Pn(function(){var r=Je(e,1);if(r!==null){var a=de();Me(r,e,1,a)}}),Mo(e,1)}};ao=function(e){if(e.tag===13){var n=Je(e,134217728);if(n!==null){var t=de();Me(n,e,134217728,t)}Mo(e,134217728)}};Vl=function(e){if(e.tag===13){var n=hn(e),t=Je(e,n);if(t!==null){var r=de();Me(t,e,n,r)}Mo(e,n)}};_l=function(){return R};Ol=function(e,n){var t=R;try{return R=e,n()}finally{R=t}};pi=function(e,n,t){switch(n){case"input":if(ai(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var a=pa(r);if(!a)throw Error(b(90));vl(r),ai(r,a)}}}break;case"textarea":bl(e,t);break;case"select":n=t.value,n!=null&&Jn(e,!!t.multiple,n,!1)}};Bl=Uo;Sl=Pn;var Ou={usingClientEntryPoint:!1,Events:[nr,Hn,pa,El,Cl,Uo]},wt={findFiberByHostInstance:Bn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},qu={bundleType:wt.bundleType,version:wt.version,rendererPackageName:wt.rendererPackageName,rendererConfig:wt.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:en.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Tl(e),e===null?null:e.stateNode},findFiberByHostInstance:wt.findFiberByHostInstance||Vu,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wr.isDisabled&&wr.supportsFiber)try{sa=wr.inject(qu),Ne=wr}catch{}}ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ou;ke.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_o(n))throw Error(b(200));return Mu(e,n,null,t)};ke.createRoot=function(e,n){if(!_o(e))throw Error(b(299));var t=!1,r="",a=ld;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),n=Ro(e,1,!1,null,null,t,!1,r,a),e[Ye]=n.current,Nt(e.nodeType===8?e.parentNode:e),new Vo(n)};ke.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(b(188)):(e=Object.keys(e).join(","),Error(b(268,e)));return e=Tl(n),e=e===null?null:e.stateNode,e};ke.flushSync=function(e){return Pn(e)};ke.hydrate=function(e,n,t){if(!ya(n))throw Error(b(200));return wa(null,e,n,!0,t)};ke.hydrateRoot=function(e,n,t){if(!_o(e))throw Error(b(405));var r=t!=null&&t.hydratedSources||null,a=!1,i="",o=ld;if(t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),n=sd(n,null,e,1,t??null,a,!1,i,o),e[Ye]=n.current,Nt(e),r)for(e=0;e<r.length;e++)t=r[e],a=t._getVersion,a=a(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,a]:n.mutableSourceEagerHydrationData.push(t,a);return new ba(n)};ke.render=function(e,n,t){if(!ya(n))throw Error(b(200));return wa(null,e,n,!1,t)};ke.unmountComponentAtNode=function(e){if(!ya(e))throw Error(b(40));return e._reactRootContainer?(Pn(function(){wa(null,null,e,!1,function(){e._reactRootContainer=null,e[Ye]=null})}),!0):!1};ke.unstable_batchedUpdates=Uo;ke.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!ya(t))throw Error(b(200));if(e==null||e._reactInternals===void 0)throw Error(b(38));return wa(e,n,t,!1,r)};ke.version="18.3.1-next-f1338f8080-20240426";function cd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cd)}catch(e){console.error(e)}}cd(),cl.exports=ke;var Du=cl.exports,dd,js=Du;dd=js.createRoot,js.hydrateRoot;const Nu=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | Night &rsquo;26 Shell</title>
<meta name="description" content="King's Style Night '26 Shell — six looks, styled head to toe.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#0d0e10; --panel:#121316; --card:#1b1d21; --card-2:#24272c;
  --ink:#f2f3f5; --mute:#8a8e96; --dim:#5b5f67; --line:rgba(255,255,255,.08);
  --blue:#1f4dff; --blue-2:#3d64ff;
  --sw:clamp(300px,31vw,500px);
  --top:46px;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{
  font-family:"Inter","Helvetica Neue",Arial,sans-serif;
  background:var(--bg); color:var(--ink);
  -webkit-font-smoothing:antialiased; user-select:none; overflow:hidden;
}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
button:focus-visible,a:focus-visible{outline:2px solid var(--blue-2);outline-offset:2px}

/* ===== King's Style top menu (plan addition) ===== */
#topbar{
  position:fixed;left:0;right:0;top:0;height:var(--top);z-index:80;
  display:flex;align-items:center;gap:18px;padding:0 18px;
  background:#0d0e10;border-bottom:1px solid var(--line);
}
#topbar .brand{font-size:15px;font-weight:600;letter-spacing:-.01em;white-space:nowrap}
#topbar .brand span{color:var(--mute);font-weight:400}
.demo-pill{
  font-size:9px;font-weight:600;letter-spacing:.14em;color:#0d0e10;
  background:var(--ink);border-radius:999px;padding:3px 8px;white-space:nowrap;
}
#menu{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin-left:auto}
#menu::-webkit-scrollbar{display:none}
#menu button{
  white-space:nowrap;font-size:12px;font-weight:500;color:var(--mute);
  padding:7px 12px;border-radius:999px;transition:background .2s,color .2s;
}
#menu button:hover{color:var(--ink)}
#menu button.on{background:var(--ink);color:#0d0e10}
#menu button .soon{font-size:9px;color:var(--dim);margin-left:4px}
#menu button.on .soon{color:#555}

/* ===== Stage (prompt11 section 3) ===== */
#stage{
  position:fixed;left:0;right:0;top:var(--top);bottom:0;
  display:grid;grid-template-columns:minmax(0,1fr) var(--sw);
}
#runway{
  position:relative;height:100%;overflow:hidden;
  background:
    radial-gradient(60% 46% at 50% 44%, rgba(70,78,96,.32), transparent 70%),
    linear-gradient(180deg,#131418 0%,#101114 56%,#0a0b0d 74%,#0b0c0e 100%);
}
#runway::after{
  content:"";position:absolute;left:0;right:0;top:66%;height:1px;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent);
  pointer-events:none;
}
#floorGlow{
  position:absolute;left:52%;top:69%;width:70%;height:24%;border-radius:50%;
  transform:translateX(-50%);pointer-events:none;
  background:radial-gradient(closest-side, rgba(70,78,96,.32), transparent);
  transition:background .9s;
}
#runtitle{position:absolute;left:clamp(20px,4.4%,48px);top:clamp(22px,4.2vh,38px);max-width:46%;z-index:25;pointer-events:none}
#runtitle h1{font-size:clamp(26px,3.6vw,40px);font-weight:400;letter-spacing:-.025em;line-height:1}
#runtitle p{font-size:13px;color:var(--mute);margin-top:12px}
#runtitle .coll{font-size:10px;font-weight:600;letter-spacing:.18em;color:var(--dim);text-transform:uppercase;margin-bottom:8px}

/* ===== Nav pill (prompt11 section 5) ===== */
#navpill{
  position:fixed;z-index:60;height:46px;border-radius:24px;padding:0 8px;
  left:calc((100vw - var(--sw))/2);translate:-50% 0;top:calc(var(--top) + clamp(14px,2.4vh,22px));
  display:flex;align-items:center;gap:2px;
  background:rgba(28,30,35,.78);border:1px solid var(--line);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:0 10px 30px -12px rgba(0,0,0,.7);
}
#navpill .sep{width:1px;height:20px;background:var(--line);margin:0 6px}
#navpill .iconbtn{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;transition:background .2s}
#navpill .iconbtn:hover{background:rgba(255,255,255,.08)}
#navpill svg{display:block}
#bagbtn{position:relative}
#bagcount{
  position:absolute;top:2px;right:2px;min-width:16px;height:16px;border-radius:8px;
  background:var(--blue);color:#fff;font-size:10px;font-weight:600;line-height:16px;
  padding:0 4px;transform:scale(0);transition:transform .35s cubic-bezier(.3,1.8,.5,1);
}
#bagcount.show{transform:scale(1)}
#bagcount.bump{animation:bump .35s ease}
@keyframes bump{40%{transform:scale(1.5)}}
#brandtext{font-size:13px;font-weight:600;padding:0 6px 0 2px;white-space:nowrap}
#menubtn{display:grid;place-items:center;width:38px;height:38px;border-radius:50%}
#menubtn:hover{background:rgba(255,255,255,.08)}
#menubtn i{display:block;width:16px;height:1.6px;background:var(--ink);margin:2.2px 0}

/* ===== Carousel (prompt11 section 6) ===== */
#models{position:absolute;inset:0;touch-action:pan-y}
.model{
  position:absolute;width:var(--mw);height:var(--mh);margin-left:calc(var(--mw)/-2);
  transform-origin:50% 100%;pointer-events:none;will-change:transform,filter,opacity;
}
.model .fig{
  position:absolute;inset:0;background-repeat:no-repeat;background-position:center bottom;background-size:contain;
  -webkit-box-reflect:below -2px linear-gradient(transparent 68%,rgba(255,255,255,.22));
}
.model .hit{
  position:absolute;left:29%;right:29%;top:3%;bottom:2%;pointer-events:auto;cursor:none;padding:0;z-index:5;
}
.model.c .hit{cursor:default}
.model.hidden{display:none}

/* VIEW cursor + pins (section 6.6-6.7) */
#view{
  position:fixed;z-index:90;width:58px;height:58px;border-radius:50%;background:#fff;color:#0d0e10;
  display:grid;place-items:center;font-size:8px;font-weight:600;letter-spacing:.18em;
  pointer-events:none;transform:translate(-50%,-50%) scale(0);transition:transform .35s cubic-bezier(.3,1.4,.5,1);
}
#view.on{transform:translate(-50%,-50%) scale(1)}
.pins{position:absolute;inset:0;pointer-events:none;z-index:6}
.pin{
  position:absolute;width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:50%;pointer-events:auto;
  background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.85);
  backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
  display:grid;place-items:center;cursor:pointer;
  animation:pinpop .45s cubic-bezier(.3,1.6,.5,1) both;
}
.pin::before{
  content:"";position:absolute;inset:-1px;border-radius:50%;border:1px solid rgba(255,255,255,.7);
  animation:pulse 2.2s ease-out infinite;
}
.pin i{width:6px;height:6px;border-radius:50%;background:#fff;display:block}
.pin .tip{
  position:absolute;left:32px;top:50%;transform:translateY(-50%) translateX(4px);white-space:nowrap;
  background:rgba(20,22,26,.85);border:1px solid var(--line);border-radius:10px;
  padding:7px 10px;font-size:12px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;
}
.pin .tip b{font-weight:600}
.pin .tip span{color:var(--mute)}
.pin.show .tip,.pin:hover .tip{opacity:1;transform:translateY(-50%) translateX(0)}
.pin.lit{border-color:rgba(61,100,255,.8);background:rgba(31,77,255,.35)}
@keyframes pinpop{from{transform:scale(0)}}
@keyframes pulse{0%{transform:scale(.6);opacity:1}100%{transform:scale(1.7);opacity:0}}

/* Bottom controls (section 7) */
#ctrl{
  position:absolute;left:clamp(16px,4.4%,48px);right:clamp(16px,4.4%,48px);
  bottom:clamp(14px,2.8vh,24px);height:40px;z-index:30;
  display:flex;align-items:center;gap:14px;
}
.arrowbtn{
  width:40px;height:40px;border-radius:50%;display:grid;place-items:center;flex:none;
  transition:background .2s,transform .1s;
}
.arrowbtn:hover{background:rgba(255,255,255,.08)}
.arrowbtn:active{transform:scale(.92)}
#timeline{display:flex;gap:6px;max-width:520px}
.seg{width:52px;text-align:left;padding:4px 0;transition:width .6s cubic-bezier(.7,0,.2,1),opacity .3s}
.seg .track{display:block;height:2px;background:rgba(255,255,255,.18);border-radius:1px;overflow:hidden}
.seg .fill{display:block;height:100%;width:0;background:var(--ink)}
.seg .lbl{display:flex;gap:6px;align-items:baseline;margin-top:6px;font-size:10px;color:var(--mute);white-space:nowrap}
.seg .name{opacity:0;transition:opacity .3s;color:var(--ink)}
.seg.active{width:150px}
.seg.active .name{opacity:1}
.seg.done .fill{width:100%}
.seg.off{opacity:.22;pointer-events:none}
@media(max-width:1100px){.seg{width:30px}.seg.active{width:120px}}
#playbtn{margin-left:auto;width:36px;height:36px}

/* ===== Sidebar (section 8) ===== */
#side{
  background:var(--panel);border-left:1px solid var(--line);height:100%;overflow-y:auto;
  padding:clamp(20px,3.3vh,30px) clamp(16px,1.9vw,28px) clamp(18px,3vh,28px);
  display:flex;flex-direction:column;
}
#sidehead{display:flex;align-items:baseline;justify-content:space-between}
#sidehead h2{font-size:20px;font-weight:400}
#sidehead h2 span{color:var(--mute)}
#piececount{font-size:10px;font-weight:500;letter-spacing:.14em;color:var(--mute)}
#looktag{margin-top:10px;font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase}
#looktag .g{color:var(--blue-2)}
#cards{display:flex;flex-direction:column;gap:12px;margin-top:22px}
.card{
  height:clamp(104px,13.8vh,124px);border-radius:16px;background:var(--card);
  border:1px solid var(--line);padding:12px;display:flex;gap:18px;position:relative;
  transition:border-color .25s,background .25s;
}
.card.lit{border-color:rgba(61,100,255,.8);background:#1d2130}
.thumb{
  width:calc((clamp(104px,13.8vh,124px) - 24px) * .8);flex:none;border-radius:10px;
  background-color:var(--card-2);background-repeat:no-repeat;position:relative;overflow:hidden;
}
.thumb .n{position:absolute;top:5px;right:6px;font-size:9px;font-weight:600;color:rgba(255,255,255,.75)}
.cinfo{min-width:0;display:flex;flex-direction:column;padding-right:36px}
.cname{font-size:14px;font-weight:500;line-height:1.25}
.cprice{font-size:13px;color:var(--mute);margin-top:3px}
.cmeta{font-size:11px;color:var(--dim);line-height:1.45;margin-top:6px}
.premium{
  align-self:flex-start;margin-top:7px;font-size:9px;font-weight:600;letter-spacing:.12em;
  color:#0d0e10;background:var(--ink);border-radius:999px;padding:3px 8px;text-transform:uppercase;
}
.addbtn{
  position:absolute;right:12px;bottom:12px;width:32px;height:32px;border-radius:50%;
  border:1px solid var(--line);display:grid;place-items:center;font-size:17px;line-height:1;
  transition:background .25s,transform .3s,border-color .25s;
}
.addbtn:hover{background:rgba(255,255,255,.08)}
.addbtn.in{background:var(--blue);border-color:var(--blue);transform:rotate(45deg)}
.card .skel{display:none;position:absolute;inset:0;border-radius:16px;background:var(--card);padding:12px;gap:18px}
.card.out .real{opacity:0;filter:blur(6px);transform:translateY(6px)}
.card .real{transition:opacity .35s,filter .35s,transform .45s;display:flex;gap:18px;width:100%}
.card.out .skel{display:flex}
.skel .sb{border-radius:8px;background:linear-gradient(90deg,#202328,#2a2e34,#202328);background-size:200% 100%;animation:shim 1.1s linear infinite}
@keyframes shim{to{background-position:-200% 0}}
#bundle{margin-top:auto;padding-top:26px}
#btext{font-size:13px;font-weight:500}
#bsub{font-size:11px;color:var(--mute);margin-top:3px}
#bprices{display:flex;align-items:baseline;gap:10px;justify-content:flex-end;margin-top:-30px}
#bwas{font-size:11px;color:var(--dim);text-decoration:line-through}
#bnow{font-size:22px;font-weight:500}
#cta{
  position:relative;overflow:hidden;margin-top:18px;height:54px;border-radius:28px;width:100%;
  background:var(--blue);color:#fff;font-size:12px;font-weight:600;letter-spacing:.08em;
  display:flex;align-items:center;justify-content:center;gap:10px;transition:background .2s,transform .1s;
}
#cta:hover{background:var(--blue-2)}
#cta:active{transform:scale(.985)}
#cta .arr{transition:transform .2s}
#cta:hover .arr{transform:translateX(4px)}
#cta .sweep{position:absolute;inset:0;background:rgba(255,255,255,.9);transform:scaleX(0);transform-origin:left;pointer-events:none}
#cta.go .sweep{animation:sweep .7s ease forwards}
@keyframes sweep{to{transform:scaleX(1);opacity:0}}
#toast{
  position:fixed;z-index:95;left:50%;top:clamp(70px,9vh,84px);transform:translate(-50%,-10px);
  background:rgba(20,22,26,.85);border:1px solid var(--line);border-radius:999px;
  padding:9px 16px;font-size:12px;opacity:0;pointer-events:none;transition:opacity .3s,transform .3s;
  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);white-space:nowrap;max-width:92vw;
}
#toast.show{opacity:1;transform:translate(-50%,0)}
.flyer{position:fixed;z-index:1000;pointer-events:none;border-radius:10px;background-color:var(--card-2);background-repeat:no-repeat}
#demo-note{margin-top:14px;font-size:11px;color:var(--dim);line-height:1.5}

/* ===== Phone (section 3) ===== */
@media(max-width:820px){
  :root{--sw:100vw}
  #topbar{gap:10px;padding:0 10px}
  #topbar .brand span{display:none}
  body{overflow:auto}
  #stage{display:block;position:static;margin-top:var(--top)}
  #runway{height:min(86svh,760px)}
  #side{border-left:0;border-top:1px solid var(--line);min-height:50vh}
  #runtitle{top:78px}
  #navpill{left:50%}
  .seg{width:22px}.seg.active{width:44px}
  .seg .name{display:none}
  #view{display:none}
}
@media(prefers-reduced-motion:reduce){
  .pin::before,.skel .sb{animation:none}
}
</style>
<style id="ks-unify">#topbar .brand{display:none!important}#navpill #menubtn,#navpill #homelink,#navpill #brandtext,#navpill .iconbtn[data-soon],#navpill .sep{display:none!important}</style>
<style id="ks-nocart">#bagbtn,#navpill{display:none!important}</style>
</head>
<body>

<header id="topbar">
  <div class="brand">King's Style <span>Night &rsquo;26 Shell</span></div>
  
  <nav id="menu" aria-label="Shop categories">
    <button data-f="all" class="on">All Premium</button>
    <button data-f="women">Women</button>
    <button data-f="men">Men</button>
        <button type="button" onclick="location.href='trylook/index.html'">Gen Z</button>
    <button data-f="kids">Kids</button>
    <button data-f="baby">Baby</button>
  </nav>
</header>

<main id="stage">
  <section id="runway" aria-label="Runway looks">
    <div id="floorGlow"></div>
    <div id="runtitle">
      <div class="coll">Collection</div>
      <h1>Night &rsquo;26 Shell</h1>
      <p>Six looks, styled head to toe. Tap a pin to see the piece.</p>
    </div>

    <div id="navpill">
      <button id="menubtn" aria-label="Menu"><span><i></i><i></i></span></button>
      <span class="sep"></span>
      <button class="iconbtn" aria-label="King's Style home" id="homelink">
        <svg width="40" height="20" viewBox="0 0 40 20" fill="#fff" aria-hidden="true"><path d="M2 15Q10 3 20 9Q26 3 38 11Q29 11 23 15Q13 19 2 15Z"/></svg>
      </button>
      <span id="brandtext">King's Style</span>
      <span class="sep"></span>
      <button class="iconbtn" aria-label="Search" data-soon="Search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></button>
      <button class="iconbtn" aria-label="Account" data-soon="Account"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5"/></svg></button>
      <button class="iconbtn" id="bagbtn" aria-label="Bag">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><path d="M5 8h14l-1.1 12H6.1L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>
        <span id="bagcount">0</span>
      </button>
    </div>

    <div id="models"></div>

    <div id="ctrl">
      <button class="arrowbtn" id="prevbtn" aria-label="Previous look"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.4"><path d="M20 12H4M9 6l-6 6 6 6"/></svg></button>
      <div id="timeline" role="tablist" aria-label="Looks"></div>
      <button class="arrowbtn" id="playbtn" aria-label="Pause autoplay"></button>
      <button class="arrowbtn" id="nextbtn" aria-label="Next look"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.4"><path d="M4 12h16M15 6l6 6-6 6"/></svg></button>
    </div>
  </section>

  <aside id="side" aria-label="In this look">
    <div id="sidehead"><h2>In this <span>look</span></h2><span id="piececount">2 PIECES</span></div>
    <div id="looktag"></div>
    <div id="cards"></div>
    <div id="bundle">
      <div id="btext">Complete the look</div>
      <div id="bsub">Bundle all 2 and save 10%</div>
      <div id="bprices"><span id="bwas"></span><span id="bnow"></span></div>
      <button id="cta"><span class="sweep"></span><span id="ctalabel">ADD FULL LOOK TO BAG</span><span class="arr">&rarr;</span></button>
      <p id="demo-note">Premium looks, priced in UGX. Free shipping over UGX 555,000.</p>
    </div>
  </aside>
</main>

<div id="view" aria-hidden="true">VIEW</div>
<div id="toast" role="status" aria-live="polite"></div>

<script>
"use strict";
/* ===== Data: prompt11 sections 1, 4, 6.7 + King's Style tags (plan Phase 1) ===== */
const LOOKS = [
  {name:"Cobalt Shell", gender:"women", tone:"rgba(40,80,255,.30)",
   img:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_092602_2edcdd38-47f9-40ca-b2f0-3d1196e356ed.png&w=900&q=85",
   pieces:[
     {name:"Cobalt Rain Shell", price:1572500, fabric:"Technical rain shell fabric", y0:300, y1:1080, pin:[.60,.30]},
     {name:"Wide Cargo Pant", price:610500, fabric:"Wide cargo twill", y0:1020, y1:2010, pin:[.38,.70]}]},
  {name:"Silver Signal", gender:"men", tone:"rgba(200,210,230,.24)",
   img:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_092602_489603db-d621-4dac-8dad-0aaf42f0d15c.png&w=900&q=85",
   pieces:[
     {name:"Mirror Down Parka", price:2405000, fabric:"Metallic shell, down fill", y0:230, y1:1100, pin:[.62,.30]},
     {name:"Straight Tech Trouser", price:666000, fabric:"Straight tech twill", y0:1040, y1:2010, pin:[.38,.72]}]},
  {name:"Night Run", gender:"men", tone:"rgba(70,78,96,.32)",
   img:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_092516_b5bd2ecc-b375-46e1-bb83-eca3e17f818b.png&w=900&q=85",
   pieces:[
     {name:"Storm Hooded Shell", price:1443000, fabric:"Hooded technical shell fabric", y0:230, y1:1040, pin:[.62,.30]},
     {name:"Wide Cargo Pant", price:610500, fabric:"Wide cargo twill", y0:1000, y1:2010, pin:[.38,.70]}]},
  {name:"Long Hour", gender:"women", tone:"rgba(80,86,100,.30)",
   img:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_092601_1b201cc2-e88d-4501-80a3-6907b149777a.png&w=900&q=85",
   pieces:[
     {name:"Hooded Long Parka", price:2664000, fabric:"Long hooded parka, down fill", y0:260, y1:1440, pin:[.62,.36]},
     {name:"Straight Tech Trouser", price:666000, fabric:"Straight tech twill", y0:1360, y1:2010, pin:[.40,.82]}]},
  {name:"Gallery Opening", gender:"men", tone:"rgba(90,96,110,.30)",
   img:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_092603_fceeb6f1-9ee2-4883-8e0f-3327ae0bab7a.png&w=900&q=85",
   pieces:[
     {name:"Quilted Down Vest", price:1147000, fabric:"Quilted down proof nylon, down fill", y0:240, y1:1110, pin:[.58,.30]},
     {name:"Graphite Cargo Pant", price:647500, fabric:"Graphite cargo twill", y0:1060, y1:2010, pin:[.38,.70]}]},
  {name:"Soft Static", gender:"women", tone:"rgba(110,112,120,.26)",
   img:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_092602_91acecdf-be55-4f27-b413-012a4615763a.png&w=900&q=85",
   pieces:[
     {name:"Graphite Fleece Half Zip", price:777000, fabric:"Graphite fleece knit", y0:320, y1:1000, pin:[.60,.28]},
     {name:"Pleated Wide Trouser", price:721500, fabric:"Pleated wide twill", y0:940, y1:2010, pin:[.40,.70]}]},
];
const GENDER_LABEL = {women:"Women · Adults 18+", men:"Men · Adults 18+"};
const DEPTH = [
  [0,   0, 1,   0,  0, 1,   1],
  [1, 160, .94, 12, 1.2, .90, 1],
  [2, 284, .85, 59, 4,  .72, 1],
  [3, 362, .78, 95, 8,  .55, .55],
  [3.6,392,.74,110, 11, .48, 0],
];
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const money = v => "UGX " + Math.round(v).toLocaleString("en-US");
const $ = s => document.querySelector(s);

/* ===== State ===== */
let list = [0,1,2,3,4,5];      // look indices in the current filter
let pos = 2;                   // carousel position in list slots (start: Night Run)
let activeLook = 2;
let animating = false, tween = null;
let playing = !REDUCED;
let dwellStart = performance.now();
let dragging = false, justDraggedAt = 0;
let swapToken = 0;
const bag = new Set();         // keys "lookIdx:pieceIdx"

const runway = $("#runway"), modelsEl = $("#models"), floorGlow = $("#floorGlow");
const timelineEl = $("#timeline"), cardsEl = $("#cards"), toastEl = $("#toast");
const viewEl = $("#view"), bagCountEl = $("#bagcount"), playBtn = $("#playbtn");

/* Build model elements */
const modelEls = LOOKS.map((look, i) => {
  const m = document.createElement("div");
  m.className = "model"; m.dataset.look = i;
  const fig = document.createElement("div"); fig.className = "fig";
  fig.style.backgroundImage = \`url("\${look.img}")\`;
  const pins = document.createElement("div"); pins.className = "pins";
  const hit = document.createElement("button");
  hit.className = "hit"; hit.type = "button";
  hit.setAttribute("aria-label", \`View look: \${look.name}\`);
  hit.addEventListener("click", () => {
    if (performance.now() - justDraggedAt < 250 || animating) return;
    const slot = list.indexOf(i);
    if (slot >= 0 && slot !== Math.round(pos)) goToSlot(slot);
  });
  m.append(fig, pins, hit);
  modelsEl.appendChild(m);
  return {root:m, fig, pins, hit};
});

/* Build timeline segments */
const segs = LOOKS.map((look, i) => {
  const b = document.createElement("button");
  b.className = "seg"; b.type = "button";
  b.setAttribute("aria-label", \`Look \${i+1}: \${look.name}\`);
  b.innerHTML = \`<span class="track"><span class="fill"></span></span><span class="lbl"><span>\${String(i+1).padStart(2,"0")}</span><span class="name">\${look.name}</span></span>\`;
  b.addEventListener("click", () => { const s = list.indexOf(i); if (s >= 0) goToSlot(s); });
  timelineEl.appendChild(b);
  return b;
});

function setPlayIcon(){
  playBtn.innerHTML = playing
    ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'
    : '<svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M7 4.5v15l13-7.5z"/></svg>';
  playBtn.setAttribute("aria-label", playing ? "Pause autoplay" : "Play autoplay");
}
setPlayIcon();

/* ===== Geometry (prompt11 section 6.1) ===== */
let G = {MH:0, MW:0, U:1, CX:0, FEET:0, W:0, H:0};
function measure(){
  const narrow = innerWidth <= 820;
  const rw = runway.clientWidth, rh = runway.clientHeight;
  const MH = Math.min(rh * (narrow ? .66 : .705), rw * (narrow ? 1.05 : .92));
  G = { MH, MW: MH * 421/634, U: MH/634, CX: rw * (narrow ? .5 : .523), FEET: rh * (narrow ? .86 : .85), W: rw, H: rh };
  runway.style.setProperty("--mh", MH + "px");
  runway.style.setProperty("--mw", G.MW + "px");
}
addEventListener("resize", () => { measure(); applyCrops(); });
if ("ResizeObserver" in window) new ResizeObserver(() => { measure(); }).observe(runway);

/* Depth interpolation (section 6.3) */
function depthAt(a){
  a = Math.min(a, 3.6);
  for (let k = 1; k < DEPTH.length; k++){
    if (a <= DEPTH[k][0]){
      const p = DEPTH[k-1], q = DEPTH[k], t = (a - p[0]) / (q[0] - p[0]);
      return p.map((v, j) => v + (q[j] - v) * t);
    }
  }
  return DEPTH[DEPTH.length-1];
}
const wrapDelta = (d, n) => { d = ((d % n) + n) % n; return d >= n/2 ? d - n : d; };
const slotOf = lookIdx => list.indexOf(lookIdx);

/* Render one frame: place every model in the active list */
function renderFrame(){
  const n = list.length;
  list.forEach((lookIdx, slot) => {
    const el = modelEls[lookIdx].root;
    const d = wrapDelta(slot - pos, n);
    const [ , x, sc, lift, blur, br, op] = depthAt(Math.abs(d));
    const xx = x * G.U * Math.sign(d || 1);
    el.style.transform = \`translate3d(\${G.CX + xx}px, \${G.FEET - lift * G.U - G.MH}px, 0) scale(\${sc})\`;
    el.style.filter = \`blur(\${blur * Math.max(.6, G.U)}px) brightness(\${br})\`;
    el.style.opacity = op;
    el.style.zIndex = 100 - Math.round(Math.abs(d) * 10);
    el.classList.toggle("c", Math.abs(d) < .5);
  });
}

/* ===== go(): continuous slide (section 6.4) ===== */
const easeOut = t => 1 - Math.pow(1 - t, 4.2);
function goToSlot(targetSlot, dir){
  const n = list.length;
  if (n < 2 || animating) return;
  let d = wrapDelta(targetSlot - pos, n);
  if (dir && Math.abs(Math.abs(d) - n/2) < 1e-9) d = dir * Math.abs(d);
  if (Math.abs(d) < 1e-9) return;
  const destLook = list[((Math.round(targetSlot) % n) + n) % n];
  startLookChange(destLook);
  const from = pos, to = pos + d;
  const dur = REDUCED ? 0 : 760 + (Math.abs(d) - 1) * 140;
  if (dur === 0){ pos = ((to % n) + n) % n; finishLookChange(); return; }
  animating = true;
  tween = {from, to, start: performance.now(), dur};
}
function finishLookChange(){
  animating = false; tween = null;
  const n = list.length;
  pos = ((pos % n) + n) % n;
  dwellStart = performance.now();
  buildPins();
}
function currentSlot(){ return ((Math.round(pos) % list.length) + list.length) % list.length; }

/* VIEW cursor (section 6.6): checked every frame */
let lastPointer = null, pointerFine = matchMedia("(hover: hover) and (pointer: fine)").matches;
addEventListener("pointermove", e => {
  lastPointer = {x: e.clientX, y: e.clientY};
  viewEl.style.left = e.clientX + "px"; viewEl.style.top = e.clientY + "px";
}, {passive:true});
function updateViewCursor(){
  if (!pointerFine || !lastPointer || animating || dragging){ viewEl.classList.remove("on"); return; }
  const el = document.elementFromPoint(lastPointer.x, lastPointer.y);
  const hit = el && el.closest ? el.closest(".hit") : null;
  const lookIdx = hit ? +hit.parentElement.dataset.look : -1;
  const show = lookIdx >= 0 && lookIdx !== activeLook && slotOf(lookIdx) >= 0;
  viewEl.classList.toggle("on", !!show);
}

/* Main loop */
function loop(now){
  if (tween){
    const t = Math.min(1, (now - tween.start) / tween.dur);
    pos = tween.from + (tween.to - tween.from) * easeOut(t);
    if (t >= 1) finishLookChange();
  }
  renderFrame();
  updateViewCursor();
  /* Autoplay (section 7): 5.2s dwell, segment fill grows */
  if (playing && !animating && !dragging && !REDUCED){
    const el = now - dwellStart;
    const seg = segs[activeLook];
    const fill = seg && seg.querySelector(".fill");
    if (fill) fill.style.width = Math.min(100, el / 5200 * 100) + "%";
    if (el >= 5200){ dwellStart = now; goToSlot(currentSlot() + 1, +1); }
  }
  requestAnimationFrame(loop);
}

/* ===== Look change: sidebar swap, glow, timeline (sections 6.4, 7, 8.2) ===== */
function startLookChange(destLook, instant){
  activeLook = destLook;
  floorGlow.style.background = \`radial-gradient(closest-side, \${LOOKS[destLook].tone}, transparent)\`;
  modelEls.forEach(m => m.pins.innerHTML = "");
  refreshTimeline();
  const token = ++swapToken;
  if (instant || REDUCED){
    fillCards(destLook);
    if (instant) buildPins();
    return;
  }
  cardsEl.querySelectorAll(".card").forEach(c => c.classList.add("out"));
  setTimeout(() => {
    if (token !== swapToken) return;
    fillCards(destLook, true);
    const cards = cardsEl.querySelectorAll(".card");
    setTimeout(() => { if (token === swapToken && cards[0]) cards[0].classList.remove("out"); }, 180);
    setTimeout(() => { if (token === swapToken && cards[1]) cards[1].classList.remove("out"); }, 320);
  }, 420);
}
function refreshTimeline(){
  const cur = slotOf(activeLook);
  segs.forEach((seg, i) => {
    const s = slotOf(i);
    seg.classList.toggle("off", s < 0);
    seg.classList.toggle("active", i === activeLook);
    seg.classList.toggle("done", s >= 0 && cur >= 0 && s < cur);
    const f = seg.querySelector(".fill");
    if (f) f.style.width = (s >= 0 && cur >= 0 && s < cur) ? "100%" : "0%";
  });
}

/* ===== Pins on the centre model (section 6.7) ===== */
function buildPins(){
  modelEls.forEach(m => m.pins.innerHTML = "");
  if (animating) return;
  const holder = modelEls[activeLook].pins;
  LOOKS[activeLook].pieces.forEach((pc, k) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "pin"; b.dataset.piece = k;
    b.style.left = (pc.pin[0] * 100) + "%";
    b.style.top = (pc.pin[1] * 100) + "%";
    b.style.animationDelay = \`\${120 + k * 120}ms\`;
    b.setAttribute("aria-label", \`\${pc.name}, \${money(pc.price)}\`);
    b.innerHTML = \`<i></i><span class="tip"><b>\${pc.name}</b> <span>\${money(pc.price)}</span></span>\`;
    b.addEventListener("click", e => {
      e.stopPropagation();
      const was = b.classList.contains("show");
      holder.querySelectorAll(".pin").forEach(x => x.classList.remove("show"));
      if (!was) b.classList.add("show");
    });
    b.addEventListener("mouseenter", () => litCard(k, true));
    b.addEventListener("mouseleave", () => litCard(k, false));
    holder.appendChild(b);
  });
}
function litCard(k, on){
  const c = cardsEl.querySelector(\`.card[data-piece="\${k}"]\`);
  if (c) c.classList.toggle("lit", on);
  const pin = modelEls[activeLook].pins.querySelector(\`.pin[data-piece="\${k}"]\`);
  if (pin) pin.classList.toggle("lit", on);
}
cardsEl.addEventListener("pointerover", e => {
  const c = e.target.closest(".card"); if (c) litCard(+c.dataset.piece, true);
});
cardsEl.addEventListener("pointerout", e => {
  const c = e.target.closest(".card"); if (c) litCard(+c.dataset.piece, false);
});

/* ===== Sidebar cards (section 8.1) + King's Style labels ===== */
function fillCards(lookIdx, animateOut){
  const look = LOOKS[lookIdx];
  $("#looktag").innerHTML = \`\${String(lookIdx+1).padStart(2,"0")} — \${look.name} &middot; <span class="g">\${GENDER_LABEL[look.gender]}</span>\`;
  cardsEl.innerHTML = look.pieces.map((pc, k) => \`
    <article class="card\${animateOut ? " out" : ""}" data-piece="\${k}">
      <div class="real">
        <div class="thumb" data-look="\${lookIdx}" data-piece="\${k}"><span class="n">\${k+1}</span></div>
        <div class="cinfo">
          <div class="cname">\${pc.name}</div>
          <div class="cprice">\${money(pc.price)}</div>
          <div class="cmeta">\${GENDER_LABEL[look.gender]}<br>\${pc.fabric} &middot; Sizes S to XL</div>
          <span class="premium">Premium</span>
        </div>
        <button class="addbtn\${bag.has(lookIdx+":"+k) ? " in" : ""}" data-add="\${k}" aria-label="Add \${pc.name} to bag">+</button>
      </div>
      <div class="skel"><div class="sb" style="width:calc((clamp(104px,13.8vh,124px) - 24px) * .8)"></div>
        <div style="flex:1;display:flex;flex-direction:column;gap:8px"><div class="sb" style="height:12px;width:70%"></div><div class="sb" style="height:10px;width:45%"></div></div></div>
    </article>\`).join("");
  requestAnimationFrame(applyCrops);
  animateBundle(lookIdx);
  refreshCTA();
}
function applyCrops(){
  document.querySelectorAll(".thumb").forEach(th => {
    const li = +th.dataset.look, pi = +th.dataset.piece;
    const pc = LOOKS[li].pieces[pi];
    const tw = th.clientWidth, thh = th.clientHeight;
    if (!tw || !thh) return;
    const k = Math.min(thh / ((pc.y1 - pc.y0) * 900/2048), tw / (560 * 900/2048));
    th.style.backgroundImage = \`url("\${LOOKS[li].img}")\`;
    th.style.backgroundSize = \`\${900*k}px \${1355*k}px\`;
    th.style.backgroundPosition = \`50% \${-(pc.y0 * 900/2048 * k)}px\`;
  });
}

/* Bundle price count (section 8.1) */
let bundleShown = {was:0, now:0}, bundleAnim = null;
function animateBundle(lookIdx){
  const sum = LOOKS[lookIdx].pieces.reduce((a,p) => a + p.price, 0);
  const target = {was:sum, now:sum * .9};
  const from = {...bundleShown};
  if (bundleShown.was === 0 || REDUCED){
    bundleShown = target;
    $("#bwas").textContent = money(target.was);
    $("#bnow").textContent = money(target.now);
    return;
  }
  const t0 = performance.now();
  cancelAnimationFrame(bundleAnim);
  const step = now => {
    const t = Math.min(1, (now - t0) / 600);
    const e = 1 - Math.pow(1 - t, 3);
    bundleShown = {was: from.was + (target.was - from.was) * e, now: from.now + (target.now - from.now) * e};
    $("#bwas").textContent = money(bundleShown.was);
    $("#bnow").textContent = money(bundleShown.now);
    if (t < 1) bundleAnim = requestAnimationFrame(step);
  };
  bundleAnim = requestAnimationFrame(step);
}

/* ===== Bag behaviour (section 8.3) ===== */
let toastTimer = null;
function toast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1700);
}
function refreshBagUI(){
  bagCountEl.textContent = bag.size;
  bagCountEl.classList.toggle("show", bag.size > 0);
  bagCountEl.classList.remove("bump"); void bagCountEl.offsetWidth; bagCountEl.classList.add("bump");
  cardsEl.querySelectorAll(".addbtn").forEach(b => {
    b.classList.toggle("in", bag.has(activeLook + ":" + b.dataset.add));
  });
  refreshCTA();
}
function refreshCTA(){
  const both = LOOKS[activeLook].pieces.every((_,k) => bag.has(activeLook+":"+k));
  $("#ctalabel").textContent = both ? "FULL LOOK IN BAG" : "ADD FULL LOOK TO BAG";
}
function flyToBag(fromEl, lookIdx, pieceIdx){
  if (REDUCED || !fromEl) return;
  const r = fromEl.getBoundingClientRect(), b = $("#bagbtn").getBoundingClientRect();
  const f = document.createElement("div");
  f.className = "flyer";
  f.style.left = r.left + "px"; f.style.top = r.top + "px";
  f.style.width = r.width + "px"; f.style.height = r.height + "px";
  f.style.backgroundImage = fromEl.style.backgroundImage || \`url("\${LOOKS[lookIdx].img}")\`;
  f.style.backgroundSize = fromEl.style.backgroundSize || "cover";
  f.style.backgroundPosition = fromEl.style.backgroundPosition || "center";
  document.body.appendChild(f);
  const dx = b.left + b.width/2 - (r.left + r.width/2);
  const dy = b.top + b.height/2 - (r.top + r.height/2);
  const sc = 12 / Math.max(r.width, 1);
  const anim = f.animate([
    {transform:"translate(0,0) scale(1)", opacity:1},
    {transform:\`translate(\${dx}px,\${dy}px) scale(\${sc})\`, opacity:1},
  ], {duration:750, easing:"cubic-bezier(.6,0,.2,1)"});
  anim.onfinish = () => f.remove();
}
function addPiece(lookIdx, pieceIdx, fromEl, fly){
  const key = lookIdx + ":" + pieceIdx;
  if (bag.has(key)) return false;
  bag.add(key);
  if (fly) flyToBag(fromEl, lookIdx, pieceIdx);
  setTimeout(refreshBagUI, fly ? 700 : 0);
  return true;
}
cardsEl.addEventListener("click", e => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  const k = +btn.dataset.add, key = activeLook + ":" + k;
  const pc = LOOKS[activeLook].pieces[k];
  if (bag.has(key)){
    bag.delete(key); refreshBagUI(); toast("Removed from bag");
  } else {
    const thumb = cardsEl.querySelector(\`.thumb[data-piece="\${k}"]\`);
    addPiece(activeLook, k, thumb, true);
    toast(\`\${pc.name} added\`);
  }
});
$("#cta").addEventListener("click", () => {
  const cta = $("#cta");
  cta.classList.remove("go"); void cta.offsetWidth; cta.classList.add("go");
  const missing = LOOKS[activeLook].pieces.map((_,k) => k).filter(k => !bag.has(activeLook+":"+k));
  if (!missing.length){ toast("Full look already in your bag"); return; }
  missing.forEach((k, i) => {
    setTimeout(() => {
      const thumb = cardsEl.querySelector(\`.thumb[data-piece="\${k}"]\`);
      addPiece(activeLook, k, thumb, true);
    }, i * 120);
  });
  toast(\`\${LOOKS[activeLook].name} — full look added · saved 10%\`);
});

/* ===== Controls: arrows, keys, play, drag (sections 6.5, 7) ===== */
$("#prevbtn").addEventListener("click", () => goToSlot(currentSlot() - 1, -1));
$("#nextbtn").addEventListener("click", () => goToSlot(currentSlot() + 1, +1));
playBtn.addEventListener("click", () => { playing = !playing; setPlayIcon(); dwellStart = performance.now(); });
addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") goToSlot(currentSlot() - 1, -1);
  else if (e.key === "ArrowRight") goToSlot(currentSlot() + 1, +1);
  else if (e.key === " " && !e.target.closest("button,input,a")){ e.preventDefault(); playing = !playing; setPlayIcon(); }
});
let dragStart = null;
runway.addEventListener("pointerdown", e => {
  if (animating || e.target.closest("#ctrl,#navpill,.pin")) return;
  dragStart = {x:e.clientX, pos0:pos, moved:false};
});
addEventListener("pointermove", e => {
  if (!dragStart || animating) return;
  const dx = e.clientX - dragStart.x;
  if (!dragStart.moved && Math.abs(dx) > 6) dragStart.moved = true;
  if (dragStart.moved){ dragging = true; pos = dragStart.pos0 - dx / (170 * G.U); }
}, {passive:true});
addEventListener("pointerup", () => {
  if (dragStart && dragStart.moved){
    dragging = false; justDraggedAt = performance.now();
    goToSlot(Math.round(pos));
  }
  dragStart = null;
});

/* ===== King's Style menu filter (plan Phase 1) ===== */
document.querySelectorAll("#menu button").forEach(btn => {
  btn.addEventListener("click", () => {
    const f = btn.dataset.f;
    if (!f) return; /* Gen Z button: page link, not a filter */
    if (f === "teens" || f === "kids" || f === "baby"){
      const label = {teens:"Teens", kids:"Kids", baby:"Baby"}[f];
      toast(\`\${label} shop the collection\`);
      return;
    }
    document.querySelectorAll("#menu button").forEach(b => b.classList.remove("on"));
    btn.classList.add("on");
    const newList = f === "all" ? [0,1,2,3,4,5] : LOOKS.map((l,i) => l.gender === f ? i : -1).filter(i => i >= 0);
    if (newList.join() === list.join()) return;
    const was = activeLook;
    animating = false; tween = null; dragging = false;
    list = newList;
    LOOKS.forEach((_, i) => modelEls[i].root.classList.toggle("hidden", slotOf(i) < 0));
    const slot = slotOf(was);
    pos = slot >= 0 ? slot : 0;
    startLookChange(list[Math.round(pos)], true);
    toast(f === "all" ? "Showing all premium looks" : \`Showing \${f === "women" ? "Women" : "Men"} Adults looks\`);
  });
});

/* Pill buttons: demo actions */
document.querySelectorAll("[data-soon]").forEach(b =>
  b.addEventListener("click", () => toast(\`\${b.dataset.soon}\`)));
$("#menubtn").addEventListener("click", () => toast("Menu"));
$("#homelink").addEventListener("click", () => { document.querySelector('#menu [data-f="all"]').click(); toast("King's Style — Night '26"); });
$("#bagbtn").addEventListener("click", () => toast(bag.size ? \`Bag: \${bag.size} item\${bag.size>1?"s":""}\` : "Bag is empty"));

/* ===== Init ===== */
LOOKS.forEach(l => { const im = new Image(); if (im.decode) im.decode().catch(()=>{}); im.src = l.img; });
measure();
fillCards(2, false);
refreshTimeline();
requestAnimationFrame(() => { measure(); applyCrops(); buildPins(); });
setTimeout(applyCrops, 400);
requestAnimationFrame(loop);
<\/script>
</body>
</html>
`,Ku=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#ffffff">
<title>King's Style | Gen Z · Try the Look Runway</title>
<meta name="description" content="Six looks, styled head to toe. Explore the runway, isolate a look, and tap a pin to see the piece.">
<link rel="icon" href="data:,">
<link rel="preload" as="image" href="https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp" fetchpriority="high">
<style>
@font-face{font-family:Inter;src:url(https://reel-ref-try-the-look.vercel.app/assets/inter-600.woff2) format('woff2');font-weight:600;font-style:normal;font-display:swap}
*{box-sizing:border-box}
html,body{margin:0;padding:0;max-width:100%;font-family:Helvetica,Arial,sans-serif;color:#151413;background:#fff}
body{overflow-x:hidden}
button,input,select{font:inherit}
a{color:inherit;text-decoration:none}
button{color:inherit}
button,a{-webkit-tap-highlight-color:transparent}
button:focus-visible,a:focus-visible{outline:2px solid #151413;outline-offset:4px}
[hidden]{display:none !important}
:root{
  color-scheme:light;
  --font-body--family:Helvetica,Arial,sans-serif;--font-body--weight:400;
  --font-heading--family:Helvetica,Arial,sans-serif;--font-heading--weight:400;
  --color-primary-button-background:#151413;--color-primary-button-text:#fff;
  --style-border-radius-buttons-primary:0px;
}
/* ---------- site header ---------- */
.site-header{
  height:88px;padding:0 40px;display:flex;align-items:center;gap:32px;
  border-bottom:1px solid #e4e4e4;background:#fff;position:relative;z-index:50;
  font-family:Helvetica,Arial,sans-serif;
}
.site-header .brand{margin-right:auto;display:inline-flex;align-items:center;font-weight:700;letter-spacing:.22em;font-size:17px}
.site-header nav{display:flex;gap:28px;font-size:14px;font-weight:600;font-family:Inter,Helvetica,Arial,sans-serif}
.site-header nav a{padding:12px 0;white-space:nowrap}
.site-header nav a:hover{text-decoration:underline;text-underline-offset:4px}
#open-bag{display:flex;align-items:center;justify-content:center;gap:5px;min-width:44px;min-height:44px;cursor:pointer;background:none;border:0}
#open-bag span{font-size:10px}

/* ---------- section tokens ---------- */
runway-section{
  --rw-c-stage:#ffffff;--rw-c-panel:#ffffff;--rw-c-text:#151413;--rw-c-muted:#66625c;
  --rw-c-accent:#0e0e0e;--rw-c-on-accent:#ffffff;--rw-c-line:#c8c8c8;--rw-card:#DFDFDF;
  --rw-hf:var(--font-heading--family,inherit);--rw-hw:400;
  --rw-h-d:46px;--rw-h-m:24px;--rw-sub-d:12px;--rw-sub-m:12px;
  --rw-label-d:10px;--rw-label-m:9px;--rw-chip-d:17px;--rw-chip-m:18px;
  --rw-ph-d:18px;--rw-ph-m:16px;--rw-pt-size-d:13px;--rw-pt-size-m:12px;
  --rw-price-d:12px;--rw-price-m:12px;--rw-opt-d:11px;--rw-opt-m:11px;
  --rw-total-d:16px;--rw-total-m:16px;--rw-thumb-d:92px;--rw-thumb-m:62px;
  --rw-tag-top:18px;--rw-tag-left:0px;--rw-thumb-radius:0px;--rw-morph:900ms;
  --rw-bar-r:20px;--rw-panel-w:380px;--rw-panel-pad-d:32px;--rw-radius:0px;--rw-max:none;
  --rw-speed:5s;--rw-ax:40%;--rw-btn-radius:0px;--rw-pill-radius:30px;--rw-add-radius:20px;
  --rw-h:var(--rw-h-d);--rw-sub:var(--rw-sub-d);--rw-label:var(--rw-label-d);--rw-chip:var(--rw-chip-d);
  --rw-ph:var(--rw-ph-d);--rw-pt-size:var(--rw-pt-size-d);--rw-price:var(--rw-price-d);
  --rw-opt:var(--rw-opt-d);--rw-total:var(--rw-total-d);--rw-thumb:var(--rw-thumb-d);--rw-panel-pad:32px;
  --rw-stage:#ffffff;--rw-panel:#ffffff;--rw-text:#151413;--rw-head:#151413;--rw-muted:#66625c;
  --rw-accent:#0e0e0e;--rw-on-accent:#ffffff;--rw-line:#c8c8c8;
  --rw-btn-bg:#151413;--rw-btn-fg:#fff;
  --rw-ease:cubic-bezier(.16,1,.3,1);--rw-ease-silk:cubic-bezier(.65,0,.35,1);
  --rw-ease-spring:cubic-bezier(.34,1.56,.64,1);--rw-ease-sheet:cubic-bezier(.32,.72,0,1);
  --rw-pin-base:.15s;--rw-model-h:560px;--rw-fs:1;
  display:block;position:relative;color:var(--rw-text);background:var(--rw-panel);
  font-family:var(--font-body--family);font-weight:var(--font-body--weight);
  -webkit-font-smoothing:antialiased;
}
.rw__sticky{height:var(--rw-frame-h,100svh);display:flex;flex-direction:column}
.rw__grid{display:grid;grid-template-columns:minmax(0,1fr) 380px;grid-template-rows:minmax(0,1fr);width:100%;max-width:none;margin:0 auto;flex:1;min-height:0}
.rw__left{position:relative;display:flex;flex-direction:column;background:var(--rw-stage);overflow:hidden;min-width:0}
.rw__head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding:44px 56px 0;z-index:5}
.rw__intro{display:flex;flex-direction:column;gap:12px;max-width:640px}
.rw__title{margin:0;font-family:var(--rw-hf);font-weight:var(--rw-hw);font-size:var(--rw-h);line-height:1;letter-spacing:-.02em;color:#151413}
.rw__sub{margin:0;font-size:var(--rw-sub);line-height:1.55;color:var(--rw-muted);max-width:46ch}
.rw__sr{position:absolute;width:1px;height:1px;clip:rect(0,0,0,0);nowrap;overflow:hidden;white-space:nowrap}

/* stage */
.rw__stage{position:relative;flex:1 1 auto;min-height:0;touch-action:pan-y;user-select:none;cursor:grab;overflow:hidden;z-index:0}
.rw__stage.dragging{cursor:grabbing}
.rw__stage:focus-visible{box-shadow:inset 0 0 0 2px #0e0e0e}
.rw__actors,.rw__heroes{position:absolute;inset:0}
.rw__actors{pointer-events:none}
.rw__heroes{pointer-events:none;z-index:1500}
.rw__model{position:absolute;left:0;bottom:0;transform-origin:50% 100%;will-change:transform,opacity;opacity:0}
.rw__model .rw__figure{position:relative;height:var(--rw-model-h);aspect-ratio:var(--rw-ar,0.5625)}
.rw__art{position:absolute;inset:0;transform:translateY(calc(var(--rw-foot,0) * 100%))}
.rw__art img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;pointer-events:none;opacity:0}
.rw__art img.is-decoded{opacity:1}
.rw__hit{position:absolute;inset:0;z-index:1;background:transparent;border:0;border-radius:24px;cursor:pointer;pointer-events:auto}
.rw__hit:focus-visible{outline:2px solid var(--rw-accent);outline-offset:6px}
.rw__shadow{
  position:absolute;left:58%;bottom:0;width:150%;height:9%;min-height:14px;max-height:46px;
  transform:translate(-50%,50%);filter:blur(2px);
  background:radial-gradient(closest-side,rgb(20 16 12/.30),rgb(20 16 12/.14) 45%,rgb(20 16 12/.04) 75%,rgb(20 16 12/0));
}
.rw__hero{position:absolute;left:var(--rw-hx,72%);bottom:var(--rw-hy,30px);transform:translateX(-50%) scale(var(--rw-fs,1));transform-origin:50% 100%;opacity:0;visibility:hidden}
.rw--still .rw__hero.is-on{opacity:1;visibility:visible}
.rw__morph{position:relative}
.rw__hero .rw__figure{position:relative;height:var(--rw-model-h);aspect-ratio:var(--rw-ar,0.5625)}
.rw__zoom{position:absolute;inset:0;z-index:1;background:transparent;border:0;border-radius:24px;cursor:zoom-in;pointer-events:auto}
.rw__sweep{position:absolute;inset:0;z-index:1550;mix-blend-mode:soft-light;pointer-events:none;overflow:hidden}
.rw__sweep::before{
  content:"";position:absolute;top:-20%;bottom:-20%;left:0;width:42%;
  background:linear-gradient(100deg,transparent,rgb(255 255 255/.25) 42%,rgb(255 255 255/.55) 50%,rgb(255 255 255/.25) 58%,transparent);
  transform:translateX(-130%) skewX(-12deg);opacity:0;
}
.rw__stage.is-sweep .rw__sweep::before{animation:rw-sweep 1.5s var(--rw-ease-silk)}
@keyframes rw-sweep{0%{transform:translateX(-130%) skewX(-12deg);opacity:0}18%{opacity:1}100%{transform:translateX(330%) skewX(-12deg);opacity:0}}

/* pins */
.rw__pins{position:absolute;inset:0;pointer-events:none}
.rw__pin{
  position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;background:transparent;border:0;
  display:grid;place-items:center;cursor:pointer;pointer-events:auto;padding:0;
}
.rw--popup .rw__hero .rw__pin{display:none}
.rw__pin-dot{
  width:24px;height:24px;border-radius:50%;background:rgb(255 255 255/.86);
  backdrop-filter:blur(6px);color:#151413;font-size:11px;font-weight:600;line-height:1;
  display:grid;place-items:center;position:relative;
  box-shadow:0 4px 14px -4px rgb(0 0 0/.35);
  transition:transform .5s cubic-bezier(.2,1.6,.4,1),background .25s,color .25s;
}
.rw__pin-dot::after,.rw__pin-dot::before{
  content:"";position:absolute;inset:-5px;border-radius:50%;pointer-events:none;
}
.rw__pin-dot::after{border:1px solid rgb(255 255 255/.8);animation:rw-ring 2.6s cubic-bezier(.2,.6,.3,1) infinite}
.rw__pin-dot::before{border:1px solid rgb(255 255 255/.55);animation:rw-ring 2.6s cubic-bezier(.2,.6,.3,1) 1.3s infinite}
@keyframes rw-ring{from{transform:scale(.8);opacity:.9}to{transform:scale(1.7);opacity:0}}
.rw__pin:hover .rw__pin-dot,.rw__pin.is-hot .rw__pin-dot{
  transform:scale(1.3);background:#0e0e0e;color:#fff;
  box-shadow:0 0 0 6px color-mix(in srgb,#0e0e0e 22%,transparent),0 8px 20px -6px rgb(0 0 0/.45);
}
.rw__pin:focus-visible .rw__pin-dot{box-shadow:0 0 0 2px #fff,0 0 0 4px #0e0e0e}
.rw__pin::after{
  content:attr(data-tip);position:absolute;left:calc(100% - 6px);top:50%;max-width:200px;
  transform:translate(-8px,-50%) scale(.96);transform-origin:left;
  background:rgb(255 255 255/.88);backdrop-filter:blur(10px);color:#151413;
  font-size:11px;font-weight:500;letter-spacing:.04em;line-height:1;
  padding:7px 12px;border-radius:999px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  box-shadow:0 10px 26px -12px rgb(0 0 0/.4);opacity:0;pointer-events:none;
  transition:opacity .35s,transform .6s var(--rw-ease);
}
.rw__pin:hover::after,.rw__pin:focus-visible::after,.rw__pin.is-hot::after{opacity:1;transform:translate(0,-50%)}

/* controls */
.rw__controls{display:flex;align-items:center;gap:20px;padding:6px 44px 30px;z-index:5}
.rw__icon{
  width:44px;height:44px;display:grid;place-items:center;position:relative;flex:none;color:#151413;
}
.rw__icon::before{
  content:"";position:absolute;inset:2px;border-radius:50%;border:1px solid currentColor;
  opacity:0;transform:scale(.55);transition:transform .7s var(--rw-ease),opacity .4s;
}
.rw__icon:hover::before{opacity:.22;transform:scale(1)}
.rw__icon svg{transition:transform .5s cubic-bezier(.2,1.6,.4,1)}
.rw__icon[data-rw-prev]:hover svg{transform:translateX(-4px)}
.rw__icon[data-rw-next]:hover svg{transform:translateX(4px)}
.rw__icon:active svg{transform:scale(.88)}
.rw__icon:focus-visible{outline:2px solid var(--rw-accent);outline-offset:2px;border-radius:4px}
.rw__auto .ic-play{display:none}
.rw__auto[aria-pressed="true"] .ic-play{display:block}
.rw__auto[aria-pressed="true"] .ic-pause{display:none}
.rw__ticks{flex:1;display:flex;gap:6px;min-width:0}
.rw__tick{
  flex:0 1 44px;min-width:14px;height:44px;display:flex;flex-direction:column;justify-content:center;
  gap:9px;color:var(--rw-muted);text-align:left;background:none;border:0;padding:0;
  transition:flex-basis .8s cubic-bezier(.2,1.25,.3,1),color .3s;
}
.rw__tick[aria-current="true"]{flex:0 0 190px;color:#151413}
.rw__tick:hover{color:#151413}
.rw__tick-bar{display:block;width:100%;height:2px;background:color-mix(in srgb,#151413 14%,transparent);overflow:hidden;position:relative}
.rw__tick-bar::after{content:"";position:absolute;inset:0;background:#151413;transform:scaleX(0);transform-origin:left;transition:transform 1s var(--rw-ease),opacity .4s,background .4s}
.rw__tick:hover .rw__tick-bar::after{transform:scaleY(1.5)}
.rw__tick.is-past .rw__tick-bar::after{transform:scaleX(1);opacity:.35}
.rw__tick[aria-current="true"] .rw__tick-bar::after{transform:scaleX(1)}
.rw__tick.is-run .rw__tick-bar::after{animation:rw-fill var(--rw-speed) linear forwards}
@keyframes rw-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.rw__tick-label{display:block;font-size:10px;letter-spacing:.12em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
.rw__tick-name{display:none}
.rw__tick[aria-current="true"] .rw__tick-name{display:inline;animation:rw-name-in 1.1s var(--rw-ease) .1s backwards}
@keyframes rw-name-in{from{opacity:0;letter-spacing:.34em}to{opacity:1;letter-spacing:.12em}}
.rw__walk{display:none}

/* brand tag */
#storeTag{font-size:9px;font-weight:600;letter-spacing:.22em;color:var(--rw-muted);text-transform:uppercase;margin-top:10px}

/* panel */
.rw__panel{position:relative;background:var(--rw-panel);border-left:1px solid #c8c8c8;min-height:0;overflow:hidden}
.rw__panel-inner{position:absolute;inset:0;display:flex;flex-direction:column}
.rw__panel-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:44px 32px 18px;flex:none}
.rw__panel-title{margin:0;font-family:var(--rw-hf);font-weight:400;font-size:var(--rw-ph);line-height:1.1}
.rw__label{font-size:var(--rw-label);letter-spacing:.16em;text-transform:uppercase;color:var(--rw-muted);white-space:nowrap;font-variant-numeric:tabular-nums}
.rw__label.is-swap{animation:rw-fade .8s var(--rw-ease)}
@keyframes rw-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.rw__look-panel{display:flex;flex-direction:column;flex:1 1 auto;min-height:0}
.rw__mhead{display:none}
.rw__items{list-style:none;margin:0;padding:6px 32px 20px;display:flex;flex-direction:column;overflow-y:auto;flex:1 1 auto;min-height:0;overscroll-behavior:contain;scrollbar-width:thin}
.rw__item{position:relative;display:grid;grid-template-columns:var(--rw-thumb) minmax(0,1fr) 44px;column-gap:18px;align-items:center;padding:18px 0;border-top:1px solid #c8c8c8}
.rw__item:last-child{border-bottom:1px solid #c8c8c8}
.rw__item::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--rw-accent);transform:scaleX(0);transform-origin:left;transition:transform .9s var(--rw-ease)}
.rw__item.is-hot::after{transform:scaleX(1)}
@media(hover:hover){.rw__item:hover::after{transform:scaleX(1)}}
.rw__media{position:relative;display:block;aspect-ratio:4/5;background:color-mix(in srgb,#151413 5%,#fff);overflow:hidden}
.rw__media img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s var(--rw-ease)}
.rw__item:hover .rw__media img{transform:scale(1.07)}
@media(hover:none){.rw__item:hover .rw__media img{transform:none}}
.rw__num{position:absolute;top:6px;right:6px;width:20px;height:20px;border-radius:50%;background:rgb(255 255 255/.9);color:#151413;font-size:10px;font-weight:600;display:grid;place-items:center;transition:background .3s,color .3s,transform .45s cubic-bezier(.2,1.6,.4,1);z-index:2}
.rw__item.is-hot .rw__num,.rw__item:hover .rw__num{background:var(--rw-accent);color:#fff;transform:scale(1.12)}
.rw__tag{position:absolute;top:11px;left:8px;z-index:2;display:flex;flex-direction:column;transform-origin:10px 0;pointer-events:none}
.rw__tag::before{content:"";width:1px;height:11px;margin-left:10px;background:color-mix(in srgb,#151413 50%,transparent)}
.rw__tag-text{background:#151413;color:var(--rw-panel);font-size:9px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;padding:4px 6px;border-radius:2px}
.rw__item:hover .rw__tag{animation:rw-swing 1.4s cubic-bezier(.3,.7,.4,1)}
@keyframes rw-swing{0%{transform:rotate(-16deg)}25%{transform:rotate(11deg)}45%{transform:rotate(-7deg)}65%{transform:rotate(4deg)}82%{transform:rotate(-2deg)}100%{transform:rotate(0)}}
.rw__info{display:flex;flex-direction:column;gap:5px;min-width:0}
.rw__type{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--rw-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rw__name{font-size:var(--rw-pt-size);font-weight:500;line-height:1.3;align-self:flex-start;background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .7s var(--rw-ease)}
.rw__name:hover{background-size:100% 1px}
.rw__price{font-size:var(--rw-price);display:flex;gap:8px}
.rw__add{width:44px;height:44px;display:grid;place-items:center;align-self:end;position:relative;background:none;border:0;color:#151413}
.rw__add svg{grid-area:1/1;transition:transform .55s cubic-bezier(.2,1.6,.4,1),opacity .2s;display:block}
.rw__add .ic-plus{transition:transform .55s cubic-bezier(.2,1.6,.4,1),opacity .2s}
.rw__add .ic-check,.rw__add .ic-spin{opacity:0}
.rw__add::before{content:"";position:absolute;inset:4px;border-radius:var(--rw-add-radius);border:1px solid currentColor;opacity:0;transform:scale(.55);transition:transform .7s var(--rw-ease),opacity .4s;pointer-events:none}
.rw__add:hover::before{opacity:.22;transform:scale(1)}
.rw__item.is-picking .rw__add .ic-plus{transform:rotate(45deg)}
.rw__item.is-picking .rw__add::before{opacity:.22;transform:scale(1)}
.rw__add.is-loading .ic-plus{opacity:0}
.rw__add.is-loading .ic-spin{opacity:1;animation:rw-spin .8s linear infinite}
.rw__item.is-added .ic-plus{opacity:0}
.rw__item.is-added .ic-check{opacity:1;animation:rw-pop .6s cubic-bezier(.2,1.6,.4,1)}
.rw__item.is-added .ic-check path{stroke-dasharray:24;stroke-dashoffset:24;animation:rw-draw .7s var(--rw-ease) .1s forwards}
.rw__item.is-added .rw__add::after{content:"";position:absolute;inset:4px;border-radius:var(--rw-add-radius);border:1px solid var(--rw-accent);animation:rw-burst 1s var(--rw-ease) forwards;pointer-events:none}
@keyframes rw-pop{0%{transform:scale(.4)}55%{transform:scale(1.25)}100%{transform:scale(1)}}
@keyframes rw-draw{to{stroke-dashoffset:0}}
@keyframes rw-spin{to{transform:rotate(360deg)}}
@keyframes rw-burst{from{transform:scale(.55);opacity:.9}to{transform:scale(1.7);opacity:0}}
.rw__item.is-loading .rw__media::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgb(255 255 255/.5) 50%,transparent 70%);animation:rw-shimmer 1.1s linear infinite}
@keyframes rw-shimmer{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
/* picker */
.rw__picker{grid-column:1/-1;display:flex;flex-direction:column;gap:14px;padding-top:16px}
.rw__picker.opening{animation:rw-drop .7s var(--rw-ease)}
@keyframes rw-drop{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.rw__picker-head{display:none}
.rw__opt{border:0;padding:0;margin:0}
.rw__picker.opening .rw__opt{animation:rw-rise .8s var(--rw-ease)}
.rw__picker.opening .rw__confirm{animation:rw-rise .8s var(--rw-ease) .16s backwards}
@keyframes rw-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.rw__opt-name{font-size:var(--rw-opt);margin-bottom:8px;padding:0}
.rw__vals{display:flex;flex-wrap:wrap;gap:8px}
.rw__pill{position:relative;display:inline-flex}
.rw__pill input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}
.rw__pill-label{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:40px;padding:0 14px;border-radius:30px;border:1px solid #c8c8c8;background:transparent;font-size:11px;transition:background .3s,color .3s,border-color .3s,transform .45s var(--rw-ease-spring),box-shadow .45s}
.rw__pill:hover .rw__pill-label{border-color:#151413}
.rw__pill input:checked + .rw__pill-label{background:#151413;color:#fff;border-color:#151413}
.rw__pill:active .rw__pill-label{transform:scale(.94)}
.rw__pill input:focus-visible + .rw__pill-label{outline:2px solid var(--rw-accent);outline-offset:2px}
.rw__pill.is-unavailable .rw__pill-label{color:var(--rw-muted);background:linear-gradient(to top right,transparent calc(50% - .5px),currentColor 50%,transparent calc(50% + .5px))}
.rw__confirm{min-height:46px;border:0;border-radius:0;background:#151413;color:#fff;font-size:11px;font-weight:500;letter-spacing:.02em;display:flex;align-items:center;justify-content:center;gap:10px;position:relative;overflow:hidden;transition:transform .4s cubic-bezier(.2,1.5,.4,1)}
.rw__confirm:hover{transform:translateY(-1px)}
.rw__confirm::before{content:"";position:absolute;top:0;bottom:0;left:0;width:60%;background:linear-gradient(100deg,transparent,rgb(255 255 255/.26) 50%,transparent);transform:translateX(-140%) skewX(-18deg);pointer-events:none}
.rw__confirm:hover::before{animation:rw-shine 1.1s var(--rw-ease)}
@keyframes rw-shine{to{transform:translateX(260%) skewX(-18deg)}}
.rw__confirm:disabled{opacity:.45}
/* bundle */
.rw__bundle{padding:20px 32px 30px;display:flex;flex-direction:column;gap:16px;background:#fff;border-top:1px solid #c8c8c8;flex:none}
.rw__msg{margin:0;font-size:11px;line-height:1.45;color:var(--rw-accent)}
.rw__msg:empty{display:none}
.rw__msg:not(:empty){animation:rw-rise .6s var(--rw-ease)}
.rw__bundle-row{display:flex;justify-content:space-between;align-items:flex-end;gap:12px}
.rw__bundle-copy{display:flex;flex-direction:column;gap:3px}
.rw__bundle-title{font-size:13px;font-weight:500}
.rw__bundle-note{font-size:11px;color:var(--rw-muted)}
.rw__bundle-price{display:flex;align-items:baseline;gap:10px;white-space:nowrap}
.rw__bundle-price s{font-size:11px;color:var(--rw-muted)}
.rw__bundle-price strong{font-family:var(--rw-hf);font-weight:400;font-size:var(--rw-total)}
.rw__cta{position:relative;overflow:hidden;min-height:56px;width:100%;border:0;border-radius:0;background:#151413;color:#fff;font-size:13px;font-weight:500;letter-spacing:.02em;display:flex;align-items:center;justify-content:center;gap:12px;transition:transform .6s var(--rw-ease),background .45s,color .45s,box-shadow .6s var(--rw-ease)}
.rw__cta:hover{transform:translateY(-2px);box-shadow:0 18px 34px -22px color-mix(in srgb,#151413 80%,transparent)}
.rw__cta::before{content:"";position:absolute;top:0;bottom:0;left:0;width:60%;background:linear-gradient(100deg,transparent,rgb(255 255 255/.26) 50%,transparent);transform:translateX(-140%) skewX(-18deg);pointer-events:none}
.rw__cta:hover::before{animation:rw-shine 1.1s var(--rw-ease)}
.rw__cta:active{transform:scale(.985)}
.rw__cta .rw__cta-m,.rw__cta .rw__cta-done{display:none}
.rw__cta .rw__cta-spin{display:none}
.rw__cta.is-loading .rw__cta-arrow{display:none}
.rw__cta.is-loading .rw__cta-spin{display:block;animation:rw-spin .8s linear infinite}
.rw__cta:disabled{opacity:.5}
.rw__look-panel.is-complete .rw__cta{background:#0e0e0e;color:#fff;animation:rw-glow 1.8s var(--rw-ease)}
@keyframes rw-glow{from{box-shadow:0 0 0 0 color-mix(in srgb,#0e0e0e 55%,transparent)}to{box-shadow:0 0 0 16px transparent}}
.rw__look-panel.is-complete .rw__cta-add,.rw__look-panel.is-complete .rw__cta-m{display:none !important}
.rw__look-panel.is-complete .rw__cta-done{display:inline;animation:rw-rise .7s var(--rw-ease) backwards}
.rw__look-panel.is-in .rw__bundle-row{animation:rw-rise 1s var(--rw-ease) backwards;animation-delay:.38s}
.rw__look-panel.is-in .rw__cta{animation:rw-rise 1s var(--rw-ease) backwards;animation-delay:.46s}
.rw__look-panel.is-in .rw__item{animation:rw-item-in 1.1s var(--rw-ease) backwards;animation-delay:calc(var(--i) * 85ms + 140ms)}
@keyframes rw-item-in{from{opacity:0;transform:translateY(26px);filter:blur(8px)}to{opacity:1;transform:none;filter:none}}
.rw__look-panel.is-in .rw__media{animation:rw-curtain 1.2s var(--rw-ease) backwards;animation-delay:calc(var(--i) * 85ms + 200ms)}
@keyframes rw-curtain{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}
.rw__look-panel.is-in .rw__media img{animation:rw-media-in 1.8s var(--rw-ease) backwards;animation-delay:calc(var(--i) * 85ms + 200ms)}
@keyframes rw-media-in{from{transform:scale(1.22);filter:saturate(.4) brightness(1.08)}to{transform:none;filter:none}}
/* popup */
.rw__lb{position:absolute;inset:0;z-index:40;visibility:hidden;transition:visibility 0s .95s;pointer-events:none}
.rw__lb::before{content:"";position:absolute;inset:0;background:var(--rw-stage);opacity:0;transition:opacity .6s var(--rw-ease) .15s}
.rw--zoom .rw__lb{visibility:visible;transition:none;pointer-events:auto}
.rw--zoom .rw__lb::before{opacity:1;transition:opacity .45s}
.rw__actors,.rw__heroes,.rw__head,.rw__walk{transition:opacity .7s var(--rw-ease) .2s}
.rw--zoom .rw__actors,.rw--zoom .rw__heroes,.rw--zoom .rw__head,.rw--zoom .rw__walk{opacity:0 !important;pointer-events:none;transition:opacity .35s}
.rw__lb-stage{position:absolute;inset:88px 48px 48px;display:flex;align-items:flex-end;justify-content:center;cursor:zoom-out}
.rw__lb-model{position:relative;flex:0 0 auto;cursor:default;transition:transform .95s var(--rw-ease);transform-origin:0 100%}
.rw__lb-model .rw__figure{position:relative;height:var(--rw-model-h);aspect-ratio:var(--rw-ar,0.5625)}
.rw__lb-model .rw__pin{display:grid !important;animation:rw-pin-in .9s var(--rw-ease-spring) backwards;animation-delay:calc(var(--pi) * 110ms + .6s)}
@keyframes rw-pin-in{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}
.rw__lb-top{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:32px 32px 0 56px;opacity:0;transform:translateY(-10px);transition:opacity .8s,transform 1s var(--rw-ease) .35s;pointer-events:none}
.rw--zoom .rw__lb-top{opacity:1;transform:none;pointer-events:auto}
.rw__lb-cap{margin:0;display:flex;flex-direction:column;gap:4px;min-width:0}
.rw__lb-kicker{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--rw-muted);font-variant-numeric:tabular-nums}
.rw__lb-name{font-family:var(--rw-hf);font-weight:400;font-size:var(--rw-chip);line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:40vw}
.rw__lb-close{width:48px;height:48px;flex:none;border-radius:50%;border:1px solid color-mix(in srgb,#151413 22%,transparent);background:color-mix(in srgb,#fff 55%,transparent);backdrop-filter:blur(8px);display:grid;place-items:center;transition:transform .6s var(--rw-ease),border-color .3s}
.rw__lb-close:hover{transform:rotate(90deg);border-color:#151413}
.rw__lb-hint{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);margin:0;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--rw-muted);opacity:0;transition:opacity 1s var(--rw-ease) 1.1s;pointer-events:none;white-space:nowrap}
.rw--zoom .rw__lb-hint{opacity:1}
/* cursor */
.rw__cursor{display:none}
.rw--cursor .rw__stage,.rw--cursor .rw__stage *{cursor:none !important}
.rw--cursor .rw__stage{cursor:none}
.rw--cursor .rw__cursor{display:block;position:absolute;left:0;top:0;z-index:1700;pointer-events:none;width:0;height:0}
.rw__cursor-in{
  position:absolute;left:-42px;top:-42px;width:84px;height:84px;border-radius:50%;
  display:grid;place-items:center;color:#151413;
  border:1px solid color-mix(in srgb,#151413 28%,transparent);background:color-mix(in srgb,#fff 40%,transparent);
  backdrop-filter:blur(6px);opacity:0;transform:scale(.3);
  transition:transform .6s var(--rw-ease),opacity .35s,background .35s,border-color .35s,color .35s;
}
.rw__cursor.is-on .rw__cursor-in{opacity:1;transform:scale(1)}
.rw__cursor-label{grid-area:1/1;font-size:10px;letter-spacing:.24em;padding-left:.24em;text-transform:uppercase;white-space:nowrap;opacity:0;transition:opacity .25s,letter-spacing .7s var(--rw-ease)}
.rw__cursor.is-on .rw__cursor-drag{opacity:1}
.rw__cursor.is-view .rw__cursor-drag{opacity:0}
.rw__cursor.is-view .rw__cursor-view{opacity:1}
.rw__cursor.is-link .rw__cursor-in{transform:scale(.2);background:var(--rw-accent);border-color:transparent}
.rw__cursor.is-link .rw__cursor-label{opacity:0 !important}
.rw__cursor.is-dragging .rw__cursor-in{transform:scale(.74);background:var(--rw-accent);border-color:var(--rw-accent);color:#fff}
.rw__cursor.is-dragging .rw__cursor-drag{letter-spacing:.42em;opacity:1}
/* intro reveal states */
.rw--js .rw__title{opacity:0;transform:translateY(22px);filter:blur(8px);letter-spacing:.03em}
.rw--js .rw__sub,.rw--js .rw__panel-title{opacity:0;transform:translateY(22px);filter:blur(8px)}
.rw--js .rw__stage,.rw--js .rw__controls,.rw--js .rw__panel{opacity:0}
.rw--js.is-revealed .rw__title{opacity:1;transform:none;filter:none;letter-spacing:-.02em;transition:opacity 1.1s var(--rw-ease) .12s,transform 1.4s var(--rw-ease) .12s,filter 1.1s var(--rw-ease) .12s,letter-spacing 1.8s var(--rw-ease) .12s}
.rw--js.is-revealed .rw__sub{opacity:1;transform:none;filter:none;transition:opacity 1.1s var(--rw-ease) .26s,transform 1.4s var(--rw-ease) .26s,filter 1.1s var(--rw-ease) .26s}
.rw--js.is-revealed .rw__panel-title{opacity:1;transform:none;filter:none;transition:opacity 1.1s var(--rw-ease) .34s,transform 1.4s var(--rw-ease) .34s,filter 1.1s var(--rw-ease) .34s}
.rw--js.is-revealed .rw__stage{opacity:1;transition:opacity 1.6s var(--rw-ease) .1s}
.rw--js.is-revealed .rw__panel{opacity:1;transition:opacity 1.2s var(--rw-ease) .25s}
.rw--js.is-revealed .rw__controls{opacity:1;transition:opacity 1.2s var(--rw-ease) .55s}
/* bag dialog + toast */
#bag-dialog{border:1px solid #d9d9d9;background:#fff;color:#151413;padding:24px;width:min(560px,calc(100vw - 32px));max-height:85dvh;overflow:auto}
#bag-dialog::backdrop{background:#0005;backdrop-filter:blur(4px)}
.bag-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}
.bag-heading h2{font-size:25px;font-weight:400;margin:0}
#close-bag{font-size:28px;width:44px;height:44px;line-height:1;background:none;border:0;cursor:pointer}
.bag-note{font-size:12px;color:#666;line-height:1.5;margin:12px 0}
.bag-row{display:grid;grid-template-columns:60px 1fr auto;gap:18px;align-items:center;padding:18px 0;border-bottom:1px solid #ddd}
.bag-row img{width:60px;height:80px;object-fit:contain;display:block}
.bag-row h3{font-size:14px;font-weight:400;margin:0 0 8px}
.bag-row p{margin:0;font-size:12px}
.bag-remove{font-size:20px;padding:12px;background:none;border:0;cursor:pointer}
#bag-total{text-align:right;font-size:15px;padding:12px 0;margin:0}
#bag-total:empty{display:none}
#export-bag{background:#151413;color:#fff;border:0;padding:16px 20px;width:100%;cursor:pointer;font-size:13px}
#export-bag:disabled{opacity:.4}
#bag-status{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#151413;color:#fff;padding:12px 20px;font-size:12px;z-index:2147483002;opacity:0;transition:opacity .25s;pointer-events:none;white-space:nowrap}
#bag-status.is-on{opacity:1}
.flyCard{position:fixed;z-index:60;width:60px;height:80px;background:#fff;pointer-events:none;display:grid;place-items:center;box-shadow:0 10px 24px rgba(20,20,25,.18)}
.flyCard canvas{width:48px;height:48px;display:block}


/* ===== Mobile (prompt section 12) ===== */
@media (max-width:749px){
  runway-section{--rw-h:24px;--rw-label:9px;--rw-chip:18px;--rw-ph:16px;--rw-pt-size:12px;--rw-thumb:62px;--rw-panel-pad:20px}
  .site-header{height:68px;padding:0 20px;gap:18px}
  .site-header .brand{font-size:15px;white-space:nowrap}
  .site-header nav{gap:14px;font-size:11px}
  .site-header nav a{padding:15px 0}
  .site-header nav a:nth-child(2){display:none}
  #open-bag{margin-left:8px}
  .rw__sticky{height:var(--rw-frame-h,100svh)}
  .rw__grid{display:flex;flex-direction:column;position:relative;overflow:hidden}
  .rw__left{flex:1 1 auto;padding-bottom:20px;z-index:1}
  .rw__head{flex-direction:column;align-items:stretch;gap:18px;padding:30px 20px 0}
  .rw__intro{gap:10px}
  .rw__title{font-size:min(24px,11.5vw)}
  .rw__controls{display:none}
  .rw__walk{display:block;position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:min(140px,38%);z-index:1600}
  .rw__walk-line{display:block;height:2px;background:color-mix(in srgb,#151413 14%,transparent);position:relative;overflow:hidden}
  .rw__walk-line::after{content:"";position:absolute;inset:0;background:#151413;transform:scaleX(var(--rw-progress,.1667));transform-origin:left;transition:transform 1.1s var(--rw-ease)}
  .rw__panel{position:relative;z-index:2;flex:0 0 auto;overflow:visible;margin-top:-20px;border-radius:20px 20px 0 0;border-left:0;border-top:1px solid #c8c8c8}
  .rw__panel-inner{position:static}
  .rw__panel-head{display:none}
  .rw__mhead{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:12px 20px 6px}
  .rw__mhead-title{font-family:var(--rw-hf);font-weight:400;font-size:16px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .rw__items{flex-direction:row;flex:0 0 auto;gap:0;padding:10px 20px 6px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-padding-inline:20px;overscroll-behavior-x:contain;scrollbar-width:none}
  .rw__items::-webkit-scrollbar{display:none}
  .rw__item{flex:0 0 calc(100% - 64px);scroll-snap-align:start;margin-right:16px;padding:6px 16px 6px 0;column-gap:14px;border-top:0}
  .rw__item:last-child{margin-right:0;border-bottom:0}
  .rw__item:not(:last-child){border-right:1px solid #c8c8c8}
  .rw__item:active .rw__media img{transform:scale(1.04)}
  .rw__tag{left:6px;top:-1px}
  .rw__look-panel.is-in .rw__item{animation:rw-card-in .9s var(--rw-ease) backwards;animation-delay:calc(var(--i) * 80ms + 100ms)}
  @keyframes rw-card-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  .rw__bundle{padding:10px 20px calc(16px + env(safe-area-inset-bottom));gap:10px;border-top:0}
  .rw__bundle-row{display:none}
  .rw__cta{min-height:54px}
  .rw__cta-m{display:inline}
  .rw__cta-arrow{display:none}
  .rw__look-panel.is-complete .rw__cta-m{display:none !important}
  .rw__lb{bottom:20px}
  .rw__lb-stage{inset:72px 16px 40px}
  .rw__lb-top{padding:16px 12px 0 20px}
  .rw__lb-close{width:44px;height:44px}
  .rw__lb-hint{bottom:12px}
  .rw__pin::after{max-width:150px}
  .rw-sheet-host{position:fixed;inset:0;z-index:2147483000;pointer-events:none}
  .rw-sheet-host.is-open{pointer-events:auto}
  .rw__pick-scrim{position:absolute;inset:0;width:100%;height:100%;background:rgb(12 10 8/.38);opacity:0;transition:opacity .5s var(--rw-ease);pointer-events:none;border:0;padding:0}
  .rw-sheet-host.is-open .rw__pick-scrim{opacity:1;pointer-events:auto}
  .rw-sheet-host .rw__picker{
    position:fixed;left:0;right:0;bottom:0;z-index:2147483001;max-height:min(82vh,640px);
    overflow-y:auto;overscroll-behavior:contain;gap:18px;
    padding:14px 20px calc(20px + env(safe-area-inset-bottom));
    background:#fff;border-radius:20px 20px 0 0;box-shadow:0 -24px 60px -24px rgb(0 0 0/.4);
    transform:translateY(100%);transition:transform .65s var(--rw-ease-sheet);
  }
  .rw-sheet-host.is-open .rw__picker{transform:translateY(0)}
  .rw-sheet-host .rw__picker::before{content:"";width:34px;height:4px;border-radius:2px;background:color-mix(in srgb,#151413 16%,transparent);margin:0 auto}
  .rw-sheet-host .rw__picker-head{
    display:grid;grid-template-columns:52px 1fr 44px;gap:14px;align-items:center;
    padding-bottom:16px;border-bottom:1px solid #c8c8c8;
  }
  .rw-sheet-host .rw__picker-head img{width:52px;height:52px;object-fit:cover;display:block}
  .rw-sheet-host .rw__confirm{min-height:54px}
}
@media (min-width:750px) and (max-width:1099px){
  .rw__head{flex-direction:column;align-items:flex-start;padding:36px 32px 0}
  .rw__controls{padding:6px 22px 26px}
  .rw__tick[aria-current="true"]{flex:0 0 130px}
}
@media (max-width:374px){
  .rw__head{padding:22px 16px 0}
  .rw__mhead{padding:12px 16px 6px}
  .rw__items{padding:10px 16px 6px;scroll-padding-inline:16px}
  .rw__bundle{padding-left:16px;padding-right:16px}
  .rw__item{flex-basis:calc(100% - 44px);column-gap:12px}
}
@media (max-height:520px){
  .rw__head{padding-top:14px}
  .rw__sub{display:none}
  .rw__title{font-size:min(var(--rw-h),36px)}
  .rw__panel-head{padding-top:18px;padding-bottom:10px}
  .rw__controls{padding-bottom:8px}
}

@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{transition:none !important;animation:none !important}
  html{scroll-behavior:auto}
}
</style>
<style id="ks-unify">.site-header .brand,.site-header nav{display:none!important}.site-header{justify-content:flex-end!important}</style>
<style id="ks-nocart">#open-bag,.site-header{display:none!important}</style>
</head>
<body>
<header class="site-header shopify-section-group-header-group">
  <a href="../../index.html" class="brand" aria-label="King's Style home">KING&rsquo;S STYLE</a>
  <nav aria-label="Main navigation">
    <a href="../../index.html">Home</a>
    <a href="../../index.html">Lookbook</a>
    <a href="./">Runway</a>
    <a href="./" aria-current="page">Gen Z</a>
  </nav>
  <button id="open-bag" aria-label="Open styling bag">
    <svg width="22" height="24" viewBox="0 0 24 26" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M4 8h16l1 16H3L4 8zM8 8V6a4 4 0 0 1 8 0v2"/></svg>
    <span data-cart-count>0</span>
  </button>
</header>

<main>
<runway-section id="Runway-template--28035983671601__the_runway_wdM8BG" class="rw rw--add-icon rw--popup rw--list has-dividers has-border"
  data-feel="balanced" data-blur="true" data-mblur="true" data-style="ring" data-mstyle="classic"
  data-fit="true" data-height-mode="original" data-height-vh="100" data-mheight-mode="custom" data-mheight-vh="109"
  data-reflect="false" data-autoplay="true" data-speed="5000" data-after-add="stay" data-bundle-code=""
  data-msg-choose="Pick a size for: [items]" data-msg-error="Couldn&rsquo;t add to bag. Please try again." data-msg-soldout="Sold out">
  <div class="rw__sticky">
    <div class="rw__grid">
      <div class="rw__left">
        <div class="rw__head">
          <div class="rw__intro">
            <h2 class="rw__title">Try the Look.</h2>
            <p class="rw__sub">Six looks, styled head to toe. Tap a pin to see the piece.</p>
            <div id="storeTag">Gen Z · Men · Adults 18+</div>
          </div>
          <span class="rw__sr" aria-live="polite" aria-atomic="true" data-rw-live></span>
        </div>
        <div class="rw__stage" data-rw-stage tabindex="0" role="region" aria-roledescription="carousel" aria-label="Try the Look. Use arrow keys or swipe to change look">
          <div class="rw__actors" data-rw-actors></div>
          <div class="rw__heroes" data-rw-heroes></div>
          <span class="rw__sweep"></span>
          <span class="rw__cursor" data-rw-cursor aria-hidden="true"><span class="rw__cursor-in"><span class="rw__cursor-label rw__cursor-drag">Drag</span><span class="rw__cursor-label rw__cursor-view">View</span></span></span>
          <span class="rw__walk"><span class="rw__walk-line"></span></span>
        </div>
        <div class="rw__controls">
          <button class="rw__icon" data-rw-prev aria-label="Previous look">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M25 7H1M7 1L1 7l6 6"/></svg>
          </button>
          <div class="rw__ticks" id="ticks"></div>
          <button class="rw__icon rw__auto" data-rw-auto aria-pressed="false" aria-label="Autoplay">
            <svg class="ic-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>
            <svg class="ic-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z"/></svg>
          </button>
          <button class="rw__icon" data-rw-next aria-label="Next look">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
          </button>
        </div>
        <div class="rw__lb" data-rw-lb data-word="Look" role="region" aria-label="View look" aria-hidden="true">
          <div class="rw__lb-stage" data-rw-lb-stage></div>
          <div class="rw__lb-top">
            <p class="rw__lb-cap"><span class="rw__lb-kicker" data-rw-lb-kicker></span><span class="rw__lb-name" data-rw-lb-name></span></p>
            <button class="rw__lb-close" data-rw-zoom-close aria-label="Close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
            </button>
          </div>
          <p class="rw__lb-hint">Tap a dot to shop the piece</p>
        </div>
      </div>
      <aside class="rw__panel has-rule" id="panelEl">
        <div class="rw__panel-inner" id="panelInner"></div>
      </aside>
    </div>
  </div>
</runway-section>
</main>

<dialog id="bag-dialog">
  <div class="bag-heading"><h2>Your styling bag</h2><button id="close-bag" aria-label="Close styling bag">&times;</button></div>
  <p class="bag-note">Your bag, saved on this device. Prices in UGX.</p>
  <div id="bag-items"></div>
  <p id="bag-total"></p>
  <button id="export-bag">Download outfit shortlist</button>
</dialog>
<div id="bag-status" role="status" aria-live="polite"></div>

<script>
"use strict";
/* ================= REBRAND DATA (King's Style demo catalog) ================= */
const BASE = "https://reel-ref-try-the-look.vercel.app/assets/";
const PRODUCTS = {
  court:    {name:"Court Low Sneaker", vendor:"GEN Z", price:551300, legend:"Shoe size", values:["40","41","42","43","44","45","46"], kind:"shoe"},
  orbit:    {name:"Orbit Runner", vendor:"GEN Z", price:551300, legend:"Shoe size", values:["40","41","42","43","44","45","46"], kind:"shoe"},
  metro:    {name:"Metro Low Sneaker", vendor:"GEN Z", price:551300, legend:"Shoe size", values:["40","41","42","43","44","45","46"], kind:"shoe"},
  tee:      {name:"Heavyweight Tee", vendor:"GEN Z", price:736300, legend:"Size", values:["S","L","M","XL"], kind:"clothes"},
  crew:     {name:"Crew Sweatshirt", vendor:"GEN Z", price:736300, legend:"Size", values:["S","L","M","XL"], kind:"clothes"},
  varsity:  {name:"Varsity Hoodie", vendor:"GEN Z", price:736300, legend:"Size", values:["S","L","M","XL"], kind:"clothes"},
  charcoal: {name:"Charcoal Hoodie", vendor:"GEN Z", price:736300, legend:"Size", values:["S","L","M","XL"], kind:"clothes"},
  stone:    {name:"Stone Hoodie", vendor:"GEN Z", price:736300, legend:"Size", values:["S","L","M","XL"], kind:"clothes"},
};
let _vid = 7100001;
Object.values(PRODUCTS).forEach(pr => {
  pr.variants = pr.values.map(v => ({ id: _vid++, a: true, o: [v] }));
});
const LOOKS = [
  {name:"The City Edit", model:1, pieces:[{pid:"court"},{pid:"tee"},{pid:"crew"}], pins:[[.47,.27],[.48,.58],[.45,.96]]},
  {name:"Gallery Opening", model:5, pieces:[{pid:"orbit"},{pid:"stone",tag:"New"},{pid:"tee"}], pins:[[.5,.28],[.48,.58],[.45,.88]]},
  {name:"Gallery Opening", model:4, pieces:[{pid:"varsity"},{pid:"orbit",tag:"New"},{pid:"tee"}], pins:[[.5,.28],[.48,.58],[.45,.88]]},
  {name:"Studio Day", model:6, pieces:[{pid:"stone"},{pid:"court"},{pid:"tee"}], pins:[[.5,.28],[.48,.58],[.45,.88]]},
  {name:"Studio Day", model:3, pieces:[{pid:"crew"},{pid:"orbit"},{pid:"tee"}], pins:[[.5,.28],[.48,.58],[.45,.88]]},
  {name:"Studio Day", model:2, pieces:[{pid:"charcoal"},{pid:"metro"},{pid:"tee"}], pins:[[.5,.28],[.48,.58],[.45,.88]]},
];
const LOOK_KEYS = ["bndthK","XckgG6","rLfAhC","FKg67q","8KREEE","N3bfm9"];
const SIZE_ORDER = ["S","L","M","XL"];
const model640 = n => \`\${BASE}model-\${n}-640.webp\`;
const model1080 = n => \`\${BASE}original-look-\${n}.webp\`;
const money = v => "UGX " + Math.round(v).toLocaleString("en-US");
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mod6 = n => ((n % 6) + 6) % 6;

/* ================= BUILD DOM: bodies, heroes, panels, ticks ================= */
const section = document.querySelector("runway-section");
const actorsEl = section.querySelector("[data-rw-actors]");
const heroesEl = section.querySelector("[data-rw-heroes]");
const panelInner = $("#panelInner");
const SIZES_ATTR = "(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px";
function modelImg(lookIdx, lazy){
  const L = LOOKS[lookIdx];
  const im = document.createElement("img");
  im.src = model640(L.model);
  im.srcset = \`\${model640(L.model)} 640w, \${model1080(L.model)} 1080w\`;
  im.sizes = SIZES_ATTR;
  im.loading = lazy ? "lazy" : "eager";
  im.decoding = "async";
  im.width = 1100; im.height = 1956;
  im.draggable = false;
  im.alt = L.name;
  im.dataset.modelImage = "";
  im.crossOrigin = "anonymous";
  const done = () => im.classList.add("is-decoded");
  if (im.decode) im.decode().then(done).catch(() => { if (im.naturalWidth) done(); });
  else im.addEventListener("load", done);
  return im;
}
function shadowSpan(){
  const s = document.createElement("span");
  s.className = "rw__shadow";
  return s;
}
const bodies = [];
for (let a = 0; a < 6; a++){
  const body = document.createElement("div");
  body.className = "rw__model";
  body.dataset.index = a;
  body.setAttribute("aria-hidden", "true");
  const fig = document.createElement("div");
  fig.className = "rw__figure";
  fig.style.setProperty("--rw-ar", "0.5625");
  const art = document.createElement("div");
  art.className = "rw__art";
  art.appendChild(modelImg(a, false));
  const hit = document.createElement("button");
  hit.className = "rw__hit";
  hit.dataset.rwGo = a;
  hit.setAttribute("aria-label", \`Look \${a + 1}: \${LOOKS[a].name}\`);
  hit.tabIndex = -1;
  art.appendChild(hit);
  fig.appendChild(art);
  body.append(shadowSpan(), fig);
  actorsEl.appendChild(body);
  bodies.push({ el: body, look: a });
}
/* clones 6-11 */
for (let a = 0; a < 6; a++){
  const clone = bodies[a].el.cloneNode(true);
  clone.dataset.index = a + 6;
  clone.dataset.rwClone = "";
  clone.querySelectorAll("img").forEach(im => { im.loading = "lazy"; });
  clone.querySelector("[data-rw-go]").dataset.rwGo = a + 6;
  actorsEl.appendChild(clone);
  bodies.push({ el: clone, look: a });
}
const heroes = LOOKS.map((L, i) => {
  const hero = document.createElement("div");
  hero.className = "rw__hero" + (i === 0 ? " is-on" : "");
  hero.dataset.index = i;
  hero.dataset.name = L.name;
  hero.dataset.label = \`Look \${i + 1}: \${L.name}\`;
  hero.dataset.probe = model640(L.model);
  hero.setAttribute("aria-hidden", i === 0 ? "false" : "true");
  const morph = document.createElement("div");
  morph.className = "rw__morph";
  const fig = document.createElement("div");
  fig.className = "rw__figure";
  fig.style.setProperty("--rw-ar", "0.5625");
  const art = document.createElement("div");
  art.className = "rw__art";
  art.appendChild(modelImg(i, false));
  const zoom = document.createElement("button");
  zoom.className = "rw__zoom";
  zoom.dataset.rwZoom = "";
  zoom.setAttribute("aria-label", \`View look: \${L.name}\`);
  zoom.tabIndex = i === 0 ? 0 : -1;
  art.appendChild(zoom);
  const pins = document.createElement("span");
  pins.className = "rw__pins";
  L.pieces.forEach((pc, n) => {
    const pr = PRODUCTS[pc.pid];
    const pin = document.createElement("button");
    pin.className = "rw__pin";
    pin.dataset.rwPin = n + 1;
    pin.dataset.tip = pr.name;
    pin.style.left = L.pins[n][0] * 100 + "%";
    pin.style.top = L.pins[n][1] * 100 + "%";
    pin.style.setProperty("--pi", n);
    pin.setAttribute("aria-label", \`\${n + 1}: \${pr.name}\`);
    pin.tabIndex = -1;
    pin.innerHTML = \`<span class="rw__pin-dot">\${n + 1}</span>\`;
    pins.appendChild(pin);
  });
  art.appendChild(pins);
  fig.appendChild(art);
  morph.append(shadowSpan(), fig);
  hero.appendChild(morph);
  heroesEl.appendChild(hero);
  return hero;
});
/* panels */
function pickerHTML(lookIdx, pieceIdx, pr){
  const key = LOOK_KEYS[lookIdx];
  const pid = \`Picker-template--28035983671601__the_runway_wdM8BG-look_\${key}-\${pieceIdx + 1}\`;
  const rname = \`Opt-template--28035983671601__the_runway_wdM8BG-look_\${key}-\${pieceIdx + 1}-1\`;
  const vals = pr.kind === "shoe" ? pr.values : SIZE_ORDER;
  const pills = vals.map((v, vi) =>
    \`<label class="rw__pill"><input type="radio" name="\${rname}" value="\${v}" data-rw-option="0" \${vi === 0 ? "checked" : ""}><span class="rw__pill-label">\${v}</span></label>\`).join("");
  return \`<div class="rw__picker" data-rw-picker id="\${pid}" hidden>
    <div class="rw__picker-head">
      <img alt="" width="160" height="160">
      <div><div class="rw__name">\${pr.name}</div><div class="rw__price">\${money(pr.price)}</div></div>
      <button class="rw__pick-close" data-rw-pick-close aria-label="Close size picker">&times;</button>
    </div>
    <fieldset class="rw__opt"><legend class="rw__opt-name">\${pr.legend}</legend><div class="rw__vals">\${pills}</div></fieldset>
    <button class="rw__confirm" data-rw-confirm><span data-rw-confirm-label data-add="Add to bag">Add to bag</span><span class="rw__sr"> — \${pr.name}</span></button>
  </div>\`;
}
const panelEls = LOOKS.map((L, li) => {
  const wrap = document.createElement("div");
  wrap.className = "rw__look-panel" + (li === 0 ? " is-in" : "");
  wrap.dataset.rwPanel = li;
  if (li !== 0) wrap.hidden = true;
  const items = L.pieces.map((pc, n) => {
    const pr = PRODUCTS[pc.pid];
    const pos = pr.kind === "shoe" ? "50% 100%" : "50% 18%";
    return \`<li class="rw__item" data-rw-card="\${n + 1}" style="--i:\${n + 1}" data-title="\${pr.name}">
      \${pc.tag ? \`<span class="rw__tag"><span class="rw__tag-text">\${pc.tag}</span></span>\` : ""}
      <a class="rw__media" href="#" tabindex="-1" aria-hidden="true">
        <img src="\${model640(L.model)}" srcset="\${model640(L.model)} 640w, \${model1080(L.model)} 1080w" sizes="(min-width:750px) 92px, 62px" loading="lazy" decoding="async" alt="" width="400" height="500" style="object-position:\${pos}" crossorigin="anonymous">
        <span class="rw__num">\${n + 1}</span>
      </a>
      <div class="rw__info">
        <span class="rw__type">\${pr.vendor}</span>
        <a class="rw__name" href="#" aria-label="\${pr.name}">\${pr.name}</a>
        <span class="rw__price"><span>\${money(pr.price)}</span></span>
      </div>
      <button class="rw__add" data-rw-add aria-expanded="false" aria-label="Add to bag: \${pr.name}" data-added-label="Added to bag: \${pr.name}">
        <svg class="ic-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>
        <svg class="ic-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
        <svg class="ic-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
      </button>
      \${pickerHTML(li, n, pr)}
    </li>\`;
  }).join("");
  wrap.innerHTML = \`
    <div class="rw__mhead"><span class="rw__mhead-title">\${L.name}</span><span class="rw__label">\${L.pieces.length} pieces</span></div>
    <ul class="rw__items" role="list">\${items}</ul>
    <div class="rw__bundle has-rule">
      <p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p>
      <div class="rw__bundle-row">
        <div class="rw__bundle-copy"><span class="rw__bundle-title">Complete the look</span><span class="rw__bundle-note">Bundle all 3 and save 10%</span></div>
        <div class="rw__bundle-price"><s>UGX 2,023,900</s><strong>UGX 1,821,510</strong></div>
      </div>
      <button class="rw__cta" data-rw-all>
        <span class="rw__cta-add">Add full look to bag</span><span class="rw__cta-m">Add full look — UGX 1,821,510</span><span class="rw__cta-done">Full look in your bag</span>
        <svg class="rw__cta-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
        <svg class="rw__cta-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
      </button>
    </div>
    <template data-rw-pieces-text>\${L.pieces.length} pieces</template>\`;
  panelInner.appendChild(wrap);
  return wrap;
});
const panelHead = document.createElement("div");
panelHead.className = "rw__panel-head";
panelHead.innerHTML = \`<h3 class="rw__panel-title">In this look</h3><span class="rw__label" data-rw-pieces>3 pieces</span>\`;
panelInner.insertBefore(panelHead, panelInner.firstChild);
const piecesLabel = panelHead.querySelector("[data-rw-pieces]");
/* ticks */
const ticksEl = $("#ticks");
const tickEls = LOOKS.map((L, i) => {
  const b = document.createElement("button");
  b.className = "rw__tick";
  b.dataset.rwTick = i;
  b.setAttribute("aria-current", i === 0 ? "true" : "false");
  b.setAttribute("aria-label", \`Look \${i + 1}: \${L.name}\`);
  b.innerHTML = \`<span class="rw__tick-bar"></span><span class="rw__tick-label">0\${i + 1}<span class="rw__tick-name">&nbsp;&nbsp;\${L.name}</span></span>\`;
  ticksEl.appendChild(b);
  return b;
});

/* ================= STATE + MEASURE (prompt sections 7, 8) ================= */
const stageEl = section.querySelector("[data-rw-stage]");
let index = 0, target = 0, curPos = REDUCED ? 0 : -1.15, velPos = 0;
let still = false, mode = "ring", W = 0, H = 0, unit = 120;
let vhLatched = null, lastWidth = -1, lastStageW = 0, lastStageH = 0;
let visibleNow = true, loopRunning = false, lastTs = 0;
const wrapSteps = d => { let v = ((d % 12) + 12) % 12; if (v > 6) v -= 12; return v; };
function measure(){
  const headerH = [...document.querySelectorAll(".shopify-section-group-header-group,#shopify-section-header,#shopify-section-announcement-bar")]
    .filter(el => !section.contains(el) && el.offsetParent !== null)
    .reduce((s, el) => s + el.offsetHeight, 0);
  const prevMode = mode;
  mode = innerWidth >= 750 ? "ring" : "classic";
  let frameH;
  if (mode === "ring"){
    frameH = Math.max(380, innerHeight - headerH);
  } else {
    if (vhLatched === null || innerWidth !== lastWidth || Math.abs(innerHeight - vhLatched) >= 160){
      vhLatched = innerHeight; lastWidth = innerWidth;
    }
    frameH = vhLatched * 1.09;
  }
  section.style.setProperty("--rw-frame-h", frameH + "px");
  const fs = mode === "ring" ? 1.08 : 1;
  stageEl.style.setProperty("--rw-fs", fs);
  W = stageEl.clientWidth; H = stageEl.clientHeight;
  const modelH = mode === "ring" ? Math.max(200, Math.round((H - 34 - 18) / 1.08)) : Math.max(200, Math.round(H - 24 - 18));
  stageEl.style.setProperty("--rw-model-h", modelH + "px");
  const hx = mode === "ring" ? W * 0.5 : W * 0.3;
  const hy = mode === "ring" ? 34 : 22;
  stageEl.style.setProperty("--rw-hx", hx + "px");
  stageEl.style.setProperty("--rw-hy", hy + "px");
  if (W > 0) section.style.setProperty("--rw-ax", (hx / W * 100) + "%");
  unit = mode === "ring" ? Math.max(120, W * 0.3) : Math.max(90, W * 0.32 * 1.6);
  bodies.forEach(b => { b.w = b.el.querySelector(".rw__figure").offsetWidth || modelH * 0.5625; });
  if (prevMode !== mode){
    if (mode === "classic" && !classicInit){
      classicInit = true;
      bodies.forEach((b, a) => {
        const goal = wrapN(a - target);
        cState[a] = { x: goal + 1.15, g: goal + 1.15, v: 0, from: goal + 1.15, trip: false, prevGoal: goal };
      });
    }
    if (mode === "ring" && sheetOpenFlag()) dockSheetNow();
  }
  lastStageW = W; lastStageH = H;
  kick();
}
let classicInit = false;
const cState = [];
function wrapN(x){ return ((x % 12) + 12) % 12; }
function setStill(on){
  if (on === still) return;
  still = on;
  section.classList.toggle("rw--still", on);
}
function put(b, x, bottom, scale, opacity, blur, z){
  const w = b.w || 300;
  if (x + w * scale / 2 < -4 || x - w * scale / 2 > W + 4) opacity = 0;
  const el = b.el;
  el.style.transform = \`translate3d(\${x}px,\${-bottom}px,0) translateX(-50%) scale(\${scale})\`;
  el.style.opacity = opacity.toFixed(3);
  el.style.zIndex = z;
  el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
  el.style.pointerEvents = opacity < 0.5 ? "none" : "";
  const hitEl = el.querySelector("[data-rw-go]");
  if (hitEl) hitEl.style.pointerEvents = opacity < 0.5 ? "none" : "auto";
  const bf = Math.round(blur * 10) / 10;
  if (bf !== b.lastBlur){
    b.lastBlur = bf;
    el.style.filter = bf > 0.05 ? \`blur(\${bf}px)\` : "";
  }
}
function renderRing(){
  const cx = W * 0.5, R = W * 0.62, P = W * 1.65, floor = H - 34, horizon = H * 0.36;
  const stepA = Math.PI * 2 / 12;
  const fs = 1.08;
  bodies.forEach((b, a) => {
    let phi = (a - curPos) * stepA;
    phi = Math.atan2(Math.sin(phi), Math.cos(phi));
    const z = R * (1 - Math.cos(phi));
    const persp = P / (P + z);
    const sl = Math.abs(phi) / stepA;
    const scale = persp * (1 + (fs - 1) * clamp(1 - sl, 0, 1));
    const x = cx + R * Math.sin(phi) * persp;
    const feet = horizon + (floor - horizon) * persp;
    const bottom = H - feet;
    const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
    let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
    if (still && sl < 0.02) opacity = 0;
    put(b, x, bottom, scale, opacity, blur, Math.round(scale * 1000));
  });
}
const CLASSIC = { ax: 0.3, ay: 22, sx: 0.32, sy: 22, sr: 0.76, ex: 0.55, d: 4 };
function renderClassicBody(b, a, dt){
  const st = cState[a];
  const goal = wrapN(a - target);
  if (st.prevGoal !== null && Math.abs(goal - st.prevGoal) > 6){
    st.trip = true;
    st.from = st.x;
    st.tripDir = goal > st.from ? 1 : -1;
  }
  st.prevGoal = goal;
  const tau = dragging ? 0.016 : st.trip ? 0.1 : 0.03 + 0.04 * Math.min(goal, 4);
  st.g += (goal - st.g) * (1 - Math.exp(-dt / tau));
  const h = dt / 3;
  for (let s = 0; s < 3; s++){
    const acc = -95 * (st.x - st.g) - 19.49 * st.v;
    st.v += acc * h;
    st.x += st.v * h;
  }
  if (Math.abs(st.x - st.g) <= 0.0006){ st.x = st.g; st.v = 0; }
  if (st.trip && Math.abs(st.x - goal) < 0.02) st.trip = false;
  let k = st.x, e = 0;
  if (st.trip){
    const denom = Math.abs(goal - st.from) || 1;
    const u = clamp(Math.abs(st.x - st.from) / denom, 0, 1);
    if (st.tripDir > 0){
      if (u < 0.5) e = 2 * u * 1.4; else k = goal + 2 * (1 - u);
    } else {
      if (u < 0.5) k = st.from + 2 * u; else e = 2 * (1 - u) * 1.4;
    }
  } else if (k < 0){
    e = Math.min(-k, 1.4);
  }
  if (e > 0){
    put(b, W * (CLASSIC.ax - CLASSIC.ex * e), CLASSIC.ay - 22 * e, 1 + 0.14 * e,
      Math.max(0, 1 - 1.05 * e), 4 * Math.min(e, 1), 1100);
  } else {
    let opacity = k <= 3 ? 1 - 0.13 * k : Math.max(0, 0.61 * (4 - k));
    if (still && Math.abs(k) < 0.02) opacity = 0;
    put(b, W * (CLASSIC.ax + CLASSIC.sx * k), CLASSIC.ay + CLASSIC.sy * k, Math.pow(CLASSIC.sr, k),
      opacity, Math.min(0.9 * k, 3.2), 1000 - Math.round(10 * k));
  }
}
function classicSettled(){
  return cState.every(st => st && !st.trip && Math.abs(st.x - st.g) <= 0.001);
}
function tick(now){
  loopRunning = false;
  if (!visibleNow || document.hidden) return;
  const dt = lastTs ? Math.min(0.034, (now - lastTs) / 1000) : 1 / 60;
  lastTs = now;
  let settled = true;
  if (mode === "ring"){
    const h = dt / 3;
    for (let s = 0; s < 3; s++){
      const acc = -95 * (curPos - target) - 19.49 * velPos;
      velPos += acc * h;
      curPos += velPos * h;
    }
    settled = Math.abs(curPos - target) <= 0.0005 && Math.abs(velPos) <= 0.0005;
    if (settled){ curPos = target; velPos = 0; }
    setStill(settled && !dragging);
    renderRing();
  } else {
    if (!classicInit) measure();
    bodies.forEach((b, a) => renderClassicBody(b, a, dt));
    settled = classicSettled();
    setStill(settled && !dragging);
  }
  const cursorMoving = updateCursor();
  if (!settled || dragging || cursorMoving) kick();
}
function kick(){
  if (loopRunning || !visibleNow || document.hidden) return;
  loopRunning = true;
  lastTs = 0;
  requestAnimationFrame(ts => { loopRunning = true; tick(ts); });
}

/* ================= INDEX / NAVIGATION / AUTOPLAY ================= */
const liveEl = section.querySelector("[data-rw-live]");
const autoBtn = section.querySelector("[data-rw-auto]");
let playing = false, engaged = false, panelHover = false, zoomed = false;
let autoTimer = null;
function restartBar(){
  tickEls.forEach(t => t.classList.remove("is-run"));
  void document.body.offsetWidth;
  tickEls[index].classList.add("is-run");
}
function scheduleTimer(){
  clearTimeout(autoTimer);
  if (!playing) return;
  autoTimer = setTimeout(() => {
    if (playing && visibleNow && !dragging && !document.hidden && !panelHover && !zoomed && !engaged) next();
    else { restartBar(); scheduleTimer(); }
  }, 5000);
}
function restartAutoplay(){ if (playing){ restartBar(); scheduleTimer(); } }
function play(on){
  playing = on;
  autoBtn.setAttribute("aria-pressed", String(on));
  if (on){ restartBar(); scheduleTimer(); }
  else { clearTimeout(autoTimer); tickEls.forEach(t => t.classList.remove("is-run")); }
}
function engage(){ engaged = true; if (playing) play(false); }
function setIndex(i, silent){
  const changed = i !== index;
  index = i;
  bodies.forEach((b, a) => {
    const k = wrapSteps(a - target);
    const foc = k !== 0 && (mode === "ring" ? Math.abs(k) <= 2 : Math.abs(k) <= 3);
    const hit = b.el.querySelector("[data-rw-go]");
    if (hit) hit.tabIndex = foc ? 0 : -1;
    if (foc) b.el.removeAttribute("aria-hidden");
    else b.el.setAttribute("aria-hidden", "true");
  });
  section.style.setProperty("--rw-progress", ((i + 1) / 6).toFixed(3));
  heroes.forEach((h, k) => {
    h.classList.toggle("is-on", k === i);
    h.classList.toggle("was", k !== i && changed);
    h.setAttribute("aria-hidden", k === i ? "false" : "true");
    h.querySelector("[data-rw-zoom]").tabIndex = k === i ? 0 : -1;
  });
  tickEls.forEach((t, k) => {
    t.setAttribute("aria-current", k === i ? "true" : "false");
    t.classList.toggle("is-past", k < i);
  });
  if (!changed && !silent) return;
  if (!silent){
    if (popupOpen) closePopup();
    if (sheetCard) closeSheet();
    if (!REDUCED){
      stageEl.classList.remove("is-sweep");
      void stageEl.offsetWidth;
      stageEl.classList.add("is-sweep");
    }
    liveEl.textContent = \`Look \${i + 1}: \${LOOKS[i].name}\`;
    panelEls.forEach((p, k) => { p.hidden = k !== i; p.classList.remove("is-in"); });
    void panelInner.offsetWidth;
    panelEls[i].classList.add("is-in");
    piecesLabel.textContent = \`\${LOOKS[i].pieces.length} pieces\`;
    piecesLabel.classList.remove("is-swap");
    void piecesLabel.offsetWidth;
    piecesLabel.classList.add("is-swap");
    clearHot();
    restartAutoplay();
  }
}
function moveTo(T){
  target = T;
  setStill(false);
  setIndex(mod6(Math.round(T)));
  kick();
}
function next(){ moveTo(Math.round(target) + 1); }
function prev(){ moveTo(Math.round(target) - 1); }
function go(i){
  let d = mod6(i - index);
  if (d > 3) d -= 6;
  moveTo(Math.round(target) + d);
}

/* ================= DRAG / SWIPE (prompt section 9.1) ================= */
let dragging = false, drag = null, suppressUntil = 0;
stageEl.addEventListener("pointerdown", e => {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  drag = {
    x0: e.clientX, y0: e.clientY, t0: target, id: e.pointerId,
    started: false, abandoned: false,
    samples: [{ x: e.clientX, time: performance.now() }],
  };
});
stageEl.addEventListener("pointermove", e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
  if (!drag.started && !drag.abandoned){
    if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)){ drag.abandoned = true; return; }
    if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)){
      drag.started = true;
      try { stageEl.setPointerCapture(e.pointerId); } catch (err) {}
      dragging = true;
      section.classList.add("is-dragging");
      stageEl.classList.add("dragging");
      cursorEl.classList.add("is-dragging");
      setStill(false);
    }
  }
  if (drag.started){
    target = drag.t0 - dx / unit;
    drag.samples.push({ x: e.clientX, time: performance.now() });
    if (drag.samples.length > 6) drag.samples.shift();
    kick();
  }
  if (e.pointerType === "mouse" && e.buttons === 0 && drag.started) endDrag(e);
});
function endDrag(e){
  if (!drag) return;
  const wasStarted = drag.started;
  const samples = drag.samples;
  const totalDx = e.clientX - drag.x0;
  const t0target = drag.t0;
  drag = null;
  dragging = false;
  section.classList.remove("is-dragging");
  stageEl.classList.remove("dragging");
  cursorEl.classList.remove("is-dragging");
  if (!wasStarted) return;
  suppressUntil = performance.now() + 60;
  const first = samples[0], last = samples[samples.length - 1];
  const vx = (last.x - first.x) / Math.max(1, last.time - first.time);
  const from = Math.round(t0target);
  if (mode === "classic"){
    if (Math.abs(totalDx) > 30 || Math.abs(vx) > 0.3) moveTo(from - (totalDx > 0 ? 1 : -1));
    else moveTo(from);
  } else {
    let i = Math.round(target + (-1) * vx * 160 / unit);
    if (i === from && Math.abs(vx) > 0.3) i = from + (vx < 0 ? 1 : -1);
    i = clamp(i, from - 2, from + 2);
    moveTo(i);
  }
}
stageEl.addEventListener("pointerup", endDrag);
stageEl.addEventListener("pointercancel", endDrag);
section.addEventListener("click", e => {
  if (performance.now() < suppressUntil){ e.stopPropagation(); e.preventDefault(); }
}, true);
/* trackpad horizontal wheel */
let twAcc = 0, twLockUntil = 0;
addEventListener("wheel", e => {
  if (mode !== "ring") return;
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
  e.preventDefault();
  const now = performance.now();
  if (now < twLockUntil) return;
  twAcc += e.deltaX;
  if (Math.abs(twAcc) > 45){
    if (twAcc > 0) next(); else prev();
    twAcc = 0;
    twLockUntil = now + 520;
  }
}, { passive: false });
/* stage arrows + Escape */
stageEl.addEventListener("keydown", e => {
  if (e.key === "ArrowRight"){ e.preventDefault(); next(); }
  else if (e.key === "ArrowLeft"){ e.preventDefault(); prev(); }
});
section.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (sheetCard){
    const card = sheetCard;
    closeSheet();
    card.querySelector("[data-rw-add]")?.focus({ preventScroll: true });
  } else if (popupOpen) closePopup();
});

/* ================= CUSTOM CURSOR (prompt section 9.3) ================= */
const cursorEl = section.querySelector("[data-rw-cursor]");
let curOn = false, curTX = 0, curTY = 0, curCX = 0, curCY = 0;
const finePointer = matchMedia("(hover:hover) and (pointer:fine)").matches;
if (finePointer){
  section.classList.add("rw--cursor");
  stageEl.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const r = stageEl.getBoundingClientRect();
    curTX = e.clientX - r.left;
    curTY = e.clientY - r.top;
    if (!curOn){
      curOn = true;
      curCX = curTX; curCY = curTY;
      cursorEl.classList.add("is-on");
    }
    cursorEl.classList.toggle("is-view", !!e.target.closest("[data-rw-zoom]") && !dragging);
    cursorEl.classList.toggle("is-link", !!e.target.closest(".rw__pin,.rw__hit") && !dragging);
    kick();
  });
  stageEl.addEventListener("pointerleave", () => {
    curOn = false;
    cursorEl.classList.remove("is-on", "is-link", "is-view");
  });
} else {
  cursorEl.remove();
}
function updateCursor(){
  if (!finePointer || !curOn) return false;
  const f = REDUCED ? 1 : 0.18;
  curCX += (curTX - curCX) * f;
  curCY += (curTY - curCY) * f;
  cursorEl.style.transform = \`translate3d(\${curCX}px,\${curCY}px,0)\`;
  return Math.hypot(curTX - curCX, curTY - curCY) >= 0.2;
}

/* ================= HOT LINKING (prompt section 9.4) ================= */
function clearHot(){ section.querySelectorAll(".is-hot").forEach(el => el.classList.remove("is-hot")); }
function hot(n, scroll){
  clearHot();
  const scope = popupOpen ? lbStage : heroes[index];
  const pin = scope.querySelector(\`[data-rw-pin="\${n}"]\`);
  if (pin) pin.classList.add("is-hot");
  const row = panelEls[index].querySelector(\`[data-rw-card="\${n}"]\`);
  if (row) row.classList.add("is-hot");
  if (scroll && row){
    const list = panelEls[index].querySelector(".rw__items");
    const beh = REDUCED ? "auto" : "smooth";
    if (mode === "classic"){
      list.scrollTo({ left: row.offsetLeft - list.offsetLeft - 20, behavior: beh });
    } else {
      const delta = row.getBoundingClientRect().top - list.getBoundingClientRect().top - 12;
      list.scrollTo({ top: list.scrollTop + delta, behavior: beh });
    }
  }
}
panelInner.addEventListener("mouseover", e => {
  if (!matchMedia("(hover:hover)").matches) return;
  const row = e.target.closest(".rw__item");
  if (row) hot(+row.dataset.rwCard, false);
});
panelInner.addEventListener("mouseout", e => {
  const row = e.target.closest(".rw__item");
  if (row && !(e.relatedTarget && row.contains(e.relatedTarget))) clearHot();
});
section.addEventListener("mouseover", e => {
  if (!matchMedia("(hover:hover)").matches) return;
  const pin = e.target.closest(".rw__pin");
  if (pin) hot(+pin.dataset.rwPin, false);
});

/* ================= POPUP (prompt section 11) ================= */
const lbEl = section.querySelector("[data-rw-lb]");
const lbStage = section.querySelector("[data-rw-lb-stage]");
let popupOpen = false;
function openPopup(){
  if (popupOpen) return;
  engage();
  clearHot();
  zoomed = true;
  const hero = heroes[index];
  const fig = hero.querySelector(".rw__figure");
  const wrapper = document.createElement("div");
  wrapper.className = "rw__lb-model";
  const shClone = hero.querySelector(".rw__morph").firstElementChild.cloneNode(true);
  const figClone = fig.cloneNode(true);
  figClone.querySelector("[data-rw-zoom]")?.remove();
  figClone.querySelectorAll(".rw__pin").forEach(p => { p.tabIndex = 0; });
  figClone.querySelectorAll("img").forEach(im => { im.loading = "eager"; });
  wrapper.append(shClone, figClone);
  const foot = getComputedStyle(hero).getPropertyValue("--rw-foot");
  if (foot) wrapper.style.setProperty("--rw-foot", foot.trim());
  lbStage.innerHTML = "";
  lbStage.appendChild(wrapper);
  const h = Math.max(160, Math.min(lbStage.clientHeight, lbStage.clientWidth / 0.5625));
  wrapper.style.setProperty("--rw-model-h", h + "px");
  wrapper.querySelectorAll("img").forEach(im => { im.sizes = Math.round(h * 0.5625) + "px"; });
  section.querySelector("[data-rw-lb-kicker]").textContent = \`Look \${String(index + 1).padStart(2, "0")}\`;
  section.querySelector("[data-rw-lb-name]").textContent = LOOKS[index].name;
  if (!REDUCED){
    const a = fig.getBoundingClientRect();
    const b = wrapper.querySelector(".rw__figure").getBoundingClientRect();
    wrapper.style.transition = "none";
    wrapper.style.transformOrigin = "0 100%";
    wrapper.style.transform = \`translate3d(\${a.left - b.left}px,\${a.bottom - b.bottom}px,0) scale(\${a.height / b.height})\`;
    void wrapper.offsetWidth;
    section.classList.add("rw--zoom");
    wrapper.style.transition = "";
    wrapper.style.transform = "";
  } else {
    section.classList.add("rw--zoom");
  }
  lbEl.setAttribute("aria-hidden", "false");
  popupOpen = true;
  section.querySelector("[data-rw-zoom-close]").focus({ preventScroll: true });
}
function closePopup(){
  if (!popupOpen) return;
  zoomed = false;
  const wrapper = lbStage.querySelector(".rw__lb-model");
  if (!REDUCED && wrapper){
    const a = heroes[index].querySelector(".rw__figure").getBoundingClientRect();
    const b = wrapper.querySelector(".rw__figure").getBoundingClientRect();
    wrapper.style.transition = "none";
    wrapper.style.transformOrigin = "0 100%";
    wrapper.style.transform = \`translate3d(\${a.left - b.left}px,\${a.bottom - b.bottom}px,0) scale(\${a.height / b.height})\`;
    void wrapper.offsetWidth;
    wrapper.style.transition = "";
    section.classList.remove("rw--zoom");
    wrapper.style.transform = "";
  } else {
    section.classList.remove("rw--zoom");
  }
  lbEl.setAttribute("aria-hidden", "true");
  popupOpen = false;
  setTimeout(() => { lbStage.innerHTML = ""; }, REDUCED ? 0 : 950);
  if (lbEl.contains(document.activeElement)) stageEl.focus({ preventScroll: true });
}

/* ================= PICKERS + BAG (prompt sections 10, 12) ================= */
function productByCard(card){ return Object.values(PRODUCTS).find(p => p.name === card.dataset.title); }
function openPicker(card, focusRadio = true){
  const picker = card.querySelector(".rw__picker");
  picker.hidden = false;
  picker.classList.add("opening");
  card.classList.add("is-picking");
  card.querySelector("[data-rw-add]")?.setAttribute("aria-expanded", "true");
  setTimeout(() => picker.classList.remove("opening"), 800);
  if (focusRadio) picker.querySelector("input:checked")?.focus({ preventScroll: true });
}
function closePicker(card){
  const picker = card.querySelector(".rw__picker");
  picker.hidden = true;
  picker.classList.remove("opening");
  card.classList.remove("is-picking");
  card.querySelector("[data-rw-add]")?.setAttribute("aria-expanded", "false");
}
function togglePicker(card){
  if (card.classList.contains("is-added")) return;
  const picker = card.querySelector(".rw__picker");
  if (!picker.hidden){
    if (mode === "classic" && sheetCard === card) closeSheet();
    else closePicker(card);
    return;
  }
  if (mode === "classic") openSheet(card);
  else openPicker(card);
}
function onOptionChange(card){
  const pr = productByCard(card);
  const picker = card.querySelector(".rw__picker");
  const checked = picker.querySelector("input:checked");
  const variant = pr.variants.find(v => v.o[0] === (checked && checked.value));
  card.dataset.selected = variant ? variant.id : "";
  card.dataset.touched = "1";
  picker.querySelectorAll(".rw__pill").forEach((pill, vi) => {
    const val = pr.kind === "shoe" ? pr.values[vi] : SIZE_ORDER[vi];
    const avail = pr.variants.some(v => v.a && v.o[0] === val);
    pill.classList.toggle("is-unavailable", !avail);
  });
  const confirm = picker.querySelector("[data-rw-confirm]");
  const ok = !!(variant && variant.a);
  confirm.disabled = !ok;
  confirm.querySelector("[data-rw-confirm-label]").textContent = ok ? "Add to bag" : section.dataset.msgSoldout;
}
function markAdded(card){
  card.classList.add("is-added");
  const plus = card.querySelector("[data-rw-add]");
  plus.setAttribute("aria-label", plus.dataset.addedLabel);
  plus.removeAttribute("aria-expanded");
  const picker = card.querySelector(".rw__picker");
  if (!picker.hidden){
    if (mode === "classic" && sheetCard === card) closeSheet();
    else closePicker(card);
  }
  checkComplete(card.closest(".rw__look-panel"));
}
function checkComplete(panel){
  const cards = [...panel.querySelectorAll(".rw__item")];
  if (cards.length >= 2 && cards.every(c => c.classList.contains("is-added"))){
    panel.classList.add("is-complete");
    panel.querySelector("[data-rw-msg]").textContent = "";
  }
}
function confirmAdd(card){
  if (!card || card.classList.contains("is-added")) return;
  const pr = productByCard(card);
  const picker = card.querySelector(".rw__picker");
  const checked = picker.querySelector("input:checked");
  const variant = pr.variants.find(v => v.o[0] === (checked && checked.value));
  const panel = card.closest(".rw__look-panel");
  const plus = card.querySelector("[data-rw-add]");
  if (!variant || !variant.a){
    panel.querySelector("[data-rw-msg]").textContent = section.dataset.msgError;
    return;
  }
  card.dataset.touched = "1";
  card.classList.add("is-loading");
  plus.classList.add("is-loading");
  if (navigator.vibrate && !REDUCED) navigator.vibrate(12);
  setTimeout(() => {
    try {
      addToBag([{ id: variant.id, quantity: 1 }]);
      markAdded(card);
      if (mode === "classic") closeSheet();
    } catch (err) {
      panel.querySelector("[data-rw-msg]").textContent = section.dataset.msgError;
    }
    card.classList.remove("is-loading");
    plus.classList.remove("is-loading");
  }, 450);
}
function addFullLook(){
  const panel = panelEls[index];
  if (panel.classList.contains("is-complete")) return;
  const cta = panel.querySelector("[data-rw-all]");
  if (cta.classList.contains("is-loading")) return;
  const msg = panel.querySelector("[data-rw-msg]");
  msg.textContent = "";
  const cards = [...panel.querySelectorAll(".rw__item")];
  const pending = cards.filter(c => !c.classList.contains("is-added"));
  const ready = pending.filter(c => c.dataset.touched && c.dataset.selected);
  const waitList = pending.filter(c => !ready.includes(c));
  if (ready.length){
    cta.classList.add("is-loading");
    ready.forEach(c => { c.classList.add("is-loading"); c.querySelector("[data-rw-add]").classList.add("is-loading"); });
    setTimeout(() => {
      try {
        addToBag(ready.map(c => ({ id: +c.dataset.selected, quantity: 1 })));
        ready.forEach(c => {
          markAdded(c);
          c.classList.remove("is-loading");
          c.querySelector("[data-rw-add]").classList.remove("is-loading");
        });
      } catch (err) {
        msg.textContent = err.message || section.dataset.msgError;
        ready.forEach(c => { c.classList.remove("is-loading"); c.querySelector("[data-rw-add]").classList.remove("is-loading"); });
      }
      cta.classList.remove("is-loading");
    }, 450);
  }
  if (waitList.length){
    if (mode === "classic") openSheet(waitList[0]);
    else waitList.forEach((c, i) => openPicker(c, i === 0));
    const first = waitList[0];
    const list = panel.querySelector(".rw__items");
    const beh = REDUCED ? "auto" : "smooth";
    if (mode === "classic") list.scrollTo({ left: first.offsetLeft - list.offsetLeft - 20, behavior: beh });
    else list.scrollTo({ top: first.offsetTop - list.offsetTop - 12, behavior: beh });
    msg.textContent = section.dataset.msgChoose.replace("[items]", waitList.map(c => c.dataset.title).join(", "));
  }
}
/* phone size sheet */
let sheetHost = null, sheetCard = null;
const SHEET_VARS = ["--rw-panel","--rw-text","--rw-muted","--rw-line","--rw-accent","--rw-on-accent","--rw-btn-bg","--rw-btn-fg","--rw-btn-radius","--rw-pill-radius","--rw-bar-r","--rw-thumb-radius","--rw-pt-size","--rw-price","--rw-opt","--rw-ease","--rw-ease-sheet","--rw-ease-spring"];
function sheetOpenFlag(){ return !!sheetCard; }
function openSheet(card){
  if (sheetCard && sheetCard !== card) dockSheetNow();
  const picker = card.querySelector(".rw__picker");
  if (!sheetHost){
    sheetHost = document.createElement("div");
    sheetHost.className = "rw-sheet-host";
    const scrim = document.createElement("button");
    scrim.className = "rw__pick-scrim";
    scrim.setAttribute("data-rw-pick-close", "");
    scrim.setAttribute("tabindex", "-1");
    scrim.setAttribute("aria-hidden", "true");
    sheetHost.appendChild(scrim);
    document.body.appendChild(sheetHost);
    sheetHost.addEventListener("click", hostClick);
    sheetHost.addEventListener("change", () => engage());
  }
  const cs = getComputedStyle(section);
  SHEET_VARS.forEach(k => sheetHost.style.setProperty(k, cs.getPropertyValue(k)));
  sheetHost.style.fontFamily = cs.fontFamily;
  sheetHost.style.color = cs.color;
  sheetCard = card;
  card._sheetNext = picker.nextSibling;
  const headImg = picker.querySelector(".rw__picker-head img");
  if (headImg){
    const pr = productByCard(card);
    const lookIdx = +card.closest(".rw__look-panel").dataset.rwPanel;
    headImg.src = model640(LOOKS[lookIdx].model);
    headImg.style.objectFit = "cover";
    headImg.style.objectPosition = pr.kind === "shoe" ? "50% 100%" : "50% 18%";
  }
  sheetHost.appendChild(picker);
  picker.hidden = false;
  card.classList.add("is-picking");
  card.querySelector("[data-rw-add]")?.setAttribute("aria-expanded", "true");
  section.classList.add("rw--picking");
  requestAnimationFrame(() => sheetHost.classList.add("is-open"));
  picker.querySelector("input:checked")?.focus({ preventScroll: true });
}
function dockSheetNow(){
  if (!sheetCard || !sheetHost) return;
  const card = sheetCard;
  const picker = card.querySelector(".rw__picker");
  sheetCard = null;
  sheetHost.classList.remove("is-open");
  if (card._sheetNext && card._sheetNext.parentNode === card) card.insertBefore(picker, card._sheetNext);
  else card.appendChild(picker);
  picker.hidden = true;
  card.classList.remove("is-picking");
  card.querySelector("[data-rw-add]")?.setAttribute("aria-expanded", "false");
  section.classList.remove("rw--picking");
  sheetHost.remove();
  sheetHost = null;
}
function closeSheet(){
  if (!sheetCard) return;
  sheetHost.classList.remove("is-open");
  setTimeout(dockSheetNow, REDUCED ? 0 : 380);
}
function hostClick(e){
  if (e.target.closest("[data-rw-pick-close]")){ closeSheet(); return; }
  const conf = e.target.closest("[data-rw-confirm]");
  if (conf) confirmAdd(sheetCard);
}

/* ================= BAG (prompt section 10.3, rebranded catalog) ================= */
const LSKEY = "kings-style-styling-bag-v1";
const VAR_INDEX = new Map();
Object.entries(PRODUCTS).forEach(([pid, pr]) => pr.variants.forEach(v => VAR_INDEX.set(v.id, { pid, item: pr, variant: v })));
function firstLookFor(pid){ return LOOKS.findIndex(l => l.pieces.some(pc => pc.pid === pid)); }
let bagItems = [];
try {
  const raw = JSON.parse(localStorage.getItem(LSKEY) || "[]");
  bagItems = (Array.isArray(raw) ? raw : [])
    .filter(e => Number.isSafeInteger(e.id) && Number.isInteger(e.quantity) && e.quantity >= 1 && e.quantity <= 20)
    .slice(0, 50);
} catch (e) { bagItems = []; }
function saveBag(){ try { localStorage.setItem(LSKEY, JSON.stringify(bagItems)); } catch (e) {} }
function updateCounter(){
  const n = bagItems.reduce((s, e) => s + e.quantity, 0);
  $$("[data-cart-count]").forEach(el => { el.textContent = n; });
}
let bagToastT = null;
function showBagToast(msg){
  const t = $("#bag-status");
  t.textContent = msg;
  t.classList.add("is-on");
  clearTimeout(bagToastT);
  bagToastT = setTimeout(() => t.classList.remove("is-on"), 2500);
}
function addToBag(items){
  for (const it of items){
    const hit = VAR_INDEX.get(it.id);
    if (!hit || !hit.variant.a) throw new Error("Please choose an available size.");
  }
  items.forEach(it => {
    const ex = bagItems.find(e => e.id === it.id);
    if (ex) ex.quantity = Math.min(20, ex.quantity + 1);
    else bagItems.push({ id: it.id, quantity: 1 });
  });
  saveBag();
  updateCounter();
  showBagToast(items.length === 1 ? "Piece saved to your styling bag" : "Look saved to your styling bag");
}
const bagDialog = $("#bag-dialog");
function renderBag(){
  const wrap = $("#bag-items");
  if (!bagItems.length){
    wrap.innerHTML = '<p class="bag-note">Your styling bag is empty. Choose a size beside a piece to save it.</p>';
  } else {
    wrap.innerHTML = bagItems.map(e => {
      const hit = VAR_INDEX.get(e.id);
      if (!hit) return "";
      const li = firstLookFor(hit.pid);
      const pos = hit.item.kind === "shoe" ? "50% 100%" : "50% 18%";
      return \`<div class="bag-row">
        <img src="\${model640(LOOKS[li].model)}" alt="\${hit.item.name}" style="object-position:\${pos}">
        <div><h3>\${hit.item.name}</h3><p>Size \${hit.variant.o[0]} · Quantity \${e.quantity} · \${money(hit.item.price)}</p></div>
        <button class="bag-remove" data-remove="\${e.id}" aria-label="Remove \${hit.item.name}">&times;</button>
      </div>\`;
    }).join("");
  }
  const total = bagItems.reduce((s, e) => {
    const hit = VAR_INDEX.get(e.id);
    return s + (hit ? hit.item.price * e.quantity : 0);
  }, 0);
  $("#bag-total").textContent = bagItems.length ? \`Reference subtotal \${money(total)}\` : "";
  $("#export-bag").disabled = !bagItems.length;
}
$("#bag-items").addEventListener("click", e => {
  const rm = e.target.closest("[data-remove]");
  if (!rm) return;
  const id = +rm.dataset.remove;
  bagItems = bagItems.filter(x => x.id !== id);
  saveBag();
  updateCounter();
  renderBag();
});
$("#open-bag").addEventListener("click", () => { renderBag(); bagDialog.showModal(); });
$("#close-bag").addEventListener("click", () => bagDialog.close());
bagDialog.addEventListener("click", e => {
  const r = bagDialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) bagDialog.close();
});
$("#export-bag").addEventListener("click", () => {
  const lines = bagItems.map(e => {
    const hit = VAR_INDEX.get(e.id);
    return hit ? \`\${hit.item.name} · Size \${hit.variant.o[0]} · Quantity \${e.quantity}\` : "";
  }).filter(Boolean);
  const text = ["GEN Z: STYLING SHORTLIST", "Prices in UGX.", "", ...lines].join("\\n\\n");
  const blob = new Blob([text], { type: "text/plain; utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "genz-outfit-shortlist.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
updateCounter();

/* ================= CLICK ROUTER (prompt section 9.2) ================= */
section.addEventListener("click", e => {
  const t = e.target;
  if (t.closest("[data-rw-pick-close]")){ closeSheet(); return; }
  if (t.closest("[data-rw-zoom-close]")){ closePopup(); return; }
  if (popupOpen && t.closest("[data-rw-lb-stage]") && !t.closest(".rw__lb-model")){ closePopup(); return; }
  if (t.closest("[data-rw-zoom]")){ openPopup(); return; }
  if (t.closest("[data-rw-next]")){ next(); return; }
  if (t.closest("[data-rw-prev]")){ prev(); return; }
  const tick = t.closest("[data-rw-tick]");
  if (tick){ go(+tick.dataset.rwTick); return; }
  if (t.closest("[data-rw-auto]")){ if (!playing) engaged = false; play(!playing); return; }
  const pin = t.closest("[data-rw-pin]");
  if (pin){ engage(); hot(+pin.dataset.rwPin, true); return; }
  const hitEl = t.closest("[data-rw-go]");
  if (hitEl){
    const a = +hitEl.closest(".rw__model").dataset.index;
    const k = wrapSteps(a - target);
    if (k !== 0 && Math.abs(k) < 6) moveTo(Math.round(target) + k);
    else if (k === 0) openPopup();
    return;
  }
  const conf = t.closest("[data-rw-confirm]");
  if (conf){ confirmAdd(conf.closest(".rw__item")); return; }
  const add = t.closest("[data-rw-add]");
  if (add){ togglePicker(add.closest(".rw__item")); return; }
  if (t.closest("[data-rw-all]")){ addFullLook(); return; }
});
panelInner.addEventListener("click", e => {
  if (e.target.closest("button,a,input,select,label")) engage();
});
panelInner.addEventListener("change", () => engage());
panelInner.addEventListener("change", e => {
  const input = e.target.closest("input[data-rw-option]");
  if (input) onOptionChange(input.closest(".rw__item"));
});
const panelEl = $("#panelEl");
panelEl.addEventListener("mouseenter", () => { panelHover = true; });
panelEl.addEventListener("mouseleave", () => { panelHover = false; restartAutoplay(); });

/* ================= FEET PROBE (prompt section 14) ================= */
async function probeFeet(){
  for (let i = 0; i < 6; i++){
    const img = heroes[i].querySelector("img");
    try { await img.decode(); } catch (e) { if (!img.naturalWidth) continue; }
    try {
      const c = document.createElement("canvas");
      c.width = 48;
      c.height = Math.round(48 * img.naturalHeight / img.naturalWidth);
      const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(img, 0, 0, c.width, c.height);
      const d = x.getImageData(0, 0, c.width, c.height).data;
      let lastRow = c.height - 1;
      outer:
      for (let y = c.height - 1; y >= 0; y--){
        for (let px = 0; px < c.width; px++){
          if (d[(y * c.width + px) * 4 + 3] > 40){ lastRow = y; break outer; }
        }
      }
      const frac = clamp((c.height - 1 - lastRow) / c.height, 0, 0.4);
      heroes[i].style.setProperty("--rw-foot", frac);
      bodies.forEach(b => { if (b.look === i) b.el.style.setProperty("--rw-foot", frac); });
    } catch (e) {}
  }
}

/* ================= INTRO + VISIBILITY + INIT ================= */
if (REDUCED) section.classList.add("is-revealed");
const ioReveal = new IntersectionObserver(es => {
  es.forEach(en => {
    visibleNow = en.isIntersecting;
    if (en.isIntersecting){
      if (!revealedOnce){
        revealedOnce = true;
        requestAnimationFrame(() => requestAnimationFrame(() => section.classList.add("is-revealed")));
      }
      kick();
    } else {
    }
  });
}, { threshold: 0, rootMargin: "0px 0px -22% 0px" });
let revealedOnce = false;
ioReveal.observe(section);
const ioVisible = new IntersectionObserver(es => {
  visibleNow = es[0].isIntersecting;
  if (visibleNow) kick();
}, { threshold: 0 });
ioVisible.observe(section);
document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
panelEls.forEach(p => {
  p.querySelectorAll(".rw__item").forEach(card => {
    const pr = productByCard(card);
    const first = pr.variants.find(v => v.a);
    card.dataset.selected = first ? first.id : "";
  });
});
measure();
setIndex(0, true);
probeFeet();
let resizeT = null;
addEventListener("resize", () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(measure, 120);
});
new ResizeObserver(() => {
  const nw = stageEl.clientWidth, nh = stageEl.clientHeight;
  if (nw !== lastStageW || nh !== lastStageH) measure();
}).observe(stageEl);
if (!REDUCED) play(true);
kick();
<\/script>
</body>
</html>
`,Hu=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | HINA · Little Wardrobe</title>
<meta name="description" content="HINA little wardrobe: an interactive rail of soft children's clothing.">
<link rel="icon" href="data:,">
<script>if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("pre");<\/script>
<style>
@font-face{font-family:"Noto Sans";font-weight:100 900;font-display:swap;src:url(https://fonts.gstatic.com/s/notosans/v42/o-0bIpQlx3QUlC5A4PNB6Ryti20_6n1iPHjc5a7duw.woff2) format("woff2")}
:root{
  --wall:#ECE6EB; --ink:#32333F; --muted:#6A6B80; --value:#7173A6;
  --peri:#9D9FE4; --blush:#E9ACA9; --ns:1;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{
  background:var(--wall); color:var(--ink);
  font-family:"Noto Sans",system-ui,sans-serif;
  -webkit-font-smoothing:antialiased; overflow:hidden;
}
button,a{color:inherit;background:none;border:0;font:inherit;cursor:pointer;text-decoration:none}

/* ===== King's Style filters (inside info column) ===== */
#filters{display:flex;gap:5px;flex-wrap:wrap;margin-top:10px}
#filters button{
  white-space:nowrap;font-size:8.5px;font-weight:500;letter-spacing:.14em;color:var(--muted);
  border:1px solid rgba(50,51,63,.18);border-radius:999px;padding:5px 10px;
  transition:background .25s,color .25s,border-color .25s;
}
#filters button:hover{color:var(--ink);border-color:var(--ink)}
#filters button.on{background:var(--ink);color:var(--wall);border-color:var(--ink)}

/* ===== HINA nav (prompt section 6) ===== */
#hnav{
  position:fixed;left:0;right:0;top:0;height:calc(42px * var(--ns));z-index:890;
  font-size:calc(10.5px * var(--ns));letter-spacing:.19em;
}
#hnav .wordmark{
  position:absolute;left:calc(57px * var(--ns));top:calc(9px * var(--ns));
  font-size:calc(24px * var(--ns));font-weight:300;letter-spacing:.56em;line-height:1;
}
#hnav .ctr{
  position:absolute;left:50%;top:calc(14px * var(--ns));transform:translateX(-50%);
  display:flex;gap:calc(35px * var(--ns));white-space:nowrap;
}
#hnav .ctr a{position:relative;padding-bottom:2px}
#hnav .ctr .act::after{
  content:"";position:absolute;left:0;right:.2em;bottom:0;height:1px;background:var(--ink);
}
#hnav .rgt{
  position:absolute;right:calc(54px * var(--ns));top:calc(14px * var(--ns));
  display:flex;align-items:center;gap:calc(34px * var(--ns));
}
#hnav .rgt .burger{width:calc(25px * var(--ns));height:calc(14px * var(--ns));margin-left:calc(21px * var(--ns));position:relative}
#hnav .rgt .burger i{position:absolute;left:0;right:0;height:1px;background:var(--ink)}
#hnav .rgt .burger i:nth-child(1){top:0}
#hnav .rgt .burger i:nth-child(2){top:calc(6px * var(--ns))}
#hnav .rgt .burger i:nth-child(3){top:calc(12px * var(--ns))}

/* ===== Wall (prompt section 4) ===== */
#wallbg{
  position:fixed;inset:0;z-index:0;pointer-events:none;
  background:
    radial-gradient(70% 80% at 80% 40%, #F1EBEF, transparent 70%),
    linear-gradient(90deg,#DED7DD 0%,#E6E0E5 30%,#ECE6EB 60%,#EFE9ED 100%);
}

/* ===== Stage + frame (prompt section 5) ===== */
#stage{position:fixed;inset:0}
#frame{
  position:absolute;left:50%;top:50%;width:1440px;height:900px;
  transform-origin:0 0;
}
#frame > *{position:absolute}

/* rail tube (prompt section 7) */
#railSvg{left:0;top:0;width:1440px;height:900px;pointer-events:none;z-index:1;transition:clip-path .7s cubic-bezier(.65,0,.25,1)}
body.detail #railSvg{clip-path:inset(0 46% 0 0)}
#railSvg .tube{filter:drop-shadow(0 2px 3px rgba(70,60,90,.16))}
#shadow{
  left:52px;width:600px;height:60px;z-index:2;pointer-events:none;opacity:0;transition:opacity .6s;
  background:radial-gradient(50% 50% at 50% 50%, rgba(70,60,90,.14), transparent 70%);
}

/* garments (prompt section 7) */
#garments{inset:0;z-index:10}
.piece{
  position:absolute;overflow:hidden;pointer-events:none;will-change:transform,opacity,filter;
  background-repeat:no-repeat;
  transition:transform .55s cubic-bezier(.2,.75,.2,1),opacity .35s ease,filter .55s ease;
}
body.opening .piece{
  transition:transform .7s cubic-bezier(.65,0,.25,1),opacity .55s ease,filter .55s ease;
}
.piece.stacked{opacity:.62;filter:blur(7px) saturate(.55) brightness(1.04)}
.piece.ghost{opacity:0}
.piece.hidden{display:none}

/* ===== Info column (prompt section 8) ===== */
#infocol{left:1118px;top:198px;width:310px;z-index:300;pointer-events:auto;transition:transform .75s cubic-bezier(.65,0,.2,1)}
body.detail #infocol{transform:translateX(-328px)}
#infocol .counter{font-size:11px;letter-spacing:.18em;color:var(--muted);height:18px}
#infocol .titles{margin-top:28px;min-height:70px}
#infocol .t1,#infocol .t2{font-size:31px;font-weight:300;letter-spacing:.14em;line-height:35px;white-space:nowrap}
#infocol .rule{margin-top:36px;width:20px;height:1px;background:var(--ink);opacity:.7}
#infocol .descwrap{margin-top:24px}
#infocol .desc{font-size:13px;letter-spacing:.088em;line-height:24px;color:var(--muted);width:300px}
#infocol .specs{margin-top:54px;font-size:10px;letter-spacing:.16em;line-height:27px}
#infocol .specs .row{display:flex;white-space:nowrap}
#infocol .specs .lbl{width:117px;flex:none}
#infocol .specs .val{color:var(--value);letter-spacing:.14em}
#infocol .tagline{margin-top:14px;font-size:9px;font-weight:500;letter-spacing:.22em;color:var(--muted)}
#infocol .tagline b{color:var(--ink);font-weight:600}
#infocol .tagline .prem{
  display:inline-block;margin-left:8px;color:var(--wall);background:var(--ink);
  border-radius:999px;padding:2px 7px;font-size:8px;font-weight:600;letter-spacing:.14em;
}
#infocol .price{margin-top:0;font-size:15px;font-weight:300;letter-spacing:.08em}
#infocol .price small{font-size:8.5px;letter-spacing:.12em;color:var(--muted);margin-left:8px}
#infocol .addrow{margin-top:8px;display:flex;align-items:center;gap:10px}
#infocol .addbtn{
  font-size:9px;font-weight:500;letter-spacing:.18em;color:var(--ink);
  border:1px solid var(--ink);border-radius:999px;padding:7px 16px;
  transition:background .25s,color .25s;
}
#infocol .addbtn:hover{background:var(--ink);color:var(--wall)}
#infocol .addbtn.in{background:var(--ink);color:var(--wall)}
#infocol .viewbtn{
  margin-top:20px;font-size:11px;letter-spacing:.2em;padding-bottom:7px;position:relative;
  display:inline-flex;align-items:center;gap:14px;
}
#infocol .viewbtn::before{
  content:"";position:absolute;left:0;bottom:0;width:calc(100% - 30px);height:1px;background:var(--ink);
}
#infocol .viewbtn svg{opacity:.8}

/* pager */
#pager{left:1118px;top:752px;width:270px;z-index:300;pointer-events:auto;display:flex;align-items:center;justify-content:space-between;
  transition:transform .75s cubic-bezier(.65,0,.2,1),left .75s cubic-bezier(.65,0,.2,1),width .75s cubic-bezier(.65,0,.2,1)}
body.detail #pager{transform:translateX(-328px);left:790px;width:596px}
#pager .pgbtn{width:38px;height:24px}
#pager .pgbtn svg{display:block;opacity:.55}
#pager .pgbtn:hover svg{opacity:1}
#pager .pgcount{font-size:11px;letter-spacing:.18em;color:var(--muted)}

/* left index */
#idx{left:40px;top:250px;z-index:300;font-size:10px;letter-spacing:.18em;color:var(--muted);pointer-events:none}
#idx .cur{color:var(--ink)}
#idx .track{width:1px;height:77px;margin-top:12px;background:rgba(50,51,63,.18);position:relative}
#idx .fill{position:absolute;left:0;top:0;width:1px;height:0;background:var(--ink);transition:height .55s cubic-bezier(.2,.75,.2,1)}
#idx .tot{margin-top:19px}

/* footer + hint */
#foot{left:53px;top:866px;z-index:300;font-size:10px;letter-spacing:.225em;color:var(--muted);pointer-events:none}
#hint{left:723px;top:866px;z-index:300;display:flex;align-items:center;gap:14px;font-size:9.2px;letter-spacing:.2em;color:var(--muted);pointer-events:none}
#hint .arrows{width:20px;height:10px;position:relative;flex:none}
#hint .arrows::before,#hint .arrows::after{
  content:"";position:absolute;left:0;right:0;top:4px;height:1px;background:var(--ink);opacity:.7;
}
#hint .arrows::before{transform:skewY(-45deg)}
#hint .arrows::after{transform:skewY(45deg)}
#hint .arrows i{position:absolute;left:-1px;top:0;width:8px;height:1px;background:var(--ink);opacity:.7;transform:skewY(45deg)}
#hint .arrows b{position:absolute;right:-1px;top:0;width:8px;height:1px;background:var(--ink);opacity:.7;transform:skewY(45deg)}

/* ===== Detail panel (prompt section 10) ===== */
#dpanel{
  left:1098px;top:118px;width:292px;height:700px;z-index:310;pointer-events:auto;
  opacity:0;transform:translateX(46px);visibility:hidden;
  transition:opacity .45s ease .32s,transform .7s cubic-bezier(.65,0,.2,1) .32s,visibility 0s .32s;
}
body.detail #dpanel{opacity:1;transform:none;visibility:visible}
#dpanel .back{
  position:absolute;top:14px;left:0;width:100%;padding:0 11px;font-size:9.5px;letter-spacing:.2em;
  display:flex;align-items:center;gap:12px;justify-content:flex-end;
}
#dpanel .back i{width:9px;height:9px;position:relative;flex:none}
#dpanel .back i::before,#dpanel .back i::after{content:"";position:absolute;left:0;top:4px;width:9px;height:1px;background:var(--ink)}
#dpanel .back i::before{transform:rotate(45deg)}
#dpanel .back i::after{transform:rotate(-45deg)}
#dpanel .tabhead{
  position:absolute;top:52px;left:11px;right:11px;display:flex;justify-content:space-between;
  font-size:9.5px;letter-spacing:.2em;color:var(--muted);
}
#dpanel .tabs{position:absolute;top:80px;left:11px;right:11px;display:flex;gap:18px;font-size:8.5px;letter-spacing:.16em;color:var(--muted)}
#dpanel .tab{position:relative;padding:0}
#dpanel .tab::after{content:"";position:absolute;left:0;bottom:-7px;height:1px;width:calc(100% - 14px);background:rgba(50,51,63,.14);transition:background .2s}
#dpanel .tab.on{color:var(--ink)}
#dpanel .tab.on::after{background:var(--ink)}
#dimg{position:absolute;top:110px;left:11px;width:270px;height:470px;background:#F0EAF0;overflow:hidden}
#dimg .layer{
  position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .45s ease;
  display:flex;align-items:center;justify-content:center;background:#F0EAF0;
}
#dimg .layer.on{opacity:1}
#dimg .layer .box{position:relative;overflow:hidden}
#dimg .layer .box img{position:absolute;left:0;top:0;transform-origin:0 0;user-select:none;-webkit-user-drag:none}
#dcap{position:absolute;top:596px;left:11px;width:270px;font-size:11px;letter-spacing:.06em;line-height:20px;color:var(--muted)}
#dtrack{position:absolute;top:80px;right:8px;width:1px;height:520px;background:rgba(50,51,63,.12);border-radius:1px}
#dthumb{position:absolute;left:-1px;top:0;width:3px;height:120px;background:rgba(50,51,63,.45);border-radius:2px;transition:top .5s cubic-bezier(.2,.75,.2,1)}

/* ===== Filter note + toast ===== */
#fnote{
  position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:1200;
  font-size:9px;font-weight:500;letter-spacing:.18em;color:var(--muted);
  background:rgba(236,230,235,.92);padding:8px 16px;border-radius:999px;
  opacity:0;transition:opacity .3s;pointer-events:none;white-space:nowrap;max-width:92vw;overflow:hidden;text-overflow:ellipsis;
}
#fnote.show{opacity:1}
#toast{
  position:fixed;left:50%;top:60px;transform:translate(-50%,-8px);z-index:1300;
  background:rgba(50,51,63,.92);color:var(--wall);border-radius:999px;padding:9px 16px;
  font-size:11px;letter-spacing:.06em;opacity:0;pointer-events:none;transition:opacity .3s,transform .3s;
}
#toast.show{opacity:1;transform:translate(-50%,0)}

/* ===== Entrance (prompt section 11) ===== */
html.pre .piece, html.pre .tube, html.pre #hnav, html.pre #idx, html.pre #foot,
html.pre #hint, html.pre #pager, html.pre #infocol .rule, html.pre #infocol .viewbtn{opacity:0}
html.pre #infocol .counter, html.pre #infocol .t1, html.pre #infocol .t2,
html.pre #infocol .desc, html.pre #infocol .specbox{opacity:0;transform:translateY(105%)}
#infocol .titles, #infocol .descwrap, #infocol .specbox{overflow:hidden}

/* ===== Phone (prompt section 12) ===== */
#below{display:none}
@media(max-width:820px){
  body{overflow:auto}
  #hnav{position:absolute;top:0;background:var(--wall);height:52px}
  #hnav .wordmark{left:18px;top:16px;font-size:19px;letter-spacing:.5em}
  #hnav .ctr,#hnav .rgt .l{display:none}
  #hnav .rgt{position:absolute;right:18px;top:20px;gap:0}
  #hnav .rgt .burger{margin-left:21px}
  #stage{position:relative;inset:auto;height:64vh;min-height:430px;margin-top:52px;overflow:hidden}
  #frame{position:absolute}
  #idx,#foot,#hint{display:none}
  #infocol,#pager{position:absolute}
  #below{display:block;background:var(--wall);position:relative;z-index:5}
  body.moved #infocol{position:static;width:auto;margin:8px 22px 0}
  #infocol .t1,#infocol .t2{font-size:26px;line-height:30px}
  #infocol .titles{margin-top:14px;min-height:0}
  #infocol .rule{margin-top:18px}
  #infocol .descwrap{margin-top:18px}
  #infocol .specs{margin-top:24px}
  #infocol .viewbtn{margin-top:26px}
  body.moved #pager{position:static;width:auto;margin:34px 22px 0}
  body.moved #dpanel{
    display:none;position:static;width:auto;margin:34px 22px 40px;transition:none;height:auto;
  }
  body.detail.moved #dpanel{display:block;opacity:1;transform:none;visibility:visible}
  #dimg{position:relative;top:auto;left:auto;margin:0 auto;width:100%;max-width:340px;height:auto;aspect-ratio:4/5}
  #dpanel .tabhead,#dpanel .tabs,#dpanel .back{position:static;padding:0 0 14px}
  #dpanel .back{padding-bottom:10px}
  #dpanel .tabs{margin-top:12px}
  #dcap{position:static;margin:14px auto 0;width:100%;max-width:340px}
  #dtrack{display:none}
}
/* reduced motion (prompt section 13) */
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{transition:none !important}
}
</style>
<style id="ks-unify">#hnav{display:none!important}</style>
</head>
<body>

<!-- HINA nav (prompt section 6) -->
<nav id="hnav">
  <a class="wordmark" href="../../index.html">HINA</a>
  <div class="ctr">
    <a class="act" href="../../kids/hina/index.html">CLOTHING</a><span>ACCESSORY</span><span>JOURNAL</span><span>ABOUT</span>
  </div>
  <div class="rgt">
    <span class="l" data-soon="SEARCH">SEARCH</span>
    <span style="display:flex;align-items:center"><span class="l" data-soon="MENU">MENU</span>
      <span class="burger" aria-hidden="true"><i></i><i></i><i></i></span></span>
  </div>
</nav>

<div id="wallbg" aria-hidden="true"></div>

<div id="stage">
  <div id="frame">
    <svg id="railSvg" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="railg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#FFFFFF"/>
          <stop offset=".55" stop-color="#F3F1F5"/>
          <stop offset="1" stop-color="#C9C5D0"/>
        </linearGradient>
      </defs>
      <polygon class="tube" id="tubePoly" fill="url(#railg)"/>
    </svg>
    <div id="shadow" aria-hidden="true"></div>
    <div id="garments" aria-label="HINA garment rail"></div>

    <div id="infocol">
      <div class="counter" id="icount">01 / 12</div>
      <div class="titles" id="ititles">
        <div class="t1" id="it1">SMOCK</div>
        <div class="t2" id="it2">DRESS</div>
      </div>
      <div class="rule"></div>
      <div class="descwrap">
        <div class="desc" id="idesc1">Soft brushed cotton with hand</div>
        <div class="desc" id="idesc2">smocking. Made for play and naps.</div>
      </div>
      <div class="specbox">
        <div class="specs">
          <div class="row"><span class="lbl">MATERIAL</span><span class="val" id="smat">ORGANIC COTTON</span></div>
          <div class="row"><span class="lbl">COLOUR</span><span class="val" id="scol">PERIWINKLE</span></div>
          <div class="row"><span class="lbl">SIZE</span><span class="val" id="ssize">2Y / 4Y / 6Y</span></div>
        </div>
        <div class="tagline" id="stag"></div>
        <div class="addrow"><span class="price" id="sprice">UGX 0</span><button class="addbtn" id="addbtn">ADD TO BAG</button></div>
        <div id="filters" aria-label="King's Style sections">
          <button data-f="all" class="on">ALL</button>
          <button data-f="girls">GIRLS</button>
          <button data-f="unisex">UNISEX</button>
          <button data-f="baby">BABY 1Y&ndash;2Y</button>
          <button data-f="kids">KIDS 4Y&ndash;6Y</button>
        </div>
      </div>
      <button class="viewbtn" id="viewbtn">
        <span>VIEW DETAILS</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="var(--ink)" stroke-width="1">
          <line x1="0" y1="10" x2="10" y2="0"/><path d="M10 0H4.5M10 0V5.5"/>
        </svg>
      </button>
    </div>

    <div id="pager">
      <button class="pgbtn" id="pgprev" aria-label="Previous piece">
        <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="var(--ink)" stroke-width="1">
          <line x1="35" y1="6" x2="3" y2="6"/><path d="M10 1L3 6l7 5"/>
        </svg>
      </button>
      <div class="pgcount" id="pgcount">01 / 12</div>
      <button class="pgbtn" id="pgnext" aria-label="Next piece">
        <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="var(--ink)" stroke-width="1">
          <line x1="1" y1="6" x2="33" y2="6"/><path d="M26 1l7 5-7 5"/>
        </svg>
      </button>
    </div>

    <div id="idx">
      <div class="cur" id="idxnum">01</div>
      <div class="track"><div class="fill" id="idxfill"></div></div>
      <div class="tot" id="idxtot">12</div>
    </div>

    <div id="foot">KING&rsquo;S STYLE &middot; HINA LITTLE WARDROBE | <span id="footnum">01</span></div>
    <div id="hint">
      <span>CLICK TO PEEK</span>
      <span class="arrows" aria-hidden="true"><i></i><b></b></span>
      <span>CLICK AGAIN TO FOLLOW</span>
    </div>

    <div id="dpanel">
      <button class="back" id="dback">BACK TO COLLECTION<i></i></button>
      <div class="tabhead"><span id="dtabname">ON HANGER</span><span id="dtabcount">01 / 03</span></div>
      <div class="tabs">
        <button class="tab on" data-tab="0">01 / ON HANGER</button>
        <button class="tab" data-tab="1">02 / FABRIC</button>
        <button class="tab" data-tab="2">03 / DETAIL</button>
      </div>
      <div id="dimg">
        <div class="layer" data-tab="0"><div class="box"></div></div>
        <div class="layer" data-tab="1"><div class="box"></div></div>
        <div class="layer" data-tab="2"><div class="box"></div></div>
      </div>
      <div id="dcap">Hung on a little wooden hanger.</div>
      <div id="dtrack"><div id="dthumb"></div></div>
    </div>
  </div>
</div>

<!-- phone: info/pager/panel move here (prompt section 12) -->
<section id="below" aria-hidden="true"></section>

<div id="fnote" aria-hidden="true"></div>
<div id="toast" role="status" aria-live="polite"></div>

<script>
"use strict";
/* ================= DATA (prompt sections 1, 9 + King's Style tags) ================= */
const _proxy = (raw, w) => "https://images.higgs.ai/?default=1&output=webp&url=" + encodeURIComponent(raw) + "&w=" + w + "&q=85";
const SPRITE = _proxy("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_121624_09fa35c4-680e-46a5-b6a9-8acd429bce67.png", 3312);
const SMOCK  = _proxy("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_121448_68442996-20c3-4f65-8f3d-56d2b6df8152.png", 2048);
const FABRIC = _proxy("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_132947_dc18692c-66e4-447b-a11e-167b3bcadefb.png", 3312);
const DETAIL = _proxy("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_132948_27322be0-e8d1-436a-a229-09ef6371cb98.png", 3312);
const SPW = 3312, SPH = 2480;
/* fabric cells: cols 0-805, 836-1638, 1668-2476, 2506-3311 ; rows 0-803, 834-1633, 1664-2479 */
const FCELL = [[0,805],[836,1638],[1668,2476],[2506,3311]];
const FROW  = [[0,803],[834,1633],[1664,2479]];
/* detail cells: cols 0-811, 842-1640, 1671-2470, 2501-3311 ; rows 0-804, 835-1635, 1668-2479 */
const DCELL = [[0,811],[842,1640],[1671,2470],[2501,3311]];
const DROW  = [[0,804],[835,1635],[1668,2479]];
/* smock sheet: 2x2, cells ~1007px + 34px gutters; origins (0,0),(1041,0),(0,1041),(1041,1041) */
const SM_CELL = [
  {x:0,    y:0,    w:990,h:990},  /* 0 back view on hanger */
  {x:0,    y:1041, w:990,h:990},  /* 1 fabric weave macro */
  {x:1041, y:0,    w:990,h:990},  /* 2 smocking close-up */
];

const P = [
  {x:120, y:54,   w:560,h:742,hk:404,  n:["SMOCK","DRESS"],       d1:"Soft brushed cotton with hand",    d2:"smocking. Made for play and naps.",  mat:"ORGANIC COTTON",  col:"PERIWINKLE / BLUSH / CLOUD", sz:"2Y / 4Y / 6Y", g:"girls", pr:314500},
  {x:982, y:56,   w:508,h:708,hk:1244, n:["MUSLIN","DRESS"],      d1:"Airy double gauze with little",    d2:"flutter sleeves for warm days.",     mat:"COTTON MUSLIN",   col:"CLOUD WHITE",               sz:"2Y / 4Y / 6Y", g:"girls", pr:340400},
  {x:1792,y:62,   w:558,h:588,hk:2067, n:["POINTELLE","CARDIGAN"],d1:"Fine pointelle knit with wooden",  d2:"buttons. Light and easy to layer.",  mat:"COTTON KNIT",     col:"BLUSH",                     sz:"1Y / 2Y / 4Y", g:"unisex", pr:251600},
  {x:2638,y:54,   w:514,h:726,hk:2893, n:["DENIM","DUNGAREE"],    d1:"Washed soft denim with a full",    d2:"skirt and adjustable straps.",       mat:"COTTON DENIM",    col:"PERIWINKLE WASH",             sz:"2Y / 4Y / 6Y", g:"girls", pr:407000},
  {x:110, y:865,  w:596,h:652,hk:406,  n:["RUFFLE","BLOUSE"],     d1:"Crinkled cotton with a wide",      d2:"ruffle collar and puff sleeves.",    mat:"COTTON CRINKLE",  col:"LILAC GREY",                sz:"2Y / 4Y / 6Y", g:"girls", pr:325600},
  {x:938, y:869,  w:610,h:650,hk:1234, n:["BRODERIE","SMOCK"],    d1:"Broderie anglaise with frilled",   d2:"shoulders and a roomy cut.",         mat:"COTTON BRODERIE", col:"CLOUD WHITE",               sz:"2Y / 4Y / 6Y", g:"girls", pr:355200},
  {x:1844,y:855,  w:456,h:718,hk:2067, n:["LINEN","PINAFORE"],    d1:"Washed linen with button straps",  d2:"and two deep patch pockets.",         mat:"LINEN 100%",      col:"BLUSH",                     sz:"2Y / 4Y / 6Y", g:"girls", pr:388500},
  {x:2614,y:861,  w:570,h:630,hk:2895, n:["SOFT KNIT","JUMPER"],  d1:"Open stitch cotton knit with a",   d2:"gentle, easy round neck.",           mat:"COTTON KNIT",     col:"PERIWINKLE",                sz:"1Y / 2Y / 4Y", g:"unisex", pr:266400},
  {x:112, y:1661, w:592,h:712,hk:407,  n:["FRILL","DRESS"],       d1:"Pintucked cotton with frilled",    d2:"shoulders and elastic cuffs.",       mat:"ORGANIC COTTON",  col:"CLOUD WHITE",               sz:"2Y / 4Y / 6Y", g:"girls", pr:333000},
  {x:996, y:1661, w:492,h:716,hk:1237, n:["POCKET","PINAFORE"],   d1:"Soft twill with frilled straps",   d2:"and pockets for small treasures.",   mat:"COTTON TWILL",    col:"LILAC GREY",                sz:"2Y / 4Y / 6Y", g:"girls", pr:347800},
  {x:1832,y:1663, w:478,h:714,hk:2067, n:["GINGHAM","DRESS"],     d1:"Smocked gingham with short",       d2:"puff sleeves for sunny days.",       mat:"COTTON GINGHAM",  col:"BLUSH / CREAM",               sz:"2Y / 4Y / 6Y", g:"girls", pr:362600},
  {x:2682,y:1673, w:434,h:630,hk:2894, n:["QUILTED","VEST"],      d1:"Lightly quilted with wooden",     d2:"buttons. Warm, never bulky.",        mat:"COTTON QUILT",    col:"PALE PERIWINKLE",             sz:"1Y / 2Y / 4Y", g:"unisex", pr:222000},
];
const N = P.length;
const CAPS = ["Hung on a little wooden hanger.","Soft to the touch, washed for comfort.","Small touches, sewn to last."];
const TABB = ["ON HANGER","FABRIC","DETAIL"];

/* King's Style tags (plan Phase 1b): 1Y/2Y = Baby, 4Y/6Y = Kids */
function ageTag(sz){
  const t = [];
  if (sz.indexOf("1Y") >= 0 || sz.indexOf("2Y") >= 0) t.push("BABY 1Y to 2Y");
  if (sz.indexOf("4Y") >= 0 || sz.indexOf("6Y") >= 0) t.push("KIDS 4Y to 12");
  return t;
}
const gL = g => g === "girls" ? "GIRLS" : "UNISEX";

/* ================= RAIL MATH (prompt sections 5, 7) ================= */
const railY = x => 5 + 0.641 * (x - 330);
const SLOTHOOK = [352,440,505,565,620,670,716,758,796,831,863,893];
const SCALET = [[352,.94],[435,.905],[545,.83],[670,.70],[778,.57],[878,.445],[958,.33],[1045,.19]];
function scaleAt(x){
  if (x <= 352) return .93;
  if (x >= 1045) return .19;
  for (let k = 1; k < SCALET.length; k++){
    if (x <= SCALET[k][0]){
      const a = SCALET[k-1], b = SCALET[k];
      return a[1] + (b[1]-a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
  }
  return .19;
}
/* slot s: 0 = front, 1..11 back. Negative slots: hx = 352 + s*120 */
function slotGeom(s){
  let hx, sc;
  if (s <= 0){
    if (s === 0){ hx = 352; sc = .93; }
    else { hx = 352 + s * 120; sc = .93; }
  } else if (s <= 11){ hx = SLOTHOOK[s]; sc = scaleAt(hx); }
  else { hx = SLOTHOOK[11]; sc = .19; }
  return { hx, sc, ry: railY(hx) };
}
function wrapDelta(d, n){ d = ((d % n) + n) % n; return d >= n/2 ? d - n : d; }

/* rail tube polygon (prompt section 7) */
(function drawTube(){
  const pts = [];
  for (let x = 250; x <= 1062; x += 8){
    const t = (x - 250) / (1062 - 250);
    const top = 9 - t * 6.4;
    pts.push([x, (railY(x) - top - .1).toFixed(1)]);
  }
  for (let x = 1062; x >= 250; x -= 8){
    const t = (x - 250) / (1062 - 250);
    const bot = 9 - t * 6.4;
    pts.push([x, (railY(x) + bot + .2).toFixed(1)]);
  }
  document.getElementById("tubePoly").setAttribute("points", pts.map(p => p.join(",")).join(" "));
})();

/* ================= BUILD PIECE ELEMENTS ================= */
const gWrap = document.getElementById("garments");
const els = P.map((p, i) => {
  const d = document.createElement("div");
  d.className = "piece";
  d.dataset.i = i;
  d.style.width = p.w + "px";
  d.style.height = p.h + "px";
  d.style.backgroundImage = \`url("\${SPRITE}")\`;
  d.style.backgroundSize = \`\${SPW}px \${SPH}px\`;
  d.style.backgroundPosition = \`\${-p.x}px \${-p.y}px\`;
  d.style.transformOrigin = \`\${p.hk - p.x}px 0\`;
  gWrap.appendChild(d);
  return d;
});

/* ================= STATE ================= */
let list = [0,1,2,3,4,5,6,7,8,9,10,11]; /* King's Style filter: which pieces ride the rail */
let cur = 0;               /* front piece = list[cur] */
let detail = false;
let hovPiece = -1;        /* piece index being pulled out */
let tween = null;         /* {from,to,t0,dur} — animates cur (as float) */
let curF = 0;             /* fractional front position while tweening */
let stepLock = 0;
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const HOVEROK = matchMedia("(hover:hover) and (pointer:fine)").matches;
const $ = s => document.querySelector(s);

function slotOf(i){ return list.indexOf(i); }
function frontPiece(){ const n = list.length; return list[((cur % n) + n) % n]; }

/* step offset of piece i relative to front, wrapped */
function offOf(i){ const s = slotOf(i); if (s < 0) return -99; const n = list.length; return (((s - cur) % n) + n) % n; }

/* ================= TEXT SWAP (prompt section 10) ================= */
const swapEls = [$("#icount"), $("#it1"), $("#it2"), $("#idesc1"), $("#idesc2"),
                 document.querySelector("#infocol .specbox")];
function setTexts(){
  const i = frontPiece();
  const p = P[i];
  const num = String(cur + 1).padStart(2,"0");
  const tot = String(list.length).padStart(2,"0");
  const apply = () => {
    $("#icount").textContent = \`\${num} / \${tot}\`;
    $("#pgcount").textContent = \`\${num} / \${tot}\`;
    $("#idxnum").textContent = num;
    $("#idxtot").textContent = tot;
    $("#footnum").textContent = num;
    $("#idxfill").style.height = ((+num / list.length) * 77).toFixed(1) + "px";
    $("#it1").textContent = p.n[0];
    $("#it2").textContent = p.n[1];
    $("#idesc1").textContent = p.d1;
    $("#idesc2").textContent = p.d2;
    $("#smat").textContent = p.mat;
    $("#scol").textContent = p.col;
    $("#ssize").textContent = p.sz;
    $("#stag").innerHTML = \`<b>\${gL(p.g)}</b> &middot; \${ageTag(p.sz).join(" &middot; ")}<span class="prem">PREMIUM</span>\`;
    $("#sprice").innerHTML = \`UGX \${p.pr.toLocaleString("en-US")}\`;
    const key = "hina:" + i;
    const ab = $("#addbtn");
    ab.classList.toggle("in", bagSet.has(key));
    ab.textContent = bagSet.has(key) ? "IN BAG \\u2713" : "ADD TO BAG";
    if (detail) buildPanel();
  };
  if (REDUCED){ apply(); return; }
  swapEls.forEach(el => {
    el.style.transition = "opacity .22s,transform .32s cubic-bezier(.2,.75,.2,1)";
    el.style.opacity = "0";
    el.style.transform = "translateY(5px)";
  });
  setTimeout(() => {
    apply();
    swapEls.forEach(el => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; });
  }, 140);
}


/* ================= BROWSING (prompt section 10) ================= */
const pend = new Map();            /* leaver jump timeouts */
let lastStep = 0;

/* place one piece at slot o (0 front, 1..n-1 back, -1.3 ghost).
   instant = transitions off for one frame. */
function place(pi, o, withT, opt = {}){
  const el = els[pi];
  const p = P[pi];
  const n = list.length;
  let sx = o;
  if (sx < 0 && sx !== -1.3) sx = 0;
  if (sx > 11) sx = 11;
  const g = slotGeom(sx);
  let dx = 0, dy = 0, rot = 0, scl = g.sc;
  if (!detail && pi === hovPiece && opt.ghost !== true){
    dx = 38 * g.sc; dy = 6; rot = -6; scl = g.sc * 1.035;
  } else if (!detail && hovPiece >= 0 && pi !== hovPiece && sx > 0){
    const ho = offOf(hovPiece);
    if (ho >= 0 && sx > ho) dx += 18 * g.sc;
  }
  const isGhost = sx === -1.3;
  /* detail: everything behind the front is the compressed blurred wedge */
  if (detail && pi !== frontPiece()){
    const hx2 = 352 + (g.hx - 352) * 0.36;
    const sc2 = scaleAt(hx2);
    el.classList.add("stacked");
    el.classList.remove("ghost");
    el.style.zIndex = 100 - Math.min(11, Math.max(0, Math.round(sx)));
    el.style.opacity = "";
    const _tr = \`translate(\${hx2 - (p.hk - p.x)}px, \${railY(hx2) - 9*sc2}px) scale(\${sc2})\`;
    if (!withT){
      el.style.transition = "none";
      el.style.transform = _tr;
      el.getBoundingClientRect();
      el.style.transition = "";
    } else {
      el.style.transform = _tr;
    }
    return;
  }
  el.classList.remove("stacked");
  const ghosty = isGhost || opt.ghost === true;
  el.classList.toggle("ghost", ghosty);
  el.style.zIndex = opt.z || (ghosty ? 90 : (100 - Math.round(sx)));
  if (!withT){
    /* instant jump: one frame with transitions off */
    el.style.transition = "none";
    el.style.opacity = ghosty ? "0" : "1";
    el.style.transform =
      \`translate(\${g.hx - (p.hk - p.x) + dx}px, \${g.ry - 9*g.sc + dy}px) rotate(\${rot}deg) scale(\${scl})\`;
    el.getBoundingClientRect();
    el.style.transition = "";
    return;
  }
  el.style.opacity = ghosty ? "0" : "1";
  el.style.transform =
    \`translate(\${g.hx - (p.hk - p.x) + dx}px, \${g.ry - 9*g.sc + dy}px) rotate(\${rot}deg) scale(\${scl})\`;
}
function placeAll(withT, opt){
  const n = list.length;
  list.forEach(pi => {
    if (pi === undefined) return;
    place(pi, offOf(pi), withT, opt);
  });
  P.forEach((_, i) => els[i].classList.toggle("hidden", !list.includes(i)));
  const g0 = slotGeom(0);
  const fp = P[frontPiece()];
  $("#shadow").style.top = (g0.ry + fp.h * .93 - 26) + "px";
  $("#shadow").style.opacity = detail ? "0" : "1";
}
function flushPend(){
  pend.forEach((t, pi) => {
    clearTimeout(t);
    place(pi, offOf(pi), false);
  });
  pend.clear();
}

function stepNext(){
  const now = performance.now();
  if (now - lastStep < 95) return;
  lastStep = now;
  flushPend();
  const n = list.length;
  if (n === 1) return;
  const leaver = list[cur];
  cur = (cur + 1) % n;
  if (detail){
    /* browsing works in detail: front changes, wedge stays blurred */
    placeAll(true);
    setTexts();
    return;
  }
  if (REDUCED){ placeAll(true); setTexts(); return; }
  /* others step forward one slot (0.55 s eased) */
  list.forEach(pi => { if (pi !== leaver) place(pi, offOf(pi), true); });
  /* leaver slides off to the ghost and fades */
  place(leaver, -1.3, true, {ghost: true});
  pend.set(leaver, setTimeout(() => {
    pend.delete(leaver);
    /* jump to the far end (invisible), then fade back in there */
    place(leaver, offOf(leaver), false, {ghost: true});
    requestAnimationFrame(() => els[leaver].style.opacity = "1");
  }, 360));
  setTexts();
}
function stepPrev(){
  const now = performance.now();
  if (now - lastStep < 95) return;
  lastStep = now;
  flushPend();
  const n = list.length;
  if (n === 1) return;
  const arrive = list[(cur - 1 + n) % n];
  cur = (cur - 1 + n) % n;
  if (detail){
    placeAll(true);
    setTexts();
    return;
  }
  if (REDUCED){ placeAll(true); setTexts(); return; }
  /* arriving piece jumps invisibly to the ghost, z above everything */
  place(arrive, -1.3, false, {ghost: true, z: 200});
  requestAnimationFrame(() => {
    list.forEach(pi => {
      if (pi === arrive) place(pi, 0, true, {ghost: false});
      else place(pi, offOf(pi), true);
    });
  });
  setTexts();
}

/* wheel (desktop only), keys, pager, swipe */
if (HOVEROK){
  let acc = 0, accT = 0;
  addEventListener("wheel", e => {
    if (e.target.closest && e.target.closest("#infocol,#dpanel")) return;
    e.preventDefault();
    const d = e.deltaY + e.deltaX;
    const now = performance.now();
    if (now - accT > 120) acc = 0;
    accT = now;
    acc += d;
    while (acc >= 40){ stepNext(); acc -= 40; }
    while (acc <= -40){ stepPrev(); acc += 40; }
  }, { passive: false });
}
$("#pgnext").addEventListener("click", stepNext);
$("#pgprev").addEventListener("click", stepPrev);
addEventListener("keydown", e => {
  if (e.key === "ArrowRight" || e.key === "ArrowDown"){ e.preventDefault(); stepNext(); }
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp"){ e.preventDefault(); stepPrev(); }
  else if (e.key === "Escape" && detail) closeDetail();
});
let tX = null, tY = null;
$("#stage").addEventListener("touchstart", e => {
  const t = e.touches[0]; tX = t.clientX; tY = t.clientY;
}, { passive: true });
$("#stage").addEventListener("touchend", e => {
  if (tX === null) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - tX, dy = t.clientY - tY;
  if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? stepNext() : stepPrev();
  tX = tY = null;
}, { passive: true });

/* ================= HOVER PULL-OUT (math hit test, prompt section 10) ================= */
function framePoint(e){
  const f = $("#frame").getBoundingClientRect();
  const s = f.width / 1440;
  return { x: (e.clientX - f.left) / s, y: (e.clientY - f.top) / s };
}
function spanOf(pi, slot){
  const p = P[pi];
  const g = slotGeom(slot === 0 ? 0 : (slot < 0 ? slot : Math.min(slot, 11)));
  const S = g.sc;
  return {
    left:  g.hx - (p.hk - p.x) * S,
    right: g.hx + (p.x + p.w - p.hk) * S,
    top:   g.ry - 9 * S,
    bot:   g.ry + p.h * S,
  };
}
function pickPiece(x, y){
  const n = list.length;
  const front = frontPiece();
  const fs = spanOf(front, 0);
  if (x > fs.left + 30 && x < fs.right - 20 && y > fs.top + 60 && y < fs.bot) return front;
  /* walk slots 1..n-1 (only pieces that are actually in the rail) */
  for (let s = 1; s < Math.min(12, n); s++){
    const pi = list[(cur + s) % n];
    if (pi === undefined || pi === front) continue;
    const sp = spanOf(pi, s);
    if (sp.right - 6 >= x && x >= fs.right - 20 && y > sp.top + 40 && y < sp.bot - 10) return pi;
  }
  return -1;
}
if (HOVEROK){
  $("#stage").addEventListener("mousemove", e => {
    if (detail) return;
    const { x, y } = framePoint(e);
    const hit = pickPiece(x, y);
    if (hit !== hovPiece){
      hovPiece = hit;
      placeAll(true);
      document.body.style.cursor = hit >= 0 ? "pointer" : "";
    }
  });
  $("#stage").addEventListener("mouseleave", () => {
    if (hovPiece !== -1){
      const prev = hovPiece;
      hovPiece = -1;
      if (!detail) placeAll(true);
      document.body.style.cursor = "";
    }
  });
}

/* ================= CLICK: PEEK / FOLLOW / DETAIL (prompt section 10) ================= */
$("#stage").addEventListener("click", e => {
  if (e.target.closest("#infocol,#pager,#dpanel,#ksbar")) return;
  const { x, y } = framePoint(e);
  const hit = pickPiece(x, y);
  if (hit < 0) return;
  const n = list.length;
  if (hit === frontPiece()){
    detail ? closeDetail() : openDetail();
    return;
  }
  /* click a rail piece: show the pull-out, then run the rail until it is at the front */
  hovPiece = hit;
  placeAll(true);
  place(hit, offOf(hit), true);
  setTimeout(() => {
    hovPiece = -1;
    const k = ((offOf(hit)) % n + n) % n;
    for (let i = 0; i < k; i++) setTimeout(stepNext, i * 120);
    /* after the run, clear any pending leaver jumps */
    setTimeout(flushPend, k * 120 + 600);
  }, 260);
});
$("#viewbtn").addEventListener("click", () => detail ? closeDetail() : openDetail());
$("#dback").addEventListener("click", closeDetail);

/* ================= DETAIL VIEW + 3 PHOTO TABS (prompt section 10) ================= */
const CAPS_ = CAPS, TABB_ = TABB;
let tab = 0;
function openDetail(){
  detail = true;
  hovPiece = -1;
  document.body.classList.add("detail", "opening");
  setTimeout(() => document.body.classList.remove("opening"), 760);
  flushPend();
  tab = 0;
  buildPanel();
  placeAll(true);
  if (innerWidth <= 820){
    requestAnimationFrame(() => {
      $("#dpanel").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
    });
  }
}
function closeDetail(){
  detail = false;
  document.body.classList.add("opening");
  document.body.classList.remove("detail");
  placeAll(true);
  setTimeout(() => document.body.classList.remove("opening"), 760);
}

/* --- panel image layers (prompt section 10, "What each tab shows") --- */
function buildPanel(){
  const i = frontPiece();
  const p = P[i];
  const box = $("#dimg");
  const bw = box.clientWidth || 270;
  const bh = box.clientHeight || 470;
  document.querySelectorAll("#dimg .layer").forEach((layer, t) => {
    const b = layer.querySelector(".box");
    let img = b.querySelector("img");
    if (!img){
      img = document.createElement("img");
      img.alt = ""; img.decoding = "async";
      b.appendChild(img);
    }
    b.style.display = "flex";
    b.style.alignItems = "center";
    b.style.justifyContent = "center";
    b.style.overflow = "hidden";
    img.style.position = "absolute";
    img.style.left = "0"; img.style.top = "0";
    img.style.transformOrigin = "0 0";
    if (i === 0){
      /* piece 1: smock sheet cells */
      const c = SM_CELL[t === 0 ? 0 : (t === 1 ? 1 : 2)];
      img.src = SMOCK;
      if (t === 0){
        /* back view: fitted to box width, layer sized to cell height, centred */
        const s = bw / 990;
        b.style.width = bw + "px"; b.style.height = (990 * s) + "px";
        img.style.width = "2048px"; img.style.height = "2048px";
        img.style.transform = \`scale(\${s}) translate(\${-c.x}px, \${-c.y}px)\`;
      } else {
        /* fabric / detail cells: 6px inside, scale to cover, centred */
        const s = Math.max(bw / 990, bh / 990);
        b.style.width = bw + "px"; b.style.height = bh + "px";
        img.style.width = "2048px"; img.style.height = "2048px";
        img.style.transform =
          \`translate(\${(bw - 990*s)/2 - c.x*s - 6*s}px, \${(bh - 990*s)/2 - c.y*s - 6*s}px) scale(\${s})\`;
      }
    } else if (t === 0){
      /* pieces 2-12, ON HANGER: own sprite contained in 90% width, 88% height, centred.
         layer sized exactly to the sprite box so no neighbour ever shows */
      img.src = SPRITE;
      const s = Math.min(bw * .9 / p.w, bh * .88 / p.h);
      b.style.width = (p.w * s) + "px";
      b.style.height = (p.h * s) + "px";
      img.style.width = SPW + "px"; img.style.height = SPH + "px";
      img.style.transform = \`scale(\${s}) translate(\${-p.x}px, \${-p.y}px)\`;
      b.style.background = "transparent";
    } else {
      /* pieces 2-12, FABRIC / DETAIL close-up cells: 6px inset, cover, centred */
      const cols = t === 1 ? FCELL : DCELL;
      const rows = t === 1 ? FROW : DROW;
      const col = i % 4, row = Math.floor(i / 4);
      const x0 = cols[col][0] + 6, y0 = rows[row][0] + 6;
      const cw = cols[col][1] - cols[col][0] - 12, ch = rows[row][1] - rows[row][0] - 12;
      img.src = t === 1 ? FABRIC : DETAIL;
      const s = Math.max(bw / cw, bh / ch);
      b.style.width = bw + "px"; b.style.height = bh + "px";
      img.style.width = SPW + "px"; img.style.height = SPH + "px";
      img.style.transform =
        \`translate(\${(bw - cw*s)/2 - x0*s}px, \${(bh - ch*s)/2 - y0*s}px) scale(\${s})\`;
      b.style.background = "#F0EAF0";
    }
    /* settle the active layer from 1.03 to 1 over 0.9 s (prompt section 10) */
    layer.classList.toggle("on", t === tab);
    b.style.transform = "";
    b.style.transition = "";
    if (t === tab && !REDUCED){
      b.style.transition = "none";
      b.style.transform = "scale(1.03)";
      b.getBoundingClientRect();
      b.style.transition = "transform .9s cubic-bezier(.2,.75,.2,1)";
      b.style.transform = "scale(1)";
    }
  });
  document.querySelectorAll("#dpanel .tab").forEach((bb, t) =>
    bb.classList.toggle("on", t === tab));
  $("#dtabname").textContent = TABB_[tab];
  $("#dtabcount").textContent = "0" + (tab + 1) + " / 03";
  $("#dcap").textContent = CAPS_[tab];
  $("#dthumb").style.top = (tab * 200) + "px";
}
document.querySelectorAll("#dpanel .tab").forEach(b =>
  b.addEventListener("click", () => { tab = +b.dataset.tab; buildPanel(); }));

/* recompute on resize while the panel is open (prompt section 10) */
let rzT = null;
addEventListener("resize", () => {
  clearTimeout(rzT);
  rzT = setTimeout(() => { sizeFrame(); if (detail) buildPanel(); }, 120);
});

/* ================= KING'S STYLE FILTERS (plan Phase 1b) ================= */
const FNOTES = {
  all: "All 12 pieces on the rail.",
  girls: "Girls pieces: dresses, blouses and pinafores.",
  unisex: "Unisex basics: cardigan, jumper and vest.",
  baby: "Baby 1Y to 2Y \\u00b7 pieces carrying 1Y or 2Y sizes.",
  kids: "Kids 4Y to 12 \\u00b7 pieces carrying 4Y or 6Y sizes.",
};
const FKEYS = { all: "all", girls: "girls", unisex: "unisex", baby: "baby", kids: "kids" };
document.querySelectorAll("#filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    const f = FKEYS[btn.dataset.f];
    document.querySelectorAll("#filters button").forEach(b => b.classList.remove("on"));
    btn.classList.add("on");
    const was = frontPiece();
    list = P.map((_, i) => i).filter(i => {
      const p = P[i];
      if (f === "all") return true;
      if (f === "girls") return p.g === "girls";
      if (f === "unisex") return p.g === "unisex";
      if (f === "baby") return p.sz.indexOf("1Y") >= 0 || p.sz.indexOf("2Y") >= 0;
      if (f === "kids") return p.sz.indexOf("4Y") >= 0 || p.sz.indexOf("6Y") >= 0;
      return true;
    });
    if (list.length === 0){
      $("#fnote").textContent = "New pieces drop every season.";
      $("#fnote").classList.add("show");
      return;
    }
    cur = list.includes(was) ? list.indexOf(was) : 0;
    const fn = $("#fnote");
    fn.textContent = FNOTES[f];
    fn.classList.add("show");
    clearTimeout(fn._t);
    fn._t = setTimeout(() => fn.classList.remove("show"), 3200);
    placeAll(true);
    setTexts();
  });
});

/* demo bag + toast */
const bagSet = new Set();
$("#addbtn").addEventListener("click", () => {
  const i = frontPiece();
  const key = "hina:" + i;
  if (bagSet.has(key)){ bagSet.delete(key); toast(\`\${P[i].n.join(" ")} removed from bag\`); }
  else {
    bagSet.add(key);
    toast(\`\${P[i].n.join(" ")} added to your bag\`);
  }
  setTexts();
});
document.querySelectorAll("[data-soon]").forEach(b =>
  b.addEventListener("click", () => toast(\`\${b.dataset.soon}\`)));

let toastT = null;
function toast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 1900);
}

/* ================= PHONE LAYOUT (prompt section 12) ================= */
const below = $("#below");
function phoneMove(){
  const ph = innerWidth <= 820;
  if (ph && !document.body.classList.contains("moved")){
    document.body.classList.add("moved");
    below.appendChild($("#infocol"));
    below.appendChild($("#pager"));
    below.appendChild($("#dpanel"));
  } else if (!ph && document.body.classList.contains("moved")){
    document.body.classList.remove("moved");
    const frame2 = $("#frame");
    frame2.insertBefore($("#infocol"), $("#pager"));
    frame2.appendChild($("#pager"));
    frame2.appendChild($("#dpanel"));
  }
}

/* ================= FRAME SCALE (prompt sections 5, 12) ================= */
function sizeFrame(){
  const narrow = innerWidth <= 820;
  document.documentElement.style.setProperty("--ns", Math.max(.62, Math.min(1, innerWidth / 1440)));
  const f = $("#frame");
  if (narrow){
    const stH = $("#stage").offsetHeight;
    const s = stH / 780;
    const x = Math.min(0, Math.max(innerWidth - 1100 * s, (innerWidth - 760 * s) / 2 - 40 * s));
    const y = -stH / 2 - 20 * s;
    f.style.left = "0"; f.style.top = "50%";
    f.style.transform = \`translate(\${x}px, \${y}px) scale(\${s})\`;
  } else {
    const s = Math.min(Math.max(innerWidth / 1440, innerHeight / 900), innerHeight / 870, innerWidth / 1380);
    f.style.left = "50%"; f.style.top = "50%";
    f.style.transform = \`translate(\${-720 * s}px, \${-450 * s}px) scale(\${s})\`;
  }
}

/* ================= OPENING ANIMATION (prompt section 11) ================= */
let entered = false;
function runEntrance(){
  if (entered) return;
  entered = true;
  document.documentElement.classList.remove("pre");
  if (REDUCED){ return; }
  const E = "cubic-bezier(.2,.75,.2,1)";
  const rail = $("#railSvg");
  rail.animate([{ opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, clipPath: "inset(0)" }],
    { duration: 1000, delay: 100, easing: E, fill: "backwards" });
  $("#hnav").animate([{ opacity: 0 }, { opacity: 1 }],
    { duration: 900, delay: 200, easing: E, fill: "backwards" });
  els.forEach((el, k) => {
    const slot = Math.max(0, offOf(k));
    const base = el.style.transform || "none";
    el.animate(
      [{ opacity: 0, transform: base === "none" ? "translateY(-14px)" : base + " translateY(-14px)" },
       { opacity: 1, transform: base === "none" ? "translateY(0)" : base }],
      { duration: 900, delay: 250 + slot * 35, easing: E, fill: "backwards" });
  });
  const lines = [$("#icount"), $("#it1"), $("#it2"), $("#idesc1"), $("#idesc2"),
    ...document.querySelectorAll("#infocol .specs .row")];
  lines.forEach((el, k) => el.animate(
    [{ opacity: 0, transform: "translateY(105%)" }, { opacity: 1, transform: "translateY(0)" }],
    { duration: 1000, delay: 650 + k * 70, easing: E, fill: "backwards" }));
  const tails = [$("#idx"), document.querySelector("#infocol .rule"), $("#viewbtn"), $("#pager"), $("#foot"), $("#hint"),
    document.querySelector("#infocol .tagline"), document.querySelector("#infocol .addrow"), $("#filters")];
  tails.forEach((el, k) => el.animate([{ opacity: 0 }, { opacity: 1 }],
    { duration: 900, delay: 900 + k * 70, easing: E, fill: "backwards" }));
  setTimeout(() => document.documentElement.classList.remove("pre"), 4000); /* failsafe */
}

/* ================= INIT ================= */
[SPRITE, SMOCK, FABRIC, DETAIL].forEach(u => {
  const im = new Image();
  im.decoding = "async";
  im.src = u;
});
phoneMove();
sizeFrame();
placeAll(false);
setTexts();
runEntrance();
<\/script>
</body>
</html>
`,Xu=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | BUNTO Kids Basics</title>
<meta name="description" content="Premium organic-cotton basics for ages 1 to 6: rompers, dungarees, tees, cardigans and hats in soft peach, pink, sage and butter.">
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@200..700&display=swap" rel="stylesheet">
<style>
:root{
  --sheet:url("https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_115509_577e7e29-0e80-43e6-93ac-e6cf71972818.png&w=3200&q=85");
  --bg:#F9F2E9; --ghost:#F5E6D9; --ink:#3E3A3C; --muted:#716D71;
  --line:#E6D9D2; --dot:#CFC6C2;
  --sw-peach:#FEDBDA; --sw-pink:#FCB7CC; --sw-sage:#C8C997; --sw-butter:#F5B55A;
  --u:1px; --n:1px;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{
  background:var(--bg); color:var(--ink);
  font-family:"Inter",system-ui,sans-serif;
  -webkit-font-smoothing:antialiased; overflow:hidden;
}
button,a{color:inherit;background:none;border:0;font:inherit;cursor:pointer;text-decoration:none}
.caps{font-size:max(9px, calc(10.5 * var(--n)));font-weight:500;letter-spacing:.32em;text-transform:uppercase;line-height:1.62}
.rv{opacity:0}

/* ===== Edge chrome (positions in --n design units) ===== */
#storeTag{position:absolute;left:calc(46 * var(--n));top:calc(9 * var(--n));z-index:400;font-size:max(7px, calc(8 * var(--n)));font-weight:500;letter-spacing:.32em;color:var(--muted)}
#logo{
  position:absolute;left:calc(46 * var(--n));top:calc(30 * var(--n));z-index:400;
  font-size:max(22px, calc(30 * var(--n)));font-weight:700;letter-spacing:-.035em;line-height:1;
}
#logo sup{font-size:.5em;font-weight:500;vertical-align:.9em;margin-left:.04em}
#tagline{
  position:absolute;left:50%;top:calc(37 * var(--n));transform:translateX(-50%);z-index:400;
  text-align:center;white-space:nowrap;padding-left:.32em;
}
#nav{
  position:absolute;right:calc(39 * var(--n));top:calc(32 * var(--n));z-index:400;
  display:flex;align-items:center;gap:calc(16 * var(--n));
}
#nav .menu{font-size:max(9px, calc(9.5 * var(--n)));font-weight:500;letter-spacing:.32em;text-transform:uppercase}
#bagbtn{
  position:relative;width:max(28px, calc(35 * var(--n)));height:max(28px, calc(35 * var(--n)));
  border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;background:none;
}
#bagbtn svg{width:42%;height:42%;display:block}
#bagcount{
  position:absolute;top:-5px;right:-5px;height:17px;min-width:17px;padding:0 5px;
  border-radius:999px;background:var(--ink);color:var(--bg);
  font-size:9.5px;font-weight:600;display:grid;place-items:center;
  transform:scale(0);transition:transform .45s cubic-bezier(.34,1.56,.64,1);
}
#bagcount.show{transform:scale(1)}
#lblL{position:absolute;left:calc(46 * var(--n));top:calc(131 * var(--n));z-index:400}
#lblR{
  position:absolute;right:calc(38 * var(--n));top:calc(132 * var(--n));z-index:400;
  text-align:right;
}
#vert{
  position:absolute;left:calc(26 * var(--n));top:calc(447 * var(--n));z-index:400;
  width:0;display:flex;justify-content:center;
  transform:translateY(-50%) rotate(-90deg);transform-origin:center;
}
#vert span{white-space:nowrap;font-size:max(8px, calc(9 * var(--n)))}

/* index bottom-left */
#index{
  position:absolute;left:calc(46 * var(--n));bottom:calc(52 * var(--n));z-index:400;
  display:flex;align-items:center;
}
.numbox{
  height:1em;overflow:hidden;font-size:max(30px, calc(50 * var(--n)));
  font-weight:200;letter-spacing:-.04em;line-height:1;
}
.numbox .num{display:block;line-height:1}
#index .bar{
  width:1px;height:calc(28 * var(--n));background:var(--ink);opacity:.45;
  margin:0 calc(20 * var(--n));flex:none;
}
#index .lblwrap{position:relative;min-width:16em;height:calc(3.24 * max(8px, calc(9.5 * var(--n))))}
#index .lbl{font-size:max(8px, calc(9.5 * var(--n)));transition:opacity .45s ease,transform .45s ease}
#index .lbl.choose{position:absolute;left:0;top:0;opacity:0;transform:translateY(8px)}
body.detail #index .lbl.kind{opacity:0;transform:translateY(-8px)}
body.detail #index .lbl.choose{opacity:1;transform:translateY(0)}
#hint{
  position:absolute;left:50%;bottom:calc(59 * var(--n));transform:translateX(-50%);z-index:400;
  display:flex;align-items:center;gap:calc(14 * var(--n));
}
#hint svg{width:max(8px, calc(11 * var(--n)));height:auto;display:block}
#hint .t{font-size:max(8px, calc(9.5 * var(--n)));font-weight:500;letter-spacing:.32em;text-transform:uppercase;white-space:nowrap}

/* ===== Stage (1440 x 900 design frame, --u units) ===== */
#stage{
  position:absolute;left:50%;top:50%;width:calc(1440 * var(--u));height:calc(900 * var(--u));
  transform:translate(-50%,-50%);
  touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;
}
body.dragging, body.dragging *{cursor:grabbing !important}
#ghost{
  position:absolute;left:0;width:100%;text-align:center;top:calc(109 * var(--u));
  font-size:calc(295 * var(--u));font-weight:700;letter-spacing:-.02em;line-height:1;
  color:var(--ghost);pointer-events:none;user-select:none;
}
#shadow{
  position:absolute;left:calc(370 * var(--u));top:calc(690 * var(--u));
  width:calc(700 * var(--u));height:calc(48 * var(--u));border-radius:50%;
  background:radial-gradient(50% 50% at 50% 50%, rgba(120,96,86,.16), rgba(120,96,86,.07) 55%, transparent 75%);
  filter:blur(calc(3 * var(--u)));
  transform-origin:center;pointer-events:none;
}
#dots{
  position:absolute;left:0;width:100%;top:calc(752 * var(--u));z-index:250;
  display:flex;justify-content:center;gap:calc(12 * var(--u));pointer-events:none;
}
#dots i{
  width:max(6px, calc(9 * var(--u)));height:max(6px, calc(9 * var(--u)));border-radius:50%;
  background:var(--dot);transition:background .5s;flex:none;
}
#dots i.on{background:var(--ink)}

#items{position:absolute;inset:0}
/* garments */
.item{
  position:absolute;left:0;top:0;
  width:calc(510 * var(--u));height:calc(510 * var(--u));
  margin:calc(-255 * var(--u)) 0 0 calc(-255 * var(--u));
  cursor:pointer;outline:none;
}
.item .art,.item .art2{
  position:absolute;inset:0;
  background-image:var(--sheet);background-size:500% 400%;background-repeat:no-repeat;
  filter:url(#clean);
}
.item .art2{opacity:0;transition:opacity .35s ease}
.item.swap .art2{opacity:1}
.item.noT .art2{transition:none}
.item:focus-visible{outline:2px solid var(--ink);outline-offset:6px;border-radius:8px}

/* close button */
#closebtn{
  position:absolute;z-index:300;
  width:max(34px, calc(44 * var(--u)));height:max(34px, calc(44 * var(--u)));
  border:1px solid var(--line);border-radius:50%;
  background:rgba(249,242,233,.7);
  display:grid;place-items:center;
  opacity:0;transform:translate(-50%,-50%) scale(.6);pointer-events:none;
  transition:opacity .35s ease .25s,transform .45s cubic-bezier(.22,1,.36,1) .25s;
}
#closebtn:hover{border-color:var(--ink)}
#closebtn svg{width:36%;height:36%;display:block}
body.detail #closebtn{opacity:1;transform:translate(-50%,-50%) scale(1);pointer-events:auto}

/* product panel */
#panel{
  position:absolute;left:calc(905 * var(--u));top:calc(368 * var(--u));width:calc(400 * var(--u));
  z-index:320;pointer-events:none;
}
body.detail #panel{pointer-events:auto}
#panel > *{opacity:0;transform:translateY(calc(18 * var(--u))) }
body.detail #panel > *{
  opacity:1;transform:none;
  transition:opacity .55s ease,transform .7s cubic-bezier(.22,1,.36,1);
}
body.detail #panel > *:nth-child(1){transition-delay:0s}
body.detail #panel > *:nth-child(2){transition-delay:.06s}
body.detail #panel > *:nth-child(3){transition-delay:.12s}
body.detail #panel > *:nth-child(4){transition-delay:.18s}
body.detail #panel > *:nth-child(5){transition-delay:.24s}
#pcat{font-size:max(8px, calc(9.5 * var(--u)));font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:var(--muted);line-height:1.62}
#pcat .prem{
  display:inline-block;margin-left:10px;padding:2px 7px;border-radius:999px;
  background:var(--ink);color:var(--bg);font-size:8px;font-weight:600;letter-spacing:.14em;vertical-align:1px;
}
#pname{font-size:calc(34 * var(--u));font-weight:500;letter-spacing:-.025em;line-height:1.1;margin:calc(12 * var(--u)) 0 calc(14 * var(--u))}
#pdesc{font-size:max(12px, calc(14 * var(--u)));line-height:1.6;color:var(--muted);max-width:30em}
#swatches{
  display:flex;gap:calc(12 * var(--u));
  margin:calc(26 * var(--u)) 0 calc(30 * var(--u));
}
.sw{
  position:relative;width:max(18px, calc(24 * var(--u)));height:max(18px, calc(24 * var(--u)));
  border-radius:50%;flex:none;
}
.sw.peach{background:var(--sw-peach)} .sw.pink{background:var(--sw-pink)}
.sw.sage{background:var(--sw-sage)} .sw.butter{background:var(--sw-butter)}
.sw::after{
  content:"";position:absolute;inset:calc(-5 * var(--u) - 1px);
  border:1px solid var(--ink);border-radius:50%;
  opacity:0;transform:scale(.8);transition:transform .3s ease,opacity .3s ease;
}
.sw[aria-checked="true"]::after{opacity:.7;transform:scale(1)}
#addbtn{
  font-size:max(8px, calc(9.5 * var(--u)));font-weight:500;letter-spacing:.32em;text-transform:uppercase;
  border-bottom:1px solid var(--ink);padding-bottom:4px;
}
.fly{
  position:fixed;z-index:1000;pointer-events:none;
  background-image:var(--sheet);background-size:500% 400%;background-repeat:no-repeat;
  filter:url(#clean) drop-shadow(0 10px 14px rgba(90,70,60,.18));
}

/* ===== Phone portrait (prompt section 12) ===== */
@media(max-width:820px) and (min-height:521px){
  #stage{top:45%}
  #tagline,#lblL,#lblR,#vert,#nav .menu{display:none}
  #storeTag{left:20px;top:8px;font-size:7px}
  #logo{left:20px;top:22px;font-size:24px}
  #nav{right:20px;top:18px}
  #ghost{font-size:calc(250 * var(--u));top:calc(150 * var(--u))}
  #index{left:20px;bottom:26px}
  #index .numbox{font-size:34px}
  #index .bar{height:22px;margin:0 12px}
  #hint{left:auto;right:20px;bottom:34px;transform:none}
  #hint .t{display:none}
  #panel{left:calc(50% - 270 * var(--u));top:calc(585 * var(--u));width:calc(540 * var(--u))}
  #pcat{font-size:9px}
  #pname{font-size:24px}
  #pdesc{font-size:13px;line-height:1.5}
  #swatches{gap:12px;margin:12px 0 14px}
  #addbtn{font-size:9px}
}
/* landscape phone */
@media(max-width:820px) and (max-height:520px){
  #vert{display:none}
  #panel{left:calc(905 * var(--u));top:calc(330 * var(--u));width:calc(430 * var(--u))}
  #pname{font-size:20px}
  #pdesc{font-size:11px}
}
@media(prefers-reduced-motion:reduce){
  #panel > *, #index .lbl, #dots i, #shadow, .item .art2, #closebtn, #bagcount{transition:none !important}
}
</style>
<style id="ks-unify">#storeTag,#logo,#nav a.menu{display:none!important}</style>
<style id="ks-nocart">#bagbtn,#nav{display:none!important}</style>
</head>
<body>

<!-- hidden SVG filter (prompt section 2) -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <filter id="clean" color-interpolation-filters="sRGB">
      <feComponentTransfer><feFuncA type="linear" slope="1.1" intercept="-0.1"/></feComponentTransfer>
    </filter>
  </defs>
</svg>

<!-- edge chrome -->
<div id="storeTag">KING&rsquo;S STYLE</div>
<a id="logo" href="../../index.html">BUNTO<sup>°</sup></a>
<div id="tagline" class="caps">SOFT THINGS FOR SMALL PEOPLE<br>AGES 1&ndash;6</div>
<nav id="nav">
  <a class="menu" href="../../index.html">MENU</a>
  <button id="bagbtn" aria-label="Bag, 0 items">
    <svg viewBox="0 0 16 16" fill="none" stroke="var(--ink)" stroke-width="1.3" aria-hidden="true">
      <path d="M3.5 5.5h9l-.7 8h-7.6z"/><path d="M5.8 5.5V4.4a2.2 2.2 0 0 1 4.4 0v1.1"/>
    </svg>
    <span id="bagcount">0</span>
  </button>
</nav>
<div id="lblL" class="caps">The basics &mdash; 16 pieces</div>
<div id="lblR" class="caps">Organic cotton<br>Knit</div>
<div id="vert" aria-hidden="true"><span class="caps">Everyday essentials for little explorers</span></div>

<div id="index">
  <div class="numbox"><span class="num" id="num1">01</span></div>
  <div class="bar" aria-hidden="true"></div>
  <div class="lblwrap">
    <div class="lbl kind caps" id="lblKind">Romper<br>Collection</div>
    <div class="lbl choose caps" aria-hidden="true">Choose<br>a colour</div>
  </div>
</div>

<div id="hint" aria-hidden="true">
  <svg viewBox="0 0 11 16" fill="none" stroke="var(--ink)" stroke-width="1.2">
    <path d="M5.5 1v13M1.5 10l4 4 4-4"/>
  </svg>
  <span class="t">Scroll to explore</span>
</div>

<!-- stage -->
<div id="stage">
  <div id="ghost" aria-hidden="true">TINY</div>
  <div id="shadow" aria-hidden="true"></div>
  <div id="dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div id="items"></div>
  <button id="closebtn" aria-label="Close">
    <svg viewBox="0 0 12 12" fill="none" stroke="var(--ink)" stroke-width="1.3" aria-hidden="true">
      <path d="M1.5 1.5l9 9M10.5 1.5l-9 9"/>
    </svg>
  </button>
  <div id="panel">
    <div id="pcat"></div>
    <h2 id="pname"></h2>
    <p id="pdesc"></p>
    <div id="swatches" role="radiogroup" aria-label="Colour">
      <button class="sw peach" role="radio" aria-checked="true" data-row="0" aria-label="Peach"></button>
      <button class="sw pink" role="radio" aria-checked="false" data-row="1" aria-label="Pink"></button>
      <button class="sw sage" role="radio" aria-checked="false" data-row="2" aria-label="Sage"></button>
      <button class="sw butter" role="radio" aria-checked="false" data-row="3" aria-label="Butter"></button>
    </div>
    <button id="addbtn">ADD TO BAG &rarr;</button>
  </div>
</div>

<script>
"use strict";
/* ================= DATA (prompt sections 2, 8) ================= */
const SHEET_URL = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_115509_577e7e29-0e80-43e6-93ac-e6cf71972818.png&w=3200&q=85";
const COLOUR = ["Peach","Pink","Sage","Butter"];
const COLS = [1,2,0,3,4,3];       /* 0 Dungarees, 1 Romper, 2 Tee, 3 Cardigan, 4 Bucket hat */
const ROWS0 = [0,1,2,3,1,2];
const KINDS = [
  {name:"Dungarees", label:"DUNGAREES", cat:"Dungarees · Ages 1 to 5", desc:"Washed cotton twill with a bib pocket, adjustable straps and rolled up cuffs."},
  {name:"Romper", label:"ROMPER", cat:"Romper · Ages 1 to 3", desc:"Soft knit in organic cotton, with wooden shoulder buttons and snaps for easy changes."},
  {name:"Tee", label:"TEE", cat:"Long sleeve tee · Ages 1 to 6", desc:"Heavyweight organic jersey with a little chest pocket and ribbed cuffs."},
  {name:"Cardigan", label:"CARDIGAN", cat:"Cardigan · Ages 1 to 6", desc:"Chunky hand feel knit with wooden buttons, made for layering on cool mornings."},
  {name:"Bucket hat", label:"BUCKET HAT", cat:"Bucket hat · Ages 1 to 6", desc:"Garment dyed cotton canvas with a soft brim that folds into any pocket."},
];
const rows = ROWS0.slice();
const CX = 718, CY = 418, R = 411, DROP = 110, S0 = 0.97, TILT = 9, N = 6, STEP = Math.PI * 2 / 6;
const OMEGA = STEP / 4.2;
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

/* ================= UNITS (prompt sections 6, 12) ================= */
let U = 1;
function mode(){
  if (innerWidth <= 820 && innerHeight > 520) return "phone";
  if (innerWidth <= 820) return "land";
  return "desk";
}
function setUnits(){
  const m = mode();
  let u, n;
  if (m === "phone"){ u = Math.min(innerWidth/600, innerHeight/1100); n = innerWidth/1440; }
  else if (m === "land"){ u = Math.min(innerWidth/1440, innerHeight/900); n = innerWidth/1000; }
  else { u = Math.min(innerWidth/1440, innerHeight/900); n = innerWidth/1440; }
  U = u;
  const r = document.documentElement.style;
  r.setProperty("--u", u + "px");
  r.setProperty("--n", n + "px");
}
addEventListener("resize", setUnits);

/* ================= BUILD ITEMS ================= */
const stage = $("#stage");
const itemsWrap = $("#items");
function cropPos(col, row){ return \`\${col * 25}% \${row * 33.3333}%\`; }
function setCrop(el, col, row, which){
  (which === "art2" ? el.querySelector(".art2") : el.querySelector(".art"))
    .style.backgroundPosition = cropPos(col, row);
}
const pieceEls = COLS.map((col, i) => {
  const d = document.createElement("div");
  d.className = "item";
  d.setAttribute("role", "button");
  d.tabIndex = 0;
  d.setAttribute("aria-label", \`\${COLOUR[rows[i]]} \${KINDS[col].name}\`);
  d.innerHTML = '<div class="art"></div><div class="art2"></div>';
  setCrop(d, col, rows[i], "art");
  setCrop(d, col, rows[i], "art2");
  itemsWrap.appendChild(d);
  return d;
});

/* ================= STATE ================= */
let base = 0;                 /* ring angle; piece 0 starts at the front */
let autoW = REDUCED ? 0 : 1;  /* auto-turn weight, climbs back at 0.8/s */
let fling = 0;
let dragging = false, dragMoved = false, dragId = null, dragStartX = 0;
let dragLastX = 0, dragLastT = 0, dragVel = 0, suppressUntil = 0;
let detailOpen = false;
let d = 0;                    /* product-view blend 0..1 */
let blendAnim = null;
let openIdx = -1, chosenFrom = null;
let bounce = null;
let entranceStart = null;     /* set when the sheet is ready */
let lastPoses = [];
let shownNum = 1, rollT = null, lastFront = -1;

/* ring pose for piece i at the current base angle (+ entrance lift) */
function ringPose(i, now){
  const th = base + i * STEP;
  const c = Math.cos(th), s = Math.sin(th), k = (1 + c) / 2;
  const pose = {
    x: CX + R * s,
    y: CY + (1 - k) * DROP,
    scale: S0 * (0.72 + 0.28 * k),
    rot: TILT * s,
    z: Math.round(k * 100) + 1,
    cos: c,
    opacity: 1,
  };
  if (!REDUCED && entranceStart !== null){
    const et = clamp((now - entranceStart) / 1600, 0, 1);
    const raw = clamp((et * 1600 - (1 - c) * 260) / 1000, 0, 1);
    const e = 1 - Math.pow(1 - raw, 3);
    pose.y -= 36 * (1 - e);
    pose.scale *= 0.95 + 0.05 * e;
    pose.opacity *= e;
  }
  return pose;
}
function targetPose(){
  return mode() === "phone" ? {x:716, y:300, s:0.86} : {x:470, y:425, s:1.12};
}

/* ================= RENDER LOOP ================= */
const shadowEl = $("#shadow"), dotsEl = $("#dots"), closeBtn = $("#closebtn");
let lastT = performance.now();
function frame(now){
  const dtMs = Math.min(50, now - lastT);
  lastT = now;
  const dt = dtMs / 1000;
  if (!document.hidden){
    if (detailOpen || dragging){ autoW = 0; }
    else if (!REDUCED && entranceStart !== null){
      autoW = Math.min(1, autoW + 0.8 * dt);
      base += OMEGA * dt * autoW;
      if (fling !== 0){
        base += fling * (dt * 60);
        fling *= Math.pow(0.92, dt * 60);
        if (Math.abs(fling) < 0.0005) fling = 0;
      }
    }
  }
  /* product-view blend */
  if (blendAnim){
    const t = clamp((now - blendAnim.t0) / blendAnim.dur, 0, 1);
    const e = t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;
    d = blendAnim.from + (blendAnim.to - blendAnim.from) * e;
    if (t >= 1){ d = blendAnim.to; blendAnim = null; }
  }
  const tgt = targetPose();
  const poses = [];
  let front = 0, frontCos = -2;
  for (let i = 0; i < N; i++){
    const rp = ringPose(i, now);
    poses[i] = rp;
    if (rp.cos > frontCos){ frontCos = rp.cos; front = i; }
    let x = rp.x, y = rp.y, sc = rp.scale, rot = rp.rot, z = rp.z, op = rp.opacity;
    if (d > 0 && chosenFrom){
      if (i === openIdx){
        x = lerp(chosenFrom.x, tgt.x, d);
        y = lerp(chosenFrom.y, tgt.y, d);
        sc = lerp(chosenFrom.scale, tgt.s, d);
        rot = chosenFrom.rot * (1 - d);
        z = 300; op = 1;
      } else {
        const dir = rp.x >= chosenFrom.x ? 1 : -1;
        x = rp.x + dir * 240 * d;
        sc = rp.scale * (1 - 0.45 * d);
        op = rp.opacity * Math.max(0, 1 - 1.4 * d);
      }
    }
    if (bounce && bounce.idx === i){
      const bt = (now - bounce.t0) / 420;
      if (bt < 1) sc *= 1 + 0.035 * Math.sin(Math.PI * bt);
      else bounce = null;
    }
    const el = pieceEls[i];
    el.style.transform = \`translate(\${x * U}px, \${y * U}px) scale(\${sc}) rotate(\${rot}deg)\`;
    el.style.zIndex = z;
    el.style.opacity = op;
    el.style.pointerEvents = (detailOpen || d > 0.01) ? "none" : "";
  }
  lastPoses = poses;
  /* shadow settles under the opened piece */
  if (d > 0){
    const shX = (tgt.x - 718) * 0.82 * d;
    const shY = (tgt.y - 418) * d - (mode() === "phone" ? 60 * d : 0);
    shadowEl.style.transform = \`translate(\${shX * U}px, \${shY * U}px) scale(\${1 - 0.45 * d}, 1)\`;
    closeBtn.style.left = (tgt.x + 205 * tgt.s) * U + "px";
    closeBtn.style.top = (tgt.y - 200 * tgt.s) * U + "px";
  } else {
    shadowEl.style.transform = "";
  }
  dotsEl.style.opacity = String(1 - d);
  if (front !== lastFront){
    lastFront = front;
    const dotIdx = front % 5;
    [...dotsEl.children].forEach((dtEl, k) => dtEl.classList.toggle("on", k === dotIdx));
  }
  requestAnimationFrame(frame);
}

/* ================= DRAG / FLING ================= */
stage.addEventListener("pointerdown", e => {
  if (detailOpen || d > 0.01) return;
  if (e.pointerType === "mouse" && e.button !== 0) return;
  dragging = true; dragMoved = false; dragId = e.pointerId; dragStartX = e.clientX;
  dragLastX = e.clientX; dragLastT = performance.now(); dragVel = 0;
  autoW = 0; fling = 0;
});
addEventListener("pointermove", e => {
  if (!dragging || e.pointerId !== dragId) return;
  const dxDesign = (e.clientX - dragLastX) / U;
  /* prompt: total delta from the down point drives base, front tracks the pointer */
  base += dxDesign / R;
  const now = performance.now();
  const elapsed = now - dragLastT;
  if (elapsed > 0){
    const per16 = (dxDesign / R) * (16.7 / elapsed);
    dragVel = 0.6 * dragVel + 0.4 * per16;
  }
  dragLastX = e.clientX; dragLastT = now;
  if (!dragMoved && Math.abs((e.clientX - dragStartX) / U) > 6){
    dragMoved = true;
    document.body.classList.add("dragging");
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  }
});
function endDrag(e){
  if (!dragging || e.pointerId !== dragId) return;
  dragging = false;
  document.body.classList.remove("dragging");
  if (dragMoved){
    suppressUntil = performance.now() + 300;
    fling = clamp(dragVel, -0.12, 0.12);
    autoW = 0;
  }
  dragVel = 0; dragId = null;
}
addEventListener("pointerup", endDrag);
addEventListener("pointercancel", endDrag);

/* ================= INDEX NUMBER ROLL + HOVER ================= */
const numEl = $("#num1"), lblKind = $("#lblKind");
function rollTo(num){
  num = clamp(num, 1, 6);
  if (num === shownNum) return;
  shownNum = num;
  const label = String(num).padStart(2, "0");
  if (REDUCED){ numEl.textContent = label; return; }
  clearTimeout(rollT);
  numEl.style.transition = "transform .7s cubic-bezier(.65,0,.35,1)";
  numEl.style.transform = "translateY(-110%)";
  rollT = setTimeout(() => {
    numEl.style.transition = "none";
    numEl.textContent = label;
    numEl.style.transform = "translateY(110%)";
    numEl.getBoundingClientRect();
    numEl.style.transition = "transform .7s cubic-bezier(.65,0,.35,1)";
    numEl.style.transform = "translateY(0)";
  }, 300);
}
function setIndex(num, kindLabel){
  rollTo(num);
  lblKind.innerHTML = kindLabel + "<br>Collection";
}
pieceEls.forEach((el, i) => {
  const enter = () => {
    if (detailOpen || dragging) return;
    setIndex(i + 1, KINDS[COLS[i]].label);
  };
  el.addEventListener("mouseenter", enter);
  el.addEventListener("focus", enter);
  el.addEventListener("mouseleave", e => {
    if (detailOpen || dragging) return;
    if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".item")) return;
    setIndex(1, "ROMPER");
  });
  el.addEventListener("blur", () => {
    if (detailOpen || dragging) return;
    setIndex(1, "ROMPER");
  });
  el.addEventListener("click", () => {
    if (detailOpen || d > 0.01) return;
    if (performance.now() < suppressUntil) return;
    openPiece(i);
  });
  el.addEventListener("keydown", e => {
    if (detailOpen) return;
    if (e.key === "Enter" || e.key === " "){ e.preventDefault(); openPiece(i); }
  });
});

/* ================= PRODUCT VIEW ================= */
const pcat = $("#pcat"), pname = $("#pname"), pdesc = $("#pdesc");
function fillPanel(){
  const col = COLS[openIdx], row = rows[openIdx], K = KINDS[col];
  pcat.innerHTML = \`\${K.cat} · Unisex <span class="prem">PREMIUM</span>\`;
  pname.textContent = \`\${COLOUR[row]} \${K.name}\`;
  pdesc.textContent = K.desc;
  document.querySelectorAll(".sw").forEach(b => {
    const r = +b.dataset.row;
    b.setAttribute("aria-checked", r === row ? "true" : "false");
  });
  pieceEls[openIdx].setAttribute("aria-label", \`\${COLOUR[row]} \${K.name}\`);
}
function openPiece(i){
  if (detailOpen) return;
  openIdx = i;
  chosenFrom = { ...lastPoses[i] };
  detailOpen = true;
  document.body.classList.add("detail");
  blendAnim = { from: d, to: 1, t0: performance.now(), dur: REDUCED ? 1 : 560 };
  fillPanel();
  rollTo(i + 1);
  lblKind.innerHTML = KINDS[COLS[i]].label + "<br>Collection";
  closeBtn.focus({ preventScroll: true });
}
function closePiece(){
  if (!detailOpen) return;
  detailOpen = false;
  blendAnim = { from: d, to: 0, t0: performance.now(), dur: REDUCED ? 1 : 560 };
  document.body.classList.remove("detail");
  setIndex(1, "ROMPER");
  pieceEls[openIdx].focus({ preventScroll: true });
}
closeBtn.addEventListener("click", closePiece);
addEventListener("keydown", e => {
  if (e.key === "Escape" && detailOpen) closePiece();
});

/* colour swatches: cross-fade on .art2, then copy to .art (prompt section 9) */
document.querySelectorAll(".sw").forEach(b => {
  b.addEventListener("click", () => {
    const row = +b.dataset.row;
    if (openIdx < 0 || row === rows[openIdx]) return;
    const el = pieceEls[openIdx];
    const col = COLS[openIdx];
    if (REDUCED){
      rows[openIdx] = row;
      setCrop(el, col, row, "art");
      fillPanel();
      return;
    }
    setCrop(el, col, row, "art2");
    el.classList.add("swap");
    setTimeout(() => {
      setCrop(el, col, row, "art");
      el.classList.add("noT");
      el.classList.remove("swap");
      requestAnimationFrame(() => el.classList.remove("noT"));
      rows[openIdx] = row;
      fillPanel();
      bounce = { idx: openIdx, t0: performance.now() };
    }, 360);
  });
});

/* ================= ADD TO BAG FLY (prompt section 11) ================= */
let bagCountNum = 0, addT = null;
const bagBtn = $("#bagbtn"), bagBadge = $("#bagcount"), addBtn = $("#addbtn");
function land(){
  bagCountNum++;
  bagBadge.textContent = bagCountNum;
  bagBadge.classList.add("show");
  bagBtn.setAttribute("aria-label", \`Bag, \${bagCountNum} item\${bagCountNum > 1 ? "s" : ""}\`);
  if (!REDUCED){
    bagBtn.animate(
      [{ transform: "scale(1) rotate(0deg)" },
       { transform: "scale(1.28) rotate(-8deg)" },
       { transform: "scale(.94) rotate(4deg)" },
       { transform: "scale(1) rotate(0deg)" }],
      { duration: 520, easing: "ease-out" });
    bagBadge.animate(
      [{ transform: "scale(1.45)" }, { transform: "scale(1)" }],
      { duration: 420, delay: 60, easing: "ease-out", fill: "backwards" });
  }
}
addBtn.addEventListener("click", () => {
  if (openIdx < 0) return;
  addBtn.textContent = "ADDED TO BAG ✓";
  clearTimeout(addT);
  addT = setTimeout(() => { addBtn.textContent = "ADD TO BAG →"; }, 1800);
  if (REDUCED){ land(); return; }
  const el = pieceEls[openIdx];
  const r = el.getBoundingClientRect(), br = bagBtn.getBoundingClientRect();
  const fly = document.createElement("div");
  fly.className = "fly";
  fly.style.left = r.left + "px";
  fly.style.top = r.top + "px";
  fly.style.width = r.width + "px";
  fly.style.height = r.height + "px";
  fly.style.backgroundPosition = cropPos(COLS[openIdx], rows[openIdx]);
  document.body.appendChild(fly);
  const endScale = Math.max(0.04, br.width * 0.9 / r.width);
  const endX = br.left + br.width / 2 - r.width * endScale / 2;
  const endY = br.top + br.height / 2 - r.height * endScale / 2;
  const cx = r.left + 0.62 * (endX - r.left);
  const cy = Math.max(0, Math.min(r.top, endY) - 0.12 * r.height);
  const frames = [];
  for (let k = 0; k <= 24; k++){
    const t = k / 24;
    const x = Math.pow(1 - t, 2) * r.left + 2 * (1 - t) * t * cx + t * t * endX;
    const y = Math.pow(1 - t, 2) * r.top + 2 * (1 - t) * t * cy + t * t * endY;
    let s;
    if (t < 0.12) s = 1 + 0.06 * Math.sin((t / 0.12) * Math.PI / 2);
    else s = 1.06 + (endScale - 1.06) * Math.pow((t - 0.12) / 0.88, 0.55);
    const rot = -14 * Math.sin(Math.PI * t);
    const op = t > 0.9 ? 1 - 0.6 * ((t - 0.9) / 0.1) : 1;
    frames.push({ transform: \`translate(\${x - r.left}px, \${y - r.top}px) scale(\${s}) rotate(\${rot}deg)\`, opacity: String(op) });
  }
  const anim = fly.animate(frames, { duration: 950, easing: "cubic-bezier(.45,0,.25,1)", fill: "forwards" });
  anim.onfinish = () => { fly.remove(); land(); };
});

/* ================= ENTRANCE (prompt section 10) ================= */
const chromeEls = [$("#storeTag"), $("#logo"), $("#tagline"), $("#nav"), $("#lblL"), $("#lblR"), $("#vert"),
  $("#ghost"), $("#shadow"), $("#dots"), $("#index"), $("#hint")];
function runEntrance(){
  entranceStart = performance.now() + 300;
  if (REDUCED){ chromeEls.forEach(el => el.classList.remove("rv")); return; }
  const E = "cubic-bezier(.22,1,.36,1)";
  chromeEls.forEach((el, k) => {
    const baseT = getComputedStyle(el).transform;
    const isGhostEl = el.id === "ghost";
    const dur = isGhostEl ? 1400 : 1000;
    const delay = isGhostEl ? 150 : 80 + 60 * k;
    const fromY = isGhostEl ? 40 : 14;
    const from = baseT === "none" ? \`translateY(\${fromY}px)\` : \`translateY(\${fromY}px) \${baseT}\`;
    const to = baseT === "none" ? "none" : baseT;
    const a = el.animate(
      [{ opacity: 0, transform: from }, { opacity: 1, transform: to }],
      { duration: dur, delay, easing: E, fill: "backwards" });
    a.onfinish = () => { el.classList.remove("rv"); a.cancel(); };
  });
}

/* ================= INIT ================= */
setUnits();
if (!REDUCED) chromeEls.forEach(el => el.classList.add("rv"));
requestAnimationFrame(frame);
{
  const im = new Image();
  let started = false;
  const start = () => { if (!started){ started = true; runEntrance(); } };
  im.onload = start;
  im.onerror = start;
  im.src = SHEET_URL;
  setTimeout(start, 2500);
}
<\/script>
</body>
</html>
`,Wu=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | Teens Girls · Animated Dress Up</title>
<meta name="description" content="King's Style Teens Girls animated dress up demo. Teens Girls · Ages 13–17.">
<link rel="icon" href="data:,">
<style>
:root{--page:#efede9;--panel:#f7f6f3;--ink:#151515;--ink2:#5e5c58;--mute:#9b9892;--line:#e4e1dc}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--page);color:var(--ink);font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.wrap{max-width:1080px;margin:0 auto;padding:18px 20px 44px}
.topbar{display:flex;align-items:center;gap:14px;margin-bottom:18px}
#storeTag{font-size:10px;font-weight:600;letter-spacing:.24em;color:var(--mute)}
#ownBagWrap{margin-left:auto;font-size:12px;font-weight:600;letter-spacing:.08em}
#ownCount{display:inline-grid;place-items:center;min-width:20px;height:20px;border-radius:999px;background:var(--ink);color:#fff;font-size:11px;padding:0 5px;margin-left:5px;vertical-align:-5px}
.layout{display:grid;grid-template-columns:minmax(300px,440px) 1fr;gap:26px;align-items:start}
.stageCard{background:#fff;border-radius:18px;padding:22px 18px 14px;box-shadow:0 1px 1px rgba(0,0,0,.02),0 14px 36px -20px rgba(40,30,20,.25)}
#charSvg{width:100%;height:auto;display:block;transition:opacity .25s ease}
.tagline{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.chip{font-size:10px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px 11px}
.chip.dark{background:var(--ink);color:#fff;border-color:var(--ink)}
h1{font-size:clamp(24px,3.4vw,34px);font-weight:600;letter-spacing:-.02em;line-height:1.12}
.desc{color:var(--ink2);line-height:1.55;margin-top:10px;max-width:34em}
.price{font-size:20px;font-weight:600;margin-top:14px}
.price small{font-size:11px;color:var(--mute);font-weight:400;margin-left:8px}
.lbl{font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--ink2);margin:20px 0 10px}
.sizes{display:flex;gap:8px;flex-wrap:wrap}
.sizeBtn{min-width:52px;height:38px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line);background:#fff;font-weight:600;font-size:13px;transition:border-color .2s,background .2s,color .2s}
.sizeBtn.on{background:var(--ink);color:#fff;border-color:var(--ink)}
#addBtn{margin-top:22px;width:100%;max-width:380px;height:48px;border-radius:12px;background:var(--ink);color:#fff;font-weight:600;font-size:14px;letter-spacing:.04em;transition:transform .15s}
#addBtn:active{transform:scale(.97)}
.note{font-size:11px;color:var(--mute);margin-top:12px;line-height:1.6}
.looks{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}
.lookCard{text-align:left;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:10px 10px 12px;transition:border-color .2s,transform .2s}
.lookCard:hover{transform:translateY(-2px)}
.lookCard.on{border-color:var(--ink)}
.lookCard svg{width:100%;height:104px;display:block}
.lookCard .lname{font-weight:600;font-size:12.5px;margin-top:8px;line-height:1.3}
.lookCard .lprice{color:var(--ink2);font-size:12px;margin-top:2px}
#toast{position:fixed;left:50%;top:16px;z-index:50;transform:translate(-50%,-10px) scale(.92);opacity:0;transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .3s;background:var(--ink);color:#fff;font-size:12.5px;padding:10px 18px;border-radius:999px;pointer-events:none;box-shadow:0 10px 26px rgba(20,15,10,.28);white-space:nowrap}
#toast.show{transform:translate(-50%,0) scale(1);opacity:1}
@media(max-width:760px){
  .layout{grid-template-columns:1fr}
  .stageCard{max-width:440px;margin:0 auto;width:100%}
  .looks{grid-template-columns:repeat(3,1fr)}
}
</style>
<style id="ks-unify">#storeTag,#ownBagWrap{display:none!important}</style>
</head>
<body>
<div class="wrap">
  <div class="topbar">
    <a id="storeTag" href="../../index.html">KING&rsquo;S STYLE</a>
    <span id="ownBagWrap">Bag<span id="ownCount">0</span></span>
  </div>
  <div class="layout">
    <div class="stageCard">
      <svg id="charSvg" viewBox="0 0 300 420" role="img" aria-label="Animated character">
      <g id="gBackHair"><rect x="99" y="16" width="102" height="134" rx="51" fill="#26221F"/></g>
      <g id="gLegs"></g><g id="gShoes"></g><g id="gBottom"></g><g id="gTop"></g>
      <g id="gHead">
    <rect x="99" y="16" width="102" height="134" rx="51" fill="#26221F"/>
    <rect x="141" y="114" width="18" height="26" rx="7" fill="#E3AC82"/>
    <ellipse cx="150" cy="79" rx="47" ry="53" fill="#F7CFAC"/>
    <path d="M102 78 Q104 20 150 20 Q196 20 198 78 Q186 48 150 46 Q114 48 102 78 Z" fill="#26221F"/>
    <rect x="99" y="64" width="15" height="74" rx="7" fill="#26221F"/>
    <rect x="186" y="64" width="15" height="74" rx="7" fill="#26221F"/>
    <ellipse cx="131" cy="86" rx="4.5" ry="6.5" fill="#2B211C"/><ellipse cx="169" cy="86" rx="4.5" ry="6.5" fill="#2B211C"/>
    <circle cx="132.5" cy="84" r="1.6" fill="#fff"/><circle cx="170.5" cy="84" r="1.6" fill="#fff"/>
    <path d="M124 76 Q131 72 138 76 M162 76 Q169 72 176 76" stroke="#26221F" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M150 94 q3 6 -2 8" stroke="#E3AC82" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M139 109 Q150 117 161 109" stroke="#B0614A" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="117" cy="100" rx="8" ry="5" fill="#F4A48F" opacity=".55"/><ellipse cx="183" cy="100" rx="8" ry="5" fill="#F4A48F" opacity=".55"/></g>
    </svg>
    </div>
    <div>
      <div class="tagline"><span class="chip dark">Teens Girls · Ages 13–17</span><span class="chip">Animated character</span><span class="chip">Demo prices</span></div>
      <h1 id="lookName"></h1>
      <p class="desc" id="lookDesc"></p>
      <div class="price" id="lookPrice"></div>
      <div class="lbl">Size</div>
      <div class="sizes" id="sizes"></div>
      <button id="addBtn" data-add data-name="" data-variant="" data-price="0">Add to bag</button>
      <p class="note">Animated dress up outfits, priced in UGX.</p>
      <div class="lbl">Choose a look</div>
      <div class="looks" id="lookCards"></div>
    </div>
  </div>
</div>
<div id="toast" role="status" aria-live="polite"></div>
<script>
"use strict";
const LOOKS = [{"name": "Silver Puffer Set", "price": 412000, "desc": "Shiny silver puffer jacket with charcoal wide leg jeans and chunky white sneakers.", "top": "\\n    <rect x=\\"74\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#CDD1D8\\"/>\\n    <rect x=\\"198\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#CDD1D8\\"/>\\n    <rect x=\\"74\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#9AA0A9\\"/>\\n    <rect x=\\"198\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#9AA0A9\\"/>\\n    <circle cx=\\"88\\" cy=\\"252\\" r=\\"9\\" fill=\\"#F7CFAC\\"/><circle cx=\\"212\\" cy=\\"252\\" r=\\"9\\" fill=\\"#F7CFAC\\"/>\\n    <rect x=\\"97\\" y=\\"136\\" width=\\"106\\" height=\\"122\\" rx=\\"20\\" fill=\\"#CDD1D8\\"/>\\n    <rect x=\\"126\\" y=\\"120\\" width=\\"48\\" height=\\"24\\" rx=\\"10\\" fill=\\"#B6BCC4\\"/>\\n    <path d=\\"M99 166 H201 M98 196 H202 M99 226 H201\\" stroke=\\"#9AA0A9\\" stroke-width=\\"3\\" fill=\\"none\\"/>\\n    <path d=\\"M150 140 V254\\" stroke=\\"#7E858F\\" stroke-width=\\"3\\"/>", "bottom": "\\n    <rect x=\\"104\\" y=\\"240\\" width=\\"40\\" height=\\"142\\" rx=\\"10\\" fill=\\"#33363B\\"/>\\n    <rect x=\\"156\\" y=\\"240\\" width=\\"40\\" height=\\"142\\" rx=\\"10\\" fill=\\"#33363B\\"/>\\n    <rect x=\\"104\\" y=\\"368\\" width=\\"40\\" height=\\"14\\" rx=\\"6\\" fill=\\"#26282C\\"/>\\n    <rect x=\\"156\\" y=\\"368\\" width=\\"40\\" height=\\"14\\" rx=\\"6\\" fill=\\"#26282C\\"/>", "shoes": "\\n    <ellipse cx=\\"122\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#FFFFFF\\"/>\\n    <ellipse cx=\\"178\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#FFFFFF\\"/>\\n    <path d=\\"M108 394 h30 M162 394 h30\\" stroke=\\"#B9B2A6\\" stroke-width=\\"2.5\\"/>\\n    <rect x=\\"99\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#D8D2C8\\"/>\\n    <rect x=\\"155\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#D8D2C8\\"/>", "legs": ""}, {"name": "Denim Jacket Set", "price": 286000, "desc": "Blue denim jacket over a white tee, denim mini skirt and white sneakers.", "top": "\\n    <rect x=\\"74\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#5B83B4\\"/>\\n    <rect x=\\"198\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#5B83B4\\"/>\\n    <rect x=\\"74\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#4A6E9C\\"/>\\n    <rect x=\\"198\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#4A6E9C\\"/>\\n    <circle cx=\\"88\\" cy=\\"252\\" r=\\"9\\" fill=\\"#F7CFAC\\"/><circle cx=\\"212\\" cy=\\"252\\" r=\\"9\\" fill=\\"#F7CFAC\\"/>\\n    <rect x=\\"97\\" y=\\"134\\" width=\\"106\\" height=\\"118\\" rx=\\"14\\" fill=\\"#5B83B4\\"/>\\n    <path d=\\"M129 134 L171 134 L150 184 Z\\" fill=\\"#FFF8EE\\"/>\\n    <path d=\\"M129 134 L150 170 L139 136 Z M171 134 L150 170 L161 136 Z\\" fill=\\"#4A6E9C\\"/>\\n    <circle cx=\\"150\\" cy=\\"196\\" r=\\"3.2\\" fill=\\"#E8E2D2\\"/><circle cx=\\"150\\" cy=\\"216\\" r=\\"3.2\\" fill=\\"#E8E2D2\\"/><circle cx=\\"150\\" cy=\\"236\\" r=\\"3.2\\" fill=\\"#E8E2D2\\"/>\\n    <path d=\\"M108 196 h24 M168 196 h24\\" stroke=\\"#4A6E9C\\" stroke-width=\\"2.5\\"/>", "bottom": "\\n    <path d=\\"M102 242 L198 242 L214 318 L86 318 Z\\" fill=\\"#7FA6C9\\"/>\\n    <rect x=\\"102\\" y=\\"238\\" width=\\"96\\" height=\\"14\\" rx=\\"4\\" fill=\\"#6E96BC\\"/>\\n    <path d=\\"M118 258 V314\\" stroke=\\"#6E96BC\\" stroke-width=\\"2.5\\"/><path d=\\"M138 258 V314\\" stroke=\\"#6E96BC\\" stroke-width=\\"2.5\\"/><path d=\\"M158 258 V314\\" stroke=\\"#6E96BC\\" stroke-width=\\"2.5\\"/><path d=\\"M178 258 V314\\" stroke=\\"#6E96BC\\" stroke-width=\\"2.5\\"/>", "shoes": "\\n    <ellipse cx=\\"122\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#FFFFFF\\"/>\\n    <ellipse cx=\\"178\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#FFFFFF\\"/>\\n    <path d=\\"M108 394 h30 M162 394 h30\\" stroke=\\"#B9B2A6\\" stroke-width=\\"2.5\\"/>\\n    <rect x=\\"99\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#D8D2C8\\"/>\\n    <rect x=\\"155\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#D8D2C8\\"/>", "legs": "\\n    <rect x=\\"127\\" y=\\"306\\" width=\\"16\\" height=\\"80\\" rx=\\"8\\" fill=\\"#F7CFAC\\"/>\\n    <rect x=\\"157\\" y=\\"306\\" width=\\"16\\" height=\\"80\\" rx=\\"8\\" fill=\\"#F7CFAC\\"/>"}, {"name": "Wine Cardigan Set", "price": 324000, "desc": "Burgundy cropped cardigan, cream pleated skirt and dark red knee boots.", "top": "\\n    <rect x=\\"74\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#7A2436\\"/>\\n    <rect x=\\"198\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#7A2436\\"/>\\n    <rect x=\\"74\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#671D2E\\"/>\\n    <rect x=\\"198\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#671D2E\\"/>\\n    <circle cx=\\"88\\" cy=\\"252\\" r=\\"9\\" fill=\\"#F7CFAC\\"/><circle cx=\\"212\\" cy=\\"252\\" r=\\"9\\" fill=\\"#F7CFAC\\"/>\\n    <rect x=\\"97\\" y=\\"134\\" width=\\"106\\" height=\\"118\\" rx=\\"16\\" fill=\\"#7A2436\\"/>\\n    <path d=\\"M131 134 L169 134 L150 194 Z\\" fill=\\"#F3E9D8\\"/>\\n    <path d=\\"M150 194 V248\\" stroke=\\"#5E1B2A\\" stroke-width=\\"3\\"/>\\n    <circle cx=\\"150\\" cy=\\"202\\" r=\\"3.2\\" fill=\\"#D9B36A\\"/><circle cx=\\"150\\" cy=\\"222\\" r=\\"3.2\\" fill=\\"#D9B36A\\"/><circle cx=\\"150\\" cy=\\"242\\" r=\\"3.2\\" fill=\\"#D9B36A\\"/>", "bottom": "\\n    <path d=\\"M102 242 L198 242 L214 318 L86 318 Z\\" fill=\\"#F1E7D3\\"/>\\n    <rect x=\\"102\\" y=\\"238\\" width=\\"96\\" height=\\"14\\" rx=\\"4\\" fill=\\"#DCC9A4\\"/>\\n    <path d=\\"M118 258 V314\\" stroke=\\"#DCC9A4\\" stroke-width=\\"2.5\\"/><path d=\\"M138 258 V314\\" stroke=\\"#DCC9A4\\" stroke-width=\\"2.5\\"/><path d=\\"M158 258 V314\\" stroke=\\"#DCC9A4\\" stroke-width=\\"2.5\\"/><path d=\\"M178 258 V314\\" stroke=\\"#DCC9A4\\" stroke-width=\\"2.5\\"/>", "shoes": "\\n    <rect x=\\"102\\" y=\\"302\\" width=\\"40\\" height=\\"78\\" rx=\\"9\\" fill=\\"#6E1F2E\\"/>\\n    <rect x=\\"158\\" y=\\"302\\" width=\\"40\\" height=\\"78\\" rx=\\"9\\" fill=\\"#6E1F2E\\"/>\\n    <ellipse cx=\\"122\\" cy=\\"388\\" rx=\\"24\\" ry=\\"10\\" fill=\\"#5E1B28\\"/>\\n    <ellipse cx=\\"178\\" cy=\\"388\\" rx=\\"24\\" ry=\\"10\\" fill=\\"#5E1B28\\"/>", "legs": "\\n    <rect x=\\"127\\" y=\\"306\\" width=\\"16\\" height=\\"80\\" rx=\\"8\\" fill=\\"#F7CFAC\\"/>\\n    <rect x=\\"157\\" y=\\"306\\" width=\\"16\\" height=\\"80\\" rx=\\"8\\" fill=\\"#F7CFAC\\"/>"}];
const SIZES = ["S", "M", "L"];
const CUSTOM = false;
let lookIdx = 0, sizeIdx = 0, ownN = 0;
const $ = s => document.querySelector(s);
function money(v){ return "UGX " + Math.round(v).toLocaleString("en-US"); }
function toast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 1800);
}
function renderLook(i){
  lookIdx = i;
  const L = LOOKS[i];
  const svg = $("#charSvg");
  const apply = () => {
    if (!CUSTOM){
      $("#gLegs").innerHTML = L.legs || "";
      $("#gShoes").innerHTML = L.shoes || "";
      $("#gBottom").innerHTML = L.bottom || "";
      $("#gTop").innerHTML = L.top || "";
    }
    $("#lookName").textContent = L.name;
    $("#lookDesc").textContent = L.desc;
    $("#lookPrice").innerHTML = money(L.price) + '<small>demo price</small>';
    const btn = $("#addBtn");
    btn.dataset.name = L.name;
    btn.dataset.price = String(L.price);
    btn.dataset.variant = SIZES[sizeIdx];
    document.querySelectorAll(".lookCard").forEach((c, k) => c.classList.toggle("on", k === i));
  };
  if (svg) { svg.style.opacity = "0"; setTimeout(() => { apply(); svg.style.opacity = "1"; }, 160); }
  else apply();
}
const sizesEl = $("#sizes");
SIZES.forEach((sz, i) => {
  const b = document.createElement("button");
  b.className = "sizeBtn" + (i === 0 ? " on" : "");
  b.textContent = sz;
  b.addEventListener("click", () => {
    sizeIdx = i;
    sizesEl.querySelectorAll(".sizeBtn").forEach((x, k) => x.classList.toggle("on", k === i));
    $("#addBtn").dataset.variant = sz;
  });
  sizesEl.appendChild(b);
});
const looksEl = $("#lookCards");
LOOKS.forEach((L, i) => {
  const b = document.createElement("button");
  b.className = "lookCard" + (i === 0 ? " on" : "");
  b.setAttribute("aria-label", "Wear " + L.name);
  const frag = CUSTOM ? (L.legs || "") : ((L.legs || "") + L.bottom + L.shoes + L.top);
  b.innerHTML = \`<svg viewBox="\${CUSTOM ? "0 0 300 420" : "66 118 168 292"}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">\${frag}</svg><div class="lname">\${L.name}</div><div class="lprice">\${money(L.price)}</div>\`;
  b.addEventListener("click", () => renderLook(i));
  looksEl.appendChild(b);
});
$("#addBtn").addEventListener("click", e => {
  ownN++;
  $("#ownCount").textContent = ownN;
  const L = LOOKS[lookIdx];
  toast("Added · " + L.name + " · " + SIZES[sizeIdx]);
  const btn = e.currentTarget;
  const old = btn.textContent;
  btn.textContent = "Added ✓";
  setTimeout(() => { btn.textContent = old; }, 1300);
});
renderLook(0);
<\/script>
</body>
</html>
`,ju=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | Teens Boys · Animated Dress Up</title>
<meta name="description" content="King's Style Teens Boys animated dress up demo. Teens Boys · Ages 13–17.">
<link rel="icon" href="data:,">
<style>
:root{--page:#efede9;--panel:#f7f6f3;--ink:#151515;--ink2:#5e5c58;--mute:#9b9892;--line:#e4e1dc}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--page);color:var(--ink);font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.wrap{max-width:1080px;margin:0 auto;padding:18px 20px 44px}
.topbar{display:flex;align-items:center;gap:14px;margin-bottom:18px}
#storeTag{font-size:10px;font-weight:600;letter-spacing:.24em;color:var(--mute)}
#ownBagWrap{margin-left:auto;font-size:12px;font-weight:600;letter-spacing:.08em}
#ownCount{display:inline-grid;place-items:center;min-width:20px;height:20px;border-radius:999px;background:var(--ink);color:#fff;font-size:11px;padding:0 5px;margin-left:5px;vertical-align:-5px}
.layout{display:grid;grid-template-columns:minmax(300px,440px) 1fr;gap:26px;align-items:start}
.stageCard{background:#fff;border-radius:18px;padding:22px 18px 14px;box-shadow:0 1px 1px rgba(0,0,0,.02),0 14px 36px -20px rgba(40,30,20,.25)}
#charSvg{width:100%;height:auto;display:block;transition:opacity .25s ease}
.tagline{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.chip{font-size:10px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px 11px}
.chip.dark{background:var(--ink);color:#fff;border-color:var(--ink)}
h1{font-size:clamp(24px,3.4vw,34px);font-weight:600;letter-spacing:-.02em;line-height:1.12}
.desc{color:var(--ink2);line-height:1.55;margin-top:10px;max-width:34em}
.price{font-size:20px;font-weight:600;margin-top:14px}
.price small{font-size:11px;color:var(--mute);font-weight:400;margin-left:8px}
.lbl{font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--ink2);margin:20px 0 10px}
.sizes{display:flex;gap:8px;flex-wrap:wrap}
.sizeBtn{min-width:52px;height:38px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line);background:#fff;font-weight:600;font-size:13px;transition:border-color .2s,background .2s,color .2s}
.sizeBtn.on{background:var(--ink);color:#fff;border-color:var(--ink)}
#addBtn{margin-top:22px;width:100%;max-width:380px;height:48px;border-radius:12px;background:var(--ink);color:#fff;font-weight:600;font-size:14px;letter-spacing:.04em;transition:transform .15s}
#addBtn:active{transform:scale(.97)}
.note{font-size:11px;color:var(--mute);margin-top:12px;line-height:1.6}
.looks{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}
.lookCard{text-align:left;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:10px 10px 12px;transition:border-color .2s,transform .2s}
.lookCard:hover{transform:translateY(-2px)}
.lookCard.on{border-color:var(--ink)}
.lookCard svg{width:100%;height:104px;display:block}
.lookCard .lname{font-weight:600;font-size:12.5px;margin-top:8px;line-height:1.3}
.lookCard .lprice{color:var(--ink2);font-size:12px;margin-top:2px}
#toast{position:fixed;left:50%;top:16px;z-index:50;transform:translate(-50%,-10px) scale(.92);opacity:0;transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .3s;background:var(--ink);color:#fff;font-size:12.5px;padding:10px 18px;border-radius:999px;pointer-events:none;box-shadow:0 10px 26px rgba(20,15,10,.28);white-space:nowrap}
#toast.show{transform:translate(-50%,0) scale(1);opacity:1}
@media(max-width:760px){
  .layout{grid-template-columns:1fr}
  .stageCard{max-width:440px;margin:0 auto;width:100%}
  .looks{grid-template-columns:repeat(3,1fr)}
}
</style>
<style id="ks-unify">#storeTag,#ownBagWrap{display:none!important}</style>
</head>
<body>
<div class="wrap">
  <div class="topbar">
    <a id="storeTag" href="../../index.html">KING&rsquo;S STYLE</a>
    <span id="ownBagWrap">Bag<span id="ownCount">0</span></span>
  </div>
  <div class="layout">
    <div class="stageCard">
      <svg id="charSvg" viewBox="0 0 300 420" role="img" aria-label="Animated character">
      <g id="gBackHair"></g>
      <g id="gLegs"></g><g id="gShoes"></g><g id="gBottom"></g><g id="gTop"></g>
      <g id="gHead">
    <rect x="141" y="114" width="18" height="26" rx="7" fill="#CE9868"/>
    <ellipse cx="150" cy="79" rx="47" ry="53" fill="#E9B78C"/>
    <path d="M102 76 Q104 20 150 20 Q196 20 198 76 Q182 48 150 47 Q118 48 102 76 Z" fill="#2B2320"/>
    <ellipse cx="131" cy="86" rx="4.5" ry="6.5" fill="#2B211C"/><ellipse cx="169" cy="86" rx="4.5" ry="6.5" fill="#2B211C"/>
    <circle cx="132.5" cy="84" r="1.6" fill="#fff"/><circle cx="170.5" cy="84" r="1.6" fill="#fff"/>
    <path d="M124 76 Q131 72 138 76 M162 76 Q169 72 176 76" stroke="#2B2320" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M150 94 q3 6 -2 8" stroke="#CE9868" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M140 110 Q150 117 160 110" stroke="#A85A44" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="117" cy="100" rx="7" ry="4.5" fill="#F4A48F" opacity=".45"/><ellipse cx="183" cy="100" rx="7" ry="4.5" fill="#F4A48F" opacity=".45"/></g>
    </svg>
    </div>
    <div>
      <div class="tagline"><span class="chip dark">Teens Boys · Ages 13–17</span><span class="chip">Animated character</span><span class="chip">Demo prices</span></div>
      <h1 id="lookName"></h1>
      <p class="desc" id="lookDesc"></p>
      <div class="price" id="lookPrice"></div>
      <div class="lbl">Size</div>
      <div class="sizes" id="sizes"></div>
      <button id="addBtn" data-add data-name="" data-variant="" data-price="0">Add to bag</button>
      <p class="note">Animated dress up outfits, priced in UGX.</p>
      <div class="lbl">Choose a look</div>
      <div class="looks" id="lookCards"></div>
    </div>
  </div>
</div>
<div id="toast" role="status" aria-live="polite"></div>
<script>
"use strict";
const LOOKS = [{"name": "Sage Hoodie Set", "price": 298000, "desc": "Sage hoodie with beige cargo trousers and chunky sneakers.", "top": "\\n    <ellipse cx=\\"150\\" cy=\\"134\\" rx=\\"34\\" ry=\\"18\\" fill=\\"#93A37F\\"/>\\n    \\n    <rect x=\\"74\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#A8B596\\"/>\\n    <rect x=\\"198\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#A8B596\\"/>\\n    <rect x=\\"74\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#93A37F\\"/>\\n    <rect x=\\"198\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#93A37F\\"/>\\n    <circle cx=\\"88\\" cy=\\"252\\" r=\\"9\\" fill=\\"#E9B78C\\"/><circle cx=\\"212\\" cy=\\"252\\" r=\\"9\\" fill=\\"#E9B78C\\"/>\\n    <rect x=\\"97\\" y=\\"138\\" width=\\"106\\" height=\\"118\\" rx=\\"18\\" fill=\\"#A8B596\\"/>\\n    <path d=\\"M138 142 q4 16 0 26 M162 142 q-4 16 0 26\\" stroke=\\"#fff\\" stroke-width=\\"3\\" fill=\\"none\\" stroke-linecap=\\"round\\"/>\\n    <path d=\\"M122 216 L178 216 L186 250 L114 250 Z\\" fill=\\"#93A37F\\" opacity=\\".55\\"/>", "bottom": "\\n    <rect x=\\"104\\" y=\\"240\\" width=\\"40\\" height=\\"140\\" rx=\\"10\\" fill=\\"#C9B99B\\"/>\\n    <rect x=\\"156\\" y=\\"240\\" width=\\"40\\" height=\\"140\\" rx=\\"10\\" fill=\\"#C9B99B\\"/>\\n    <rect x=\\"110\\" y=\\"298\\" width=\\"26\\" height=\\"22\\" rx=\\"4\\" fill=\\"#B7A888\\"/>\\n    <rect x=\\"104\\" y=\\"366\\" width=\\"40\\" height=\\"14\\" rx=\\"6\\" fill=\\"#B7A888\\"/>\\n    <rect x=\\"156\\" y=\\"366\\" width=\\"40\\" height=\\"14\\" rx=\\"6\\" fill=\\"#B7A888\\"/>", "shoes": "\\n    <ellipse cx=\\"122\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#FFFFFF\\"/>\\n    <ellipse cx=\\"178\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#FFFFFF\\"/>\\n    <path d=\\"M108 394 h30 M162 394 h30\\" stroke=\\"#B9B2A6\\" stroke-width=\\"2.5\\"/>\\n    <rect x=\\"99\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#D8D2C8\\"/>\\n    <rect x=\\"155\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#D8D2C8\\"/>", "legs": ""}, {"name": "Black Puffer Set", "price": 365000, "desc": "Black puffer jacket with grey joggers and white sneakers.", "top": "\\n    <rect x=\\"74\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#23252A\\"/>\\n    <rect x=\\"198\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#23252A\\"/>\\n    <rect x=\\"74\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#3A3D44\\"/>\\n    <rect x=\\"198\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#3A3D44\\"/>\\n    <circle cx=\\"88\\" cy=\\"252\\" r=\\"9\\" fill=\\"#E9B78C\\"/><circle cx=\\"212\\" cy=\\"252\\" r=\\"9\\" fill=\\"#E9B78C\\"/>\\n    <rect x=\\"97\\" y=\\"136\\" width=\\"106\\" height=\\"122\\" rx=\\"20\\" fill=\\"#23252A\\"/>\\n    <rect x=\\"126\\" y=\\"120\\" width=\\"48\\" height=\\"24\\" rx=\\"10\\" fill=\\"#2E3036\\"/>\\n    <path d=\\"M99 166 H201 M98 196 H202 M99 226 H201\\" stroke=\\"#3A3D44\\" stroke-width=\\"3\\" fill=\\"none\\"/>\\n    <path d=\\"M150 140 V254\\" stroke=\\"#555B63\\" stroke-width=\\"3\\"/>", "bottom": "\\n    <rect x=\\"104\\" y=\\"240\\" width=\\"40\\" height=\\"140\\" rx=\\"10\\" fill=\\"#8B8F94\\"/>\\n    <rect x=\\"156\\" y=\\"240\\" width=\\"40\\" height=\\"140\\" rx=\\"10\\" fill=\\"#8B8F94\\"/>\\n    \\n    <rect x=\\"104\\" y=\\"366\\" width=\\"40\\" height=\\"14\\" rx=\\"6\\" fill=\\"#74787E\\"/>\\n    <rect x=\\"156\\" y=\\"366\\" width=\\"40\\" height=\\"14\\" rx=\\"6\\" fill=\\"#74787E\\"/>", "shoes": "\\n    <ellipse cx=\\"122\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#FFFFFF\\"/>\\n    <ellipse cx=\\"178\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#FFFFFF\\"/>\\n    <path d=\\"M108 394 h30 M162 394 h30\\" stroke=\\"#B9B2A6\\" stroke-width=\\"2.5\\"/>\\n    <rect x=\\"99\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#D8D2C8\\"/>\\n    <rect x=\\"155\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#D8D2C8\\"/>", "legs": ""}, {"name": "Denim Jacket Set", "price": 312000, "desc": "Denim jacket over a white tee, dark jeans and sneakers.", "top": "\\n    <rect x=\\"74\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#5B83B4\\"/>\\n    <rect x=\\"198\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#5B83B4\\"/>\\n    <rect x=\\"74\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#4A6E9C\\"/>\\n    <rect x=\\"198\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#4A6E9C\\"/>\\n    <circle cx=\\"88\\" cy=\\"252\\" r=\\"9\\" fill=\\"#E9B78C\\"/><circle cx=\\"212\\" cy=\\"252\\" r=\\"9\\" fill=\\"#E9B78C\\"/>\\n    <rect x=\\"97\\" y=\\"134\\" width=\\"106\\" height=\\"118\\" rx=\\"14\\" fill=\\"#5B83B4\\"/>\\n    <path d=\\"M129 134 L171 134 L150 184 Z\\" fill=\\"#FFF8EE\\"/>\\n    <path d=\\"M129 134 L150 170 L139 136 Z M171 134 L150 170 L161 136 Z\\" fill=\\"#4A6E9C\\"/>\\n    <circle cx=\\"150\\" cy=\\"196\\" r=\\"3.2\\" fill=\\"#E8E2D2\\"/><circle cx=\\"150\\" cy=\\"216\\" r=\\"3.2\\" fill=\\"#E8E2D2\\"/><circle cx=\\"150\\" cy=\\"236\\" r=\\"3.2\\" fill=\\"#E8E2D2\\"/>\\n    <path d=\\"M108 196 h24 M168 196 h24\\" stroke=\\"#4A6E9C\\" stroke-width=\\"2.5\\"/>", "bottom": "\\n    <rect x=\\"104\\" y=\\"240\\" width=\\"40\\" height=\\"140\\" rx=\\"10\\" fill=\\"#2E3B52\\"/>\\n    <rect x=\\"156\\" y=\\"240\\" width=\\"40\\" height=\\"140\\" rx=\\"10\\" fill=\\"#2E3B52\\"/>\\n    \\n    <rect x=\\"104\\" y=\\"366\\" width=\\"40\\" height=\\"14\\" rx=\\"6\\" fill=\\"#24304A\\"/>\\n    <rect x=\\"156\\" y=\\"366\\" width=\\"40\\" height=\\"14\\" rx=\\"6\\" fill=\\"#24304A\\"/>", "shoes": "\\n    <ellipse cx=\\"122\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#EDEEF0\\"/>\\n    <ellipse cx=\\"178\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#EDEEF0\\"/>\\n    <path d=\\"M108 394 h30 M162 394 h30\\" stroke=\\"#8E9299\\" stroke-width=\\"2.5\\"/>\\n    <rect x=\\"99\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#3A3D42\\"/>\\n    <rect x=\\"155\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#3A3D42\\"/>", "legs": ""}];
const SIZES = ["S", "M", "L"];
const CUSTOM = false;
let lookIdx = 0, sizeIdx = 0, ownN = 0;
const $ = s => document.querySelector(s);
function money(v){ return "UGX " + Math.round(v).toLocaleString("en-US"); }
function toast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 1800);
}
function renderLook(i){
  lookIdx = i;
  const L = LOOKS[i];
  const svg = $("#charSvg");
  const apply = () => {
    if (!CUSTOM){
      $("#gLegs").innerHTML = L.legs || "";
      $("#gShoes").innerHTML = L.shoes || "";
      $("#gBottom").innerHTML = L.bottom || "";
      $("#gTop").innerHTML = L.top || "";
    }
    $("#lookName").textContent = L.name;
    $("#lookDesc").textContent = L.desc;
    $("#lookPrice").innerHTML = money(L.price) + '<small>demo price</small>';
    const btn = $("#addBtn");
    btn.dataset.name = L.name;
    btn.dataset.price = String(L.price);
    btn.dataset.variant = SIZES[sizeIdx];
    document.querySelectorAll(".lookCard").forEach((c, k) => c.classList.toggle("on", k === i));
  };
  if (svg) { svg.style.opacity = "0"; setTimeout(() => { apply(); svg.style.opacity = "1"; }, 160); }
  else apply();
}
const sizesEl = $("#sizes");
SIZES.forEach((sz, i) => {
  const b = document.createElement("button");
  b.className = "sizeBtn" + (i === 0 ? " on" : "");
  b.textContent = sz;
  b.addEventListener("click", () => {
    sizeIdx = i;
    sizesEl.querySelectorAll(".sizeBtn").forEach((x, k) => x.classList.toggle("on", k === i));
    $("#addBtn").dataset.variant = sz;
  });
  sizesEl.appendChild(b);
});
const looksEl = $("#lookCards");
LOOKS.forEach((L, i) => {
  const b = document.createElement("button");
  b.className = "lookCard" + (i === 0 ? " on" : "");
  b.setAttribute("aria-label", "Wear " + L.name);
  const frag = CUSTOM ? (L.legs || "") : ((L.legs || "") + L.bottom + L.shoes + L.top);
  b.innerHTML = \`<svg viewBox="\${CUSTOM ? "0 0 300 420" : "66 118 168 292"}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">\${frag}</svg><div class="lname">\${L.name}</div><div class="lprice">\${money(L.price)}</div>\`;
  b.addEventListener("click", () => renderLook(i));
  looksEl.appendChild(b);
});
$("#addBtn").addEventListener("click", e => {
  ownN++;
  $("#ownCount").textContent = ownN;
  const L = LOOKS[lookIdx];
  toast("Added · " + L.name + " · " + SIZES[sizeIdx]);
  const btn = e.currentTarget;
  const old = btn.textContent;
  btn.textContent = "Added ✓";
  setTimeout(() => { btn.textContent = old; }, 1300);
});
renderLook(0);
<\/script>
</body>
</html>
`,$u=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | Boys Kids · Animated Dress Up</title>
<meta name="description" content="King's Style Boys Kids animated dress up demo. Boys Kids · Ages 4–12.">
<link rel="icon" href="data:,">
<style>
:root{--page:#efede9;--panel:#f7f6f3;--ink:#151515;--ink2:#5e5c58;--mute:#9b9892;--line:#e4e1dc}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--page);color:var(--ink);font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.wrap{max-width:1080px;margin:0 auto;padding:18px 20px 44px}
.topbar{display:flex;align-items:center;gap:14px;margin-bottom:18px}
#storeTag{font-size:10px;font-weight:600;letter-spacing:.24em;color:var(--mute)}
#ownBagWrap{margin-left:auto;font-size:12px;font-weight:600;letter-spacing:.08em}
#ownCount{display:inline-grid;place-items:center;min-width:20px;height:20px;border-radius:999px;background:var(--ink);color:#fff;font-size:11px;padding:0 5px;margin-left:5px;vertical-align:-5px}
.layout{display:grid;grid-template-columns:minmax(300px,440px) 1fr;gap:26px;align-items:start}
.stageCard{background:#fff;border-radius:18px;padding:22px 18px 14px;box-shadow:0 1px 1px rgba(0,0,0,.02),0 14px 36px -20px rgba(40,30,20,.25)}
#charSvg{width:100%;height:auto;display:block;transition:opacity .25s ease}
.tagline{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.chip{font-size:10px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px 11px}
.chip.dark{background:var(--ink);color:#fff;border-color:var(--ink)}
h1{font-size:clamp(24px,3.4vw,34px);font-weight:600;letter-spacing:-.02em;line-height:1.12}
.desc{color:var(--ink2);line-height:1.55;margin-top:10px;max-width:34em}
.price{font-size:20px;font-weight:600;margin-top:14px}
.price small{font-size:11px;color:var(--mute);font-weight:400;margin-left:8px}
.lbl{font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--ink2);margin:20px 0 10px}
.sizes{display:flex;gap:8px;flex-wrap:wrap}
.sizeBtn{min-width:52px;height:38px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line);background:#fff;font-weight:600;font-size:13px;transition:border-color .2s,background .2s,color .2s}
.sizeBtn.on{background:var(--ink);color:#fff;border-color:var(--ink)}
#addBtn{margin-top:22px;width:100%;max-width:380px;height:48px;border-radius:12px;background:var(--ink);color:#fff;font-weight:600;font-size:14px;letter-spacing:.04em;transition:transform .15s}
#addBtn:active{transform:scale(.97)}
.note{font-size:11px;color:var(--mute);margin-top:12px;line-height:1.6}
.looks{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}
.lookCard{text-align:left;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:10px 10px 12px;transition:border-color .2s,transform .2s}
.lookCard:hover{transform:translateY(-2px)}
.lookCard.on{border-color:var(--ink)}
.lookCard svg{width:100%;height:104px;display:block}
.lookCard .lname{font-weight:600;font-size:12.5px;margin-top:8px;line-height:1.3}
.lookCard .lprice{color:var(--ink2);font-size:12px;margin-top:2px}
#toast{position:fixed;left:50%;top:16px;z-index:50;transform:translate(-50%,-10px) scale(.92);opacity:0;transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .3s;background:var(--ink);color:#fff;font-size:12.5px;padding:10px 18px;border-radius:999px;pointer-events:none;box-shadow:0 10px 26px rgba(20,15,10,.28);white-space:nowrap}
#toast.show{transform:translate(-50%,0) scale(1);opacity:1}
@media(max-width:760px){
  .layout{grid-template-columns:1fr}
  .stageCard{max-width:440px;margin:0 auto;width:100%}
  .looks{grid-template-columns:repeat(3,1fr)}
}
</style>
<style id="ks-unify">#storeTag,#ownBagWrap{display:none!important}</style>
</head>
<body>
<div class="wrap">
  <div class="topbar">
    <a id="storeTag" href="../../index.html">KING&rsquo;S STYLE</a>
    <span id="ownBagWrap">Bag<span id="ownCount">0</span></span>
  </div>
  <div class="layout">
    <div class="stageCard">
      <svg id="charSvg" viewBox="0 0 300 420" role="img" aria-label="Animated character">
      <g id="gBackHair"></g>
      <g id="gLegs"></g><g id="gShoes"></g><g id="gBottom"></g><g id="gTop"></g>
      <g id="gHead">
    <rect x="141" y="114" width="18" height="26" rx="7" fill="#7E5433"/>
    <ellipse cx="150" cy="79" rx="47" ry="53" fill="#9A6B45"/>
    <circle cx="112" cy="52" r="12" fill="#1E1713"/><circle cx="128" cy="38" r="12" fill="#1E1713"/><circle cx="150" cy="32" r="12" fill="#1E1713"/><circle cx="172" cy="38" r="12" fill="#1E1713"/><circle cx="188" cy="52" r="12" fill="#1E1713"/><circle cx="120" cy="58" r="12" fill="#1E1713"/><circle cx="180" cy="58" r="12" fill="#1E1713"/><path d="M104 66 Q150 28 196 66 Q186 50 150 50 Q114 50 104 66 Z" fill="#1E1713"/>
    <ellipse cx="131" cy="86" rx="4.5" ry="6.5" fill="#2B211C"/><ellipse cx="169" cy="86" rx="4.5" ry="6.5" fill="#2B211C"/>
    <circle cx="132.5" cy="84" r="1.6" fill="#fff"/><circle cx="170.5" cy="84" r="1.6" fill="#fff"/>
    <path d="M124 76 Q131 72 138 76 M162 76 Q169 72 176 76" stroke="#1E1713" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M150 94 q3 6 -2 8" stroke="#7E5433" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M140 110 Q150 117 160 110" stroke="#A85A44" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="117" cy="100" rx="7" ry="4.5" fill="#F4A48F" opacity=".45"/><ellipse cx="183" cy="100" rx="7" ry="4.5" fill="#F4A48F" opacity=".45"/></g>
    </svg>
    </div>
    <div>
      <div class="tagline"><span class="chip dark">Boys Kids · Ages 4–12</span><span class="chip">Animated character</span><span class="chip">Demo prices</span></div>
      <h1 id="lookName"></h1>
      <p class="desc" id="lookDesc"></p>
      <div class="price" id="lookPrice"></div>
      <div class="lbl">Size</div>
      <div class="sizes" id="sizes"></div>
      <button id="addBtn" data-add data-name="" data-variant="" data-price="0">Add to bag</button>
      <p class="note">Animated dress up outfits, priced in UGX.</p>
      <div class="lbl">Choose a look</div>
      <div class="looks" id="lookCards"></div>
    </div>
  </div>
</div>
<div id="toast" role="status" aria-live="polite"></div>
<script>
"use strict";
const LOOKS = [{"name": "Dungaree Play Set", "price": 145000, "desc": "Coral dungarees over a striped tee, rolled cuffs and sneakers.", "top": "\\n    <rect x=\\"74\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#F6E3C8\\"/>\\n    <rect x=\\"198\\" y=\\"144\\" width=\\"28\\" height=\\"100\\" rx=\\"14\\" fill=\\"#F6E3C8\\"/>\\n    <rect x=\\"74\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#EBCFA6\\"/>\\n    <rect x=\\"198\\" y=\\"228\\" width=\\"28\\" height=\\"16\\" rx=\\"8\\" fill=\\"#EBCFA6\\"/>\\n    <circle cx=\\"88\\" cy=\\"252\\" r=\\"9\\" fill=\\"#9A6B45\\"/><circle cx=\\"212\\" cy=\\"252\\" r=\\"9\\" fill=\\"#9A6B45\\"/>\\n    <rect x=\\"97\\" y=\\"136\\" width=\\"106\\" height=\\"60\\" rx=\\"12\\" fill=\\"#F6E3C8\\"/>\\n    <rect x=\\"116\\" y=\\"134\\" width=\\"15\\" height=\\"44\\" fill=\\"#E4573D\\"/>\\n    <rect x=\\"169\\" y=\\"134\\" width=\\"15\\" height=\\"44\\" fill=\\"#E4573D\\"/>\\n    <circle cx=\\"123\\" cy=\\"180\\" r=\\"4\\" fill=\\"#D9B36A\\"/><circle cx=\\"177\\" cy=\\"180\\" r=\\"4\\" fill=\\"#D9B36A\\"/>\\n    <rect x=\\"112\\" y=\\"176\\" width=\\"76\\" height=\\"80\\" rx=\\"10\\" fill=\\"#E4573D\\"/>\\n    <rect x=\\"132\\" y=\\"196\\" width=\\"36\\" height=\\"30\\" rx=\\"5\\" fill=\\"none\\" stroke=\\"#C7432F\\" stroke-width=\\"3\\"/>", "bottom": "\\n    <rect x=\\"104\\" y=\\"248\\" width=\\"40\\" height=\\"124\\" rx=\\"10\\" fill=\\"#E4573D\\"/>\\n    <rect x=\\"156\\" y=\\"248\\" width=\\"40\\" height=\\"124\\" rx=\\"10\\" fill=\\"#E4573D\\"/>\\n    <rect x=\\"104\\" y=\\"354\\" width=\\"40\\" height=\\"18\\" rx=\\"7\\" fill=\\"#F2A18F\\"/>\\n    <rect x=\\"156\\" y=\\"354\\" width=\\"40\\" height=\\"18\\" rx=\\"7\\" fill=\\"#F2A18F\\"/>", "shoes": "\\n    <ellipse cx=\\"122\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#FFFFFF\\"/>\\n    <ellipse cx=\\"178\\" cy=\\"392\\" rx=\\"25\\" ry=\\"11\\" stroke=\\"#B9B2A6\\" stroke-width=\\"1.6\\" fill=\\"#FFFFFF\\"/>\\n    <path d=\\"M108 394 h30 M162 394 h30\\" stroke=\\"#C98A6B\\" stroke-width=\\"2.5\\"/>\\n    <rect x=\\"99\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#F2C49B\\"/>\\n    <rect x=\\"155\\" y=\\"398\\" width=\\"48\\" height=\\"7\\" rx=\\"3\\" fill=\\"#F2C49B\\"/>", "legs": ""}];
const SIZES = ["4Y", "6Y", "8Y", "10Y"];
const CUSTOM = false;
let lookIdx = 0, sizeIdx = 0, ownN = 0;
const $ = s => document.querySelector(s);
function money(v){ return "UGX " + Math.round(v).toLocaleString("en-US"); }
function toast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 1800);
}
function renderLook(i){
  lookIdx = i;
  const L = LOOKS[i];
  const svg = $("#charSvg");
  const apply = () => {
    if (!CUSTOM){
      $("#gLegs").innerHTML = L.legs || "";
      $("#gShoes").innerHTML = L.shoes || "";
      $("#gBottom").innerHTML = L.bottom || "";
      $("#gTop").innerHTML = L.top || "";
    }
    $("#lookName").textContent = L.name;
    $("#lookDesc").textContent = L.desc;
    $("#lookPrice").innerHTML = money(L.price) + '<small>demo price</small>';
    const btn = $("#addBtn");
    btn.dataset.name = L.name;
    btn.dataset.price = String(L.price);
    btn.dataset.variant = SIZES[sizeIdx];
    document.querySelectorAll(".lookCard").forEach((c, k) => c.classList.toggle("on", k === i));
  };
  if (svg) { svg.style.opacity = "0"; setTimeout(() => { apply(); svg.style.opacity = "1"; }, 160); }
  else apply();
}
const sizesEl = $("#sizes");
SIZES.forEach((sz, i) => {
  const b = document.createElement("button");
  b.className = "sizeBtn" + (i === 0 ? " on" : "");
  b.textContent = sz;
  b.addEventListener("click", () => {
    sizeIdx = i;
    sizesEl.querySelectorAll(".sizeBtn").forEach((x, k) => x.classList.toggle("on", k === i));
    $("#addBtn").dataset.variant = sz;
  });
  sizesEl.appendChild(b);
});
const looksEl = $("#lookCards");
LOOKS.forEach((L, i) => {
  const b = document.createElement("button");
  b.className = "lookCard" + (i === 0 ? " on" : "");
  b.setAttribute("aria-label", "Wear " + L.name);
  const frag = CUSTOM ? (L.legs || "") : ((L.legs || "") + L.bottom + L.shoes + L.top);
  b.innerHTML = \`<svg viewBox="\${CUSTOM ? "0 0 300 420" : "66 118 168 292"}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">\${frag}</svg><div class="lname">\${L.name}</div><div class="lprice">\${money(L.price)}</div>\`;
  b.addEventListener("click", () => renderLook(i));
  looksEl.appendChild(b);
});
$("#addBtn").addEventListener("click", e => {
  ownN++;
  $("#ownCount").textContent = ownN;
  const L = LOOKS[lookIdx];
  toast("Added · " + L.name + " · " + SIZES[sizeIdx]);
  const btn = e.currentTarget;
  const old = btn.textContent;
  btn.textContent = "Added ✓";
  setTimeout(() => { btn.textContent = old; }, 1300);
});
renderLook(0);
<\/script>
</body>
</html>
`,Gu=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | Baby Boys · Animated Dress Up</title>
<meta name="description" content="King's Style Baby Boys animated dress up demo. Baby Boys · 0–3 Years.">
<link rel="icon" href="data:,">
<style>
:root{--page:#efede9;--panel:#f7f6f3;--ink:#151515;--ink2:#5e5c58;--mute:#9b9892;--line:#e4e1dc}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--page);color:var(--ink);font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.wrap{max-width:1080px;margin:0 auto;padding:18px 20px 44px}
.topbar{display:flex;align-items:center;gap:14px;margin-bottom:18px}
#storeTag{font-size:10px;font-weight:600;letter-spacing:.24em;color:var(--mute)}
#ownBagWrap{margin-left:auto;font-size:12px;font-weight:600;letter-spacing:.08em}
#ownCount{display:inline-grid;place-items:center;min-width:20px;height:20px;border-radius:999px;background:var(--ink);color:#fff;font-size:11px;padding:0 5px;margin-left:5px;vertical-align:-5px}
.layout{display:grid;grid-template-columns:minmax(300px,440px) 1fr;gap:26px;align-items:start}
.stageCard{background:#fff;border-radius:18px;padding:22px 18px 14px;box-shadow:0 1px 1px rgba(0,0,0,.02),0 14px 36px -20px rgba(40,30,20,.25)}
#charSvg{width:100%;height:auto;display:block;transition:opacity .25s ease}
.tagline{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.chip{font-size:10px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px 11px}
.chip.dark{background:var(--ink);color:#fff;border-color:var(--ink)}
h1{font-size:clamp(24px,3.4vw,34px);font-weight:600;letter-spacing:-.02em;line-height:1.12}
.desc{color:var(--ink2);line-height:1.55;margin-top:10px;max-width:34em}
.price{font-size:20px;font-weight:600;margin-top:14px}
.price small{font-size:11px;color:var(--mute);font-weight:400;margin-left:8px}
.lbl{font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--ink2);margin:20px 0 10px}
.sizes{display:flex;gap:8px;flex-wrap:wrap}
.sizeBtn{min-width:52px;height:38px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line);background:#fff;font-weight:600;font-size:13px;transition:border-color .2s,background .2s,color .2s}
.sizeBtn.on{background:var(--ink);color:#fff;border-color:var(--ink)}
#addBtn{margin-top:22px;width:100%;max-width:380px;height:48px;border-radius:12px;background:var(--ink);color:#fff;font-weight:600;font-size:14px;letter-spacing:.04em;transition:transform .15s}
#addBtn:active{transform:scale(.97)}
.note{font-size:11px;color:var(--mute);margin-top:12px;line-height:1.6}
.looks{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}
.lookCard{text-align:left;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:10px 10px 12px;transition:border-color .2s,transform .2s}
.lookCard:hover{transform:translateY(-2px)}
.lookCard.on{border-color:var(--ink)}
.lookCard svg{width:100%;height:104px;display:block}
.lookCard .lname{font-weight:600;font-size:12.5px;margin-top:8px;line-height:1.3}
.lookCard .lprice{color:var(--ink2);font-size:12px;margin-top:2px}
#toast{position:fixed;left:50%;top:16px;z-index:50;transform:translate(-50%,-10px) scale(.92);opacity:0;transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .3s;background:var(--ink);color:#fff;font-size:12.5px;padding:10px 18px;border-radius:999px;pointer-events:none;box-shadow:0 10px 26px rgba(20,15,10,.28);white-space:nowrap}
#toast.show{transform:translate(-50%,0) scale(1);opacity:1}
@media(max-width:760px){
  .layout{grid-template-columns:1fr}
  .stageCard{max-width:440px;margin:0 auto;width:100%}
  .looks{grid-template-columns:repeat(3,1fr)}
}
</style>
<style id="ks-unify">#storeTag,#ownBagWrap{display:none!important}</style>
</head>
<body>
<div class="wrap">
  <div class="topbar">
    <a id="storeTag" href="../../index.html">KING&rsquo;S STYLE</a>
    <span id="ownBagWrap">Bag<span id="ownCount">0</span></span>
  </div>
  <div class="layout">
    <div class="stageCard">
      <svg id="charSvg" viewBox="0 0 300 420" role="img" aria-label="Animated baby character">
<ellipse cx="150" cy="364" rx="108" ry="24" fill="#E8DED2"/>
<rect x="112" y="318" width="76" height="46" rx="20" fill="#F3E9D8"/>
<ellipse cx="88" cy="336" rx="36" ry="17" fill="#A8C3A0"/>
<ellipse cx="212" cy="336" rx="36" ry="17" fill="#A8C3A0"/>
<ellipse cx="150" cy="272" rx="64" ry="80" fill="#A8C3A0"/>
<ellipse cx="150" cy="288" rx="40" ry="52" fill="#BCD2B2"/>
<circle cx="150" cy="238" r="4" fill="#7E9A74"/><circle cx="150" cy="264" r="4" fill="#7E9A74"/><circle cx="150" cy="290" r="4" fill="#7E9A74"/>
<ellipse cx="84" cy="272" rx="15" ry="34" fill="#A8C3A0" transform="rotate(18 84 272)"/>
<ellipse cx="216" cy="272" rx="15" ry="34" fill="#A8C3A0" transform="rotate(-18 216 272)"/>
<circle cx="74" cy="300" r="10" fill="#F7CFAC"/><circle cx="226" cy="300" r="10" fill="#F7CFAC"/>
<ellipse cx="62" cy="352" rx="20" ry="11" fill="#FFF6E8"/><ellipse cx="238" cy="352" rx="20" ry="11" fill="#FFF6E8"/>
<circle cx="150" cy="150" r="58" fill="#F7CFAC"/>
<path d="M104 138 Q110 92 150 90 Q190 92 196 138 Q178 112 150 112 Q122 112 104 138 Z" fill="#7A5230"/>
<path d="M148 92 q8 -12 16 -6" stroke="#7A5230" stroke-width="4" fill="none" stroke-linecap="round"/>
<ellipse cx="128" cy="154" rx="5" ry="7" fill="#2B211C"/><ellipse cx="172" cy="154" rx="5" ry="7" fill="#2B211C"/>
<path d="M138 178 Q150 190 162 178 Q150 172 138 178 Z" fill="#B0614A"/>
<ellipse cx="112" cy="172" rx="9" ry="6" fill="#F4A48F" opacity=".6"/><ellipse cx="188" cy="172" rx="9" ry="6" fill="#F4A48F" opacity=".6"/></svg>
    </div>
    <div>
      <div class="tagline"><span class="chip dark">Baby Boys · 0–3 Years</span><span class="chip">Animated character</span><span class="chip">Demo prices</span></div>
      <h1 id="lookName"></h1>
      <p class="desc" id="lookDesc"></p>
      <div class="price" id="lookPrice"></div>
      <div class="lbl">Size</div>
      <div class="sizes" id="sizes"></div>
      <button id="addBtn" data-add data-name="" data-variant="" data-price="0">Add to bag</button>
      <p class="note">Animated dress up outfits, priced in UGX.</p>
      <div class="lbl">Choose a look</div>
      <div class="looks" id="lookCards"></div>
    </div>
  </div>
</div>
<div id="toast" role="status" aria-live="polite"></div>
<script>
"use strict";
const LOOKS = [{"name": "Sage Knit Romper Set", "price": 98000, "desc": "Soft sage knit romper with tiny booties. Gentle on newborn skin.", "top": "", "bottom": "", "shoes": "", "legs": "\\n<ellipse cx=\\"150\\" cy=\\"364\\" rx=\\"108\\" ry=\\"24\\" fill=\\"#E8DED2\\"/>\\n<rect x=\\"112\\" y=\\"318\\" width=\\"76\\" height=\\"46\\" rx=\\"20\\" fill=\\"#F3E9D8\\"/>\\n<ellipse cx=\\"88\\" cy=\\"336\\" rx=\\"36\\" ry=\\"17\\" fill=\\"#A8C3A0\\"/>\\n<ellipse cx=\\"212\\" cy=\\"336\\" rx=\\"36\\" ry=\\"17\\" fill=\\"#A8C3A0\\"/>\\n<ellipse cx=\\"150\\" cy=\\"272\\" rx=\\"64\\" ry=\\"80\\" fill=\\"#A8C3A0\\"/>\\n<ellipse cx=\\"150\\" cy=\\"288\\" rx=\\"40\\" ry=\\"52\\" fill=\\"#BCD2B2\\"/>\\n<circle cx=\\"150\\" cy=\\"238\\" r=\\"4\\" fill=\\"#7E9A74\\"/><circle cx=\\"150\\" cy=\\"264\\" r=\\"4\\" fill=\\"#7E9A74\\"/><circle cx=\\"150\\" cy=\\"290\\" r=\\"4\\" fill=\\"#7E9A74\\"/>\\n<ellipse cx=\\"84\\" cy=\\"272\\" rx=\\"15\\" ry=\\"34\\" fill=\\"#A8C3A0\\" transform=\\"rotate(18 84 272)\\"/>\\n<ellipse cx=\\"216\\" cy=\\"272\\" rx=\\"15\\" ry=\\"34\\" fill=\\"#A8C3A0\\" transform=\\"rotate(-18 216 272)\\"/>\\n<circle cx=\\"74\\" cy=\\"300\\" r=\\"10\\" fill=\\"#F7CFAC\\"/><circle cx=\\"226\\" cy=\\"300\\" r=\\"10\\" fill=\\"#F7CFAC\\"/>\\n<ellipse cx=\\"62\\" cy=\\"352\\" rx=\\"20\\" ry=\\"11\\" fill=\\"#FFF6E8\\"/><ellipse cx=\\"238\\" cy=\\"352\\" rx=\\"20\\" ry=\\"11\\" fill=\\"#FFF6E8\\"/>\\n<circle cx=\\"150\\" cy=\\"150\\" r=\\"58\\" fill=\\"#F7CFAC\\"/>\\n<path d=\\"M104 138 Q110 92 150 90 Q190 92 196 138 Q178 112 150 112 Q122 112 104 138 Z\\" fill=\\"#7A5230\\"/>\\n<path d=\\"M148 92 q8 -12 16 -6\\" stroke=\\"#7A5230\\" stroke-width=\\"4\\" fill=\\"none\\" stroke-linecap=\\"round\\"/>\\n<ellipse cx=\\"128\\" cy=\\"154\\" rx=\\"5\\" ry=\\"7\\" fill=\\"#2B211C\\"/><ellipse cx=\\"172\\" cy=\\"154\\" rx=\\"5\\" ry=\\"7\\" fill=\\"#2B211C\\"/>\\n<path d=\\"M138 178 Q150 190 162 178 Q150 172 138 178 Z\\" fill=\\"#B0614A\\"/>\\n<ellipse cx=\\"112\\" cy=\\"172\\" rx=\\"9\\" ry=\\"6\\" fill=\\"#F4A48F\\" opacity=\\".6\\"/><ellipse cx=\\"188\\" cy=\\"172\\" rx=\\"9\\" ry=\\"6\\" fill=\\"#F4A48F\\" opacity=\\".6\\"/>"}];
const SIZES = ["6\\u201312M", "1\\u20132Y", "2\\u20133Y"];
const CUSTOM = true;
let lookIdx = 0, sizeIdx = 0, ownN = 0;
const $ = s => document.querySelector(s);
function money(v){ return "UGX " + Math.round(v).toLocaleString("en-US"); }
function toast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 1800);
}
function renderLook(i){
  lookIdx = i;
  const L = LOOKS[i];
  const svg = $("#charSvg");
  const apply = () => {
    if (!CUSTOM){
      $("#gLegs").innerHTML = L.legs || "";
      $("#gShoes").innerHTML = L.shoes || "";
      $("#gBottom").innerHTML = L.bottom || "";
      $("#gTop").innerHTML = L.top || "";
    }
    $("#lookName").textContent = L.name;
    $("#lookDesc").textContent = L.desc;
    $("#lookPrice").innerHTML = money(L.price) + '<small>demo price</small>';
    const btn = $("#addBtn");
    btn.dataset.name = L.name;
    btn.dataset.price = String(L.price);
    btn.dataset.variant = SIZES[sizeIdx];
    document.querySelectorAll(".lookCard").forEach((c, k) => c.classList.toggle("on", k === i));
  };
  if (svg) { svg.style.opacity = "0"; setTimeout(() => { apply(); svg.style.opacity = "1"; }, 160); }
  else apply();
}
const sizesEl = $("#sizes");
SIZES.forEach((sz, i) => {
  const b = document.createElement("button");
  b.className = "sizeBtn" + (i === 0 ? " on" : "");
  b.textContent = sz;
  b.addEventListener("click", () => {
    sizeIdx = i;
    sizesEl.querySelectorAll(".sizeBtn").forEach((x, k) => x.classList.toggle("on", k === i));
    $("#addBtn").dataset.variant = sz;
  });
  sizesEl.appendChild(b);
});
const looksEl = $("#lookCards");
LOOKS.forEach((L, i) => {
  const b = document.createElement("button");
  b.className = "lookCard" + (i === 0 ? " on" : "");
  b.setAttribute("aria-label", "Wear " + L.name);
  const frag = CUSTOM ? (L.legs || "") : ((L.legs || "") + L.bottom + L.shoes + L.top);
  b.innerHTML = \`<svg viewBox="\${CUSTOM ? "0 0 300 420" : "66 118 168 292"}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">\${frag}</svg><div class="lname">\${L.name}</div><div class="lprice">\${money(L.price)}</div>\`;
  b.addEventListener("click", () => renderLook(i));
  looksEl.appendChild(b);
});
$("#addBtn").addEventListener("click", e => {
  ownN++;
  $("#ownCount").textContent = ownN;
  const L = LOOKS[lookIdx];
  toast("Added · " + L.name + " · " + SIZES[sizeIdx]);
  const btn = e.currentTarget;
  const old = btn.textContent;
  btn.textContent = "Added ✓";
  setTimeout(() => { btn.textContent = old; }, 1300);
});
renderLook(0);
<\/script>
</body>
</html>
`,Yu=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | Aero Drift · Premium Sneakers</title>
<meta name="description" content="Aero Drift premium running sneakers in 12 colourways. Featherlight knit upper on a sculpted foam sole.">
<meta name="theme-color" content="#EC8961">
<link rel="icon" href="data:,">
<script>if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.getElementById&&0;<\/script>
<style>
@font-face{font-family:"SG";font-weight:400 900;font-display:block;src:url(https://fonts.gstatic.com/s/schibstedgrotesk/v7/Jqz55SSPQuCQF3t8uOwiUL-taUTtap9Gayo.woff2) format("woff2")}
/* theme custom properties (prompt section 3, Ember initial values) */
@property --bgA{syntax:'<color>';inherits:true;initial-value:#EC8961}
@property --bgB{syntax:'<color>';inherits:true;initial-value:#FBCDAA}
@property --bgDeep{syntax:'<color>';inherits:true;initial-value:#CD5C34}
@property --glow{syntax:'<color>';inherits:true;initial-value:#FFE2C8}
@property --ink{syntax:'<color>';inherits:true;initial-value:#2A1A14}
@property --sub{syntax:'<color>';inherits:true;initial-value:#5A3426}
@property --esp{syntax:'<color>';inherits:true;initial-value:#3A1D0E}
@property --gold{syntax:'<color>';inherits:true;initial-value:#F6A35C}
@property --burnt{syntax:'<color>';inherits:true;initial-value:#C2461A}
@property --tip{syntax:'<color>';inherits:true;initial-value:#FF8A3C}
@property --pale{syntax:'<color>';inherits:true;initial-value:#FCE4D4}
@property --sh{syntax:'<color>';inherits:true;initial-value:#78280E}
@property --disc{syntax:'<color>';inherits:true;initial-value:#F4E9E2}
@property --keyInk{syntax:'<color>';inherits:true;initial-value:#2A1A14}
@property --hexS{syntax:'<color>';inherits:true;initial-value:#3A1D0E}
:root{
  --bgA:#EC8961;--bgB:#FBCDAA;--bgDeep:#CD5C34;--glow:#FFE2C8;--ink:#2A1A14;--sub:#5A3426;
  --esp:#3A1D0E;--gold:#F6A35C;--burnt:#C2461A;--tip:#FF8A3C;--pale:#FCE4D4;--sh:#78280E;
  --disc:#F4E9E2;--keyInk:#2A1A14;--hexS:#3A1D0E;
  --u:1px;--boxAr:2.6;--gk:1;
  transition:--bgA 1.1s cubic-bezier(.45,0,.25,1),--bgB 1.1s cubic-bezier(.45,0,.25,1),
    --bgDeep 1.1s cubic-bezier(.45,0,.25,1),--glow 1.1s cubic-bezier(.45,0,.25,1),
    --ink 1.1s cubic-bezier(.45,0,.25,1),--sub 1.1s cubic-bezier(.45,0,.25,1),
    --esp 1.1s cubic-bezier(.45,0,.25,1),--gold 1.1s cubic-bezier(.45,0,.25,1),
    --burnt 1.1s cubic-bezier(.45,0,.25,1),--tip 1.1s cubic-bezier(.45,0,.25,1),
    --pale 1.1s cubic-bezier(.45,0,.25,1),--sh 1.1s cubic-bezier(.45,0,.25,1),
    --disc 1.1s cubic-bezier(.45,0,.25,1),--keyInk 1.1s cubic-bezier(.45,0,.25,1),
    --hexS 1.1s cubic-bezier(.45,0,.25,1);
}
:root.notr{transition:none}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{
  font-family:'SG',system-ui,sans-serif;color:var(--ink);
  -webkit-font-smoothing:antialiased;overflow:hidden;
}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
img{user-select:none;-webkit-user-drag:none}

/* stage background (same shading every theme) */
.stage{
  position:fixed;inset:0;overflow:hidden;
  background:
    radial-gradient(60% 38% at 50% 0%, color-mix(in srgb,var(--bgDeep) 28%,transparent), color-mix(in srgb,var(--bgDeep) 0%,transparent) 70%),
    radial-gradient(75% 22% at 50% 60%, color-mix(in srgb,var(--glow) 55%,transparent), color-mix(in srgb,var(--glow) 0%,transparent) 75%),
    linear-gradient(180deg, var(--bgA) 0%, color-mix(in oklab,var(--bgA) 88%,var(--bgB)) 22%, color-mix(in oklab,var(--bgA) 60%,var(--bgB)) 40%,
      color-mix(in oklab,var(--bgA) 18%,var(--bgB)) 52%, var(--bgB) 58%, color-mix(in oklab,var(--bgA) 35%,var(--bgB)) 68%,
      color-mix(in oklab,var(--bgA) 75%,var(--bgB)) 82%, color-mix(in oklab,var(--bgA) 92%,var(--bgDeep)) 100%);
}
.stage.pre .ch{transform:translateY(105%)}
.stage.pre .hidePre,.stage.pre .fadeUp{opacity:0}
.stage > *, .hero > *, .actswrap > *{position:absolute}
.hero,.actswrap{position:absolute;inset:0;pointer-events:none}
.hero > *, .actswrap > *{pointer-events:auto}
.hero .giant{pointer-events:none}

/* helpers (prompt section 1) */
.c{left:calc(50% + (var(--cx,0) - 720) * var(--u));top:calc(50% + (var(--cy,0) - 450) * var(--u));transform:translate(-50%,-50%)}
.tl{left:calc(var(--cx,0) * var(--u));top:calc(var(--cy,0) * var(--u))}
.tr{right:calc((1440 - var(--cx,1388)) * var(--u));top:calc(var(--cy,0) * var(--u))}
.bl{left:calc(var(--cx,0) * var(--u));bottom:calc((900 - var(--cy,900)) * var(--u))}
.br{right:calc((1440 - var(--cx,1440)) * var(--u));bottom:calc((900 - var(--cy,900)) * var(--u))}
.bc{left:calc(50% + (var(--cx,720) - 720) * var(--u));bottom:calc((900 - var(--cy,900)) * var(--u));transform:translateX(-50%)}

/* hexagon symbol */
svg.hx{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 calc(2.5 * var(--u)) 0 color-mix(in srgb,var(--tip) 55%,transparent))}
.hexbox{position:relative;flex:none;color:var(--keyInk)}
.hexcontent{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--keyInk)}
.fit{position:relative;overflow:hidden}
.fit img{position:absolute;max-width:none}

/* account block */
.acct{display:flex;gap:calc(16 * var(--u));align-items:flex-start;z-index:6}
.acct .hexbox{width:calc(70 * var(--u));height:calc(78 * var(--u))}
.acct .avatarfit{width:62%;margin-top:calc(2 * var(--u))}
.acct .pts{font-size:calc(16.5 * var(--u));font-weight:600;line-height:1.1;letter-spacing:-.01em}
.acct .ptsnum{font-size:calc(23 * var(--u));font-weight:800;line-height:1.1}
.acct .goldpill{
  margin-left:calc(16 * var(--u));margin-top:calc(16 * var(--u));
  background:var(--esp);color:var(--gold);
  font-size:calc(14.5 * var(--u));font-weight:800;letter-spacing:.02em;
  padding:calc(5 * var(--u)) calc(13 * var(--u));border-radius:calc(9 * var(--u));
  box-shadow:0 calc(2.5 * var(--u)) 0 color-mix(in srgb,var(--tip) 60%,transparent);
  white-space:nowrap;
}
.acct .demopill{
  margin-left:calc(10 * var(--u));margin-top:calc(16 * var(--u));
  border:1.5px solid var(--ink);color:var(--ink);
  font-size:calc(11 * var(--u));font-weight:800;letter-spacing:.14em;
  padding:calc(4 * var(--u)) calc(10 * var(--u));border-radius:999px;white-space:nowrap;
}

/* product panel */
.prod{display:flex;flex-direction:column;align-items:flex-end;z-index:6;text-align:right}
.prod .sneakers{font-size:calc(38 * var(--u));font-weight:900;letter-spacing:-.005em;color:var(--pale);line-height:1}
.prod .list{margin-top:calc(26 * var(--u));width:calc(240 * var(--u));display:flex;flex-direction:column}
.prod .row{display:flex;align-items:center;gap:calc(14 * var(--u));padding:calc(7 * var(--u)) 0}
.prod .row.head{align-items:flex-start;text-align:left}
.prod .hexnum{width:calc(64 * var(--u));height:calc(71 * var(--u))}
.prod .hexnum .n{font-size:calc(19 * var(--u));font-weight:800}
.prod .mname{font-size:calc(25 * var(--u));font-weight:700;letter-spacing:-.01em;line-height:1.1;white-space:nowrap}
.prod .msub{font-size:calc(12 * var(--u));font-weight:600;letter-spacing:.16em;color:var(--sub);margin-top:calc(3 * var(--u));text-transform:uppercase;white-space:nowrap}
.mask{display:inline-block;overflow:hidden;vertical-align:top}
.mask .slideTx{display:inline-block}
.prod .feat{margin-left:calc(42 * var(--u));text-align:left}
.prod .hexicon{width:calc(58 * var(--u));height:calc(64 * var(--u))}
.prod .hexicon svg.ic{width:42%;height:42%;display:block}
.prod .ftitle{font-size:calc(17.5 * var(--u));font-weight:700;line-height:1.15}
.prod .fsub{font-size:calc(12 * var(--u));font-weight:600;letter-spacing:.16em;color:var(--sub);text-transform:uppercase;margin-top:calc(2 * var(--u))}

/* giant name */
.giant{
  --cx:700;--cy:372;z-index:1;
  font-size:calc(175 * var(--u) * var(--gk));font-weight:900;letter-spacing:-.05em;line-height:1;
  color:#fff;white-space:nowrap;display:flex;pointer-events:none;
}
.giant .w{display:inline-block;overflow:hidden;padding:0 .02em .06em;margin-bottom:-.06em}
.giant .ch{display:inline-block;will-change:transform}
.giant .gap{width:1.1em;flex:none}

/* shoe + shadow */
.shadow{
  --cx:700;--cy:556;z-index:1;width:calc(430 * var(--u));height:calc(34 * var(--u));
  border-radius:50%;pointer-events:none;
  background:radial-gradient(50% 50% at 50% 50%, color-mix(in srgb,var(--sh) 34%,transparent), color-mix(in srgb,var(--sh) 12%,transparent) 60%, transparent 75%);
  filter:blur(calc(3 * var(--u)));
}
.shoeWrap{
  --cx:695;--cy:362;z-index:2;width:calc(452 * var(--u));height:calc(452 * var(--u) / var(--boxAr));
  perspective:calc(1400 * var(--u));pointer-events:none;
}
.shoeFloat{position:absolute;inset:0;transform-style:preserve-3d}
.shoe{position:absolute;inset:0;opacity:0}
.shoe.on{opacity:1}
.shoe .fitbox{position:absolute}
.flyer{position:fixed;z-index:900;pointer-events:none}
.flyer .fit{position:absolute;inset:0}

/* selector */
.sel{
  --cx:720;--cy:604;z-index:3;display:flex;align-items:center;gap:calc(26 * var(--u));
}
.arrowbtn{
  width:calc(38 * var(--u));height:calc(38 * var(--u));border-radius:50%;flex:none;
  background:#fff;display:grid;place-items:center;
  box-shadow:0 calc(4 * var(--u)) calc(14 * var(--u)) color-mix(in srgb,var(--sh) 16%,transparent);
  transition:transform .35s cubic-bezier(.34,1.56,.64,1);
}
.arrowbtn:hover{transform:scale(1.1)}
.arrowbtn svg{width:42%;height:42%;display:block}
.rail{
  width:calc(742 * var(--u));flex:none;
}
.clip{
  overflow:hidden;padding:calc(64 * var(--u)) calc(18 * var(--u)) calc(52 * var(--u));
  margin:calc(-64 * var(--u)) calc(-18 * var(--u)) calc(-52 * var(--u));
  -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 calc(18 * var(--u)),#000 calc(100% - 18 * var(--u)),transparent);
          mask-image:linear-gradient(90deg,transparent 0,#000 calc(18 * var(--u)),#000 calc(100% - 18 * var(--u)),transparent);
}
.track{position:relative;display:flex;gap:calc(22 * var(--u));width:max-content;padding-top:calc(71 * var(--u));transition:transform .9s cubic-bezier(.22,1,.36,1)}
.thumb{position:relative;width:calc(82 * var(--u));flex:none;transition:transform .7s cubic-bezier(.22,1,.36,1)}
.thumb .disc{
  width:calc(82 * var(--u));height:calc(82 * var(--u));border-radius:50%;
  background:var(--disc);border:calc(5 * var(--u)) solid #fff;
  box-shadow:0 calc(6 * var(--u)) calc(16 * var(--u)) color-mix(in srgb,var(--sh) 16%,transparent);
  display:flex;align-items:center;justify-content:center;
  transition:transform .45s cubic-bezier(.34,1.56,.64,1),box-shadow .3s;
}
.thumb:hover .disc{transform:scale(1.07)}
.thumb .fit{width:84%}
.thumb .newdot{
  position:absolute;left:50%;top:calc(-15 * var(--u));transform:translateX(-50%);
  width:calc(9 * var(--u));height:calc(9 * var(--u));border-radius:50%;background:var(--burnt);
  box-shadow:0 0 0 calc(3 * var(--u)) rgba(255,255,255,.75);
  transition:opacity .3s;
}
.thumb.sel{transform:translateY(calc(-31 * var(--u)))}
.thumb.sel .disc{transform:scale(.88);box-shadow:none}
.thumb.sel .newdot{opacity:0}
.pillwrap{position:absolute;left:0;top:0;width:calc(82 * var(--u));z-index:-1;pointer-events:none}
.pillbox{
  position:relative;width:calc(82 * var(--u));height:calc(126 * var(--u));border-radius:calc(41 * var(--u));
  background:#fff;box-shadow:0 calc(8 * var(--u)) calc(22 * var(--u)) color-mix(in srgb,var(--sh) 18%,transparent);
}
.pillglyph{
  position:absolute;left:50%;bottom:calc(16 * var(--u));transform:translateX(-50%);
  width:calc(30 * var(--u));height:calc(30 * var(--u));border-radius:50%;background:var(--esp);
  display:grid;place-items:center;
}
.pillglyph i{display:block;width:calc(12 * var(--u));height:calc(12 * var(--u));border-radius:50%;border:calc(3.4 * var(--u)) solid var(--gold)}
.pilllabel{text-align:center;font-size:calc(18 * var(--u));font-weight:700;margin-top:calc(7 * var(--u));color:var(--ink)}

/* description / shipping / actions */
.descTxt{
  --cx:56;--cy:750;z-index:6;font-size:calc(16.5 * var(--u));line-height:1.36;font-weight:500;
}
.ship{
  --cx:513;--cy:836;z-index:6;display:flex;align-items:center;gap:calc(18 * var(--u));
  transform:translateX(-50%);
}
.ship .bar{
  position:relative;width:calc(228 * var(--u));height:calc(38 * var(--u));border-radius:calc(19 * var(--u));
  background:#fff;padding:calc(3 * var(--u));flex:none;overflow:hidden;
}
.ship .fillbar{position:relative;height:100%;width:92.8%;background:var(--esp);border-radius:calc(16 * var(--u));transition:width 1s cubic-bezier(.22,1,.36,1)}
.ship .fillcap{position:absolute;right:0;top:0;height:100%;width:calc(18 * var(--u));background:var(--tip);border-radius:0 calc(16 * var(--u)) calc(16 * var(--u)) 0}
.ship .price{position:absolute;right:calc(44 * var(--u));top:50%;transform:translateY(-50%);color:#fff;font-size:calc(17 * var(--u));font-weight:800;white-space:nowrap}
.ship .price .tipc{color:var(--tip)}
.ship .freeship{display:flex;align-items:center;gap:calc(8 * var(--u));font-size:calc(16 * var(--u));font-weight:600;white-space:nowrap}
.ship .freeship svg{width:calc(26 * var(--u));height:auto;display:block}
.actbtn{
  z-index:6;display:flex;align-items:center;gap:calc(12 * var(--u));
  font-size:calc(17 * var(--u));font-weight:600;
}
.actbtn .key{
  position:relative;width:calc(36 * var(--u));height:calc(36 * var(--u));border-radius:50%;flex:none;
  background:#fff;color:var(--keyInk);display:grid;place-items:center;
  font-size:calc(18 * var(--u));font-weight:800;
  box-shadow:0 calc(3 * var(--u)) calc(10 * var(--u)) color-mix(in srgb,var(--sh) 14%,transparent);
  transition:transform .35s cubic-bezier(.34,1.56,.64,1);
}
.actbtn:hover .key{transform:scale(1.1)}
.actbtn .badge{
  position:absolute;top:calc(-7 * var(--u));right:calc(-7 * var(--u));
  min-width:calc(18 * var(--u));height:calc(18 * var(--u));padding:0 calc(4 * var(--u));
  border-radius:999px;background:var(--burnt);color:#fff;
  font-size:calc(11 * var(--u));font-weight:800;display:grid;place-items:center;
  transform:scale(0);
}
.actbtn .badge.show{transform:scale(1)}
#actX{--cx:56;--cy:832}
#actY{--cx:1022;--cy:832}
#actB{--cx:1388;--cy:832}

/* measure clone */
#gkClone{position:absolute;visibility:hidden;white-space:nowrap;pointer-events:none}

/* ===== Small screens / portrait (prompt section 11) ===== */
@media (max-width:820px), (max-aspect-ratio:1/1){
  body{overflow:auto}
  .stage{
    display:grid;grid-template-columns:minmax(0,1fr);
    grid-template-rows:auto auto calc(330 * var(--u)) auto auto auto auto;
    padding:calc(20 * var(--u)) calc(20 * var(--u)) calc(26 * var(--u));
    row-gap:calc(10 * var(--u));overflow-y:auto;
  }
  .stage > *{position:relative !important;left:auto !important;right:auto !important;top:auto !important;bottom:auto !important;transform:none !important}
  .acct{grid-row:1}
  .prod{grid-row:2;align-items:flex-start;text-align:left}
  .prod .sneakers{font-size:calc(20 * var(--u))}
  .prod .list{width:100%;display:grid;grid-template-columns:1fr 1fr}
  .prod .row.head{grid-column:1 / -1}
  .prod .feat{margin-left:0}
  .hero{grid-row:3;position:relative !important;height:calc(330 * var(--u))}
  .hero > *{position:absolute !important}
  .hero .giant{left:50% !important;top:44% !important;transform:translate(-50%,-50%) !important;font-size:calc(74 * var(--u) * var(--gk))}
  .hero .shoeWrap{left:50% !important;top:47% !important;transform:translate(-50%,-50%) !important;width:calc(330 * var(--u))}
  .hero .shadow{left:50% !important;top:88% !important;width:calc(300 * var(--u));transform:translate(-50%,-50%) !important}
  .sel{grid-row:4;margin-top:calc(36 * var(--u));justify-content:center}
  .rail{width:calc(5 * 46 * var(--u) + 4 * 8 * var(--u) + 2 * 8 * var(--u))}
  .clip{
    padding:calc(36 * var(--u)) calc(8 * var(--u)) calc(30 * var(--u));
    margin:calc(-36 * var(--u)) calc(-8 * var(--u)) calc(-30 * var(--u));
    -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 calc(8 * var(--u)),#000 calc(100% - 8 * var(--u)),transparent);
            mask-image:linear-gradient(90deg,transparent 0,#000 calc(8 * var(--u)),#000 calc(100% - 8 * var(--u)),transparent);
  }
  .track{gap:calc(8 * var(--u));padding-top:calc(40 * var(--u))}
  .thumb{width:calc(46 * var(--u))}
  .thumb .disc{width:calc(46 * var(--u));height:calc(46 * var(--u))}
  .thumb.sel{transform:translateY(calc(-17 * var(--u)))}
  .pillwrap{width:calc(46 * var(--u))}
  .pillbox{width:calc(46 * var(--u));height:calc(84 * var(--u));border-radius:calc(23 * var(--u))}
  .descTxt{grid-row:5}
  .ship{grid-row:6;justify-self:center}
  .ship .bar{width:calc(200 * var(--u))}
  .actswrap{grid-row:7;position:relative !important;inset:auto;display:flex;justify-content:space-between;align-items:center;pointer-events:auto}
  .actswrap > *{position:relative !important;left:auto !important;right:auto !important;top:auto !important;bottom:auto !important;transform:none !important}
}
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{transition:none !important}
}
</style>
<style id="ks-unify">.acct{display:none!important}</style>
<style id="ks-nocart">#bagBadge{display:none!important}</style>
</head>
<body>
<div class="stage pre" id="stage">
  <!-- account -->
  <div class="acct tl px hidePre" data-d="8" style="--cx:55;--cy:24">
    <div class="hexbox">
      <svg class="hx" viewBox="0 0 100 112" aria-hidden="true"><path d="M50 5 L93 30 L93 82 L50 107 L7 82 L7 30 Z" fill="#fff" stroke="var(--hexS)" stroke-width="8" stroke-linejoin="round"/></svg>
      <div class="hexcontent"><div class="fit avatarfit" id="avatarFit"></div></div>
    </div>
    <div>
      <div class="pts">Member points</div>
      <div class="ptsnum">2,230</div>
    </div>
    <span class="goldpill">GOLD</span>
    
  </div>

  <!-- product panel -->
  <div class="prod tr px" data-d="8" style="--cx:1388;--cy:26">
    <div class="sneakers fadeUp" id="sneakersWord">SNEAKERS</div>
    <div class="list">
      <div class="row head fadeUp">
        <div class="hexbox hexnum">
          <svg class="hx" viewBox="0 0 100 112" aria-hidden="true"><path d="M50 5 L93 30 L93 82 L50 107 L7 82 L7 30 Z" fill="#fff" stroke="var(--hexS)" stroke-width="8" stroke-linejoin="round"/></svg>
          <div class="hexcontent"><span class="mask"><span class="slideTx n" id="mNum">06</span></span></div>
        </div>
        <div>
          <div class="mname"><span class="mask"><span class="slideTx" id="mName">Aero Drift</span></span></div>
          <div class="msub"><span class="mask"><span class="slideTx" id="mCol">Running · Ember</span></span></div>
          <div class="msub" style="margin-top:5px">Adults 18+</div>
        </div>
      </div>
      <div class="row feat fadeUp">
        <div class="hexbox hexicon">
          <svg class="hx" viewBox="0 0 100 112" aria-hidden="true"><path d="M50 5 L93 30 L93 82 L50 107 L7 82 L7 30 Z" fill="#fff" stroke="var(--hexS)" stroke-width="8" stroke-linejoin="round"/></svg>
          <div class="hexcontent"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 18h9.5a4 4 0 0 0 .9-7.8A6 6 0 0 0 6 11.5 3.6 3.6 0 0 0 7 18z"/></svg></div>
        </div>
        <div><div class="ftitle">Plushfoam sole</div><div class="fsub">Cushion</div></div>
      </div>
      <div class="row feat fadeUp">
        <div class="hexbox hexicon">
          <svg class="hx" viewBox="0 0 100 112" aria-hidden="true"><path d="M50 5 L93 30 L93 82 L50 107 L7 82 L7 30 Z" fill="#fff" stroke="var(--hexS)" stroke-width="8" stroke-linejoin="round"/></svg>
          <div class="hexcontent"><svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="5" r="1.7"/><circle cx="9.5" cy="5" r="1.7"/><circle cx="14" cy="5" r="1.7"/><circle cx="18.5" cy="5" r="1.7"/><circle cx="2.8" cy="12" r="1.7"/><circle cx="7.3" cy="12" r="1.7"/><circle cx="11.8" cy="12" r="1.7"/><circle cx="16.3" cy="12" r="1.7"/><circle cx="20.8" cy="12" r="1.7"/><circle cx="5" cy="19" r="1.7"/><circle cx="9.5" cy="19" r="1.7"/><circle cx="14" cy="19" r="1.7"/><circle cx="18.5" cy="19" r="1.7"/></svg></div>
        </div>
        <div><div class="ftitle">Breathable knit</div><div class="fsub">Upper</div></div>
      </div>
      <div class="row feat fadeUp">
        <div class="hexbox hexicon">
          <svg class="hx" viewBox="0 0 100 112" aria-hidden="true"><path d="M50 5 L93 30 L93 82 L50 107 L7 82 L7 30 Z" fill="#fff" stroke="var(--hexS)" stroke-width="8" stroke-linejoin="round"/></svg>
          <div class="hexcontent"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 19C5 11 11 5 20 4c-.5 9-5 15-13 15M5 19c3-6 7-10 12-12"/></svg></div>
        </div>
        <div><div class="ftitle">Recycled laces</div><div class="fsub">Eco</div></div>
      </div>
    </div>
  </div>

  <div class="hero">
    <div class="giant c px" data-d="14" id="giant" aria-hidden="true"></div>
    <div class="shadow c hidePre" id="shadowEl"></div>
    <div class="shoeWrap c hidePre" id="shoeWrap">
      <div class="shoeFloat" id="shoeFloat"></div>
    </div>
  </div>

  <div class="sel c px hidePre" data-d="5" id="sel">
    <button class="arrowbtn" id="prevBtn" aria-label="Previous shoe">
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--keyInk)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
    </button>
    <div class="rail" id="rail">
      <div class="clip">
        <div class="track" id="track">
          <div class="pillwrap" id="pillWrap">
            <div class="pillbox" id="pillBox"><span class="pillglyph"><i></i></span></div>
            <div class="pilllabel">Select</div>
          </div>
        </div>
      </div>
    </div>
    <button class="arrowbtn" id="nextBtn" aria-label="Next shoe">
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--keyInk)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
    </button>
  </div>

  <div class="descTxt bl px hidePre fadeUp" data-d="6" style="--cx:56;--cy:750">
    Featherlight knit upper on a sculpted foam sole.<br>Built for long runs and everyday city miles.
  </div>

  <div class="ship bc px hidePre fadeUp" data-d="6" id="ship" style="--cx:513;--cy:836">
    <svg width="46" height="48" viewBox="0 0 46 48" aria-hidden="true" style="display:block;flex:none">
      <path d="M4 16 L23 6 L42 16 L42 34 L23 44 L4 34 Z" fill="var(--esp)"/>
      <path d="M4 16 L23 26 L42 16 M23 26 V44" fill="none" stroke="var(--gold)" stroke-width="1.6"/>
      <path d="M39 24 l14 8 -14 8 z" fill="#fff" transform="translate(-9,0)"/>
    </svg>
    <div class="bar">
      <div class="fillbar" id="fillbar"><span class="fillcap"></span></div>
      <span class="price" id="priceTxt">UGX 488,400 / <span class="tipc">UGX 555,000</span></span>
    </div>
    <span class="freeship">
      <svg viewBox="0 0 28 18" fill="none" stroke="var(--ink)" stroke-width="1.6" aria-hidden="true">
        <path d="M1 3h13v9H1zM14 6h6l4 3.5V12H14"/><circle cx="6" cy="14.5" r="2"/><circle cx="19" cy="14.5" r="2"/>
      </svg>
      <span id="shipLabel">free shipping</span>
    </span>
  </div>

  <div class="actswrap">
    <button class="actbtn bl px hidePre fadeUp" data-d="6" id="actX" style="--cx:56;--cy:832">
      <span class="key">X</span><span>Size guide</span>
    </button>
    <button class="actbtn bc px hidePre fadeUp" data-d="6" id="actY" style="--cx:1022;--cy:832">
      <span class="key">Y</span><span>Wishlist</span>
    </button>
    <button class="actbtn br px hidePre fadeUp" data-d="6" id="actB" style="--cx:1388;--cy:832">
      <span class="key">B<span class="badge" id="bagBadge">0</span></span><span>Add to bag&nbsp;&nbsp;UGX 518,000</span>
    </button>
  </div>

  <span id="gkClone" aria-hidden="true">Aero Drift</span>
</div>

<script>
"use strict";
/* ================= DATA (prompt sections 3, 4) ================= */
const _px = (raw, w) => "https://images.higgs.ai/?default=1&output=webp&url=" + encodeURIComponent(raw) + "&w=" + w + "&q=85";
const SRC = {
  A: { main: _px("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261206_111544_6033edfa-72b6-4565-bea5-98af606a7577.png", 3504),
       thumb:_px("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261206_111544_6033edfa-72b6-4565-bea5-98af606a7577.png", 1600), w:3504, h:2336 },
  B: { main: _px("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261206_071531_25726926-dfbe-42fd-9a1b-4d359b7cbfd6.png", 3504),
       thumb:_px("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261206_071531_25726926-dfbe-42fd-9a1b-4d359b7cbfd6.png", 1600), w:3504, h:2336 },
  V: { main: _px("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261206_064931_d6df0d15-119a-4b3c-92ab-fa3f5edaa476.png", 1600),
       thumb:_px("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261206_064931_d6df0d15-119a-4b3c-92ab-fa3f5edaa476.png", 420), w:2048, h:1360 },
};
const SHOES = [
  {name:"Polar Glide", colour:"Glacier",   isNew:false, src:"A", bbox:[0.3516,0.0582,0.6364,0.4401]},
  {name:"Wave Shift",  colour:"Aqua",      isNew:true,  src:"B", bbox:[0.6815,0.5214,0.9823,0.9264]},
  {name:"Moss Trail",  colour:"Olive",     isNew:false, src:"B", bbox:[0.3482,0.0539,0.6501,0.4572]},
  {name:"Volt Surge",  colour:"Volt",      isNew:false, src:"V", bbox:[0.166,0.0824,0.832,0.9294]},
  {name:"Dune Pacer",  colour:"Sandstone", isNew:false, src:"B", bbox:[0.016,0.0557,0.3168,0.4572]},
  {name:"Aero Drift",  colour:"Ember",     isNew:false, src:"A", bbox:[0.0297,0.0591,0.3162,0.4392]},
  {name:"Reef Dash",   colour:"Coral",     isNew:true,  src:"A", bbox:[0.0291,0.5248,0.3162,0.9084]},
  {name:"Bloom Rise",  colour:"Rose",      isNew:true,  src:"B", bbox:[0.3482,0.5214,0.6501,0.9255]},
  {name:"Ruby Pulse",  colour:"Burgundy",  isNew:false, src:"B", bbox:[0.6809,0.0539,0.9823,0.4572]},
  {name:"Lilac Float", colour:"Lavender",  isNew:false, src:"A", bbox:[0.6747,0.0591,0.9623,0.4401]},
  {name:"Dusk Racer",  colour:"Navy",      isNew:false, src:"A", bbox:[0.3527,0.524,0.6364,0.9092]},
  {name:"Mono Flux",   colour:"Panda",     isNew:true,  src:"B", bbox:[0.016,0.5231,0.3168,0.9264]},
];
const TKEYS = ["bgA","bgB","bgDeep","glow","ink","sub","esp","gold","burnt","tip","pale","sh","disc","keyInk","hexS"];
const THEMES = [
  ["#9AA8BD","#E2E8F1","#6F7F99","#F2F6FB","#1E2A44","#3E4E6A","#1E2A44","#A9C3E6","#5E7690","#7FA6D6","#EEF2F8","#1E2A44","#EAF0F7","#1E2A44","#1E2A44"],
  ["#7DB4D6","#DDEFF8","#4C8DB8","#F0FAFF","#12304A","#2D5470","#12304A","#6FE0DE","#1E6E74","#3CC1C0","#EAF6FC","#12304A","#E6F4FA","#12304A","#12304A"],
  ["#BFAF78","#EFE6C6","#9A8A50","#FBF6E2","#33300F","#57532A","#33300F","#D9D08A","#5F6A2E","#A3B04E","#F8F3DE","#3D3510","#F3EEDB","#33300F","#33300F"],
  ["#2B2D2A","#4A4D47","#1A1B19","#5E625A","#F1F0E6","#B9BBAE","#1E1E1E","#C8F04A","#C8F04A","#C8F04A","#E4F5A8","#000000","#ECEDE6","#1E1E1E","#C8F04A"],
  ["#D2A47A","#F4DEC4","#B07E52","#FFF0DE","#3B2416","#6A4630","#3B2416","#E8BE8C","#7A4A2A","#C98A55","#FBEBDA","#5A3418","#F6ECE2","#3B2416","#3B2416"],
  ["#EC8961","#FBCDAA","#CD5C34","#FFE2C8","#2A1A14","#5A3426","#3A1D0E","#F6A35C","#C2461A","#FF8A3C","#FCE4D4","#78280E","#F4E9E2","#2A1A14","#3A1D0E"],
  ["#E9705F","#FCCBC0","#C94A3C","#FFE4DC","#4A1410","#7A2C24","#4A1410","#FF9C88","#B8322A","#FF6F5B","#FDE3DC","#7A1E14","#FAEAE6","#4A1410","#4A1410"],
  ["#E99CB1","#FBDDE6","#CC6F8A","#FFF0F4","#4A1626","#7A3A4E","#4A1626","#F7A9BE","#D0607A","#E57D98","#FDEAF0","#6E2238","#FBEFF3","#4A1626","#4A1626"],
  ["#B5586B","#EDB5C0","#8E3446","#F8DDE3","#3A0E18","#5E2232","#3A0E18","#F3C3C8","#6E1F2E","#D9707F","#F6DCE1","#4A0E1C","#F6E8EB","#3A0E18","#3A0E18"],
  ["#AA97DD","#E8DFF8","#8670C4","#F6F1FF","#2A1E52","#4C3E7A","#2A1E52","#C9B8F2","#6A4FB8","#9A80E0","#F1ECFC","#2A1E52","#F1ECFA","#2A1E52","#2A1E52"],
  ["#22305E","#3E5191","#141D3E","#5468A8","#F4EFE2","#B9C0D8","#1D2C5A","#F4C430","#F4C430","#F4C430","#F4D35E","#05091A","#E9ECF4","#1D2C5A","#F4C430"],
  ["#A9A9A9","#EFEFEF","#858585","#FFFFFF","#151515","#444444","#151515","#E6E6E6","#151515","#5A5A5A","#F4F4F4","#111111","#F2F2F2","#151515","#151515"],
];
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const stage = $("#stage");
let U = 1;
function isSmall(){ return matchMedia("(max-width:820px), (max-aspect-ratio:1/1)").matches; }
function setUnits(){
  const u = isSmall() ? Math.min(innerWidth/430, innerHeight/860) : Math.min(innerWidth/1440, innerHeight/900);
  U = u;
  document.documentElement.style.setProperty("--u", u + "px");
}

/* shoe aspects + shared box */
SHOES.forEach(s => {
  const src = SRC[s.src];
  const bw = s.bbox[2] - s.bbox[0], bh = s.bbox[3] - s.bbox[1];
  s.ar = (bw * src.w) / (bh * src.h);
  s.bw = bw; s.bh = bh;
});
const BOXAR = Math.max(...SHOES.map(s => s.ar));
document.documentElement.style.setProperty("--boxAr", BOXAR);

/* fit div: bbox exactly fills the div (prompt section 4) */
function makeFit(shoe, url){
  const d = document.createElement("div");
  d.className = "fit";
  const img = document.createElement("img");
  img.src = url; img.alt = ""; img.decoding = "async";
  img.style.width = (100 / shoe.bw) + "%";
  img.style.height = (100 / shoe.bh) + "%";
  img.style.left = (-shoe.bbox[0] / shoe.bw * 100) + "%";
  img.style.top = (-shoe.bbox[1] / shoe.bh * 100) + "%";
  d.appendChild(img);
  return d;
}
/* stage containment inside the shared box */
function makeStageShoe(shoe){
  const layer = document.createElement("div");
  layer.className = "shoe";
  const box = document.createElement("div");
  box.className = "fitbox";
  let wpc, hpc, lpc, tpc;
  if (shoe.ar >= BOXAR){ wpc = 100; hpc = BOXAR / shoe.ar * 100; lpc = 0; tpc = 100 - hpc; }
  else { hpc = 100; wpc = shoe.ar / BOXAR * 100; tpc = 0; lpc = (100 - wpc) / 2; }
  box.style.width = wpc + "%"; box.style.height = hpc + "%";
  box.style.left = lpc + "%"; box.style.top = tpc + "%";
  const fit = makeFit(shoe, SRC[shoe.src].main);
  fit.style.position = "absolute"; fit.style.inset = "0";
  box.appendChild(fit);
  layer.appendChild(box);
  return layer;
}
const shoeFloat = $("#shoeFloat");
const shoeLayers = SHOES.map(s => {
  const l = makeStageShoe(s);
  shoeFloat.appendChild(l);
  return l;
});
/* thumbnails */
const track = $("#track");
const thumbEls = SHOES.map((s, i) => {
  const b = document.createElement("button");
  b.className = "thumb";
  b.setAttribute("aria-label", \`\${s.name} — \${s.colour}\`);
  if (s.isNew){
    const dot = document.createElement("span");
    dot.className = "newdot";
    b.appendChild(dot);
  }
  const disc = document.createElement("div");
  disc.className = "disc";
  const fit = makeFit(s, SRC[s.src].thumb);
  fit.style.width = "84%";
  fit.style.aspectRatio = String(s.ar);
  disc.appendChild(fit);
  b.appendChild(disc);
  b.addEventListener("click", () => { userInteracted(); requestGo(i); });
  track.appendChild(b);
  return b;
});
/* avatar */
const avatarFit = $("#avatarFit");
function setAvatar(i){
  avatarFit.innerHTML = "";
  const s = SHOES[i];
  const fit = makeFit(s, SRC[s.src].main);
  fit.style.width = "100%";
  fit.style.aspectRatio = String(s.ar);
  /* fit fills the 62% box; the box height comes from aspect-ratio */
  avatarFit.appendChild(fit);
  avatarFit.style.aspectRatio = String(s.ar);
}
/* giant name + --gk scaling */
const giant = $("#giant");
const gkClone = $("#gkClone");
gkClone.style.fontSize = "175px";
gkClone.style.fontWeight = "900";
gkClone.style.letterSpacing = "-.05em";
gkClone.style.fontFamily = "'SG',system-ui,sans-serif";
function measureGk(name){
  const prev = gkClone.textContent;
  gkClone.textContent = "Aero Drift";
  const refEm = gkClone.getBoundingClientRect().width / 175;
  gkClone.textContent = name;
  const curEm = gkClone.getBoundingClientRect().width / 175;
  gkClone.textContent = prev;
  const gk = Math.min(1, refEm / curEm);
  giant.style.setProperty("--gk", gk);
}
function buildGiant(name){
  giant.innerHTML = "";
  name.split(" ").forEach((word, wi) => {
    if (wi > 0){
      const gap = document.createElement("span");
      gap.className = "gap";
      giant.appendChild(gap);
    }
    const mask = document.createElement("span");
    mask.className = "w";
    [...word].forEach(ch => {
      const s = document.createElement("span");
      s.className = "ch";
      s.textContent = ch;
      mask.appendChild(s);
    });
    giant.appendChild(mask);
  });
  measureGk(name);
}
function setTheme(i){
  const th = THEMES[i];
  TKEYS.forEach((k, j) => document.documentElement.style.setProperty("--" + k, th[j]));
  document.querySelector('meta[name="theme-color"]').setAttribute("content", th[0]);
}

/* ================= STATE + SWITCHING (prompt section 6) ================= */
let cur = 5; /* Ember / Aero Drift */
let busyUntil = 0, queued = null, queuedTimer = null;
let swapToken = 0;
let pillX = null;
let introDone = false, bobStart = 0, autoplayTimer = null, interacted = false;
let bobT0 = 0;
const shadowEl = $("#shadowEl"), shoeWrapEl = $("#shoeWrap");
const mNumEl = $("#mNum"), mNameEl = $("#mName"), mColEl = $("#mCol");
function userInteracted(){
  if (interacted) return;
  interacted = true;
  if (autoplayTimer){ clearInterval(autoplayTimer); autoplayTimer = null; }
}
function slideText(el, txt){
  if (REDUCED){ el.textContent = txt; return; }
  const out = el.animate(
    [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-100%)", opacity: 0 }],
    { duration: 260, easing: "ease-in", fill: "forwards" });
  out.finished.catch(() => {});
  setTimeout(() => {
    el.textContent = txt;
    el.animate(
      [{ transform: "translateY(100%)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }],
      { duration: 420, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" });
  }, 260);
}
function swapGiant(name, token){
  if (REDUCED){ buildGiant(name); return; }
  const old = [...giant.querySelectorAll(".ch")];
  old.forEach((ch, k) => {
    ch.animate(
      [{ transform: getComputedStyle(ch).transform }, { transform: "translateY(105%)" }],
      { duration: 320, delay: k * 16, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" });
  });
  const waitMs = old.length ? 320 + (old.length - 1) * 16 : 320;
  setTimeout(() => {
    if (token !== swapToken) return;
    buildGiant(name);
    [...giant.querySelectorAll(".ch")].forEach((ch, k) => {
      ch.animate(
        [{ transform: "translateY(105%)" }, { transform: "translateY(0)" }],
        { duration: 820, delay: k * 34, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
    });
  }, waitMs);
}
function updateSelector(i){
  thumbEls.forEach((t, k) => t.classList.toggle("sel", k === i));
  const viewW = $("#rail").clientWidth || track.parentElement.clientWidth;
  const thumb = thumbEls[i];
  const centre = thumb.offsetLeft + thumb.offsetWidth / 2;
  const maxOff = Math.max(0, track.scrollWidth - viewW);
  const off = clamp(centre - viewW / 2, 0, maxOff);
  track.style.transform = \`translateX(\${-off}px)\`;
  const pillW = $("#pillWrap").offsetWidth || 82 * U;
  const targetX = centre - pillW / 2;
  const wrap = $("#pillWrap");
  if (pillX === null || REDUCED){
    wrap.style.transform = \`translateX(\${targetX}px)\`;
  } else {
    wrap.animate(
      [{ transform: \`translateX(\${pillX}px)\` }, { transform: \`translateX(\${targetX}px)\` }],
      { duration: 750, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" });
  }
  pillX = targetX;
}
function executeGo(i, dir){
  const prev = cur;
  cur = i;
  const token = ++swapToken;
  setTheme(i);
  document.title = \`King's Style | \${SHOES[i].name} · Sneakers\`;
  if (REDUCED){
    shoeLayers.forEach((l, k) => l.classList.toggle("on", k === i));
  } else {
    const oldL = shoeLayers[prev], newL = shoeLayers[i];
    oldL.classList.add("on");
    oldL.animate(
      [{ transform: "translateX(0%) rotate(0deg)", opacity: 1 },
       { transform: \`translateX(\${-dir * 34}%) rotate(\${-dir * 7}deg)\`, opacity: 0 }],
      { duration: 380, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" });
    newL.classList.add("on");
    newL.animate(
      [{ transform: \`translateX(\${dir * 34}%) rotate(\${dir * 7}deg)\`, opacity: 0 },
       { transform: "translateX(0%) rotate(0deg)", opacity: 1 }],
      { duration: 820, delay: 380, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
    setTimeout(() => { oldL.classList.remove("on"); oldL.getAnimations().forEach(a => a.cancel()); }, 400);
  }
  swapGiant(SHOES[i].name, token);
  slideText(mNumEl, String(i + 1).padStart(2, "0"));
  slideText(mNameEl, SHOES[i].name);
  slideText(mColEl, \`Running · \${SHOES[i].colour}\`);
  updateSelector(i);
  setAvatar(i);
  if (!REDUCED){
    shadowEl.animate([{ opacity: 1 }, { opacity: 0.35, offset: 0.5 }, { opacity: 1 }],
      { duration: 1100, easing: "ease-in-out" });
  }
}
function requestGo(i, dir){
  i = clamp(i, 0, 11);
  if (i === cur) return;
  const now = performance.now();
  const d = dir ?? (i > cur ? 1 : -1);
  if (now < busyUntil){
    queued = { i, dir: d };
    if (!queuedTimer){
      queuedTimer = setTimeout(() => {
        queuedTimer = null;
        if (!queued) return;
        const q = queued; queued = null;
        busyUntil = performance.now() + 1200;
        executeGo(q.i, q.dir);
      }, Math.max(0, busyUntil - now));
    }
    return;
  }
  busyUntil = now + 1200;
  executeGo(i, d);
}
function stepClamped(dir){
  const t = clamp(cur + dir, 0, 11);
  if (t === cur) return;
  requestGo(t, dir);
}

/* ================= INPUTS (prompt section 7) ================= */
$("#prevBtn").addEventListener("click", () => { userInteracted(); stepClamped(-1); });
$("#nextBtn").addEventListener("click", () => { userInteracted(); stepClamped(1); });
addEventListener("keydown", e => {
  if (e.key === "ArrowRight"){ userInteracted(); e.preventDefault(); stepClamped(1); }
  else if (e.key === "ArrowLeft"){ userInteracted(); e.preventDefault(); stepClamped(-1); }
  else if ((e.key === "b" || e.key === "B") && !e.metaKey && !e.ctrlKey && !e.altKey){ userInteracted(); addToBag(); }
});
/* wheel stepping with impulse/sustained detection (desktop layout only) */
let wHist = [], wPrevA = 0, wLastT = 0, wLastDir = 0, wArmed = true, wLastStepAt = 0, wQueuedDir = 0, wTimer = null;
function requestStep(dir){
  const now = performance.now();
  if (now - wLastStepAt >= 1200){
    wLastStepAt = now;
    stepClamped(dir);
  } else {
    wQueuedDir = dir;
    if (!wTimer){
      wTimer = setTimeout(() => {
        wTimer = null;
        if (wQueuedDir){ wLastStepAt = performance.now(); stepClamped(wQueuedDir); wQueuedDir = 0; }
      }, 1200 - (now - wLastStepAt));
    }
  }
}
addEventListener("wheel", e => {
  if (isSmall()) return;
  e.preventDefault();
  userInteracted();
  const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
  const dx = e.deltaMode === 1 ? e.deltaX * 33 : e.deltaMode === 2 ? e.deltaX * innerHeight : e.deltaX;
  const d = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
  if (d === 0) return;
  const dir = Math.sign(d), a = Math.abs(d);
  const now = performance.now();
  if (now - wLastT > 180 || (wLastDir !== 0 && dir !== wLastDir)){ wHist = []; wArmed = true; }
  if (a < wPrevA * 0.97) wArmed = true;
  const last4 = wHist.slice(-4);
  const avg = last4.length ? last4.reduce((s, v) => s + v, 0) / last4.length : 0;
  const impulse = wArmed && (wHist.length === 0 || a > avg * 1.35 + 2);
  const sustained = wHist.length >= 2 && a >= avg * 0.98 && a >= 8 && now - wLastStepAt >= 1200;
  wHist.push(a);
  if (wHist.length > 12) wHist.shift();
  wPrevA = a; wLastDir = dir; wLastT = now;
  if (impulse || sustained){ requestStep(dir); wArmed = false; }
}, { passive: false });
/* touch swipe */
let swX = null, swY = null;
stage.addEventListener("touchstart", e => {
  const t = e.touches[0]; swX = t.clientX; swY = t.clientY;
}, { passive: true });
stage.addEventListener("touchend", e => {
  if (swX === null) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - swX, dy = t.clientY - swY;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)){
    userInteracted();
    stepClamped(dx < 0 ? 1 : -1);
  }
  swX = swY = null;
}, { passive: true });

/* ================= PARALLAX + IDLE FLOAT (one rAF loop) ================= */
let tx = 0, ty = 0, mx = 0, my = 0;
if (matchMedia("(pointer:fine)").matches && !REDUCED){
  addEventListener("pointermove", e => {
    if (isSmall()) return;
    tx = (e.clientX / innerWidth) * 2 - 1;
    ty = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });
  document.addEventListener("mouseleave", () => { tx = 0; ty = 0; });
}
let subAnim = null;
function loop(now){
  requestAnimationFrame(loop);
  if (REDUCED || isSmall()) return;
  mx += (tx - mx) * 0.07;
  my += (ty - my) * 0.07;
  document.querySelectorAll(".px").forEach(el => {
    const dpth = +el.dataset.d || 0;
    el.style.translate = \`\${-mx * dpth * U}px \${-my * dpth * 0.6 * U}px\`;
  });
  if (introDone){
    const bob = Math.sin((now - bobT0) * 2 * Math.PI / 4200);
    shoeFloat.style.transform =
      \`translate3d(\${mx * 8 * U}px, \${bob * -7 * U}px, 0) rotateY(\${mx * 9}deg) rotateX(\${-my * 5}deg)\`;
    shadowEl.style.scale = \`\${1 + bob * 0.05} 1\`;
  }
  if (subAnim){
    const t = clamp((now - subAnim.t0) / 900, 0, 1);
    const e = 1 - Math.pow(1 - t, 3);
    const v = subAnim.from + (subAnim.to - subAnim.from) * e;
    $("#priceTxt").innerHTML = \`UGX \${Math.round(v).toLocaleString("en-US")} / <span class="tipc">UGX 555,000</span>\`;
    if (t >= 1) subAnim = null;
  }
}

/* ================= ADD TO BAG (prompt section 9) ================= */
let bagN = 0, subtotal = 488400, flying = false;
const bagBadge = $("#bagBadge"), keyB = document.querySelector("#actB .key");
function landBag(){
  flying = false;
  bagN++;
  bagBadge.textContent = bagN;
  bagBadge.classList.add("show");
  if (!REDUCED){
    bagBadge.animate(
      [{ transform: "scale(0)" }, { transform: "scale(1.35)", offset: 0.6 }, { transform: "scale(1)" }],
      { duration: 480, easing: "ease-out", fill: "backwards" });
    keyB.animate(
      [{ transform: "scale(1,1)" }, { transform: "scale(1.28,.8)" }, { transform: "scale(.9,1.1)" }, { transform: "scale(1,1)" }],
      { duration: 520, easing: "ease-out" });
  }
  const target = Math.min(555000, 488400 + 518000);
  if (REDUCED){
    subtotal = target;
    $("#priceTxt").innerHTML = \`UGX \${Math.round(target).toLocaleString("en-US")} / <span class="tipc">UGX 555,000</span>\`;
  } else {
    subAnim = { from: subtotal, to: target, t0: performance.now() };
    subtotal = target;
  }
  $("#fillbar").style.width = "100%";
  $("#shipLabel").textContent = "you ship free";
}
function addToBag(){
  userInteracted();
  if (flying) return;
  if (REDUCED){ landBag(); return; }
  flying = true;
  const r = shoeWrapEl.getBoundingClientRect();
  const kr = keyB.getBoundingClientRect();
  const shoe = SHOES[cur];
  const fly = document.createElement("div");
  fly.className = "flyer";
  fly.style.left = r.left + "px";
  fly.style.top = r.top + "px";
  fly.style.width = r.width + "px";
  fly.style.height = r.height + "px";
  fly.style.transformOrigin = "0 0";
  const box = document.createElement("div");
  box.className = "fitbox";
  let wpc, hpc, lpc, tpc;
  if (shoe.ar >= BOXAR){ wpc = 100; hpc = BOXAR / shoe.ar * 100; lpc = 0; tpc = 100 - hpc; }
  else { hpc = 100; wpc = shoe.ar / BOXAR * 100; tpc = 0; lpc = (100 - wpc) / 2; }
  box.style.cssText = \`position:absolute;width:\${wpc}%;height:\${hpc}%;left:\${lpc}%;top:\${tpc}%\`;
  const fit = makeFit(shoe, SRC[shoe.src].main);
  fit.style.position = "absolute"; fit.style.inset = "0";
  box.appendChild(fit);
  fly.appendChild(box);
  document.body.appendChild(fly);
  const endS = 0.1;
  const endX = kr.left + kr.width / 2 - r.width * endS / 2;
  const endY = kr.top + kr.height / 2 - r.height * endS / 2;
  const cxp = (r.left + endX) / 2 + 0.1 * (endX - r.left);
  const cyp = Math.min(r.top, endY) - 160;
  const frames = [];
  for (let k = 0; k <= 16; k++){
    const t = k / 16;
    const x = Math.pow(1 - t, 2) * r.left + 2 * (1 - t) * t * cxp + t * t * endX;
    const y = Math.pow(1 - t, 2) * r.top + 2 * (1 - t) * t * cyp + t * t * endY;
    frames.push({
      transform: \`translate(\${x - r.left}px, \${y - r.top}px) scale(\${1 - 0.9 * t}) rotate(\${-18 * t}deg)\`,
      opacity: t > 0.92 ? "0" : "1",
    });
  }
  const anim = fly.animate(frames, { duration: 950, easing: "cubic-bezier(.45,0,.35,1)", fill: "forwards" });
  anim.onfinish = () => { fly.remove(); landBag(); };
}
$("#actB").addEventListener("click", addToBag);

/* ================= INTRO (prompt section 10) ================= */
function finishIntro(){
  if (introDone) return;
  introDone = true;
  bobT0 = performance.now();
  if (!REDUCED && !interacted){
    autoplayTimer = setInterval(() => {
      requestGo((cur + 1) % 12, 1);
    }, 4200);
  }
}
function startIntro(){
  if (startIntro.done) return;
  startIntro.done = true;
  stage.classList.remove("pre");
  document.documentElement.classList.remove("notr");
  if (REDUCED){ introDone = true; return; }
  const anims = [];
  const add = (el, frames, opts) => { anims.push(el.animate(frames, opts)); };
  [...giant.querySelectorAll(".ch")].forEach((ch, k) => {
    add(ch, [{ transform: "translateY(105%)" }, { transform: "translateY(0)" }],
      { duration: 1000, delay: 120 + k * 45, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
  });
  add(shoeFloat, [
    { opacity: 0, transform: "translateY(-14%) scale(.94) rotate(-4deg)" },
    { opacity: 1, offset: 0.35 },
    { transform: "translateY(1.2%) scale(1.005) rotate(.4deg)", offset: 0.72 },
    { opacity: 1, transform: "none" },
  ], { duration: 1500, delay: 380, easing: "cubic-bezier(.33,1,.68,1)", fill: "backwards" });
  add(shadowEl, [{ opacity: 0, transform: "scale(.5,.6)" }, { opacity: 1, transform: "scale(1,1)" }],
    { duration: 1300, delay: 520, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
  const fadeUp = (el, delay) => add(el,
    [{ opacity: 0, transform: \`translateY(\${14 * U}px)\` }, { opacity: 1, transform: "none" }],
    { duration: 800, delay, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
  fadeUp(document.querySelector(".acct"), 650);
  fadeUp($("#sneakersWord"), 720);
  document.querySelectorAll(".prod .list .row").forEach((el, k) => fadeUp(el, 800 + k * 90));
  fadeUp(document.querySelector(".descTxt"), 1000);
  fadeUp($("#ship"), 1080);
  [$("#actX"), $("#actY"), $("#actB")].forEach((el, k) => fadeUp(el, 1120 + k * 70));
  [$("#prevBtn"), $("#nextBtn")].forEach((el, k) => {
    add(el, [{ opacity: 0, transform: "scale(.55)" }, { opacity: 1, transform: "scale(1)" }],
      { duration: 700, delay: 760 + k * 55, easing: "cubic-bezier(.34,1.56,.64,1)", fill: "backwards" });
  });
  thumbEls.forEach((el, k) => {
    const disc = el.querySelector(".disc");
    const toS = el.classList.contains("sel") ? "scale(.88)" : "scale(1)";
    add(disc, [{ opacity: 0, transform: "scale(.55)" }, { opacity: 1, transform: toS }],
      { duration: 700, delay: 760 + k * 55, easing: "cubic-bezier(.34,1.56,.64,1)", fill: "backwards" });
  });
  add($("#pillBox"), [{ clipPath: "inset(60% 0 0 0 round 999px)" }, { clipPath: "inset(0 round 999px)" }],
    { duration: 700, delay: 980, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
  Promise.allSettled(anims.map(a => a.finished)).then(finishIntro);
  setTimeout(finishIntro, 4000);
}

/* ================= INIT ================= */
setUnits();
document.documentElement.classList.add("notr");
setTheme(5);
buildGiant("Aero Drift");
shoeLayers[cur].classList.add("on");
document.title = "King's Style | Aero Drift · Sneakers";
setAvatar(cur);
updateSelector(cur);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => measureGk(SHOES[cur].name));
addEventListener("resize", () => {
  setUnits();
  measureGk(SHOES[cur].name);
  pillX = null;
  updateSelector(cur);
});
requestAnimationFrame(loop);
if (REDUCED){
  stage.classList.remove("pre");
  document.documentElement.classList.remove("notr");
  introDone = true;
} else {
  const firstImgs = [SRC.A.main, SRC.B.main, SRC.V.main].map(u => {
    const im = new Image();
    im.src = u;
    return im.decode ? im.decode().catch(() => {}) : Promise.resolve();
  });
  Promise.race([
    Promise.all([document.fonts ? document.fonts.ready : Promise.resolve(), ...firstImgs]),
    new Promise(r => setTimeout(r, 2500)),
  ]).then(startIntro);
  setTimeout(startIntro, 4000);
}
<\/script>
</body>
</html>
`,Ju=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | VESTRA Outerwear</title>
<meta name="description" content="VESTRA men's outerwear: Alpine Puffer, Ridge Fleece, Drift Shell and Harbor Parka. Virtual try-on.">
<link rel="icon" href="data:,">
<style>
@font-face{font-family:"Inter";font-weight:100 900;font-display:swap;src:url(https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2) format("woff2")}
@font-face{font-family:"Archivo";font-weight:800;font-stretch:125%;font-display:swap;src:url(https://fonts.gstatic.com/s/archivo/v25/k3k6o8UDI-1M0wlSV9XAw6lQkqWY8Q8EsJaRE-NWIDdgffTTtDRZ9xdp.woff2) format("woff2")}
:root{
  --bg:#DEE4E8; --nav:#F5F7F8; --ink:#18222D; --muted:#56616A; --white:#FFFFFF;
  --navline:rgba(24,34,45,.06); --dashidle:rgba(24,34,45,.22); --track:rgba(24,34,45,.10);
  --u:1px;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;overflow:hidden;background:var(--bg)}
body{font-family:"Inter",system-ui,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased}
button,a{color:inherit;background:none;border:0;font:inherit;cursor:pointer;text-decoration:none;font-family:inherit}

#hero{position:fixed;inset:0;overflow:hidden;touch-action:none;background:var(--bg)}
#plates{position:absolute;left:0;top:0;width:2048px;height:1360px;transform-origin:0 0;will-change:transform}
#plates img{position:absolute;inset:0;width:100%;height:100%;user-select:none;-webkit-user-drag:none}
#plates img.wear{opacity:0}
#plates img.wear.on{opacity:1}

/* nav */
#nav{
  position:absolute;top:0;left:0;right:0;z-index:5;
  height:max(44px, calc(44 * var(--u)));background:var(--nav);
  border-bottom:1px solid var(--navline);
  display:flex;align-items:center;justify-content:space-between;
  padding:0 max(14px, calc(19 * var(--u)));
}
#collections{display:inline-flex;align-items:center;gap:max(6px, calc(8 * var(--u)));font-size:max(13px, calc(14.5 * var(--u)));font-weight:400;letter-spacing:-.005em}
#collections svg{width:calc(10 * var(--u));min-width:8px;height:auto;display:block}
#wordmark{
  position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  font-family:"Archivo",sans-serif;font-weight:800;font-stretch:125%;
  font-size:max(17px, calc(19.5 * var(--u)));letter-spacing:.01em;line-height:1;white-space:nowrap;
}
.navicons{display:flex;align-items:center;gap:max(18px, calc(26 * var(--u)))}
.navicons .icbtn{position:relative;width:max(20px, calc(22 * var(--u)));height:max(20px, calc(22 * var(--u)));display:grid;place-items:center;padding:0}
.navicons .icbtn svg{width:100%;height:100%;display:block}
#bagBadge2{
  position:absolute;top:calc(-8 * var(--u));right:calc(-9 * var(--u));
  width:max(14px, calc(15 * var(--u)));height:max(14px, calc(15 * var(--u)));border-radius:50%;
  background:var(--ink);color:#fff;font-size:max(9px, calc(9.5 * var(--u)));font-weight:500;
  display:grid;place-items:center;box-shadow:0 0 0 1.5px var(--nav);
}

/* left copy */
#copy{position:absolute;left:calc(42 * var(--u));top:calc(50vh - 183 * var(--u));z-index:3}
.eyebrow{font-size:calc(11.4 * var(--u));font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:var(--muted);line-height:1}
.mask{overflow:hidden;position:relative}
.mask .roll{display:inline-block;white-space:nowrap}
#titleMask{margin-top:calc(16 * var(--u));font-size:calc(55.7 * var(--u));font-weight:400;letter-spacing:-.022em;line-height:1.12;height:1.12em}
#priceMask{margin-top:calc(12 * var(--u));font-size:calc(26.5 * var(--u));font-weight:400;letter-spacing:-.01em;line-height:1.2;height:1.2em}
#shopBtn{
  margin-top:calc(26 * var(--u));display:inline-flex;align-items:center;gap:calc(12 * var(--u));
  height:calc(42 * var(--u));padding:0 calc(20 * var(--u));
  border:1px solid var(--ink);font-size:calc(14.5 * var(--u));font-weight:400;
  transition:background .3s,color .3s;
}
#shopBtn:hover{background:var(--ink);color:var(--white)}
#shopBtn svg{width:calc(15 * var(--u));height:auto;display:block}

/* store tag (King's Style) */
#storeTag{
  position:absolute;left:calc(42 * var(--u));bottom:calc(34 * var(--u));z-index:3;
  font-size:calc(10 * var(--u));font-weight:500;letter-spacing:.22em;text-transform:uppercase;
  color:var(--muted);line-height:1.7;
}

/* rail + pagination + indicator */
#rail{position:absolute;inset:0;z-index:2;pointer-events:none}
.pack{position:absolute;pointer-events:auto;cursor:pointer;background-repeat:no-repeat}
#dots{position:absolute;z-index:3;display:flex;align-items:center;gap:calc(5 * var(--u))}
#dots i{width:calc(5 * var(--u));height:calc(2 * var(--u));min-height:2px;border-radius:2px;background:var(--dashidle);transition:width .35s cubic-bezier(.22,.61,.36,1),background .35s}
#dots i.on{width:calc(20 * var(--u));background:var(--ink)}
#indicator{position:absolute;right:calc(17 * var(--u));top:calc(50vh - 234 * var(--u));width:calc(3 * var(--u));height:calc(69 * var(--u));border-radius:3px;background:var(--track);z-index:3}
#indicator i{position:absolute;left:0;top:0;width:100%;height:50%;background:var(--ink);border-radius:3px;display:block}

/* cart pill */
#pill{
  position:absolute;left:50%;transform:translateX(-50%);bottom:calc(52 * var(--u));
  width:calc(474 * var(--u));height:calc(60 * var(--u));z-index:5;
  background:#fff;border-radius:calc(10 * var(--u));
  box-shadow:0 calc(6 * var(--u)) calc(24 * var(--u)) rgba(24,34,45,.08),0 1px 2px rgba(24,34,45,.05);
  display:flex;align-items:center;padding:0 calc(10 * var(--u)) 0 calc(12 * var(--u));
}
.pillthumb{width:calc(42 * var(--u));height:calc(42 * var(--u));border-radius:calc(4 * var(--u));overflow:hidden;display:flex;align-items:center;justify-content:center;flex:none}
.pillmeta{margin-left:calc(15 * var(--u));flex:1;min-width:0;line-height:1.25}
.pillname{font-size:calc(13 * var(--u));font-weight:500;letter-spacing:.01em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pillsub{font-size:calc(11.5 * var(--u));font-weight:400;color:var(--muted);margin-top:3px}
.pillprice{font-size:calc(14 * var(--u));font-weight:400;margin-right:calc(25 * var(--u));white-space:nowrap}
.pillbtn{
  display:flex;align-items:center;gap:calc(9 * var(--u));height:calc(40 * var(--u));
  padding:0 calc(15 * var(--u)) 0 calc(13 * var(--u));
  background:var(--ink);color:#fff;font-size:calc(14 * var(--u));font-weight:400;border-radius:calc(6 * var(--u));
  flex:none;
}
.pillbtn svg{width:calc(14 * var(--u));height:auto;display:block}

#dragHint{
  position:absolute;right:calc(44 * var(--u));bottom:calc(66 * var(--u));z-index:3;
  display:flex;align-items:center;gap:calc(12 * var(--u));
  font-size:calc(14.5 * var(--u));font-weight:400;
}
#dragHint svg{width:calc(15 * var(--u));height:auto;display:block}

/* loading tiles */
#tiles{
  position:fixed;inset:0;z-index:20;display:grid;
  grid-template-columns:repeat(10,1fr);grid-template-rows:repeat(6,1fr);
}
#tiles i{background:var(--nav);display:block}

/* ===== Phone layout (prompt section 10) ===== */
@media (max-width:819px){
  #nav{height:52px;padding:0 16px}
  #collections{font-size:14px;gap:6px}
  #collections svg{width:8px}
  #wordmark{font-size:19px}
  .navicons{gap:20px}
  .navicons .icbtn{width:21px;height:21px}
  #bagBadge2{width:15px;height:15px;font-size:9px;top:-8px;right:-9px}
  #copy{left:20px;right:20px;top:76px}
  .eyebrow{font-size:10.5px}
  #titleMask{font-size:clamp(34px,10vw,44px);margin-top:12px;height:1.12em}
  #priceMask{font-size:19px;margin-top:8px}
  #shopBtn{height:38px;padding:0 16px;font-size:13.5px;margin-top:16px}
  #shopBtn svg{width:13px}
  #storeTag{display:none}
  #dragHint,#indicator{display:none}
  #pill{left:12px;right:12px;width:auto;height:58px;transform:none;bottom:calc(12px + env(safe-area-inset-bottom));border-radius:12px;padding:0 10px 0 12px}
  .pillthumb{width:40px;height:40px}
  .pillmeta{margin-left:12px}
  .pillname{font-size:12px}
  .pillsub{font-size:11px}
  .pillprice{font-size:13px;margin-right:16px}
  .pillbtn{height:40px;padding:0 13px;font-size:13px;border-radius:8px}
  .pillbtn svg{width:13px}
  #tiles{grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(9,1fr)}
  #plates{
    -webkit-mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent),linear-gradient(180deg,transparent,#000 9%,#000 91%,transparent);
            mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent),linear-gradient(180deg,transparent,#000 9%,#000 91%,transparent);
    -webkit-mask-composite:source-in;mask-composite:intersect;
  }
}
@media (max-width:819px) and (max-height:520px){
  #copy{top:64px}
  #titleMask{font-size:28px}
  #priceMask{font-size:16px}
  #shopBtn{height:34px}
}
@media (prefers-reduced-motion: reduce){
  #dots i,#shopBtn{transition:none !important}
}
</style>
<style id="ks-unify">#nav #collections,#nav #wordmark,#nav .navicons .icbtn:first-of-type{display:none!important}</style>
<style id="ks-nocart">#navBag,#nav{display:none!important}</style>
</head>
<body>
<div id="hero">
  <div id="plates"></div>

  <nav id="nav">
    <button id="collections">Collections
      <svg viewBox="0 0 10 10" fill="none" stroke="var(--ink)" stroke-width="1.4" aria-hidden="true"><path d="M2 3.5l3 3 3-3"/></svg>
    </button>
    <div id="wordmark">VESTRA</div>
    <div class="navicons">
      <button class="icbtn" aria-label="Account">
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--ink)" stroke-width="1.5" aria-hidden="true">
          <circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.2-3.8 4-5.5 7.5-5.5s6.3 1.7 7.5 5.5"/>
        </svg>
      </button>
      <button class="icbtn" id="navBag" aria-label="Bag, 2 items">
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--ink)" stroke-width="1.5" aria-hidden="true">
          <path d="M5 8h14l-1 12.5H6z"/><path d="M8.5 10V6.8a3.5 3.5 0 0 1 7 0V10"/>
        </svg>
        <span id="bagBadge2">2</span>
      </button>
    </div>
  </nav>

  <div id="copy">
    <div class="eyebrow">New season · Men</div>
    <h1 class="mask" id="titleMask"><span class="roll" id="titleTxt">Alpine Puffer</span></h1>
    <div class="mask" id="priceMask"><span class="roll" id="priceTxt">UGX 880,600</span></div>
    <button id="shopBtn">Shop Now
      <svg viewBox="0 0 15 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>
    </button>
  </div>

  <div id="storeTag">Men · Adults 18+</div>

  <div id="rail"></div>
  <div id="dots" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div>
  <div id="indicator" aria-hidden="true"><i></i></div>

  <div id="pill">
    <div class="pillthumb" id="pillThumb"></div>
    <div class="pillmeta" id="pillMeta">
      <div class="pillname" id="pillName">Alpine Puffer Jacket</div>
      <div class="pillsub" id="pillSub">Ice Grey</div>
    </div>
    <div class="pillprice" id="pillPrice">UGX 880,600</div>
    <button class="pillbtn" id="pillBtn">
      <svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.3" aria-hidden="true"><path d="M3.5 5.5h9l-.7 8h-7.6z"/><path d="M6 7V4.6a2 2 0 0 1 4 0V7"/></svg>
      Add to cart
    </button>
  </div>

  <div id="dragHint">Drag to explore
    <svg viewBox="0 0 15 16" fill="none" stroke="var(--ink)" stroke-width="1.4" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>
  </div>
</div>

<div id="tiles" aria-hidden="true"></div>

<script>
"use strict";
/* ================= DATA (prompt sections 1, 2) ================= */
const PRE = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";
const _px = (f, w) => "https://images.higgs.ai/?default=1&output=webp&url=" + encodeURIComponent(PRE + f) + "&w=" + w + "&q=85";
const PHONE0 = innerWidth < 820;
const PLATE_W = PHONE0 ? 1280 : 2048;
const SHEET_W = PHONE0 ? 1024 : 2048;
const SHEET_URL = _px("hf_20261115_071304_55f839b8-7976-43af-8b07-b439c6be0936.png", SHEET_W);
const BOXES = [[134,79,760,863],[1138,79,790,863],[137,1024,748,901],[1146,1011,776,966]];
const PROD = [
  {title:"Alpine Puffer", price:"UGX 880,600", pill:"Alpine Puffer Jacket", sub:"Ice Grey"},
  {title:"Ridge Fleece", price:"UGX 547,600", pill:"Ridge Fleece Jacket", sub:"Sage"},
  {title:"Drift Shell", price:"UGX 725,200", pill:"Drift Shell Jacket", sub:"Light Grey"},
  {title:"Harbor Parka", price:"UGX 1,050,800", pill:"Harbor Parka", sub:"Navy"},
];
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const hero = $("#hero"), platesEl = $("#plates"), railEl = $("#rail"), dotsEl = $("#dots");
let U = 1, PL = { ps: 1, ox: 0, oy: 0, stageTop: 0, stageH: 0 };
const isPhone = () => innerWidth < 820;

/* plates: base + wear 0..3 */
const plateFiles = [
  "hf_20261115_071307_1d0f42d5-b05f-4e21-bf76-f52fb4b12bb5.png",
  "hf_20261115_071402_80cf9c12-dd74-45cf-a639-1f8580543ff3.png",
  "hf_20261115_071402_63307d14-96fd-4b18-bae5-034018df0692.png",
  "hf_20261115_071402_01ef6ea1-a2e6-4d0d-83ce-cbae31202ccc.png",
  "hf_20261115_071400_47a4d43c-8f7c-4f0a-b860-1dc753202b92.png",
];
const plateImgs = plateFiles.map((f, i) => {
  const im = document.createElement("img");
  im.src = _px(f, PLATE_W);
  im.alt = "";
  im.decoding = "async";
  if (i > 0){ im.className = "wear"; if (i === 1) im.classList.add("on"); }
  platesEl.appendChild(im);
  return im;
});
const wearEls = plateImgs.slice(1);

/* ================= SCALING (prompt sections 5, 10) ================= */
function setUnits(){
  U = isPhone() ? innerWidth / 390 : Math.min(innerWidth / 1440, innerHeight / 900);
  document.documentElement.style.setProperty("--u", U + "px");
}
function layoutPlates(){
  if (isPhone()){
    const shop = $("#shopBtn").getBoundingClientRect();
    const stageTop = shop.bottom + 8;
    const stageH = Math.max(1, innerHeight - 82 - stageTop);
    const ps = Math.min(stageH / 1080, 0.64 * innerWidth / 600);
    const ox = 0.39 * innerWidth - 1012 * ps;
    const oy = stageTop - 120 * ps;
    PL = { ps, ox, oy, stageTop, stageH };
  } else {
    const ps = Math.max(innerWidth / 2048, innerHeight / 1360);
    const ox = (innerWidth - 2048 * ps) / 2;
    let oy = (innerHeight - 1360 * ps) / 2;
    const navH = Math.max(44 * U, 40);
    oy = Math.min(0, Math.max(oy, navH + 18 * U - 150 * ps));
    PL = { ps, ox, oy, stageTop: 0, stageH: innerHeight };
  }
  platesEl.style.transform = \`translate(\${PL.ox}px, \${PL.oy}px) scale(\${PL.ps})\`;
}
function railScale(){ return isPhone() ? 0.29 * PL.ps : 0.335 * U; }
function railCy(){ return isPhone() ? PL.stageTop + 0.40 * PL.stageH : innerHeight / 2 - 13 * U; }
function slotLeft(slot){
  if (isPhone()) return innerWidth - (slot === 0 ? 102 : 10) * U;
  return innerWidth - (slot === 0 ? 393 : 120) * U;
}
function makePackInner(i, k){
  const [bx, by, bw, bh] = BOXES[i];
  const d = document.createElement("div");
  d.style.width = bw * k + "px";
  d.style.height = bh * k + "px";
  d.style.backgroundImage = \`url("\${SHEET_URL}")\`;
  d.style.backgroundSize = \`\${2048 * k}px \${2048 * k}px\`;
  d.style.backgroundPosition = \`\${-bx * k}px \${-by * k}px\`;
  d.style.backgroundRepeat = "no-repeat";
  return d;
}
function sizePackEl(el, i, k){
  const [bx, by, bw, bh] = BOXES[i];
  el.style.width = bw * k + "px";
  el.style.height = bh * k + "px";
  el.style.backgroundImage = \`url("\${SHEET_URL}")\`;
  el.style.backgroundSize = \`\${2048 * k}px \${2048 * k}px\`;
  el.style.backgroundPosition = \`\${-bx * k}px \${-by * k}px\`;
}
let railEls = [], railProds = [1, 2];
function layoutRailEls(){
  const k = railScale(), cy = railCy();
  railEls.forEach((el, slot) => {
    const i = railProds[slot];
    sizePackEl(el, i, k);
    el.style.left = slotLeft(slot) + "px";
    el.style.top = (cy - BOXES[i][3] * k / 2) + "px";
  });
  const s = k;
  dotsEl.style.left = slotLeft(0) + "px";
  dotsEl.style.top = (isPhone() ? cy + 500 * s : innerHeight / 2 + 190 * U) + "px";
}
function rebuildRail(T, animateIn){
  railEls.forEach(el => el.remove());
  railProds = [(T + 1) % 4, (T + 2) % 4];
  railEls = railProds.map((pi, slot) => {
    const el = document.createElement("div");
    el.className = "pack";
    el.dataset.prod = pi;
    el.addEventListener("click", () => {
      if (performance.now() < suppressUntil) return;
      userHoldUntil = performance.now() + 6000;
      goTo(pi);
    });
    railEl.appendChild(el);
    return el;
  });
  layoutRailEls();
  if (animateIn && !REDUCED){
    railEls.forEach(el => {
      el.animate(
        [{ transform: \`translateX(\${45 * U}px)\`, opacity: 0 }, { transform: "translateX(0)", opacity: 1 }],
        { duration: 350, easing: "cubic-bezier(.22,.61,.36,1)", fill: "backwards" });
    });
  }
}
function setDash(T){
  [...dotsEl.children].forEach((dEl, k) => dEl.classList.toggle("on", k === T));
}
function setPillThumb(i){
  const wrap = $("#pillThumb");
  wrap.innerHTML = "";
  const thumbPx = isPhone() ? 40 : 42 * U;
  const k = thumbPx * 0.92 / BOXES[i][2];
  wrap.appendChild(makePackInner(i, k));
}
function setPillAll(T){
  setPillThumb(T);
  $("#pillName").textContent = PROD[T].pill;
  $("#pillSub").textContent = PROD[T].sub;
  $("#pillPrice").textContent = PROD[T].price;
}
function fadePillTo(T){
  if (REDUCED){ setPillAll(T); return; }
  const els = [$("#pillThumb"), $("#pillMeta"), $("#pillPrice")];
  els.forEach(el => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: "linear", fill: "forwards" }));
  setTimeout(() => {
    setPillAll(T);
    els.forEach(el => {
      el.getAnimations().forEach(a => a.cancel());
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "linear", fill: "backwards" });
    });
  }, 150);
}

/* ================= SWAP (prompt section 7, 1200 ms) ================= */
let cur = 0, swapping = false, swapTarget = -1, queued = null;
let titleSpan = $("#titleTxt"), priceSpan = $("#priceTxt");
function rollSpan(span, newText, mask){
  const old = span;
  old.style.position = "absolute"; old.style.left = "0"; old.style.top = "0";
  const ns = document.createElement("span");
  ns.className = "roll";
  if (span.id) ns.id = span.id;
  ns.textContent = newText;
  ns.style.position = "absolute"; ns.style.left = "0"; ns.style.top = "0";
  ns.style.transform = "translateY(105%)";
  mask.appendChild(ns);
  old.animate([{ transform: "translateY(0)" }, { transform: "translateY(-105%)" }],
    { duration: 250, delay: 100, easing: "cubic-bezier(.55,0,.8,.3)", fill: "forwards" });
  ns.animate([{ transform: "translateY(105%)" }, { transform: "translateY(0)" }],
    { duration: 450, delay: 350, easing: "cubic-bezier(.22,.61,.36,1)", fill: "backwards" });
  setTimeout(() => {
    old.remove();
    ns.style.position = ""; ns.style.left = ""; ns.style.top = ""; ns.style.transform = "";
  }, 1250);
  return ns;
}
function launchFlyer(T){
  const k = railScale();
  const [bx, by, bw, bh] = BOXES[T];
  const slotIdx = railProds.indexOf(T);
  const useSlot = slotIdx >= 0 ? slotIdx : 0;
  const sLeft = slotLeft(useSlot);
  const sTop = railCy() - bh * k / 2;
  const fly = makePackInner(T, k);
  fly.classList.add("pack");
  fly.style.position = "fixed";
  fly.style.left = sLeft + "px";
  fly.style.top = sTop + "px";
  fly.style.zIndex = "4";
  fly.style.pointerEvents = "none";
  fly.style.transformOrigin = "center";
  hero.appendChild(fly);
  const startCx = sLeft + bw * k / 2, startCy = sTop + bh * k / 2;
  const endCx = PL.ox + 1012 * PL.ps, endCy = PL.oy + 710 * PL.ps;
  const endFactor = (0.86 * 600 * PL.ps) / (760 * k);
  const dx = endCx - startCx, dy = endCy - startCy;
  fly.animate(
    [{ transform: "translate(0px,0px) scale(1)" },
     { transform: \`translate(\${dx}px,\${dy}px) scale(\${endFactor})\` }],
    { duration: 950, delay: 60, easing: "cubic-bezier(.22,.9,.3,1)", fill: "backwards" });
  const inRail = slotIdx >= 0;
  const opFrames = inRail
    ? [{ opacity: 1, offset: 0 }, { opacity: 1, offset: 0.45 }, { opacity: 0.6, offset: 0.72 }, { opacity: 0, offset: 1 }]
    : [{ opacity: 0, offset: 0 }, { opacity: 1, offset: 0.18 }, { opacity: 1, offset: 0.45 }, { opacity: 0.6, offset: 0.72 }, { opacity: 0, offset: 1 }];
  const oa = fly.animate(opFrames, { duration: 1010, delay: 60, easing: "ease-in-out", fill: "backwards" });
  oa.onfinish = () => fly.remove();
  setTimeout(() => fly.remove(), 1250);
}
function instantApply(T){
  cur = T;
  wearEls.forEach((el, i) => el.classList.toggle("on", i === T));
  titleSpan.textContent = PROD[T].title;
  priceSpan.textContent = PROD[T].price;
  rebuildRail(T, false);
  setDash(T);
  setPillAll(T);
}
function startSwap(T){
  swapping = true; swapTarget = T;
  const A = cur;
  const wA = wearEls[A], wT = wearEls[T];
  wA.style.zIndex = "1";
  wT.style.zIndex = "2";
  wT.classList.add("on");
  titleSpan = rollSpan(titleSpan, PROD[T].title, $("#titleMask"));
  priceSpan = rollSpan(priceSpan, PROD[T].price, $("#priceMask"));
  railEls.forEach(el => el.animate([{ opacity: 1 }, { opacity: 0 }],
    { duration: 200, delay: 100, easing: "linear", fill: "forwards" }));
  launchFlyer(T);
  const wa = wT.animate([{ opacity: 0 }, { opacity: 1 }],
    { duration: 760, delay: 420, easing: "cubic-bezier(.45,0,.25,1)", fill: "backwards" });
  wa.onfinish = () => { wA.classList.remove("on"); };
  setTimeout(() => {
    rebuildRail(T, true);
    setDash(T);
    fadePillTo(T);
  }, 600);
  setTimeout(() => {
    swapping = false; cur = T; swapTarget = -1;
    wearEls.forEach(el => { el.style.zIndex = ""; });
    const q = queued; queued = null;
    if (q !== null && q !== cur) startSwap(q);
    else nextAt = performance.now() + 2000;
  }, 1200);
}
function goTo(T){
  /* exact target queued (no modulo needed: callers pass 0..3) */
  if (REDUCED){ if (T !== cur) instantApply(T); return; }
  if (swapping){ queued = (T === swapTarget ? null : T); return; }
  if (T === cur) return;
  startSwap(T);
}
function effBase(){ return queued !== null ? queued : (swapping ? swapTarget : cur); }
function step(dir, isUser){
  if (isUser) userHoldUntil = performance.now() + 6000;
  goTo(((effBase() + dir) % 4 + 4) % 4);
}

/* ================= INPUTS (prompt section 8) ================= */
let userHoldUntil = 0, nextAt = Infinity, revealDone = false;
let hoverPause = false, isDown = false, wasPaused = false;
let suppressUntil = 0;
addEventListener("wheel", e => {
  if (innerWidth < 820) return;
  e.preventDefault();
  const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
  const now = performance.now();
  const dir = Math.sign(d);
  if (d === 0) return;
  if (wLastDir !== 0 && dir !== wLastDir) wAcc = 0;
  if (now - wLastT > 250) wAcc = 0;
  wAcc += d; wLastDir = dir; wLastT = now;
  if (Math.abs(wAcc) >= 50 && now - wLastStep >= 140){
    wAcc = 0; wLastStep = now;
    step(dir, true);
  }
}, { passive: false });
let wAcc = 0, wLastT = 0, wLastDir = 0, wLastStep = 0;
addEventListener("keydown", e => {
  if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown"){ e.preventDefault(); step(1, true); }
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp"){ e.preventDefault(); step(-1, true); }
});
let dwn = null;
hero.addEventListener("pointerdown", e => {
  isDown = true;
  if (e.target.closest && e.target.closest("#pill,#nav,#shopBtn")){ dwn = null; return; }
  dwn = { x: e.clientX, y: e.clientY, id: e.pointerId };
});
addEventListener("pointerup", e => {
  isDown = false;
  if (!dwn || e.pointerId !== dwn.id) return;
  const dx = e.clientX - dwn.x, dy = e.clientY - dwn.y;
  dwn = null;
  if (Math.hypot(dx, dy) > 40){
    suppressUntil = performance.now() + 300;
    if (Math.abs(dx) >= Math.abs(dy)) step(dx < 0 ? 1 : -1, true);
    else step(dy < 0 ? 1 : -1, true);
  }
});
addEventListener("pointercancel", () => { isDown = false; dwn = null; });
hero.addEventListener("mouseover", e => {
  if (e.target.closest && e.target.closest(".pack,#pill,#shopBtn")) hoverPause = true;
});
hero.addEventListener("mouseout", e => {
  if (e.target.closest && e.target.closest(".pack,#pill,#shopBtn")){
    const rt = e.relatedTarget;
    if (!rt || !rt.closest || !rt.closest(".pack,#pill,#shopBtn")) hoverPause = false;
  }
});
$("#pillBtn").addEventListener("click", () => {
  const b = $("#bagBadge2");
  const n = parseInt(b.textContent, 10) + 1;
  b.textContent = n;
  $("#navBag").setAttribute("aria-label", \`Bag, \${n} items\`);
  if (!REDUCED) b.animate([{ transform: "scale(1)" }, { transform: "scale(1.4)" }, { transform: "scale(1)" }],
    { duration: 420, easing: "ease-out" });
});

/* autoplay ticker */
setInterval(() => {
  if (REDUCED || !revealDone || document.hidden || swapping) return;
  const now = performance.now();
  const paused = hoverPause || isDown || now < userHoldUntil;
  if (paused){ wasPaused = true; return; }
  if (wasPaused){ wasPaused = false; nextAt = now + 2000; return; }
  if (now >= nextAt) goTo((effBase() + 1) % 4);
}, 200);
document.addEventListener("visibilitychange", () => { if (!document.hidden) wasPaused = true; });

/* ================= LOADING TILES (prompt section 9) ================= */
const tilesEl = $("#tiles");
function startReveal(){
  revealDone = true;
  nextAt = performance.now() + 600 + 2000;
  if (REDUCED){ tilesEl.remove(); return; }
  const tiles = [...tilesEl.children];
  const count = tiles.length;
  const order = tiles.map((_, i) => i);
  for (let i = count - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const t0 = performance.now();
  setTimeout(() => tilesEl.remove(), 1000);
  requestAnimationFrame(function tickTiles(now){
    const hidden = Math.floor((now - t0) / 600 * count);
    for (let k = 0; k < hidden && k < count; k++) tiles[order[k]].style.display = "none";
    if (now - t0 < 600) requestAnimationFrame(tickTiles);
    else tilesEl.remove();
  });
}
if (!REDUCED){
  const count = isPhone() ? 45 : 60;
  for (let i = 0; i < count; i++){
    const tEl = document.createElement("i");
    tilesEl.appendChild(tEl);
  }
} else {
  tilesEl.remove();
}

/* ================= INIT ================= */
function layoutAll(){
  setUnits();
  layoutPlates();
  layoutRailEls();
  setPillThumb(cur);
}
setUnits();
layoutPlates();
rebuildRail(0, false);
setDash(0);
setPillAll(0);
addEventListener("resize", () => {
  setUnits();
  layoutPlates();
  layoutRailEls();
  setPillThumb(cur);
});
{
  const done = () => startReveal();
  let started = false;
  const once = () => { if (!started){ started = true; done(); } };
  if (REDUCED){ revealDone = true; }
  else {
    const decode = Promise.all([
      plateImgs[0].decode ? plateImgs[0].decode().catch(() => {}) : Promise.resolve(),
      plateImgs[1].decode ? plateImgs[1].decode().catch(() => {}) : Promise.resolve(),
    ]);
    Promise.race([decode, new Promise(r => setTimeout(r, 1800))]).then(once);
    setTimeout(once, 1800);
  }
}
<\/script>
</body>
</html>
`,Zu=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | Maison Edit · Build Your Look</title>
<meta name="description" content="King's Style Maison Edit — build your look: tops, skirts, shoes and bags, 81 combinations on the model.">
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,600;1,6..96,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{
  --page:#efede9; --panel:#f7f6f3; --tile:#ebe9e5;
  --ink:#151515; --ink2:#5e5c58; --mute:#9b9892; --line:#e4e1dc;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{
  background:var(--page);color:var(--ink);overflow:hidden;
  font-family:"Inter",system-ui,sans-serif;font-size:clamp(11px,.86vw,13px);
  -webkit-font-smoothing:antialiased;
}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
input{font:inherit}
.serif{font-family:"Bodoni Moda",Didot,serif}
.panel{
  background:var(--panel);border-radius:14px;overflow:hidden;
  box-shadow:0 1px 1px rgba(0,0,0,.02),0 10px 30px -18px rgba(40,30,20,.18);
}
#app{
  height:100vh;display:grid;
  grid-template-columns:minmax(0,357fr) minmax(0,500fr) minmax(0,292fr);
  padding:0 7.3vw;
}

/* ===== Left column / shop panel ===== */
#leftCol{display:flex;flex-direction:column;padding:2.6vh 0 3.4vh;min-height:0}
#topRow{height:6vh;display:flex;align-items:center;justify-content:space-between;flex:none}
#logo{font-size:clamp(20px,2.15vw,32px);font-weight:500;letter-spacing:.035em}
#burger{width:22px;height:22px;display:grid;place-items:center}
#shopPanel{flex:1;min-height:0;margin-top:1.6vh;display:flex;flex-direction:column}
#searchPill{
  margin:2vh 1.1vw 0;height:clamp(34px,4.6vh,44px);border-radius:22px;background:#fff;flex:none;
  display:flex;align-items:center;gap:9px;padding:0 16px;
  box-shadow:0 1px 2px rgba(0,0,0,.04),0 8px 20px -14px rgba(40,30,20,.35);
}
#searchPill svg{flex:none;color:var(--ink2)}
#searchInput{flex:1;min-width:0;border:0;outline:0;background:transparent;color:var(--ink)}
#searchInput::placeholder{color:var(--mute)}
#catTabs{
  position:relative;display:flex;gap:clamp(12px,1.75vw,26px);flex:none;
  margin:1.9vh 1.1vw 0;padding-bottom:0;border-bottom:1px solid var(--line);
}
#catTabs button{padding:0 0 9px;color:var(--ink2);font-weight:400;white-space:nowrap}
#catTabs button.on{color:var(--ink);font-weight:500}
#tabInd{position:absolute;left:0;bottom:-1px;height:2px;background:var(--ink);transition:left .4s cubic-bezier(.6,0,.2,1),width .4s cubic-bezier(.6,0,.2,1)}
#scrollArea{flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;padding:2vh 1.1vw 2vh}
#scrollArea::-webkit-scrollbar{display:none}
.secHead{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.secHead h3{font-size:13px;font-weight:600}
.secHead .seeall{font-size:11px;color:var(--ink2)}
.secHead .seeall:hover{color:var(--ink)}
.secHead .count{font-size:11px;color:var(--mute)}
#storeTiles{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:2.4vh}
.storeTile{
  height:clamp(40px,7.6vh,58px);border-radius:8px;background:var(--tile);
  display:flex;align-items:center;justify-content:center;text-align:center;
  border:1.5px solid transparent;transition:transform .25s,background .25s,border-color .25s;
  padding:4px;
}
.storeTile:hover{transform:translateY(-2px)}
.storeTile.on{background:#fff;border-color:var(--ink)}
.storeTile .wm-norra{font-weight:600;letter-spacing:.2em;font-size:clamp(10px,1vw,13px)}
.storeTile .wm-lune{font-family:"Bodoni Moda",serif;font-style:italic;font-weight:500;font-size:clamp(12px,1.2vw,16px)}
.storeTile .wm-meridian{font-family:"Bodoni Moda",serif;font-weight:500;letter-spacing:.18em;font-size:clamp(9px,.95vw,12px)}
.storeTile .wm-ode{font-weight:600;letter-spacing:.18em;font-size:clamp(8px,.8vw,10px);line-height:1.5}
#grid{display:grid;grid-template-columns:1fr 1fr;gap:2vh 1.1vw}
.card{cursor:pointer}
.card .thumbWrap{position:relative;aspect-ratio:523/400;border-radius:8px}
.pt{background-repeat:no-repeat}
.card .thumbBox{
  position:absolute;inset:0;border-radius:8px;border:1.5px solid transparent;
  transition:border-color .2s;
}
.card:hover .thumbBox{border-color:#d3cfc8}
.card.worn .thumbBox{border-color:var(--ink)}
.heartBtn{
  position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:50%;z-index:3;
  background:rgba(255,255,255,.85);display:grid;place-items:center;
  box-shadow:0 2px 8px rgba(40,30,20,.15);
}
.heartBtn svg{width:15px;height:15px;display:block}
.wearingTag{
  position:absolute;left:8px;bottom:8px;z-index:3;background:var(--ink);color:#fff;
  font-size:8.5px;font-weight:600;letter-spacing:.12em;padding:4px 8px;border-radius:999px;
  transform:scale(0);transform-origin:bottom left;transition:transform .35s cubic-bezier(.34,1.56,.64,1);
}
.card.worn .wearingTag{transform:scale(1)}
.tryChip{
  position:absolute;right:8px;bottom:8px;z-index:3;background:#fff;color:var(--ink);
  font-size:11px;font-weight:500;padding:5px 11px;border-radius:999px;
  box-shadow:0 3px 10px rgba(40,30,20,.18);opacity:0;transform:translateY(4px);
  transition:opacity .22s,transform .22s;pointer-events:none;
}
.card:hover .tryChip{opacity:1;transform:translateY(0)}
@media(hover:none){.card .tryChip{opacity:1;transform:none}}
.card .meta{margin-top:8px}
.card .store{font-size:9px;font-weight:600;letter-spacing:.18em;color:var(--ink2);text-transform:uppercase}
.card .pname{color:var(--ink2);margin-top:2px}
.card .pprice{font-weight:500;margin-top:2px}
@keyframes cardIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.card.enter{animation:cardIn .38s ease-out both}
#gridEmpty{color:var(--mute);text-align:center;padding:28px 0;grid-column:1/-1}
#tabBar{
  flex:none;border-top:1px solid var(--line);display:flex;justify-content:space-around;
  padding:10px 12px calc(10px + env(safe-area-inset-bottom));
}
#tabBar button{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10px;color:var(--ink2);font-weight:400}
#tabBar button.on{color:var(--ink);font-weight:500}
#tabBar svg{width:20px;height:20px;display:block}

/* ===== Centre stage ===== */
#stageCol{position:relative;min-width:0;min-height:0}
#arRoom{
  position:absolute;left:4%;right:4%;top:2.6vh;bottom:3.4vh;border-radius:16px;z-index:0;
  background-size:cover;background-position:center;
  opacity:0;transform:scale(1.04);transition:opacity .6s ease,transform .8s cubic-bezier(.22,1,.36,1);
  pointer-events:none;
}
body.ar #arRoom{opacity:1;transform:scale(1)}
.corner{position:absolute;width:24px;height:24px;z-index:3;pointer-events:none;opacity:0;transition:opacity .5s .15s}
body.ar .corner{opacity:1}
.corner.tl{left:calc(4% + 12px);top:calc(2.6vh + 12px);border-top:2px solid #fff;border-left:2px solid #fff}
.corner.tr{right:calc(4% + 12px);top:calc(2.6vh + 12px);border-top:2px solid #fff;border-right:2px solid #fff}
.corner.bl{left:calc(4% + 12px);bottom:calc(3.4vh + 12px);border-bottom:2px solid #fff;border-left:2px solid #fff}
.corner.br{right:calc(4% + 12px);bottom:calc(3.4vh + 12px);border-bottom:2px solid #fff;border-right:2px solid #fff}
#scanLine{
  position:absolute;left:4%;right:4%;top:2.6vh;height:2px;z-index:3;pointer-events:none;opacity:0;
  background:rgba(255,255,255,.95);box-shadow:0 0 16px rgba(255,255,255,.9);
}
#arLabel{
  position:absolute;left:50%;transform:translateX(-50%);bottom:5vh;z-index:4;
  display:none;align-items:center;gap:8px;background:rgba(20,20,20,.62);color:#fff;
  font-size:11px;padding:7px 14px;border-radius:999px;backdrop-filter:blur(6px);
}
body.ar #arLabel{display:flex}
#arLabel .dot{width:8px;height:8px;border-radius:50%;background:#ff4d4d;animation:pulse 1.2s ease-in-out infinite}
@keyframes pulse{50%{opacity:.25}}
#figure{
  position:absolute;left:45%;top:3.6vh;height:85.5vh;aspect-ratio:1360/2048;
  transform:translateX(-50%);z-index:2;
}
#body{position:absolute;inset:0;perspective:1600px;cursor:grab;touch-action:pan-y;user-select:none}
body.dragging{cursor:grabbing}
body.dragging *{cursor:grabbing !important}
#spin{position:absolute;inset:0;transform:rotateY(var(--ry,0deg));transform-origin:50% 100%;transform-style:preserve-3d}
#spin canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#glint{
  position:absolute;left:2%;right:2%;height:2px;z-index:4;pointer-events:none;opacity:0;
  background:#fff;box-shadow:0 0 14px rgba(255,255,255,.95),0 0 4px #fff;
}
#tt{position:absolute;left:50%;transform:translateX(-50%);width:112%;z-index:1;pointer-events:none;
  height:calc(85.5vh * 0.6640625 * 1.12 / 3.3);
  top:calc(98.6% - 0.40 * (85.5vh * 0.6640625 * 1.12 / 3.3));}
#tt .side{position:absolute;inset:16% 0 0 0;border-radius:50%;background:linear-gradient(#e2dfda,#d3cfc8)}
#tt .topface{position:absolute;inset:0 0 16% 0;border-radius:50%;background:radial-gradient(ellipse at 50% 38%,#fdfcfb,#f3f1ee 60%,#e7e4df)}
#tt svg.ring{position:absolute;inset:0;width:100%;height:100%}
#figShadow{
  position:absolute;top:96.6%;left:50%;width:46%;height:16px;z-index:1;pointer-events:none;
  transform:translateX(-50%);border-radius:50%;
  background:radial-gradient(ellipse at center,rgba(0,0,0,.26),transparent 70%);filter:blur(2px);
}
#ttLabel{
  position:absolute;left:50%;transform:translateX(-50%);top:100%;margin-top:4px;z-index:2;
  font-size:10px;letter-spacing:.18em;color:var(--mute);white-space:nowrap;pointer-events:none;
}
#ttLabel .a1,#ttLabel .a2{display:inline-block;transition:transform .25s}
#ttLabel:hover .a1{transform:translateX(-3px)}
#ttLabel:hover .a2{transform:translateX(3px)}
#iconRail{
  position:absolute;left:8.4%;top:8.6vh;z-index:5;display:flex;flex-direction:column;
  gap:clamp(6px,1.2vh,10px);
}
.railBtn{
  position:relative;width:clamp(30px,5.2vh,40px);height:clamp(30px,5.2vh,40px);border-radius:50%;
  background:#fbfaf8;box-shadow:0 2px 10px rgba(40,30,20,.14);
  display:grid;place-items:center;color:var(--ink);transition:transform .25s,background .25s,color .25s;
}
.railBtn:hover{transform:scale(1.08)}
.railBtn.on{background:var(--ink);color:#fff}
.railBtn:disabled{opacity:.4;cursor:default}
.railBtn:disabled:hover{transform:none}
.railBtn svg{width:46%;height:46%;display:block}
.railBtn .tip{
  position:absolute;left:calc(100% + 10px);top:50%;white-space:nowrap;pointer-events:none;
  transform:translateY(-50%) translateX(-4px);opacity:0;transition:opacity .2s,transform .2s;
  background:var(--ink);color:#fff;font-size:11px;padding:6px 11px;border-radius:999px;
}
.railBtn:hover .tip{opacity:1;transform:translateY(-50%) translateX(0)}
#strip{
  position:absolute;left:75.4%;top:10.8vh;z-index:5;background:#fbfaf8;border-radius:10px;
  box-shadow:0 2px 12px rgba(40,30,20,.12);padding:6px;display:flex;flex-direction:column;gap:6px;
}
.stripThumb{
  width:clamp(36px,4vw,56px);aspect-ratio:523/537;border-radius:8px;position:relative;flex:none;
  transition:box-shadow .2s;
}
.stripThumb.hl{box-shadow:inset 0 0 0 2px var(--ink)}
.stripThumb.pop{animation:stripPop .45s cubic-bezier(.34,1.56,.64,1)}
@keyframes stripPop{from{transform:scale(.6)}to{transform:scale(1)}}
#modePill{
  position:absolute;left:72%;top:4vh;z-index:6;display:flex;align-items:center;gap:2px;
  background:rgba(255,255,255,.78);backdrop-filter:blur(8px);border-radius:999px;padding:3px;
  box-shadow:0 2px 12px rgba(40,30,20,.14);
}
#modePill .ind{
  position:absolute;top:3px;bottom:3px;border-radius:999px;background:var(--ink);
  transition:left .35s cubic-bezier(.22,1,.36,1),width .35s cubic-bezier(.22,1,.36,1);
}
#modePill button{position:relative;z-index:1;padding:6px 15px;border-radius:999px;font-size:12px;font-weight:600;color:var(--ink2);transition:color .3s}
#modePill button.on{color:#fff}

/* ===== Right column ===== */
#rightCol{display:flex;flex-direction:column;gap:1.4vh;padding:8.6vh 0 3.4vh;min-height:0}
#lookPanel{flex:1;min-height:0;display:flex;flex-direction:column}
#lookHead{display:flex;align-items:baseline;justify-content:space-between;padding:16px 18px 0}
#lookHead h3{font-size:12px;font-weight:600;letter-spacing:.2em}
#totalTxt{font-size:15px;font-weight:600}
#lookTag{padding:4px 18px 0;font-size:9px;font-weight:600;letter-spacing:.2em;color:var(--mute);text-transform:uppercase}
#lookRows{padding:6px 18px 0}
.lookRow{
  display:flex;align-items:center;gap:12px;padding:8px 6px;border-bottom:1px solid var(--line);
  cursor:pointer;border-radius:8px;transition:background .2s;
}
.lookRow:last-child{border-bottom:0}
.lookRow:hover{background:rgba(255,255,255,.55)}
.lookRow.hl{background:#fff;box-shadow:inset 0 0 0 1.5px var(--ink)}
.lookRow .lthumb{height:min(9vh,72px);aspect-ratio:523/450;border-radius:8px;flex:none}
.lookRow .lthumb.swapIn{animation:swapIn .55s cubic-bezier(.34,1.56,.64,1)}
@keyframes swapIn{from{transform:scale(.6) rotate(-8deg)}to{transform:scale(1) rotate(0)}}
.lookRow .lstore{font-size:9px;font-weight:600;letter-spacing:.18em;color:var(--ink2);text-transform:uppercase}
.lookRow .lname{margin-top:1px}
.lookRow .lprice{font-size:12px;color:var(--ink2);font-weight:500;margin-top:1px}
.lookRow .chev{margin-left:auto;font-size:18px;color:var(--mute);transition:transform .2s}
.lookRow:hover .chev{transform:translateX(2px)}
#fitSec{padding:12px 18px 4px}
#fitSec h4{font-size:11px;font-weight:600;letter-spacing:.2em;color:var(--ink2);margin-bottom:8px}
.fitRow{display:flex;align-items:center;gap:10px;padding:6px 2px;position:relative}
.fitRow .check{
  width:18px;height:18px;border-radius:50%;flex:none;display:grid;place-items:center;
  border:1.5px solid var(--mute);transition:background .3s,border-color .3s;
}
.fitRow .check svg{width:11px;height:11px;display:block}
.fitRow .check .tick{stroke-dasharray:14px;stroke-dashoffset:14px}
.fitRow.ok .check{background:var(--ink);border-color:var(--ink)}
.fitRow.ok .check .tick{stroke-dashoffset:0;transition:stroke-dashoffset .4s ease}
.fitRow .flabel{flex:1}
.fitRow .info{color:var(--mute);font-size:11px;cursor:help}
.fitRow .fpct{font-weight:600;min-width:38px;text-align:right}
.fitRow .bubble{
  position:absolute;right:0;bottom:calc(100% + 2px);z-index:5;pointer-events:none;
  background:var(--ink);color:#fff;font-size:11px;padding:7px 11px;border-radius:9px;
  opacity:0;transform:translateY(4px);transition:opacity .2s,transform .2s;white-space:nowrap;
}
.fitRow:hover .bubble{opacity:1;transform:translateY(0)}
#shopBtn{
  margin:auto 18px 18px;height:clamp(36px,5.2vh,44px);border-radius:9px;flex:none;
  background:#2b2b2b;color:#fff;font-weight:600;font-size:13px;position:relative;overflow:hidden;
  display:flex;align-items:center;justify-content:center;gap:8px;
}
#shopBtn .sweep{
  position:absolute;top:0;bottom:0;left:0;width:45%;pointer-events:none;
  background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);
  transform:translateX(-220%) skewX(-18deg);
}
#shopBtn .sweep.go{animation:sweepGo .65s ease}
@keyframes sweepGo{to{transform:translateX(320%) skewX(-18deg)}}
#shopBtn .cbadge{
  position:absolute;top:6px;right:10px;background:#fff;color:var(--ink);font-size:11px;font-weight:600;
  min-width:20px;height:20px;padding:0 6px;border-radius:999px;display:grid;place-items:center;
  transform:scale(0);transition:transform .4s cubic-bezier(.34,1.56,.64,1);
}
#shopBtn .cbadge.show{transform:scale(1)}
#recPanel{flex:none;padding:14px 16px 16px}
#recPanel h3{font-size:13px;font-weight:600;display:flex;align-items:center;gap:7px;margin-bottom:12px}
#recGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.recCard{text-align:left;cursor:pointer}
.recCard .rthumb{aspect-ratio:523/450;border-radius:8px}
.recCard .rstore{font-size:8.5px;font-weight:600;letter-spacing:.16em;color:var(--ink2);text-transform:uppercase;margin-top:6px}
.recCard .rname{font-size:11.5px;color:var(--ink2);margin-top:1px;line-height:1.3}
.recCard .rprice{font-size:11.5px;font-weight:500;margin-top:1px}

/* toast */
#toast{
  position:fixed;left:50%;top:16px;z-index:100;pointer-events:none;
  transform:translate(-50%,-10px) scale(.9);opacity:0;
  background:var(--ink);color:#fff;font-size:12px;padding:9px 17px;border-radius:999px;
  transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .3s;
  box-shadow:0 8px 24px rgba(20,15,10,.28);white-space:nowrap;max-width:92vw;
}
#toast.show{transform:translate(-50%,0) scale(1);opacity:1}
.flyThumb{position:fixed;z-index:120;pointer-events:none;border-radius:8px}

/* ===== Responsive (prompt section 3) ===== */
@media(max-width:1100px){
  #app{padding:0 3vw}
}
@media(max-width:860px){
  body{overflow:auto}
  #app{
    display:flex;flex-direction:column;height:auto;min-height:100svh;
    padding:12px 16px 20px;gap:14px;
  }
  #stageCol{order:1;height:min(92svh,820px);flex:none}
  #rightCol{order:2;padding:0;flex:none}
  #lookPanel{flex:none}
  #leftCol{order:3;height:88svh;padding:0;flex:none}
  #iconRail{left:10px;top:12px}
  #strip{left:auto;right:10px;top:64px}
  #modePill{left:auto;right:10px;top:12px}
  #figure{height:85.5%}
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{transition:none !important;animation:none !important}
}
</style>
<style id="ks-nocart">#shopBadge{display:none!important}</style>
</head>
<body>
<div id="app">
  <!-- LEFT: shop -->
  <div id="leftCol">
    <div id="topRow">
      <div id="logo" class="serif">MAISON EDIT</div>
      <button id="burger" aria-label="Menu">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="var(--ink)" stroke-width="1.6" aria-hidden="true"><path d="M3 6h16M3 11h16M3 16h16"/></svg>
      </button>
    </div>
    <section id="shopPanel" class="panel">
      <div id="searchPill">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input id="searchInput" type="search" placeholder="Search for products, brands or styles..." aria-label="Search products">
      </div>
      <div id="catTabs" role="tablist" aria-label="Categories">
        <button data-cat="all" class="on">All</button>
        <button data-cat="tops">Tops</button>
        <button data-cat="bottoms">Bottoms</button>
        <button data-cat="shoes">Shoes</button>
        <button data-cat="bags">Bags</button>
        <button data-cat="accessories">Accessories</button>
        <span id="tabInd"></span>
      </div>
      <div id="scrollArea">
        <div class="secHead"><h3>Shop by Store</h3><button class="seeall" id="seeAll">See all</button></div>
        <div id="storeTiles"></div>
        <div class="secHead"><h3 id="gridHead">Popular in your style</h3><span class="count" id="gridCount"></span></div>
        <div id="grid"></div>
      </div>
      <div id="tabBar">
        <button data-tab="home">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/></svg>Home
        </button>
        <button data-tab="explore" class="on">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>Explore
        </button>
        <button data-tab="outfits">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 3l4 3 4-3 3 5-3 1v12H8V9L5 8z"/></svg>Outfits
        </button>
        <button data-tab="saved">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 20s-7-4.3-9.3-9A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 21.3 11C19 15.7 12 20 12 20z"/></svg>Saved
        </button>
        <button data-tab="profile">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/></svg>Profile
        </button>
      </div>
    </section>
  </div>

  <!-- CENTRE: stage -->
  <div id="stageCol">
    <div id="arRoom"></div>
    <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
    <div id="scanLine"></div>
    <div id="figure">
      <div id="tt">
        <div class="side"></div>
        <div class="topface"></div>
        <svg class="ring" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
          <ellipse id="ttRing" cx="150" cy="50" rx="138" ry="40" fill="none" stroke="rgba(0,0,0,.13)" stroke-width="1.4" stroke-dasharray="3 5" pathLength="300"/>
        </svg>
      </div>
      <div id="ttLabel"><span class="a1">&#10226;</span> 360&deg; <span class="a2">&#10227;</span></div>
      <div id="figShadow"></div>
      <div id="body">
        <div id="spin">
          <canvas id="cOld" width="1000" height="1506"></canvas>
          <canvas id="cNew" width="1000" height="1506"></canvas>
        </div>
      </div>
      <div id="glint"></div>
    </div>

    <div id="iconRail">
      <button class="railBtn" id="railUndo" aria-label="Undo">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M8 5L4 9l4 4"/><path d="M4 9h9a6 6 0 0 1 0 12h-3"/></svg>
        <span class="tip">Undo</span>
      </button>
      <button class="railBtn" id="railSize" aria-label="Body and size">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="7" r="3.2"/><path d="M12 10.2V15M7 12.5h10M12 15l-2.5 6M12 15l2.5 6"/></svg>
        <span class="tip" id="tipSize">Size M · 165 cm</span>
      </button>
      <button class="railBtn" data-cat="tops" aria-label="Tops">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 4l-4 3 2 4 2-1v10h8V10l2 1 2-4-4-3a4 4 0 0 1-8 0z"/></svg>
        <span class="tip" id="tipTops">Tops</span>
      </button>
      <button class="railBtn" data-cat="bottoms" aria-label="Skirt">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 4h10l2 14H5zM7 4h10M7 9.5h10.4"/></svg>
        <span class="tip" id="tipBottoms">Skirt</span>
      </button>
      <button class="railBtn" data-cat="shoes" aria-label="Shoes">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 15c3-1 5-2 7-5l1-2 2 3c2 1.5 5 2 8 2v3H3zM7 16v2.4M12 16.6v1.8M17 17v1.4"/></svg>
        <span class="tip" id="tipShoes">Shoes</span>
      </button>
      <button class="railBtn" data-cat="bags" aria-label="Bag">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
        <span class="tip" id="tipBags">Bag</span>
      </button>
      <button class="railBtn" id="railAI" aria-label="AI stylist">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8zM19 15l.9 3 3 .9-3 .9L19 23l-.9-3.2-3-.9 3-.9z"/></svg>
        <span class="tip">AI stylist · surprise me</span>
      </button>
    </div>

    <div id="strip" aria-label="Worn pieces"></div>

    <div id="modePill">
      <span class="ind" id="modeInd"></span>
      <button id="mode3d" class="on">3D</button>
      <button id="modeAR">AR</button>
    </div>
    <div id="arLabel"><span class="dot"></span>AR preview · your room</div>
  </div>

  <!-- RIGHT: look -->
  <div id="rightCol">
    <section id="lookPanel" class="panel">
      <div id="lookHead"><h3>YOUR LOOK</h3><span id="totalTxt">UGX 0</span></div>
      <div id="lookTag">Women · Adults 18+</div>
      <div id="lookRows"></div>
      <div id="fitSec">
        <h4>STYLE &amp; FIT</h4>
        <div class="fitRow" data-fit="0">
          <span class="check"><svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><path class="tick" d="M2.5 6.5l2.5 2.5 4.5-5.5"/></svg></span>
          <span class="flabel">Fits your size</span><span class="info" title="Size M fits your saved measurements">&#9432;</span><span class="fpct">0%</span>
          <span class="bubble">Size M fits your saved measurements</span>
        </div>
        <div class="fitRow" data-fit="1">
          <span class="check"><svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><path class="tick" d="M2.5 6.5l2.5 2.5 4.5-5.5"/></svg></span>
          <span class="flabel">Matches your style</span><span class="info" title="Based on 4 pieces and your saved styles">&#9432;</span><span class="fpct">0%</span>
          <span class="bubble">Based on 4 pieces and your saved styles</span>
        </div>
        <div class="fitRow" data-fit="2">
          <span class="check"><svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><path class="tick" d="M2.5 6.5l2.5 2.5 4.5-5.5"/></svg></span>
          <span class="flabel">Complements your body shape</span><span class="info" title="Mini length + knee height balance your frame">&#9432;</span><span class="fpct">0%</span>
          <span class="bubble">Mini length + knee height balance your frame</span>
        </div>
      </div>
      <button id="shopBtn"><span class="sweep"></span><span id="shopLbl">Shop the Look</span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
        <span class="cbadge" id="shopBadge">4</span>
      </button>
    </section>
    <section id="recPanel" class="panel">
      <h3><span aria-hidden="true">&#10022;</span> Recommended for you</h3>
      <div id="recGrid"></div>
    </section>
  </div>
</div>

<div id="toast" role="status" aria-live="polite"></div>

<script>
"use strict";
/* ================= DATA (prompt sections 1, 4, 6, 7) ================= */
const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";
const H = (f, w) => "https://images.higgs.ai/?default=1&output=webp&url=" + encodeURIComponent(CDN + f) + "&w=" + w + "&q=88";
const SHEET_URL = H("hf_20261113_132845_faa91ba1-ab25-49d9-8de1-44b84b0d65f7.png", 1000);
const ROOM_URL = H("hf_20261113_132845_2fe30a71-4937-4877-b8df-92bba80bbabe.png", 1800);
const MODEL_FILES = {
  base:"hf_20261113_132636_5eabfff6-e1ee-4368-b3a9-6582c1f1397b.png",
  t2:"hf_20261113_132720_0affdcfe-f56e-4943-a986-c2e87f5c57ff.png",
  t3:"hf_20261113_132720_f30c45fe-a7d7-4392-97f3-de87f324f3b2.png",
  k2:"hf_20261113_132721_9d39ba54-b830-4e1e-9076-1f45f5be7621.png",
  k3:"hf_20261113_132720_0986c806-cb61-488a-acf7-daa9d1c32adc.png",
  s2:"hf_20261113_132720_8c9da93a-bc4f-4496-957c-56cf9ac47131.png",
  s3:"hf_20261113_132719_dd94cd18-2c72-4272-a4d9-829761077f19.png",
  g2:"hf_20261113_132721_feb73af1-d27a-4122-848a-727dae3be59f.png",
  g3:"hf_20261113_132729_883f3a83-2c13-418d-a959-79708075153f.png",
};
const MASKS = { g2: "data:image/png;base64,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",
  g3: "data:image/png;base64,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",
  k2: "data:image/png;base64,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BBVAUAEEFUBQARBUAEEFEFQABBVAUAEEFUBQARBUAEEFEFQAQQVAUAEEFUBQARBUAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQUQVAAEFUBQAQQVAEEFEFQAQQUQVAAEFUBQAQQVAEEFEFQAQQUQVAAEFUBQAQQVQFABEFQAQQUQVAAEFUBQAQQVQFABEFQAQQUQVABBBUBQAQQVQFABEFQAQQUQVABBBUBQAQQVQFABBBUAQQUQVABBBUBQAQQVQFABBBUAQQUQVABBBUBQAQQVQFABBBUAQQUQVABBBRBUAAQVQFABBBUAQQUQVABBBRBUAAQVQFABBBVAUAEQVABBBRBUAAQVQFABBBVAUAEQVABBBRBUAAQVQFABBBVAUAEQVABBBRBUAEEFQFABBBVAUAEQVABBBRBUAEEFQFABBBVAUAEEFQBBBRBUAEEFQFABBBVAUAEEFQBBBRBUAEEFEFQABBVAUAEEFQBBBRBUAEEFEFQABBVAUAEEFQBBBRBUAEEFEFQABBVAUAEEFUBQARBUAEEFEFQABBVAUAEEFUBQARBUAEEFEFQAQQVAUAEEFUBQARBUAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQUQVAAEFUBQAQQVAEEFEFQAQQUQVAAEFUBQAQQVQFABEFQAQQUQVAAEFUBQAQQVQFABEFQAQQUQVABB9RIACCqAoAIIKgCCCiCoAAPxv9MSI+fcjTz8AAAAAElFTkSuQmCC",
  k3: "data:image/png;base64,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QaXV7j99PE8HH5q1nNsx/rixt/ivGq9B+cDpvqDSyvedfta4f//t6r8F9dyO8/vV31XfadwR98C2KUHleA6078yYbvtKOq+3pH5S/Uf148bNG2Kat55yPFeDtxsXKmzcP79BPTiyrGPtVFA5oZe64Yn9OOXHgQZ5pxQAggogqACCCiCoAAgqgKACCCoAggogqACCCiCoAAgqgKACCCqAoAIgqACCCiCoAAgqgKACCCqAoAIgqACCCiCoAAgqgKACCCqAoAIgqACCCiCoAIIKgKACCCqAoAIgqACCCiCoAIIKgKACCCqAoAIIKgCCCiCoAIIKgKACCCqAoAIIKgCCCiCoAIIKIKgACCqAoAIIKgCCCiCoAIIKIKgACCqAoAIIKgCCCiCoAIIKIKgACCqAoAIIKoCgAiCoAIIKIKgACCqAoAIIKoCgAiCoAIIKIKgAggqAoAIIKoCgAiCoAIIKIKgAggqAoAIIKoCgAiCoAIIKIKgAggqAoAIIKoCgAggqAIIKIKgAggqAoAIIKoCgAggqAIIKIKgAggogqAAIKoCgAggqAIIKIKgAggogqAAIKoCgAggqgKACIKgAggogqAAIKoCgAggqgKACIKgAggogqAAIKoCgAggqgKACIKgAggogqACCCoCgAggqgKACIKgAggogqACCCoCgAggqgKACCCoAggogqACCCoCgAggqgKACCCoAggogqACCCiCoAAgqgKACCCoAggogqACCCiCoAAgqgKACCCoAggogqACCCiCoAAgqgKACCCqAoAIgqACCCiCoAAgqgKACCCqAoAIgqACCCiCoAIIKgKACCCqAoAIgqACCCiCoAIIKgKACCCqAoAIIqq8AQFABBBVAUAEQVABBBRBUAEEFQFABBBVAUAEQVABBBRBUAEEFQFABBBVAUAEEFQBBBfjS/S8nkpiDqus5eAAAAABJRU5ErkJggg==",
  s2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVQAAAIACAYAAADdZZTJAAAMwElEQVR42u3de1Mb5xnG4VsCcbSx8dmJ0/T7f6dOekjapIlPBGNAEuof++zwVpVPqbG1cF0zOxDAmQjDL8+7+2o1WiwWAeD/N/YtABBUAEEFEFQABBVAUAEEFUBQARBUAEEFEFQABBVAUAEEFUBQARBUAEEFEFQAQQVAUAEEFUBQARBUAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQUQVAAEFUBQAQQVAEEFEFQAQQUQVAAEFUBQAQQVQFABEFQAQQUQVAAEFUBQAQQVQFABEFQAQQUQVABBBUBQAQQVQFABEFQAQQUQVABBBUBQAQQVQFABEFQAQQUQVABBBUBQAQQVQFABBBUAQQUQVABBBUBQAQQVQFABBBUAQQUQVABBBRBUAAQVQFABBBUAQQUQVABBBRBUAAQVQFABBBVAUAEQVABBBRBUAAQVQFABBBVAUAEQVABBBRBUAAQVQFABBBVAUAEQVABBBRBUAEEFQFABBBVAUAEQVABBBRBUAEEFQFABBBVAUAEEFQBBBRBUAEEFQFABBBVAUAEEFQBBBRBUAEEFQFABBBVAUAEEFQBBBRBUAEEFEFQABBVAUAEEFQBBBRBUAEEFEFQABBVAUAEEFUBQARBUAEEFEFQABBVAUAEEFUBQARBUAEEFEFQAQQVAUAEEFUBQARBUAEEFEFQAQQVAUAEEFUBQARBUAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQUQVAAEFUBQAQQVAEEFEFQAQQUQVAAEFUBQAQQVQFABEFQAQQUQVAAEFUBQAQQVQFABEFQAQQUQVAAEFUBQAQQVQFABEFQAQQUQVABBBUBQAQQVQFABEFQAQQUQVABBBUBQAQQVQFABBBUAQQUQVABBBUBQAQQVQFABBBUAQQUQVABBBRBU3wIAQQUQVABBBUBQAQQVQFABBBUAQQUQVABBBUBQAQQVQFABBBUAQQX4QjZvwGMc+WtmQBa+BYK6bgEdNSE1hTO0oF407wusoOZrnsIY1ePaqGPcRNW0yrq6aI5Zknnzz6IqqF9lMh3XY9pOslPHpD42FlTWdCJdVERnSc7qOE1y3sRUVAX1iwd1oyJ6O8mdOvYrsBuCyppOpvOK6NskR0l+X4rt3LdJUL/WdLqX5DDJkySPktyrqE6cT2UNp9N5TaJvkrxI8mt97rwOQ4CgfrWoTpLsVlCfJvm+wnqnplRBZd2COq3J9EWtrmZJjmtSFVNBXYsl/0GSh0meJfmuptRdQWUNg3pe8dypZf+LGgxGgiqo67Ds76fUgwrpwyQP6lTAhr9ysl7nT0+TbNXb/Xp/3GyfcjFKUPM1t021V/p364f0VgV10185a2ReP5PT+lndWnHx1F5UQV2LSXVcP5ybdUxMqKzhAHBRId2qIWCr+Vm17BfUtX7mlB9OsmZPMW13qEyaoLZ7p0emVEEFVm/iT7P/dNrsM23DumnvtKACqyfRdpN+H9JpuotRv6fbh3pWn1tYVQkqiGfeeYOT/umlfUTf1vEmyet0G/p/q/dP62vb0wKW/IIKN+4uUf1SfrZ0w5P+GVEnNZEeNcfrdPtPf6njVcV25iq/oMJNjem0otne3KRd4p9WQF8meV4Rfd1E9VV97GWFd9pMuggq5Kbcdq9/Culxc4OTk+a86LT++VXF9NcmqG+WjpOK79TmfkGFmzaZnq2I5fMK61lz7vSkWd4/r68/rnieNRPurLknqpgKKty4O0W9THf+86c6fql4vl261+lxs8R/00yi86XzrZ4lJahwo2I6bWL6ryR/T/LXetsGdd6cFjhrrvCfLV28cjNpQYUbG9T+ItO/k/wjyV+S/JDkx/rYcXNhKiv2oM6dIxVUcN60C+VxunOh/6zJ9Ickf0vyc/5361OW7iB1YUkvqCColy9ZcpTuAtRPNaH+WDF9kcttT/P3bP5HUOHGB3XWLPd/S3e+9OeK66tmu5TlfG7e7cOAfNK+0z6ox/nvTfpHtcw/F1NBBT7ublHt00j7bVDHYoqgwh/ff9rf5OR0aQuUmAoq8AnL/nb70/Qd+0kRVOAjlv0Xzb7S9llOCCrwB4M6s0EfQYXPM51eLG3SF9XYhwr88ZtJX/WEOlp635MDBBWuVUznXzCm4+YVULN0H1ZTsaDCtbwotbiCmG7U72n/Kqjj5skFM1u1BBWG/iJ871vuLz5zTLeS7CTZTbJdQZ3l8haASbdtS1AFFQY9oV7VBak2pntJ7tSxX0E9TXev1VETdkt/QYVrEdQPncscvWfa/VBMD5M8SvIwyUF9/qh+d/sbVp+vuKsVggqDjOm7zmGOlo7l0waLFdsYN5JMahq9m+Rpkmf19qDC+byW/f2LAY6Xrv4jqDC4LVPvm05HzRX6/oJSlu7c374IXx/T7WYyfZzkuyR/TvJNklvpzpuO0t3laqf+zMhfi6DCEKfTvGNz/6qo9tPmdi3hx/U10+ZVTucVxM36ultNTJ9VTL+vZf9WunOnRxXTyYrtVAgqZEg3RnnX8/gXK5bvOxXJWxXERbqLSm9yeVf/UcX0dpJ7TUz/VDH9ppb//Z2udup3t9+fiqDCoO+H+qE9qKOaIPvl+/1050VHFdJX6c5/ntbH9utr+ph+V8fTJA8qov3V/Q2TqaDCddzYv2o6HS1dXLpfU+a9+p07SXeH/5fpzomOazp9lOTbCum3Fdf7Nd32F502VlzgQlBhsBv7FyuOVU8X3aqg3qugPkm3Qf9sRVAPKqjf1FT6sCbb/lTBbMVUakIVVBi8UTOFbiwtwdsr+zvNedFHtZTvtz4d1fL9tJlQ79fy/n66jfx76c6t9tPpSEQFFa5TSPtYblXsdiucW/XxRbP9ab/CeFihfFzvj2oy7V8ddVz/noPmGVG7dcpgo4mpZb6gwrUKav8splsVv7v19vd0V+z7m5ncrs/da6bOwzomtYQ/r7ej5jn7fZzbLVFeCUBQ4dpOp/002U+dr2vSTC3hJ80V+6e13D+sP9Nun+ovarX/7s133K4PQYVrF9U+qHcqmMcV04ta5p/U2wfp9pA+q6+7l8tzopPmvOhixTOrXHASVLgxS/6dCuq0lu0X9fGDdOdGtyqo/V7Sx/X1u80EOvrIm6ggqHCtl/39/tJ+D+q4Inu/WfIf1nL/SbOXdKvZEYCgQrywZae/MJWK5F66vaNnFdRbtcy/W5PrthuZCCqwOqqbS+dV9yqgs2Yb1F4uz5tuutAkqMD7o9pupbqdy6v2kzo2PfdeUIGPi2q75eli6RlNGytuMI2gAvnwyzwvVlyxF1JBBT4xquKJ7RsAggogqACCCoCgAggqgKACCCoAggogqACCCoCgAggqgKACCCoAggogqACCCiCoAAgqgKACCCoAggogqACCCiCoAAgqgKACCCqAoAIgqACCCiCoAAgqgKACCCqAoAIgqACCCiCoAAgqgKACCCqAoAIgqACCCjAgm74FMCijpWPcHNfBYumtoAJXtqIc1+/tJMlWku0kO/X5i4GH9KI5Fs0hqMBnn0z7mG4n2U9ykORuff50oFNdG9Jpc8ySzAUVuKqgbtQ0ejvJ/SRP6nMHSc4HGtSLCud5krdJ3tTxdohTqqDCcKbTSZK9JIdJntbn7lSApgMN6rz+20+SvE7yvI7l5b+gAvmc508ntdR/UJHdT/K4lvvzAQf1rGL6Sz3GWT2m83qclvzAlUyo+/WxrZpOz2rCuxhwUE9qKt2ux3JUgT1udjMsBBX4nFHdbKbVnXTnTudLV8WHZlanLLZrKv2tTmtM0p0zNqECVzqljmtCHXJIU//ds3pMZ+kutu3WYxtcTAUVhrupPwMO6XJQpxXRSTVpo/6nIajAFwlrhhicFUEdrzjiufwAsRUDAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQVAUAEEFUBQAQQVAEEFEFQAQQUQVAAEFUBQAQQVAEEFEFQAQQUQVAAEFUBQAQQVQFABEFQAQQUQVAAEFUBQAQQVQFABEFQAQQUQVABBBUBQAQQVQFABEFQAQQUQVABBBUBQAQQVQFABEFQAQQUQVABBBUBQAQQVQFABBBUAQQUQVABBBUBQAQQVQFABBBUAQQUQVABBBRBUAAQVQFABBBUAQQUQVABBBRBUAAQVQFABBBUAQQUQVABBBRBUAAQVQFABBBVAUAEQVABBBRBUAAQVQFABBBVAUAEQVABBBRBUAEEFQFABBBVAUAEQVABBBRBUAEEFQFABBBVAUAEEFQBBBRBUAEEFQFABBBVAUAEEFQBBBRBUAEEFQFABPpv/AIU2v6ckzX3BAAAAAElFTkSuQmCC",
  s3: "data:image/png;base64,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",
  t2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVQAAAIACAYAAADdZZTJAAAdqUlEQVR42u3dWXdc15ke4BfzRACkJGqwRqvlbnc6juM4nXTSbq90ktv84VxkdV+kvZL20LZjy5IsW7M4TyJAAMSQi/2dpWOYksEaUFXk86xVq0CABMg6PG/t4dt7z52cnASA4c17CQAEKoBABRCoAAhUAIEKIFABBCoAAhVAoAIIVAAEKoBABRCoAAIVAIEKIFABBCqAQAVAoAIIVACBCoBABRCoAAIVQKACIFABBCqAQAUQqAAIVACBCiBQARCoAAIVQKACCFQABCqAQAUQqAAIVACBCiBQAQQqAAIVQKACCFQAgQqAQAUQqAACFQCBCiBQAabTopcA/qiBcVIPEKgwQJCuJNmoj3eTPEhy5KVBoMLZzSVZS/JKkrfqnvgoye+T3Ety7CVCoMLZ74EXkvyHJH+bZDXJT5IcJvlttVRBoMIZrCZ5rQL1B0mW6/O/S/Jpkr0YT0Wgwpm7+y8meSPJSxWeF+vzqmCIsik4e6CuVIBuV+v0KG1SajfJQ61TBCqcvYe2meTZep5Psp/kbpIvKlBBoMJjdPdfS3Kp7oe9tNn9HWVTCFQ4+//9rbSx029Wl/8kyf0ktwUqAhXObqm6+m+kTUatpZVK3UlyvYJVDSoCFc7w/36juvpvJnkmyUJ192/U44FARaBCzjQZdTnJtypQN9MmoK6nrZK6VuEK6lDJLEwIJaMtSZrvfd/jr/ne8xWgbyT5dnX355JcSfKLJP+S5LMkBy4TApVpD9LFtNVJi2ljlvv1fDzA9+oey9WFX6vvcy+tjvToK7r6byT5XgXqhSQ3k/w0yf+q5+smpBCozEIR/eUKtO20iZ+raRNBu71gPf6KgJ1PG+tcrMdykvW0yaWXkzxX3+edtKWj/c1NFio830jyn5L857TZ/eMk7yb5xyQ/qi6/5aYIVKY+TF9K8u+S/E2Sb1TgfZTkk7SJoJ3qau/nj1cpzfUC9EI9d2H6jQrKZyuc/znJPyV5r37GXH3tzSTfT1uz/536Ph9VN/+n9fGuySgEKpniic/VCtPvJ/nvaRuRPF/hebO62DcrUPfSZtj3e8F2Ui3M1bTxz61eoG6lFeVfrK/vpM3aX6xg/V392W8n+esk303yZ/V9bqSNm/4kyQfCFIHKNOu62a9Xy/SHFaavp413Jm3rvP1eq/Swnh+eCrf5tNrRlXos1fdfqv/HC9USXa+vX0rb4/Td+vy/TvJX1VI9qVbxL5P8Q4XqrRg3Zdiu2MmJoSLG1jLdTCtN+kGSv0vyb3pF9KdL9k5OPfKILn9/Nn+uvj73iJ993KspvV6fu1xhezNtn9NfJ/lZkp9XV3/HuCkClUzxSqRXk/zXJP+jWqiX08ZB587h55/0WrtHNbzwaQ0D/KgC9ZMK2D1dfXT5mfaJqPW0zUdera72eYVp9/O7YYGdJB8n+d9ppVE/T6su2Kuw1apAoDLVuhbi4SMK78/773E7bbz0H5P8uML0QJASS0+ZsVCdm4K/w0HapNPnFa7CFIHKzPV+tqqrf6G63pPcCOX5eqz7f48uP5mxcqmttPKo19JWRS1MeN/Tv0ibGLuSNnb6RUxEIVCZkTB9K8m/TSuivzDhrn93sul/zJcLCN6PQn4EKpneWf1+a/Dv0tbMv5ZWaD/pkN9O8pdp+wc8SBtD/bC3M78xVQQqmZax+OUKrW9VmP59kn814e5+TtXFXk7bZeokbXFBt+T0dg0DHApWFPYzyRbpcrVKn69u/l+nbX7yl2kTUkuZrqqD/bQVVO+l1aP+Mm3l1Kc1HLA74HaCIFAZaA/SherGb6UtJX0zbfOR7vF6fW0p01sfez9tZ/4PKlx/U88f98ZZD3rDAW4UBCoDh+bpAO3vP7pV3efX08ZLv12h+kLaLk8rU9LN/zrHFaw7aTWqH6dNVL2XtkPVZxWs3WbVB6f2a42gRaCS3kbNC6d2vu82bu7v4LSSVse5WWF5OW056csVqK9WkG5W4C5kNld0PUjbS/Vqdf8/qecrNURwu1q1Xcv1YW93rO5x1AtcN5ZA5Qkf71zsBeRWWjnTSu9ra/W19bRSo5X6PdsVps+kjYs+k7Y9Xrcv6dKplm1mdFXXcYXlbrVM71QrtXvcTnK3QnW3Qvh+fbxTH9/vVRI8VEEgUHnyznBa661aeqFamC+lHRmy3ttXtB+oy/VYrV+v1WOlPr84wfX55xGuR9Xq7E4QeFDBuZtWEbDXC9T7aQsFbqeNy35eQwbXTh3v4mYTqGR2C+zXKzRfSyuwf6M+frG67lsVjqfPaupv2LxQX59/Alqhw7Ze+4+jXlf/oAJ2p0L1SlqN62/TxmQ/zB9WELjpBCqZrb1IL6YdQvfdtI2d/zxt3PNStUJXeq3MR01IcfawPem1arshg1tp47DvppVm/TptsuumQwAFKrMVps+mHffxg7Tllt861b1f8DLlPCoIHqRNaH2QVvP6f+r5k/qaWtdYKcX0h+l30nbK/2GF6XZv4oic28qxpd7JrN0wy4UK1g/tJSBQme5r+UyF6X9L8l+qm7+lRTrRScGlugYr+XJSb6G3l4CWqkBlCltEW2nLPf9emE7tUdrfSFuaO9eb2PowrYrA2JtAZUpaQd32dH+TNm4qTKfzOq2klat9v0K0q2G9klazikBlCm7U7bTln/8+bYMSYTr9ofq9tBn/6xWsd3X9HYFCpmIi6vm0NfVvpZVFCdPpD9VX0jbg/k7aZJVrJlCZAqvV4vlm79x7pv++20jbC+HbaWOrq14Wgcp03Jgv1k15wTXNLA23XaxQfcW1E6hMT6A+n1YyteIlmbnexQtpK9i23I8ClUx8vf5G2rjpBeNwM3vUdrevgkligcqEr9962l6kq67nTF6/ter6e0MUqExBC6cL1JVYWjqL999KXb8NLVSBSiZe0P9MWh3qskDNrJa9refLjboRqEzAStqExjfTZvmV3WRmx8HXeoHqnhSoTOC6baYV8n8nbZZY/els70y17H4UqEyuu7+RVr/4etqkhvG32T7va8H9KFCZ7LVb6u28z2yf+7XsOgpUMtFD5A6cUfTEzPSvGUMVqEzOUe8hUJ+cFqpKDYEKDHkfLghTgUomWm6z6EZ8Ilqo/SO8XUuByoS6iavKbZ6Yc6fWXEuBymRvwhUTGU/Mm+OKk2kFKpPvJtpQ48kZQ50XqAKVyQYrIFABBCqZmuL+YzWoIFAZPkz7D56Ma4pAJZMZO+0/yMyveju06k2gMh0zw8x2y/QwyV7a3gzHXhKBivXfDB6oD5Ps17NAFajk/Jed9ncoEqizv3NY1+VHoDKhGf4D3cQ8KWOoD42hClQmdwPeTvJhkk+T7LgRZ9bxqS6/6yhQmUCg3kjybpL3k9zTSp3pQN1P8kCgClQmdxPuJrmW5Hp97Eac7UDdSxtHRaAyoRvxoG5ELZvZ7m3s1Zui42wEKhN0qNzmibiGD3T5BSrTMZnxwEx/Zr0Gdbeuo7IpgYoli4xgldSeQBWo2HGK4d8UDdsIVKYoUIXqbHf59ypUBapAZcJLFvdjDHXWA9U4uEDF+Bsj3hhFL0OgksnO9B9G/eKs1xIrmRKoTNnO/cxuoO57UxSogK37EKgwdZUaCFRgBBOLh0JVoAIZSVH/njFUgQqMJlD3LR8WqEBGMtN/rMsvUAEQqAACFUCgMhZzvQex0g2ByuBhupBkuR6uZezFgEBluOu3WA/X0m5hCFRG0FLFfrYIVEY4jooTFxCoDDmGuqTLDwKV0Vy/hQpUrVQQqOjyg0AFQKACCFQAgUrGNX46bxwVBCrDW0xbdmqWHwQqQ167pSRrSVZcSxCoDNfd10IFgcqIdCulFgTqTI+Bz7t+ApVMfPx0LclGtVLdkLO5dHjF9osClclbTvJMkucqVAXqbA7ZrNZjwUsiUJnczbjSC9Q113KmJxaXvCEKVCYbqEvVMl2vlg6zvUG4FqpAZUpuRq2bzOyk4nqSCzGOKlCZ6HVbcyPOvKUkF9OGbS64jgKVyXT315K8kOSVJJd0FzPLlRpbFaibrqNAZTKBeiHJG0n+LG1iyhjq7N5/K3U9rXYTqEzoml2oFuoLaWNwxlBnu5WqdEqgMuGSqc0KUzfh7F/LZ5NcTqvacE8KVHK+M8NruolPTKCuJ3k5bfjmctpEFQKVc57IuFjBqrufmV/xdjnJq2nj4QJVoJLzLbXZTLKthTpyJ/U473twud4c7cnwBLR2mM3x081zas2cJDnuBc2TdEJA9+86SnJYz93M+8Kp1/08Tq518oJAZQLd/RfS6k+XziFMHyS5m2QnX475rdbPXuxtHThtQXvSC83jXnh2bxAPkxzUv+t+/Rv36vV9qZ67N5DVMa9IW+oN46zW3+fYf3eByvi7+8/l/Mbb9pN8muSXST6szz1TYb6VNjG22nus9EJ2oRew849ohX3dHqB/quvd//rJqVb0UX18WI8HFZoP6tfH9e/aqRC9meR6khsVqC8m+U6F6knazPtr9bovjnGhxkv1cy4muS1QBSrj15XYvFiBtjDm7vC9JG8n+Z8VqodpY7fbdeN3oXqhPrdZ4dCFa7f59XK+XCLb1V12f7bf8jupn7Fb4Xb0iHDtQvOo11U/rJA8qMd+/fndCqebSb6orx3V17tW6Z16vl9fu5zk/XpOvXn9sPfvzJgmpp5Lm+2/WK/JQ//dBSoZ6zjbci/QVsbcve4C9f0K019VIC3V32OlHqu9ja5Pt1i7relW6vd04fpskreS/HkF10qvRXw9ye+qZbx7avw2vRA9qNB5WH/uQYVoF6ZdoH5R/47dU63Xh70APuy1CO/U36H7+/9VtRzfHOO+s90mKV3L330pUDmnCal+y26cjiqMrlULb6eCZ+/URMp8r4u/eOp54dSen93nnq1u9Q+TfC/J8xWaV5P8PMk/JXmnfubRqUA9PtUyPewF5MNTXzuqz3Uf5xFDBaftVij395y9WYF9PKZeQfdm2V1bpVMClYy/vGa9Wqcb53DtDitQb/daiqcDKb3QOj0j/qjnud6Y4Y1eq/LN+h7vVZj+OMknFWynQ+/k1Az96cej/o55zMmsw97f+X61WscZqOkF6sVe7+PEf3uBSsa2QmqjWkznsUTxsFqI3djjWW/us4TZwyS/rzC+m7Zr1n597r0kn/UCbJKO6jW4Va/D4Rhbj91M/6V645zvtaoRqIzhWm1WC2Z9zIHazYTfHSBQzxq6u0k+qJ+xUSF7r1qED6dklvu4AvV6hepBta7H9Ya52XvDXBCoApWMtWRqq7r8q2MO1IMKkY/qeX9MYfWgftbcqdKnaenqdsF/LW18d7dCbxyvfbdp+HYvUImlp2SsE1JbY560OEybhPl1kl+kzbYfjDGwDnsTR8dTOG64nzbee6Va0EdjvBe7crINjR2ByngDdbW6++NccnpSXe73k/zfCtSbT3nX87CGJa6kTdAdjrksbusclxUjUJ/qM6S208pqFsbY1b+S5GdJfpLk47RZ+Kd5tvm43mSu1pvLfsY7rHOhAtVGKQKVjHeG/+IYN5XuCvnfq0B935ryPxpHvTLm12SxrrNAFaicQ6BuVdd/bkyt06tpK6LertbYoZf+DybpPh1zt3+ht+rM1owClTHvgbo1piWnD9PKgt5JW2b6aW9FFC1Ab6VVPVwd42vTTT5unMPSYgRqnuY1/Jtj6goepq0E+lXaKqVf1a/tdpQ/Wob7WXX7d8c0rtztxbquhSpQGX/J1GZGW05zkjbJ8kGF6Y/Stunbs+wxjyqfulat97tj6vbPVW9kTaAKVMYfqOtjqE/cqUD9RdouT19YofOVLfnbFag3Mr7t9RZ6Wx+6PwUqYyqZ2hzDktOjtFnrK/UQpl//Wt2rbv+1tFVeJ2N481zsbX9otZRAZUwzv5sZ7ZLT7niTq2mTLbdsanym16tbhrozpkBdqjfONYEqUBlPoK6mzfyOakLqpHe8yb+kTUTd0DrNWaoh7lSo3hvTOOpihel6hauZfoHKGHZzH+UNdlwt0v+XNhn1dgWEmf2zdfs/T6tLHUe3f6HX5V8UqAKVjLwGdaO3vntuhEtMf1Ghek13/7FWk/223oSujmHjmLneMTO6/AKVMdxcF3ot1FF093fSdsR/v1eorkzq7K/d+2l7HbyXNpF3POJ7cql3giwClRHP+q6NcNb3oFqk76bVnN4XpnnccdRr1UJ9J23o5GgMxf1rSqcEKuPp8q/2jmEe1l61Tn9Tzw8E6kATeleqpXplxDtQdSvj1myQIlAZz6bD3Xn38yMYA9xLm1D5LONb8ZOnYHLqbtr2hp/WMMDxiLv8o3wTRaDSm+HfGlFd4nHaOvQ7aWN/JqKG29Lvs7Rhk1sjfGPqWqjW8wtUxrQMcVS7D3W7z1/VOs0oxlKvpy3bHXW333p+gcoYu/xrI5jh76+M+qRaqQJ1+BKqj+r1HNXG0+OYiESg0tvBfWMEM77dRMpvqlWlkH80b1Cfj7jb3wXqSj0EqkBlhDWoG2l1qEtDtqbuVpj+NG1XqV2z+xnFDlQ36g3q84xu4+l5gSpQGe9GGYsjuPHfTjse+rrufka5FPXDeozqmGnLTwUqY9woY9jJie5MpA/TitL3tU5HZq9apx/Um9bhiAJ1WaAKVKZv9/aTCtTbaQfv7Ro7Hdt5U5+njauOqnTK8lOByohn+DdGsA/qYbWk9upjrdOMdLb/ftpM/ycZzSbd873VUpafClRGvEpqmBZqtzrqfrWe7HmasZw31W3UPYrjt/uH9Vl+KlDJ6CYm1oco6u9Ke67kyzE+q6PGd97UR/Va741wPb/ifoHKCI8+GWZj6eO60d9O8su0Mb4DL+3Yuv2f1WPYIv/53vi59fwClSkJ1IfVFf1N2s5IivnH2+2/nrZZyu0RdPu74n5dfoHKiGsRBy3u7rr7H6aN7enuj7/b/0na0MrBiE4/VdwvUMloxtA2qoW6MGDR+RfVBf08yqVyDkX+/dd7mFNRR7moA4EqUKtlslk31eIIWkz7XtacR5H/ter23x2yomLp1D4Ouv0ClSFLpraGaKEejHhMj5xpzPpmvYndHLLb3x9Dt1pKoDKCm2nQnfq7w+Supo2h7ujun+va/s/qtR/meJnTZ0shUBkiULujowdZJdWN512pVuqelzTnuZP/59UzGKaqor9STumUQCXD74O6NWBRf7cz/5XYSPq8dUMtHw1ZWbFwaumxLr9AZUDLFabbAwbqQQXpDd39iXT776SNo14ZYrOUuVMHNCqdEqgMMXa2XTfT0gDdzr0K0xt1QwvUnOuqqd0K06tDlKt1lR5b1UpVOiVQGfBGWktysQJ1cYAbeietfOdmlEtNqts/bA+h23Fqc8A3VgQqvaOjL1bLZGHACanraeOoVkdNptt/P22f1PtD1KP2A9USVIFKBpuQ2kxyqYJ1foAJqS9GcDMzXLd/p3oIw7ypLfbOFBOoApUMtkJmuwJ1dYgJqVsZrg6S4QJ1r67BnQw+7NL1VjaH2MIRgZqnefx0tcL04gA30UndvLfr4eyoTHT3qe6NbW+IcdS1IeqREahP/fW4kORykmeqmzfIDPPttKJy46eZ6DLUu9Xt3xkyULcHHE9HoD713f1LSV6q50FLpu7G+GmmZPep6/XmdjjEaqnteqNVOiVQeQwrSZ6rQN0aoEXSjd19MUQ3k4x8YurOgL2FOaVTApUMVX/6XHX51wZccrpTrdN9gTrxQN2v1unOEMt/u1VzWyamBCqPdy3WK1Av1c2TAQP1ngmpqen2H9TjeMDrsVhh+syAZXQI1Kc6UC+ljZctDDB++rDXQj0QqFPRSj2oN7eHQ4yrb1WvZcvElEAl57IHatciepA2fmpCKlNxztS9tNKp3SFm+rvKj4vGUQUqeaxzhFaG2KH9qG7iQ63TTEvp1O20/VEHnZjqei7PDjEUhEB9KgN1vlqq8wNubtyN2T00IZVpWtN/o1qqR0NUf1xKG0ddc98KVHIuu8UfpY3XHQjUqbkmh3U9Doe4JovV7d+OzaYFKjzlvY7lCsX5IcbXV6rr7wRUgco5jsFeiA2JM2Wr31YrEOeHnLTsHgJVoHKGQFzM4GOo3TLFi9U1tN3bdFzT5WpZDhOow46vI1Cf2qNPVodohSxXmG5bVTNVb5Ir1VKdn/D3QaA+VV3D9equDzpOtpRWx2pVzZNRuXG6pbvmSGmByuNtgjHM+OdCfY/nYlXNNF3buRH0FhZHNBaLQH2qlp1uD7EaZr4C9YW0QnBF4NPR5V8eYrFG//us2WhaoHK21sd2BeH2EC3Ubseqy9VKXYtx1EzBcuKNIScJuwqOjV7pFFN6IzMdN97qI268kzzeEtLu98/16h7nYhnqpE+w3RxBV70rietv4+e6ClTy6CWKu2m7u99Im1RazB+uejo5w+THcZIrSd5NWz++56ab+P213nujHPZ7baUNC3XLT22AI1DJo3cluprk50mer3CdT9vt/d4ZlpLOVwvmJMknSX5SobojUDPphRbr9VgccvhlKa3G+MV6/kygClS+uoV6K8kvKjjfreer+XKXorMEaur3f15h7JC+yVduXKhAXRjBfMdW2vE4l6vbv+dlFqjkK7d6u1I3yTu9Q972z9ASmeuNzx3W9zrSOp2KQN2oLvrCnxj3/rqSq/5KuGeq279sHFWgkq+dUDpIG0O9Vb8+tmvUE3NtT07tCvawt5P/4SPGyee/Ytnq405UIlCf+i34jI09GdfyQb053qrwXK0AvZXk07QhnXv1+05vCr6UVvr2ZpLXqqV7UL2W+/V9BKtAhTxNx0h/nOT3Sf6i7rcbaWPlP07yftqY995XBOorSf62hgveOBXWCFR4quylVV38MsnL1TL9XZJ/SPLP1Urtzv86fsQk1If1/FK1Vpfy5c79q71SOQQq5Gkoh7ueVsY2lzY7/0GSn1VY/qmD+06S/CbJ20neqlC+XAG7nVbJIVAFKuRpGUfdSfLbtLHPtSR3K2QfnCEM99LqTd9J8t20GuVLSV6tjz+N0jiBCnm6aoy/qACd751Me3LGP3unWrUfJfl22jLWNypUfzvE8dTE5iiQGZ2gOqgW5+POzu8nuVaBejutlOrlJK9Xa9UWjQIVyNnHYe9U9/56hfOlJN/oFfgjUIGcbRx2v4YNuu79atoy1A0t1BhDBR674dOVSHU7kJ1lFzIEKpA/XM/frbr6pFqlO2kb6NysIQGm5WKdnHiDgykP1I20Sai30o62eZA28/9+haqlygIVyOOd6NAdf3JUofog6lAFKjDw6amx61SMoQIZ1RaARNkUgEAFQKACCFQAgQogUAEQqAACFUCgAiBQAQQqgEAFEKgACFQAgQogUAEEKgACFUCgAghUAAQqgEAFEKgAAhUAgQogUAEEKgACFUCgAghUAIEKgEAFEKgAAhVAoAIgUAEEKoBABUCgAghUAIEKIFABEKgAAhVAoAIIVAAEKoBABRCoAAhUAIEKIFABBCoAAhVAoAIIVACBCoBABRCoAAIVAIEKIFABBCqAQAVAoAIIVACBCoBABRCoAAIVQKACIFABBCqAQAUQqAAIVACBCiBQARCoAAIVQKACCFQABCqAQAUQqAACFQCBCiBQAQQqAAIVQKACCFQAgQqAQAUQqAACFQCBCiBQAQQqgEAFQKACCFQAgQogUAEQqAACFUCgAiBQAQQqgEAFEKgACFQAgQogUAEEKgACFUCgAghUAAQqgEAFEKgAAhUAgQogUAEEKoBABUCgAghUAIEKgEAFEKgAAhVAoAIgUAEEKoBABUCgAghUAIEKIFABEKgAAhVAoAIIVAAEKoBABRCoAAhUAIEKIFABBCoAAhVAoAIIVACBCoBABRCoAAIVAIEKIFABBCqAQAVAoAIIVACBCiBQARCoAAIVQKACIFABBCqAQAUQqAAIVACBCiBQARCoAAIVQKACCFQABCqAQAUQqAACFQCBCiBQAQQqAAIVQKACCFQAgQqAQAUQqAACFUCgAiBQAQQqgEAFQKACCFQAgQogUAEQqAACFUCgAghULwGAQAUQqAACFQCBCiBQAQQqgEAFQKACCFQAgQqAQAUQqAACFUCgAiBQAQQqgEAFEKgACFQAgQogUAEQqAACFUCgAghUAAQqgEAFEKgAAhUAgQogUAEEKgACFUCgAghUAIEKwOP5/0Py7pYNBM2IAAAAAElFTkSuQmCC",
  t3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVQAAAIACAYAAADdZZTJAAAcEklEQVR42u3d6W8d15kn4B9JcZeoXXbspLM5nc6kewaDzNZAY7b+rwfzYYDBbIjTCZJ0J04cb7F2WYslizs5H+ot6IQtORJvFe+l9DzABSVbIqlbrF+d5T3nzB0eHgaAyc17CwAEKoBABRCoAAhUAIEKIFABBCoAAhVAoAIIVAAEKoBABRCoAAIVAIEKIFABBCqAQAVAoAIIVACBCoBABRCoAAIVQKACIFABBCqAQAUQqAAIVACBCiBQARCoAAIVQKACCFQABCqAQAUQqAAIVACBCiBQAQQqAAIVQKACCFQAgQqAQAUQqAACFQCBCiBQAQQqgEAFQKACCFQAgQogUAEQqAACFUCgAiBQAQQqgEAFEKgACFQAgQogUAEEKgACFUCgAghUAAQqgEAFEKgAAhUAgQogUAEEKgBJzngLGPgBfSbJQpKDJHtJ9r0tCFR4tSBdTHIuyeX6uJnkdpJHSXZn6HtdqJ/7uQr7vSSHLiEClVkJ0rNJriX5fpIf1q/vJPlZkl8neTAjLdXFJOeTXE2ynORxki+SfCVYEahMw9yRFum1JN9N8qMkf53kB0kuJPm8/uy9JE9mIFAX6vv6cZJ/neRSkltJPkjyaROsuzVcAQKVQYOzDdC+q7xcLdLLSb5dLdIfV5B+M8nF+vPzSd5KstZ8rmlaru/vb5P8fX1v9ypQf5PkwwrW2/UA2KkW66GWKwKVrwvKuQrIPvja8Gz/+0K1RFerNXq+WnbXkvxFku/V691q/S3X39mfwTHKxfq+f5DkL6vb/616KPx1ko8qWD9I8lmS+0meVot1t/4tB/Wx//e0gatVi0B9A7vpy0nWKyDP1u/nmzBdSbJUPxtL9WfPV4v0SvPxaoXrufo780daovP1ufuQnZtisM7X93ihvv/15ntbq3/Ld5L8VZKPk3yS5Ga6sd8nFayb9dqugD2sh8XOkf+3V+GqVStQeQ2D9Ey1MDcqCN9O8o36eKkCZb4peVqpoDlTAbzWBPB6/X65Cd35FwTYRoXUX1Y3+kYFzuEUwnQ9yTvpJs3equ9/rmm59u/RxWp5/6t01QmP0o2rbtbHp/XaqZbqbgXu/XSTcHfSjcV+mWSrCVcEKqfcQoXflQqJ76ebPPqLCtQrFZJLTeuy7+Yf7fafaf773EuMifaB+qMKmK0k71erb+uEQqZvcZ+rbv3fJvl31c1ffsGfXasHyqUKw/6127x2mu7/XoXtg3po/DHdOOyn9QC5l66SYFuwClROr8Xq3n63Wlv/slqK71Yr7GzTFZ//msmoDDQJNF8twJ8nuV4hM+Zs+kJ9/UtJ3kvyb5P8Xb0Xl//Mz/18MzyS54yVHh0/3a+Q/apaqrcqUD9M8rskv2/+zUqzXvcu4eGh6/sahunldDPvf5fk36ebiLlSLbAzJ7jk+KBacDfS1aO+n+SX6cYp7zaz6fsDBE3fylyq1vE71UL+Sb3eq/dlaaSqg7bF+mW1WD+sh8jP0k123W2qB9BC5ZSE6d8k+a9J/mOF6fn6f3NTGL9cq2722Qq5v0o3m/776iLfrdbbVtPFbmfN55oJrX6y52hVQl+JcL6ZYPoX9T78sL7u2WbIYqx/61Kz0OFyfd1v1RDLRoXrrSmNJSNQecVrealC5O+T/Ofq5m9UkExzYmw5XcnSuRp2+FG60qRP6uOt6i73k0BbTbD2wxJb1aLdbaoRVtJNOF1IN9n0rRrm+F6F6jcqZJdOsFXejscuNRN6q3WNfipUBSqZ+SWg/STQf5mhMD0aMusVgv2igL9JN3HzRb0eVKg+qQA9rFBKBe7NdLPs/Yz8xfpc16o1+E79+mJ9raXnlHOd9P11rgK+LR37af1bdvzoClQyc6VRK+lm7/9DunHTWQrT55Vx9SuuLlSLta/l3KrA3GrGGhfr4/2mSmC9QvNC/TvP1atvFS7M0NaU/bDHt5tJrO163auWOAKVGQqp8+nGJv9NusmXWQzTr5tN7+tk+3HS/pWmVdeH7X79nXYBwsLI46NDhupOkofVIn+abvxY11+gktmZiLqWbvLlvWq5LeR0LofN13zvKxW67Z+fy+kalllPN7b7k3Tjx7eqZb7rxzh27GcmrKSbfPluuhnupde4Jd4uOpg7pfdbP6b64xruWPYjLFCZrVbP23lWGuSazn6v8HKF6jfr+s15WwQqsxOo19KVTGntnI6W9mq6Mq93cjrGuxGoeVPW6683y0ndmKenldovQjjnuglUZmv2uN1Cj9Nx3VbTlX2dNTksUJmdlk4fqMvG4k5Vt3+5qZ3VQhWozEhB/6VmeaVAPX371K5qoQpUMhNnJL2Vrlzq7QpXTlfvog1UD0OBypTrGd9Ltx7+3de4/jSv8YTicj0IBapAZcpdxvV0dYzfTje5odt4+q7hYrP3AAKVKV+7xeb8J07f9euX064LVYHK9LRHbzhW4/R2+S+lW9v/zXTlU7r9ApUp2W9eAjWndkPwH6Y7VeGCVqpABXLsMdS1dKulrtavtVAFKlPsMp6Z8X1AebkdtMzyC1RmoDB85YTPSyKjjIcfGLYRqEy/5Ga5PrqOIFAZoKtoIgMEKgMFKyBQAQQqMZkBCNTXKUzbFyBQyWRjp6ftKGUQqGRWC/sXXEMQqAxT2L9klQ0IVCa/bkt5tnWfQAWBSibbbWonyW662X5AoHLMMH2U5HqSO0m2vCU57Sve3IsClSnZS/IgyWdJbiTZjPKp0zwWvhyb3AhUMs061K0kD5M8rm6/QD3d9cSWEgtUpnwz7tXLGOrpvH6b6YZsbid5km4oB4HKFJeeCtTT6SDJl0k+SvK7JF8IVIHKdG/InSTbDuo7tQ/EJ+kmFq/Xrz0YBSpTDNTd6jYaQz2d12+7gvRpPRQRqMTJpxw/UJ9WT8P1E6jABF3+XUM2ApXZm5jidF67vnfhGgpUZuSG3NPCOdVlb5YOC1RmqMu4mW4Mzk2ZUzf+vZ1ugYYHokBlRlo422b5T3WgbptUFKhkZmaK950tdaqv34HehUAFQKACCFSidAoEKrFrPwhUZn+WfyvPZooBgcoEhf07UYcKApXBd3wHBCqAQAVAoL4212+hXg54A4FKjn8EcfsCBCqZbEIKEKgMdP3O1EsrFQQqE4bpcpKldOOogEDlmBYqTJdcSxCoZLDJKUCgwhv7IOzHvw3XCFQgkw3XLNdLHbFABSa895YEqkBl9rqOnO4uv/tQoDIj3cYzWjggUJm8hbOUZLW6ja4lCFQmaJ2uJDlXoepans6H4rzexevjjLfgVN+MK0nWtVAz9l4JY7y3/Uq3JUuHBSqzs0pqxRhqxjj8cDPJ03pv+4fW3MCBup7kYn1ccC6YQGV6FpOcrS7/skAdzEGSr5J8nOSzJGtJfpDkG/WeD/lA3EjyVoXqYrqzwRCoTKG7v5zkUr1WBOqgrdO7Sd5P8g9JrqUbo740cKDO1+e9UMHqXoxJKaZ33VaqZXO+uv4MF6gPkvwhya/q4/10R3YP/VBcaHYLcy8KVKbY3b9Yrafz1oKPcl8cJtlNslVhejjyfrbuRYHKlLr7a0m+meR71RXVXczga+zXTqDlON+s5zfTL1CZUqCuJ3m3QnVDCzVDT0rtJtkesWV6tJZ4tXodAlWgMoVrtlxBumH8NGOMoX6V5HHGn3VfqJbwhaZ0CoHKFAJVQf+4CyYupStpujJi2C2kGwv/dpJ3Kly1UqNsipO9Zufrhl8XqBljwu/tJD+pgLtYv18c6VpeTlfn+r0kHyZ5osBfoHJyVpJcTVdoflagjtJqPJ/k++nGNtfSVVMsjtgavqyeWJef6XX3FfRntPX7e9VKvJvkXrolqAcjvs/tmWDt/gFooZLxx/dW001GnXX9MvTs/k6SL5L8Osn/SnIzyY/TjaVeHnHSaL7Z29YDUqBygtdrI91EybkTun77TflQf+NPa8u5w4G+7mHz2k9XIvUkyZ0kHyT5P0n+X7VO15I8GnFcc6EejtfSzfYvjbAqC4HKcyxVS+kbJ1R/ulthcjfdzkt9udZqs+3cQhO0bfd1rum+HlYL8EVHX88/J/AOmo97Lwj1+ed8zfnnfJ72tVf/rn4V1ONqlX6e5KMk/1Svz9NN+j2uP7c/8pjtt+q6/r6CXNdfoHJCG6JcrZt9buSxxC8qXH6R5HYzQXOpgnWtXutNyC42SynnK8Q209V27ubZ4XRnmi0I15oSsL4O9FGFeN96fFz/b7l5rRwJ9Pbz7FUXfru+/la9NutzPUnyZf0bb1aA3qh/56P6e2fqe9gcMVDnmvf1Wv36gUAVqJzMktPL6Up5lkYK1MMKk3vpxhL/R5L/m+RWheWFalFtNNsHnq/Xen2PK/X9LTW7N92pYFqo8F2p8Lua5L1qoa1W0P0+yT9WwD2pgHtUIblcf271yPLQ5XpfNur3202B/qP69dP6+OTI61F93KzQP2jW8j+t196AQw55TqnW+bq2682DCIHKyGNtV+vmWxwpTLcqyH6R5H+mG0/8sIJprtllfrHZ4HqtCbiVI63I/XS7Nd2rzz3f7LC0kuQ7Sf5TE663022d99+rC962LvebzUQWj+x2v1ThfrYJ1KfNRtHb1WLdrY/9MMJ+vQ6e0yrcb0J45wSu7ZVmKz/jqAKVEyjovzri+OlBkodJfpnkv1XL9NMjxeY7FTJzzZjlfLNzUt/9Xmi+x+0mENu/s1jhfabC8Dvptst7vwL9RtMyPDhybPZc/nT8dL4ZbkgTlPvN+Gk7pvsyXeq9ppW7XZ9jYaRZ/rWmhb1Y7xcClZH0XdordfPNj9RC3Uw3pviHdOOKL1q5c/icyaY8J/S+LsDm62u8X0H1zSR/rDC9UyF2+Jyv+yLbGb7C4WkNCWyOGKhzzf62F+paPzGOKlDJqBNSF+s1VkH/XLMS6+1qLR1nKeThS4Rfe9zIHyq4NtJNFN2ckZnufoLsfjMptpjxKjgupJvwWz1SJYFAZYSgu9B0CTNS1/NCkh9Vd/tWBdzDESdJDuprbDUH1e3MyKRMH/j3KlS36zpkxImpKyamBCo5kSNP+lKlhZE3Bzk/8uTX84JrewZbZP0QyJ10lQqbdQ3mRpyYupxnizZMTFnLz0jXabVutNWRrttBEx4fpZvZv1Utx5MIulnt3m6nq1W93XT7xyyLO3+Cq+DQQn1jr9PZutnGCNTD6tp+lq729GdJfppubPOrN3wsb6+GPG7Vx72R7pu+nGzsYR0EauzR2bVaLow0IbWfbpywr//8ZZLr6cY29+zgnycVqHerxb4y4sRUfxLDsokpXX7GDdSNkVZI7VZY/GO6s+g/rNbYrrc+h+kqEG7V66uMN1m0kG5C6lwTqAhUBr5G/Sqg9ZG6ggfV8voy428Gchpt1wPn83Sz/Xsj9hhXm0B1fwpUMk7J1LmRD3KbO7KDE/mTcdT76caYb4+4imm+mZhac38KVE5fydRhurrPx82OUMbt8s/GUR/nWW3u05Heo/nm4bnqFFSByrglUysjXLOddKVSH+bZun2B+vxu/510k3WPRur2zzXbGQpUgUrGmahYaY6Nnhu45fUgyW/STUZ9Epsbf123/0EF6r0RJ+wWBapAJaPXoJ4deIa/n73+OF3N6S8rKKzOefHD58sK1Nsjdfv77RH7QHXGlEAl49Qmnh84UPfSzVz/ulqnn2mdvvQy1DHLp/qZ/nXF/QKV8Uqmzg14g/Uroz5O8vN0O+Q/thlHXuWMrbGWofZHuZwd8VQGBGre5KL+teb8pKFap18k+W268dO7ivhfabb/dp6dQHA40iTk2ZEmIRGob3wLdW3gm2s73Vjgb9Nt6Kyrn1faavAP6Q4vvJXhj0bpz9zaEKgClYyysfT6gCtn+lD4pILhvomovMpQSX+I4E+TfFDv5cEItahnR9xZDIH6xl6f5SPHI2eAccA7FabXM16Rel7jcdQ76YZKfpNu6GR/hGGedaVTApXxalCHmKDoS6Wup9vz1Njp8U+GvVWt/DsDn2U1pxZVoDJeoPbHMy8OEKgH6WapP01XJmVm//jv4+N6MN2sh9TBwIG6HqVTApWZDtTddLPTn6abqd72Fk98Ouxn6VZQ7Y/Q5Vc6JVAZocs/VMnU1pH16Lbom3wP2Y+bo2KGrkW1L6pAZUbH0voTPG/n2dJJ3f1MVJPaDp88GfD9XGhqUe2LKlAZcOehsxWqZwbYVarv7t/R3R9sL4Qb9Z4OWX7Wl06tCVSByvA1qJN2+ftJlI+T/M7sfobcgepeutn+mwN2+49ee/epQGXAVVKTjqP1N/7v0tWfPtLdH3QHqk/r9eVA49Jt70TplEBl4KL+SWd6d9KNm35kdn9wW9U6/WTA7Q/b0qk1gSpQyaAnYE7S7Wu3nbs54i5Jzpvq3t/NgVuoalEFKhmuFnFjwi5/P37anitPBi3yf5LuRNTPB3xg9aVTQ9UgI1Df+BbqEDfUTrWgrtdHk1EZ5byp29VK/WKgbv/CkY2mBapAZco1qG1pz2dJHuruj9rt/7R6AkNsh7jQlE5ZLSVQGShQJ5mUaNfufz5w8Tn/fNHEjeoJDHFy7JCTkghURf0D1KDuVhf0s3STUjve2lG7/fcqVIc4ZnruSNmce1WgMuFKmXMTdvm3TuAseZ5/zPTOwHXISqcEKhOeKzRJyVQ/+3wr4x17TP6kyP9JutKpod7vdqNp96pAJZNvLH3ckqm9apXeqG6/Yv7x9fW+NzL5XrM2mhaoDFwyNUnJzE66utPrI+zXSb52zPp6fdwZaBxdcb9AZcKu3tnq8h9nhvcw3azzzbq5rY462bX9f8yz8inF/QKVTH+XqfPpVkktTnB+/K3qglodlRPb0q9/kN0Y4EGmuF+gMtCE1IVqoS5OMH56K10xv9VROfHyqc8z+R6pQx/SiEDNm7opyqXq9i9MsNz0ThTzT6Pb/7ACddLewRjHiCNQ37hAPVtd/rVjXKN+d6m7dUM76iRTWTXVD7dMsgz16EbTWqgClVd0pm6g88esQe3rT+9UK1W51MnbSVdZca/C9WDCFur6gAc1IlDzps3wn0s3IXWccbO9CtS7xk8zzfKpLytQJ5mYGvpcMQRq3sQ1/BsTTEj1pTv3J2wdMXm3f4iHWrtaSgtVoHKMNfwbdROdOWZ381F1Obdiuem0AvVpuuL+BxNMTM3Vz8Bq00I1jipQecWSqfMVqAvHmJDarlbRw/q1QM3UyqceVE9ha4KewkITqFZLCVRe8eY5l65k6jiB2reMHlS33/hppj6Oen/CSou2uF8tqkDlFSylK+i/XDfQcUqmtqrL/ySWm2bK9aiP001MTXK89NGNctyzApW83HjZSoXp5WPWHe6nq3t8PGE3kwx2eF8/MbUzwDDQmntWoPLy12ItyZXq8i8fs1X0tFpEAnX6gbpd1+JJjr8Etf+5uJjjV34gUPOmjp9eSTfLf+aYa/gf101sQmo2uv079To45vWYq0C9Wq9V46gClZfv2m1McDDfbrr6xyf1a4E6/VbqTj3c9iYYClpN8laSd+qh674VqLzkDu3Lx2ydHlaIPk03jur8qMzEOVNfpqu6mGSmf6l6Lu9W19+KKYHKSwTqXF2TuWMG6l66sdNtM/yZldKph+n2R304wUOuHw66mm5yyjiqQCUnM2a3Xd1M3f3ZKZ2adAlqv0nK2QmGgxCob2wrNRN0+beaSRAy9R389+p67E34kOt7L/MxKSVQeel122eOeV0OK0T72WQt1Nm4pvPVRV+c4H7rg3k7hnMEKnnZcbLldAX9x9kEo9+pqj922MRFZmY7xtUJVzkdVojqfQhUXjFQl+vXc8csu7oUExezth3jEEeYHFSo7ul9CFRe/nrMH/O69EtXL9XLkRmzM4yzPGGXH4HKBGVTmaBe8WK6vQCs+56dMdSFAa6FSSmByiu2ZFYqFOcnOI9qI1294obympl6UM5N+DnaISH3rUDlJcY/L1QQLk4wDruR5O3q9i95a2fiQbk0wG77/eSWw/oEKi8ZhG9VqC5OuO77crNjle7hdK/rEJtDzzWn4a7Xz4frKlD5M131y+lWw8xPMBO8m2czwW666QfqWrplo5N21c/Uz8Z5E46zfSMzGw+2My+YCT5o6hAPmtd+U4/Yj9FtJvkwyT8luZ6uCJzp3l9rTQs1Axwvfqk5zUE9qkAlL17zfTPJ7bpxlpqlpE/Tbcu32ayW2W7WhvczyU+S/CrJ/07ycf15NYuZ6u5haxnmxNJ+WOhang0L2VFMoJLnH/18M8nPqwXyuLqIj9Id8nYv3RZwjytct+rV73m6UNdyM8nnST7NZLsbMVxR/1AbmszV57qWbmhoua43ApXntFDvJ/lFtTx/W63OB+nOdn9YYbrZjJHuNcMBfVnNQf2ZLeu9Z6qF2s7MHx75mOb3h88psZo7EtDnKlj7iSk9EIHKC1qpt6pr/0HdKJvN+u29I8dofN2N5CbLTJ0r9bRpTe42D8X9ZlOb/vftJjkLR8quHtfD9SsPTIFK/uwGGDvVUn3YtFhMPJze6/kkySdJft0U5T9Mt4v/07re+3m2j+1us/fpUn1ca44Vv5nkH9IN6RgfF6i8xE0oRF+vY6Q/qGD8Y7U47+TZkSi7TcVG32rtu/b9ln/9uOn5dMM/v6rPpYJjBs0dHnrIwcgTUxfr1Yfs0yNDOO0rRzbJ6UN1tUL0vi6/QIU3OVT7zVGObgL+qpuiHDbjrghUgFh6CoBABRCoAAIVQKACIFABBCqAQAVAoAIIVACBCiBQARCoAAIVQKACCFQABCqAQAUQqAAIVACBCiBQAQQqAAIVQKACCFQAgeotABCoAAIVQKACIFABBCqAQAUQqAAIVACBCiBQARCoAAIVQKACCFQABCqAQAUQqAACFQCBCiBQAQQqAAIVQKACCFQAgQqAQAUQqAACFUCgAiBQAQQqgEAFQKACCFQAgQogUAEQqAACFUCgAiBQAQQqgEAFEKgACFQAgQogUAEEKgACFUCgAghUAAQqgEAFEKgAAhUAgQogUAEEKoBABUCgAghUAIEKgEAFEKgAAhVAoAIgUAEEKoBABRCoAAhUAIEKIFABEKgAAhVAoAIIVAAEKoBABRCoAAhUAIEKIFABBCoAAhVAoAIIVACBCoBABRCoAAIVAIEKIFABBCqAQAVAoAIIVACBCiBQARCoAAIVQKACIFABBCqAQAUQqAAIVACBCiBQAQQqAAIVQKACCFQABCqAQAUQqAACFQCBCiBQAQQqAAIVQKACCFQAgQqAQAUQqAACFUCgAiBQAQQqgEAFQKACCFQAgQogUAEQqAACFUCgAghUAAQqgEAFEKgACFQAgQogUAEEKgACFUCgAghUAAQqgEAFEKgAAhUAgQogUAEEKoBABUCgAghUAIEKgEAFEKgAAhVAoAIgUAEEKoBABRCoAAhUAIEKIFABEKgAAhVAoAIIVAAEKoBABRCoAAIVAIEKIFABBCoAAhVAoAIIVACBCoBABRCoAAIVAIEKIFABBCqAQAVAoAIIVACBCiBQARCoAAIVQKACIFABBCqAQAUQqAAIVACBCiBQAQQqAAIVQKACCFQABCqAQAUQqAACFQCBCiBQAQQqgEAFQKACCFQAgQqAQAUQqAACFUCgAvDK/j8+0Cfay/5VPwAAAABJRU5ErkJggg==" };
const PRODUCTS = [
  {key:"t1", cat:"tops",    store:"norra",    name:"Off shoulder top",     price:110630,  col:0, row:0, tags:["minimal","soft"]},
  {key:"t2", cat:"tops",    store:"meridian", name:"Ribbed turtleneck",    price:129130,  col:1, row:0, tags:["minimal","sharp"]},
  {key:"t3", cat:"tops",    store:"lune",     name:"Cropped knit cardigan",price:166500,  col:2, row:0, tags:["romantic","wine"]},
  {key:"k1", cat:"bottoms", store:"meridian", name:"Pleated mini skirt",   price:184963,  col:0, row:1, tags:["minimal","sharp"]},
  {key:"k2", cat:"bottoms", store:"norra",    name:"Denim mini skirt",     price:147630,  col:1, row:1, tags:["casual"]},
  {key:"k3", cat:"bottoms", store:"ode",      name:"Bouclé tweed skirt",   price:218300,  col:2, row:1, tags:["romantic","soft"]},
  {key:"s1", cat:"shoes",   store:"norra",    name:"Leather knee boots",   price:477300, col:0, row:2, tags:["minimal","sharp"]},
  {key:"s2", cat:"shoes",   store:"ode",      name:"Leather sneakers",     price:329300,  col:1, row:2, tags:["casual"]},
  {key:"s3", cat:"shoes",   store:"lune",     name:"Wine knee boots",      price:514300, col:2, row:2, tags:["romantic","wine"]},
  {key:"g1", cat:"bags",    store:"ode",      name:"Buckle shoulder bag",  price:699300, col:0, row:3, tags:["minimal","sharp"]},
  {key:"g2", cat:"bags",    store:"lune",     name:"Quilted mini bag",     price:588300, col:1, row:3, tags:["romantic","soft"]},
  {key:"g3", cat:"bags",    store:"meridian", name:"Wine top-handle bag",  price:647500, col:2, row:3, tags:["romantic","wine"]},
];
const P = Object.fromEntries(PRODUCTS.map(p => [p.key, p]));
const STORES = [
  {key:"norra", display:"Norra", wm:"NORRA", cls:"wm-norra"},
  {key:"lune", display:"Lune&Co", wm:"Lune&Co", cls:"wm-lune"},
  {key:"meridian", display:"Meridian", wm:"MERIDIAN", cls:"wm-meridian"},
  {key:"ode", display:"Ode Studio", wm:"ODE<br>STUDIO", cls:"wm-ode"},
];
const STORE_D = Object.fromEntries(STORES.map(s => [s.key, s.display]));
const CATS = ["t","k","s","g"];
const CATNAME = {t:"tops", k:"bottoms", s:"shoes", g:"bags"};
const CATLABEL = {t:"Tops", k:"Skirt", s:"Shoes", g:"Bag"};
const REGIONS = { t:[0.07,0.53], k:[0.32,0.57], s:[0.53,1], g:[0.45,0.75] };
const STYLOOKS = [
  {name:"Monochrome minimal", pieces:{t:"t2",k:"k1",s:"s1",g:"g1"}},
  {name:"Wine romance",       pieces:{t:"t3",k:"k3",s:"s3",g:"g3"}},
  {name:"Weekend denim",      pieces:{t:"t1",k:"k2",s:"s2",g:"g2"}},
  {name:"Soft contrast",      pieces:{t:"t2",k:"k3",s:"s3",g:"g2"}},
  {name:"Campus cool",        pieces:{t:"t3",k:"k2",s:"s2",g:"g3"}},
];
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const money = v => "UGX " + Math.round(v).toLocaleString("en-US");

/* sheet crop styling (prompt section 2 thumbnails) */
const TX = [44, 610, 1177], TY = [42, 611, 1180, 1749];
function ptStyle(el, p, ch){
  el.style.backgroundImage = \`url("\${SHEET_URL}")\`;
  el.style.backgroundSize = \`333.46% \${(2336 / ch * 100)}%\`;
  el.style.backgroundPosition =
    \`\${(TX[p.col] / (1744 - 523)) * 100}% \${((TY[p.row] + (537 - ch) / 2) / (2336 - ch)) * 100}%\`;
}

/* ================= STATE ================= */
let look = { t:"t1", k:"k1", s:"s1", g:"g1" };
let history = [];
let saved = new Set(["k2"]);
let filterCat = "all", filterStore = null, savedOnly = false, query = "";
let styIdx = -1;
let displayedTotal = 0;
let prevScores = [0, 0, 0];

/* ================= IMAGES + COMPOSITOR (prompt section 6) ================= */
const CW = 1000, CH = 1506;
const IMGS = {}, MASKIMGS = {};
function loadImg(src, cross){
  const im = new Image();
  if (cross) im.crossOrigin = "anonymous";
  im.src = src;
  return im;
}
Object.entries(MODEL_FILES).forEach(([k, f]) => { IMGS[k] = loadImg(H(f, 1000), true); });
Object.entries(MASKS).forEach(([k, uri]) => { MASKIMGS[k] = loadImg(uri, false); });
const cOld = $("#cOld"), cNew = $("#cNew");
const ctxOld = cOld.getContext("2d"), ctxNew = cNew.getContext("2d");
const off = document.createElement("canvas");
off.width = CW; off.height = CH;
const offCtx = off.getContext("2d");
function draw(ctx, lk){
  ctx.clearRect(0, 0, CW, CH);
  ctx.globalCompositeOperation = "source-over";
  if (IMGS.base.complete || IMGS.base.naturalWidth) ctx.drawImage(IMGS.base, 0, 0, CW, CH);
  for (const cat of ["s", "k", "t", "g"]){
    const key = lk[cat];
    if (!key || key[1] === "1") continue;
    const mask = MASKIMGS[key], variant = IMGS[key];
    if (!mask || !variant || !mask.complete || !variant.complete) continue;
    offCtx.clearRect(0, 0, CW, CH);
    offCtx.globalCompositeOperation = "source-over";
    offCtx.drawImage(mask, 0, 0, CW, CH);
    offCtx.globalCompositeOperation = "source-in";
    offCtx.drawImage(variant, 0, 0, CW, CH);
    ctx.globalCompositeOperation = "destination-out";
    ctx.drawImage(mask, 0, 0, CW, CH);
    ctx.globalCompositeOperation = "lighter";
    ctx.drawImage(off, 0, 0);
    ctx.globalCompositeOperation = "source-over";
  }
}
let sweeping = false, sweepToken = 0, sweepRaf = null;
const glint = $("#glint");
function resetClips(){
  cNew.style.clipPath = "";
  cOld.style.clipPath = "";
  glint.style.opacity = "0";
}
function startSweep(cat){
  if (REDUCED){
    draw(ctxOld, look);
    resetClips();
    return;
  }
  sweeping = true;
  const token = ++sweepToken;
  const [y0, y1] = REGIONS[cat];
  const t0 = performance.now();
  const step = now => {
    if (token !== sweepToken) return;
    const p = clamp((now - t0) / 720, 0, 1);
    const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const y = lerp(y0, y1, e);
    cNew.style.clipPath = \`inset(0 0 \${(1 - y) * 100}% 0)\`;
    cOld.style.clipPath = \`inset(\${y * 100}% 0 0 0)\`;
    glint.style.top = \`calc(\${y * 100}% - 1px)\`;
    glint.style.opacity = "1";
    if (p < 1){ sweepRaf = requestAnimationFrame(step); return; }
    draw(ctxOld, look);
    resetClips();
    sweeping = false;
  };
  sweepRaf = requestAnimationFrame(step);
}
function wear(key, opts = {}){
  const cat = key[0];
  if (look[cat] === key) return;
  if (sweeping){
    sweepToken++;
    cancelAnimationFrame(sweepRaf);
    draw(ctxOld, look);
    resetClips();
    sweeping = false;
  }
  history.push({ ...look });
  look[cat] = key;
  draw(ctxNew, look);
  startSweep(cat);
  syncUI(cat, key);
  if (opts.fromEl) flyToStrip(opts.fromEl, cat);
  if (!opts.silent) toast(\`Trying on · \${P[key].name}\`);
}
function cycle(cat){
  const cur = +look[cat][1];
  const next = cat + ((cur % 3) + 1);
  wear(next);
  setCatFilter(CATNAME[cat]);
}
function undo(){
  if (!history.length) return;
  const prev = history.pop();
  const changed = CATS.find(c => prev[c] !== look[c]);
  if (sweeping){
    sweepToken++;
    cancelAnimationFrame(sweepRaf);
    draw(ctxOld, look);
    resetClips();
    sweeping = false;
  }
  look = prev;
  draw(ctxNew, look);
  if (changed) startSweep(changed);
  syncUI(changed, look[changed]);
}
function runStylist(){
  styIdx = (styIdx + 1) % STYLOOKS.length;
  const L = STYLOOKS[styIdx];
  CATS.forEach((cat, i) => {
    setTimeout(() => wear(L.pieces[cat], { silent: true }), i * 520);
  });
  toast(\`AI stylist · \${L.name}\`);
}

/* ================= TOAST ================= */
let toastT = null;
function toast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ================= SHOP PANEL ================= */
const gridEl = $("#grid");
function heartSVG(filled){
  return \`<svg viewBox="0 0 24 24" fill="\${filled ? "var(--ink)" : "none"}" stroke="var(--ink)" stroke-width="1.7" aria-hidden="true"><path d="M12 20s-7-4.3-9.3-9A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 21.3 11C19 15.7 12 20 12 20z"/></svg>\`;
}
function filteredProducts(){
  const q = query.trim().toLowerCase();
  return PRODUCTS.filter(p => {
    if (savedOnly && !saved.has(p.key)) return false;
    if (filterCat !== "all" && p.cat !== filterCat) return false;
    if (filterStore && p.store !== filterStore) return false;
    if (q && !(p.name.toLowerCase().includes(q) || STORE_D[p.store].toLowerCase().includes(q) || p.cat.includes(q))) return false;
    return true;
  });
}
function renderGrid(animate = true){
  const list = filteredProducts();
  $("#gridHead").textContent = savedOnly ? "Saved pieces" : filterStore ? \`\${STORE_D[filterStore]} picks\` : "Popular in your style";
  $("#gridCount").textContent = \`\${list.length} piece\${list.length === 1 ? "" : "s"}\`;
  if (!list.length){
    gridEl.innerHTML = '<div id="gridEmpty">No pieces match</div>';
    return;
  }
  gridEl.innerHTML = list.map((p, idx) => \`
    <div class="card\${Object.values(look).includes(p.key) ? " worn" : ""}\${animate ? " enter" : ""}" data-key="\${p.key}" tabindex="0" role="button" aria-label="Wear \${p.name}" style="animation-delay:\${idx * 35}ms">
      <div class="thumbWrap">
        <div class="thumbBox pt" data-pt="\${p.key}"></div>
        <button class="heartBtn" data-heart="\${p.key}" aria-label="Save \${p.name}">\${heartSVG(saved.has(p.key))}</button>
        <span class="wearingTag">WEARING</span>
        <span class="tryChip">Try on</span>
      </div>
      <div class="meta">
        <div class="store">\${STORE_D[p.store]}</div>
        <div class="pname">\${p.name}</div>
        <div class="pprice">\${money(p.price)}</div>
      </div>
    </div>\`).join("");
  gridEl.querySelectorAll(".thumbBox").forEach(el => ptStyle(el, P[el.dataset.pt], 400));
}
gridEl.addEventListener("click", e => {
  const heart = e.target.closest("[data-heart]");
  if (heart){
    const key = heart.dataset.heart;
    if (saved.has(key)) saved.delete(key); else saved.add(key);
    heart.innerHTML = heartSVG(saved.has(key));
    if (!REDUCED) heart.animate([{ transform: "scale(.7)" }, { transform: "scale(1.18)", offset: .55 }, { transform: "scale(1)" }],
      { duration: 420, easing: "cubic-bezier(.34,1.56,.64,1)" });
    if (savedOnly) renderGrid(true);
    return;
  }
  const card = e.target.closest(".card");
  if (card) wear(card.dataset.key, { fromEl: card.querySelector(".thumbBox") });
});
gridEl.addEventListener("keydown", e => {
  const card = e.target.closest(".card");
  if (card && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); wear(card.dataset.key, { fromEl: card.querySelector(".thumbBox") }); }
});
/* store tiles */
const tilesWrap = $("#storeTiles");
STORES.forEach(s => {
  const b = document.createElement("button");
  b.className = "storeTile";
  b.dataset.store = s.key;
  b.innerHTML = \`<span class="\${s.cls}">\${s.wm}</span>\`;
  b.addEventListener("click", () => {
    filterStore = filterStore === s.key ? null : s.key;
    tilesWrap.querySelectorAll(".storeTile").forEach(t => t.classList.toggle("on", t.dataset.store === filterStore));
    renderGrid(true);
  });
  tilesWrap.appendChild(b);
});
$("#seeAll").addEventListener("click", () => {
  filterStore = null;
  tilesWrap.querySelectorAll(".storeTile").forEach(t => t.classList.remove("on"));
  renderGrid(true);
});
/* category tabs */
function moveTabInd(){
  const btn = document.querySelector(\`#catTabs button[data-cat="\${filterCat}"]\`);
  const ind = $("#tabInd");
  if (!btn || !ind) return;
  ind.style.left = btn.offsetLeft + "px";
  ind.style.width = btn.offsetWidth + "px";
}
function setCatFilter(cat){
  filterCat = cat;
  $$("#catTabs button").forEach(b => b.classList.toggle("on", b.dataset.cat === cat));
  moveTabInd();
  $$(".railBtn[data-cat]").forEach(b => b.classList.toggle("on", b.dataset.cat === cat));
  renderGrid(true);
}
$$("#catTabs button").forEach(b => b.addEventListener("click", () => setCatFilter(b.dataset.cat)));
$("#searchInput").addEventListener("input", e => { query = e.target.value; renderGrid(false); });
/* bottom tab bar */
$$("#tabBar button").forEach(b => b.addEventListener("click", () => {
  const tab = b.dataset.tab;
  $$("#tabBar button").forEach(x => x.classList.toggle("on", x === b));
  if (tab === "home"){
    savedOnly = false; query = ""; $("#searchInput").value = "";
    filterStore = null;
    tilesWrap.querySelectorAll(".storeTile").forEach(t => t.classList.remove("on"));
    setCatFilter("all");
  } else if (tab === "explore"){
    savedOnly = false; renderGrid(true);
  } else if (tab === "saved"){
    savedOnly = true; renderGrid(true);
  } else if (tab === "outfits"){
    runStylist();
  }
}));
$("#burger").addEventListener("click", () => {});

/* ================= LOOK PANEL + STRIP + RECS ================= */
const lookRowsEl = $("#lookRows");
const lookRowEls = {};
CATS.forEach(cat => {
  const row = document.createElement("div");
  row.className = "lookRow";
  row.dataset.cat = cat;
  row.tabIndex = 0;
  row.setAttribute("role", "button");
  row.innerHTML = \`<div class="lthumb pt"></div><div><div class="lstore"></div><div class="lname"></div><div class="lprice"></div></div><span class="chev" aria-hidden="true">&rsaquo;</span>\`;
  row.addEventListener("click", () => cycle(cat));
  row.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); cycle(cat); } });
  row.addEventListener("mouseenter", () => stripThumbs[cat]?.classList.add("hl"));
  row.addEventListener("mouseleave", () => stripThumbs[cat]?.classList.remove("hl"));
  lookRowsEl.appendChild(row);
  lookRowEls[cat] = row;
});
const stripEl = $("#strip");
const stripThumbs = {};
CATS.forEach(cat => {
  const b = document.createElement("button");
  b.className = "stripThumb pt";
  b.setAttribute("aria-label", \`Cycle \${CATLABEL[cat].toLowerCase()}\`);
  b.addEventListener("click", () => cycle(cat));
  b.addEventListener("mouseenter", () => lookRowEls[cat]?.classList.add("hl"));
  b.addEventListener("mouseleave", () => lookRowEls[cat]?.classList.remove("hl"));
  stripEl.appendChild(b);
  stripThumbs[cat] = b;
});
function flyToStrip(fromEl, cat){
  if (!fromEl || REDUCED) return;
  const r = fromEl.getBoundingClientRect();
  const t = stripThumbs[cat].getBoundingClientRect();
  if (!r.width || !t.width) return;
  const fly = document.createElement("div");
  fly.className = "thumbBox pt flyThumb";
  fly.style.left = r.left + "px"; fly.style.top = r.top + "px";
  fly.style.width = r.width + "px"; fly.style.height = r.height + "px";
  fly.style.backgroundImage = getComputedStyle(fromEl).backgroundImage;
  fly.style.backgroundSize = getComputedStyle(fromEl).backgroundSize;
  fly.style.backgroundPosition = getComputedStyle(fromEl).backgroundPosition;
  document.body.appendChild(fly);
  const dx = (t.left + t.width / 2) - (r.left + r.width / 2);
  const dy = (t.top + t.height / 2) - (r.top + r.height / 2);
  const a = fly.animate(
    [{ transform: "translate(0,0) scale(1)" },
     { transform: \`translate(\${dx}px,\${dy}px) scale(\${t.width / r.width})\` }],
    { duration: 550, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" });
  a.onfinish = () => {
    fly.remove();
    const th = stripThumbs[cat];
    th.classList.remove("pop"); void th.offsetWidth; th.classList.add("pop");
  };
}
let totalAnim = null;
function animateTotal(to){
  if (REDUCED){ displayedTotal = to; $("#totalTxt").textContent = money(to); return; }
  if (totalAnim) cancelAnimationFrame(totalAnim);
  const from = displayedTotal, t0 = performance.now();
  const step = now => {
    const p = clamp((now - t0) / 600, 0, 1);
    const e = 1 - Math.pow(1 - p, 3);
    displayedTotal = from + (to - from) * e;
    $("#totalTxt").textContent = money(displayedTotal);
    if (p < 1) totalAnim = requestAnimationFrame(step);
  };
  totalAnim = requestAnimationFrame(step);
}
function computeScores(){
  const tags = CATS.flatMap(c => P[look[c]].tags);
  const counts = {};
  tags.forEach(t => counts[t] = (counts[t] || 0) + 1);
  const maxCount = Math.max(...Object.values(counts));
  return [
    100,
    Math.min(99, 56 + 9 * maxCount),
    78 + (look.k === "k1" ? 14 : look.k === "k3" ? 10 : 6) + (look.s === "s2" ? 0 : 4),
  ];
}
function animatePct(el, from, to){
  if (REDUCED){ el.textContent = to + "%"; return; }
  const t0 = performance.now();
  const step = now => {
    const p = clamp((now - t0) / 600, 0, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (to - from) * e) + "%";
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function renderRecs(){
  const mood = P[look.t].tags[0];
  const worn = new Set(Object.values(look));
  const cand = PRODUCTS.filter(p => !worn.has(p.key));
  cand.sort((a, b) => (b.tags.includes(mood) ? 1 : 0) - (a.tags.includes(mood) ? 1 : 0));
  const top3 = cand.slice(0, 3);
  $("#recGrid").innerHTML = top3.map(p => \`
    <button class="recCard" data-key="\${p.key}" aria-label="Wear \${p.name}">
      <div class="rthumb pt" data-pt="\${p.key}"></div>
      <div class="rstore">\${STORE_D[p.store]}</div>
      <div class="rname">\${p.name}</div>
      <div class="rprice">\${money(p.price)}</div>
    </button>\`).join("");
  $$("#recGrid .rthumb").forEach(el => ptStyle(el, P[el.dataset.pt], 450));
  $$("#recGrid .recCard").forEach(c => c.addEventListener("click", () => {
    wear(c.dataset.key, { fromEl: c.querySelector(".rthumb") });
  }));
}
function syncUI(changedCat, changedKey){
  /* grid worn tags + hearts */
  $$("#grid .card").forEach(card => {
    card.classList.toggle("worn", Object.values(look).includes(card.dataset.key));
  });
  /* look rows */
  CATS.forEach(cat => {
    const p = P[look[cat]];
    const row = lookRowEls[cat];
    row.querySelector(".lstore").textContent = STORE_D[p.store];
    row.querySelector(".lname").textContent = p.name;
    row.querySelector(".lprice").textContent = money(p.price);
    const th = row.querySelector(".lthumb");
    ptStyle(th, p, 450);
    if (cat === changedCat && changedKey){
      th.classList.remove("swapIn"); void th.offsetWidth; th.classList.add("swapIn");
    }
    row.setAttribute("aria-label", \`\${CATLABEL[cat]}: \${p.name}. Activate to cycle.\`);
  });
  /* strip */
  CATS.forEach(cat => ptStyle(stripThumbs[cat], P[look[cat]], 537));
  /* total + fits */
  const total = CATS.reduce((s, c) => s + P[look[c]].price, 0);
  animateTotal(total);
  const scores = computeScores();
  $$(".fitRow").forEach((row, i) => {
    const pctEl = row.querySelector(".fpct");
    animatePct(pctEl, prevScores[i], scores[i]);
    const chk = row.querySelector(".check");
    chk.style.transitionDelay = (i * 140) + "ms";
    row.classList.toggle("ok", scores[i] >= 80);
  });
  prevScores = scores;
  /* recs + rail tips + undo */
  renderRecs();
  $("#tipTops").textContent = \`Tops · \${P[look.t].name}\`;
  $("#tipBottoms").textContent = \`Skirt · \${P[look.k].name}\`;
  $("#tipShoes").textContent = \`Shoes · \${P[look.s].name}\`;
  $("#tipBags").textContent = \`Bag · \${P[look.g].name}\`;
  $("#railUndo").disabled = !history.length;
}

/* ================= RAIL + MODE + DRAG ================= */
$("#railUndo").addEventListener("click", undo);
$("#railSize").addEventListener("click", () => toast("Size M · 165 cm · fit profile saved"));
$$(".railBtn[data-cat]").forEach(b => b.addEventListener("click", () => cycle(b.dataset.cat[0] === "t" ? "t" : b.dataset.cat[0])));
$("#railAI").addEventListener("click", runStylist);
/* mode pill */
function placeModeInd(){
  const btn = document.querySelector("#modePill button.on");
  const ind = $("#modeInd");
  if (!btn || !ind) return;
  ind.style.left = btn.offsetLeft + "px";
  ind.style.width = btn.offsetWidth + "px";
}
function setMode(ar){
  document.body.classList.toggle("ar", ar);
  $("#mode3d").classList.toggle("on", !ar);
  $("#modeAR").classList.toggle("on", ar);
  placeModeInd();
  if (ar && !REDUCED){
    $("#scanLine").animate(
      [{ top: "2.6vh", opacity: 0 }, { opacity: 1, offset: 0.15 },
       { top: "calc(100% - 3.4vh)", opacity: 1, offset: 0.85 }, { opacity: 0 }],
      { duration: 1100, easing: "ease-in-out", fill: "backwards" });
  }
}
$("#mode3d").addEventListener("click", () => setMode(false));
$("#modeAR").addEventListener("click", () => setMode(true));
/* drag to rotate + turntable ring */
const bodyEl = $("#body"), spinEl = $("#spin"), ttRing = $("#ttRing"), figShadow = $("#figShadow");
let curRy = 0, dragState = null, dragVel = 0, dashOff = 0;
bodyEl.addEventListener("pointerdown", e => {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  dragState = { x: e.clientX, ry: curRy, id: e.pointerId };
  dragVel = 0;
  document.body.classList.add("dragging");
  try { bodyEl.setPointerCapture(e.pointerId); } catch (err) {}
});
bodyEl.addEventListener("pointermove", e => {
  if (!dragState || e.pointerId !== dragState.id) return;
  const prev = curRy;
  curRy = clamp(dragState.ry + (e.clientX - dragState.x) * 0.22, -34, 34);
  dragVel = (curRy - prev);
});
const endDrag = e => {
  if (!dragState || e.pointerId !== dragState.id) return;
  dragState = null;
  document.body.classList.remove("dragging");
};
bodyEl.addEventListener("pointerup", endDrag);
bodyEl.addEventListener("pointercancel", endDrag);
let lastFrame = performance.now();
function spinLoop(now){
  requestAnimationFrame(spinLoop);
  const dt60 = Math.min(3, (now - lastFrame) / 16.7);
  lastFrame = now;
  if (!dragState && curRy !== 0){
    curRy *= Math.pow(0.92, dt60);
    if (Math.abs(curRy) < 0.05) curRy = 0;
  }
  spinEl.style.setProperty("--ry", curRy + "deg");
  dashOff -= (0.35 + Math.abs(dragVel) * 2.2) * dt60;
  dragVel *= 0.9;
  ttRing.setAttribute("stroke-dashoffset", String(dashOff));
  figShadow.style.transform = \`translateX(calc(-50% + \${curRy * 0.9}px)) scaleX(\${1 - Math.abs(curRy) / 34 * 0.18})\`;
}

/* ================= SHOP THE LOOK ================= */
let shopBusy = false;
$("#shopBtn").addEventListener("click", () => {
  if (shopBusy) return;
  shopBusy = true;
  const btn = $("#shopBtn");
  const sweep = btn.querySelector(".sweep");
  if (!REDUCED){
    sweep.classList.remove("go"); void sweep.offsetWidth; sweep.classList.add("go");
    const br = btn.getBoundingClientRect();
    CATS.forEach((cat, i) => {
      const th = lookRowEls[cat].querySelector(".lthumb");
      const r = th.getBoundingClientRect();
      const fly = document.createElement("div");
      fly.className = "flyThumb pt";
      fly.style.left = r.left + "px"; fly.style.top = r.top + "px";
      fly.style.width = r.width + "px"; fly.style.height = r.height + "px";
      fly.style.backgroundImage = getComputedStyle(th).backgroundImage;
      fly.style.backgroundSize = getComputedStyle(th).backgroundSize;
      fly.style.backgroundPosition = getComputedStyle(th).backgroundPosition;
      document.body.appendChild(fly);
      const dx = (br.left + br.width / 2) - (r.left + r.width / 2);
      const dy = (br.top + br.height / 2) - (r.top + r.height / 2);
      const a = fly.animate(
        [{ transform: "translate(0,0) scale(1)", opacity: 1 },
         { transform: \`translate(\${dx}px,\${dy}px) scale(0.35)\`, opacity: 0.6 }],
        { duration: 600, delay: i * 90, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
      a.onfinish = () => fly.remove();
    });
  }
  const total = CATS.reduce((s, c) => s + P[look[c]].price, 0);
  setTimeout(() => {
    $("#shopBadge").classList.add("show");
    $("#shopLbl").textContent = "Added · view bag";
    toast(\`4 pieces added · \${money(total)}\`);
  }, REDUCED ? 0 : 700);
  setTimeout(() => {
    $("#shopLbl").textContent = "Shop the Look";
    shopBusy = false;
  }, 1800);
});

/* ================= INIT ================= */
$("#arRoom").style.backgroundImage = \`url("\${ROOM_URL}")\`;
renderGrid(false);
syncUI(null, null);
requestAnimationFrame(() => { moveTabInd(); placeModeInd(); });
addEventListener("resize", () => { moveTabInd(); placeModeInd(); });
requestAnimationFrame(spinLoop);
Promise.all([
  ...Object.values(IMGS).map(im => im.decode ? im.decode().catch(() => {}) : Promise.resolve()),
  ...Object.values(MASKIMGS).map(im => im.decode ? im.decode().catch(() => {}) : Promise.resolve()),
]).then(() => {
  draw(ctxOld, look);
  draw(ctxNew, look);
});
<\/script>
</body>
</html>
`,ef=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | OKTA/9 Spin Product</title>
<meta name="description" content="King's Style OKTA/9 contour lines metallic puffer — drag to rotate 360 degrees, sizes XS/S to XL/2XL, buy now.">
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter+Tight:wght@500&family=Tinos&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#e2e4e8; --card:#fff; --ink:#111; --mute:#7b7e84; --chip:#eceef1; --line:#b9bcc2;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;overflow:hidden;background:var(--bg)}
body{font-family:"IBM Plex Mono",monospace;color:var(--ink);-webkit-font-smoothing:antialiased;user-select:none}
button{font:inherit;color:inherit;border:0;background:none;cursor:pointer}

#art{position:absolute;width:1500px;height:1000px;transform-origin:0 0;overflow:hidden}

/* header */
#logo{position:absolute;left:28px;top:18px;font-family:"Inter Tight",sans-serif;font-weight:500;font-size:27px;letter-spacing:-.01em;z-index:4}
#crumb{position:absolute;left:28px;top:54px;font-size:11px;letter-spacing:.03em;z-index:4}
#storeTag{position:absolute;left:28px;top:76px;font-size:9px;font-weight:500;letter-spacing:.22em;color:var(--mute);text-transform:uppercase;z-index:4}
#nav{position:absolute;left:50%;top:16px;transform:translateX(-50%);display:flex;gap:6px;z-index:4}
.pill{
  height:35px;padding:0 17px;background:#fff;border-radius:4px;font-size:13px;
  text-transform:uppercase;letter-spacing:.03em;white-space:nowrap;
  clip-path:polygon(0 0,calc(100% - 6px) 0,100% 6px,100% 100%,6px 100%,0 calc(100% - 6px));
  transition:background .2s;
}
.pill:hover{background:#f6f6f7}
#acct{position:absolute;right:28px;top:16px;height:35px;display:flex;align-items:center;gap:20px;z-index:4;font-size:13px}
#acct button{display:flex;align-items:center;gap:7px}
#count{display:inline-block;font-weight:500}

/* stage */
#stage{position:absolute;left:480px;top:70px;width:540px;height:960px;cursor:grab;touch-action:none;z-index:1}
body.dragging{cursor:grabbing}
body.dragging *{cursor:grabbing !important}
#stage video,#stage canvas{
  position:absolute;inset:0;width:100%;height:100%;display:block;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);
          mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);
}
#stage canvas{display:none}
#pins{position:absolute;inset:0;pointer-events:none;z-index:5}
.hs{
  position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;
  background:rgba(255,255,255,.92);color:var(--ink);font-size:14px;line-height:1;
  display:grid;place-items:center;pointer-events:auto;
  box-shadow:0 2px 8px rgba(20,20,25,.18),inset 0 0 0 1px rgba(17,17,17,.10);
  transform:scale(0);transition:transform .35s cubic-bezier(.3,1.6,.5,1);
}
.hs.show{transform:scale(1)}
.hs::after{
  content:"";position:absolute;inset:0;border-radius:50%;
  border:1.5px solid rgba(17,17,17,.35);animation:ping 2.2s ease-out infinite;pointer-events:none;
}
@keyframes ping{0%{transform:scale(.6);opacity:.9}70%{opacity:0}100%{transform:scale(1.5);opacity:0}}
.hs .tip{
  position:absolute;top:50%;transform:translateY(-50%);width:210px;z-index:6;
  background:#fff;padding:12px 14px;font-size:11px;line-height:1.45;text-align:left;
  box-shadow:0 8px 24px rgba(20,20,25,.16);pointer-events:none;
  clip-path:inset(0 100% 0 0);transition:clip-path .45s cubic-bezier(.65,0,.25,1);
}
.hs[data-side="left"] .tip{right:calc(100% + 10px)}
.hs[data-side="right"] .tip{left:calc(100% + 10px)}
.hs:hover .tip{clip-path:inset(0)}
.hs .tip b{display:block;font-weight:500;text-transform:uppercase;letter-spacing:.06em;margin-bottom:5px}

/* connectors */
#conns{position:absolute;left:0;top:0;width:1500px;height:1000px;pointer-events:none;z-index:2}
.conn{fill:none;stroke:#fff;stroke-width:2;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .35s}
body.front .conn{stroke-dashoffset:0;transition:stroke-dashoffset .7s}

/* degree readout */
#deg{
  position:absolute;left:750px;bottom:62px;transform:translateX(-50%);z-index:4;
  display:flex;align-items:center;gap:14px;font-size:11px;letter-spacing:.06em;color:var(--mute);
  white-space:nowrap;
}
#degBar{position:relative;width:120px;height:1px;background:var(--line);flex:none}
#degDot{position:absolute;top:50%;left:0;width:7px;height:7px;border-radius:50%;background:var(--ink);transform:translate(-50%,-50%)}
#degTxt{color:var(--ink)}

/* cards */
.card{background:#fff;z-index:3}
#info{
  position:absolute;left:18px;top:300px;width:420px;padding:36px 28px 26px 38px;
  clip-path:polygon(0 0,130px 0,140px 8px,100% 8px,100% calc(100% - 8px),calc(100% - 290px) calc(100% - 8px),calc(100% - 300px) 100%,10px 100%,10px 120px,0 112px);
}
#info .pname{font-size:13px;text-transform:uppercase;letter-spacing:.05em;line-height:1.45}
#info .prow{display:flex;justify-content:space-between;align-items:center;margin-top:18px;font-size:13px}
#info .preTag{background:var(--chip);padding:2px 4px;font-size:11px}
#info .acc{margin-top:22px}
.accHead{width:100%;display:flex;justify-content:space-between;padding:8px 0;font-size:13px;text-transform:uppercase;letter-spacing:.04em;text-align:left}
.accBody{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.65,0,.25,1)}
.accBody.open{grid-template-rows:1fr}
.accInner{overflow:hidden}
.accInner p{font-family:"Tinos",serif;font-size:15.5px;line-height:1.38;padding:4px 0 12px}

#buy{
  position:absolute;left:1105px;top:385px;width:375px;padding:30px 26px 26px;
  clip-path:polygon(0 8px,265px 8px,275px 0,100% 0,100% calc(100% - 8px),300px calc(100% - 8px),290px 100%,10px 100%,10px calc(100% - 40px),0 calc(100% - 48px));
}
#buy .sizeLbl{font-size:13px;letter-spacing:.05em}
.sizes{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:12px}
#hl{
  position:absolute;top:0;left:0;height:36px;background:#111;z-index:0;
  transition:left .45s cubic-bezier(.65,0,.25,1),width .45s cubic-bezier(.65,0,.25,1);
}
.sizeBtn{position:relative;z-index:1;height:36px;background:var(--chip);font-size:13px;transition:color .3s}
.sizeBtn.on{color:#fff;background:transparent}
.note{font-size:10.5px;text-transform:uppercase;color:var(--mute);margin-top:16px;line-height:1.55;letter-spacing:.04em}
.note a{color:var(--ink);text-decoration:underline;text-underline-offset:2px;cursor:pointer}
.actRow{display:flex;gap:6px;margin-top:22px}
.actBtn{
  height:36px;background:#111;color:#fff;font-size:13px;text-transform:uppercase;letter-spacing:.04em;
  display:grid;place-items:center;
}
#saveBtn{width:62px;flex:none}
#saveBtn.saved{background:#3a3d44}
#preBtn{flex:1;overflow:hidden}
.rollWrap{display:block;overflow:hidden;height:1.25em;line-height:1.25em}
.rollInner{display:flex;flex-direction:column;transition:transform .45s cubic-bezier(.65,0,.25,1)}
.rollInner span{height:1.25em;line-height:1.25em;white-space:nowrap}
#preBtn.added .rollInner{transform:translateY(-1.25em)}

/* looks */
#looks{position:absolute;left:38px;top:790px;display:flex;gap:10px;z-index:3}
.lookBtn{position:relative;width:56px;height:56px;padding:0}
.lookBtn canvas{width:56px;height:56px;display:block;filter:grayscale(1);opacity:.7;transition:filter .3s,opacity .3s}
.lookBtn.on canvas{filter:none;opacity:1}
.lookBtn .brk{position:absolute;width:7px;height:7px;border:0 solid #111;opacity:0;transition:opacity .25s}
.lookBtn.on .brk{opacity:1}
.brk.tl{top:-2px;left:-2px;border-top-width:2px;border-left-width:2px}
.brk.tr{top:-2px;right:-2px;border-top-width:2px;border-right-width:2px}
.brk.bl{bottom:-2px;left:-2px;border-bottom-width:2px;border-left-width:2px}
.brk.br{bottom:-2px;right:-2px;border-bottom-width:2px;border-right-width:2px}

.flyCard{
  position:fixed;z-index:50;width:60px;height:80px;background:#fff;pointer-events:none;
  display:grid;place-items:center;box-shadow:0 10px 24px rgba(20,20,25,.18);
}
.flyCard canvas{width:48px;height:48px;display:block}
@media (prefers-reduced-motion: reduce){
  .accBody,.sizeBtn,#hl,.rollInner{transition:none !important}
  .hs::after{animation:none}
}
</style>
<style id="ks-unify">#nav{display:none!important}#acct>button:first-of-type,#acct>button:nth-of-type(2){display:none!important}</style>
<style id="ks-nocart">#bagBtn,#acct{display:none!important}</style>
</head>
<body>
<div id="art">
  <svg id="conns" viewBox="0 0 1500 1000" aria-hidden="true">
    <path class="conn" id="connL" pathLength="1" d="M438 395H562L592 362H618"/>
    <path class="conn" id="connR" pathLength="1" d="M1105 600H962L937 478H900"/>
  </svg>

  <div id="stage">
    <video id="vid" muted playsinline loop autoplay preload="auto" crossorigin="anonymous"
      src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261107_112151_ae5c9a8f-07da-4b83-8dd8-47c762a5dfc0.mp4"></video>
    <canvas id="cv" width="1080" height="1920"></canvas>
    <div id="pins">
      <button class="hs" data-side="left" style="left:47%;top:22%" aria-label="Two way zip details">+<span class="tip"><b>Two way zip</b>Silver two way zip with a sculpted pull, up to a tall stand collar.</span></button>
      <button class="hs" data-side="left" style="left:38%;top:28.5%" aria-label="Contour print details">+<span class="tip"><b>Contour print</b>A topographic map printed edge to edge, so every panel shows a different ridge.</span></button>
      <button class="hs" data-side="right" style="left:63%;top:38.5%" aria-label="Hand warmer pockets details">+<span class="tip"><b>Hand warmer pockets</b>Deep fleece lined pockets set high for hands in pockets wear.</span></button>
    </div>
  </div>

  <div id="logo">OKTA/9</div>
  <div id="crumb">HOME &gt; SHOP &gt; COATS &amp; JACKETS</div>
  <div id="storeTag">Women · Adults 18+</div>
  <nav id="nav">
    <button class="pill">Shop</button>
    <button class="pill">Collections</button>
    <button class="pill">Explore</button>
  </nav>
  <div id="acct">
    <button aria-label="Search">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" stroke-width="2.6" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>
    </button>
    <button>Log in</button>
    <button id="bagBtn">Bag/<b id="count">0</b></button>
  </div>

  <div id="deg"><span>DRAG TO ROTATE</span><span id="degBar"><span id="degDot"></span></span><span id="degTxt">000&deg;</span></div>

  <section id="info" class="card">
    <div class="pname">The contour lines<br>metallic puffer</div>
    <div class="prow"><span>UGX 4,144,000</span><span class="preTag">IN STOCK</span></div>
    <div class="acc" id="accordion">
      <button class="accHead" data-acc="0">Description <span>[&minus;]</span></button>
      <div class="accBody open"><div class="accInner"><p>Oversized puffer jacket in a liquid silver ripstop, printed all over with a topographic contour map. Stand collar, two way zip and deep hand warmer pockets. Boxy, cropped fit.</p></div></div>
      <button class="accHead" data-acc="1">Materials <span>[+]</span></button>
      <div class="accBody"><div class="accInner"><p>Shell: 100% recycled nylon with a metallic coating. Fill: 80/20 recycled down. Lining: 100% recycled polyester.</p></div></div>
      <button class="accHead" data-acc="2">Size guide <span>[+]</span></button>
      <div class="accBody"><div class="accInner"><p>XS/S: chest 124 cm. M/L: chest 132 cm. XL/2XL: chest 140 cm. Cut wide; take your usual size for the intended volume.</p></div></div>
      <button class="accHead" data-acc="3">Packaging <span>[+]</span></button>
      <div class="accBody"><div class="accInner"><p>Folded into a reusable drawstring sack and shipped in a recycled card box. No plastic.</p></div></div>
      <button class="accHead" data-acc="4">Shipping &amp; returns <span>[+]</span></button>
      <div class="accBody"><div class="accInner"><p>In stock and ready to ship. Free returns within 30 days of delivery.</p></div></div>
    </div>
  </section>

  <section id="buy" class="card">
    <div class="sizeLbl">SIZE</div>
    <div class="sizes" id="sizes">
      <div id="hl"></div>
      <button class="sizeBtn" data-size="XS/S">XS/S</button>
      <button class="sizeBtn on" data-size="M/L">M/L</button>
      <button class="sizeBtn" data-size="XL/2XL">XL/2XL</button>
    </div>
    <div class="note">Model is 172 cm &amp; wears size M/L. <a id="noteGuide">Size guide</a></div>
    <div class="actRow">
      <button class="actBtn" id="saveBtn">SAVE</button>
      <button class="actBtn" id="preBtn">
        <span class="rollWrap"><span class="rollInner"><span>ADD TO BAG</span><span>Added to bag</span></span></span>
      </button>
    </div>
    <div class="note">Pay in 3 instalments at checkout. Learn more</div>
  </section>

  <div id="looks">
    <button class="lookBtn on" data-angle="0" aria-label="Front view">
      <span class="brk tl"></span><span class="brk tr"></span><span class="brk bl"></span><span class="brk br"></span>
      <canvas id="thumbF" width="96" height="96"></canvas>
    </button>
    <button class="lookBtn" data-angle="0.5" aria-label="Back view">
      <span class="brk tl"></span><span class="brk tr"></span><span class="brk bl"></span><span class="brk br"></span>
      <canvas id="thumbB" width="96" height="96"></canvas>
    </button>
  </div>
</div>

<script>
"use strict";
/* ================= ARTBOARD SCALING (prompt section 1) ================= */
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const art = $("#art"), stage = $("#stage"), vid = $("#vid"), cv = $("#cv");
const ctx = cv.getContext("2d");
let K = 1;
function fitArt(){
  K = Math.min(innerWidth / 1500, innerHeight / 1000);
  art.style.left = innerWidth / 2 + "px";
  art.style.top = innerHeight / 2 + "px";
  art.style.transform = \`scale(\${K}) translate(-750px,-500px)\`;
}
addEventListener("resize", fitArt);

/* ================= FRAME CACHE (prompt section 4) ================= */
let frames = [], M = 0, NF = 0, ready = false;
let decoding = false, pendingFrame = null, shownFrame = -1;
const off = document.createElement("canvas");
const offCtx = off.getContext("2d");
function drawOff(){ offCtx.drawImage(vid, 0, 0, off.width, off.height); }
function drawCover(src){
  ctx.clearRect(0, 0, cv.width, cv.height);
  const s = Math.max(cv.width / src.width, cv.height / src.height);
  const dw = src.width * s, dh = src.height * s;
  ctx.drawImage(src, (cv.width - dw) / 2, (cv.height - dh) / 2, dw, dh);
}
function showFrame(idx){
  if (!ready || idx < 0 || idx >= M) return;
  if (decoding){ pendingFrame = idx; return; }
  decoding = true;
  createImageBitmap(frames[idx]).then(bm => {
    drawCover(bm);
    if (bm.close) bm.close();
    decoding = false;
    if (pendingFrame !== null && pendingFrame !== idx){
      const p = pendingFrame; pendingFrame = null;
      showFrame(p);
    }
  }).catch(() => { decoding = false; });
}
function drawThumb(canvasEl, frameIdx){
  if (!ready) return;
  createImageBitmap(frames[frameIdx]).then(bm => {
    const tctx = canvasEl.getContext("2d");
    const side = 0.62 * bm.width;
    const sx = (bm.width - side) / 2, sy = 0.07 * bm.height;
    tctx.clearRect(0, 0, 96, 96);
    tctx.drawImage(bm, sx, sy, side, side, 0, 0, 96, 96);
    if (bm.close) bm.close();
  }).catch(() => {});
}
function finishCache(){
  for (let i = 0; i < NF; i++){
    if (frames[i]) continue;
    let found = null;
    for (let d = 1; d < NF && !found; d++){
      if (frames[i - d]) found = frames[i - d];
      else if (frames[i + d]) found = frames[i + d];
    }
    frames[i] = found;
  }
  frames = frames.slice(0, NF - 1); /* last frame equals first: drop it */
  M = frames.length;
  ready = true;
  vid.style.display = "none";
  cv.style.display = "block";
  idle = 0; vel = 0; ang = 0;
  drawThumb($("#thumbF"), 0);
  drawThumb($("#thumbB"), Math.round(M * 0.5) % M);
  showFrame(0);
  lastShown = 0;
}
async function initCache(){
  await new Promise(r => {
    if (vid.readyState >= 2) r();
    else vid.addEventListener("loadeddata", r, { once: true });
  });
  NF = Math.round(vid.duration * 24);
  off.width = Math.min(720, vid.videoWidth);
  off.height = Math.round(off.width * vid.videoHeight / vid.videoWidth);
  try {
    drawOff();
    const px = offCtx.getImageData(6, 6, 1, 1).data;
    document.documentElement.style.setProperty("--bg", \`rgb(\${px[0]},\${px[1]},\${px[2]})\`);
  } catch (e) {}
  frames = new Array(NF).fill(null);
  if ("requestVideoFrameCallback" in vid){
    vid.loop = false;
    vid.currentTime = 0;
    try { await vid.play(); } catch (e) {}
    await new Promise(resolve => {
      let done = false;
      const finish = () => { if (!done){ done = true; resolve(); } };
      const onFrame = (now, meta) => {
        const idx = Math.round(meta.mediaTime * 24);
        if (idx >= 0 && idx < NF && !frames[idx]){
          drawOff();
          off.toBlob(b => { frames[idx] = b; }, "image/jpeg", 0.88);
        }
        if (idx >= NF - 1){ finish(); return; }
        vid.requestVideoFrameCallback(onFrame);
      };
      vid.requestVideoFrameCallback(onFrame);
      vid.addEventListener("ended", finish, { once: true });
    });
  } else {
    for (let i = 0; i < NF; i++){
      vid.currentTime = i / 24;
      await new Promise(r => vid.addEventListener("seeked", r, { once: true }));
      drawOff();
      frames[i] = await new Promise(r => off.toBlob(r, "image/jpeg", 0.88));
    }
  }
  setTimeout(finishCache, 150);
}

/* ================= ANGLE / DRAG / IDLE (prompt section 4) ================= */
let ang = 0, vel = 0, idle = 0, dragging = false, tween = null;
let lastShown = -1, lastFrameT = performance.now();
const degTxt = $("#degTxt"), degDot = $("#degDot");
const pinEls = $$(".hs");
const lookBtns = $$(".lookBtn");
function fracOf(a){ return ((a % 1) + 1) % 1; }
function idxFor(a){ return ((Math.round(a * M) % M) + M) % M; }
function spinTo(a){
  let d = (a - ang) % 1;
  if (d > 0.5) d -= 1;
  if (d < -0.5) d += 1;
  tween = { from: ang, to: ang + d, t0: performance.now(), dur: 900 + Math.abs(d) * 900 };
  vel = 0; idle = 0;
}
function easeInOutCubic(t){ return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function loop(now){
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - lastFrameT) / 1000);
  lastFrameT = now;
  if (tween){
    const p = clamp01((now - tween.t0) / tween.dur);
    ang = tween.from + (tween.to - tween.from) * easeInOutCubic(p);
    if (p >= 1) tween = null;
  } else if (!dragging){
    idle += dt;
    const target = idle > 3 ? 0.045 : 0;
    const rate = target > 0 ? 0.8 : 2.2;
    vel += (target - vel) * Math.min(1, dt * rate);
    ang += vel * dt;
  }
  if (ready){
    const fi = idxFor(ang);
    if (fi !== lastShown){
      lastShown = fi;
      showFrame(fi);
      const fr = fracOf(ang);
      degTxt.innerHTML = String(Math.round(fr * 360)).padStart(3, "0") + "&deg;";
      degDot.style.left = (fr * 100) + "%";
      const d0 = Math.min(fr, 1 - fr), dB = Math.abs(fr - 0.5);
      lookBtns.forEach((b, k) => b.classList.toggle("on", k === 0 ? d0 <= dB : dB < d0));
    }
  }
  const fr = fracOf(ang);
  const front = (fr < 0.035 || fr > 0.965) && !dragging && !tween && Math.abs(vel) < 0.02;
  document.body.classList.toggle("front", front);
  pinEls.forEach((el, k) => {
    el.classList.toggle("show", front);
    el.style.transitionDelay = front ? (k * 0.08) + "s" : "0s";
  });
}
function clamp01(v){ return Math.min(1, Math.max(0, v)); }
addEventListener("pointermove", () => { idle = 0; }, { passive: true });
let dragLastX = 0, dragLastT = 0, dragV = 0, dragId = null;
stage.addEventListener("pointerdown", e => {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  dragging = true; tween = null; idle = 0;
  dragLastX = e.clientX; dragLastT = performance.now(); dragV = 0; dragId = e.pointerId;
  document.body.classList.add("dragging");
  try { stage.setPointerCapture(e.pointerId); } catch (err) {}
});
stage.addEventListener("pointermove", e => {
  if (!dragging || e.pointerId !== dragId) return;
  const dx = e.clientX - dragLastX;
  const now = performance.now();
  const d = -dx / K / 900;
  ang += d;
  dragV = d / Math.max(8, now - dragLastT) * 1000 * 0.6 + dragV * 0.4;
  dragLastX = e.clientX; dragLastT = now;
  idle = 0;
});
function endDrag(e){
  if (!dragging || e.pointerId !== dragId) return;
  dragging = false; dragId = null;
  vel = Math.min(2.5, Math.max(-2.5, dragV));
  idle = 0;
  document.body.classList.remove("dragging");
}
stage.addEventListener("pointerup", endDrag);
stage.addEventListener("pointercancel", endDrag);
lookBtns.forEach(b => b.addEventListener("click", () => spinTo(parseFloat(b.dataset.angle))));

/* ================= ACCORDION / SIZES / SAVE / PRE-ORDER ================= */
const accHeads = $$(".accHead"), accBodies = $$(".accBody");
function openAcc(i){
  accBodies.forEach((b, k) => b.classList.toggle("open", k === i));
  accHeads.forEach((h, k) => { h.querySelector("span").textContent = k === i ? "[−]" : "[+]"; });
}
accHeads.forEach((h, i) => h.addEventListener("click", () => {
  const wasOpen = accBodies[i].classList.contains("open");
  accBodies.forEach(b => b.classList.remove("open"));
  accHeads.forEach(x => { x.querySelector("span").textContent = "[+]"; });
  if (!wasOpen) openAcc(i);
}));
$("#noteGuide").addEventListener("click", e => { e.preventDefault(); openAcc(2); });
const sizeBtns = $$(".sizeBtn"), hl = $("#hl");
function placeHl(animate = true){
  const btn = sizeBtns.find(b => b.classList.contains("on")) || sizeBtns[1];
  if (!animate) hl.style.transition = "none";
  hl.style.left = btn.offsetLeft + "px";
  hl.style.width = btn.offsetWidth + "px";
  if (!animate){ void hl.offsetWidth; hl.style.transition = ""; }
}
sizeBtns.forEach(b => b.addEventListener("click", () => {
  sizeBtns.forEach(x => x.classList.toggle("on", x === b));
  placeHl(true);
}));
$("#saveBtn").addEventListener("click", e => {
  const b = e.currentTarget;
  const on = b.classList.toggle("saved");
  b.textContent = on ? "Saved" : "SAVE";
});
let bagN = 0, flyBusy = false;
$("#preBtn").addEventListener("click", e => {
  const btn = e.currentTarget;
  btn.classList.add("added");
  setTimeout(() => btn.classList.remove("added"), 1800);
  const land = () => {
    bagN++;
    const countEl = $("#count");
    countEl.textContent = bagN;
    countEl.animate(
      [{ transform: "translateY(0) scale(1)" },
       { transform: "translateY(-6px) scale(1.4)", offset: 0.5 },
       { transform: "translateY(0) scale(1)" }],
      { duration: 500, easing: "cubic-bezier(.3,1.8,.5,1)" });
    flyBusy = false;
  };
  if (REDUCED || flyBusy) { if (REDUCED) land(); return; }
  flyBusy = true;
  const br = btn.getBoundingClientRect();
  const bagR = $("#bagBtn").getBoundingClientRect();
  const fly = document.createElement("div");
  fly.className = "flyCard";
  const fc = document.createElement("canvas");
  fc.width = 96; fc.height = 96;
  const thumbF = $("#thumbF");
  if (thumbF) fc.getContext("2d").drawImage(thumbF, 0, 0);
  fly.appendChild(fc);
  fly.style.left = (br.left + br.width / 2 - 30) + "px";
  fly.style.top = (br.top + br.height / 2 - 40) + "px";
  document.body.appendChild(fly);
  const sx = br.left + br.width / 2, sy = br.top + br.height / 2;
  const ex = bagR.left + bagR.width / 2, ey = bagR.top + bagR.height / 2;
  const midX = (sx + ex) / 2 - sx, midY = (sy + ey) / 2 - sy - 110;
  const a = fly.animate(
    [{ transform: "translate(0px,0px) scale(1) rotate(0deg)" },
     { transform: \`translate(\${midX}px,\${midY}px) scale(.8) rotate(-8deg)\`, offset: 0.5 },
     { transform: \`translate(\${ex - sx}px,\${ey - sy}px) scale(.18) rotate(-14deg)\` }],
    { duration: 900, easing: "cubic-bezier(.5,0,.3,1)", fill: "forwards" });
  a.onfinish = () => { fly.remove(); land(); };
  setTimeout(() => { if (fly.isConnected){ fly.remove(); land(); } }, 1000);
});

/* ================= INIT ================= */
fitArt();
placeHl(false);
requestAnimationFrame(() => placeHl(false));
requestAnimationFrame(loop);
initCache().catch(() => {});
<\/script>
</body>
</html>
`,nf=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>King's Style | VELLUM Turntable Shop</title>
<meta name="description" content="King's Style VELLUM — drag to turn 360 degrees and recolour the slip dress live in six colours.">
<link rel="icon" href="data:,">
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
:root{--bg:#1A1140;--plum:#2A1B55}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;overflow:hidden;background:var(--bg)}
body{font-family:"Outfit",sans-serif;color:#fff;-webkit-font-smoothing:antialiased;user-select:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
#roomBlur{position:fixed;inset:-40px;z-index:0;pointer-events:none;background-size:cover;background-position:center;filter:blur(26px) brightness(.75);transform:scale(1.08)}
#roomWrap{position:absolute;z-index:1}
#roomStill{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
#gl{position:absolute;inset:0;width:100%;height:100%;display:block}
#frame140{position:absolute;left:calc(50% - 70rem);top:calc(50% - 39.25rem);width:140rem;height:78.5rem;z-index:2}
.panel{position:absolute;border-radius:2.4rem;color:#fff;box-shadow:0 2rem 4.5rem rgba(5,2,20,.45),inset 0 0 0 1px rgba(255,255,255,.42),inset 0 1px 0 rgba(255,255,255,.55);cursor:grab;touch-action:none;animation:panelIn .9s ease-out both}
.panel:active{cursor:grabbing}
@keyframes panelIn{from{opacity:0}to{opacity:1}}
.glassIn{position:absolute;inset:0;border-radius:inherit;overflow:hidden;z-index:0}
.glassBg{position:absolute;left:0;top:0;filter:blur(1.4rem) brightness(1.5) saturate(.85);pointer-events:none}
.glassSheen{position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.20),rgba(255,255,255,.03) 38%,transparent 55%);pointer-events:none}
.panel .content{position:relative;z-index:1;height:100%}
#navbar{left:5rem;right:26rem;top:3rem;height:5.3rem;animation-delay:.1s}
#navbar .content{display:flex;align-items:center;padding:0 2.6rem}
#wordmark{font-size:2rem;font-weight:300;letter-spacing:.3em}
#navLinks{position:absolute;left:calc(51.4rem - 5rem);top:50%;transform:translateY(-50%);display:flex;gap:6.4rem}
#navLinks a{font-size:1.05rem;font-weight:500;letter-spacing:.1em;color:#fff;text-decoration:none}
#navLinks a.on{text-decoration:underline;text-underline-offset:5px}
.navIcons{margin-left:auto;display:flex;gap:2.4rem;align-items:center}
.navIcons button{position:relative;width:2.2rem;height:2.2rem;display:grid;place-items:center}
.navIcons svg{width:2rem;height:2rem;display:block}
#bagCount{position:absolute;top:-.4rem;right:-.6rem;min-width:1.7rem;height:1.7rem;padding:0 .4rem;border-radius:999px;background:#fff;color:var(--plum);font-size:1.1rem;font-weight:600;display:grid;place-items:center;transform:scale(0);transition:transform .4s cubic-bezier(.34,1.56,.64,1)}
#bagCount.show{transform:scale(1)}
#copyCard{left:19.8rem;top:18rem;width:31.7rem;height:30rem;animation-delay:.2s}
#copyCard .content{padding:3rem 3.2rem}
#copyCard h1{font-size:4.3rem;font-weight:500;line-height:1.08;letter-spacing:-.01em}
#copyCard p{font-size:1.65rem;line-height:1.45;width:22rem;margin-top:2rem;font-weight:300}
#copyCard .hair{width:9.6rem;height:1px;background:rgba(255,255,255,.55);margin-top:2.6rem}
#garmentCard{left:87.8rem;top:13.3rem;width:29.2rem;height:22.5rem;animation-delay:.35s}
#garmentCard .content{display:flex;align-items:center;gap:1.6rem;padding:2rem}
#dressWrap{flex:1;height:100%;display:flex;align-items:center;justify-content:center;min-width:0}
#dressCv{max-width:100%;max-height:100%;display:block}
#swatches{display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;flex:none}
.sw{width:3.2rem;height:3.2rem;border-radius:50%;position:relative;flex:none;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.sw:hover{transform:scale(1.14)}
.sw.on{box-shadow:0 0 0 2px rgba(255,255,255,.9),0 0 0 5px rgba(255,255,255,.25)}
#buyCard{left:91.4rem;top:38.5rem;width:31rem;min-height:22.6rem;animation-delay:.5s}
#buyCard .content{padding:2.2rem 2.6rem;display:flex;flex-direction:column}
.priceRow{display:flex;align-items:baseline;gap:1.4rem}
#buyPrice{font-size:3.4rem;font-weight:500}
#buyColour{font-size:1.3rem;font-weight:300;opacity:.85}
.sizeLbl{font-size:1.4rem;font-weight:300;margin-top:2rem}
#sizes{display:flex;gap:.8rem;margin-top:1rem;flex-wrap:wrap}
.sizePill{padding:.8rem 1.7rem;border-radius:999px;border:1px solid rgba(255,255,255,.55);font-size:1.35rem;font-weight:400;transition:background .25s,color .25s}
.sizePill.on{background:#fff;color:var(--plum);border-color:#fff}
#addBtn{margin-top:2.2rem;height:4.6rem;border-radius:999px;border:1px solid rgba(255,255,255,.75);display:flex;align-items:center;justify-content:center;gap:1rem;font-size:1.55rem;font-weight:500;letter-spacing:.04em;transition:background .3s,color .3s}
#addBtn svg{width:1.9rem;height:1.9rem;display:block}
#addBtn.added{background:#fff;color:var(--plum)}
#hint{position:fixed;z-index:6;transform:translateX(-50%);display:flex;align-items:center;gap:1.4rem;font-size:1.4rem;font-weight:300;letter-spacing:.08em;pointer-events:none;transition:opacity .3s;white-space:nowrap}
body.dragging #hint{opacity:0}
#hint svg{width:2.6rem;height:2.6rem;display:block}
#strip{position:fixed;z-index:6;transform:translateX(-50%);width:31.2rem;height:10.4rem;border-radius:2.4rem;padding:1.2rem;display:flex;gap:1.2rem;align-items:stretch;box-shadow:0 2rem 4.5rem rgba(5,2,20,.45),inset 0 0 0 1px rgba(255,255,255,.42),inset 0 1px 0 rgba(255,255,255,.55);animation:panelIn .9s ease-out .45s both}
#strip .glassIn{border-radius:inherit}
.thumb4{flex:1;border-radius:1.6rem;overflow:hidden;position:relative;padding:0;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.thumb4:hover{transform:translateY(-.3rem)}
.thumb4 canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.thumb4.on{box-shadow:inset 0 0 0 2px #fff}
#toast{position:fixed;left:50%;top:9.2rem;transform:translate(-50%,-14px);z-index:60;pointer-events:none;background:#fff;color:var(--plum);font-size:1.45rem;font-weight:500;padding:1rem 2.2rem;border-radius:999px;opacity:0;transition:opacity .3s,transform .45s cubic-bezier(.22,1,.36,1);box-shadow:0 1.6rem 4rem rgba(5,2,20,.4);white-space:nowrap}
#toast.show{opacity:1;transform:translate(-50%,0)}
@media (max-aspect-ratio:1.35/1){
  #navbar{position:fixed;left:1.2rem;right:1.2rem;top:1.2rem}
  #navLinks{display:none}
  #copyCard{width:auto;height:auto;min-height:0}
  #copyCard p,#copyCard .hair{display:none}
  #copyCard h1{font-size:3rem}
  #copyCard .content{padding:2rem 2.4rem}
  #garmentCard{position:fixed;left:auto;right:2rem;top:12rem}
  #buyCard{position:fixed;left:auto;right:2rem;top:36rem}
}
@media (max-aspect-ratio:8/10){
  #copyCard,#strip,#hint{display:none}
  #garmentCard{position:fixed;left:1rem;right:auto;top:auto;bottom:1rem;width:47%;height:auto}
  #garmentCard .content{flex-direction:column;padding:1.2rem;gap:1rem}
  #swatches{grid-template-columns:repeat(3,1fr)}
  #buyCard{position:fixed;left:auto;right:1rem;width:47%;top:auto;bottom:1rem;min-height:0}
  #buyCard .content{padding:1.4rem 1.6rem}
}
@media (prefers-reduced-motion: reduce){
  .panel,#strip{animation:none}
  #hint{transition:none}
}
</style>
<style id="ks-unify">#navbar #wordmark,#navbar #navLinks,#navbar .navIcons button:not(#navBag){display:none!important}</style>
<style id="ks-nocart">#navBag,#navbar{display:none!important}</style>
</head>
<body>
<div id="roomBlur" aria-hidden="true"></div>
<div id="roomWrap">
  <img id="roomStill" alt="" draggable="false">
  <canvas id="gl"></canvas>
</div>
<div id="frame140">
  <nav id="navbar" class="panel">
    <div class="glassIn"><img class="glassBg" alt="" draggable="false"><div class="glassSheen"></div></div>
    <div class="content">
      <div id="wordmark">VELLUM</div>
      <div id="navLinks"><a class="on" href="#">SHOP</a><a href="#">NEW</a><a href="#">ABOUT</a></div>
      <div class="navIcons">
        <button aria-label="Search"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg></button>
        <button aria-label="Account"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/></svg></button>
        <button aria-label="Bag, 0 items" id="navBag"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span id="bagCount">0</span></button>
      </div>
    </div>
  </nav>
  <section id="copyCard" class="panel">
    <div class="glassIn"><img class="glassBg" alt="" draggable="false"><div class="glassSheen"></div></div>
    <div class="content">
      <h1>Seen from<br>every side.</h1>
      <p>The <span id="colourWord">black</span> satin slip dress. Timeless shape, modern feel. Designed for how you move, from day to night.</p>
      <div class="hair"></div>
    </div>
  </section>
  <section id="garmentCard" class="panel">
    <div class="glassIn"><img class="glassBg" alt="" draggable="false"><div class="glassSheen"></div></div>
    <div class="content">
      <div id="dressWrap"><canvas id="dressCv" width="360" height="480"></canvas></div>
      <div id="swatches" role="radiogroup" aria-label="Dress colour">
        <button class="sw on" data-col="0" role="radio" aria-checked="true" aria-label="Black" style="background:#0C0C10"></button>
        <button class="sw" data-col="1" role="radio" aria-checked="false" aria-label="Plum" style="background:#5A1650"></button>
        <button class="sw" data-col="2" role="radio" aria-checked="false" aria-label="Navy" style="background:#1C2A6E"></button>
        <button class="sw" data-col="3" role="radio" aria-checked="false" aria-label="Mauve" style="background:#A5587F"></button>
        <button class="sw" data-col="4" role="radio" aria-checked="false" aria-label="Ivory" style="background:#EDE6D6"></button>
        <button class="sw" data-col="5" role="radio" aria-checked="false" aria-label="Sage" style="background:#8A9A82"></button>
      </div>
    </div>
  </section>
  <section id="buyCard" class="panel">
    <div class="glassIn"><img class="glassBg" alt="" draggable="false"><div class="glassSheen"></div></div>
    <div class="content">
      <div class="priceRow"><span id="buyPrice">UGX 2,083,100</span><span id="buyColour">Black</span></div>
      <div class="sizeLbl">Size:</div>
      <div id="sizes">
        <button class="sizePill" data-size="XS">XS</button>
        <button class="sizePill on" data-size="S">S</button>
        <button class="sizePill" data-size="M">M</button>
        <button class="sizePill" data-size="L">L</button>
        <button class="sizePill" data-size="XL">XL</button>
      </div>
      <button id="addBtn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
        <span id="addLbl">Add to bag</span>
      </button>
    </div>
  </section>
</div>
<div id="hint" aria-hidden="true">
  <svg viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="1.6" aria-hidden="true"><path d="M6 15a11 11 0 0 1 19-6"/><path d="M25 4v6h-6"/></svg>
  <span id="hintTxt">Drag to turn 360&deg;</span>
  <svg viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="1.6" style="transform:scaleX(-1)" aria-hidden="true"><path d="M6 15a11 11 0 0 1 19-6"/><path d="M25 4v6h-6"/></svg>
</div>
<div id="strip" class="panel">
  <div class="glassIn"><img class="glassBg" alt="" draggable="false"><div class="glassSheen"></div></div>
  <button class="thumb4 on" data-quarter="0" aria-label="Front view"><canvas width="184" height="368"></canvas></button>
  <button class="thumb4" data-quarter="1" aria-label="Side view"><canvas width="184" height="368"></canvas></button>
  <button class="thumb4" data-quarter="2" aria-label="Back view"><canvas width="184" height="368"></canvas></button>
  <button class="thumb4" data-quarter="3" aria-label="Side view"><canvas width="184" height="368"></canvas></button>
</div>
<div id="toast" role="status" aria-live="polite"></div>
<video id="film" muted playsinline preload="auto" crossorigin="anonymous" style="position:fixed;left:8px;bottom:8px;width:320px;height:180px;opacity:0;pointer-events:none;z-index:-1" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261204_070611_4f04603a-f452-4fb8-a3f3-4691ebfa8d61.mp4"></video>
<script>
"use strict";
/* ================= DATA (prompt Assets, Live colour) ================= */
const _px = (u, w, q) => u + "&w=" + w + "&q=" + q;
const ROOM_GREEN = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261204_070533_a69445a3-6cf8-44a9-a633-2e9e717e4a05.png&w=2688&q=92";
const ROOM_IVORY = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261204_065300_cb932189-e1a5-4fdf-8f5c-d6a4a7a76edb.png&w=2688&q=90";
const ROOM_SMALL = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261204_065300_cb932189-e1a5-4fdf-8f5c-d6a4a7a76edb.png&w=480&q=70";
const DRESS_URL  = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261204_065735_beafbf72-606f-4962-bc1f-bd87bf28d260.png&w=700&q=88";
const COLOURS = [
  {name:"Black", word:"black", lin:[.04,.04,.05]},
  {name:"Plum",  word:"plum",  lin:[.37,.085,.32]},
  {name:"Navy",  word:"navy",  lin:[.11,.165,.44]},
  {name:"Mauve", word:"mauve", lin:[.66,.35,.51]},
  {name:"Ivory", word:"ivory", lin:[.96,.90,.80]},
  {name:"Sage",  word:"sage",  lin:[.54,.61,.51]},
];
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
let ROOT = 10;

/* gamma LUTs for the 2D repaints (garment card, thumbnails) */
const LIN = new Float32Array(256);
for (let i = 0; i < 256; i++) LIN[i] = Math.pow(i / 255, 2.2);
const SRGB = new Uint8Array(4096);
for (let i = 0; i < 4096; i++) SRGB[i] = Math.round(Math.pow(i / 4095, 1 / 2.2) * 255);
const toSRGB = v => SRGB[clamp(Math.round(v * 4095), 0, 4095)];

/* ================= LAYOUT (prompt: room, sizing, glass alignment) ================= */
const roomWrap = $("#roomWrap"), roomStill = $("#roomStill"), glCanvas = $("#gl");
const frameEl = $("#frame140"), hintEl = $("#hint"), stripEl = $("#strip");
function rootPxCalc(){
  const asp = innerWidth / innerHeight;
  let v;
  if (asp < 0.8) v = innerWidth / 44;
  else if (asp < 1.35) v = innerWidth / 104;
  else v = Math.min(innerWidth / 140, innerHeight / 78.5);
  return Math.min(v, 14);
}
function layoutRoom(){
  ROOT = rootPxCalc();
  document.documentElement.style.fontSize = ROOT + "px";
  const aspect = 2688 / 1520;
  let rw = Math.max(140 * ROOT, innerHeight * aspect);
  let rh = rw / aspect;
  let left = (innerWidth - rw) / 2;
  let top = (innerHeight - rh) / 2;
  /* keep the model's head clear of the navbar */
  const headY = top + 0.12 * rh;
  const clearY = (3 + 5.3 + 1.6) * ROOT;
  if (headY < clearY) top += clearY - headY;
  roomWrap.style.cssText = \`left:\${left}px;top:\${top}px;width:\${rw}px;height:\${rh}px\`;
  const dpr = Math.min(2, devicePixelRatio || 1);
  glCanvas.width = Math.round(rw * dpr);
  glCanvas.height = Math.round(rh * dpr);
  glDirty = true;
  positionHintStrip();
  alignGlass();
}
function positionHintStrip(){
  const rr = roomWrap.getBoundingClientRect();
  const ringY = rr.top + rr.height * 0.698;
  const cx = rr.left + rr.width * 0.499;
  hintEl.style.left = cx + "px";
  hintEl.style.top = (ringY + 1.2 * ROOT) + "px";
  stripEl.style.left = cx + "px";
  stripEl.style.top = (ringY + 5.2 * ROOT) + "px";
}
function alignGlass(){
  const rr = roomWrap.getBoundingClientRect();
  const fr = frameEl.getBoundingClientRect();
  $$(".panel").forEach(panel => {
    const img = panel.querySelector(".glassBg");
    if (!img) return;
    img.style.width = rr.width + "px";
    img.style.height = rr.height + "px";
    let px, py;
    if (getComputedStyle(panel).position === "fixed" && panel.id !== "strip"){
      px = panel.offsetLeft; py = panel.offsetTop;
    } else if (panel.id === "strip"){
      px = parseFloat(panel.style.left || 0) - panel.offsetWidth / 2;
      py = parseFloat(panel.style.top || 0);
    } else {
      px = fr.left + panel.offsetLeft;
      py = fr.top + panel.offsetTop;
    }
    img.style.left = (rr.left - px) + "px";
    img.style.top = (rr.top - py) + "px";
  });
}

/* ================= WEBGL ROOM + STRIP (prompt: Draw, Live colour) ================= */
let gl = null, glOK = false, prog = null, roomTex = null, stripTex = null;
let U = {};
const VSH = \`
attribute vec2 p; varying vec2 vUv;
void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }\`;
const FSH = \`
precision highp float;
varying vec2 vUv;
uniform sampler2D uRoom;
uniform sampler2D uStrip;
uniform vec3 uColour;
uniform float uMode;
vec3 processStrip(vec3 st){
  float g = st.g;
  float mx = max(st.r, st.b);
  float key = g < 1e-4 ? 0.0 : (g - mx) / g;
  float m = smoothstep(0.03, 0.16, key);
  float v = g;
  vec3 rec = uColour * (0.46 + 1.06 * v) + vec3(v * v * v * 0.36) + vec3(0.10, 0.06, 0.16) * (1.0 - v) * 0.18;
  vec3 res = mix(st, rec, m);
  float lim = 0.54 * (res.r + res.b);
  res.g = min(res.g, lim);
  return res;
}
void main(){
  vec3 room = texture2D(uRoom, vUv).rgb;
  vec3 col = room;
  if (uMode > 0.5){
    vec2 suv = vec2((vUv.x - 0.40) / 0.20, 1.0 - vUv.y / 0.906);
    if (suv.x >= 0.0 && suv.x <= 1.0 && suv.y >= 0.0 && suv.y <= 1.0){
      vec3 st = uMode > 1.5 ? room : texture2D(uStrip, suv).rgb;
      vec3 res = processStrip(st);
      float fx = smoothstep(0.0, 0.10, suv.x) * smoothstep(1.0, 0.90, suv.x);
      float fy = 1.0 - smoothstep(0.86, 0.906, vUv.y);
      col = mix(room, res, fx * fy);
    }
  }
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));
  gl_FragColor = vec4(col, 1.0);
}\`;
function initGL(){
  gl = glCanvas.getContext("webgl2", { alpha: false }) || glCanvas.getContext("webgl", { alpha: false });
  if (!gl){ roomStill.src = ROOM_IVORY; glCanvas.style.display = "none"; return false; }
  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    return sh;
  };
  prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VSH));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FSH));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  U.uRoom = gl.getUniformLocation(prog, "uRoom");
  U.uStrip = gl.getUniformLocation(prog, "uStrip");
  U.uColour = gl.getUniformLocation(prog, "uColour");
  U.uMode = gl.getUniformLocation(prog, "uMode");
  const is2 = gl instanceof WebGL2RenderingContext;
  const mkTex = () => {
    const tx = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return tx;
  };
  roomTex = mkTex();
  stripTex = mkTex();
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, roomTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, is2 ? gl.SRGB8_ALPHA8 : gl.RGBA, 2, 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, stripTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, is2 ? gl.SRGB8_ALPHA8 : gl.RGBA, 320, 816, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.uniform1i(U.uRoom, 0);
  gl.uniform1i(U.uStrip, 1);
  glOK = true;
  return true;
}
function uploadRoom(bm){
  if (!glOK) return;
  try {
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, roomTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl instanceof WebGL2RenderingContext ? gl.SRGB8_ALPHA8 : gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bm);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  } catch (e) { glOK = false; glCanvas.style.display = "none"; roomStill.src = ROOM_IVORY; }
}
function uploadStrip(bm){
  if (!glOK) return;
  try {
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, stripTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl instanceof WebGL2RenderingContext ? gl.SRGB8_ALPHA8 : gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bm);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  } catch (e) { glOK = false; glCanvas.style.display = "none"; roomStill.src = ROOM_IVORY; }
}
let colourCur = [...COLOURS[0].lin];
let glDirty = true;
function renderGL(){
  if (!glOK) return;
  gl.viewport(0, 0, glCanvas.width, glCanvas.height);
  gl.uniform3f(U.uColour, colourCur[0], colourCur[1], colourCur[2]);
  gl.uniform1f(U.uMode, REDUCED ? 2 : (cacheDone ? 1 : 0));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

/* ================= FILM CACHE (prompt section 360 turn 1) ================= */
const film = $("#film"), hintTxt = $("#hintTxt");
let framesBlobs = [], NF = 0, cacheDone = false;
let stripC = document.createElement("canvas");
stripC.width = 320; stripC.height = 816;
const stripCtx = stripC.getContext("2d", { willReadFrequently: true });
function drawStripFrame(){
  stripCtx.drawImage(film,
    film.videoWidth * 0.40, film.videoHeight * 0.094,
    film.videoWidth * 0.20, film.videoHeight * 0.906,
    0, 0, 320, 816);
}
async function cacheFilm(){
  if (REDUCED){ cacheDone = true; return; }
  await new Promise(r => {
    if (film.readyState >= 2) r();
    else film.addEventListener("loadeddata", r, { once: true });
  });
  NF = Math.round(film.duration * 25);
  framesBlobs = new Array(NF).fill(null);
  let captured = 0;
  const pending = [];
  const grab = mediaTime => {
    const idx = Math.round(mediaTime * 25);
    if (idx < 0 || idx >= NF || framesBlobs[idx]) return;
    drawStripFrame();
    const done = new Promise(res => stripC.toBlob(b => { framesBlobs[idx] = b; captured++; hintTxt.textContent = \`Preparing 360° · \${Math.round(captured / NF * 100)}%\`; res(); }, "image/jpeg", 0.9));
    pending.push(done);
  };
  if ("requestVideoFrameCallback" in film){
    film.playbackRate = 2;
    try { await film.play(); } catch (e) {}
    await new Promise(resolve => {
      let finished = false;
      const fin = () => { if (!finished){ finished = true; resolve(); } };
      const onFrame = (now, meta) => {
        grab(meta.mediaTime);
        if (meta.mediaTime >= film.duration - 0.05){ fin(); return; }
        film.requestVideoFrameCallback(onFrame);
      };
      film.requestVideoFrameCallback(onFrame);
      film.addEventListener("ended", fin, { once: true });
    });
  } else {
    for (let i = 0; i < NF; i++){
      film.currentTime = i / 25;
      await new Promise(r => film.addEventListener("seeked", r, { once: true }));
      grab(i / 25);
    }
  }
  await Promise.allSettled(pending);
  for (let i = 0; i < NF; i++){
    if (framesBlobs[i]) continue;
    for (let d = 1; d < NF; d++){
      if (framesBlobs[i - d]){ framesBlobs[i] = framesBlobs[i - d]; break; }
      if (framesBlobs[i + d]){ framesBlobs[i] = framesBlobs[i + d]; break; }
    }
  }
  cacheDone = true;
  hintTxt.textContent = "Drag to turn 360°";
  drawThumbs();
  glDirty = true;
  if (!REDUCED) introTurn();
}
/* decoded bitmap cache (small LRU, like OKTA show()) */
const bmpCache = new Map();
async function getFrameBitmap(idx){
  if (bmpCache.has(idx)){
    const b = bmpCache.get(idx);
    bmpCache.delete(idx); bmpCache.set(idx, b);
    return b;
  }
  if (!framesBlobs[idx]) return null;
  try {
    const bm = await createImageBitmap(framesBlobs[idx]);
    bmpCache.set(idx, bm);
    if (bmpCache.size > 24){
      const first = bmpCache.keys().next().value;
      const old = bmpCache.get(first);
      if (old.close) old.close();
      bmpCache.delete(first);
    }
    return bm;
  } catch (e) { return null; }
}
let lastFrameIdx = -1, stripBusy = false;
async function ensureStripFrame(idx){
  if (REDUCED || !cacheDone || stripBusy) return;
  if (idx === lastFrameIdx) return;
  stripBusy = true;
  try {
    const bm = await getFrameBitmap(idx);
    if (bm){ uploadStrip(bm); lastFrameIdx = idx; glDirty = true; }
  } finally { stripBusy = false; }
}

/* ================= 2D REPAINTS: garment card + thumbnails ================= */
const dressCv = $("#dressCv");
const dressCtx = dressCv.getContext("2d", { willReadFrequently: true });
let dressShade = null;
function buildDressShade(img){
  dressCv.width = 360; dressCv.height = 480;
  dressCtx.clearRect(0, 0, 360, 480);
  const s = Math.min(360 / img.width, 480 / img.height);
  const w = img.width * s, h = img.height * s;
  dressCtx.drawImage(img, (360 - w) / 2, (480 - h) / 2, w, h);
  const data = dressCtx.getImageData(0, 0, 360, 480).data;
  const n = 360 * 480;
  const lum = new Float32Array(n), alp = new Float32Array(n);
  for (let i = 0; i < n; i++){
    const r = LIN[data[i * 4]], g = LIN[data[i * 4 + 1]], b = LIN[data[i * 4 + 2]];
    const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    lum[i] = L;
    alp[i] = clamp((L - 0.012) / 0.09, 0, 1);
  }
  dressShade = { lum, alp };
  repaintDress();
}
function repaintDress(){
  if (!dressShade) return;
  const img = dressCtx.createImageData(360, 480);
  const d = img.data, { lum, alp } = dressShade;
  const [cr, cg, cb] = colourCur;
  for (let i = 0; i < lum.length; i++){
    const L = lum[i], hl = L * L * L * 0.30;
    const f = 0.40 + 1.02 * L;
    const o = i * 4;
    d[o] = toSRGB(cr * f + hl);
    d[o + 1] = toSRGB(cg * f + hl);
    d[o + 2] = toSRGB(cb * f + hl);
    d[o + 3] = Math.round(alp[i] * 255);
  }
  dressCtx.putImageData(img, 0, 0);
}
const thumbCanvases = $$(".thumb4 canvas");
let thumbShade = [];
function buildThumbShade(canvasEl, srcCanvas){
  const tctx = canvasEl.getContext("2d", { willReadFrequently: true });
  tctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
  /* feathered: destination-in gradients left/right 10%, top 5% */
  tctx.drawImage(srcCanvas, 0, 0, canvasEl.width, canvasEl.height);
  tctx.globalCompositeOperation = "destination-in";
  let gr = tctx.createLinearGradient(0, 0, canvasEl.width, 0);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.10, "#000");
  gr.addColorStop(0.90, "#000"); gr.addColorStop(1, "rgba(0,0,0,0)");
  tctx.fillStyle = gr; tctx.fillRect(0, 0, canvasEl.width, canvasEl.height);
  gr = tctx.createLinearGradient(0, 0, 0, canvasEl.height);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.05, "#000"); gr.addColorStop(1, "#000");
  tctx.fillStyle = gr; tctx.fillRect(0, 0, canvasEl.width, canvasEl.height);
  tctx.globalCompositeOperation = "source-over";
  const data = tctx.getImageData(0, 0, canvasEl.width, canvasEl.height).data;
  const n = canvasEl.width * canvasEl.height;
  const mk = new Float32Array(n), vv = new Float32Array(n), al = new Float32Array(n);
  const rgb = new Float32Array(n * 3);
  for (let i = 0; i < n; i++){
    const r = LIN[data[i * 4]], g = LIN[data[i * 4 + 1]], b = LIN[data[i * 4 + 2]];
    rgb[i * 3] = r; rgb[i * 3 + 1] = g; rgb[i * 3 + 2] = b;
    const mx = Math.max(r, b);
    const key = g < 1e-4 ? 0 : (g - mx) / g;
    const t = clamp((key - 0.03) / 0.13, 0, 1);
    mk[i] = t * t * (3 - 2 * t);
    vv[i] = g;
    al[i] = data[i * 4 + 3] / 255;
  }
  thumbShade[thumbCanvases.indexOf(canvasEl)] = { rgb, mk, vv, al, w: canvasEl.width, h: canvasEl.height };
}
function repaintThumbs(){
  const [cr, cg, cb] = colourCur;
  thumbShade.forEach((sh, k) => {
    if (!sh) return;
    const canvasEl = thumbCanvases[k];
    const tctx = canvasEl.getContext("2d");
    const img = tctx.createImageData(sh.w, sh.h);
    const d = img.data;
    for (let i = 0; i < sh.mk.length; i++){
      const m = sh.mk[i], v = sh.vv[i], o = i * 4;
      let r = sh.rgb[i * 3], g = sh.rgb[i * 3 + 1], b = sh.rgb[i * 3 + 2];
      if (m > 0){
        const hl = v * v * v * 0.36;
        const f = 0.46 + 1.06 * v;
        const vio = (1 - v) * 0.18;
        r += (cr * f + hl + 0.10 * vio - r) * m;
        g += (cg * f + hl + 0.06 * vio - g) * m;
        b += (cb * f + hl + 0.16 * vio - b) * m;
      }
      const lim = 0.54 * (r + b);
      if (g > lim) g = lim;
      d[o] = toSRGB(r); d[o + 1] = toSRGB(g); d[o + 2] = toSRGB(b);
      d[o + 3] = Math.round(sh.al[i] * 255);
    }
    tctx.putImageData(img, 0, 0);
  });
}
async function drawThumbs(){
  const srcs = [];
  if (cacheDone && framesBlobs.length){
    const M = framesBlobs.length;
    for (let q = 0; q < 4; q++){
      const bm = await getFrameBitmap(Math.floor(q * 0.25 * (M - 1)));
      if (!bm) continue;
      const c = document.createElement("canvas");
      c.width = 320; c.height = 816;
      c.getContext("2d").drawImage(bm, 0, 0);
      srcs[q] = c;
    }
  } else if (roomBitmap){
    const c = document.createElement("canvas");
    c.width = 320; c.height = 816;
    const cx2 = c.getContext("2d");
    cx2.drawImage(roomBitmap,
      roomBitmap.width * 0.40, roomBitmap.height * 0.094,
      roomBitmap.width * 0.20, roomBitmap.height * 0.906, 0, 0, 320, 816);
    srcs[0] = srcs[1] = srcs[2] = srcs[3] = c;
  }
  thumbCanvases.forEach((cvEl, q) => { if (srcs[q]) buildThumbShade(cvEl, srcs[q]); });
  repaintThumbs();
}

/* ================= TURNS: drag / follow / intro / thumbs ================= */
let userAng = 0, follow = 0, followTarget = 0, velDegSec = 0;
let tween = null, introActive = false;
let curX = 0, curY = 0, mx = 0, my = 0;
const mod360 = a => ((a % 360) + 360) % 360;
function swingTo(targetMod, dur){
  const curMod = mod360(userAng);
  let delta = ((targetMod - curMod + 540) % 360) - 180;
  tween = { from: userAng, to: userAng + delta, t0: performance.now(), dur };
  introActive = false;
}
function introTurn(){
  introActive = true;
  tween = { from: userAng, to: userAng + 360, t0: performance.now(), dur: 1500 };
}
const easeInOutCubic = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
$$(".thumb4").forEach((b, q) => {
  b.addEventListener("mouseenter", () => { if (!REDUCED) swingTo(q * 90, 700); });
  b.addEventListener("click", () => swingTo(q * 90, 350));
});
addEventListener("wheel", e => {
  const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
  userAng += d * 0.1;
  tween = null; introActive = false;
}, { passive: true });
addEventListener("keydown", e => {
  if (e.key === "ArrowRight"){ tween = null; introActive = false; userAng += 15; }
  else if (e.key === "ArrowLeft"){ tween = null; introActive = false; userAng -= 15; }
});

/* ================= FLOATING / THROWABLE PANELS ================= */
const panelDefs = [
  { el: $("#copyCard"),    base: "perspective(1200px) rotateY(13deg) rotate(1.2deg)",  depth: 1.3, thr: true },
  { el: $("#garmentCard"), base: "perspective(1200px) rotateY(-6deg)",                 depth: 1.8, thr: true },
  { el: $("#buyCard"),     base: "perspective(1200px) rotateY(-11deg) rotate(2.2deg)", depth: 1.6, thr: true },
  { el: stripEl,           base: "",                                                    depth: 2.2, thr: false, prefix: "translateX(-50%) " },
];
panelDefs.forEach(d => { d.x = 0; d.y = 0; d.vx = 0; d.vy = 0; d.grab = false; });
function applyPanel(d, driftOn){
  const ddx = driftOn ? -mx * d.depth * ROOT : 0;
  const ddy = driftOn ? -my * d.depth * 0.6 * ROOT : 0;
  const tx = driftOn ? -my * 2.5 : 0;
  const ty = driftOn ? mx * 2 : 0;
  d.el.style.transform =
    \`\${d.prefix || ""}\${d.base} translate(\${d.x + ddx}px,\${d.y + ddy}px) rotateX(\${tx}deg) rotateY(\${ty}deg)\`;
}
let grabPanel = null, grabStart = null;
addEventListener("pointerdown", e => {
  const def = panelDefs.find(d => d.thr && e.target.closest && d.el.contains(e.target));
  if (def){
    if (e.target.closest("button,a")) return;
    grabPanel = def;
    def.grab = true;
    grabStart = { x: e.clientX, y: e.clientY, px: def.x, py: def.y, id: e.pointerId, lx: e.clientX, ly: e.clientY, lt: performance.now() };
    def.el.style.zIndex = "50";
    try { def.el.setPointerCapture(e.pointerId); } catch (err) {}
    document.body.classList.add("dragging");
    return;
  }
  if (e.target.closest && e.target.closest(".panel,#toast")) return;
  if (e.pointerType === "mouse" && e.button !== 0) return;
  dragRot = { x: e.clientX, ang: userAng, id: e.pointerId, lx: e.clientX, lt: performance.now() };
  tween = null; introActive = false;
  document.body.classList.add("dragging");
  try { document.body.setPointerCapture(e.pointerId); } catch (err) {}
});
let dragRot = null;
addEventListener("pointermove", e => {
  curX = e.clientX; curY = e.clientY;
  if (!REDUCED){
    followTarget = clamp((e.clientX / innerWidth - 0.5) * 52, -26, 26);
  }
  if (grabPanel && grabStart && e.pointerId === grabStart.id){
    const now = performance.now();
    const dtms = Math.max(1, now - grabStart.lt);
    grabPanel.vx = 0.6 * grabPanel.vx + 0.4 * ((e.clientX - grabStart.lx) / dtms * 16.7);
    grabPanel.vy = 0.6 * grabPanel.vy + 0.4 * ((e.clientY - grabStart.ly) / dtms * 16.7);
    grabPanel.x = grabStart.px + (e.clientX - grabStart.x);
    grabPanel.y = grabStart.py + (e.clientY - grabStart.y);
    grabStart.lx = e.clientX; grabStart.ly = e.clientY; grabStart.lt = now;
    return;
  }
  if (dragRot && e.pointerId === dragRot.id){
    const now = performance.now();
    const dAng = (e.clientX - dragLastX) * 0.42;
    userAng = dragRot.ang + (e.clientX - dragRot.x) * 0.42;
    velDegSec = (dAng / Math.max(8, now - dragLastT) * 1000) * 0.6 + velDegSec * 0.4;
    dragLastX = e.clientX; dragLastT = now;
  }
});
let dragLastX = 0, dragLastT = 0;
function endPointer(e){
  if (grabPanel && grabStart && e.pointerId === grabStart.id){
    grabPanel.grab = false;
    grabPanel.el.style.zIndex = "";
    grabPanel = null; grabStart = null;
    document.body.classList.remove("dragging");
    return;
  }
  if (dragRot && e.pointerId === dragRot.id){
    dragRot = null;
    document.body.classList.remove("dragging");
  }
}
addEventListener("pointerup", endPointer);
addEventListener("pointercancel", endPointer);

/* ================= SWATCHES / SIZES / BAG ================= */
let colourIdx = 0, colourTargetIdx = 0, colourDirty = true, selSize = "S";
$$(".sw").forEach(b => b.addEventListener("click", () => {
  const i = +b.dataset.col;
  colourTargetIdx = i;
  $$(".sw").forEach(x => {
    const on = x === b;
    x.classList.toggle("on", on);
    x.setAttribute("aria-checked", on ? "true" : "false");
  });
  $("#colourWord").textContent = COLOURS[i].word;
  $("#buyColour").textContent = COLOURS[i].name;
  colourIdx = i;
  colourDirty = true;
  glDirty = true;
}));
$$(".sizePill").forEach(b => b.addEventListener("click", () => {
  $$(".sizePill").forEach(x => x.classList.toggle("on", x === b));
  selSize = b.dataset.size;
}));
let toastT = null;
function showToast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 1800);
}
let bagNum = 0, addBusy = false;
$("#addBtn").addEventListener("click", () => {
  if (addBusy) return;
  addBusy = true;
  const btn = $("#addBtn");
  btn.classList.add("added");
  $("#addLbl").textContent = "Added ✓";
  bagNum++;
  const badge = $("#bagCount");
  badge.textContent = bagNum;
  badge.classList.add("show");
  $("#navBag").setAttribute("aria-label", \`Bag, \${bagNum} item\${bagNum > 1 ? "s" : ""}\`);
  if (!REDUCED) badge.animate([{ transform: "scale(1.5)" }, { transform: "scale(1)" }], { duration: 420, easing: "cubic-bezier(.34,1.56,.64,1)" });
  showToast(\`\${COLOURS[colourTargetIdx].name} · \${selSize} added to your bag\`);
  setTimeout(() => {
    btn.classList.remove("added");
    $("#addLbl").textContent = "Add to bag";
    addBusy = false;
  }, 1900);
});
$$("#navLinks a").forEach(a => a.addEventListener("click", e => e.preventDefault()));

/* ================= MAIN LOOP ================= */
let lastT2 = performance.now(), lastQuarter = -1;
function loop(now){
  requestAnimationFrame(loop);
  const dtMs = Math.min(50, now - lastT2);
  lastT2 = now;
  const dt = dtMs / 1000, dt60 = dtMs / 16.7;
  /* cursor ease (follow + panel drift share it) */
  mx += (clamp((curX / innerWidth - 0.5) * 2, -1, 1) - mx) * (1 - Math.pow(0.93, dt60));
  my += (clamp((curY / innerHeight - 0.5) * 2, -1, 1) - my) * (1 - Math.pow(0.93, dt60));
  /* angle: tween / momentum / follow */
  if (tween){
    const p = clamp((now - tween.t0) / tween.dur, 0, 1);
    userAng = lerp(tween.from, tween.to, easeInOutCubic(p));
    if (p >= 1){ tween = null; introActive = false; }
  } else if (!dragRot && !REDUCED){
    if (velDegSec !== 0){
      userAng += velDegSec * dt;
      velDegSec *= Math.pow(0.945, dt60);
      if (Math.abs(velDegSec) < 0.05) velDegSec = 0;
    }
  }
  if (!REDUCED && !introActive && !dragRot){
    follow += (followTarget - follow) * (1 - Math.pow(0.94, dt60));
  }
  const total = userAng + follow;
  /* colour tween */
  const tgt = COLOURS[colourTargetIdx].lin;
  let cdiff = 0;
  for (let k = 0; k < 3; k++){ cdiff = Math.max(cdiff, Math.abs(tgt[k] - colourCur[k])); }
  if (cdiff > 0.001){
    const f = Math.min(1, dt * 9);
    for (let k = 0; k < 3; k++) colourCur[k] += (tgt[k] - colourCur[k]) * f;
    colourDirty = true;
  }
  /* frame idx */
  if (cacheDone && framesBlobs.length){
    const M = framesBlobs.length;
    const idx = Math.floor(mod360(total) / 360 * M) % M;
    if (idx !== lastFrameIdx){
      ensureStripFrame(idx);
      glDirty = true;
    }
  }
  if (glDirty && glOK){ renderGL(); glDirty = false; }
  if (colourDirty){
    repaintDress();
    repaintThumbs();
    colourDirty = false;
    glDirty = true;
  }
  /* quarter indicator */
  const q = Math.round(mod360(total) / 90) % 4;
  if (q !== lastQuarter){
    lastQuarter = q;
    $$(".thumb4").forEach((t, k) => t.classList.toggle("on", k === q));
  }
  /* panels: spring + drift */
  panelDefs.forEach(d => {
    if (!d.grab && (d.x !== 0 || d.y !== 0 || d.vx !== 0 || d.vy !== 0)){
      d.vx += (0 - d.x) * 0.09 * dt60;
      d.vy += (0 - d.y) * 0.09 * dt60;
      const damp = Math.pow(0.82, dt60);
      d.vx *= damp; d.vy *= damp;
      d.x += d.vx * dt60; d.y += d.vy * dt60;
      if (Math.abs(d.x) < 0.05 && Math.abs(d.vx) < 0.05) d.x = 0;
      if (Math.abs(d.y) < 0.05 && Math.abs(d.vy) < 0.05) d.y = 0;
    }
    const driftOn = !REDUCED && !d.grab && d.x === 0 && d.y === 0;
    applyPanel(d, driftOn);
  });
}

/* ================= INIT ================= */
let roomBitmap = null;
roomStill.crossOrigin = "anonymous";
roomStill.src = ROOM_IVORY;
$("#roomBlur").style.backgroundImage = \`url("\${ROOM_SMALL}")\`;
$$(".glassBg").forEach(img => { img.src = ROOM_SMALL; });
layoutRoom();
let glOKInit = false;
try { glOKInit = initGL(); } catch (e) { glOKInit = false; }
if (!glOKInit){ glCanvas.style.display = "none"; roomStill.src = ROOM_IVORY; }
panelDefs.forEach(d => applyPanel(d, false));
requestAnimationFrame(loop);
addEventListener("resize", layoutRoom);
(async () => {
  /* room still for the GL background (or the fallback image) */
  try {
    const rim = new Image();
    rim.crossOrigin = "anonymous";
    rim.src = REDUCED ? ROOM_IVORY : ROOM_GREEN;
    await rim.decode();
    roomBitmap = rim;
    if (glOKInit){
      try {
        const bm = await createImageBitmap(rim);
        roomBitmap = bm;
        uploadRoom(bm);
        glDirty = true;
      } catch (e) { /* keep canvas blank: fallback img shows */ }
    }
  } catch (e) {}
  /* garment card dress */
  try {
    const dim = new Image();
    dim.crossOrigin = "anonymous";
    dim.src = DRESS_URL;
    await dim.decode();
    buildDressShade(dim);
  } catch (e) {}
  if (REDUCED){
    cacheDone = true;
    drawThumbs();
    glDirty = true;
  } else {
    cacheFilm();
  }
})();
<\/script>
</body>
</html>
`,tf=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>King's Style | TARROW Work &rsquo;26 Men</title>
<meta name="description" content="King's Style TARROW Work &rsquo;26: six canvas workwear looks for men. Pick a look to see every piece in it.">
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@200..800&display=swap" rel="stylesheet">
<style>
:root{
  --sand:#CAC2B6; --panel:#E4E1E2; --pack:#D2CFCC; --ink:#2E3754;
  --brick:#874839; --pillbg:#252934; --btn:#E7E4E4; --u:1px;
  --pad:max(16px, calc(25 * var(--u)));
}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%;overflow:hidden;overscroll-behavior:none;background:var(--sand)}
body{font-family:"Manrope",system-ui,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased}
button{font:inherit;color:inherit;border:0;padding:0;background:none;cursor:pointer}
button:focus-visible,a:focus-visible{outline:2px solid var(--brick);outline-offset:3px}
svg{display:block}
#app{position:fixed;inset:0;display:grid}
#app[data-layout="wide"]{grid-template-columns:max(250px,calc(340 * var(--u))) 1fr;grid-template-rows:100%}
#app[data-layout="short"]{grid-template-columns:clamp(196px,32vw,300px) 1fr;grid-template-rows:100%}
#app[data-layout="stacked"]{grid-template-columns:1fr;grid-template-rows:58fr 42fr}
#app[data-layout="stacked"] #stage{grid-row:1}
#app[data-layout="stacked"] #panel{grid-row:2}
#app[data-layout="wide"] #panel,#app[data-layout="short"] #panel{grid-column:1;grid-row:1}
#app[data-layout="wide"] #stage,#app[data-layout="short"] #stage{grid-column:2;grid-row:1}
#app[data-layout="short"]{--pad:14px}
#app[data-layout="stacked"]{--pad:max(16px,3.5vw)}

/* ===== Stage ===== */
#stage{position:relative;overflow:hidden;isolation:isolate;background:var(--sand);cursor:grab;touch-action:pinch-zoom;user-select:none;-webkit-user-select:none;min-height:0}
body.dragging{cursor:grabbing}
body.dragging *{cursor:grabbing !important}
#plate{
  position:absolute;inset:-32px;z-index:0;pointer-events:none;
  background-size:cover;background-position:center;background-repeat:no-repeat;filter:blur(14px);
}
#looksLayer{position:absolute;inset:0;z-index:2;pointer-events:none}
.look{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform,opacity}
.look canvas{position:relative;display:block;width:100%;height:100%}
.lookShadow{
  position:absolute;top:calc(100% - 4.5%);height:9%;pointer-events:none;
  background:radial-gradient(closest-side,rgba(67,55,42,.34),rgba(67,55,42,.14) 48%,transparent);
}
#head{
  position:absolute;left:0;right:0;top:0;z-index:30;height:max(52px,calc(92 * var(--u)));
  display:flex;align-items:center;justify-content:space-between;pointer-events:none;
  padding-left:max(16px,calc(35 * var(--u)));padding-right:calc(22 * var(--u));
}
#app[data-layout="short"] #head{height:48px;padding-left:16px;padding-right:8px}
#app[data-layout="stacked"] #head{height:max(54px,calc(82 * var(--u)));padding-left:var(--pad);padding-right:calc(var(--pad) - 8px)}
#wordmark{font-weight:700;letter-spacing:.19em;line-height:1;font-size:max(16px,calc(25 * var(--u)))}
#app[data-layout="stacked"] #wordmark{font-size:max(17px,calc(26 * var(--u)))}
.tools{display:flex;gap:calc(5 * var(--u));pointer-events:auto}
.toolBtn{position:relative;width:max(36px,calc(44 * var(--u)));height:max(36px,calc(44 * var(--u)));display:grid;place-items:center}
.toolBtn svg{width:max(19px,calc(24 * var(--u)));height:max(19px,calc(24 * var(--u)))}
#bagBadge{
  position:absolute;top:2px;right:2px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;
  background:var(--brick);color:#fff;font-family:"Manrope",sans-serif;font-weight:700;font-size:11px;line-height:18px;
  text-align:center;display:none;
}
#bagBadge.show{display:block}
#intro{position:absolute;z-index:1;pointer-events:none;left:max(16px,calc(35 * var(--u)));top:max(50px,calc(100 * var(--u)))}
#app[data-layout="short"] #intro{left:16px;top:44px}
#app[data-layout="stacked"] #intro{left:var(--pad);top:max(52px,calc(82 * var(--u)))}
.lineWrap{display:block;overflow:hidden;padding:0 .04em .03em 0}
.lineWrap .rise{display:inline-block}
#headline{font-family:"Instrument Serif",serif;font-weight:400;font-size:max(34px,calc(95 * var(--u)));line-height:1.05;letter-spacing:-.037em;word-spacing:.035em;white-space:nowrap}
#app[data-layout="short"] #headline{font-size:max(30px,9.2vh)}
#app[data-layout="stacked"] #headline{font-size:max(40px,calc(78 * var(--u)))}
#headline em{font-style:italic}
#subtitle{font-weight:400;font-size:max(12px,calc(22 * var(--u)));line-height:1.35;margin-top:calc(-7 * var(--u));white-space:nowrap}
#app[data-layout="stacked"] #subtitle{font-size:max(12px,calc(20 * var(--u)))}
body.pre .rise{transform:translateY(45%);opacity:0}
body.pre #wordmark,body.pre #panelHeadTxt,body.pre #pieceCount{opacity:0}
.slotBtn{position:absolute;z-index:20;cursor:pointer;border-radius:12px}
.slotBtn:focus-visible{outline-offset:-3px;border-radius:12px}
#namePill{
  position:absolute;left:0;top:0;z-index:25;pointer-events:none;opacity:0;
  background:var(--pillbg);color:#fff;border-radius:999px;white-space:nowrap;
  font-weight:600;font-size:max(11px,calc(13 * var(--u)));height:max(22px,calc(28 * var(--u)));line-height:max(22px,calc(28 * var(--u)));
  padding:0 max(9px,calc(14 * var(--u)));transform-origin:50% 100%;
}

/* ===== Panel ===== */
#panel{position:relative;background:var(--panel);min-height:0;overflow:hidden}
#panelScroll{height:100%;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
#panelScroll::-webkit-scrollbar{display:none}
#panelInner{padding:max(18px,calc(44 * var(--u))) calc(var(--pad) - 1px) max(20px,calc(30 * var(--u))) var(--pad)}
#app[data-layout="short"] #panelInner{padding:12px calc(var(--pad) - 1px) max(20px,calc(30 * var(--u))) var(--pad)}
#app[data-layout="stacked"] #panelInner{padding:max(12px,calc(20 * var(--u))) calc(var(--pad) - 1px) max(20px,calc(30 * var(--u))) var(--pad)}
#panelTag{font-size:10px;font-weight:600;letter-spacing:.22em;color:var(--brick);text-transform:uppercase;margin-bottom:6px}
#panelHeadRow{
  display:flex;align-items:baseline;justify-content:space-between;gap:10px;
  height:max(34px,calc(52 * var(--u)));margin-bottom:calc(11 * var(--u));
}
#app[data-layout="short"] #panelHeadRow{height:auto;margin-bottom:8px}
#app[data-layout="stacked"] #panelHeadRow{height:auto;margin-bottom:max(10px,calc(14 * var(--u)))}
#panelHeading{font-family:"Instrument Serif",serif;font-weight:400;font-size:max(25px,calc(42 * var(--u)));line-height:1.15;white-space:nowrap}
#app[data-layout="short"] #panelHeading{font-size:24px}
#app[data-layout="stacked"] #panelHeading{font-size:max(25px,calc(38 * var(--u)))}
#pieceCount{font-weight:400;font-size:max(11px,calc(13 * var(--u)));letter-spacing:.14em;white-space:nowrap}
#cards{display:flex;flex-direction:column;gap:calc(30 * var(--u))}
#app[data-layout="short"] #cards{gap:16px}
#app[data-layout="stacked"] #cards{gap:10px}
.pcard .packBox{position:relative;background:var(--pack);border-radius:max(10px,calc(14 * var(--u)));overflow:hidden;height:max(190px,calc(443 * var(--u)))}
#app[data-layout="short"] .pcard .packBox{height:max(150px,46vh)}
.pcard .packImg{position:absolute;background-repeat:no-repeat;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent),linear-gradient(180deg,transparent,#000 4%,#000 96%,transparent);
          mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent),linear-gradient(180deg,transparent,#000 4%,#000 96%,transparent);
  -webkit-mask-composite:source-in;mask-composite:intersect;
}
.plusBtn{
  position:absolute;right:max(8px,calc(11 * var(--u)));bottom:max(8px,calc(11 * var(--u)));z-index:2;
  width:max(28px,calc(38 * var(--u)));height:max(28px,calc(38 * var(--u)));border-radius:50%;background:var(--btn);
  display:grid;place-items:center;color:var(--ink);
}
.plusBtn svg{width:12px;height:12px}
.pcard .ptext{padding:max(9px,calc(15 * var(--u))) 1px 0}
.pcard .pname2{font-size:max(13px,calc(17 * var(--u)));font-weight:700;line-height:1.35}
.pcard .pdesc{font-size:max(11px,calc(13.5 * var(--u)));font-weight:400;line-height:1.4;margin-top:max(2px,calc(4 * var(--u)))}
.pcard .pprice{font-size:max(12px,calc(16 * var(--u)));font-weight:700;line-height:1.3;margin-top:max(5px,calc(11 * var(--u)))}
/* stacked card rows */
#app[data-layout="stacked"] .pcard{display:flex;align-items:center;position:relative}
#app[data-layout="stacked"] .pcard .packBox{width:max(92px,calc(150 * var(--u)));height:max(92px,calc(150 * var(--u)));flex:none}
#app[data-layout="stacked"] .pcard .packImg{position:absolute;inset:0}
#app[data-layout="stacked"] .pcard .ptext{flex:1;padding:0 max(42px,calc(56 * var(--u))) 0 max(12px,calc(18 * var(--u)))}
#app[data-layout="stacked"] .pcard .pname2{font-size:max(14px,calc(19 * var(--u)))}
#app[data-layout="stacked"] .pcard .pdesc{font-size:max(11.5px,calc(15 * var(--u)))}
#app[data-layout="stacked"] .pcard .pprice{font-size:max(13px,calc(17 * var(--u)))}
#app[data-layout="stacked"] .plusBtn{right:0;top:50%;bottom:auto;transform:translateY(-50%);width:max(32px,calc(42 * var(--u)));height:max(32px,calc(42 * var(--u)));background:var(--pack)}
@media (min-width:720px){
  #app[data-layout="stacked"] #cards{display:grid;grid-template-columns:1fr 1fr;gap:16px 24px}
  #app[data-layout="stacked"] .pcard .packBox{width:max(80px,calc(104 * var(--u)));height:max(100px,calc(134 * var(--u)))}
  #app[data-layout="stacked"] .pcard .ptext{padding:0 max(36px,calc(44 * var(--u))) 0 max(10px,calc(14 * var(--u)))}
  #app[data-layout="stacked"] .pcard .pname2{font-size:max(13px,calc(17 * var(--u)))}
  #app[data-layout="stacked"] .pcard .pdesc{font-size:max(11px,calc(13.5 * var(--u)))}
  #app[data-layout="stacked"] .plusBtn{width:max(30px,calc(36 * var(--u)));height:max(30px,calc(36 * var(--u)))}
}
/* custom scrollbar */
#scrollTrack{position:absolute;top:0;right:0;width:12px;height:100%;z-index:3;touch-action:none;display:none}
#scrollThumb{position:absolute;right:0;top:0;width:5px;background:var(--brick);cursor:pointer}
.srLive{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-reduced-motion: reduce){
  .lineWrap .rise{transition:none !important}
}
</style>
<style id="ks-unify">#head #wordmark,#head #searchBtn{display:none!important}</style>
<style id="ks-nocart">#bagBtn,#head{display:none!important}</style>
</head>
<body>
<div id="app" data-layout="wide">
  <section id="stage" aria-label="Work &rsquo;26 looks">
    <div id="plate"></div>
    <header id="head">
      <div id="wordmark">TARROW</div>
      <div class="tools">
        <button class="toolBtn" id="searchBtn" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--ink)" stroke-width="1.6" aria-hidden="true"><circle cx="10.3" cy="10.3" r="7.6"/><path d="M16 16l6 6"/></svg>
        </button>
        <button class="toolBtn" id="bagBtn" aria-label="Bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 7.5h15l1.3 15H3.2z"/><path d="M8 10V5.8a4 4 0 0 1 8 0V10"/></svg>
          <span id="bagBadge"></span>
        </button>
      </div>
    </header>
    <div id="intro">
      <h1 id="headline"><span class="lineWrap"><span class="rise" id="headRise">Work <em>&rsquo;26</em> Men</span></span></h1>
      <div id="subtitle"><span class="lineWrap"><span class="rise" id="subRise">Six looks, made for the job</span></span></div>
    </div>
    <div id="looksLayer" aria-hidden="true"></div>
    <div id="slotBtns"></div>
    <div id="namePill" aria-hidden="true"></div>
  </section>

  <aside id="panel" aria-label="The full kit">
    <div id="panelScroll" tabindex="0">
      <div id="panelInner">
        <div id="panelTag">Men · Adults 18+</div>
        <div id="panelHeadRow">
          <h2 id="panelHeading"><span class="lineWrap" style="display:inline-block"><span class="rise" id="panelHeadTxt">The full kit</span></span></h2>
          <span id="pieceCount">4 PIECES</span>
        </div>
        <div id="cards"></div>
      </div>
    </div>
    <div id="scrollTrack"><div id="scrollThumb"></div></div>
  </aside>
  <div class="srLive" id="liveRegion" aria-live="polite"></div>
</div>

<script>
"use strict";
/* ================= DATA (prompt sections 1, 7, 9) ================= */
const MODEL_URL = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261122_103836_0757222f-18b8-4b37-a307-4c9e9aa92f0b.png&w=3504&q=85";
const PACK_URL  = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261122_103837_02085cf8-5983-4df4-b754-7ed73f211852.png&w=2000&q=85";
const PLATE_URL = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261122_103836_d2b0109f-45f7-4474-b910-f7523683299e.png&w=1920&q=85";
const LOOKS = [
  {name:"Dock Walker",  box:[264,48,588,1064],   shC:.5,  shW:1.2,  pieces:["Harbour Duck Jacket","Double Knee Pant","Heavy Crew Tee","Foreman Lace Boot"]},
  {name:"Brick Shift",  box:[1556,60,372,1048],  shC:.49, shW:1.35, pieces:["Kiln Chore Jacket","Plaster Canvas Pant","Kiln Watch Cap"]},
  {name:"Quarry Hand",  box:[2696,60,388,1056],  shC:.5,  shW:1.1,  pieces:["Quarry Overshirt","Yard Work Pant","Night Shift Tee","Dock Watch Cap"]},
  {name:"Night Rig",    box:[384,1204,336,1052], shC:.5,  shW:1.15, pieces:["Rigger Bib Overall","Long Shift Crew","Foreman Lace Boot"]},
  {name:"Plaster Run",  box:[1500,1204,416,1044],shC:.55, shW:1.15, pieces:["Plaster Zip Jacket","Timber Crew Tee","Carpenter Pant","Kiln Tool Tote"]},
  {name:"Kiln Break",   box:[2688,1200,388,1044],shC:.58, shW:1.2,  pieces:["Brickyard Overshirt","Gravel Crew Tee","Siteline Cap"]},
];
const PRODS = {
  "Harbour Duck Jacket":{d:"Dense cotton duck, built to last.",p:610500,b:[56,100,536,488]},
  "Double Knee Pant":{d:"Reinforced knees, roomy straight leg.",p:473600,b:[776,68,312,556]},
  "Heavy Crew Tee":{d:"Thick ecru jersey with a tight collar.",p:177600,b:[1324,108,512,484]},
  "Foreman Lace Boot":{d:"Full grain leather on a welted sole.",p:888000,b:[2028,212,396,352]},
  "Kiln Chore Jacket":{d:"Brick canvas with three patch pockets.",p:636400,b:[2608,96,532,492]},
  "Plaster Canvas Pant":{d:"Undyed canvas, cut wide and straight.",p:436600,b:[164,700,320,580]},
  "Kiln Watch Cap":{d:"Ribbed merino with a deep turn up.",p:155400,b:[744,796,384,360]},
  "Quarry Overshirt":{d:"Washed sand twill, worn open or shut.",p:569800,b:[1324,712,520,516]},
  "Yard Work Pant":{d:"Navy twill with a hammer ready seat.",p:414400,b:[2072,708,324,572]},
  "Dock Watch Cap":{d:"Close knit wool for early starts.",p:155400,b:[2672,796,384,360]},
  "Night Shift Tee":{d:"Midnight jersey, soft from day one.",p:177600,b:[80,1384,492,472]},
  "Rigger Bib Overall":{d:"Navy duck with brass side buttons.",p:688200,b:[804,1284,264,636]},
  "Long Shift Crew":{d:"Long sleeve jersey with ribbed cuffs.",p:236800,b:[1340,1364,476,496]},
  "Plaster Zip Jacket":{d:"Light canvas, full zip, two pockets.",p:584600,b:[1964,1368,540,496]},
  "Timber Crew Tee":{d:"Earth brown cotton in a boxy cut.",p:177600,b:[2628,1380,488,468]},
  "Kiln Tool Tote":{d:"Waxed canvas with six outer pockets.",p:288600,b:[128,1960,380,496]},
  "Brickyard Overshirt":{d:"Brushed cotton, heavy as a jacket.",p:510600,b:[684,1964,504,508]},
  "Gravel Crew Tee":{d:"Sand jersey that hides the dust.",p:177600,b:[1336,1984,488,460]},
  "Siteline Cap":{d:"Six panel twill with a curved brim.",p:140600,b:[2032,2056,400,356]},
  "Carpenter Pant":{d:"Khaki drill with a side tool loop.",p:458800,b:[2712,1936,300,556]},
};
const patches = {
  1: [[1608,645],[1615,645],[1616,663],[1618,672],[1611,670],[1606,660]],
  3: [
    [[470,1480],[491,1469],[500,1469],[512,1491],[515,1520],[505,1526],[494,1514],[481,1499]],
    [[489,1569],[500,1574],[512,1589],[508,1590],[499,1582]],
  ],
};
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const mod6 = n => ((n % 6) + 6) % 6;

/* ================= LAYOUT MODES + GEOMETRY (prompt sections 4, 8) ================= */
const appEl = $("#app"), stageEl = $("#stage"), panelEl = $("#panel");
const SLOTS = {
  wide:    { X:[.818,.586,.368,.18,.027,-.13],  foot:[0,.061,.095,.11,.142,.16],   scale:[1,.8,.64,.55,.436,.38],  op:[1,1,.97,.82,.5,0] },
  stacked: { X:[.8,.555,.363,.205,.068,-.13],   foot:[0,.061,.095,.11,.142,.16],   scale:[1,.8,.64,.55,.436,.38],  op:[1,1,.97,.82,.5,0] },
};
let LAYOUT = "wide", U = 1, GEO = null;
function computeMode(){
  const asp = innerWidth / innerHeight;
  if (innerWidth <= 540 || asp <= 1.15) return "stacked";
  if (asp >= 1.15 && innerHeight <= 500 && innerWidth >= 541) return "short";
  return "wide";
}
function computeGeometry(){
  LAYOUT = computeMode();
  appEl.dataset.layout = LAYOUT;
  U = LAYOUT === "stacked" ? Math.min(innerWidth / 760, innerHeight / 1100)
                           : Math.min(innerWidth / 1440, innerHeight / 900);
  document.documentElement.style.setProperty("--u", U + "px");
  const W = stageEl.clientWidth, H = stageEl.clientHeight;
  const intro = $("#intro");
  const titleBottom = intro.offsetTop + intro.offsetHeight;
  const introRight = intro.offsetLeft + intro.offsetWidth;
  const pillH = $("#namePill").offsetHeight || 22;
  let floor, S;
  if (LAYOUT === "wide"){
    S = Math.min(H * 0.658, W * 0.54);
    floor = H * 0.838 - 0.3 * (H * 0.658 - S);
  } else if (LAYOUT === "short"){
    floor = H - 18;
    S = Math.min((floor - 76) / 1.035, W * 0.56);
  } else {
    floor = H - Math.max(14, H * 0.045);
    S = Math.min((floor - titleBottom - 28) / 1.015, W * 0.68);
  }
  if (LAYOUT !== "stacked"){
    const T = SLOTS.wide;
    for (let s = 1; s <= 4; s++){
      if (T.X[s] * W - S * T.scale[s] * 0.22 <= introRight){
        S = Math.min(S, (floor - titleBottom - 8 - pillH) / (T.scale[s] * 1.09 + T.foot[s]));
      }
    }
  }
  S = Math.max(80, S);
  GEO = { W, H, floor, S };
  return GEO;
}
function slotPoseInt(s){
  const T = LAYOUT === "stacked" ? SLOTS.stacked : SLOTS.wide;
  return { cx: T.X[s] * GEO.W, foot: T.foot[s], scale: T.scale[s], opacity: T.op[s] };
}

/* ================= MEN: build canvases (prompt sections 1, 7) ================= */
const looksLayer = $("#looksLayer");
looksLayer.style.opacity = "0";
const men = LOOKS.map((L, i) => {
  const el = document.createElement("div");
  el.className = "look";
  const sh = document.createElement("div");
  sh.className = "lookShadow";
  const cv = document.createElement("canvas");
  el.append(sh, cv);
  looksLayer.appendChild(el);
  return { el, sh, cv, ctx: cv.getContext("2d"), lastBs: -1 };
});
let sheetImg = null;
function paintMan(i){
  const m = men[i];
  const [bx, by, bw, bh] = LOOKS[i].box;
  const natH = GEO.S * bh / 1064;
  const bs = Math.min(1, natH * Math.min(devicePixelRatio || 1, 2) / bh);
  if (Math.abs(bs - m.lastBs) < 0.01 && m.cv.width > 0) return;
  m.lastBs = bs;
  m.cv.width = Math.max(1, Math.round(bw * bs));
  m.cv.height = Math.max(1, Math.round(bh * bs));
  const c = m.ctx;
  c.clearRect(0, 0, m.cv.width, m.cv.height);
  c.imageSmoothingEnabled = true;
  c.imageSmoothingQuality = "high";
  c.drawImage(sheetImg, bx, by, bw, bh, 0, 0, m.cv.width, m.cv.height);
  const polys = patches[i] ? (Array.isArray(patches[i][0]) ? patches[i] : [patches[i]]) : [];
  if (polys.length){
    c.globalCompositeOperation = "destination-out";
    c.fillStyle = "#000";
    polys.forEach(poly => {
      c.beginPath();
      poly.forEach((pt, k) => {
        const px = (pt[0] - bx) * bs, py = (pt[1] - by) * bs;
        if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
      });
      c.closePath(); c.fill();
    });
    c.globalCompositeOperation = "source-over";
  }
}

/* ================= SLOT BUTTONS + PILL ================= */
const slotBtnsEl = $("#slotBtns");
const slotBtns = [];
for (let k = 0; k < 5; k++){
  const b = document.createElement("button");
  b.className = "slotBtn";
  b.dataset.slot = k;
  b.addEventListener("click", () => {
    if (swallowClick){ swallowClick = false; return; }
    if (REDUCED){ goToSlotInstant(k); return; }
    if (mode === "scrub") cancelScrubToTimed();
    goToSlot(k, true);
  });
  b.addEventListener("mouseenter", () => { pillMan = mod6(frontIdx + k); });
  b.addEventListener("mouseleave", () => { if (pillMan === mod6(frontIdx + k)) pillMan = -1; });
  b.addEventListener("focus", () => { pillMan = mod6(frontIdx + k); });
  b.addEventListener("blur", () => { if (pillMan === mod6(frontIdx + k)) pillMan = -1; });
  slotBtnsEl.appendChild(b);
  slotBtns.push(b);
}
function layoutSlotBtns(){
  const T = LAYOUT === "stacked" ? SLOTS.stacked : SLOTS.wide;
  const { W, floor, S } = GEO;
  slotBtns.forEach((b, k) => {
    let left, right;
    if (k === 0){ left = (T.X[0] + T.X[1]) / 2 * W; right = W; }
    else if (k === 4){ left = 0; right = (T.X[3] + T.X[4]) / 2 * W; }
    else { left = (T.X[k - 1] + T.X[k]) / 2 * W; right = (T.X[k] + T.X[k + 1]) / 2 * W; }
    const bottom = floor - T.foot[k] * S + 8;
    const top = Math.max(52, bottom - T.scale[k] * S * 1.16 - 8);
    b.style.left = left + "px";
    b.style.width = Math.max(1, right - left) + "px";
    b.style.top = top + "px";
    b.style.height = Math.max(1, bottom - top) + "px";
  });
}
function updateSlotLabels(){
  slotBtns.forEach((b, k) => {
    const name = LOOKS[mod6(frontIdx + k)].name;
    b.setAttribute("aria-label", k === 0 ? \`\${name}, current look\` : \`Show the \${name} look\`);
  });
}
let pillMan = -1, pillTextMan = -1, pillOp = 0;
const namePill = $("#namePill");

/* ================= POSES + RENDER ================= */
let frontIdx = 0;
let lastPoses = LOOKS.map(() => null);
function natSize(i){
  const [, , bw, bh] = LOOKS[i].box;
  return { w: GEO.S * bw / 1064, h: GEO.S * bh / 1064 };
}
function poseRest(i){
  const s = mod6(i - frontIdx);
  const p = slotPoseInt(s);
  return { cx: p.cx, foot: p.foot, scale: p.scale, opacity: p.opacity, blur: 0, z: 10 - s };
}
function applyPose(i, p){
  const m = men[i];
  const nat = natSize(i);
  const left = p.cx - nat.w * p.scale / 2;
  const top = GEO.floor - p.foot * GEO.S - nat.h * p.scale;
  m.el.style.transform = \`translate3d(\${left}px,\${top}px,0) scale(\${p.scale})\`;
  m.el.style.opacity = p.opacity;
  m.el.style.zIndex = p.z;
  const blurPx = p.blur * (GEO.S / 592) / Math.max(p.scale, 0.4);
  m.el.style.filter = p.blur > 0.05 ? \`blur(\${blurPx}px)\` : "";
  lastPoses[i] = { ...p };
}
function layoutMen(){
  men.forEach((m, i) => {
    const nat = natSize(i);
    m.el.style.width = nat.w + "px";
    m.el.style.height = nat.h + "px";
    m.sh.style.width = LOOKS[i].shW * nat.w + "px";
    m.sh.style.left = (LOOKS[i].shC * nat.w - LOOKS[i].shW * nat.w / 2) + "px";
    if (sheetImg) paintMan(i);
  });
}

/* ================= MOTION A: TIMED ADVANCE (prompt section 10) ================= */
let mode = "rest"; /* rest | timed | scrub */
let timed = null;
function cubicBezierY(x1, y1, x2, y2, t){
  let lo = 0, hi = 1, u = t;
  for (let i = 0; i < 22; i++){
    const v = 1 - u;
    const x = 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u;
    if (x < t) lo = u; else hi = u;
    u = (lo + hi) / 2;
  }
  const v = 1 - u;
  return 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u;
}
const glideEase = t => cubicBezierY(0.75, 0, 0.3, 0.95, clamp(t, 0, 1));
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
function goToSlot(k, user){
  if (k === 0 || REDUCED){ if (REDUCED && k > 0) goToSlotInstant(k, user); return; }
  const fromFront = frontIdx;
  const newFront = mod6(frontIdx + k);
  const startPoses = lastPoses.map(p => p ? { ...p } : null);
  const newSlotOf = i => mod6(mod6(i - fromFront) - k);
  timed = {
    t0: performance.now(), k, fromFront, newFront, startPoses,
    wrapping: new Set(LOOKS.map((_, i) => i).filter(i => mod6(i - fromFront) < k)),
    popping: k >= 2 ? newFront : -1,
    newSlotOf,
  };
  timedPillMan = pillMan;
  mode = "timed";
  nextAutoAt = timed.t0 + 2000;
  frontIdx = newFront;
  updateSlotLabels();
  setFrontShown(newFront, user);
}
function goToSlotInstant(k, user){
  frontIdx = mod6(frontIdx + k);
  mode = "rest";
  updateSlotLabels();
  setFrontShown(frontIdx, user, true);
}
function evalTimed(now){
  const T = timed;
  const t = now - T.t0;
  const gp = clamp((t - 33) / 780, 0, 1);
  const e = glideEase(gp);
  for (let i = 0; i < 6; i++){
    const ns = T.newSlotOf(i);
    const tgt = slotPoseInt(ns);
    const st = T.startPoses[i] || poseRestFrom(T.fromFront, i);
    let cx = lerp(st.cx, tgt.cx, e);
    let foot = lerp(st.foot, tgt.foot, e);
    let scale = lerp(st.scale, ns === 1 ? tgt.scale / 1.065 : tgt.scale, e);
    let opacity = lerp(st.opacity, tgt.opacity, e);
    let blur = 0;
    const isWrap = T.wrapping.has(i);
    const isPop = i === T.popping;
    if (isPop){
      const pp = clamp(t / 75, 0, 1);
      const pe = 1 - (1 - pp) * (1 - pp);
      const front = slotPoseInt(0);
      scale = lerp(st.scale, front.scale, pe);
      opacity = lerp(st.opacity, 1, pe);
    } else if (ns === 1 && t >= 800){
      const sp = smooth((t - 800) / 230);
      scale = lerp(tgt.scale / 1.065, tgt.scale, sp);
    }
    if (isWrap){
      if (t > 150 && t < 690){
        const g = Math.sin(Math.PI * (t - 150) / 540);
        opacity = lerp(st.opacity, tgt.opacity, e) * (1 - 0.68 * g);
        blur = 7 * g;
      }
    } else if (!isPop){
      if (t > 280 && t < 620) blur = 1.8 * Math.sin(Math.PI * (t - 280) / 340);
    }
    const z = isWrap ? 1 : 10 - ns;
    applyPose(i, { cx, foot, scale, opacity, blur, z });
  }
  if (t >= 1030){
    timed = null;
    mode = "rest";
    LOOKS.forEach((_, i) => applyPose(i, poseRest(i)));
  }
}
function poseRestFrom(front, i){
  const s = mod6(i - front);
  const p = slotPoseInt(s);
  return { cx: p.cx, foot: p.foot, scale: p.scale, opacity: p.opacity, blur: 0 };
}

/* ================= MOTION B: WHEEL / DRAG SCRUB (prompt section 11) ================= */
let P = 0, springVel = 0, springTarget = 0, snapPending = false;
let lastWheelT = 0, lastWheelDir = 0, takeover = null, scrubStartFront = 0;
let swallowClick = false;
function scrubPoseAt(Pval, i, velForBlur){
  const B = Math.floor(Pval + 0.000001);
  const q = clamp(Pval - B, 0, 1);
  const s = mod6(i - B);
  const dest = (s + 5) % 6;
  const a = slotPoseInt(s), b = slotPoseInt(dest);
  const p = {
    cx: lerp(a.cx, b.cx, q),
    foot: lerp(a.foot, b.foot, q),
    scale: lerp(a.scale, b.scale, q),
    opacity: lerp(a.opacity, b.opacity, q),
    blur: 0, z: 10 - s,
  };
  const m = Math.sin(Math.PI * q);
  if (s === 0){
    const g = Math.pow(m, 0.7);
    p.opacity *= 1 - 0.68 * g;
    p.blur = 7 * g;
    p.z = 1;
  } else {
    p.blur = 1.8 * m * clamp(Math.abs(velForBlur) / 2, 0, 1);
    p.z = 10 - dest;
  }
  if (q < 0.0001){ p.blur = 0; p.z = 10 - s; }
  return p;
}
function enterScrub(now){
  if (mode === "scrub") return;
  let startVel = 0, targetInt;
  if (mode === "timed" && timed){
    const T = timed;
    const p = clamp((now - T.t0 - 33) / 780, 0, 1);
    const e = glideEase(p);
    startP = T.fromFront + e * T.k;
    const dp = 8 / 780;
    const slope = (glideEase(clamp(p + dp, 0, 1)) - glideEase(clamp(p - dp, 0, 1))) / (2 * dp);
    startVel = slope * T.k / 0.78;
    targetInt = T.fromFront + T.k;
    timed = null;
  } else {
    startP = frontIdx;
    targetInt = frontIdx;
  }
  P = startP;
  springVel = startVel;
  springTarget = targetInt;
  const diffs = LOOKS.map((_, i) => {
    const base = scrubPoseAt(P, i, startVel);
    const cur = lastPoses[i] || base;
    return {
      cx: cur.cx - base.cx, foot: cur.foot - base.foot,
      scale: cur.scale - base.scale, opacity: cur.opacity - base.opacity,
      blur: (cur.blur || 0) - (base.blur || 0),
    };
  });
  takeover = { t0: now, diffs };
  scrubStartFront = frontIdx;
  mode = "scrub";
  snapPending = false;
}
let startP = 0;
function applyScrub(now){
  const f = takeover ? 1 - smooth((now - takeover.t0) / 280) : 0;
  if (takeover && f <= 0) takeover = null;
  for (let i = 0; i < 6; i++){
    const p = scrubPoseAt(P, i, springVel);
    if (takeover && f > 0){
      const d = takeover.diffs[i];
      p.cx += d.cx * f;
      p.foot += d.foot * f;
      p.scale += d.scale * f;
      p.opacity = clamp(p.opacity + d.opacity * f, 0, 1);
      p.blur = Math.max(0, (p.blur || 0) + d.blur * f);
    }
    applyPose(i, p);
  }
}
function scrubStep(dt, now){
  if (dragRot) return;
  if (snapPending && now - lastWheelT > 130){
    springTarget = lastWheelDir > 0 ? Math.ceil(springTarget - 0.08) : Math.floor(springTarget + 0.08);
    snapPending = false;
  }
  const dtCap = Math.min(dt, 0.25);
  const o = P - springTarget;
  const c = springVel + 8.5 * o;
  const e = Math.exp(-8.5 * dtCap);
  P = springTarget + (o + c * dtCap) * e;
  springVel = (springVel - 8.5 * c * dtCap) * e;
  if (!snapPending && Math.abs(P - springTarget) < 0.002 && Math.abs(springVel) < 0.03){
    P = springTarget;
    const nf = mod6(Math.round(P));
    const changed = nf !== scrubStartFront;
    frontIdx = nf;
    P = frontIdx;
    springTarget = P;
    springVel = 0;
    mode = "rest";
    takeover = null;
    LOOKS.forEach((_, i) => applyPose(i, poseRest(i)));
    updateSlotLabels();
    if (changed){
      setFrontShown(nf, true);
    }
    nextAutoAt = performance.now() + 2000;
  }
}
/* wheel over the stage */
stageEl.addEventListener("wheel", e => {
  if (e.ctrlKey) return;
  if (dragRot) return;
  e.preventDefault();
  const now = performance.now();
  const dyN = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * 300 : e.deltaY;
  const dxN = e.deltaMode === 1 ? e.deltaX * 32 : e.deltaMode === 2 ? e.deltaX * 300 : e.deltaX;
  const d = Math.abs(dyN) >= Math.abs(dxN) ? dyN : dxN;
  if (!d) return;
  const dir = Math.sign(d);
  if (REDUCED){
    const nt = mod6(Math.round(P + d / 300));
    const changed = nt !== frontIdx;
    frontIdx = nt; P = nt; springTarget = nt;
    LOOKS.forEach((_, i) => applyPose(i, poseRest(i)));
    updateSlotLabels();
    if (changed) setFrontShown(nt, true);
    return;
  }
  if (mode !== "scrub") enterScrub(now);
  if (lastWheelDir !== 0 && dir !== lastWheelDir) springTarget = Math.round(P);
  springTarget = clamp(springTarget + d / 300, P - 6, P + 6);
  snapPending = true;
  lastWheelT = now;
  lastWheelDir = dir;
}, { passive: false });
/* drag on the stage */
let dragCand = null, dragRot = null, dragSamples = [], dragLastMoveT = 0;
stageEl.addEventListener("pointerdown", e => {
  if (e.target.closest(".toolBtn,.slotBtn")) return;
  if (e.pointerType === "mouse" && e.button !== 0) return;
  dragCand = { x: e.clientX, id: e.pointerId };
});
addEventListener("pointermove", e => {
  if (!dragCand || e.pointerId !== dragCand.id) return;
  const totalDx = e.clientX - dragCand.x;
  if (!dragRot){
    if (Math.abs(totalDx) <= 6) return;
    enterScrub(performance.now());
    dragRot = { id: e.pointerId, startX: dragCand.x, startP: P, startFrontInt: Math.round(P) };
    dragSamples = [{ t: performance.now(), P }];
    document.body.classList.add("dragging");
    try { stageEl.setPointerCapture(e.pointerId); } catch (err) {}
  }
  const T = LAYOUT === "stacked" ? SLOTS.stacked : SLOTS.wide;
  const pxPerLook = ((T.X[0] - T.X[4]) / 4) * GEO.W;
  const beyond = totalDx - Math.sign(totalDx) * 6;
  P = dragRot.startP + beyond / pxPerLook;
  springTarget = P;
  const now = performance.now();
  dragSamples.push({ t: now, P });
  dragSamples = dragSamples.filter(s => now - s.t <= 100);
  dragLastMoveT = now;
  const oldest = dragSamples[0];
  if (oldest && now > oldest.t){
    springVel = (P - oldest.P) / Math.max((now - oldest.t) / 1000, 0.05);
  }
});
function endDragRot(e){
  if (!dragRot || e.pointerId !== dragRot.id) return;
  const now = performance.now();
  let vel = springVel;
  if (now - dragLastMoveT > 90) vel = 0;
  const allowance = Math.min(2, 0.2 + Math.abs(P - dragRot.startP));
  let target = Math.round(P + clamp(vel * 0.18, -allowance, allowance));
  if (target === dragRot.startFrontInt && Math.abs(P - dragRot.startP) > 0.22){
    const dirD = Math.sign(P - dragRot.startP);
    if (!(vel * dirD < 0)) target += dirD;
  }
  const dist = target - P;
  if (Math.sign(vel) === Math.sign(dist) && dist !== 0) vel = clamp(vel, -8.5 * Math.abs(dist), 8.5 * Math.abs(dist));
  else vel = 0;
  springVel = vel;
  springTarget = target;
  snapPending = false;
  swallowClick = true;
  dragRot = null; dragCand = null;
  document.body.classList.remove("dragging");
}
addEventListener("pointerup", endDragRot);
addEventListener("pointercancel", endDragRot);
stageEl.addEventListener("click", () => {
  if (swallowClick){ swallowClick = false; return; }
});
function cancelScrubToTimed(){
  mode = "rest";
  takeover = null;
  springVel = 0;
}

/* ================= PANEL (prompt sections 9, 12) ================= */
const scrollEl = $("#panelScroll"), innerEl = $("#panelInner"), cardsEl = $("#cards");
let swapPending = false, smoothTarget = null, nextAutoAt = Infinity;
const liveEl = $("#liveRegion");
function announce(idx){
  liveEl.textContent = \`\${LOOKS[idx].name}, \${LOOKS[idx].pieces.length} pieces\`;
}
function buildCards(){
  const L = LOOKS[frontIdx];
  cardsEl.innerHTML = L.pieces.map(name => {
    const pr = PRODS[name];
    return \`<div class="pcard" data-name="\${name}">
      <div class="packBox"><div class="packImg"></div>
        <button class="plusBtn" data-name="\${name}" aria-label="Add \${name} to bag">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg>
        </button>
      </div>
      <div class="ptext"><div class="pname2">\${name}</div><div class="pdesc">\${pr.d}</div><div class="pprice">UGX \${pr.p.toLocaleString("en-US")}</div></div>
    </div>\`;
  }).join("");
  fitPackshots();
}
function fitPackshots(){
  $$(".pcard").forEach(card => {
    const name = card.dataset.name;
    const pr = PRODS[name];
    if (!pr) return;
    const box = card.querySelector(".packBox");
    const img = card.querySelector(".packImg");
    const aw = box.clientWidth, ah = box.clientHeight;
    if (!aw || !ah) return;
    const [bx, by, bw, bh] = pr.b;
    const k = Math.min(aw * 0.8 / Math.max(bw, 470), ah * 0.8 / Math.max(bh, 540));
    const ew = 1.09 * bw, eh = 1.07 * bh;
    const ex = bx - 0.045 * bw, ey = by - 0.035 * bh;
    img.style.width = ew * k + "px";
    img.style.height = eh * k + "px";
    img.style.left = (aw - ew * k) / 2 + "px";
    img.style.top = (ah - eh * k) / 2 + "px";
    img.style.backgroundImage = \`url("\${PACK_URL}")\`;
    img.style.backgroundSize = \`\${3200 * k}px \${2560 * k}px\`;
    img.style.backgroundPosition = \`\${-ex * k}px \${-ey * k}px\`;
  });
}
function swapPanel(){
  if (REDUCED){
    buildCards();
    $("#pieceCount").textContent = \`\${LOOKS[frontIdx].pieces.length} PIECES\`;
    scrollEl.scrollTop = 0;
    smoothTarget = null;
    updateScrollbar();
    return;
  }
  if (swapPending) return;
  swapPending = true;
  innerEl.style.opacity = "0";
  setTimeout(() => {
    buildCards();
    $("#pieceCount").textContent = \`\${LOOKS[frontIdx].pieces.length} PIECES\`;
    scrollEl.scrollTop = 0;
    smoothTarget = null;
    fitPackshots();
    updateScrollbar();
    innerEl.style.opacity = "";
    const a = innerEl.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 30, fill: "forwards" });
    a.onfinish = () => { innerEl.style.opacity = ""; a.cancel(); };
    swapPending = false;
  }, 40);
}
function setFrontShown(idx, user, instant){
  swapPanel();
  if (user) announce(idx);
}
cardsEl.addEventListener("click", e => {
  const b = e.target.closest(".plusBtn");
  if (!b) return;
  bagN++;
  const badge = $("#bagBadge");
  badge.textContent = bagN;
  badge.classList.add("show");
  $("#bagBtn").setAttribute("aria-label", \`Bag, \${bagN} item\${bagN > 1 ? "s" : ""}\`);
});
let bagN = 0;
/* custom scrollbar */
const trackEl = $("#scrollTrack"), thumbEl = $("#scrollThumb");
function updateScrollbar(){
  const view = scrollEl.clientHeight, content = scrollEl.scrollHeight;
  if (content <= view + 1){ trackEl.style.display = "none"; return; }
  trackEl.style.display = "block";
  const thumbH = Math.max(28, view * view / content);
  thumbEl.style.height = thumbH + "px";
  const max = content - view;
  thumbEl.style.top = (max > 0 ? (scrollEl.scrollTop / max) * (view - thumbH) : 0) + "px";
}
let trackDrag = null;
trackEl.addEventListener("pointerdown", e => {
  smoothTarget = null;
  trackDrag = { y: e.clientY, scroll: scrollEl.scrollTop, id: e.pointerId };
  trackEl.setPointerCapture(e.pointerId);
});
trackEl.addEventListener("pointermove", e => {
  if (!trackDrag || e.pointerId !== trackDrag.id) return;
  const view = scrollEl.clientHeight, content = scrollEl.scrollHeight;
  scrollEl.scrollTop = trackDrag.scroll + (e.clientY - trackDrag.y) * content / view;
  updateScrollbar();
});
trackEl.addEventListener("pointerup", () => { trackDrag = null; });
/* smooth panel wheel (prompt section 9) */
if (!REDUCED){
  scrollEl.addEventListener("wheel", e => {
    if (e.ctrlKey) return;
    e.preventDefault();
    const view = scrollEl.clientHeight;
    const d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * view : e.deltaY;
    const max = Math.max(0, scrollEl.scrollHeight - view);
    smoothTarget = clamp((smoothTarget !== null ? smoothTarget : scrollEl.scrollTop) + d, 0, max);
  }, { passive: false });
}
scrollEl.addEventListener("keydown", () => { smoothTarget = null; });
scrollEl.addEventListener("touchstart", () => { smoothTarget = null; lastPanelTouch = performance.now(); }, { passive: true });
scrollEl.addEventListener("touchmove", () => { lastPanelTouch = performance.now(); }, { passive: true });
scrollEl.addEventListener("touchend", () => { lastPanelTouch = performance.now(); }, { passive: true });
let lastPanelTouch = 0;
let mouseOverPanel = false;
panelEl.addEventListener("mouseenter", () => { mouseOverPanel = true; });
panelEl.addEventListener("mouseleave", () => { mouseOverPanel = false; });
$("#plate").style.backgroundImage = \`url("\${PLATE_URL}")\`;

/* ================= PILL FOLLOW (prompt section 12) ================= */
let timedPillMan = -1;
function updatePill(now, dt){
  let showMan = pillMan, want = pillMan >= 0;
  if (timed){
    const tt = now - timed.t0;
    if (tt < 270){ showMan = timedPillMan; want = showMan >= 0; }
    else if (tt < 540){ want = false; }
  }
  const scrubSpeed = mode === "scrub" ? Math.abs(springVel) : 0;
  if (dragRot || scrubSpeed > 0.35) want = false;
  if (want && showMan >= 0 && pillTextMan !== showMan && pillOp >= 0.05) want = false;
  if (want && showMan >= 0 && pillTextMan !== showMan && pillOp < 0.05){
    pillTextMan = showMan;
    namePill.textContent = LOOKS[showMan].name;
  }
  const targetOp = want ? 1 : 0;
  const step = dt / 0.15;
  pillOp += clamp(targetOp - pillOp, -step, step);
  pillOp = clamp(pillOp, 0, 1);
  if (showMan >= 0 && pillOp > 0){
    const pose = lastPoses[showMan];
    if (pose){
      const nat = natSize(showMan);
      const topY = GEO.floor - pose.foot * GEO.S - nat.h * pose.scale;
      const pillW = namePill.offsetWidth || 80, pillH = namePill.offsetHeight || 28;
      const cx = clamp(pose.cx, 6 + pillW / 2, GEO.W - 6 - pillW / 2);
      const y = Math.max(4, topY - (pose.scale * GEO.S * 0.035 + 6) - pillH);
      namePill.style.left = cx + "px";
      namePill.style.top = y + "px";
      const sy = 0.35 + 0.65 * smooth(pillOp);
      namePill.style.transform = \`translateX(-50%) scaleY(\${sy})\`;
    }
  }
  namePill.style.opacity = String(pillOp);
}

/* ================= MAIN LOOP + AUTOPLAY ================= */
let lastNow = performance.now();
function loop(now){
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - lastNow) / 1000);
  lastNow = now;
  if (!GEO) return;
  if (mode === "timed" && timed){
    evalTimed(now);
  } else if (mode === "scrub"){
    if (!dragRot) scrubStep(dt, now);
    if (mode === "scrub"){
      applyScrub(now);
      const nearest = mod6(Math.round(P));
      if (nearest !== frontIdx){
        frontIdx = nearest;
        updateSlotLabels();
        setFrontShown(nearest, false);
      }
    }
  }
  /* smooth panel scroll */
  if (smoothTarget !== null){
    const view = scrollEl.clientHeight;
    const max = Math.max(0, scrollEl.scrollHeight - view);
    smoothTarget = clamp(smoothTarget, 0, max);
    const f = 1 - Math.exp(-Math.min(dt * 1000, 64) / 70);
    scrollEl.scrollTop += (smoothTarget - scrollEl.scrollTop) * f;
    if (Math.abs(smoothTarget - scrollEl.scrollTop) < 1){
      scrollEl.scrollTop = smoothTarget;
      smoothTarget = null;
    }
    updateScrollbar();
  }
  updatePill(now, dt);
  /* autoplay */
  if (sheetReady && !REDUCED && mode === "rest"){
    const now2 = performance.now();
    const focusInPanel = panelEl.contains(document.activeElement) && document.activeElement !== document.body;
    const blocked = dragRot || mouseOverPanel || focusInPanel || document.hidden || (now2 - lastPanelTouch < 6000);
    if (blocked){
      nextAutoAt = now2 + 2000;
    } else if (now2 >= nextAutoAt){
      goToSlot(1, false);
    }
  }
}

/* ================= LAYOUT ALL + OBSERVERS ================= */
function layoutAll(){
  computeGeometry();
  layoutMen();
  layoutSlotBtns();
  if (mode === "rest" && !timed){
    LOOKS.forEach((_, i) => applyPose(i, poseRest(i)));
  }
  fitPackshots();
  updateScrollbar();
}
new ResizeObserver(() => layoutAll()).observe(stageEl);
new ResizeObserver(() => { fitPackshots(); updateScrollbar(); }).observe(innerEl);
addEventListener("resize", layoutAll);

/* ================= ENTRANCE (prompt section 13) ================= */
document.body.classList.add("pre");
let fontsReady = false, sheetReady = false, entranceStarted = false;
function maybeEntrance(){
  if (entranceStarted || !sheetReady || !fontsReady) return;
  entranceStarted = true;
  document.body.classList.remove("pre");
  if (REDUCED) return;
  const items = [
    { el: $("#wordmark"), dl: 0 },
    { el: $("#headRise"), dl: 75 },
    { el: $("#subRise"), dl: 150 },
    { el: $("#panelHeadTxt"), dl: 225 },
    { el: $("#pieceCount"), dl: 300 },
  ];
  const anims = items.map(({ el, dl }) => el.animate(
    [{ transform: "translateY(45%)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }],
    { duration: 950, delay: dl, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }));
  setTimeout(() => anims.forEach(a => a.cancel()), 2200);
}
setTimeout(() => document.body.classList.remove("pre"), 2500);
if (document.fonts && document.fonts.ready){
  document.fonts.ready.then(() => { fontsReady = true; layoutAll(); maybeEntrance(); });
} else { fontsReady = true; }
if (REDUCED) document.body.classList.remove("pre");

/* ================= INIT (prompt section 1) ================= */
function loadSheetOnce(){
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => resolve(im);
    im.onerror = () => reject(new Error("sheet load failed"));
    im.src = MODEL_URL;
  });
}
(async () => {
  buildCards();
  $("#pieceCount").textContent = \`\${LOOKS[0].pieces.length} PIECES\`;
  layoutAll();
  updateSlotLabels();
  requestAnimationFrame(loop);
  let img = null;
  for (let attempt = 0; attempt < 3 && !img; attempt++){
    try { img = await loadSheetOnce(); }
    catch (e) { if (attempt < 2) await new Promise(r => setTimeout(r, 700)); }
  }
  if (img){
    sheetImg = img;
    sheetReady = true;
    layoutAll();
    looksLayer.style.opacity = "1";
    men.forEach((_, i) => paintMan(i));
    LOOKS.forEach((_, i) => applyPose(i, poseRest(i)));
    nextAutoAt = performance.now() + 2000;
    maybeEntrance();
  }
})();
<\/script>
</body>
</html>
`,rf=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>King's Style | N07 Parka · Arctic Summit</title>
<style>
@font-face{font-family:"Michroma";font-style:normal;font-weight:400;font-display:swap;src:url("https://fonts.gstatic.com/s/michroma/v21/PN_zRfy9qWD8fEagAPg9pTk.woff2") format("woff2")}
@font-face{font-family:"Lexend";font-style:normal;font-weight:100 900;font-display:swap;src:url("https://fonts.gstatic.com/s/lexend/v26/wlpwgwvFAVdoq2_v-6QU.woff2") format("woff2")}
:root{
  --u:min(100vw / 1440, 100vh / 900);
  --white:#f2f8fc; --card:#e1eef8; --ink:#0f2a3d; --ink2:#1d3d55; --deep:#173f5c;
}
*{margin:0;padding:0;box-sizing:border-box}
html,body{height:100%}
body{
  font-family:"Lexend",system-ui,sans-serif; -webkit-font-smoothing:antialiased;
  background:radial-gradient(120% 90% at 50% -10%, #2f5a7b 0%, #224d6c 45%, #1b4361 100%);
  color:var(--white); overflow:hidden;
}
button{font:inherit;background:none;border:0;color:inherit;cursor:pointer}
button:focus-visible{outline:2px solid #fff;outline-offset:3px}
svg{display:block}
.pre [data-r]{opacity:0}
.mark{font-family:"Michroma",sans-serif;font-weight:400;line-height:1}

/* ---------- App frame ---------- */
.app{height:100vh;padding:calc(26 * var(--u)) calc(28 * var(--u));display:grid;grid-template-rows:auto 1fr;gap:calc(16 * var(--u))}
.main{display:grid;grid-template-columns:47.6fr 52.4fr;gap:calc(14 * var(--u));min-height:0}
.main>*{min-height:0}
.left{display:grid;grid-template-rows:42.3fr 57.7fr;gap:calc(10 * var(--u));min-height:0}
.left>*{min-height:0}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:calc(10 * var(--u));min-height:0}
.duo>*{min-height:0}

/* ---------- Top bar ---------- */
.tbar{display:flex;align-items:center;gap:calc(12 * var(--u))}
.logo{width:calc(56 * var(--u));height:calc(56 * var(--u));border-radius:50%;background:var(--deep);box-shadow:0 0 0 calc(4 * var(--u)) rgba(255,255,255,.14);display:grid;place-items:center;flex:none}
.logo svg{width:calc(20 * var(--u));height:calc(20 * var(--u))}
.navp{height:calc(52 * var(--u));padding:0 calc(32 * var(--u));border-radius:calc(26 * var(--u));background:rgba(255,255,255,.12);font-size:calc(18 * var(--u));letter-spacing:.02em;display:flex;align-items:center;gap:calc(10 * var(--u));flex:none;transition:background .25s}
.navp:hover{background:rgba(255,255,255,.22)}
.navp.shop{padding-right:calc(8 * var(--u))}
.shop-arrow{width:calc(38 * var(--u));height:calc(38 * var(--u));border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center;flex:none}
.shop-arrow svg{width:calc(17 * var(--u));height:calc(17 * var(--u))}
.spacer{flex:1}
.ic{width:calc(56 * var(--u));height:calc(56 * var(--u));border-radius:50%;background:rgba(14,46,70,.55);box-shadow:inset 0 0 0 calc(4 * var(--u)) rgba(255,255,255,.13);display:grid;place-items:center;position:relative;flex:none;transition:background .25s}
.ic svg{width:calc(21 * var(--u));height:calc(21 * var(--u))}
.ic.me{background:#e8f2f9;box-shadow:0 0 0 calc(4 * var(--u)) rgba(255,255,255,.18)}
.ic.me:hover{background:#fff}
#badge{position:absolute;right:calc(-3 * var(--u));top:calc(-3 * var(--u));min-width:calc(18 * var(--u));height:calc(18 * var(--u));padding:0 calc(5 * var(--u));border-radius:calc(9 * var(--u));background:#eef3f9;color:#194560;font-size:calc(11 * var(--u));font-weight:600;line-height:1;display:grid;place-items:center;box-shadow:0 2px 6px rgba(10,30,50,.3);opacity:0;transform:scale(.4);transition:opacity .25s,transform .35s cubic-bezier(.34,1.56,.64,1);pointer-events:none}
#badge.show{opacity:1;transform:scale(1)}

/* ---------- Brand card ---------- */
.card{background:var(--card);border-radius:calc(34 * var(--u));box-shadow:inset 0 0 0 1px rgba(255,255,255,.7);color:var(--ink);position:relative;overflow:hidden;min-height:0}
.wordmark{position:absolute;left:calc(36 * var(--u));top:calc(34 * var(--u));font-size:calc(88 * var(--u));letter-spacing:.14em;color:#1d4766}
.aboutbtn{position:absolute;right:calc(30 * var(--u));top:calc(34 * var(--u));display:flex;align-items:center}
.about-pill{height:calc(46 * var(--u));border-radius:calc(23 * var(--u));background:var(--deep);color:#eef5fb;font-size:calc(16 * var(--u));padding:0 calc(32 * var(--u)) 0 calc(20 * var(--u));display:flex;align-items:center}
.about-plus{width:calc(46 * var(--u));height:calc(46 * var(--u));border-radius:50%;background:var(--deep);box-shadow:0 0 0 calc(3 * var(--u)) var(--card);margin-left:calc(-14 * var(--u));display:grid;place-items:center;color:#fff;flex:none}
.about-plus svg{width:calc(16 * var(--u));height:calc(16 * var(--u))}
.metas{position:absolute;left:calc(36 * var(--u));right:calc(30 * var(--u));bottom:calc(30 * var(--u));display:flex;align-items:stretch;gap:calc(18 * var(--u))}
.metas .globe{align-self:center;flex:none}
.globe svg{width:calc(28 * var(--u));height:calc(28 * var(--u))}
.meta{font-size:calc(16 * var(--u));line-height:calc(20 * var(--u));color:var(--ink2);align-self:center}
.meta-divider{width:1px;background:#9db3c4;margin:0 calc(14 * var(--u));flex:none}

/* ---------- Small cards ---------- */
.card.sm h3{position:absolute;left:calc(36 * var(--u));top:calc(26 * var(--u));font-size:calc(21 * var(--u));font-weight:500;color:var(--ink2);z-index:3}
.ph{position:absolute;left:calc(10 * var(--u));right:calc(10 * var(--u));top:calc(64 * var(--u));bottom:calc(10 * var(--u));border-radius:calc(28 * var(--u));overflow:hidden;background:#cfe0ee}
.ph img,.ph video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:52% 40%}
.ph video{opacity:0}
#vidA{z-index:2}
#vidB{z-index:1}
#bootImg{object-position:58% 60%}
.plusbtn{position:absolute;right:calc(28 * var(--u));bottom:calc(25 * var(--u));width:calc(50 * var(--u));height:calc(50 * var(--u));border-radius:50%;background:#2e6390;color:#fff;display:grid;place-items:center;z-index:4;transition:background .25s,transform .25s}
.plusbtn:hover{background:#245278;transform:scale(1.06)}
.plusbtn svg{width:calc(17 * var(--u));height:calc(17 * var(--u))}

/* ---------- Product panel ---------- */
.prod{position:relative;border-radius:calc(38 * var(--u));background:linear-gradient(180deg,#36607f 0%,#2a5574 55%,#24506f 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07);overflow:hidden;cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none;min-height:0}
.prod.grabbing{cursor:grabbing}
#turn{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .8s cubic-bezier(.22,.61,.36,1)}
#turn.ready{opacity:1}
.load3d{position:absolute;left:49%;top:47%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:calc(10 * var(--u));z-index:3;transition:opacity .5s}
.load3d.done{opacity:0;pointer-events:none}
.load3d svg{width:calc(44 * var(--u));height:calc(44 * var(--u));transform:rotate(-90deg)}
.loadpct{font-size:calc(12 * var(--u));letter-spacing:.08em;color:rgba(235,244,250,.8)}
.info{position:absolute;left:calc(30 * var(--u));top:37%;z-index:2;display:flex;flex-direction:column;align-items:flex-start}
.newin{order:1;height:calc(29 * var(--u));padding:0 calc(12 * var(--u));border-radius:calc(15 * var(--u));border:1px solid rgba(255,255,255,.75);font-size:calc(13.5 * var(--u));font-weight:500;letter-spacing:.02em;display:flex;align-items:center}
.prod h1.mark{order:2;font-size:calc(64 * var(--u));margin-top:calc(14 * var(--u));color:#f2f8fc}
.subname{order:3;font-size:calc(20 * var(--u));margin-top:calc(12 * var(--u));color:#e5eff7}
.kstag{order:4;margin-top:calc(10 * var(--u));font-size:calc(11 * var(--u));letter-spacing:.18em;color:rgba(235,244,250,.85);text-transform:uppercase}
.chips{display:flex;gap:calc(8 * var(--u));margin-top:calc(16 * var(--u));order:5}
.chip{width:calc(36 * var(--u));height:calc(36 * var(--u));border-radius:50%;border:1px solid rgba(255,255,255,.7);font-size:calc(14 * var(--u));display:grid;place-items:center;color:var(--white);transition:background .25s,color .25s}
.chip:hover{background:rgba(255,255,255,.14)}
.chip.on{background:#eef3f9;color:#194560}
.arrows{position:absolute;left:calc(30 * var(--u));bottom:calc(28 * var(--u));display:flex;gap:calc(4 * var(--u));z-index:2}
.arrowbtn{width:calc(56 * var(--u));height:calc(48 * var(--u));border-radius:calc(24 * var(--u));background:rgba(120,160,190,.38);display:grid;place-items:center;transition:background .25s}
.arrowbtn:hover{background:rgba(255,255,255,.22)}
.arrowbtn svg{width:calc(18 * var(--u));height:calc(18 * var(--u))}
.strip{position:absolute;right:calc(18 * var(--u));top:calc(2 * var(--u));width:calc(108 * var(--u));padding:calc(12 * var(--u)) calc(10 * var(--u)) calc(44 * var(--u));border-radius:calc(54 * var(--u));background:rgba(150,180,204,.30);display:flex;flex-direction:column;gap:calc(14 * var(--u));z-index:2}
.th{width:calc(88 * var(--u));height:calc(134 * var(--u));border-radius:calc(44 * var(--u));border:1.5px solid rgba(235,244,250,.75);background:transparent;overflow:hidden;display:block;padding:0;transition:background .45s cubic-bezier(.22,.61,.36,1),border-color .45s}
.th:hover{background:rgba(255,255,255,.12)}
.th.on{background:#e9f2f9;border-color:#e9f2f9}
.th img{width:100%;height:100%;object-fit:contain;display:block}
.th img:not([src]){opacity:0}
.strip-dot{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(14 * var(--u));width:calc(16 * var(--u));height:calc(16 * var(--u));border-radius:50%;background:var(--deep);box-shadow:0 0 0 calc(4 * var(--u)) rgba(255,255,255,.35)}
.bigplus{position:absolute;right:calc(22 * var(--u));bottom:calc(22 * var(--u));width:calc(92 * var(--u));height:calc(92 * var(--u));border-radius:50%;border:1.5px solid rgba(235,244,250,.6);display:grid;place-items:center;z-index:2;transition:background .25s;color:#fff}
.bigplus:hover{background:rgba(255,255,255,.1)}
.bigplus svg{width:calc(24 * var(--u));height:calc(24 * var(--u))}
.fly{position:fixed;z-index:50;pointer-events:none}
.fly-x,.fly-y,.fly-s{width:100%;height:100%}
.fly img{width:100%;height:100%;display:block;filter:drop-shadow(0 10px 18px rgba(8,28,45,.35))}

/* ---------- Stacked layout (prompt section 10) ---------- */
@media (max-width:820px),(max-aspect-ratio:4/5){
  :root{--u:min(100vw / 700, 0.92px)}
  body{overflow:auto}
  .app{height:auto;padding:14px;max-width:640px;margin:0 auto;gap:12px}
  .main{display:flex;flex-direction:column;gap:10px}
  .left{display:grid;grid-template-rows:auto auto;gap:10px}
  .prod{order:-1;height:min(118vw,600px);flex:none}
  .info{top:calc(22 * var(--u))}
  .card.brand{height:230px}
  .wordmark{font-size:66px}
  .card.sm{height:300px}
  .meta{font-size:max(11.5px, calc(15 * var(--u)))}
  .card.sm h3{font-size:max(13px, calc(19 * var(--u)))}
  .newin{font-size:max(11px, calc(13.5 * var(--u)))}
  .about-pill{font-size:max(12px, calc(16 * var(--u)))}
  .navp{font-size:max(12px, calc(18 * var(--u)))}
  .chip{width:max(30px, calc(36 * var(--u)));height:max(30px, calc(36 * var(--u)))}
  .load3d{left:50%;top:60%}
}
@media (max-width:480px){
  .app{padding:10px}
  .tbar{gap:4px}
  .navp{height:36px;padding:0 10px}
  .navp.shop{padding-right:3px}
  .shop-arrow{width:28px;height:28px}
  .shop-arrow svg{width:15px;height:15px}
  .logo,.ic{width:36px;height:36px}
  .logo svg,.ic svg{width:15px;height:15px}
  .prod h1.mark{font-size:44px}
  .subname{font-size:15px}
}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{transition:none !important;animation:none !important}
}
</style>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}<\/script>
<style id="ks-unify">.tbar .logo,.tbar .navp,.tbar .ic:not(#cartBtn),.aboutbtn{display:none!important}</style>
<style id="ks-nocart">#cartBtn,.tbar{display:none!important}.main{grid-row:2!important}</style>
</head>
<body class="pre">
<div class="app">

  <header class="tbar">
    <div class="logo" aria-hidden="true">
      <svg viewBox="0 0 16 16"><path d="M8 0c.6 4.4 3.6 7.4 8 8-4.4.6-7.4 3.6-8 8-.6-4.4-3.6-7.4-8-8 4.4-.6 7.4-3.6 8-8z" fill="#f4f9fd"/></svg>
    </div>
    <button class="navp" data-r type="button">About</button>
    <button class="navp" data-r type="button">Guides</button>
    <div class="spacer"></div>
    <button class="navp shop" data-r type="button">Shop
      <span class="shop-arrow"><svg viewBox="0 0 14 14" fill="none" stroke="#f4f9fd" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7h10M8 3l4 4-4 4"/></svg></span>
    </button>
    <div class="spacer"></div>
    <button class="ic" type="button" aria-label="Search">
      <svg viewBox="0 0 21 21" fill="none" stroke="#f4f9fd" stroke-width="1.6" stroke-linecap="round"><circle cx="9" cy="9" r="5.5"/><path d="M13.2 13.2L18 18"/></svg>
    </button>
    <button class="ic" id="cartBtn" type="button" aria-label="Bag">
      <svg viewBox="0 0 21 21" fill="none" stroke="#f4f9fd" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 2.5h2.2l1.8 9h8.3l1.7-6.5H5"/><circle cx="7.5" cy="17.5" r="1" fill="#f4f9fd" stroke="none"/><circle cx="14.5" cy="17.5" r="1" fill="#f4f9fd" stroke="none"/></svg>
      <span id="badge" aria-label="Items in bag">0</span>
    </button>
    <button class="ic me" type="button" aria-label="Account">
      <svg viewBox="0 0 21 21" fill="none" stroke="#0f2a3d" stroke-width="1.6" stroke-linecap="round"><circle cx="10.5" cy="8" r="3.3"/><path d="M3.5 18.5c1.4-3 4-4.5 7-4.5s5.6 1.5 7 4.5"/></svg>
    </button>
  </header>

  <main class="main">
    <div class="left">
      <section class="card brand">
        <div class="wordmark mark" data-r>N07</div>
        <button class="aboutbtn" data-r type="button">
          <span class="about-pill">About N07</span>
          <span class="about-plus"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M8 2v12M2 8h12"/></svg></span>
        </button>
        <div class="metas">
          <span class="globe" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none" stroke="#1d3d55" stroke-width="1.2"><circle cx="14" cy="14" r="11"/><ellipse cx="14" cy="14" rx="4.2" ry="11"/><path d="M3.5 10.5h21M3.5 17.5h21"/></svg>
          </span>
          <p class="meta" data-r>N07 Marketplace<br>ONLY TOP MAKERS</p>
          <span class="meta-divider" aria-hidden="true"></span>
          <p class="meta" data-r>Alpine and expedition apparel<br>F/W COLLECTION</p>
        </div>
      </section>

      <div class="duo">
        <section class="card sm">
          <h3 data-r>New collection</h3>
          <div class="ph">
            <img alt="Snowy alpine peaks above a sea of cloud at dawn" src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261205_055846_189be2e6-bd8c-4467-99a3-a20b0ab8909d.png&w=1400&q=85">
            <video id="vidA" muted playsinline preload="auto" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_065613_7a896c49-909b-4ef1-ab8e-2ceb6b7f04e8.mp4"></video>
            <video id="vidB" muted playsinline preload="auto" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_065613_7a896c49-909b-4ef1-ab8e-2ceb6b7f04e8.mp4"></video>
          </div>
          <button class="plusbtn" type="button" aria-label="Add new collection piece to bag" data-plus>
            <svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M8 2v12M2 8h12"/></svg>
          </button>
        </section>

        <section class="card sm">
          <h3 data-r>Future by Rime</h3>
          <div class="ph">
            <img id="bootImg" alt="Pale grey white strapped winter boot standing in powder snow" src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261205_055849_f51647cb-053d-49f2-bdb0-011c02abff11.png&w=800&q=85">
          </div>
          <button class="plusbtn" type="button" aria-label="Add Future by Rime boot to bag" data-plus>
            <svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M8 2v12M2 8h12"/></svg>
          </button>
        </section>
      </div>
    </div>

    <section class="prod" id="prod" aria-label="Arctic Summit parka, 3D turntable">
      <canvas id="turn"></canvas>
      <div class="load3d" id="load3d">
        <svg viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="19" stroke="rgba(255,255,255,.18)" stroke-width="2.5"/>
          <circle id="loadArc" cx="22" cy="22" r="19" stroke="#eef3f9" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="119.4" stroke-dashoffset="119.4"/>
        </svg>
        <div class="loadpct" id="loadPct">0%</div>
      </div>
      <div class="info">
        <span class="newin" data-r>NEW IN</span>
        <h1 class="mark" data-r>Parka</h1>
        <p class="subname" data-r>Arctic Summit</p>
        <div class="chips">
          <button class="chip on" type="button" data-r aria-pressed="true" aria-label="Size M">M</button>
          <button class="chip" type="button" data-r aria-pressed="false" aria-label="Size L">L</button>
        </div>
        <p class="kstag" data-r>Adults 18+</p>
      </div>
      <div class="arrows">
        <button class="arrowbtn" id="prevBtn" type="button" aria-label="Previous view">
          <svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8H2M6 4L2 8l4 4"/></svg>
        </button>
        <button class="arrowbtn" id="nextBtn" type="button" aria-label="Next view">
          <svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h12M10 4l4 4-4 4"/></svg>
        </button>
      </div>
      <div class="strip">
        <button class="th on" id="thBtn1" type="button" aria-label="Front view"><img id="th1" alt="Parka front"></button>
        <button class="th" id="thBtn2" type="button" aria-label="Back view"><img id="th2" alt="Parka back"></button>
        <span class="strip-dot" aria-hidden="true"></span>
      </div>
      <button class="bigplus" id="bigplus" type="button" aria-label="Add to bag">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M12 3v18M3 12h18"/></svg>
      </button>
    </section>
  </main>
</div>
<script type="module">
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const STILL = new URLSearchParams(location.search).has("still");
const STATIC_MODE = REDUCED || STILL;
const mqStacked = matchMedia("(max-width:820px), (max-aspect-ratio:4/5)");

/* ================= ENTRANCE (prompt section 9) ================= */
if (STATIC_MODE){
  document.body.classList.remove("pre");
} else {
  const els = $$("[data-r]");
  const failsafe = new Promise(r => setTimeout(r, 1800));
  Promise.race([document.fonts.ready, failsafe]).then(() => {
    els.forEach((el, i) => {
      el.animate([
        { opacity: 0, transform: "translateY(10px)", filter: "blur(4px)" },
        { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }
      ], { duration: 1000, delay: 120 + i * 45, easing: "cubic-bezier(.22,.61,.36,1)", fill: "backwards" });
    });
    document.body.classList.remove("pre");
  });
}

/* ================= SIZE CHIPS ================= */
$$(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    $$(".chip").forEach(c => { c.classList.toggle("on", c === chip); c.setAttribute("aria-pressed", String(c === chip)); });
  });
});

/* ================= NEW COLLECTION VIDEO LOOP (prompt section 8) ================= */
const vidA = $("#vidA"), vidB = $("#vidB");
let topVid = vidA, otherVid = vidB, swapReadyAt = 0, swapping = false;
function vidPlay(v){ const p = v.play(); if (p && p.catch) p.catch(() => {}); }
if (!STATIC_MODE){
  vidA.addEventListener("playing", () => { if (topVid === vidA) vidA.style.opacity = "1"; });
  vidB.addEventListener("playing", () => { if (topVid === vidB) vidB.style.opacity = "1"; });
  vidPlay(vidA);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden){ vidA.pause(); vidB.pause(); }
    else if (!STATIC_MODE) vidPlay(topVid);
  });
}
function videoTick(now){
  if (STATIC_MODE || swapping || now < swapReadyAt) return;
  if (!topVid.duration || document.hidden) return;
  if (topVid.currentTime >= topVid.duration - 0.95){
    swapping = true;
    otherVid.currentTime = 0;
    otherVid.style.zIndex = "1";
    otherVid.style.opacity = "1";
    otherVid.style.transition = "none";
    vidPlay(otherVid);
    topVid.style.zIndex = "2";
    const fade = topVid.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: "linear", fill: "forwards" });
    const old = topVid;
    fade.finished.then(() => {
      old.style.opacity = "0";
      old.style.zIndex = "0";
      old.pause();
      fade.cancel();
    }).catch(() => {});
    const tmp = topVid; topVid = otherVid; otherVid = tmp;
    swapReadyAt = now + 960;
    swapping = false;
  }
}

/* ================= 3D PARKA (prompt sections 4-6) ================= */
const GLB = "parka.glb";
const prod = $("#prod"), canvas = $("#turn");
const loadArc = $("#loadArc"), loadPct = $("#loadPct"), load3d = $("#load3d");
const thBtn1 = $("#thBtn1"), thBtn2 = $("#thBtn2");
let renderer = null, scene = null, camera = null, pivot = null, fitH = 1, modelReady = false;
let angle = 0, vel = 0, target = null, resumeAt = performance.now() + 2600, drag = null, dragging = false;
const PERIOD = 3.3, SPIN = Math.PI * 2 / PERIOD, IDLE = 2600;
function hold(){ resumeAt = performance.now() + IDLE; }

function fitModel(){
  if (!renderer || !pivot || !fitH) return;
  const w = prod.clientWidth, h = prod.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  const aspect = w / h;
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
  const vh = 2 * Math.tan(THREE.MathUtils.degToRad(12)) * 10;
  const stacked = mqStacked.matches;
  const frac = stacked ? 0.66 : 0.79, cx = stacked ? 0.5 : 0.49, cy = stacked ? 0.6 : 0.47;
  pivot.scale.setScalar(vh * frac / fitH);
  pivot.position.set((cx - 0.5) * vh * aspect, (0.5 - cy) * vh, 0);
}

function renderThumbs(){
  try {
    const tr = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    tr.outputColorSpace = THREE.SRGBColorSpace;
    tr.toneMapping = THREE.ACESFilmicToneMapping;
    tr.toneMappingExposure = 1.05;
    tr.setPixelRatio(1);
    tr.setSize(176, 268, false);
    const pm = new THREE.PMREMGenerator(tr);
    const envT = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    const oldEnv = scene.environment;
    scene.environment = envT;
    const tc = new THREE.PerspectiveCamera(24, 176 / 268, 0.1, 100);
    tc.position.set(0, 0, (fitH * 0.72) / Math.tan(THREE.MathUtils.degToRad(12)));
    tc.lookAt(0, 0, 0);
    const oldScale = pivot.scale.clone(), oldPos = pivot.position.clone(), oldRot = pivot.rotation.y;
    pivot.scale.set(1, 1, 1); pivot.position.set(0, 0, 0);
    pivot.rotation.y = 0; tr.render(scene, tc); $("#th1").src = tr.domElement.toDataURL("image/png");
    pivot.rotation.y = Math.PI; tr.render(scene, tc); $("#th2").src = tr.domElement.toDataURL("image/png");
    pivot.scale.copy(oldScale); pivot.position.copy(oldPos); pivot.rotation.y = oldRot;
    scene.environment = oldEnv;
    envT.dispose(); pm.dispose(); tr.dispose();
    if (tr.forceContextLoss) tr.forceContextLoss();
  } catch (e) { /* thumbnails stay empty; main turntable still works */ }
}

try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new THREE.HemisphereLight(0xe8f2ff, 0x1a3a55, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(2, 3, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xbfd8ff, 0.9); rim.position.set(-3, 2, -3); scene.add(rim);
  camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);
  camera.position.set(0, 0, 10);
  pivot = new THREE.Group();
  scene.add(pivot);
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  loader.load(GLB,
    gltf => {
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const centre = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      fitH = size.y || 1;
      model.position.sub(centre);
      model.traverse(o => { if (o.isMesh && o.material) o.material.envMapIntensity = 0.9; });
      pivot.add(model);
      modelReady = true;
      fitModel();
      renderThumbs();
      canvas.classList.add("ready");
      load3d.classList.add("done");
    },
    ev => {
      if (ev && ev.total){
        const p = Math.min(1, ev.loaded / ev.total);
        loadArc.style.strokeDashoffset = (119.4 * (1 - p)).toFixed(1);
        loadPct.textContent = Math.round(p * 100) + "%";
      }
    },
    () => { loadPct.textContent = "3D unavailable"; }
  );
} catch (e) {
  loadPct.textContent = "3D unavailable";
}
new ResizeObserver(() => fitModel()).observe(prod);
fitModel();

/* ================= ONE rAF LOOP (prompt section 6) ================= */
let lastNow = performance.now();
function loop(now){
  requestAnimationFrame(loop);
  const dt = Math.min(0.12, Math.max(0.0001, (now - lastNow) / 1000));
  lastNow = now;
  videoTick(now);
  if (!modelReady || !renderer) return;
  if (dragging){
    /* pointer already set angle directly */
  } else if (target !== null){
    angle += (target - angle) * (1 - Math.exp(-5.5 * dt));
    if (Math.abs(target - angle) < 0.002){ angle = target; target = null; }
  } else if (Math.abs(vel) > 0.02){
    angle += vel * dt;
    vel *= Math.exp(-2.6 * dt);
  } else if (!STATIC_MODE && now > resumeAt){
    angle += SPIN * dt * Math.min(1, (now - resumeAt) / 900);
  }
  pivot.rotation.y = angle;
  renderer.render(scene, camera);
  const front = Math.cos(angle) >= 0;
  thBtn1.classList.toggle("on", front);
  thBtn2.classList.toggle("on", !front);
}
requestAnimationFrame(loop);

/* ================= DRAG (prompt section 6) ================= */
prod.addEventListener("pointerdown", e => {
  if (e.target.closest("button")) return;
  if (e.pointerType === "mouse" && e.button !== 0) return;
  target = null; vel = 0; hold();
  drag = { id: e.pointerId, type: e.pointerType, x0: e.clientX, y0: e.clientY, lastX: e.clientX, lastT: performance.now(), started: e.pointerType === "mouse", abandoned: false };
  if (e.pointerType === "mouse"){
    dragging = true;
    prod.classList.add("grabbing");
    try { prod.setPointerCapture(e.pointerId); } catch (err) {}
  }
});
prod.addEventListener("pointermove", e => {
  if (!drag || e.pointerId !== drag.id) return;
  const now = performance.now();
  if (!drag.started && !drag.abandoned){
    const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    if (Math.abs(dy) >= Math.abs(dx)){ drag.abandoned = true; drag = null; return; }
    drag.started = true;
    dragging = true;
    prod.classList.add("grabbing");
    try { prod.setPointerCapture(e.pointerId); } catch (err) {}
  }
  if (drag && drag.started){
    const da = (e.clientX - drag.lastX) * 0.011;
    angle += da;
    const dt = (now - drag.lastT) / 1000;
    if (dt > 0.001) vel = vel * 0.4 + (da / dt) * 0.6;
    drag.lastX = e.clientX;
    drag.lastT = now;
  }
});
function endDrag(e){
  if (!drag || e.pointerId !== drag.id) return;
  const wasDragging = dragging;
  if (wasDragging && performance.now() - drag.lastT > 90) vel = 0;
  drag = null;
  dragging = false;
  prod.classList.remove("grabbing");
  try { prod.releasePointerCapture(e.pointerId); } catch (err) {}
  hold();
}
prod.addEventListener("pointerup", endDrag);
prod.addEventListener("pointercancel", endDrag);

/* ================= WHEEL (desktop layout only) ================= */
prod.addEventListener("wheel", e => {
  if (mqStacked.matches) return;
  e.preventDefault();
  target = null;
  let d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  if (e.deltaMode === 1) d *= 16;
  vel = Math.max(-14, Math.min(14, vel + d * 0.02));
  hold();
}, { passive: false });

/* ================= THUMBNAILS + ARROWS ================= */
function glideTo(base){
  target = base + Math.round((angle - base) / (Math.PI * 2)) * Math.PI * 2;
  vel = 0; hold();
}
thBtn1.addEventListener("click", () => { glideTo(0); });
thBtn2.addEventListener("click", () => { glideTo(Math.PI); });
$("#nextBtn").addEventListener("click", () => {
  const base = target !== null ? target : Math.round(angle / Math.PI) * Math.PI;
  target = Math.round(base / Math.PI) * Math.PI + Math.PI;
  vel = 0; hold();
});
$("#prevBtn").addEventListener("click", () => {
  const base = target !== null ? target : Math.round(angle / Math.PI) * Math.PI;
  target = Math.round(base / Math.PI) * Math.PI - Math.PI;
  vel = 0; hold();
});

/* ================= ADD TO BAG: THE PARKA FLIES (prompt section 7) ================= */
const cartBtn = $("#cartBtn"), badge = $("#badge"), bigplus = $("#bigplus");
let bagCount = 0;
function bumpCount(){
  bagCount++;
  badge.textContent = bagCount;
  badge.classList.add("show");
  if (STATIC_MODE) return;
  cartBtn.animate([
    { transform: "scale(1)" }, { transform: "scale(1.22)", offset: 0.35 },
    { transform: "scale(.94)", offset: 0.7 }, { transform: "scale(1)" }
  ], { duration: 520, easing: "ease-out" });
  badge.animate([
    { transform: "scale(1)" }, { transform: "scale(1.35)", offset: 0.5 }, { transform: "scale(1)" }
  ], { duration: 420, delay: 60, easing: "ease-out", fill: "backwards" });
}
function parkaRect(){
  const box = new THREE.Box3().setFromObject(pivot);
  const cw = canvas.clientWidth, ch = canvas.clientHeight;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const v = new THREE.Vector3();
  for (let i = 0; i < 8; i++){
    v.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z);
    v.project(camera);
    const sx = (v.x * 0.5 + 0.5) * cw, sy = (-v.y * 0.5 + 0.5) * ch;
    x0 = Math.min(x0, sx); y0 = Math.min(y0, sy); x1 = Math.max(x1, sx); y1 = Math.max(y1, sy);
  }
  x0 = Math.max(0, x0); y0 = Math.max(0, y0); x1 = Math.min(cw, x1); y1 = Math.min(ch, y1);
  return { x: x0, y: y0, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0) };
}
bigplus.addEventListener("click", () => {
  if (!STATIC_MODE){
    bigplus.animate([
      { transform: "scale(1)" }, { transform: "scale(.86)", offset: 0.4 }, { transform: "scale(1)" }
    ], { duration: 380, easing: "cubic-bezier(.34,1.56,.64,1)" });
  }
  hold();
  if (STATIC_MODE || !modelReady || !renderer){ bumpCount(); return; }
  renderer.render(scene, camera);
  const r = parkaRect();
  const dsr = canvas.width / Math.max(1, canvas.clientWidth);
  const snap = document.createElement("canvas");
  snap.width = Math.max(1, Math.round(r.w * dsr)); snap.height = Math.max(1, Math.round(r.h * dsr));
  snap.getContext("2d").drawImage(canvas, r.x * dsr, r.y * dsr, r.w * dsr, r.h * dsr, 0, 0, snap.width, snap.height);
  const img = new Image();
  img.src = snap.toDataURL();
  const cr = canvas.getBoundingClientRect();
  const left = cr.left + r.x, top = cr.top + r.y;
  const fly = document.createElement("div");
  fly.className = "fly";
  fly.style.left = left + "px"; fly.style.top = top + "px";
  fly.style.width = r.w + "px"; fly.style.height = r.h + "px";
  const fx = document.createElement("div"); fx.className = "fly-x";
  const fy = document.createElement("div"); fy.className = "fly-y";
  const fs = document.createElement("div"); fs.className = "fly-s";
  fs.appendChild(img); fy.appendChild(fs); fx.appendChild(fy); fly.appendChild(fx);
  document.body.appendChild(fly);
  const cart = cartBtn.getBoundingClientRect();
  const ccx = cart.left + cart.width / 2, ccy = cart.top + cart.height / 2;
  const pcx = left + r.w / 2, pcy = top + r.h / 2;
  const tx = ccx - pcx;
  let ty = ccy - pcy;
  ty = Math.max(ty, 18 - pcy);
  const endS = Math.max(0.04, cart.width * 0.75 / r.h);
  const ax = fx.animate([
    { transform: "translateX(0px)" },
    { transform: "translateX(0px)", offset: 0.3, easing: "cubic-bezier(.5,0,.3,1)" },
    { transform: "translateX(" + tx + "px)" }
  ], { duration: 1150, fill: "forwards" });
  const ay = fy.animate([
    { transform: "translateY(0px)" },
    { transform: "translateY(" + (-0.04 * r.h) + "px)", offset: 0.3, easing: "cubic-bezier(.2,.75,.4,1)" },
    { transform: "translateY(" + ty + "px)" }
  ], { duration: 1150, fill: "forwards" });
  const as = fs.animate([
    { transform: "scale(1)", opacity: 1 },
    { transform: "scale(.42)", offset: 0.3, easing: "cubic-bezier(.45,0,.55,1)" },
    { transform: "scale(" + endS * 1.6 + ")", opacity: 1, offset: 0.86, easing: "ease-out" },
    { transform: "scale(" + endS + ")", opacity: 0 }
  ], { duration: 1150, fill: "forwards" });
  canvas.animate([
    { opacity: 1 }, { opacity: 0.55, offset: 0.25 }, { opacity: 1 }
  ], { duration: 700, easing: "ease-out" });
  Promise.allSettled([ax.finished, ay.finished, as.finished]).then(() => {
    fly.remove();
    bumpCount();
  });
});
/* small-card "+" buttons: simple bump (flight reserved for the parka) */
$$("[data-plus]").forEach(btn => btn.addEventListener("click", bumpCount));
<\/script>
</body>
</html>
`,De=[{id:"home",label:"Home",sel:"#bagcount",title:"King's Style | Night ’26 Shell",html:Nu},{id:"genz",label:"Gen Z",sel:"[data-cart-count]",title:"King's Style | Gen Z · Try the Look Runway",html:Ku},{id:"hina",label:"HINA",sel:"#__ks-none__",title:"King's Style | HINA · Little Wardrobe",html:Hu},{id:"bunto",label:"BUNTO",sel:"#bagcount",title:"King's Style | BUNTO Kids Basics",html:Xu},{id:"teensgirls",label:"Teens Girls",sel:"#__ks-none__",title:"King's Style | Teens Girls · Animated Dress Up",html:Wu},{id:"teensboys",label:"Teens Boys",sel:"#__ks-none__",title:"King's Style | Teens Boys · Animated Dress Up",html:ju},{id:"boyskids",label:"Boys Kids",sel:"#__ks-none__",title:"King's Style | Boys Kids · Animated Dress Up",html:$u},{id:"babyboys",label:"Baby Boys",sel:"#__ks-none__",title:"King's Style | Baby Boys · Animated Dress Up",html:Gu},{id:"aero",label:"Shoes",sel:"#bagBadge",title:"King's Style | Aero Drift · Premium Sneakers",html:Yu},{id:"vestra",label:"VESTRA",sel:"#bagBadge2",title:"King's Style | VESTRA Outerwear",html:Ju},{id:"maison",label:"MAISON",sel:"#__ks-none__",title:"King's Style | Maison Edit · Build Your Look",html:Zu},{id:"okta",label:"OKTA/9",sel:"#count",title:"King's Style | OKTA/9 Spin Product",html:ef},{id:"vellum",label:"VELLUM",sel:"#bagCount",title:"King's Style | VELLUM Turntable Shop",html:nf},{id:"tarrow",label:"TARROW",sel:"#bagBadge",title:"King's Style | TARROW Work ’26 Men",html:tf},{id:"n07",label:"N07 Coat",sel:"#badge",title:"King's Style | N07 Parka · Arctic Summit",html:rf}],af=["Home looks","Gen Z","Maison","VESTRA","Aero Drift","OKTA/9","VELLUM","TARROW","N07 Coat","HINA","BUNTO"],of=["Women · Adults 18+","Men · Adults 18+","Gen Z · Adults 18+","Teens 13-17","Girls · Kids 4-12","Unisex · Kids 4-12","Girls · Baby 0-3","Unisex · Baby 0-3"];function sf({stock:e,setStock:n,onBagAdd:t}){const[r,a]=M.useState({name:"",price:"",sizes:"S, M, L, XL",set:"Maison",audience:"Women · Adults 18+",fabric:"",photo:"",premium:!0}),[i,o]=M.useState(""),[l,s]=M.useState({}),p=M.useRef(null),m=M.useRef(null),h=(c,d)=>a(u=>({...u,[c]:d})),g=c=>{const d=c.target.files&&c.target.files[0];if(!d)return;const u=new FileReader;u.onload=()=>o(String(u.result||"")),u.readAsDataURL(d)},k=c=>{c.preventDefault();const d=r.name.trim(),u=Math.max(0,parseInt(String(r.price).replace(/\D/g,""),10)||0);if(!d||!u)return;const v={id:"u"+Date.now(),name:d,price:u,sizes:r.sizes.split(",").map(E=>E.trim()).filter(Boolean),set:r.set,audience:r.audience,fabric:r.fabric.trim(),photo:i||r.photo.trim(),premium:!!r.premium};n(E=>[...E,v]),a({name:"",price:"",sizes:"S, M, L, XL",set:r.set,audience:r.audience,fabric:"",photo:"",premium:!0}),o(""),p.current&&(p.current.value="")},A=c=>n(d=>d.filter(u=>u.id!==c)),C=()=>{const c=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),d=URL.createObjectURL(c),u=document.createElement("a");u.href=d,u.download="kings-stock.json",document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>URL.revokeObjectURL(d),1e3)},P=c=>{const d=c.target.files&&c.target.files[0];d&&(d.text().then(u=>{try{const v=JSON.parse(u);if(!Array.isArray(v))return;const E=v.filter(w=>w&&w.name).map((w,L)=>({id:w.id||"imp"+Date.now()+"-"+L,name:String(w.name),price:Math.max(0,parseInt(w.price,10)||0),sizes:Array.isArray(w.sizes)?w.sizes.map(String):String(w.sizes||"S, M, L").split(",").map(Q=>Q.trim()).filter(Boolean),set:w.set||"Maison",audience:w.audience||"Women · Adults 18+",fabric:w.fabric||"",photo:w.photo||"",premium:w.premium!==!1}));n(w=>[...w,...E])}catch{}}),c.target.value="")};return f.jsxs("main",{className:"ks-stockpage",children:[f.jsxs("div",{className:"ks-stock-head",children:[f.jsx("h1",{children:"New Stock"}),f.jsx("p",{children:"Add a piece once — photo, name, UGX price, sizes, set and who it is for. It appears below as a shop card and sells into the same unified bag."})]}),f.jsxs("form",{className:"ks-stock-form",onSubmit:k,children:[f.jsxs("label",{children:["Item name",f.jsx("input",{required:!0,value:r.name,onChange:c=>h("name",c.target.value),placeholder:"e.g. Linen Blazer"})]}),f.jsxs("label",{children:["Price (UGX)",f.jsx("input",{required:!0,inputMode:"numeric",value:r.price,onChange:c=>h("price",c.target.value),placeholder:"350000"})]}),f.jsxs("label",{children:["Sizes (comma separated)",f.jsx("input",{value:r.sizes,onChange:c=>h("sizes",c.target.value),placeholder:"S, M, L, XL"})]}),f.jsxs("label",{children:["Set",f.jsx("select",{value:r.set,onChange:c=>h("set",c.target.value),children:af.map(c=>f.jsx("option",{value:c,children:c},c))})]}),f.jsxs("label",{children:["Who it is for",f.jsx("select",{value:r.audience,onChange:c=>h("audience",c.target.value),children:of.map(c=>f.jsx("option",{value:c,children:c},c))})]}),f.jsxs("label",{children:["Fabric / material",f.jsx("input",{value:r.fabric,onChange:c=>h("fabric",c.target.value),placeholder:"e.g. Linen"})]}),f.jsxs("label",{children:["Photo link",f.jsx("input",{value:r.photo,onChange:c=>h("photo",c.target.value),placeholder:"https://… (or upload below)"})]}),f.jsxs("label",{children:["Photo upload",f.jsx("input",{ref:p,type:"file",accept:"image/*",onChange:g})]}),f.jsxs("label",{className:"ks-check",children:[f.jsx("input",{type:"checkbox",checked:r.premium,onChange:c=>h("premium",c.target.checked)})," Premium piece"]}),f.jsxs("div",{className:"ks-form-actions",children:[f.jsx("button",{type:"submit",className:"ks-add-stock",children:"Add to stock"}),f.jsx("button",{type:"button",className:"ks-ghost-btn",onClick:C,children:"Export stock.json"}),f.jsx("button",{type:"button",className:"ks-ghost-btn",onClick:()=>{var c;return(c=m.current)==null?void 0:c.click()},children:"Import stock.json"}),f.jsx("input",{ref:m,type:"file",accept:"application/json,.json",hidden:!0,onChange:P})]})]}),e.length===0?f.jsx("p",{className:"ks-stock-empty",children:"No stock yet — add your first piece above."}):f.jsx("div",{className:"ks-stock-grid",children:e.map(c=>{const d=l[c.id]||c.sizes&&c.sizes[0]||"Standard";return f.jsxs("article",{className:"ks-stock-card",children:[f.jsx("button",{type:"button",className:"ks-stock-del",onClick:()=>A(c.id),"aria-label":`Remove ${c.name} from stock`,children:"×"}),c.photo?f.jsx("img",{className:"ks-stock-img",src:c.photo,alt:c.name}):f.jsx("div",{className:"ks-stock-img ks-thumb-letter",children:c.name.charAt(0)}),f.jsxs("div",{className:"ks-stock-body",children:[f.jsxs("div",{className:"ks-stock-meta",children:[c.audience," · ",c.set]}),f.jsx("h3",{children:c.name}),c.fabric?f.jsx("div",{className:"ks-stock-fabric",children:c.fabric}):null,f.jsxs("div",{className:"ks-stock-row",children:[f.jsx("strong",{children:"UGX "+Math.round(c.price).toLocaleString("en-US")}),c.premium?f.jsx("span",{className:"ks-stock-prem",children:"Premium"}):null]}),f.jsxs("div",{className:"ks-stock-row",children:[f.jsx("select",{"aria-label":`Size for ${c.name}`,value:d,onChange:u=>s(v=>({...v,[c.id]:u.target.value})),children:(c.sizes&&c.sizes.length?c.sizes:["Standard"]).map(u=>f.jsx("option",{value:u,children:u},u))}),f.jsx("button",{type:"button",className:"ks-stock-addbtn",onClick:()=>t({name:c.name,variant:d,price:c.price,section:c.set,thumb:c.photo||""}),children:"Add to bag"})]})]})]},c.id)})})]})}const lf=[{key:"teens",label:"Teens",desc:"Teens Girls + Teens Boys pages. Underserved for now — off until stock and photos are ready."},{key:"kids",label:"Kids",desc:"Boys Kids + Baby Boys pages. Underserved for now — off until stock and photos are ready."}],kr={teens:["teensgirls","teensboys"],kids:["boyskids","babyboys"]},cf=[{name:"Sheet / Excel plug",note:"Paste a sheet link, press Sync, stock flows in. Phase A next."},{name:"Shop plug",note:"Connects an existing online shop and pulls its products on Sync. Phase B."},{name:"Supplier plug",note:"Each maker or supplier gets their own private sending link. Phase C."},{name:"WhatsApp / social plug",note:"Items arrive as messages into a checking pile, then go live after checks. Phase D."}],$s=e=>"UGX "+Math.round(e).toLocaleString("en-US");function df({stock:e,setStock:n,items:t,disabledSections:r,onToggleSection:a}){const i=t.reduce((s,p)=>s+(p.qty||0),0),o=t.reduce((s,p)=>s+(p.price||0)*p.qty,0),l=De.filter(s=>kr.teens.concat(kr.kids).includes(s.id)&&r.has(s.id==="teensgirls"||s.id==="teensboys"?"teens":"kids")).length;return f.jsxs("main",{className:"ks-stockpage ks-admin",children:[f.jsxs("div",{className:"ks-stock-head",children:[f.jsx("h1",{children:"Admin"}),f.jsx("p",{children:"Store management for King’s Style. Sections, stock and connectors — all in one place. Demo data lives on this device."})]}),f.jsxs("div",{className:"ks-admin-stats",children:[f.jsxs("div",{className:"ks-stat",children:[f.jsx("span",{children:"Central stock items"}),f.jsx("strong",{children:e.length})]}),f.jsxs("div",{className:"ks-stat",children:[f.jsx("span",{children:"Bag items now"}),f.jsx("strong",{children:i})]}),f.jsxs("div",{className:"ks-stat",children:[f.jsx("span",{children:"Bag subtotal"}),f.jsx("strong",{children:$s(o)})]}),f.jsxs("div",{className:"ks-stat",children:[f.jsx("span",{children:"Live sections"}),f.jsxs("strong",{children:[De.length-l," / ",De.length]})]})]}),f.jsxs("section",{className:"ks-admin-card",children:[f.jsx("h2",{children:"Sections"}),f.jsx("p",{className:"ks-admin-sub",children:"Teens and Kids gendered pages are merged into one Teens section and one Kids section. Both are underserved today, so they start switched off — switch them on here when stock and photos are ready. HINA and BUNTO stay live below as the kids offering."}),lf.map(s=>{const p=!r.has(s.key);return f.jsxs("div",{className:"ks-admin-row",children:[f.jsxs("div",{children:[f.jsx("div",{className:"ks-admin-rowname",children:s.label}),f.jsx("div",{className:"ks-admin-rowdesc",children:s.desc})]}),f.jsxs("label",{className:"ks-switch",children:[f.jsx("input",{type:"checkbox",checked:p,onChange:m=>a(s.key,m.target.checked),"aria-label":`Show ${s.label} section`}),f.jsx("span",{children:p?"Live":"Off"})]})]},s.key)}),f.jsx("div",{className:"ks-admin-live",children:De.filter(s=>!kr.teens.concat(kr.kids).includes(s.id)).map(s=>f.jsxs("span",{className:"ks-live-pill",children:[s.label," · Live"]},s.id))})]}),f.jsxs("section",{className:"ks-admin-card",children:[f.jsx("h2",{children:"Central stock"}),e.length===0?f.jsxs("p",{className:"ks-admin-sub",children:["No central stock yet. ",f.jsx("button",{type:"button",className:"ks-admin-link",onClick:()=>{location.hash="#/stock"},children:"Add stock"})," — or wait for connectors below."]}):f.jsx("ul",{className:"ks-admin-stock",children:e.map(s=>f.jsxs("li",{children:[f.jsxs("span",{children:[s.name," ",f.jsxs("em",{children:[s.set," · ",s.audience," · ",$s(s.price)]})]}),f.jsx("button",{type:"button",className:"ks-remove",onClick:()=>n(p=>p.filter(m=>m.id!==s.id)),"aria-label":`Remove ${s.name} from stock`,children:"×"})]},s.id))})]}),f.jsxs("section",{className:"ks-admin-card",children:[f.jsx("h2",{children:"Connectors"}),f.jsx("p",{className:"ks-admin-sub",children:"Stock should flow in through plugs, not dashboards. Each plug lands in the same central list above. Manual sync only — one press updates everything."}),cf.map(s=>f.jsxs("div",{className:"ks-admin-row",children:[f.jsxs("div",{children:[f.jsx("div",{className:"ks-admin-rowname",children:s.name}),f.jsx("div",{className:"ks-admin-rowdesc",children:s.note})]}),f.jsx("span",{className:"ks-status-pill",children:"Planned"})]},s.name))]})]})}const pd="ks-unified-bag-items-v2";function pf(){try{const e=JSON.parse(localStorage.getItem(pd)||"[]");return Array.isArray(e)?e.filter(n=>n&&n.name&&n.qty>0).slice(0,200):[]}catch{return[]}}const Ga=e=>"UGX "+Math.round(e).toLocaleString("en-US"),Ya=555e3,Gs=(e,n)=>typeof e=="string"&&n?e.replace(/(-?\d+(?:\.\d+)?)px/g,(t,r)=>Math.round(parseFloat(r)*n)+"px"):e,ud=new Set(De.map(e=>e.id)),Pr={teens:{label:"Teens",pages:["teensgirls","teensboys"],primary:"teensgirls"},kids:{label:"Kids",pages:["boyskids","babyboys"],primary:"boyskids"}},Ki={};Object.entries(Pr).forEach(([e,n])=>n.pages.forEach(t=>{Ki[t]=e}));const fd="ks-admin-disabled-sections";function uf(){try{const e=JSON.parse(localStorage.getItem(fd)||"null");if(Array.isArray(e))return new Set(e)}catch{}return new Set(["teens","kids"])}function Ys(){const e=(location.hash||"").replace(/^#\/?/,"").split(/[?#]/)[0];return e==="stock"||e==="admin"||ud.has(e)?e:"genz"}const gd="ks-stock-v1";function ff(){try{const e=JSON.parse(localStorage.getItem(gd)||"[]");return Array.isArray(e)?e.filter(n=>n&&n.name):[]}catch{return[]}}function gf(e){return`<script>
(function(){
  var SEL = ${JSON.stringify(e.sel)};
  var CURRENT = ${JSON.stringify(e.id)};
  function els(){ try { return document.querySelectorAll(SEL); } catch(e){ return []; } }
  function total(){
    var best = 0;
    els().forEach(function(el){
      var n = parseInt((el.textContent || "").replace(/\\D/g, ""), 10);
      if (!isNaN(n) && n > best) best = n;
    });
    return best;
  }
  /* Bag sync v3: only REAL page changes move the shared total.
     - "list" pages repaint the badge from their own list/count variable.
     - "ui" pages (VESTRA pill) read the count back from the badge itself.
     Our own writes are flagged and ignored via MutationObserver, with a
     polling backstop for replaced elements. */
  var MODE = ${JSON.stringify(e.id==="vestra"?"ui":"list")};
  var lastOwn = total();
  var syncedValue = null;
  var ourWrite = false;
  function setCountText(el, v){
    var txt = el.textContent || "";
    if (/^\\s*\\d+\\s*$/.test(txt) && el.children.length === 0){
      el.textContent = String(v);
    } else if (/\\d+/.test(txt)){
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())){
        if (/\\d+/.test(node.nodeValue)){ node.nodeValue = node.nodeValue.replace(/\\d+/, String(v)); break; }
      }
    }
  }
  function applySet(v){
    ourWrite = true;
    setTimeout(function(){ ourWrite = false; }, 0);
    syncedValue = v;
    els().forEach(function(el){ setCountText(el, v); });
    if (MODE === "ui") lastOwn = v;
  }
  function onOwnChange(){
    var v = total();
    if (v === lastOwn) return;
    lastOwn = v;
    syncedValue = null;
  }
  var mo = new MutationObserver(function(){
    if (ourWrite){ ourWrite = false; return; }
    onOwnChange();
  });
  els().forEach(function(el){ mo.observe(el, { childList: true, characterData: true, subtree: true }); });
  setInterval(function(){
    if (ourWrite) return;
    var v = total();
    if (v === syncedValue || v === lastOwn) return;
    onOwnChange();
  }, 300);
  addEventListener("message", function(e){
    var d = e.data || {};
    if (d.type === "ks-bag-set") applySet(parseInt(d.value, 10) || 0);
  });
  /* Item harvesters: report REAL bag items per page (name/variant/price). */
  function postItem(action, item){
    try { item.section = ${JSON.stringify(e.label)}; parent.postMessage({ type: "ks-bag-item", action: action, item: item }, "*"); } catch(e){}
  }
  function capBg(el){
    if (!el) return null;
    try {
      var cv = el.querySelector ? el.querySelector("canvas") : null;
      if (cv) return { thumb: cv.toDataURL() };
      var im = el.querySelector ? el.querySelector("img") : null;
      if (im && im.src) return { thumb: im.src };
      var tgt = el, cs = getComputedStyle(el);
      if (cs.backgroundImage === "none" && el.firstElementChild){ tgt = el.firstElementChild; cs = getComputedStyle(tgt); }
      if (cs.backgroundImage === "none") return null;
      return { thumbBg: cs.backgroundImage, thumbPos: cs.backgroundPosition, thumbSize: cs.backgroundSize, thumbScale: el.clientWidth ? 46 / el.clientWidth : 1 };
    } catch(e){ return null; }
  }
  var lastToastTxt = "";
  var genzSnap = null, homeSnap = null;
  try { if (CURRENT === "home" && typeof bag !== "undefined") homeSnap = new Set(Array.from(bag)); } catch(e){}
  function genzDiff(){
    try {
      var list = JSON.parse(localStorage.getItem("kings-style-styling-bag-v1") || "[]");
      var cur = new Map();
      list.forEach(function(en){ if (en && en.id) cur.set(en.id, (cur.get(en.id) || 0) + (en.quantity || 0)); });
      if (genzSnap){
        cur.forEach(function(q, id){
          var before = genzSnap.get(id) || 0;
          if (q > before){ var hit = VAR_INDEX.get(id); if (hit){ var li2 = LOOKS.findIndex(function(l){ return l.pieces.some(function(pc){ return pc.pid === hit.pid; }); }); var th2 = li2 >= 0 ? { thumb: model640(LOOKS[li2].model), thumbPos: hit.item.kind === "shoe" ? "50% 100%" : "50% 18%" } : {}; postItem("add", Object.assign({ name: hit.item.name, variant: hit.item.legend + " " + hit.variant.o[0], price: hit.item.price, qty: q - before }, th2)); } }
        });
        genzSnap.forEach(function(q, id){
          var now = cur.get(id) || 0;
          if (now < q){ var hit = VAR_INDEX.get(id); if (hit) postItem("remove", { name: hit.item.name, variant: hit.item.legend + " " + hit.variant.o[0], price: hit.item.price, qty: q - now }); }
        });
      }
      genzSnap = cur;
    } catch(e){}
  }
  function homeDiff(){
    try {
      if (typeof bag === "undefined") return;
      var cur = new Set(Array.from(bag));
      if (homeSnap){
        cur.forEach(function(k){
          if (!homeSnap.has(k)){ var pp = k.split(":"); var pc = LOOKS[+pp[0]].pieces[+pp[1]]; var thH = null; try { var arts = document.querySelectorAll(".card"); for (var ai = 0; ai < arts.length; ai++){ var cn = arts[ai].querySelector(".cname"); if (cn && cn.textContent.trim() === pc.name){ thH = capBg(arts[ai].querySelector(".thumb")); break; } } } catch(e){} postItem("add", Object.assign({ name: pc.name, variant: "Standard", price: pc.price, qty: 1 }, thH || {})); }
        });
        homeSnap.forEach(function(k){
          if (!cur.has(k)){ var pp = k.split(":"); var pc = LOOKS[+pp[0]].pieces[+pp[1]]; postItem("remove", { name: pc.name, variant: "Standard", price: pc.price, qty: 1 }); }
        });
      }
      homeSnap = cur;
    } catch(e){}
  }
  setInterval(function(){ if (CURRENT === "genz") genzDiff(); else if (CURRENT === "home") homeDiff(); }, 300);
  var aeroLast = 0;
  function aeroHarvest(){
    var now = Date.now(); if (now - aeroLast < 1500) return; aeroLast = now;
    try { var s = SHOES[cur]; postItem("add", Object.assign({ name: s.name, variant: s.colour, price: 488400, qty: 1 }, capBg(document.querySelector("#shoeFloat")) || {})); } catch(e){}
  }
  document.addEventListener("click", function(e){
    try {
      var tEl = e.target;
      if (!tEl.closest) return;
      if (CURRENT === "aero" && tEl.closest("#actB")) aeroHarvest();
      else if (CURRENT === "vestra" && tEl.closest("#pillBtn")){ var pn = document.querySelector("#pillName"), ps2 = document.querySelector("#pillSub"), pp2 = document.querySelector("#pillPrice"); postItem("add", Object.assign({ name: pn ? pn.textContent.trim() : "VESTRA jacket", variant: ps2 ? ps2.textContent.trim() : "", price: pp2 ? parseInt(pp2.textContent.replace(/\\D/g, ""), 10) || 0 : 0, qty: 1 }, capBg(document.querySelector("#pillThumb")) || {})); }
      else if (CURRENT === "vellum" && tEl.closest("#addBtn")){ var vb = document.querySelector("#addBtn"); if (vb && !vb.classList.contains("added")) postItem("add", Object.assign({ name: "VELLUM Satin Slip Dress", variant: (document.querySelector("#buyColour")?.textContent || "") + " · " + (typeof selSize !== "undefined" ? selSize : "S"), price: 2083100, qty: 1 }, (function(){ try { var dc = document.querySelector("#dressCv"); return dc ? { thumb: dc.toDataURL() } : {}; } catch(e){ return {}; } })())); }
      else if (CURRENT === "okta" && tEl.closest("#preBtn")){ var ob = document.querySelector("#preBtn"); if (ob && !ob.classList.contains("added")) postItem("add", { name: "OKTA/9 Contour Puffer", variant: (document.querySelector(".sizeBtn.on")?.dataset.size || "M/L"), price: 4144000, qty: 1 }); }
      else if (CURRENT === "tarrow" && tEl.closest(".plusBtn")){ var nm = tEl.closest(".plusBtn").dataset.name; var tp = (typeof PRODS !== "undefined" && PRODS[nm]) ? PRODS[nm] : null; var tc = tEl.closest(".plusBtn").closest(".pcard"); postItem("add", Object.assign({ name: nm, variant: "Standard", price: tp ? tp.p : 0, qty: 1 }, capBg(tc ? (tc.querySelector(".pimg") || tc) : null) || {})); }
      else if (CURRENT === "n07" && tEl.closest("#bigplus")){ var ch = document.querySelector(".chip.on"); postItem("add", { name: "N07 Arctic Summit Parka", variant: ch ? ch.textContent.trim() : "M", price: 0, qty: 1 }); }
      else if (CURRENT === "bunto" && tEl.closest("#addbtn")){ postItem("add", Object.assign({ name: COLOUR[row] + " " + KINDS[openIdx].name, variant: COLOUR[row], price: 0, qty: 1 }, capBg(pieceEls[openIdx]) || {})); }
      else if ((CURRENT === "teensgirls" || CURRENT === "teensboys" || CURRENT === "boyskids" || CURRENT === "babyboys") && tEl.closest("[data-add]")){ var tb = tEl.closest("[data-add]"); postItem("add", Object.assign({ name: tb.dataset.name || "Animated outfit", variant: tb.dataset.variant || "Standard", price: parseInt(tb.dataset.price || "0", 10) || 0, qty: 1 }, capBg(tb.closest(".lookCard")) || {})); }
      else if (CURRENT === "maison" && tEl.closest("#shopBtn")){ if (typeof shopBusy !== "undefined" && shopBusy) return; var stripKids = document.querySelectorAll("#strip > *"); CATS.forEach(function(c, ci){ var pi = P[look[c]]; if (pi) postItem("add", Object.assign({ name: pi.name, variant: "Standard", price: pi.price, qty: 1 }, capBg(stripKids[ci]) || {})); }); }
    } catch(err){}
  }, true);
  document.addEventListener("keydown", function(e){
    if (CURRENT === "aero" && (e.key === "b" || e.key === "B") && !e.metaKey && !e.ctrlKey && !e.altKey) aeroHarvest();
  }, true);
  if (CURRENT === "hina"){
    var toastEl = document.querySelector("#toast");
    if (toastEl){
      new MutationObserver(function(){
        var txt = toastEl.textContent || "";
        if (txt === lastToastTxt) return;
        lastToastTxt = txt;
        var isRem = txt.indexOf(" removed") !== -1;
        var isAdd = txt.indexOf(" added") !== -1;
        if (!isRem && !isAdd) return;
        var nm = txt.split(isRem ? " removed" : " added")[0].trim();
        var pr2 = 0;
        try { var hit2 = P.find(function(x){ return x.n.join(" ") === nm; }); if (hit2) pr2 = hit2.pr || 0; } catch(e){}
        var vz = "—";
        try { var sz = document.querySelector(".sizePill.on,.sz.on"); if (sz) vz = sz.dataset.size || sz.textContent.trim(); } catch(e){}
        var thHz = null;
        try { var gi = frontPiece(); thHz = capBg(gWrap.children[gi]); } catch(e){}
        postItem(isRem ? "remove" : "add", Object.assign({ name: nm, variant: vz, price: pr2, qty: 1 }, thHz || {}));
      }).observe(toastEl, { childList: true, characterData: true, subtree: true });
    }
  }
  document.addEventListener("click", function(e){
    var fb = e.target.closest ? e.target.closest("[data-f]") : null;
    if (fb && (fb.dataset.f === "kids" || fb.dataset.f === "baby")){
      e.preventDefault(); e.stopPropagation();
      try { parent.postMessage({ type: "ks-nav", route: "hina" }, "*"); } catch(err){}
      return;
    }
    var a = e.target.closest ? e.target.closest("a[href],button[onclick]") : null;
    if (!a) return;
    var s = a.getAttribute("href") || a.getAttribute("onclick") || "";
    var route = null;
    if (/trylook/.test(s)) route = "genz";
    else if (/hina/.test(s)) route = "hina";
    else if (/bunto/.test(s)) route = "bunto";
    else if (/vestra/.test(s)) route = "vestra";
    else if (/maison/.test(s)) route = "maison";
    else if (/okta/.test(s)) route = "okta";
    else if (/vellum/.test(s)) route = "vellum";
    else if (/tarrow/.test(s)) route = "tarrow";
    else if (/shoes/.test(s)) route = "aero";
    else if (/n07/.test(s)) route = "n07";
    else if (/index\\.html/.test(s)) route = "home";
    else if (s.trim() === "./" || s.trim() === "./index.html") route = CURRENT;
    if (route){
      e.preventDefault();
      e.stopPropagation(); /* also stops inline onclick handlers (old file links) */
      if (route !== CURRENT){
        try { parent.postMessage({ type: "ks-nav", route: route }, "*"); } catch(err){}
      }
    }
  }, true);
})();
<\/script>`}function hf(e){const n=gf(e);return e.html.includes("</body>")?e.html.replace("</body>",n+"</body>"):e.html+n}function mf(){const[e,n]=M.useState(Ys),[t,r]=M.useState(pf),[a,i]=M.useState(ff),o=x=>{i(y=>{const F=typeof x=="function"?x(y):x;try{localStorage.setItem(gd,JSON.stringify(F))}catch{}return F})},[l,s]=M.useState(!1),[p,m]=M.useState(uf);M.useEffect(()=>{try{localStorage.setItem(fd,JSON.stringify([...p]))}catch{}},[p]);const h=(x,y)=>{m(F=>{const Ee=new Set(F);return y?Ee.delete(x):Ee.add(x),Ee})},[g,k]=M.useState(()=>{try{return localStorage.getItem("ks-menu-open")!=="0"}catch{return!0}});M.useEffect(()=>{try{localStorage.setItem("ks-menu-open",g?"1":"0")}catch{}},[g]);const[A,C]=M.useState(""),P=M.useRef(null),c=M.useRef(t),d=M.useRef(0),u=M.useRef(Date.now()),v=M.useRef(null);M.useEffect(()=>{c.current=t},[t]);const E=t.reduce((x,y)=>x+(y.qty||0),0);d.current=E;const w=(x,y)=>{if(!y||!y.name)return;const F=Math.max(1,parseInt(y.qty,10)||1),Ee=y.key||[y.section||"",y.name,y.variant||""].join("|");let D=c.current.map(Ce=>({...Ce}));const ae=D.findIndex(Ce=>Ce.key===Ee);if(x==="remove"){if(ae<0)return;D[ae].qty-=F,D[ae].qty<=0&&D.splice(ae,1)}else ae>=0?(D[ae].qty+=F,!D[ae].thumb&&y.thumb&&(D[ae].thumb=y.thumb),!D[ae].thumbBg&&y.thumbBg&&(D[ae].thumbBg=y.thumbBg,D[ae].thumbPos=y.thumbPos,D[ae].thumbSize=y.thumbSize,D[ae].thumbScale=y.thumbScale)):D.push({key:Ee,name:y.name,variant:y.variant||"",section:y.section||"",price:Math.max(0,parseInt(y.price,10)||0),qty:F,thumb:y.thumb||"",thumbBg:y.thumbBg||"",thumbPos:y.thumbPos||"",thumbSize:y.thumbSize||"",thumbScale:y.thumbScale||1});c.current=D,r(D);try{localStorage.setItem(pd,JSON.stringify(D))}catch{}const ka=D.reduce((Ce,B)=>Ce+B.qty,0),Vn=()=>{var Ce,B;try{(B=(Ce=v.current)==null?void 0:Ce.contentWindow)==null||B.postMessage({type:"ks-bag-set",value:ka},"*")}catch{}};Vn(),setTimeout(Vn,400),x!=="remove"&&(C(`${y.name} added to bag`),clearTimeout(P.current),P.current=setTimeout(()=>C(""),2200))};M.useEffect(()=>{if(!l)return;const x=y=>{y.key==="Escape"&&s(!1)};return addEventListener("keydown",x),()=>removeEventListener("keydown",x)},[l]),M.useEffect(()=>{const x=()=>{const y=Ys();n(y),u.current=Date.now()};return addEventListener("hashchange",x),()=>removeEventListener("hashchange",x)},[]),M.useEffect(()=>{const x=Ki[e];if(x&&p.has(x)){location.hash="#/genz";return}if(e==="stock"){document.title="King's Style | New Stock";return}if(e==="admin"){document.title="King's Style | Admin";return}const y=De.find(F=>F.id===e)||De[0];document.title=y.title},[e,p]),M.useEffect(()=>{const x=y=>{const F=y.data||{};F.type==="ks-nav"&&ud.has(F.route)?location.hash="#/"+F.route:F.type==="ks-bag-item"&&w(F.action,F.item||{})};return addEventListener("message",x),()=>removeEventListener("message",x)},[]);const L=De.find(x=>x.id===e)||De[0],Q=()=>{const x=()=>{var y,F;try{(F=(y=v.current)==null?void 0:y.contentWindow)==null||F.postMessage({type:"ks-bag-set",value:d.current},"*")}catch{}};x(),setTimeout(x,700),setTimeout(x,2200)};return f.jsxs(f.Fragment,{children:[f.jsxs("header",{className:"ks-bar"+(g?"":" retracted"),children:[f.jsxs("div",{className:"ks-row1",children:[f.jsx("span",{className:"ks-note",children:"Free shipping over UGX 555,000"}),f.jsxs("a",{className:"ks-brand",href:"#/genz",children:["King’s Style ",f.jsx("span",{children:"Store"})]}),f.jsxs("div",{className:"ks-right",children:[f.jsxs("button",{type:"button",className:"ks-bag",onClick:()=>s(!0),"aria-haspopup":"dialog","aria-label":`Open bag, ${E} items`,children:["Bag",f.jsx("span",{className:"ks-bag-n"+(E>0?" pop":""),children:E},E)]}),f.jsx("button",{type:"button",className:"ks-menu-toggle",onClick:()=>k(x=>!x),"aria-expanded":g,"aria-label":g?"Hide menu":"Show menu",title:g?"Hide menu":"Show menu",children:f.jsx("svg",{viewBox:"0 0 24 24",width:"15",height:"15",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:f.jsx("path",{d:g?"M5 15l7-7 7 7":"M5 9l7 7 7-7"})})})]})]}),f.jsx("div",{className:"ks-row2",children:f.jsxs("nav",{className:"ks-links","aria-label":"Store sections",children:[De.map(x=>{const y=Ki[x.id];if(y){if(p.has(y)||x.id!==Pr[y].primary)return null;const F=Pr[y].pages.includes(e);return f.jsx("a",{href:"#/"+x.id,className:"ks-link"+(F?" on":""),"aria-current":F?"page":void 0,children:Pr[y].label},x.id)}return f.jsx("a",{href:"#/"+x.id,className:"ks-link"+(x.id===e?" on":""),"aria-current":x.id===e?"page":void 0,children:x.label},x.id)}),f.jsx("a",{href:"#/stock",className:"ks-link"+(e==="stock"?" on":""),"aria-current":e==="stock"?"page":void 0,children:"New Stock"}),f.jsx("a",{href:"#/admin",className:"ks-link"+(e==="admin"?" on":""),"aria-current":e==="admin"?"page":void 0,children:"Admin"})]})})]}),l&&f.jsxs(f.Fragment,{children:[f.jsx("div",{className:"ks-scrim",onClick:()=>s(!1)}),f.jsxs("aside",{className:"ks-drawer",role:"dialog","aria-modal":"true","aria-label":"Shopping bag",children:[f.jsxs("div",{className:"ks-drawer-head",children:[f.jsx("h2",{children:"Your Bag"}),f.jsx("button",{type:"button",className:"ks-close",onClick:()=>s(!1),"aria-label":"Close bag",children:"×"})]}),t.length===0?f.jsxs("div",{className:"ks-empty",children:[f.jsx("p",{children:"Your bag is empty."}),f.jsx("button",{type:"button",className:"ks-empty-btn",onClick:()=>{s(!1),location.hash="#/genz"},children:"Start with Gen Z"})]}):f.jsxs(f.Fragment,{children:[f.jsx("ul",{className:"ks-items",children:t.map(x=>f.jsxs("li",{className:"ks-row",children:[x.thumb?f.jsx("img",{className:"ks-thumb",src:x.thumb,style:x.thumbPos?{objectPosition:x.thumbPos}:void 0,alt:""}):x.thumbBg?f.jsx("div",{className:"ks-thumb ks-thumb-bg",style:{backgroundImage:x.thumbBg,backgroundPosition:Gs(x.thumbPos,x.thumbScale),backgroundSize:Gs(x.thumbSize,x.thumbScale)}}):f.jsx("div",{className:"ks-thumb ks-thumb-letter",children:(x.name||"?").charAt(0)}),f.jsxs("div",{className:"ks-row-main",children:[f.jsx("div",{className:"ks-row-name",children:x.name}),f.jsx("div",{className:"ks-row-meta",children:[x.variant,x.section].filter(Boolean).join(" · ")})]}),f.jsxs("div",{className:"ks-qty",children:[f.jsx("button",{type:"button",onClick:()=>w("remove",{...x,qty:1}),"aria-label":`Remove one ${x.name}`,children:"−"}),f.jsx("span",{children:x.qty}),f.jsx("button",{type:"button",onClick:()=>w("add",{...x,qty:1}),"aria-label":`Add one more ${x.name}`,children:"+"})]}),f.jsx("div",{className:"ks-row-price",children:x.price>0?Ga(x.price*x.qty):"—"}),f.jsx("button",{type:"button",className:"ks-remove",onClick:()=>w("remove",{...x,qty:x.qty}),"aria-label":`Remove ${x.name} from bag`,children:"×"})]},x.key))}),(()=>{const x=t.reduce((y,F)=>y+(F.price||0)*F.qty,0);return f.jsxs("div",{className:"ks-ship",children:[f.jsx("div",{className:"ks-ship-label",children:x>=Ya?"You ship free":`${Ga(Ya-x)} away from free shipping`}),f.jsx("div",{className:"ks-ship-track",children:f.jsx("div",{className:"ks-ship-fill",style:{width:Math.min(100,x/Ya*100)+"%"}})})]})})(),f.jsxs("div",{className:"ks-subtotal",children:[f.jsx("span",{children:"Subtotal"}),f.jsx("strong",{children:Ga(t.reduce((x,y)=>x+(y.price||0)*y.qty,0))})]}),f.jsx("p",{className:"ks-demo-note",children:"Secure checkout · Prices in UGX"})]})]})]}),A&&!l&&f.jsx("div",{className:"ks-toast",role:"status",children:A}),e==="stock"?f.jsx(sf,{stock:a,setStock:o,onBagAdd:x=>w("add",x)}):e==="admin"?f.jsx(df,{stock:a,setStock:o,items:t,disabledSections:p,onToggleSection:h}):f.jsx("iframe",{ref:v,className:"ks-frame",title:L.title,srcDoc:hf(L),onLoad:Q},L.id)]})}dd(document.getElementById("root")).render(f.jsx(Fd.StrictMode,{children:f.jsx(mf,{})}));
