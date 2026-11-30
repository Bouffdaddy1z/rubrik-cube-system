(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function l0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Ou={exports:{}},Ho={},ku={exports:{}},dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sm;function c0(){if(sm)return dt;sm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),x=Symbol.iterator;function y(L){return L===null||typeof L!="object"?null:(L=x&&L[x]||L["@@iterator"],typeof L=="function"?L:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,T={};function v(L,J,we){this.props=L,this.context=J,this.refs=T,this.updater=we||S}v.prototype.isReactComponent={},v.prototype.setState=function(L,J){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,J,"setState")},v.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function _(){}_.prototype=v.prototype;function N(L,J,we){this.props=L,this.context=J,this.refs=T,this.updater=we||S}var P=N.prototype=new _;P.constructor=N,M(P,v.prototype),P.isPureReactComponent=!0;var A=Array.isArray,$=Object.prototype.hasOwnProperty,k={current:null},F={key:!0,ref:!0,__self:!0,__source:!0};function G(L,J,we){var K,fe={},Ee=null,xe=null;if(J!=null)for(K in J.ref!==void 0&&(xe=J.ref),J.key!==void 0&&(Ee=""+J.key),J)$.call(J,K)&&!F.hasOwnProperty(K)&&(fe[K]=J[K]);var Ce=arguments.length-2;if(Ce===1)fe.children=we;else if(1<Ce){for(var Ie=Array(Ce),Qe=0;Qe<Ce;Qe++)Ie[Qe]=arguments[Qe+2];fe.children=Ie}if(L&&L.defaultProps)for(K in Ce=L.defaultProps,Ce)fe[K]===void 0&&(fe[K]=Ce[K]);return{$$typeof:s,type:L,key:Ee,ref:xe,props:fe,_owner:k.current}}function b(L,J){return{$$typeof:s,type:L.type,key:J,ref:L.ref,props:L.props,_owner:L._owner}}function C(L){return typeof L=="object"&&L!==null&&L.$$typeof===s}function O(L){var J={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(we){return J[we]})}var re=/\/+/g;function ee(L,J){return typeof L=="object"&&L!==null&&L.key!=null?O(""+L.key):J.toString(36)}function he(L,J,we,K,fe){var Ee=typeof L;(Ee==="undefined"||Ee==="boolean")&&(L=null);var xe=!1;if(L===null)xe=!0;else switch(Ee){case"string":case"number":xe=!0;break;case"object":switch(L.$$typeof){case s:case e:xe=!0}}if(xe)return xe=L,fe=fe(xe),L=K===""?"."+ee(xe,0):K,A(fe)?(we="",L!=null&&(we=L.replace(re,"$&/")+"/"),he(fe,J,we,"",function(Qe){return Qe})):fe!=null&&(C(fe)&&(fe=b(fe,we+(!fe.key||xe&&xe.key===fe.key?"":(""+fe.key).replace(re,"$&/")+"/")+L)),J.push(fe)),1;if(xe=0,K=K===""?".":K+":",A(L))for(var Ce=0;Ce<L.length;Ce++){Ee=L[Ce];var Ie=K+ee(Ee,Ce);xe+=he(Ee,J,we,Ie,fe)}else if(Ie=y(L),typeof Ie=="function")for(L=Ie.call(L),Ce=0;!(Ee=L.next()).done;)Ee=Ee.value,Ie=K+ee(Ee,Ce++),xe+=he(Ee,J,we,Ie,fe);else if(Ee==="object")throw J=String(L),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.");return xe}function ie(L,J,we){if(L==null)return L;var K=[],fe=0;return he(L,K,"","",function(Ee){return J.call(we,Ee,fe++)}),K}function te(L){if(L._status===-1){var J=L._result;J=J(),J.then(function(we){(L._status===0||L._status===-1)&&(L._status=1,L._result=we)},function(we){(L._status===0||L._status===-1)&&(L._status=2,L._result=we)}),L._status===-1&&(L._status=0,L._result=J)}if(L._status===1)return L._result.default;throw L._result}var q={current:null},I={transition:null},le={ReactCurrentDispatcher:q,ReactCurrentBatchConfig:I,ReactCurrentOwner:k};function ce(){throw Error("act(...) is not supported in production builds of React.")}return dt.Children={map:ie,forEach:function(L,J,we){ie(L,function(){J.apply(this,arguments)},we)},count:function(L){var J=0;return ie(L,function(){J++}),J},toArray:function(L){return ie(L,function(J){return J})||[]},only:function(L){if(!C(L))throw Error("React.Children.only expected to receive a single React element child.");return L}},dt.Component=v,dt.Fragment=t,dt.Profiler=o,dt.PureComponent=N,dt.StrictMode=r,dt.Suspense=f,dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=le,dt.act=ce,dt.cloneElement=function(L,J,we){if(L==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+L+".");var K=M({},L.props),fe=L.key,Ee=L.ref,xe=L._owner;if(J!=null){if(J.ref!==void 0&&(Ee=J.ref,xe=k.current),J.key!==void 0&&(fe=""+J.key),L.type&&L.type.defaultProps)var Ce=L.type.defaultProps;for(Ie in J)$.call(J,Ie)&&!F.hasOwnProperty(Ie)&&(K[Ie]=J[Ie]===void 0&&Ce!==void 0?Ce[Ie]:J[Ie])}var Ie=arguments.length-2;if(Ie===1)K.children=we;else if(1<Ie){Ce=Array(Ie);for(var Qe=0;Qe<Ie;Qe++)Ce[Qe]=arguments[Qe+2];K.children=Ce}return{$$typeof:s,type:L.type,key:fe,ref:Ee,props:K,_owner:xe}},dt.createContext=function(L){return L={$$typeof:u,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},L.Provider={$$typeof:l,_context:L},L.Consumer=L},dt.createElement=G,dt.createFactory=function(L){var J=G.bind(null,L);return J.type=L,J},dt.createRef=function(){return{current:null}},dt.forwardRef=function(L){return{$$typeof:h,render:L}},dt.isValidElement=C,dt.lazy=function(L){return{$$typeof:g,_payload:{_status:-1,_result:L},_init:te}},dt.memo=function(L,J){return{$$typeof:p,type:L,compare:J===void 0?null:J}},dt.startTransition=function(L){var J=I.transition;I.transition={};try{L()}finally{I.transition=J}},dt.unstable_act=ce,dt.useCallback=function(L,J){return q.current.useCallback(L,J)},dt.useContext=function(L){return q.current.useContext(L)},dt.useDebugValue=function(){},dt.useDeferredValue=function(L){return q.current.useDeferredValue(L)},dt.useEffect=function(L,J){return q.current.useEffect(L,J)},dt.useId=function(){return q.current.useId()},dt.useImperativeHandle=function(L,J,we){return q.current.useImperativeHandle(L,J,we)},dt.useInsertionEffect=function(L,J){return q.current.useInsertionEffect(L,J)},dt.useLayoutEffect=function(L,J){return q.current.useLayoutEffect(L,J)},dt.useMemo=function(L,J){return q.current.useMemo(L,J)},dt.useReducer=function(L,J,we){return q.current.useReducer(L,J,we)},dt.useRef=function(L){return q.current.useRef(L)},dt.useState=function(L){return q.current.useState(L)},dt.useSyncExternalStore=function(L,J,we){return q.current.useSyncExternalStore(L,J,we)},dt.useTransition=function(){return q.current.useTransition()},dt.version="18.3.1",dt}var om;function xf(){return om||(om=1,ku.exports=c0()),ku.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var am;function u0(){if(am)return Ho;am=1;var s=xf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(h,f,p){var g,x={},y=null,S=null;p!==void 0&&(y=""+p),f.key!==void 0&&(y=""+f.key),f.ref!==void 0&&(S=f.ref);for(g in f)r.call(f,g)&&!l.hasOwnProperty(g)&&(x[g]=f[g]);if(h&&h.defaultProps)for(g in f=h.defaultProps,f)x[g]===void 0&&(x[g]=f[g]);return{$$typeof:e,type:h,key:y,ref:S,props:x,_owner:o.current}}return Ho.Fragment=t,Ho.jsx=u,Ho.jsxs=u,Ho}var lm;function h0(){return lm||(lm=1,Ou.exports=u0()),Ou.exports}var W=h0(),qe=xf();const f0=l0(qe);var ul={},Bu={exports:{}},Pn={},zu={exports:{}},Hu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cm;function d0(){return cm||(cm=1,(function(s){function e(I,le){var ce=I.length;I.push(le);e:for(;0<ce;){var L=ce-1>>>1,J=I[L];if(0<o(J,le))I[L]=le,I[ce]=J,ce=L;else break e}}function t(I){return I.length===0?null:I[0]}function r(I){if(I.length===0)return null;var le=I[0],ce=I.pop();if(ce!==le){I[0]=ce;e:for(var L=0,J=I.length,we=J>>>1;L<we;){var K=2*(L+1)-1,fe=I[K],Ee=K+1,xe=I[Ee];if(0>o(fe,ce))Ee<J&&0>o(xe,fe)?(I[L]=xe,I[Ee]=ce,L=Ee):(I[L]=fe,I[K]=ce,L=K);else if(Ee<J&&0>o(xe,ce))I[L]=xe,I[Ee]=ce,L=Ee;else break e}}return le}function o(I,le){var ce=I.sortIndex-le.sortIndex;return ce!==0?ce:I.id-le.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,h=u.now();s.unstable_now=function(){return u.now()-h}}var f=[],p=[],g=1,x=null,y=3,S=!1,M=!1,T=!1,v=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(I){for(var le=t(p);le!==null;){if(le.callback===null)r(p);else if(le.startTime<=I)r(p),le.sortIndex=le.expirationTime,e(f,le);else break;le=t(p)}}function A(I){if(T=!1,P(I),!M)if(t(f)!==null)M=!0,te($);else{var le=t(p);le!==null&&q(A,le.startTime-I)}}function $(I,le){M=!1,T&&(T=!1,_(G),G=-1),S=!0;var ce=y;try{for(P(le),x=t(f);x!==null&&(!(x.expirationTime>le)||I&&!O());){var L=x.callback;if(typeof L=="function"){x.callback=null,y=x.priorityLevel;var J=L(x.expirationTime<=le);le=s.unstable_now(),typeof J=="function"?x.callback=J:x===t(f)&&r(f),P(le)}else r(f);x=t(f)}if(x!==null)var we=!0;else{var K=t(p);K!==null&&q(A,K.startTime-le),we=!1}return we}finally{x=null,y=ce,S=!1}}var k=!1,F=null,G=-1,b=5,C=-1;function O(){return!(s.unstable_now()-C<b)}function re(){if(F!==null){var I=s.unstable_now();C=I;var le=!0;try{le=F(!0,I)}finally{le?ee():(k=!1,F=null)}}else k=!1}var ee;if(typeof N=="function")ee=function(){N(re)};else if(typeof MessageChannel<"u"){var he=new MessageChannel,ie=he.port2;he.port1.onmessage=re,ee=function(){ie.postMessage(null)}}else ee=function(){v(re,0)};function te(I){F=I,k||(k=!0,ee())}function q(I,le){G=v(function(){I(s.unstable_now())},le)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(I){I.callback=null},s.unstable_continueExecution=function(){M||S||(M=!0,te($))},s.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<I?Math.floor(1e3/I):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(I){switch(y){case 1:case 2:case 3:var le=3;break;default:le=y}var ce=y;y=le;try{return I()}finally{y=ce}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(I,le){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var ce=y;y=I;try{return le()}finally{y=ce}},s.unstable_scheduleCallback=function(I,le,ce){var L=s.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?L+ce:L):ce=L,I){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=ce+J,I={id:g++,callback:le,priorityLevel:I,startTime:ce,expirationTime:J,sortIndex:-1},ce>L?(I.sortIndex=ce,e(p,I),t(f)===null&&I===t(p)&&(T?(_(G),G=-1):T=!0,q(A,ce-L))):(I.sortIndex=J,e(f,I),M||S||(M=!0,te($))),I},s.unstable_shouldYield=O,s.unstable_wrapCallback=function(I){var le=y;return function(){var ce=y;y=le;try{return I.apply(this,arguments)}finally{y=ce}}}})(Hu)),Hu}var um;function p0(){return um||(um=1,zu.exports=d0()),zu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hm;function m0(){if(hm)return Pn;hm=1;var s=xf(),e=p0();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},x={};function y(n){return f.call(x,n)?!0:f.call(g,n)?!1:p.test(n)?x[n]=!0:(g[n]=!0,!1)}function S(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,c){if(i===null||typeof i>"u"||S(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,a,c,d,m,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=E}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){v[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];v[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){v[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){v[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){v[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){v[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){v[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){v[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){v[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function N(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,N);v[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,N);v[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,N);v[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){v[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),v.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){v[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,i,a,c){var d=v.hasOwnProperty(i)?v[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,d,c)&&(a=null),c||d===null?y(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,c=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var A=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,$=Symbol.for("react.element"),k=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),O=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),ee=Symbol.for("react.suspense"),he=Symbol.for("react.suspense_list"),ie=Symbol.for("react.memo"),te=Symbol.for("react.lazy"),q=Symbol.for("react.offscreen"),I=Symbol.iterator;function le(n){return n===null||typeof n!="object"?null:(n=I&&n[I]||n["@@iterator"],typeof n=="function"?n:null)}var ce=Object.assign,L;function J(n){if(L===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);L=i&&i[1]||""}return`
`+L+n}var we=!1;function K(n,i){if(!n||we)return"";we=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(se){var c=se}Reflect.construct(n,[],i)}else{try{i.call()}catch(se){c=se}n.call(i.prototype)}else{try{throw Error()}catch(se){c=se}n()}}catch(se){if(se&&c&&typeof se.stack=="string"){for(var d=se.stack.split(`
`),m=c.stack.split(`
`),E=d.length-1,U=m.length-1;1<=E&&0<=U&&d[E]!==m[U];)U--;for(;1<=E&&0<=U;E--,U--)if(d[E]!==m[U]){if(E!==1||U!==1)do if(E--,U--,0>U||d[E]!==m[U]){var B=`
`+d[E].replace(" at new "," at ");return n.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",n.displayName)),B}while(1<=E&&0<=U);break}}}finally{we=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?J(n):""}function fe(n){switch(n.tag){case 5:return J(n.type);case 16:return J("Lazy");case 13:return J("Suspense");case 19:return J("SuspenseList");case 0:case 2:case 15:return n=K(n.type,!1),n;case 11:return n=K(n.type.render,!1),n;case 1:return n=K(n.type,!0),n;default:return""}}function Ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case F:return"Fragment";case k:return"Portal";case b:return"Profiler";case G:return"StrictMode";case ee:return"Suspense";case he:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case O:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case re:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ie:return i=n.displayName||null,i!==null?i:Ee(n.type)||"Memo";case te:i=n._payload,n=n._init;try{return Ee(n(i))}catch{}}return null}function xe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(i);case 8:return i===G?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ie(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Qe(n){var i=Ie(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(E){c=""+E,m.call(this,E)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(E){c=""+E},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Rt(n){n._valueTracker||(n._valueTracker=Qe(n))}function mt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Ie(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Dt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function j(n,i){var a=i.checked;return ce({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function _n(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Ce(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function pt(n,i){i=i.checked,i!=null&&P(n,"checked",i,!1)}function ht(n,i){pt(n,i);var a=Ce(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?At(n,i.type,a):i.hasOwnProperty("defaultValue")&&At(n,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ze(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function At(n,i,a){(i!=="number"||Dt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var $e=Array.isArray;function D(n,i,a,c){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Ce(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function w(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return ce({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ne(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if($e(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Ce(a)}}function me(n,i){var a=Ce(i.value),c=Ce(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function _e(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function de(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ge(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?de(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Re,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Re.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ut(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Se={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ke=["Webkit","ms","Moz","O"];Object.keys(Se).forEach(function(n){ke.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Se[i]=Se[n]})});function et(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Se.hasOwnProperty(n)&&Se[n]?(""+i).trim():i+"px"}function tt(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,d=et(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,d):n[a]=d}}var Be=ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ft(n,i){if(i){if(Be[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function st(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wt=null;function H(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var be=null,ue=null,pe=null;function De(n){if(n=Ao(n)){if(typeof be!="function")throw Error(t(280));var i=n.stateNode;i&&(i=wa(i),be(n.stateNode,n.type,i))}}function Le(n){ue?pe?pe.push(n):pe=[n]:ue=n}function ot(){if(ue){var n=ue,i=pe;if(pe=ue=null,De(n),i)for(n=0;n<i.length;n++)De(i[n])}}function Ut(n,i){return n(i)}function Yt(){}var vt=!1;function En(n,i,a){if(vt)return n(i,a);vt=!0;try{return Ut(n,i,a)}finally{vt=!1,(ue!==null||pe!==null)&&(Yt(),ot())}}function vn(n,i){var a=n.stateNode;if(a===null)return null;var c=wa(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var as=!1;if(h)try{var $i={};Object.defineProperty($i,"passive",{get:function(){as=!0}}),window.addEventListener("test",$i,$i),window.removeEventListener("test",$i,$i)}catch{as=!1}function Ai(n,i,a,c,d,m,E,U,B){var se=Array.prototype.slice.call(arguments,3);try{i.apply(a,se)}catch(ve){this.onError(ve)}}var Ci=!1,br=null,Pr=!1,Zi=null,sa={onError:function(n){Ci=!0,br=n}};function ls(n,i,a,c,d,m,E,U,B){Ci=!1,br=null,Ai.apply(sa,arguments)}function oa(n,i,a,c,d,m,E,U,B){if(ls.apply(this,arguments),Ci){if(Ci){var se=br;Ci=!1,br=null}else throw Error(t(198));Pr||(Pr=!0,Zi=se)}}function pi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function aa(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function la(n){if(pi(n)!==n)throw Error(t(188))}function sc(n){var i=n.alternate;if(!i){if(i=pi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return la(d),n;if(m===c)return la(d),i;m=m.sibling}throw Error(t(188))}if(a.return!==c.return)a=d,c=m;else{for(var E=!1,U=d.child;U;){if(U===a){E=!0,a=d,c=m;break}if(U===c){E=!0,c=d,a=m;break}U=U.sibling}if(!E){for(U=m.child;U;){if(U===a){E=!0,a=m,c=d;break}if(U===c){E=!0,c=m,a=d;break}U=U.sibling}if(!E)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function R(n){return n=sc(n),n!==null?V(n):null}function V(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=V(n);if(i!==null)return i;n=n.sibling}return null}var oe=e.unstable_scheduleCallback,ae=e.unstable_cancelCallback,X=e.unstable_shouldYield,Ae=e.unstable_requestPaint,Me=e.unstable_now,We=e.unstable_getCurrentPriorityLevel,He=e.unstable_ImmediatePriority,nt=e.unstable_UserBlockingPriority,rt=e.unstable_NormalPriority,Xe=e.unstable_LowPriority,_t=e.unstable_IdlePriority,Et=null,gt=null;function ln(n){if(gt&&typeof gt.onCommitFiberRoot=="function")try{gt.onCommitFiberRoot(Et,n,void 0,(n.current.flags&128)===128)}catch{}}var at=Math.clz32?Math.clz32:St,Ye=Math.log,Jn=Math.LN2;function St(n){return n>>>=0,n===0?32:31-(Ye(n)/Jn|0)|0}var cn=64,Qn=4194304;function qt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function mi(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,d=n.suspendedLanes,m=n.pingedLanes,E=a&268435455;if(E!==0){var U=E&~d;U!==0?c=qt(U):(m&=E,m!==0&&(c=qt(m)))}else E=a&~d,E!==0?c=qt(E):m!==0&&(c=qt(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-at(i),d=1<<a,c|=n[a],i&=~d;return c}function Lt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Hn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var E=31-at(m),U=1<<E,B=d[E];B===-1?((U&a)===0||(U&c)!==0)&&(d[E]=Lt(U,i)):B<=i&&(n.expiredLanes|=U),m&=~U}}function Ri(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function xn(){var n=cn;return cn<<=1,(cn&4194240)===0&&(cn=64),n}function Vn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Tn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-at(i),n[i]=a}function ca(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-at(a),m=1<<d;i[d]=0,c[d]=-1,n[d]=-1,a&=~m}}function oc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-at(a),d=1<<c;d&i|n[c]&i&&(n[c]|=i),a&=~d}}var Ct=0;function Of(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var kf,ac,Bf,zf,Hf,lc=!1,ua=[],Ki=null,Ji=null,Qi=null,co=new Map,uo=new Map,er=[],P_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Vf(n,i){switch(n){case"focusin":case"focusout":Ki=null;break;case"dragenter":case"dragleave":Ji=null;break;case"mouseover":case"mouseout":Qi=null;break;case"pointerover":case"pointerout":co.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":uo.delete(i.pointerId)}}function ho(n,i,a,c,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},i!==null&&(i=Ao(i),i!==null&&ac(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function L_(n,i,a,c,d){switch(i){case"focusin":return Ki=ho(Ki,n,i,a,c,d),!0;case"dragenter":return Ji=ho(Ji,n,i,a,c,d),!0;case"mouseover":return Qi=ho(Qi,n,i,a,c,d),!0;case"pointerover":var m=d.pointerId;return co.set(m,ho(co.get(m)||null,n,i,a,c,d)),!0;case"gotpointercapture":return m=d.pointerId,uo.set(m,ho(uo.get(m)||null,n,i,a,c,d)),!0}return!1}function Gf(n){var i=Lr(n.target);if(i!==null){var a=pi(i);if(a!==null){if(i=a.tag,i===13){if(i=aa(a),i!==null){n.blockedOn=i,Hf(n.priority,function(){Bf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ha(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=uc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);wt=c,a.target.dispatchEvent(c),wt=null}else return i=Ao(a),i!==null&&ac(i),n.blockedOn=a,!1;i.shift()}return!0}function Wf(n,i,a){ha(n)&&a.delete(i)}function D_(){lc=!1,Ki!==null&&ha(Ki)&&(Ki=null),Ji!==null&&ha(Ji)&&(Ji=null),Qi!==null&&ha(Qi)&&(Qi=null),co.forEach(Wf),uo.forEach(Wf)}function fo(n,i){n.blockedOn===i&&(n.blockedOn=null,lc||(lc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,D_)))}function po(n){function i(d){return fo(d,n)}if(0<ua.length){fo(ua[0],n);for(var a=1;a<ua.length;a++){var c=ua[a];c.blockedOn===n&&(c.blockedOn=null)}}for(Ki!==null&&fo(Ki,n),Ji!==null&&fo(Ji,n),Qi!==null&&fo(Qi,n),co.forEach(i),uo.forEach(i),a=0;a<er.length;a++)c=er[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<er.length&&(a=er[0],a.blockedOn===null);)Gf(a),a.blockedOn===null&&er.shift()}var cs=A.ReactCurrentBatchConfig,fa=!0;function N_(n,i,a,c){var d=Ct,m=cs.transition;cs.transition=null;try{Ct=1,cc(n,i,a,c)}finally{Ct=d,cs.transition=m}}function U_(n,i,a,c){var d=Ct,m=cs.transition;cs.transition=null;try{Ct=4,cc(n,i,a,c)}finally{Ct=d,cs.transition=m}}function cc(n,i,a,c){if(fa){var d=uc(n,i,a,c);if(d===null)Cc(n,i,c,da,a),Vf(n,c);else if(L_(d,n,i,a,c))c.stopPropagation();else if(Vf(n,c),i&4&&-1<P_.indexOf(n)){for(;d!==null;){var m=Ao(d);if(m!==null&&kf(m),m=uc(n,i,a,c),m===null&&Cc(n,i,c,da,a),m===d)break;d=m}d!==null&&c.stopPropagation()}else Cc(n,i,c,null,a)}}var da=null;function uc(n,i,a,c){if(da=null,n=H(c),n=Lr(n),n!==null)if(i=pi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=aa(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return da=n,null}function Xf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(We()){case He:return 1;case nt:return 4;case rt:case Xe:return 16;case _t:return 536870912;default:return 16}default:return 16}}var tr=null,hc=null,pa=null;function jf(){if(pa)return pa;var n,i=hc,a=i.length,c,d="value"in tr?tr.value:tr.textContent,m=d.length;for(n=0;n<a&&i[n]===d[n];n++);var E=a-n;for(c=1;c<=E&&i[a-c]===d[m-c];c++);return pa=d.slice(n,1<c?1-c:void 0)}function ma(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function ga(){return!0}function Yf(){return!1}function In(n){function i(a,c,d,m,E){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=E,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(a=n[U],this[U]=a?a(m):m[U]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?ga:Yf,this.isPropagationStopped=Yf,this}return ce(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ga)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ga)},persist:function(){},isPersistent:ga}),i}var us={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fc=In(us),mo=ce({},us,{view:0,detail:0}),I_=In(mo),dc,pc,go,_a=ce({},mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==go&&(go&&n.type==="mousemove"?(dc=n.screenX-go.screenX,pc=n.screenY-go.screenY):pc=dc=0,go=n),dc)},movementY:function(n){return"movementY"in n?n.movementY:pc}}),qf=In(_a),F_=ce({},_a,{dataTransfer:0}),O_=In(F_),k_=ce({},mo,{relatedTarget:0}),mc=In(k_),B_=ce({},us,{animationName:0,elapsedTime:0,pseudoElement:0}),z_=In(B_),H_=ce({},us,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),V_=In(H_),G_=ce({},us,{data:0}),$f=In(G_),W_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},X_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},j_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Y_(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=j_[n])?!!i[n]:!1}function gc(){return Y_}var q_=ce({},mo,{key:function(n){if(n.key){var i=W_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=ma(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?X_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gc,charCode:function(n){return n.type==="keypress"?ma(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ma(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),$_=In(q_),Z_=ce({},_a,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zf=In(Z_),K_=ce({},mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gc}),J_=In(K_),Q_=ce({},us,{propertyName:0,elapsedTime:0,pseudoElement:0}),ev=In(Q_),tv=ce({},_a,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),nv=In(tv),iv=[9,13,27,32],_c=h&&"CompositionEvent"in window,_o=null;h&&"documentMode"in document&&(_o=document.documentMode);var rv=h&&"TextEvent"in window&&!_o,Kf=h&&(!_c||_o&&8<_o&&11>=_o),Jf=" ",Qf=!1;function ed(n,i){switch(n){case"keyup":return iv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function td(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var hs=!1;function sv(n,i){switch(n){case"compositionend":return td(i);case"keypress":return i.which!==32?null:(Qf=!0,Jf);case"textInput":return n=i.data,n===Jf&&Qf?null:n;default:return null}}function ov(n,i){if(hs)return n==="compositionend"||!_c&&ed(n,i)?(n=jf(),pa=hc=tr=null,hs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Kf&&i.locale!=="ko"?null:i.data;default:return null}}var av={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nd(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!av[n.type]:i==="textarea"}function id(n,i,a,c){Le(c),i=Ma(i,"onChange"),0<i.length&&(a=new fc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var vo=null,xo=null;function lv(n){Sd(n,0)}function va(n){var i=gs(n);if(mt(i))return n}function cv(n,i){if(n==="change")return i}var rd=!1;if(h){var vc;if(h){var xc="oninput"in document;if(!xc){var sd=document.createElement("div");sd.setAttribute("oninput","return;"),xc=typeof sd.oninput=="function"}vc=xc}else vc=!1;rd=vc&&(!document.documentMode||9<document.documentMode)}function od(){vo&&(vo.detachEvent("onpropertychange",ad),xo=vo=null)}function ad(n){if(n.propertyName==="value"&&va(xo)){var i=[];id(i,xo,n,H(n)),En(lv,i)}}function uv(n,i,a){n==="focusin"?(od(),vo=i,xo=a,vo.attachEvent("onpropertychange",ad)):n==="focusout"&&od()}function hv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return va(xo)}function fv(n,i){if(n==="click")return va(i)}function dv(n,i){if(n==="input"||n==="change")return va(i)}function pv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ei=typeof Object.is=="function"?Object.is:pv;function yo(n,i){if(ei(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!f.call(i,d)||!ei(n[d],i[d]))return!1}return!0}function ld(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function cd(n,i){var a=ld(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=ld(a)}}function ud(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?ud(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function hd(){for(var n=window,i=Dt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Dt(n.document)}return i}function yc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function mv(n){var i=hd(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&ud(a.ownerDocument.documentElement,a)){if(c!==null&&yc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,m=Math.min(c.start,d);c=c.end===void 0?m:Math.min(c.end,d),!n.extend&&m>c&&(d=c,c=m,m=d),d=cd(a,m);var E=cd(a,c);d&&E&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==E.node||n.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var gv=h&&"documentMode"in document&&11>=document.documentMode,fs=null,Sc=null,So=null,Mc=!1;function fd(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Mc||fs==null||fs!==Dt(c)||(c=fs,"selectionStart"in c&&yc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),So&&yo(So,c)||(So=c,c=Ma(Sc,"onSelect"),0<c.length&&(i=new fc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=fs)))}function xa(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ds={animationend:xa("Animation","AnimationEnd"),animationiteration:xa("Animation","AnimationIteration"),animationstart:xa("Animation","AnimationStart"),transitionend:xa("Transition","TransitionEnd")},Ec={},dd={};h&&(dd=document.createElement("div").style,"AnimationEvent"in window||(delete ds.animationend.animation,delete ds.animationiteration.animation,delete ds.animationstart.animation),"TransitionEvent"in window||delete ds.transitionend.transition);function ya(n){if(Ec[n])return Ec[n];if(!ds[n])return n;var i=ds[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in dd)return Ec[n]=i[a];return n}var pd=ya("animationend"),md=ya("animationiteration"),gd=ya("animationstart"),_d=ya("transitionend"),vd=new Map,xd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function nr(n,i){vd.set(n,i),l(i,[n])}for(var Tc=0;Tc<xd.length;Tc++){var wc=xd[Tc],_v=wc.toLowerCase(),vv=wc[0].toUpperCase()+wc.slice(1);nr(_v,"on"+vv)}nr(pd,"onAnimationEnd"),nr(md,"onAnimationIteration"),nr(gd,"onAnimationStart"),nr("dblclick","onDoubleClick"),nr("focusin","onFocus"),nr("focusout","onBlur"),nr(_d,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Mo));function yd(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,oa(c,i,void 0,n),n.currentTarget=null}function Sd(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],d=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var E=c.length-1;0<=E;E--){var U=c[E],B=U.instance,se=U.currentTarget;if(U=U.listener,B!==m&&d.isPropagationStopped())break e;yd(d,U,se),m=B}else for(E=0;E<c.length;E++){if(U=c[E],B=U.instance,se=U.currentTarget,U=U.listener,B!==m&&d.isPropagationStopped())break e;yd(d,U,se),m=B}}}if(Pr)throw n=Zi,Pr=!1,Zi=null,n}function It(n,i){var a=i[Nc];a===void 0&&(a=i[Nc]=new Set);var c=n+"__bubble";a.has(c)||(Md(i,n,2,!1),a.add(c))}function Ac(n,i,a){var c=0;i&&(c|=4),Md(a,n,c,i)}var Sa="_reactListening"+Math.random().toString(36).slice(2);function Eo(n){if(!n[Sa]){n[Sa]=!0,r.forEach(function(a){a!=="selectionchange"&&(xv.has(a)||Ac(a,!1,n),Ac(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Sa]||(i[Sa]=!0,Ac("selectionchange",!1,i))}}function Md(n,i,a,c){switch(Xf(i)){case 1:var d=N_;break;case 4:d=U_;break;default:d=cc}a=d.bind(null,i,a,n),d=void 0,!as||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function Cc(n,i,a,c,d){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var E=c.tag;if(E===3||E===4){var U=c.stateNode.containerInfo;if(U===d||U.nodeType===8&&U.parentNode===d)break;if(E===4)for(E=c.return;E!==null;){var B=E.tag;if((B===3||B===4)&&(B=E.stateNode.containerInfo,B===d||B.nodeType===8&&B.parentNode===d))return;E=E.return}for(;U!==null;){if(E=Lr(U),E===null)return;if(B=E.tag,B===5||B===6){c=m=E;continue e}U=U.parentNode}}c=c.return}En(function(){var se=m,ve=H(a),ye=[];e:{var ge=vd.get(n);if(ge!==void 0){var Ne=fc,ze=n;switch(n){case"keypress":if(ma(a)===0)break e;case"keydown":case"keyup":Ne=$_;break;case"focusin":ze="focus",Ne=mc;break;case"focusout":ze="blur",Ne=mc;break;case"beforeblur":case"afterblur":Ne=mc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ne=qf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ne=O_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ne=J_;break;case pd:case md:case gd:Ne=z_;break;case _d:Ne=ev;break;case"scroll":Ne=I_;break;case"wheel":Ne=nv;break;case"copy":case"cut":case"paste":Ne=V_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ne=Zf}var Ve=(i&4)!==0,Wt=!Ve&&n==="scroll",Z=Ve?ge!==null?ge+"Capture":null:ge;Ve=[];for(var z=se,Q;z!==null;){Q=z;var Te=Q.stateNode;if(Q.tag===5&&Te!==null&&(Q=Te,Z!==null&&(Te=vn(z,Z),Te!=null&&Ve.push(To(z,Te,Q)))),Wt)break;z=z.return}0<Ve.length&&(ge=new Ne(ge,ze,null,a,ve),ye.push({event:ge,listeners:Ve}))}}if((i&7)===0){e:{if(ge=n==="mouseover"||n==="pointerover",Ne=n==="mouseout"||n==="pointerout",ge&&a!==wt&&(ze=a.relatedTarget||a.fromElement)&&(Lr(ze)||ze[bi]))break e;if((Ne||ge)&&(ge=ve.window===ve?ve:(ge=ve.ownerDocument)?ge.defaultView||ge.parentWindow:window,Ne?(ze=a.relatedTarget||a.toElement,Ne=se,ze=ze?Lr(ze):null,ze!==null&&(Wt=pi(ze),ze!==Wt||ze.tag!==5&&ze.tag!==6)&&(ze=null)):(Ne=null,ze=se),Ne!==ze)){if(Ve=qf,Te="onMouseLeave",Z="onMouseEnter",z="mouse",(n==="pointerout"||n==="pointerover")&&(Ve=Zf,Te="onPointerLeave",Z="onPointerEnter",z="pointer"),Wt=Ne==null?ge:gs(Ne),Q=ze==null?ge:gs(ze),ge=new Ve(Te,z+"leave",Ne,a,ve),ge.target=Wt,ge.relatedTarget=Q,Te=null,Lr(ve)===se&&(Ve=new Ve(Z,z+"enter",ze,a,ve),Ve.target=Q,Ve.relatedTarget=Wt,Te=Ve),Wt=Te,Ne&&ze)t:{for(Ve=Ne,Z=ze,z=0,Q=Ve;Q;Q=ps(Q))z++;for(Q=0,Te=Z;Te;Te=ps(Te))Q++;for(;0<z-Q;)Ve=ps(Ve),z--;for(;0<Q-z;)Z=ps(Z),Q--;for(;z--;){if(Ve===Z||Z!==null&&Ve===Z.alternate)break t;Ve=ps(Ve),Z=ps(Z)}Ve=null}else Ve=null;Ne!==null&&Ed(ye,ge,Ne,Ve,!1),ze!==null&&Wt!==null&&Ed(ye,Wt,ze,Ve,!0)}}e:{if(ge=se?gs(se):window,Ne=ge.nodeName&&ge.nodeName.toLowerCase(),Ne==="select"||Ne==="input"&&ge.type==="file")var je=cv;else if(nd(ge))if(rd)je=dv;else{je=hv;var Ke=uv}else(Ne=ge.nodeName)&&Ne.toLowerCase()==="input"&&(ge.type==="checkbox"||ge.type==="radio")&&(je=fv);if(je&&(je=je(n,se))){id(ye,je,a,ve);break e}Ke&&Ke(n,ge,se),n==="focusout"&&(Ke=ge._wrapperState)&&Ke.controlled&&ge.type==="number"&&At(ge,"number",ge.value)}switch(Ke=se?gs(se):window,n){case"focusin":(nd(Ke)||Ke.contentEditable==="true")&&(fs=Ke,Sc=se,So=null);break;case"focusout":So=Sc=fs=null;break;case"mousedown":Mc=!0;break;case"contextmenu":case"mouseup":case"dragend":Mc=!1,fd(ye,a,ve);break;case"selectionchange":if(gv)break;case"keydown":case"keyup":fd(ye,a,ve)}var Je;if(_c)e:{switch(n){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else hs?ed(n,a)&&(it="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(it="onCompositionStart");it&&(Kf&&a.locale!=="ko"&&(hs||it!=="onCompositionStart"?it==="onCompositionEnd"&&hs&&(Je=jf()):(tr=ve,hc="value"in tr?tr.value:tr.textContent,hs=!0)),Ke=Ma(se,it),0<Ke.length&&(it=new $f(it,n,null,a,ve),ye.push({event:it,listeners:Ke}),Je?it.data=Je:(Je=td(a),Je!==null&&(it.data=Je)))),(Je=rv?sv(n,a):ov(n,a))&&(se=Ma(se,"onBeforeInput"),0<se.length&&(ve=new $f("onBeforeInput","beforeinput",null,a,ve),ye.push({event:ve,listeners:se}),ve.data=Je))}Sd(ye,i)})}function To(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ma(n,i){for(var a=i+"Capture",c=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=vn(n,a),m!=null&&c.unshift(To(n,m,d)),m=vn(n,i),m!=null&&c.push(To(n,m,d))),n=n.return}return c}function ps(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Ed(n,i,a,c,d){for(var m=i._reactName,E=[];a!==null&&a!==c;){var U=a,B=U.alternate,se=U.stateNode;if(B!==null&&B===c)break;U.tag===5&&se!==null&&(U=se,d?(B=vn(a,m),B!=null&&E.unshift(To(a,B,U))):d||(B=vn(a,m),B!=null&&E.push(To(a,B,U)))),a=a.return}E.length!==0&&n.push({event:i,listeners:E})}var yv=/\r\n?/g,Sv=/\u0000|\uFFFD/g;function Td(n){return(typeof n=="string"?n:""+n).replace(yv,`
`).replace(Sv,"")}function Ea(n,i,a){if(i=Td(i),Td(n)!==i&&a)throw Error(t(425))}function Ta(){}var Rc=null,bc=null;function Pc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Lc=typeof setTimeout=="function"?setTimeout:void 0,Mv=typeof clearTimeout=="function"?clearTimeout:void 0,wd=typeof Promise=="function"?Promise:void 0,Ev=typeof queueMicrotask=="function"?queueMicrotask:typeof wd<"u"?function(n){return wd.resolve(null).then(n).catch(Tv)}:Lc;function Tv(n){setTimeout(function(){throw n})}function Dc(n,i){var a=i,c=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(c===0){n.removeChild(d),po(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=d}while(a);po(i)}function ir(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Ad(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ms=Math.random().toString(36).slice(2),gi="__reactFiber$"+ms,wo="__reactProps$"+ms,bi="__reactContainer$"+ms,Nc="__reactEvents$"+ms,wv="__reactListeners$"+ms,Av="__reactHandles$"+ms;function Lr(n){var i=n[gi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[bi]||a[gi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Ad(n);n!==null;){if(a=n[gi])return a;n=Ad(n)}return i}n=a,a=n.parentNode}return null}function Ao(n){return n=n[gi]||n[bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function gs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function wa(n){return n[wo]||null}var Uc=[],_s=-1;function rr(n){return{current:n}}function Ft(n){0>_s||(n.current=Uc[_s],Uc[_s]=null,_s--)}function Nt(n,i){_s++,Uc[_s]=n.current,n.current=i}var sr={},un=rr(sr),wn=rr(!1),Dr=sr;function vs(n,i){var a=n.type.contextTypes;if(!a)return sr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in a)d[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function An(n){return n=n.childContextTypes,n!=null}function Aa(){Ft(wn),Ft(un)}function Cd(n,i,a){if(un.current!==sr)throw Error(t(168));Nt(un,i),Nt(wn,a)}function Rd(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,xe(n)||"Unknown",d));return ce({},a,c)}function Ca(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||sr,Dr=un.current,Nt(un,n),Nt(wn,wn.current),!0}function bd(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Rd(n,i,Dr),c.__reactInternalMemoizedMergedChildContext=n,Ft(wn),Ft(un),Nt(un,n)):Ft(wn),Nt(wn,a)}var Pi=null,Ra=!1,Ic=!1;function Pd(n){Pi===null?Pi=[n]:Pi.push(n)}function Cv(n){Ra=!0,Pd(n)}function or(){if(!Ic&&Pi!==null){Ic=!0;var n=0,i=Ct;try{var a=Pi;for(Ct=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Pi=null,Ra=!1}catch(d){throw Pi!==null&&(Pi=Pi.slice(n+1)),oe(He,or),d}finally{Ct=i,Ic=!1}}return null}var xs=[],ys=0,ba=null,Pa=0,Gn=[],Wn=0,Nr=null,Li=1,Di="";function Ur(n,i){xs[ys++]=Pa,xs[ys++]=ba,ba=n,Pa=i}function Ld(n,i,a){Gn[Wn++]=Li,Gn[Wn++]=Di,Gn[Wn++]=Nr,Nr=n;var c=Li;n=Di;var d=32-at(c)-1;c&=~(1<<d),a+=1;var m=32-at(i)+d;if(30<m){var E=d-d%5;m=(c&(1<<E)-1).toString(32),c>>=E,d-=E,Li=1<<32-at(i)+d|a<<d|c,Di=m+n}else Li=1<<m|a<<d|c,Di=n}function Fc(n){n.return!==null&&(Ur(n,1),Ld(n,1,0))}function Oc(n){for(;n===ba;)ba=xs[--ys],xs[ys]=null,Pa=xs[--ys],xs[ys]=null;for(;n===Nr;)Nr=Gn[--Wn],Gn[Wn]=null,Di=Gn[--Wn],Gn[Wn]=null,Li=Gn[--Wn],Gn[Wn]=null}var Fn=null,On=null,Ot=!1,ti=null;function Dd(n,i){var a=qn(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Nd(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Fn=n,On=ir(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Fn=n,On=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Nr!==null?{id:Li,overflow:Di}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=qn(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Fn=n,On=null,!0):!1;default:return!1}}function kc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Bc(n){if(Ot){var i=On;if(i){var a=i;if(!Nd(n,i)){if(kc(n))throw Error(t(418));i=ir(a.nextSibling);var c=Fn;i&&Nd(n,i)?Dd(c,a):(n.flags=n.flags&-4097|2,Ot=!1,Fn=n)}}else{if(kc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Ot=!1,Fn=n}}}function Ud(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Fn=n}function La(n){if(n!==Fn)return!1;if(!Ot)return Ud(n),Ot=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Pc(n.type,n.memoizedProps)),i&&(i=On)){if(kc(n))throw Id(),Error(t(418));for(;i;)Dd(n,i),i=ir(i.nextSibling)}if(Ud(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){On=ir(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}On=null}}else On=Fn?ir(n.stateNode.nextSibling):null;return!0}function Id(){for(var n=On;n;)n=ir(n.nextSibling)}function Ss(){On=Fn=null,Ot=!1}function zc(n){ti===null?ti=[n]:ti.push(n)}var Rv=A.ReactCurrentBatchConfig;function Co(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var d=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(E){var U=d.refs;E===null?delete U[m]:U[m]=E},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Da(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Fd(n){var i=n._init;return i(n._payload)}function Od(n){function i(Z,z){if(n){var Q=Z.deletions;Q===null?(Z.deletions=[z],Z.flags|=16):Q.push(z)}}function a(Z,z){if(!n)return null;for(;z!==null;)i(Z,z),z=z.sibling;return null}function c(Z,z){for(Z=new Map;z!==null;)z.key!==null?Z.set(z.key,z):Z.set(z.index,z),z=z.sibling;return Z}function d(Z,z){return Z=pr(Z,z),Z.index=0,Z.sibling=null,Z}function m(Z,z,Q){return Z.index=Q,n?(Q=Z.alternate,Q!==null?(Q=Q.index,Q<z?(Z.flags|=2,z):Q):(Z.flags|=2,z)):(Z.flags|=1048576,z)}function E(Z){return n&&Z.alternate===null&&(Z.flags|=2),Z}function U(Z,z,Q,Te){return z===null||z.tag!==6?(z=Lu(Q,Z.mode,Te),z.return=Z,z):(z=d(z,Q),z.return=Z,z)}function B(Z,z,Q,Te){var je=Q.type;return je===F?ve(Z,z,Q.props.children,Te,Q.key):z!==null&&(z.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===te&&Fd(je)===z.type)?(Te=d(z,Q.props),Te.ref=Co(Z,z,Q),Te.return=Z,Te):(Te=nl(Q.type,Q.key,Q.props,null,Z.mode,Te),Te.ref=Co(Z,z,Q),Te.return=Z,Te)}function se(Z,z,Q,Te){return z===null||z.tag!==4||z.stateNode.containerInfo!==Q.containerInfo||z.stateNode.implementation!==Q.implementation?(z=Du(Q,Z.mode,Te),z.return=Z,z):(z=d(z,Q.children||[]),z.return=Z,z)}function ve(Z,z,Q,Te,je){return z===null||z.tag!==7?(z=Vr(Q,Z.mode,Te,je),z.return=Z,z):(z=d(z,Q),z.return=Z,z)}function ye(Z,z,Q){if(typeof z=="string"&&z!==""||typeof z=="number")return z=Lu(""+z,Z.mode,Q),z.return=Z,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case $:return Q=nl(z.type,z.key,z.props,null,Z.mode,Q),Q.ref=Co(Z,null,z),Q.return=Z,Q;case k:return z=Du(z,Z.mode,Q),z.return=Z,z;case te:var Te=z._init;return ye(Z,Te(z._payload),Q)}if($e(z)||le(z))return z=Vr(z,Z.mode,Q,null),z.return=Z,z;Da(Z,z)}return null}function ge(Z,z,Q,Te){var je=z!==null?z.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number")return je!==null?null:U(Z,z,""+Q,Te);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case $:return Q.key===je?B(Z,z,Q,Te):null;case k:return Q.key===je?se(Z,z,Q,Te):null;case te:return je=Q._init,ge(Z,z,je(Q._payload),Te)}if($e(Q)||le(Q))return je!==null?null:ve(Z,z,Q,Te,null);Da(Z,Q)}return null}function Ne(Z,z,Q,Te,je){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return Z=Z.get(Q)||null,U(z,Z,""+Te,je);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case $:return Z=Z.get(Te.key===null?Q:Te.key)||null,B(z,Z,Te,je);case k:return Z=Z.get(Te.key===null?Q:Te.key)||null,se(z,Z,Te,je);case te:var Ke=Te._init;return Ne(Z,z,Q,Ke(Te._payload),je)}if($e(Te)||le(Te))return Z=Z.get(Q)||null,ve(z,Z,Te,je,null);Da(z,Te)}return null}function ze(Z,z,Q,Te){for(var je=null,Ke=null,Je=z,it=z=0,nn=null;Je!==null&&it<Q.length;it++){Je.index>it?(nn=Je,Je=null):nn=Je.sibling;var Mt=ge(Z,Je,Q[it],Te);if(Mt===null){Je===null&&(Je=nn);break}n&&Je&&Mt.alternate===null&&i(Z,Je),z=m(Mt,z,it),Ke===null?je=Mt:Ke.sibling=Mt,Ke=Mt,Je=nn}if(it===Q.length)return a(Z,Je),Ot&&Ur(Z,it),je;if(Je===null){for(;it<Q.length;it++)Je=ye(Z,Q[it],Te),Je!==null&&(z=m(Je,z,it),Ke===null?je=Je:Ke.sibling=Je,Ke=Je);return Ot&&Ur(Z,it),je}for(Je=c(Z,Je);it<Q.length;it++)nn=Ne(Je,Z,it,Q[it],Te),nn!==null&&(n&&nn.alternate!==null&&Je.delete(nn.key===null?it:nn.key),z=m(nn,z,it),Ke===null?je=nn:Ke.sibling=nn,Ke=nn);return n&&Je.forEach(function(mr){return i(Z,mr)}),Ot&&Ur(Z,it),je}function Ve(Z,z,Q,Te){var je=le(Q);if(typeof je!="function")throw Error(t(150));if(Q=je.call(Q),Q==null)throw Error(t(151));for(var Ke=je=null,Je=z,it=z=0,nn=null,Mt=Q.next();Je!==null&&!Mt.done;it++,Mt=Q.next()){Je.index>it?(nn=Je,Je=null):nn=Je.sibling;var mr=ge(Z,Je,Mt.value,Te);if(mr===null){Je===null&&(Je=nn);break}n&&Je&&mr.alternate===null&&i(Z,Je),z=m(mr,z,it),Ke===null?je=mr:Ke.sibling=mr,Ke=mr,Je=nn}if(Mt.done)return a(Z,Je),Ot&&Ur(Z,it),je;if(Je===null){for(;!Mt.done;it++,Mt=Q.next())Mt=ye(Z,Mt.value,Te),Mt!==null&&(z=m(Mt,z,it),Ke===null?je=Mt:Ke.sibling=Mt,Ke=Mt);return Ot&&Ur(Z,it),je}for(Je=c(Z,Je);!Mt.done;it++,Mt=Q.next())Mt=Ne(Je,Z,it,Mt.value,Te),Mt!==null&&(n&&Mt.alternate!==null&&Je.delete(Mt.key===null?it:Mt.key),z=m(Mt,z,it),Ke===null?je=Mt:Ke.sibling=Mt,Ke=Mt);return n&&Je.forEach(function(a0){return i(Z,a0)}),Ot&&Ur(Z,it),je}function Wt(Z,z,Q,Te){if(typeof Q=="object"&&Q!==null&&Q.type===F&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case $:e:{for(var je=Q.key,Ke=z;Ke!==null;){if(Ke.key===je){if(je=Q.type,je===F){if(Ke.tag===7){a(Z,Ke.sibling),z=d(Ke,Q.props.children),z.return=Z,Z=z;break e}}else if(Ke.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===te&&Fd(je)===Ke.type){a(Z,Ke.sibling),z=d(Ke,Q.props),z.ref=Co(Z,Ke,Q),z.return=Z,Z=z;break e}a(Z,Ke);break}else i(Z,Ke);Ke=Ke.sibling}Q.type===F?(z=Vr(Q.props.children,Z.mode,Te,Q.key),z.return=Z,Z=z):(Te=nl(Q.type,Q.key,Q.props,null,Z.mode,Te),Te.ref=Co(Z,z,Q),Te.return=Z,Z=Te)}return E(Z);case k:e:{for(Ke=Q.key;z!==null;){if(z.key===Ke)if(z.tag===4&&z.stateNode.containerInfo===Q.containerInfo&&z.stateNode.implementation===Q.implementation){a(Z,z.sibling),z=d(z,Q.children||[]),z.return=Z,Z=z;break e}else{a(Z,z);break}else i(Z,z);z=z.sibling}z=Du(Q,Z.mode,Te),z.return=Z,Z=z}return E(Z);case te:return Ke=Q._init,Wt(Z,z,Ke(Q._payload),Te)}if($e(Q))return ze(Z,z,Q,Te);if(le(Q))return Ve(Z,z,Q,Te);Da(Z,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"?(Q=""+Q,z!==null&&z.tag===6?(a(Z,z.sibling),z=d(z,Q),z.return=Z,Z=z):(a(Z,z),z=Lu(Q,Z.mode,Te),z.return=Z,Z=z),E(Z)):a(Z,z)}return Wt}var Ms=Od(!0),kd=Od(!1),Na=rr(null),Ua=null,Es=null,Hc=null;function Vc(){Hc=Es=Ua=null}function Gc(n){var i=Na.current;Ft(Na),n._currentValue=i}function Wc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Ts(n,i){Ua=n,Hc=Es=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Cn=!0),n.firstContext=null)}function Xn(n){var i=n._currentValue;if(Hc!==n)if(n={context:n,memoizedValue:i,next:null},Es===null){if(Ua===null)throw Error(t(308));Es=n,Ua.dependencies={lanes:0,firstContext:n}}else Es=Es.next=n;return i}var Ir=null;function Xc(n){Ir===null?Ir=[n]:Ir.push(n)}function Bd(n,i,a,c){var d=i.interleaved;return d===null?(a.next=a,Xc(i)):(a.next=d.next,d.next=a),i.interleaved=a,Ni(n,c)}function Ni(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var ar=!1;function jc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function zd(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ui(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function lr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(xt&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,Ni(n,a)}return d=c.interleaved,d===null?(i.next=i,Xc(c)):(i.next=d.next,d.next=i),c.interleaved=i,Ni(n,a)}function Ia(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,oc(n,a)}}function Hd(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var E={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?d=m=E:m=m.next=E,a=a.next}while(a!==null);m===null?d=m=i:m=m.next=i}else d=m=i;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Fa(n,i,a,c){var d=n.updateQueue;ar=!1;var m=d.firstBaseUpdate,E=d.lastBaseUpdate,U=d.shared.pending;if(U!==null){d.shared.pending=null;var B=U,se=B.next;B.next=null,E===null?m=se:E.next=se,E=B;var ve=n.alternate;ve!==null&&(ve=ve.updateQueue,U=ve.lastBaseUpdate,U!==E&&(U===null?ve.firstBaseUpdate=se:U.next=se,ve.lastBaseUpdate=B))}if(m!==null){var ye=d.baseState;E=0,ve=se=B=null,U=m;do{var ge=U.lane,Ne=U.eventTime;if((c&ge)===ge){ve!==null&&(ve=ve.next={eventTime:Ne,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var ze=n,Ve=U;switch(ge=i,Ne=a,Ve.tag){case 1:if(ze=Ve.payload,typeof ze=="function"){ye=ze.call(Ne,ye,ge);break e}ye=ze;break e;case 3:ze.flags=ze.flags&-65537|128;case 0:if(ze=Ve.payload,ge=typeof ze=="function"?ze.call(Ne,ye,ge):ze,ge==null)break e;ye=ce({},ye,ge);break e;case 2:ar=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,ge=d.effects,ge===null?d.effects=[U]:ge.push(U))}else Ne={eventTime:Ne,lane:ge,tag:U.tag,payload:U.payload,callback:U.callback,next:null},ve===null?(se=ve=Ne,B=ye):ve=ve.next=Ne,E|=ge;if(U=U.next,U===null){if(U=d.shared.pending,U===null)break;ge=U,U=ge.next,ge.next=null,d.lastBaseUpdate=ge,d.shared.pending=null}}while(!0);if(ve===null&&(B=ye),d.baseState=B,d.firstBaseUpdate=se,d.lastBaseUpdate=ve,i=d.shared.interleaved,i!==null){d=i;do E|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);kr|=E,n.lanes=E,n.memoizedState=ye}}function Vd(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=a,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var Ro={},_i=rr(Ro),bo=rr(Ro),Po=rr(Ro);function Fr(n){if(n===Ro)throw Error(t(174));return n}function Yc(n,i){switch(Nt(Po,i),Nt(bo,n),Nt(_i,Ro),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ge(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ge(i,n)}Ft(_i),Nt(_i,i)}function ws(){Ft(_i),Ft(bo),Ft(Po)}function Gd(n){Fr(Po.current);var i=Fr(_i.current),a=Ge(i,n.type);i!==a&&(Nt(bo,n),Nt(_i,a))}function qc(n){bo.current===n&&(Ft(_i),Ft(bo))}var kt=rr(0);function Oa(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var $c=[];function Zc(){for(var n=0;n<$c.length;n++)$c[n]._workInProgressVersionPrimary=null;$c.length=0}var ka=A.ReactCurrentDispatcher,Kc=A.ReactCurrentBatchConfig,Or=0,Bt=null,$t=null,en=null,Ba=!1,Lo=!1,Do=0,bv=0;function hn(){throw Error(t(321))}function Jc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ei(n[a],i[a]))return!1;return!0}function Qc(n,i,a,c,d,m){if(Or=m,Bt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,ka.current=n===null||n.memoizedState===null?Nv:Uv,n=a(c,d),Lo){m=0;do{if(Lo=!1,Do=0,25<=m)throw Error(t(301));m+=1,en=$t=null,i.updateQueue=null,ka.current=Iv,n=a(c,d)}while(Lo)}if(ka.current=Va,i=$t!==null&&$t.next!==null,Or=0,en=$t=Bt=null,Ba=!1,i)throw Error(t(300));return n}function eu(){var n=Do!==0;return Do=0,n}function vi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?Bt.memoizedState=en=n:en=en.next=n,en}function jn(){if($t===null){var n=Bt.alternate;n=n!==null?n.memoizedState:null}else n=$t.next;var i=en===null?Bt.memoizedState:en.next;if(i!==null)en=i,$t=n;else{if(n===null)throw Error(t(310));$t=n,n={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},en===null?Bt.memoizedState=en=n:en=en.next=n}return en}function No(n,i){return typeof i=="function"?i(n):i}function tu(n){var i=jn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=$t,d=c.baseQueue,m=a.pending;if(m!==null){if(d!==null){var E=d.next;d.next=m.next,m.next=E}c.baseQueue=d=m,a.pending=null}if(d!==null){m=d.next,c=c.baseState;var U=E=null,B=null,se=m;do{var ve=se.lane;if((Or&ve)===ve)B!==null&&(B=B.next={lane:0,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null}),c=se.hasEagerState?se.eagerState:n(c,se.action);else{var ye={lane:ve,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null};B===null?(U=B=ye,E=c):B=B.next=ye,Bt.lanes|=ve,kr|=ve}se=se.next}while(se!==null&&se!==m);B===null?E=c:B.next=U,ei(c,i.memoizedState)||(Cn=!0),i.memoizedState=c,i.baseState=E,i.baseQueue=B,a.lastRenderedState=c}if(n=a.interleaved,n!==null){d=n;do m=d.lane,Bt.lanes|=m,kr|=m,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function nu(n){var i=jn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,d=a.pending,m=i.memoizedState;if(d!==null){a.pending=null;var E=d=d.next;do m=n(m,E.action),E=E.next;while(E!==d);ei(m,i.memoizedState)||(Cn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,c]}function Wd(){}function Xd(n,i){var a=Bt,c=jn(),d=i(),m=!ei(c.memoizedState,d);if(m&&(c.memoizedState=d,Cn=!0),c=c.queue,iu(qd.bind(null,a,c,n),[n]),c.getSnapshot!==i||m||en!==null&&en.memoizedState.tag&1){if(a.flags|=2048,Uo(9,Yd.bind(null,a,c,d,i),void 0,null),tn===null)throw Error(t(349));(Or&30)!==0||jd(a,i,d)}return d}function jd(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Bt.updateQueue,i===null?(i={lastEffect:null,stores:null},Bt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Yd(n,i,a,c){i.value=a,i.getSnapshot=c,$d(i)&&Zd(n)}function qd(n,i,a){return a(function(){$d(i)&&Zd(n)})}function $d(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ei(n,a)}catch{return!0}}function Zd(n){var i=Ni(n,1);i!==null&&si(i,n,1,-1)}function Kd(n){var i=vi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:No,lastRenderedState:n},i.queue=n,n=n.dispatch=Dv.bind(null,Bt,n),[i.memoizedState,n]}function Uo(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Bt.updateQueue,i===null?(i={lastEffect:null,stores:null},Bt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Jd(){return jn().memoizedState}function za(n,i,a,c){var d=vi();Bt.flags|=n,d.memoizedState=Uo(1|i,a,void 0,c===void 0?null:c)}function Ha(n,i,a,c){var d=jn();c=c===void 0?null:c;var m=void 0;if($t!==null){var E=$t.memoizedState;if(m=E.destroy,c!==null&&Jc(c,E.deps)){d.memoizedState=Uo(i,a,m,c);return}}Bt.flags|=n,d.memoizedState=Uo(1|i,a,m,c)}function Qd(n,i){return za(8390656,8,n,i)}function iu(n,i){return Ha(2048,8,n,i)}function ep(n,i){return Ha(4,2,n,i)}function tp(n,i){return Ha(4,4,n,i)}function np(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function ip(n,i,a){return a=a!=null?a.concat([n]):null,Ha(4,4,np.bind(null,i,n),a)}function ru(){}function rp(n,i){var a=jn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Jc(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function sp(n,i){var a=jn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Jc(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function op(n,i,a){return(Or&21)===0?(n.baseState&&(n.baseState=!1,Cn=!0),n.memoizedState=a):(ei(a,i)||(a=xn(),Bt.lanes|=a,kr|=a,n.baseState=!0),i)}function Pv(n,i){var a=Ct;Ct=a!==0&&4>a?a:4,n(!0);var c=Kc.transition;Kc.transition={};try{n(!1),i()}finally{Ct=a,Kc.transition=c}}function ap(){return jn().memoizedState}function Lv(n,i,a){var c=fr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},lp(n))cp(i,a);else if(a=Bd(n,i,a,c),a!==null){var d=Sn();si(a,n,c,d),up(a,i,c)}}function Dv(n,i,a){var c=fr(n),d={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(lp(n))cp(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var E=i.lastRenderedState,U=m(E,a);if(d.hasEagerState=!0,d.eagerState=U,ei(U,E)){var B=i.interleaved;B===null?(d.next=d,Xc(i)):(d.next=B.next,B.next=d),i.interleaved=d;return}}catch{}finally{}a=Bd(n,i,d,c),a!==null&&(d=Sn(),si(a,n,c,d),up(a,i,c))}}function lp(n){var i=n.alternate;return n===Bt||i!==null&&i===Bt}function cp(n,i){Lo=Ba=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function up(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,oc(n,a)}}var Va={readContext:Xn,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useInsertionEffect:hn,useLayoutEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useMutableSource:hn,useSyncExternalStore:hn,useId:hn,unstable_isNewReconciler:!1},Nv={readContext:Xn,useCallback:function(n,i){return vi().memoizedState=[n,i===void 0?null:i],n},useContext:Xn,useEffect:Qd,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,za(4194308,4,np.bind(null,i,n),a)},useLayoutEffect:function(n,i){return za(4194308,4,n,i)},useInsertionEffect:function(n,i){return za(4,2,n,i)},useMemo:function(n,i){var a=vi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=vi();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Lv.bind(null,Bt,n),[c.memoizedState,n]},useRef:function(n){var i=vi();return n={current:n},i.memoizedState=n},useState:Kd,useDebugValue:ru,useDeferredValue:function(n){return vi().memoizedState=n},useTransition:function(){var n=Kd(!1),i=n[0];return n=Pv.bind(null,n[1]),vi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Bt,d=vi();if(Ot){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),tn===null)throw Error(t(349));(Or&30)!==0||jd(c,i,a)}d.memoizedState=a;var m={value:a,getSnapshot:i};return d.queue=m,Qd(qd.bind(null,c,m,n),[n]),c.flags|=2048,Uo(9,Yd.bind(null,c,m,a,i),void 0,null),a},useId:function(){var n=vi(),i=tn.identifierPrefix;if(Ot){var a=Di,c=Li;a=(c&~(1<<32-at(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Do++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=bv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Uv={readContext:Xn,useCallback:rp,useContext:Xn,useEffect:iu,useImperativeHandle:ip,useInsertionEffect:ep,useLayoutEffect:tp,useMemo:sp,useReducer:tu,useRef:Jd,useState:function(){return tu(No)},useDebugValue:ru,useDeferredValue:function(n){var i=jn();return op(i,$t.memoizedState,n)},useTransition:function(){var n=tu(No)[0],i=jn().memoizedState;return[n,i]},useMutableSource:Wd,useSyncExternalStore:Xd,useId:ap,unstable_isNewReconciler:!1},Iv={readContext:Xn,useCallback:rp,useContext:Xn,useEffect:iu,useImperativeHandle:ip,useInsertionEffect:ep,useLayoutEffect:tp,useMemo:sp,useReducer:nu,useRef:Jd,useState:function(){return nu(No)},useDebugValue:ru,useDeferredValue:function(n){var i=jn();return $t===null?i.memoizedState=n:op(i,$t.memoizedState,n)},useTransition:function(){var n=nu(No)[0],i=jn().memoizedState;return[n,i]},useMutableSource:Wd,useSyncExternalStore:Xd,useId:ap,unstable_isNewReconciler:!1};function ni(n,i){if(n&&n.defaultProps){i=ce({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function su(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:ce({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Ga={isMounted:function(n){return(n=n._reactInternals)?pi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Sn(),d=fr(n),m=Ui(c,d);m.payload=i,a!=null&&(m.callback=a),i=lr(n,m,d),i!==null&&(si(i,n,d,c),Ia(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Sn(),d=fr(n),m=Ui(c,d);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=lr(n,m,d),i!==null&&(si(i,n,d,c),Ia(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Sn(),c=fr(n),d=Ui(a,c);d.tag=2,i!=null&&(d.callback=i),i=lr(n,d,c),i!==null&&(si(i,n,c,a),Ia(i,n,c))}};function hp(n,i,a,c,d,m,E){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,E):i.prototype&&i.prototype.isPureReactComponent?!yo(a,c)||!yo(d,m):!0}function fp(n,i,a){var c=!1,d=sr,m=i.contextType;return typeof m=="object"&&m!==null?m=Xn(m):(d=An(i)?Dr:un.current,c=i.contextTypes,m=(c=c!=null)?vs(n,d):sr),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ga,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function dp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Ga.enqueueReplaceState(i,i.state,null)}function ou(n,i,a,c){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},jc(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=Xn(m):(m=An(i)?Dr:un.current,d.context=vs(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(su(n,i,m,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Ga.enqueueReplaceState(d,d.state,null),Fa(n,a,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function As(n,i){try{var a="",c=i;do a+=fe(c),c=c.return;while(c);var d=a}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function au(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function lu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Fv=typeof WeakMap=="function"?WeakMap:Map;function pp(n,i,a){a=Ui(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Za||(Za=!0,Eu=c),lu(n,i)},a}function mp(n,i,a){a=Ui(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;a.payload=function(){return c(d)},a.callback=function(){lu(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){lu(n,i),typeof c!="function"&&(ur===null?ur=new Set([this]):ur.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),a}function gp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new Fv;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(a)||(d.add(a),n=Zv.bind(null,n,i,a),i.then(n,n))}function _p(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function vp(n,i,a,c,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Ui(-1,1),i.tag=2,lr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var Ov=A.ReactCurrentOwner,Cn=!1;function yn(n,i,a,c){i.child=n===null?kd(i,null,a,c):Ms(i,n.child,a,c)}function xp(n,i,a,c,d){a=a.render;var m=i.ref;return Ts(i,d),c=Qc(n,i,a,c,m,d),a=eu(),n!==null&&!Cn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Ii(n,i,d)):(Ot&&a&&Fc(i),i.flags|=1,yn(n,i,c,d),i.child)}function yp(n,i,a,c,d){if(n===null){var m=a.type;return typeof m=="function"&&!Pu(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,Sp(n,i,m,c,d)):(n=nl(a.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&d)===0){var E=m.memoizedProps;if(a=a.compare,a=a!==null?a:yo,a(E,c)&&n.ref===i.ref)return Ii(n,i,d)}return i.flags|=1,n=pr(m,c),n.ref=i.ref,n.return=i,i.child=n}function Sp(n,i,a,c,d){if(n!==null){var m=n.memoizedProps;if(yo(m,c)&&n.ref===i.ref)if(Cn=!1,i.pendingProps=c=m,(n.lanes&d)!==0)(n.flags&131072)!==0&&(Cn=!0);else return i.lanes=n.lanes,Ii(n,i,d)}return cu(n,i,a,c,d)}function Mp(n,i,a){var c=i.pendingProps,d=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(Rs,kn),kn|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Nt(Rs,kn),kn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:a,Nt(Rs,kn),kn|=c}else m!==null?(c=m.baseLanes|a,i.memoizedState=null):c=a,Nt(Rs,kn),kn|=c;return yn(n,i,d,a),i.child}function Ep(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function cu(n,i,a,c,d){var m=An(a)?Dr:un.current;return m=vs(i,m),Ts(i,d),a=Qc(n,i,a,c,m,d),c=eu(),n!==null&&!Cn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Ii(n,i,d)):(Ot&&c&&Fc(i),i.flags|=1,yn(n,i,a,d),i.child)}function Tp(n,i,a,c,d){if(An(a)){var m=!0;Ca(i)}else m=!1;if(Ts(i,d),i.stateNode===null)Xa(n,i),fp(i,a,c),ou(i,a,c,d),c=!0;else if(n===null){var E=i.stateNode,U=i.memoizedProps;E.props=U;var B=E.context,se=a.contextType;typeof se=="object"&&se!==null?se=Xn(se):(se=An(a)?Dr:un.current,se=vs(i,se));var ve=a.getDerivedStateFromProps,ye=typeof ve=="function"||typeof E.getSnapshotBeforeUpdate=="function";ye||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(U!==c||B!==se)&&dp(i,E,c,se),ar=!1;var ge=i.memoizedState;E.state=ge,Fa(i,c,E,d),B=i.memoizedState,U!==c||ge!==B||wn.current||ar?(typeof ve=="function"&&(su(i,a,ve,c),B=i.memoizedState),(U=ar||hp(i,a,U,c,ge,B,se))?(ye||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=B),E.props=c,E.state=B,E.context=se,c=U):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{E=i.stateNode,zd(n,i),U=i.memoizedProps,se=i.type===i.elementType?U:ni(i.type,U),E.props=se,ye=i.pendingProps,ge=E.context,B=a.contextType,typeof B=="object"&&B!==null?B=Xn(B):(B=An(a)?Dr:un.current,B=vs(i,B));var Ne=a.getDerivedStateFromProps;(ve=typeof Ne=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(U!==ye||ge!==B)&&dp(i,E,c,B),ar=!1,ge=i.memoizedState,E.state=ge,Fa(i,c,E,d);var ze=i.memoizedState;U!==ye||ge!==ze||wn.current||ar?(typeof Ne=="function"&&(su(i,a,Ne,c),ze=i.memoizedState),(se=ar||hp(i,a,se,c,ge,ze,B)||!1)?(ve||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(c,ze,B),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(c,ze,B)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||U===n.memoizedProps&&ge===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ge===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=ze),E.props=c,E.state=ze,E.context=B,c=se):(typeof E.componentDidUpdate!="function"||U===n.memoizedProps&&ge===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ge===n.memoizedState||(i.flags|=1024),c=!1)}return uu(n,i,a,c,m,d)}function uu(n,i,a,c,d,m){Ep(n,i);var E=(i.flags&128)!==0;if(!c&&!E)return d&&bd(i,a,!1),Ii(n,i,m);c=i.stateNode,Ov.current=i;var U=E&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&E?(i.child=Ms(i,n.child,null,m),i.child=Ms(i,null,U,m)):yn(n,i,U,m),i.memoizedState=c.state,d&&bd(i,a,!0),i.child}function wp(n){var i=n.stateNode;i.pendingContext?Cd(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Cd(n,i.context,!1),Yc(n,i.containerInfo)}function Ap(n,i,a,c,d){return Ss(),zc(d),i.flags|=256,yn(n,i,a,c),i.child}var hu={dehydrated:null,treeContext:null,retryLane:0};function fu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Cp(n,i,a){var c=i.pendingProps,d=kt.current,m=!1,E=(i.flags&128)!==0,U;if((U=E)||(U=n!==null&&n.memoizedState===null?!1:(d&2)!==0),U?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Nt(kt,d&1),n===null)return Bc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=c.children,n=c.fallback,m?(c=i.mode,m=i.child,E={mode:"hidden",children:E},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=E):m=il(E,c,0,null),n=Vr(n,c,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=fu(a),i.memoizedState=hu,n):du(i,E));if(d=n.memoizedState,d!==null&&(U=d.dehydrated,U!==null))return kv(n,i,E,c,U,d,a);if(m){m=c.fallback,E=i.mode,d=n.child,U=d.sibling;var B={mode:"hidden",children:c.children};return(E&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=B,i.deletions=null):(c=pr(d,B),c.subtreeFlags=d.subtreeFlags&14680064),U!==null?m=pr(U,m):(m=Vr(m,E,a,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,E=n.child.memoizedState,E=E===null?fu(a):{baseLanes:E.baseLanes|a,cachePool:null,transitions:E.transitions},m.memoizedState=E,m.childLanes=n.childLanes&~a,i.memoizedState=hu,c}return m=n.child,n=m.sibling,c=pr(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function du(n,i){return i=il({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Wa(n,i,a,c){return c!==null&&zc(c),Ms(i,n.child,null,a),n=du(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function kv(n,i,a,c,d,m,E){if(a)return i.flags&256?(i.flags&=-257,c=au(Error(t(422))),Wa(n,i,E,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,d=i.mode,c=il({mode:"visible",children:c.children},d,0,null),m=Vr(m,d,E,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&Ms(i,n.child,null,E),i.child.memoizedState=fu(E),i.memoizedState=hu,m);if((i.mode&1)===0)return Wa(n,i,E,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var U=c.dgst;return c=U,m=Error(t(419)),c=au(m,c,void 0),Wa(n,i,E,c)}if(U=(E&n.childLanes)!==0,Cn||U){if(c=tn,c!==null){switch(E&-E){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|E))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,Ni(n,d),si(c,n,d,-1))}return bu(),c=au(Error(t(421))),Wa(n,i,E,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=Kv.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,On=ir(d.nextSibling),Fn=i,Ot=!0,ti=null,n!==null&&(Gn[Wn++]=Li,Gn[Wn++]=Di,Gn[Wn++]=Nr,Li=n.id,Di=n.overflow,Nr=i),i=du(i,c.children),i.flags|=4096,i)}function Rp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Wc(n.return,i,a)}function pu(n,i,a,c,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=a,m.tailMode=d)}function bp(n,i,a){var c=i.pendingProps,d=c.revealOrder,m=c.tail;if(yn(n,i,c.children,a),c=kt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Rp(n,a,i);else if(n.tag===19)Rp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Nt(kt,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&Oa(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),pu(i,!1,d,a,m);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Oa(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}pu(i,!0,a,null,m);break;case"together":pu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Xa(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Ii(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),kr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=pr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=pr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Bv(n,i,a){switch(i.tag){case 3:wp(i),Ss();break;case 5:Gd(i);break;case 1:An(i.type)&&Ca(i);break;case 4:Yc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;Nt(Na,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Nt(kt,kt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Cp(n,i,a):(Nt(kt,kt.current&1),n=Ii(n,i,a),n!==null?n.sibling:null);Nt(kt,kt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return bp(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Nt(kt,kt.current),c)break;return null;case 22:case 23:return i.lanes=0,Mp(n,i,a)}return Ii(n,i,a)}var Pp,mu,Lp,Dp;Pp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},mu=function(){},Lp=function(n,i,a,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,Fr(_i.current);var m=null;switch(a){case"input":d=j(n,d),c=j(n,c),m=[];break;case"select":d=ce({},d,{value:void 0}),c=ce({},c,{value:void 0}),m=[];break;case"textarea":d=w(n,d),c=w(n,c),m=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Ta)}ft(a,c);var E;a=null;for(se in d)if(!c.hasOwnProperty(se)&&d.hasOwnProperty(se)&&d[se]!=null)if(se==="style"){var U=d[se];for(E in U)U.hasOwnProperty(E)&&(a||(a={}),a[E]="")}else se!=="dangerouslySetInnerHTML"&&se!=="children"&&se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&se!=="autoFocus"&&(o.hasOwnProperty(se)?m||(m=[]):(m=m||[]).push(se,null));for(se in c){var B=c[se];if(U=d!=null?d[se]:void 0,c.hasOwnProperty(se)&&B!==U&&(B!=null||U!=null))if(se==="style")if(U){for(E in U)!U.hasOwnProperty(E)||B&&B.hasOwnProperty(E)||(a||(a={}),a[E]="");for(E in B)B.hasOwnProperty(E)&&U[E]!==B[E]&&(a||(a={}),a[E]=B[E])}else a||(m||(m=[]),m.push(se,a)),a=B;else se==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,U=U?U.__html:void 0,B!=null&&U!==B&&(m=m||[]).push(se,B)):se==="children"?typeof B!="string"&&typeof B!="number"||(m=m||[]).push(se,""+B):se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&(o.hasOwnProperty(se)?(B!=null&&se==="onScroll"&&It("scroll",n),m||U===B||(m=[])):(m=m||[]).push(se,B))}a&&(m=m||[]).push("style",a);var se=m;(i.updateQueue=se)&&(i.flags|=4)}},Dp=function(n,i,a,c){a!==c&&(i.flags|=4)};function Io(n,i){if(!Ot)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function fn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function zv(n,i,a){var c=i.pendingProps;switch(Oc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(i),null;case 1:return An(i.type)&&Aa(),fn(i),null;case 3:return c=i.stateNode,ws(),Ft(wn),Ft(un),Zc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(La(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ti!==null&&(Au(ti),ti=null))),mu(n,i),fn(i),null;case 5:qc(i);var d=Fr(Po.current);if(a=i.type,n!==null&&i.stateNode!=null)Lp(n,i,a,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return fn(i),null}if(n=Fr(_i.current),La(i)){c=i.stateNode,a=i.type;var m=i.memoizedProps;switch(c[gi]=i,c[wo]=m,n=(i.mode&1)!==0,a){case"dialog":It("cancel",c),It("close",c);break;case"iframe":case"object":case"embed":It("load",c);break;case"video":case"audio":for(d=0;d<Mo.length;d++)It(Mo[d],c);break;case"source":It("error",c);break;case"img":case"image":case"link":It("error",c),It("load",c);break;case"details":It("toggle",c);break;case"input":_n(c,m),It("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},It("invalid",c);break;case"textarea":ne(c,m),It("invalid",c)}ft(a,m),d=null;for(var E in m)if(m.hasOwnProperty(E)){var U=m[E];E==="children"?typeof U=="string"?c.textContent!==U&&(m.suppressHydrationWarning!==!0&&Ea(c.textContent,U,n),d=["children",U]):typeof U=="number"&&c.textContent!==""+U&&(m.suppressHydrationWarning!==!0&&Ea(c.textContent,U,n),d=["children",""+U]):o.hasOwnProperty(E)&&U!=null&&E==="onScroll"&&It("scroll",c)}switch(a){case"input":Rt(c),Ze(c,m,!0);break;case"textarea":Rt(c),_e(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=Ta)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{E=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=de(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=E.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=E.createElement(a,{is:c.is}):(n=E.createElement(a),a==="select"&&(E=n,c.multiple?E.multiple=!0:c.size&&(E.size=c.size))):n=E.createElementNS(n,a),n[gi]=i,n[wo]=c,Pp(n,i,!1,!1),i.stateNode=n;e:{switch(E=st(a,c),a){case"dialog":It("cancel",n),It("close",n),d=c;break;case"iframe":case"object":case"embed":It("load",n),d=c;break;case"video":case"audio":for(d=0;d<Mo.length;d++)It(Mo[d],n);d=c;break;case"source":It("error",n),d=c;break;case"img":case"image":case"link":It("error",n),It("load",n),d=c;break;case"details":It("toggle",n),d=c;break;case"input":_n(n,c),d=j(n,c),It("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=ce({},c,{value:void 0}),It("invalid",n);break;case"textarea":ne(n,c),d=w(n,c),It("invalid",n);break;default:d=c}ft(a,d),U=d;for(m in U)if(U.hasOwnProperty(m)){var B=U[m];m==="style"?tt(n,B):m==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,B!=null&&Fe(n,B)):m==="children"?typeof B=="string"?(a!=="textarea"||B!=="")&&ut(n,B):typeof B=="number"&&ut(n,""+B):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?B!=null&&m==="onScroll"&&It("scroll",n):B!=null&&P(n,m,B,E))}switch(a){case"input":Rt(n),Ze(n,c,!1);break;case"textarea":Rt(n),_e(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Ce(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?D(n,!!c.multiple,m,!1):c.defaultValue!=null&&D(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=Ta)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return fn(i),null;case 6:if(n&&i.stateNode!=null)Dp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Fr(Po.current),Fr(_i.current),La(i)){if(c=i.stateNode,a=i.memoizedProps,c[gi]=i,(m=c.nodeValue!==a)&&(n=Fn,n!==null))switch(n.tag){case 3:Ea(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ea(c.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[gi]=i,i.stateNode=c}return fn(i),null;case 13:if(Ft(kt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ot&&On!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Id(),Ss(),i.flags|=98560,m=!1;else if(m=La(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[gi]=i}else Ss(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;fn(i),m=!1}else ti!==null&&(Au(ti),ti=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(kt.current&1)!==0?Zt===0&&(Zt=3):bu())),i.updateQueue!==null&&(i.flags|=4),fn(i),null);case 4:return ws(),mu(n,i),n===null&&Eo(i.stateNode.containerInfo),fn(i),null;case 10:return Gc(i.type._context),fn(i),null;case 17:return An(i.type)&&Aa(),fn(i),null;case 19:if(Ft(kt),m=i.memoizedState,m===null)return fn(i),null;if(c=(i.flags&128)!==0,E=m.rendering,E===null)if(c)Io(m,!1);else{if(Zt!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(E=Oa(n),E!==null){for(i.flags|=128,Io(m,!1),c=E.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)m=a,n=c,m.flags&=14680066,E=m.alternate,E===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=E.childLanes,m.lanes=E.lanes,m.child=E.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=E.memoizedProps,m.memoizedState=E.memoizedState,m.updateQueue=E.updateQueue,m.type=E.type,n=E.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Nt(kt,kt.current&1|2),i.child}n=n.sibling}m.tail!==null&&Me()>bs&&(i.flags|=128,c=!0,Io(m,!1),i.lanes=4194304)}else{if(!c)if(n=Oa(E),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Io(m,!0),m.tail===null&&m.tailMode==="hidden"&&!E.alternate&&!Ot)return fn(i),null}else 2*Me()-m.renderingStartTime>bs&&a!==1073741824&&(i.flags|=128,c=!0,Io(m,!1),i.lanes=4194304);m.isBackwards?(E.sibling=i.child,i.child=E):(a=m.last,a!==null?a.sibling=E:i.child=E,m.last=E)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=Me(),i.sibling=null,a=kt.current,Nt(kt,c?a&1|2:a&1),i):(fn(i),null);case 22:case 23:return Ru(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(kn&1073741824)!==0&&(fn(i),i.subtreeFlags&6&&(i.flags|=8192)):fn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Hv(n,i){switch(Oc(i),i.tag){case 1:return An(i.type)&&Aa(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ws(),Ft(wn),Ft(un),Zc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return qc(i),null;case 13:if(Ft(kt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ss()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ft(kt),null;case 4:return ws(),null;case 10:return Gc(i.type._context),null;case 22:case 23:return Ru(),null;case 24:return null;default:return null}}var ja=!1,dn=!1,Vv=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Cs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Vt(n,i,c)}else a.current=null}function gu(n,i,a){try{a()}catch(c){Vt(n,i,c)}}var Np=!1;function Gv(n,i){if(Rc=fa,n=hd(),yc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var E=0,U=-1,B=-1,se=0,ve=0,ye=n,ge=null;t:for(;;){for(var Ne;ye!==a||d!==0&&ye.nodeType!==3||(U=E+d),ye!==m||c!==0&&ye.nodeType!==3||(B=E+c),ye.nodeType===3&&(E+=ye.nodeValue.length),(Ne=ye.firstChild)!==null;)ge=ye,ye=Ne;for(;;){if(ye===n)break t;if(ge===a&&++se===d&&(U=E),ge===m&&++ve===c&&(B=E),(Ne=ye.nextSibling)!==null)break;ye=ge,ge=ye.parentNode}ye=Ne}a=U===-1||B===-1?null:{start:U,end:B}}else a=null}a=a||{start:0,end:0}}else a=null;for(bc={focusedElem:n,selectionRange:a},fa=!1,Oe=i;Oe!==null;)if(i=Oe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Oe=n;else for(;Oe!==null;){i=Oe;try{var ze=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ze!==null){var Ve=ze.memoizedProps,Wt=ze.memoizedState,Z=i.stateNode,z=Z.getSnapshotBeforeUpdate(i.elementType===i.type?Ve:ni(i.type,Ve),Wt);Z.__reactInternalSnapshotBeforeUpdate=z}break;case 3:var Q=i.stateNode.containerInfo;Q.nodeType===1?Q.textContent="":Q.nodeType===9&&Q.documentElement&&Q.removeChild(Q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Te){Vt(i,i.return,Te)}if(n=i.sibling,n!==null){n.return=i.return,Oe=n;break}Oe=i.return}return ze=Np,Np=!1,ze}function Fo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&gu(i,a,m)}d=d.next}while(d!==c)}}function Ya(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function _u(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Up(n){var i=n.alternate;i!==null&&(n.alternate=null,Up(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[gi],delete i[wo],delete i[Nc],delete i[wv],delete i[Av])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Ip(n){return n.tag===5||n.tag===3||n.tag===4}function Fp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Ip(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function vu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Ta));else if(c!==4&&(n=n.child,n!==null))for(vu(n,i,a),n=n.sibling;n!==null;)vu(n,i,a),n=n.sibling}function xu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(xu(n,i,a),n=n.sibling;n!==null;)xu(n,i,a),n=n.sibling}var sn=null,ii=!1;function cr(n,i,a){for(a=a.child;a!==null;)Op(n,i,a),a=a.sibling}function Op(n,i,a){if(gt&&typeof gt.onCommitFiberUnmount=="function")try{gt.onCommitFiberUnmount(Et,a)}catch{}switch(a.tag){case 5:dn||Cs(a,i);case 6:var c=sn,d=ii;sn=null,cr(n,i,a),sn=c,ii=d,sn!==null&&(ii?(n=sn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):sn.removeChild(a.stateNode));break;case 18:sn!==null&&(ii?(n=sn,a=a.stateNode,n.nodeType===8?Dc(n.parentNode,a):n.nodeType===1&&Dc(n,a),po(n)):Dc(sn,a.stateNode));break;case 4:c=sn,d=ii,sn=a.stateNode.containerInfo,ii=!0,cr(n,i,a),sn=c,ii=d;break;case 0:case 11:case 14:case 15:if(!dn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var m=d,E=m.destroy;m=m.tag,E!==void 0&&((m&2)!==0||(m&4)!==0)&&gu(a,i,E),d=d.next}while(d!==c)}cr(n,i,a);break;case 1:if(!dn&&(Cs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(U){Vt(a,i,U)}cr(n,i,a);break;case 21:cr(n,i,a);break;case 22:a.mode&1?(dn=(c=dn)||a.memoizedState!==null,cr(n,i,a),dn=c):cr(n,i,a);break;default:cr(n,i,a)}}function kp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Vv),i.forEach(function(c){var d=Jv.bind(null,n,c);a.has(c)||(a.add(c),c.then(d,d))})}}function ri(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c];try{var m=n,E=i,U=E;e:for(;U!==null;){switch(U.tag){case 5:sn=U.stateNode,ii=!1;break e;case 3:sn=U.stateNode.containerInfo,ii=!0;break e;case 4:sn=U.stateNode.containerInfo,ii=!0;break e}U=U.return}if(sn===null)throw Error(t(160));Op(m,E,d),sn=null,ii=!1;var B=d.alternate;B!==null&&(B.return=null),d.return=null}catch(se){Vt(d,i,se)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Bp(i,n),i=i.sibling}function Bp(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ri(i,n),xi(n),c&4){try{Fo(3,n,n.return),Ya(3,n)}catch(Ve){Vt(n,n.return,Ve)}try{Fo(5,n,n.return)}catch(Ve){Vt(n,n.return,Ve)}}break;case 1:ri(i,n),xi(n),c&512&&a!==null&&Cs(a,a.return);break;case 5:if(ri(i,n),xi(n),c&512&&a!==null&&Cs(a,a.return),n.flags&32){var d=n.stateNode;try{ut(d,"")}catch(Ve){Vt(n,n.return,Ve)}}if(c&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,E=a!==null?a.memoizedProps:m,U=n.type,B=n.updateQueue;if(n.updateQueue=null,B!==null)try{U==="input"&&m.type==="radio"&&m.name!=null&&pt(d,m),st(U,E);var se=st(U,m);for(E=0;E<B.length;E+=2){var ve=B[E],ye=B[E+1];ve==="style"?tt(d,ye):ve==="dangerouslySetInnerHTML"?Fe(d,ye):ve==="children"?ut(d,ye):P(d,ve,ye,se)}switch(U){case"input":ht(d,m);break;case"textarea":me(d,m);break;case"select":var ge=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var Ne=m.value;Ne!=null?D(d,!!m.multiple,Ne,!1):ge!==!!m.multiple&&(m.defaultValue!=null?D(d,!!m.multiple,m.defaultValue,!0):D(d,!!m.multiple,m.multiple?[]:"",!1))}d[wo]=m}catch(Ve){Vt(n,n.return,Ve)}}break;case 6:if(ri(i,n),xi(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch(Ve){Vt(n,n.return,Ve)}}break;case 3:if(ri(i,n),xi(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{po(i.containerInfo)}catch(Ve){Vt(n,n.return,Ve)}break;case 4:ri(i,n),xi(n);break;case 13:ri(i,n),xi(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(Mu=Me())),c&4&&kp(n);break;case 22:if(ve=a!==null&&a.memoizedState!==null,n.mode&1?(dn=(se=dn)||ve,ri(i,n),dn=se):ri(i,n),xi(n),c&8192){if(se=n.memoizedState!==null,(n.stateNode.isHidden=se)&&!ve&&(n.mode&1)!==0)for(Oe=n,ve=n.child;ve!==null;){for(ye=Oe=ve;Oe!==null;){switch(ge=Oe,Ne=ge.child,ge.tag){case 0:case 11:case 14:case 15:Fo(4,ge,ge.return);break;case 1:Cs(ge,ge.return);var ze=ge.stateNode;if(typeof ze.componentWillUnmount=="function"){c=ge,a=ge.return;try{i=c,ze.props=i.memoizedProps,ze.state=i.memoizedState,ze.componentWillUnmount()}catch(Ve){Vt(c,a,Ve)}}break;case 5:Cs(ge,ge.return);break;case 22:if(ge.memoizedState!==null){Vp(ye);continue}}Ne!==null?(Ne.return=ge,Oe=Ne):Vp(ye)}ve=ve.sibling}e:for(ve=null,ye=n;;){if(ye.tag===5){if(ve===null){ve=ye;try{d=ye.stateNode,se?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(U=ye.stateNode,B=ye.memoizedProps.style,E=B!=null&&B.hasOwnProperty("display")?B.display:null,U.style.display=et("display",E))}catch(Ve){Vt(n,n.return,Ve)}}}else if(ye.tag===6){if(ve===null)try{ye.stateNode.nodeValue=se?"":ye.memoizedProps}catch(Ve){Vt(n,n.return,Ve)}}else if((ye.tag!==22&&ye.tag!==23||ye.memoizedState===null||ye===n)&&ye.child!==null){ye.child.return=ye,ye=ye.child;continue}if(ye===n)break e;for(;ye.sibling===null;){if(ye.return===null||ye.return===n)break e;ve===ye&&(ve=null),ye=ye.return}ve===ye&&(ve=null),ye.sibling.return=ye.return,ye=ye.sibling}}break;case 19:ri(i,n),xi(n),c&4&&kp(n);break;case 21:break;default:ri(i,n),xi(n)}}function xi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Ip(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(ut(d,""),c.flags&=-33);var m=Fp(n);xu(n,m,d);break;case 3:case 4:var E=c.stateNode.containerInfo,U=Fp(n);vu(n,U,E);break;default:throw Error(t(161))}}catch(B){Vt(n,n.return,B)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Wv(n,i,a){Oe=n,zp(n)}function zp(n,i,a){for(var c=(n.mode&1)!==0;Oe!==null;){var d=Oe,m=d.child;if(d.tag===22&&c){var E=d.memoizedState!==null||ja;if(!E){var U=d.alternate,B=U!==null&&U.memoizedState!==null||dn;U=ja;var se=dn;if(ja=E,(dn=B)&&!se)for(Oe=d;Oe!==null;)E=Oe,B=E.child,E.tag===22&&E.memoizedState!==null?Gp(d):B!==null?(B.return=E,Oe=B):Gp(d);for(;m!==null;)Oe=m,zp(m),m=m.sibling;Oe=d,ja=U,dn=se}Hp(n)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,Oe=m):Hp(n)}}function Hp(n){for(;Oe!==null;){var i=Oe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:dn||Ya(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!dn)if(a===null)c.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:ni(i.type,a.memoizedProps);c.componentDidUpdate(d,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Vd(i,m,c);break;case 3:var E=i.updateQueue;if(E!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Vd(i,E,a)}break;case 5:var U=i.stateNode;if(a===null&&i.flags&4){a=U;var B=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":B.autoFocus&&a.focus();break;case"img":B.src&&(a.src=B.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var se=i.alternate;if(se!==null){var ve=se.memoizedState;if(ve!==null){var ye=ve.dehydrated;ye!==null&&po(ye)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}dn||i.flags&512&&_u(i)}catch(ge){Vt(i,i.return,ge)}}if(i===n){Oe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function Vp(n){for(;Oe!==null;){var i=Oe;if(i===n){Oe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function Gp(n){for(;Oe!==null;){var i=Oe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Ya(4,i)}catch(B){Vt(i,a,B)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(B){Vt(i,d,B)}}var m=i.return;try{_u(i)}catch(B){Vt(i,m,B)}break;case 5:var E=i.return;try{_u(i)}catch(B){Vt(i,E,B)}}}catch(B){Vt(i,i.return,B)}if(i===n){Oe=null;break}var U=i.sibling;if(U!==null){U.return=i.return,Oe=U;break}Oe=i.return}}var Xv=Math.ceil,qa=A.ReactCurrentDispatcher,yu=A.ReactCurrentOwner,Yn=A.ReactCurrentBatchConfig,xt=0,tn=null,Xt=null,on=0,kn=0,Rs=rr(0),Zt=0,Oo=null,kr=0,$a=0,Su=0,ko=null,Rn=null,Mu=0,bs=1/0,Fi=null,Za=!1,Eu=null,ur=null,Ka=!1,hr=null,Ja=0,Bo=0,Tu=null,Qa=-1,el=0;function Sn(){return(xt&6)!==0?Me():Qa!==-1?Qa:Qa=Me()}function fr(n){return(n.mode&1)===0?1:(xt&2)!==0&&on!==0?on&-on:Rv.transition!==null?(el===0&&(el=xn()),el):(n=Ct,n!==0||(n=window.event,n=n===void 0?16:Xf(n.type)),n)}function si(n,i,a,c){if(50<Bo)throw Bo=0,Tu=null,Error(t(185));Tn(n,a,c),((xt&2)===0||n!==tn)&&(n===tn&&((xt&2)===0&&($a|=a),Zt===4&&dr(n,on)),bn(n,c),a===1&&xt===0&&(i.mode&1)===0&&(bs=Me()+500,Ra&&or()))}function bn(n,i){var a=n.callbackNode;Hn(n,i);var c=mi(n,n===tn?on:0);if(c===0)a!==null&&ae(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&ae(a),i===1)n.tag===0?Cv(Xp.bind(null,n)):Pd(Xp.bind(null,n)),Ev(function(){(xt&6)===0&&or()}),a=null;else{switch(Of(c)){case 1:a=He;break;case 4:a=nt;break;case 16:a=rt;break;case 536870912:a=_t;break;default:a=rt}a=Qp(a,Wp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Wp(n,i){if(Qa=-1,el=0,(xt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ps()&&n.callbackNode!==a)return null;var c=mi(n,n===tn?on:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=tl(n,c);else{i=c;var d=xt;xt|=2;var m=Yp();(tn!==n||on!==i)&&(Fi=null,bs=Me()+500,zr(n,i));do try{qv();break}catch(U){jp(n,U)}while(!0);Vc(),qa.current=m,xt=d,Xt!==null?i=0:(tn=null,on=0,i=Zt)}if(i!==0){if(i===2&&(d=Ri(n),d!==0&&(c=d,i=wu(n,d))),i===1)throw a=Oo,zr(n,0),dr(n,c),bn(n,Me()),a;if(i===6)dr(n,c);else{if(d=n.current.alternate,(c&30)===0&&!jv(d)&&(i=tl(n,c),i===2&&(m=Ri(n),m!==0&&(c=m,i=wu(n,m))),i===1))throw a=Oo,zr(n,0),dr(n,c),bn(n,Me()),a;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Hr(n,Rn,Fi);break;case 3:if(dr(n,c),(c&130023424)===c&&(i=Mu+500-Me(),10<i)){if(mi(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){Sn(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Lc(Hr.bind(null,n,Rn,Fi),i);break}Hr(n,Rn,Fi);break;case 4:if(dr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var E=31-at(c);m=1<<E,E=i[E],E>d&&(d=E),c&=~m}if(c=d,c=Me()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Xv(c/1960))-c,10<c){n.timeoutHandle=Lc(Hr.bind(null,n,Rn,Fi),c);break}Hr(n,Rn,Fi);break;case 5:Hr(n,Rn,Fi);break;default:throw Error(t(329))}}}return bn(n,Me()),n.callbackNode===a?Wp.bind(null,n):null}function wu(n,i){var a=ko;return n.current.memoizedState.isDehydrated&&(zr(n,i).flags|=256),n=tl(n,i),n!==2&&(i=Rn,Rn=a,i!==null&&Au(i)),n}function Au(n){Rn===null?Rn=n:Rn.push.apply(Rn,n)}function jv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var d=a[c],m=d.getSnapshot;d=d.value;try{if(!ei(m(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function dr(n,i){for(i&=~Su,i&=~$a,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-at(i),c=1<<a;n[a]=-1,i&=~c}}function Xp(n){if((xt&6)!==0)throw Error(t(327));Ps();var i=mi(n,0);if((i&1)===0)return bn(n,Me()),null;var a=tl(n,i);if(n.tag!==0&&a===2){var c=Ri(n);c!==0&&(i=c,a=wu(n,c))}if(a===1)throw a=Oo,zr(n,0),dr(n,i),bn(n,Me()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Hr(n,Rn,Fi),bn(n,Me()),null}function Cu(n,i){var a=xt;xt|=1;try{return n(i)}finally{xt=a,xt===0&&(bs=Me()+500,Ra&&or())}}function Br(n){hr!==null&&hr.tag===0&&(xt&6)===0&&Ps();var i=xt;xt|=1;var a=Yn.transition,c=Ct;try{if(Yn.transition=null,Ct=1,n)return n()}finally{Ct=c,Yn.transition=a,xt=i,(xt&6)===0&&or()}}function Ru(){kn=Rs.current,Ft(Rs)}function zr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Mv(a)),Xt!==null)for(a=Xt.return;a!==null;){var c=a;switch(Oc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Aa();break;case 3:ws(),Ft(wn),Ft(un),Zc();break;case 5:qc(c);break;case 4:ws();break;case 13:Ft(kt);break;case 19:Ft(kt);break;case 10:Gc(c.type._context);break;case 22:case 23:Ru()}a=a.return}if(tn=n,Xt=n=pr(n.current,null),on=kn=i,Zt=0,Oo=null,Su=$a=kr=0,Rn=ko=null,Ir!==null){for(i=0;i<Ir.length;i++)if(a=Ir[i],c=a.interleaved,c!==null){a.interleaved=null;var d=c.next,m=a.pending;if(m!==null){var E=m.next;m.next=d,c.next=E}a.pending=c}Ir=null}return n}function jp(n,i){do{var a=Xt;try{if(Vc(),ka.current=Va,Ba){for(var c=Bt.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}Ba=!1}if(Or=0,en=$t=Bt=null,Lo=!1,Do=0,yu.current=null,a===null||a.return===null){Zt=1,Oo=i,Xt=null;break}e:{var m=n,E=a.return,U=a,B=i;if(i=on,U.flags|=32768,B!==null&&typeof B=="object"&&typeof B.then=="function"){var se=B,ve=U,ye=ve.tag;if((ve.mode&1)===0&&(ye===0||ye===11||ye===15)){var ge=ve.alternate;ge?(ve.updateQueue=ge.updateQueue,ve.memoizedState=ge.memoizedState,ve.lanes=ge.lanes):(ve.updateQueue=null,ve.memoizedState=null)}var Ne=_p(E);if(Ne!==null){Ne.flags&=-257,vp(Ne,E,U,m,i),Ne.mode&1&&gp(m,se,i),i=Ne,B=se;var ze=i.updateQueue;if(ze===null){var Ve=new Set;Ve.add(B),i.updateQueue=Ve}else ze.add(B);break e}else{if((i&1)===0){gp(m,se,i),bu();break e}B=Error(t(426))}}else if(Ot&&U.mode&1){var Wt=_p(E);if(Wt!==null){(Wt.flags&65536)===0&&(Wt.flags|=256),vp(Wt,E,U,m,i),zc(As(B,U));break e}}m=B=As(B,U),Zt!==4&&(Zt=2),ko===null?ko=[m]:ko.push(m),m=E;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var Z=pp(m,B,i);Hd(m,Z);break e;case 1:U=B;var z=m.type,Q=m.stateNode;if((m.flags&128)===0&&(typeof z.getDerivedStateFromError=="function"||Q!==null&&typeof Q.componentDidCatch=="function"&&(ur===null||!ur.has(Q)))){m.flags|=65536,i&=-i,m.lanes|=i;var Te=mp(m,U,i);Hd(m,Te);break e}}m=m.return}while(m!==null)}$p(a)}catch(je){i=je,Xt===a&&a!==null&&(Xt=a=a.return);continue}break}while(!0)}function Yp(){var n=qa.current;return qa.current=Va,n===null?Va:n}function bu(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),tn===null||(kr&268435455)===0&&($a&268435455)===0||dr(tn,on)}function tl(n,i){var a=xt;xt|=2;var c=Yp();(tn!==n||on!==i)&&(Fi=null,zr(n,i));do try{Yv();break}catch(d){jp(n,d)}while(!0);if(Vc(),xt=a,qa.current=c,Xt!==null)throw Error(t(261));return tn=null,on=0,Zt}function Yv(){for(;Xt!==null;)qp(Xt)}function qv(){for(;Xt!==null&&!X();)qp(Xt)}function qp(n){var i=Jp(n.alternate,n,kn);n.memoizedProps=n.pendingProps,i===null?$p(n):Xt=i,yu.current=null}function $p(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=zv(a,i,kn),a!==null){Xt=a;return}}else{if(a=Hv(a,i),a!==null){a.flags&=32767,Xt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Zt=6,Xt=null;return}}if(i=i.sibling,i!==null){Xt=i;return}Xt=i=n}while(i!==null);Zt===0&&(Zt=5)}function Hr(n,i,a){var c=Ct,d=Yn.transition;try{Yn.transition=null,Ct=1,$v(n,i,a,c)}finally{Yn.transition=d,Ct=c}return null}function $v(n,i,a,c){do Ps();while(hr!==null);if((xt&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(ca(n,m),n===tn&&(Xt=tn=null,on=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ka||(Ka=!0,Qp(rt,function(){return Ps(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=Yn.transition,Yn.transition=null;var E=Ct;Ct=1;var U=xt;xt|=4,yu.current=null,Gv(n,a),Bp(a,n),mv(bc),fa=!!Rc,bc=Rc=null,n.current=a,Wv(a),Ae(),xt=U,Ct=E,Yn.transition=m}else n.current=a;if(Ka&&(Ka=!1,hr=n,Ja=d),m=n.pendingLanes,m===0&&(ur=null),ln(a.stateNode),bn(n,Me()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],c(d.value,{componentStack:d.stack,digest:d.digest});if(Za)throw Za=!1,n=Eu,Eu=null,n;return(Ja&1)!==0&&n.tag!==0&&Ps(),m=n.pendingLanes,(m&1)!==0?n===Tu?Bo++:(Bo=0,Tu=n):Bo=0,or(),null}function Ps(){if(hr!==null){var n=Of(Ja),i=Yn.transition,a=Ct;try{if(Yn.transition=null,Ct=16>n?16:n,hr===null)var c=!1;else{if(n=hr,hr=null,Ja=0,(xt&6)!==0)throw Error(t(331));var d=xt;for(xt|=4,Oe=n.current;Oe!==null;){var m=Oe,E=m.child;if((Oe.flags&16)!==0){var U=m.deletions;if(U!==null){for(var B=0;B<U.length;B++){var se=U[B];for(Oe=se;Oe!==null;){var ve=Oe;switch(ve.tag){case 0:case 11:case 15:Fo(8,ve,m)}var ye=ve.child;if(ye!==null)ye.return=ve,Oe=ye;else for(;Oe!==null;){ve=Oe;var ge=ve.sibling,Ne=ve.return;if(Up(ve),ve===se){Oe=null;break}if(ge!==null){ge.return=Ne,Oe=ge;break}Oe=Ne}}}var ze=m.alternate;if(ze!==null){var Ve=ze.child;if(Ve!==null){ze.child=null;do{var Wt=Ve.sibling;Ve.sibling=null,Ve=Wt}while(Ve!==null)}}Oe=m}}if((m.subtreeFlags&2064)!==0&&E!==null)E.return=m,Oe=E;else e:for(;Oe!==null;){if(m=Oe,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Fo(9,m,m.return)}var Z=m.sibling;if(Z!==null){Z.return=m.return,Oe=Z;break e}Oe=m.return}}var z=n.current;for(Oe=z;Oe!==null;){E=Oe;var Q=E.child;if((E.subtreeFlags&2064)!==0&&Q!==null)Q.return=E,Oe=Q;else e:for(E=z;Oe!==null;){if(U=Oe,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:Ya(9,U)}}catch(je){Vt(U,U.return,je)}if(U===E){Oe=null;break e}var Te=U.sibling;if(Te!==null){Te.return=U.return,Oe=Te;break e}Oe=U.return}}if(xt=d,or(),gt&&typeof gt.onPostCommitFiberRoot=="function")try{gt.onPostCommitFiberRoot(Et,n)}catch{}c=!0}return c}finally{Ct=a,Yn.transition=i}}return!1}function Zp(n,i,a){i=As(a,i),i=pp(n,i,1),n=lr(n,i,1),i=Sn(),n!==null&&(Tn(n,1,i),bn(n,i))}function Vt(n,i,a){if(n.tag===3)Zp(n,n,a);else for(;i!==null;){if(i.tag===3){Zp(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ur===null||!ur.has(c))){n=As(a,n),n=mp(i,n,1),i=lr(i,n,1),n=Sn(),i!==null&&(Tn(i,1,n),bn(i,n));break}}i=i.return}}function Zv(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Sn(),n.pingedLanes|=n.suspendedLanes&a,tn===n&&(on&a)===a&&(Zt===4||Zt===3&&(on&130023424)===on&&500>Me()-Mu?zr(n,0):Su|=a),bn(n,i)}function Kp(n,i){i===0&&((n.mode&1)===0?i=1:(i=Qn,Qn<<=1,(Qn&130023424)===0&&(Qn=4194304)));var a=Sn();n=Ni(n,i),n!==null&&(Tn(n,i,a),bn(n,a))}function Kv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Kp(n,a)}function Jv(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Kp(n,a)}var Jp;Jp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||wn.current)Cn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Cn=!1,Bv(n,i,a);Cn=(n.flags&131072)!==0}else Cn=!1,Ot&&(i.flags&1048576)!==0&&Ld(i,Pa,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Xa(n,i),n=i.pendingProps;var d=vs(i,un.current);Ts(i,a),d=Qc(null,i,c,n,d,a);var m=eu();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,An(c)?(m=!0,Ca(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,jc(i),d.updater=Ga,i.stateNode=d,d._reactInternals=i,ou(i,c,n,a),i=uu(null,i,c,!0,m,a)):(i.tag=0,Ot&&m&&Fc(i),yn(null,i,d,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Xa(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=e0(c),n=ni(c,n),d){case 0:i=cu(null,i,c,n,a);break e;case 1:i=Tp(null,i,c,n,a);break e;case 11:i=xp(null,i,c,n,a);break e;case 14:i=yp(null,i,c,ni(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ni(c,d),cu(n,i,c,d,a);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ni(c,d),Tp(n,i,c,d,a);case 3:e:{if(wp(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,d=m.element,zd(n,i),Fa(i,c,null,a);var E=i.memoizedState;if(c=E.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=As(Error(t(423)),i),i=Ap(n,i,c,a,d);break e}else if(c!==d){d=As(Error(t(424)),i),i=Ap(n,i,c,a,d);break e}else for(On=ir(i.stateNode.containerInfo.firstChild),Fn=i,Ot=!0,ti=null,a=kd(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ss(),c===d){i=Ii(n,i,a);break e}yn(n,i,c,a)}i=i.child}return i;case 5:return Gd(i),n===null&&Bc(i),c=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,E=d.children,Pc(c,d)?E=null:m!==null&&Pc(c,m)&&(i.flags|=32),Ep(n,i),yn(n,i,E,a),i.child;case 6:return n===null&&Bc(i),null;case 13:return Cp(n,i,a);case 4:return Yc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ms(i,null,c,a):yn(n,i,c,a),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ni(c,d),xp(n,i,c,d,a);case 7:return yn(n,i,i.pendingProps,a),i.child;case 8:return yn(n,i,i.pendingProps.children,a),i.child;case 12:return yn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,m=i.memoizedProps,E=d.value,Nt(Na,c._currentValue),c._currentValue=E,m!==null)if(ei(m.value,E)){if(m.children===d.children&&!wn.current){i=Ii(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var U=m.dependencies;if(U!==null){E=m.child;for(var B=U.firstContext;B!==null;){if(B.context===c){if(m.tag===1){B=Ui(-1,a&-a),B.tag=2;var se=m.updateQueue;if(se!==null){se=se.shared;var ve=se.pending;ve===null?B.next=B:(B.next=ve.next,ve.next=B),se.pending=B}}m.lanes|=a,B=m.alternate,B!==null&&(B.lanes|=a),Wc(m.return,a,i),U.lanes|=a;break}B=B.next}}else if(m.tag===10)E=m.type===i.type?null:m.child;else if(m.tag===18){if(E=m.return,E===null)throw Error(t(341));E.lanes|=a,U=E.alternate,U!==null&&(U.lanes|=a),Wc(E,a,i),E=m.sibling}else E=m.child;if(E!==null)E.return=m;else for(E=m;E!==null;){if(E===i){E=null;break}if(m=E.sibling,m!==null){m.return=E.return,E=m;break}E=E.return}m=E}yn(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,Ts(i,a),d=Xn(d),c=c(d),i.flags|=1,yn(n,i,c,a),i.child;case 14:return c=i.type,d=ni(c,i.pendingProps),d=ni(c.type,d),yp(n,i,c,d,a);case 15:return Sp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ni(c,d),Xa(n,i),i.tag=1,An(c)?(n=!0,Ca(i)):n=!1,Ts(i,a),fp(i,c,d),ou(i,c,d,a),uu(null,i,c,!0,n,a);case 19:return bp(n,i,a);case 22:return Mp(n,i,a)}throw Error(t(156,i.tag))};function Qp(n,i){return oe(n,i)}function Qv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(n,i,a,c){return new Qv(n,i,a,c)}function Pu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function e0(n){if(typeof n=="function")return Pu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===re)return 11;if(n===ie)return 14}return 2}function pr(n,i){var a=n.alternate;return a===null?(a=qn(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function nl(n,i,a,c,d,m){var E=2;if(c=n,typeof n=="function")Pu(n)&&(E=1);else if(typeof n=="string")E=5;else e:switch(n){case F:return Vr(a.children,d,m,i);case G:E=8,d|=8;break;case b:return n=qn(12,a,i,d|2),n.elementType=b,n.lanes=m,n;case ee:return n=qn(13,a,i,d),n.elementType=ee,n.lanes=m,n;case he:return n=qn(19,a,i,d),n.elementType=he,n.lanes=m,n;case q:return il(a,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:E=10;break e;case O:E=9;break e;case re:E=11;break e;case ie:E=14;break e;case te:E=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=qn(E,a,i,d),i.elementType=n,i.type=c,i.lanes=m,i}function Vr(n,i,a,c){return n=qn(7,n,c,i),n.lanes=a,n}function il(n,i,a,c){return n=qn(22,n,c,i),n.elementType=q,n.lanes=a,n.stateNode={isHidden:!1},n}function Lu(n,i,a){return n=qn(6,n,null,i),n.lanes=a,n}function Du(n,i,a){return i=qn(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function t0(n,i,a,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Vn(0),this.expirationTimes=Vn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vn(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function Nu(n,i,a,c,d,m,E,U,B){return n=new t0(n,i,a,U,B),i===1?(i=1,m===!0&&(i|=8)):i=0,m=qn(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},jc(m),n}function n0(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:k,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function em(n){if(!n)return sr;n=n._reactInternals;e:{if(pi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(An(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(An(a))return Rd(n,a,i)}return i}function tm(n,i,a,c,d,m,E,U,B){return n=Nu(a,c,!0,n,d,m,E,U,B),n.context=em(null),a=n.current,c=Sn(),d=fr(a),m=Ui(c,d),m.callback=i??null,lr(a,m,d),n.current.lanes=d,Tn(n,d,c),bn(n,c),n}function rl(n,i,a,c){var d=i.current,m=Sn(),E=fr(d);return a=em(a),i.context===null?i.context=a:i.pendingContext=a,i=Ui(m,E),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=lr(d,i,E),n!==null&&(si(n,d,E,m),Ia(n,d,E)),E}function sl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function nm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Uu(n,i){nm(n,i),(n=n.alternate)&&nm(n,i)}function i0(){return null}var im=typeof reportError=="function"?reportError:function(n){console.error(n)};function Iu(n){this._internalRoot=n}ol.prototype.render=Iu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));rl(n,i,null,null)},ol.prototype.unmount=Iu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Br(function(){rl(null,n,null,null)}),i[bi]=null}};function ol(n){this._internalRoot=n}ol.prototype.unstable_scheduleHydration=function(n){if(n){var i=zf();n={blockedOn:null,target:n,priority:i};for(var a=0;a<er.length&&i!==0&&i<er[a].priority;a++);er.splice(a,0,n),a===0&&Gf(n)}};function Fu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function al(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function rm(){}function r0(n,i,a,c,d){if(d){if(typeof c=="function"){var m=c;c=function(){var se=sl(E);m.call(se)}}var E=tm(i,c,n,0,null,!1,!1,"",rm);return n._reactRootContainer=E,n[bi]=E.current,Eo(n.nodeType===8?n.parentNode:n),Br(),E}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var U=c;c=function(){var se=sl(B);U.call(se)}}var B=Nu(n,0,!1,null,null,!1,!1,"",rm);return n._reactRootContainer=B,n[bi]=B.current,Eo(n.nodeType===8?n.parentNode:n),Br(function(){rl(i,B,a,c)}),B}function ll(n,i,a,c,d){var m=a._reactRootContainer;if(m){var E=m;if(typeof d=="function"){var U=d;d=function(){var B=sl(E);U.call(B)}}rl(i,E,n,d)}else E=r0(a,i,n,d,c);return sl(E)}kf=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=qt(i.pendingLanes);a!==0&&(oc(i,a|1),bn(i,Me()),(xt&6)===0&&(bs=Me()+500,or()))}break;case 13:Br(function(){var c=Ni(n,1);if(c!==null){var d=Sn();si(c,n,1,d)}}),Uu(n,1)}},ac=function(n){if(n.tag===13){var i=Ni(n,134217728);if(i!==null){var a=Sn();si(i,n,134217728,a)}Uu(n,134217728)}},Bf=function(n){if(n.tag===13){var i=fr(n),a=Ni(n,i);if(a!==null){var c=Sn();si(a,n,i,c)}Uu(n,i)}},zf=function(){return Ct},Hf=function(n,i){var a=Ct;try{return Ct=n,i()}finally{Ct=a}},be=function(n,i,a){switch(i){case"input":if(ht(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var d=wa(c);if(!d)throw Error(t(90));mt(c),ht(c,d)}}}break;case"textarea":me(n,a);break;case"select":i=a.value,i!=null&&D(n,!!a.multiple,i,!1)}},Ut=Cu,Yt=Br;var s0={usingClientEntryPoint:!1,Events:[Ao,gs,wa,Le,ot,Cu]},zo={findFiberByHostInstance:Lr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},o0={bundleType:zo.bundleType,version:zo.version,rendererPackageName:zo.rendererPackageName,rendererConfig:zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=R(n),n===null?null:n.stateNode},findFiberByHostInstance:zo.findFiberByHostInstance||i0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var cl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!cl.isDisabled&&cl.supportsFiber)try{Et=cl.inject(o0),gt=cl}catch{}}return Pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=s0,Pn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Fu(i))throw Error(t(200));return n0(n,i,null,a)},Pn.createRoot=function(n,i){if(!Fu(n))throw Error(t(299));var a=!1,c="",d=im;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=Nu(n,1,!1,null,null,a,!1,c,d),n[bi]=i.current,Eo(n.nodeType===8?n.parentNode:n),new Iu(i)},Pn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=R(i),n=n===null?null:n.stateNode,n},Pn.flushSync=function(n){return Br(n)},Pn.hydrate=function(n,i,a){if(!al(i))throw Error(t(200));return ll(null,n,i,!0,a)},Pn.hydrateRoot=function(n,i,a){if(!Fu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,d=!1,m="",E=im;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(E=a.onRecoverableError)),i=tm(i,null,n,1,a??null,d,!1,m,E),n[bi]=i.current,Eo(n),c)for(n=0;n<c.length;n++)a=c[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new ol(i)},Pn.render=function(n,i,a){if(!al(i))throw Error(t(200));return ll(null,n,i,!1,a)},Pn.unmountComponentAtNode=function(n){if(!al(n))throw Error(t(40));return n._reactRootContainer?(Br(function(){ll(null,null,n,!1,function(){n._reactRootContainer=null,n[bi]=null})}),!0):!1},Pn.unstable_batchedUpdates=Cu,Pn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!al(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return ll(n,i,a,!1,c)},Pn.version="18.3.1-next-f1338f8080-20240426",Pn}var fm;function g0(){if(fm)return Bu.exports;fm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Bu.exports=m0(),Bu.exports}var dm;function _0(){if(dm)return ul;dm=1;var s=g0();return ul.createRoot=s.createRoot,ul.hydrateRoot=s.hydrateRoot,ul}var v0=_0();const Yi=["U","R","F","D","L","B"],Zr=Yi.map(s=>s.repeat(9)).join(""),Dg=[4,13,22,31,40,49],yf={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},Ng=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],Sf=(s,e)=>s[0]*e[0]+s[1]*e[1]+s[2]*e[2];function x0(s,e){const t=Math.floor(e/3),r=e%3;switch(s){case"U":return[r-1,1,t-1];case"R":return[1,1-t,1-r];case"F":return[r-1,1-t,1];case"D":return[r-1,-1,1-t];case"L":return[-1,1-t,r-1];default:return[1-r,1-t,-1]}}const ui=[];for(const s of Yi)for(let e=0;e<9;e++)ui.push({face:s,index:e,pos:x0(s,e),normal:yf[s]});const Ug=(s,e)=>`${s[0]+0},${s[1]+0},${s[2]+0}|${e[0]+0},${e[1]+0},${e[2]+0}`,y0=new Map(ui.map((s,e)=>[Ug(s.pos,s.normal),e]));function pm(s,e){const t=Ng(s,e),r=Sf(s,e);return[-t[0]+s[0]*r,-t[1]+s[1]*r,-t[2]+s[2]*r]}function S0(s){const e=yf[s];return ui.map((t,r)=>Sf(t.pos,e)!==1?r:y0.get(Ug(pm(e,t.pos),pm(e,t.normal))))}const Ig=[],Zl=[];for(const s of Yi){const e=S0(s),t=e.map(o=>e[o]),r=t.map(o=>e[o]);Ig.push(s,`${s}2`,`${s}'`),Zl.push(e,t,r)}const M0=Object.fromEntries(Ig.map((s,e)=>[s,e]));function mm(s){const e=/^([URFDLB])(2'|2|')?$/.exec(s.trim());if(!e)throw new Error(`Invalid move "${s}"`);const t=e[2]==="2'"?"2":e[2]||"";return e[1]+t}function E0(s){return Array.isArray(s)?s.map(mm):String(s||"").split(/\s+/).filter(Boolean).map(mm)}function T0(s){return s.endsWith("2")?s:s.endsWith("'")?s[0]:`${s[0]}'`}const w0={U:"D",D:"U",R:"L",L:"R",F:"B",B:"F"};function A0(s,e){const t=Zl[e],r=new Array(54);for(let o=0;o<54;o++)r[t[o]]=s[o];return r}function jl(s,e){let t=Array.from(s);for(const r of E0(e))t=A0(t,M0[r]);return t.join("")}const C0=["URF","UFL","ULB","UBR","DFR","DLF","DBL","DRB"],R0=["UR","UF","UL","UB","DR","DF","DL","DB","FR","FL","BL","BR"],wh=s=>s[0]!==0?0:s[1]!==0?1:2,gm={1:0,2:1,0:2};function Fg(s){const e=[0,0,0];for(const t of s)yf[t].forEach((r,o)=>{e[o]+=r});return ui.map((t,r)=>t.pos.every((o,l)=>o===e[l])?r:-1).filter(t=>t>=0)}const Kl=C0.map(s=>{const e=Fg(s),t=e.find(h=>wh(ui[h].normal)===1),r=e.filter(h=>h!==t),[o,l]=r,u=Sf(Ng(ui[t].normal,ui[o].normal),ui[l].normal)>0?[t,o,l]:[t,l,o];return{name:s,facelets:u}}),Jl=R0.map(s=>{const e=Fg(s).sort((t,r)=>gm[wh(ui[t].normal)]-gm[wh(ui[r].normal)]);return{name:s,facelets:e}}),Ql=new Array(54).fill(null);Kl.forEach((s,e)=>s.facelets.forEach((t,r)=>{Ql[t]={type:"C",slot:e,idx:r}}));Jl.forEach((s,e)=>s.facelets.forEach((t,r)=>{Ql[t]={type:"E",slot:e,idx:r}}));const b0=Kl.map(s=>s.facelets.map(e=>Zr[e])),P0=Jl.map(s=>s.facelets.map(e=>Zr[e]));Zl.map(s=>{const e=[],t=[];return Kl.forEach((r,o)=>{const l=Ql[s[r.facelets[0]]];e[o]=l.slot,t[o]=l.idx}),{target:e,delta:t}});Zl.map(s=>{const e=[],t=[];return Jl.forEach((r,o)=>{const l=Ql[s[r.facelets[0]]];e[o]=l.slot,t[o]=l.idx}),{target:e,delta:t}});function L0(s){const e=[],t=[],r=[],o=[];for(let l=0;l<8;l++){const u=Kl[l].facelets.map(f=>s[f]);let h=!1;for(let f=0;f<8&&!h;f++){const p=b0[f];for(let g=0;g<3;g++)if(u[g]===p[0]&&u[(g+1)%3]===p[1]&&u[(g+2)%3]===p[2]){e[l]=f,t[l]=g,h=!0;break}}if(!h)return null}for(let l=0;l<12;l++){const u=Jl[l].facelets.map(f=>s[f]);let h=!1;for(let f=0;f<12&&!h;f++){const p=P0[f];u[0]===p[0]&&u[1]===p[1]?(r[l]=f,o[l]=0,h=!0):u[0]===p[1]&&u[1]===p[0]&&(r[l]=f,o[l]=1,h=!0)}if(!h)return null}return{cp:e,co:t,ep:r,eo:o}}const _m=s=>{const e=new Array(s.length).fill(!1);let t=0;for(let r=0;r<s.length;r++){if(e[r])continue;let o=0;for(let l=r;!e[l];l=s[l])e[l]=!0,o++;t^=o-1&1}return t};function D0(s){const e=[];if(typeof s!="string"||s.length!==54||/[^URFDLB]/.test(s))return{ok:!1,errors:[{code:"format",message:"The cube must be 54 stickers using only U R F D L B."}]};const t=Yi.map(f=>[f,[...s].filter(p=>p===f).length]).filter(([,f])=>f!==9);if(t.length&&e.push({code:"count",message:`Each colour must appear exactly 9 times. Off by: ${t.map(([f,p])=>`${f} x${p}`).join(", ")}.`}),Dg.forEach((f,p)=>{s[f]!==Yi[p]&&e.push({code:"centers",message:"The six centre stickers must be six different colours."})}),e.length)return{ok:!1,errors:[...new Map(e.map(f=>[f.message,f])).values()]};const r=L0(s);if(!r)return{ok:!1,errors:[{code:"pieces",message:"Some corner or edge shows a colour combination that does not exist on a real cube."}]};const{cp:o,co:l,ep:u,eo:h}=r;return new Set(o).size!==8&&e.push({code:"duplicate_corner",message:"Two corners are identical. Check the colours around each corner."}),new Set(u).size!==12&&e.push({code:"duplicate_edge",message:"Two edges are identical. Check the colours on each edge."}),e.length?{ok:!1,errors:e}:(l.reduce((f,p)=>f+p,0)%3!==0&&e.push({code:"corner_twist",message:"One corner is twisted in place. This cube cannot be solved by turning faces."}),h.reduce((f,p)=>f+p,0)%2!==0&&e.push({code:"edge_flip",message:"One edge is flipped in place. This cube cannot be solved by turning faces."}),_m(o)!==_m(u)&&e.push({code:"parity",message:"Two pieces are swapped. This cube cannot be solved by turning faces."}),{ok:e.length===0,errors:e})}function vm(s,e=Math.random){const t=[];let r="",o="";for(;t.length<s;){const l=Yi[Math.floor(e()*6)];l!==r&&(w0[l]===r&&o===l||(t.push(l+["","2","'"][Math.floor(e()*3)]),o=r,r=l))}return t}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mf="170",$s={ROTATE:0,DOLLY:1,PAN:2},js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},N0=0,xm=1,U0=2,Og=1,I0=2,Vi=3,Ar=0,Nn=1,Gi=2,Tr=0,Zs=1,ym=2,Sm=3,Mm=4,F0=5,Kr=100,O0=101,k0=102,B0=103,z0=104,H0=200,V0=201,G0=202,W0=203,Ah=204,Ch=205,X0=206,j0=207,Y0=208,q0=209,$0=210,Z0=211,K0=212,J0=213,Q0=214,Rh=0,bh=1,Ph=2,Qs=3,Lh=4,Dh=5,Nh=6,Uh=7,kg=0,ex=1,tx=2,wr=0,nx=1,ix=2,rx=3,sx=4,ox=5,ax=6,lx=7,Bg=300,eo=301,to=302,Ih=303,Fh=304,ec=306,Oh=1e3,Qr=1001,kh=1002,di=1003,cx=1004,hl=1005,Si=1006,Vu=1007,es=1008,qi=1009,zg=1010,Hg=1011,Jo=1012,Ef=1013,ns=1014,Wi=1015,na=1016,Tf=1017,wf=1018,no=1020,Vg=35902,Gg=1021,Wg=1022,hi=1023,Xg=1024,jg=1025,Ks=1026,io=1027,Yg=1028,Af=1029,qg=1030,Cf=1031,Rf=1033,kl=33776,Bl=33777,zl=33778,Hl=33779,Bh=35840,zh=35841,Hh=35842,Vh=35843,Gh=36196,Wh=37492,Xh=37496,jh=37808,Yh=37809,qh=37810,$h=37811,Zh=37812,Kh=37813,Jh=37814,Qh=37815,ef=37816,tf=37817,nf=37818,rf=37819,sf=37820,of=37821,Vl=36492,af=36494,lf=36495,$g=36283,cf=36284,uf=36285,hf=36286,ux=3200,hx=3201,Zg=0,fx=1,Er="",Zn="srgb",so="srgb-linear",tc="linear",bt="srgb",Ls=7680,Em=519,dx=512,px=513,mx=514,Kg=515,gx=516,_x=517,vx=518,xx=519,Tm=35044,wm="300 es",Xi=2e3,Yl=2001;class os{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gl=Math.PI/180,ff=180/Math.PI;function oo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(pn[s&255]+pn[s>>8&255]+pn[s>>16&255]+pn[s>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[r&255]+pn[r>>8&255]+pn[r>>16&255]+pn[r>>24&255]).toLowerCase()}function an(s,e,t){return Math.max(e,Math.min(t,s))}function yx(s,e){return(s%e+e)%e}function Gu(s,e,t){return(1-t)*s+t*e}function Vo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Sx={DEG2RAD:Gl};class Ue{constructor(e=0,t=0){Ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(an(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lt{constructor(e,t,r,o,l,u,h,f,p){lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,h,f,p)}set(e,t,r,o,l,u,h,f,p){const g=this.elements;return g[0]=e,g[1]=o,g[2]=h,g[3]=t,g[4]=l,g[5]=f,g[6]=r,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],h=r[3],f=r[6],p=r[1],g=r[4],x=r[7],y=r[2],S=r[5],M=r[8],T=o[0],v=o[3],_=o[6],N=o[1],P=o[4],A=o[7],$=o[2],k=o[5],F=o[8];return l[0]=u*T+h*N+f*$,l[3]=u*v+h*P+f*k,l[6]=u*_+h*A+f*F,l[1]=p*T+g*N+x*$,l[4]=p*v+g*P+x*k,l[7]=p*_+g*A+x*F,l[2]=y*T+S*N+M*$,l[5]=y*v+S*P+M*k,l[8]=y*_+S*A+M*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],g=e[8];return t*u*g-t*h*p-r*l*g+r*h*f+o*l*p-o*u*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],g=e[8],x=g*u-h*p,y=h*f-g*l,S=p*l-u*f,M=t*x+r*y+o*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=x*T,e[1]=(o*p-g*r)*T,e[2]=(h*r-o*u)*T,e[3]=y*T,e[4]=(g*t-o*f)*T,e[5]=(o*l-h*t)*T,e[6]=S*T,e[7]=(r*f-p*t)*T,e[8]=(u*t-r*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,h){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*u+p*h)+u+e,-o*p,o*f,-o*(-p*u+f*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply(Wu.makeScale(e,t)),this}rotate(e){return this.premultiply(Wu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Wu=new lt;function Jg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ql(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mx(){const s=ql("canvas");return s.style.display="block",s}const Am={};function Yo(s){s in Am||(Am[s]=!0,console.warn(s))}function Ex(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Tx(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wx(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const yt={enabled:!0,workingColorSpace:so,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Er?tc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Cm=[.64,.33,.3,.6,.15,.06],Rm=[.2126,.7152,.0722],bm=[.3127,.329],Pm=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);yt.define({[so]:{primaries:Cm,whitePoint:bm,transfer:tc,toXYZ:Pm,fromXYZ:Lm,luminanceCoefficients:Rm,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:Cm,whitePoint:bm,transfer:bt,toXYZ:Pm,fromXYZ:Lm,luminanceCoefficients:Rm,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}});let Ds;class Ax{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ds===void 0&&(Ds=ql("canvas")),Ds.width=e.width,Ds.height=e.height;const r=Ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ql("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=ji(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ji(t[r]/255)*255):t[r]=ji(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cx=0;class Qg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=oo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,h=o.length;u<h;u++)o[u].isDataTexture?l.push(Xu(o[u].image)):l.push(Xu(o[u]))}else l=Xu(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Xu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ax.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rx=0;class Un extends os{constructor(e=Un.DEFAULT_IMAGE,t=Un.DEFAULT_MAPPING,r=Qr,o=Qr,l=Si,u=es,h=hi,f=qi,p=Un.DEFAULT_ANISOTROPY,g=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=oo(),this.name="",this.source=new Qg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=f,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oh:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case kh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oh:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case kh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Bg;Un.DEFAULT_ANISOTROPY=1;class Gt{constructor(e=0,t=0,r=0,o=1){Gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,p=f[0],g=f[4],x=f[8],y=f[1],S=f[5],M=f[9],T=f[2],v=f[6],_=f[10];if(Math.abs(g-y)<.01&&Math.abs(x-T)<.01&&Math.abs(M-v)<.01){if(Math.abs(g+y)<.1&&Math.abs(x+T)<.1&&Math.abs(M+v)<.1&&Math.abs(p+S+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(p+1)/2,A=(S+1)/2,$=(_+1)/2,k=(g+y)/4,F=(x+T)/4,G=(M+v)/4;return P>A&&P>$?P<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(P),o=k/r,l=F/r):A>$?A<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(A),r=k/o,l=G/o):$<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt($),r=F/l,o=G/l),this.set(r,o,l,t),this}let N=Math.sqrt((v-M)*(v-M)+(x-T)*(x-T)+(y-g)*(y-g));return Math.abs(N)<.001&&(N=1),this.x=(v-M)/N,this.y=(x-T)/N,this.z=(y-g)/N,this.w=Math.acos((p+S+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bx extends os{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Un(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let h=0;h<u;h++)this.textures[h]=l.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Qg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class is extends bx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class e_ extends Un{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=di,this.minFilter=di,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Px extends Un{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=di,this.minFilter=di,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rs{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,h){let f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];const y=l[u+0],S=l[u+1],M=l[u+2],T=l[u+3];if(h===0){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h===1){e[t+0]=y,e[t+1]=S,e[t+2]=M,e[t+3]=T;return}if(x!==T||f!==y||p!==S||g!==M){let v=1-h;const _=f*y+p*S+g*M+x*T,N=_>=0?1:-1,P=1-_*_;if(P>Number.EPSILON){const $=Math.sqrt(P),k=Math.atan2($,_*N);v=Math.sin(v*k)/$,h=Math.sin(h*k)/$}const A=h*N;if(f=f*v+y*A,p=p*v+S*A,g=g*v+M*A,x=x*v+T*A,v===1-h){const $=1/Math.sqrt(f*f+p*p+g*g+x*x);f*=$,p*=$,g*=$,x*=$}}e[t]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x}static multiplyQuaternionsFlat(e,t,r,o,l,u){const h=r[o],f=r[o+1],p=r[o+2],g=r[o+3],x=l[u],y=l[u+1],S=l[u+2],M=l[u+3];return e[t]=h*M+g*x+f*S-p*y,e[t+1]=f*M+g*y+p*x-h*S,e[t+2]=p*M+g*S+h*y-f*x,e[t+3]=g*M-h*x-f*y-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,h=Math.cos,f=Math.sin,p=h(r/2),g=h(o/2),x=h(l/2),y=f(r/2),S=f(o/2),M=f(l/2);switch(u){case"XYZ":this._x=y*g*x+p*S*M,this._y=p*S*x-y*g*M,this._z=p*g*M+y*S*x,this._w=p*g*x-y*S*M;break;case"YXZ":this._x=y*g*x+p*S*M,this._y=p*S*x-y*g*M,this._z=p*g*M-y*S*x,this._w=p*g*x+y*S*M;break;case"ZXY":this._x=y*g*x-p*S*M,this._y=p*S*x+y*g*M,this._z=p*g*M+y*S*x,this._w=p*g*x-y*S*M;break;case"ZYX":this._x=y*g*x-p*S*M,this._y=p*S*x+y*g*M,this._z=p*g*M-y*S*x,this._w=p*g*x+y*S*M;break;case"YZX":this._x=y*g*x+p*S*M,this._y=p*S*x+y*g*M,this._z=p*g*M-y*S*x,this._w=p*g*x-y*S*M;break;case"XZY":this._x=y*g*x-p*S*M,this._y=p*S*x-y*g*M,this._z=p*g*M+y*S*x,this._w=p*g*x+y*S*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],h=t[5],f=t[9],p=t[2],g=t[6],x=t[10],y=r+h+x;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(g-f)*S,this._y=(l-p)*S,this._z=(u-o)*S}else if(r>h&&r>x){const S=2*Math.sqrt(1+r-h-x);this._w=(g-f)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(l+p)/S}else if(h>x){const S=2*Math.sqrt(1+h-r-x);this._w=(l-p)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(f+g)/S}else{const S=2*Math.sqrt(1+x-r-h);this._w=(u-o)/S,this._x=(l+p)/S,this._y=(f+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,h=t._x,f=t._y,p=t._z,g=t._w;return this._x=r*g+u*h+o*p-l*f,this._y=o*g+u*f+l*h-r*p,this._z=l*g+u*p+r*f-o*h,this._w=u*g-r*h-o*f-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let h=u*e._w+r*e._x+o*e._y+l*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const f=1-h*h;if(f<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*o+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const p=Math.sqrt(f),g=Math.atan2(p,h),x=Math.sin((1-t)*g)/p,y=Math.sin(t*g)/p;return this._w=u*x+this._w*y,this._x=r*x+this._x*y,this._y=o*x+this._y*y,this._z=l*x+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,t=0,r=0){Y.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,h=e.z,f=e.w,p=2*(u*o-h*r),g=2*(h*t-l*o),x=2*(l*r-u*t);return this.x=t+f*p+u*x-h*g,this.y=r+f*g+h*p-l*x,this.z=o+f*x+l*g-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,h=t.y,f=t.z;return this.x=o*f-l*h,this.y=l*u-r*f,this.z=r*h-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ju.copy(this).projectOnVector(e),this.sub(ju)}reflect(e){return this.sub(ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(an(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ju=new Y,Dm=new rs;class ia{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,h=l.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,oi):oi.fromBufferAttribute(l,u),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),fl.copy(r.boundingBox)),fl.applyMatrix4(e.matrixWorld),this.union(fl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),dl.subVectors(this.max,Go),Ns.subVectors(e.a,Go),Us.subVectors(e.b,Go),Is.subVectors(e.c,Go),gr.subVectors(Us,Ns),_r.subVectors(Is,Us),Gr.subVectors(Ns,Is);let t=[0,-gr.z,gr.y,0,-_r.z,_r.y,0,-Gr.z,Gr.y,gr.z,0,-gr.x,_r.z,0,-_r.x,Gr.z,0,-Gr.x,-gr.y,gr.x,0,-_r.y,_r.x,0,-Gr.y,Gr.x,0];return!Yu(t,Ns,Us,Is,dl)||(t=[1,0,0,0,1,0,0,0,1],!Yu(t,Ns,Us,Is,dl))?!1:(pl.crossVectors(gr,_r),t=[pl.x,pl.y,pl.z],Yu(t,Ns,Us,Is,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Oi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],oi=new Y,fl=new ia,Ns=new Y,Us=new Y,Is=new Y,gr=new Y,_r=new Y,Gr=new Y,Go=new Y,dl=new Y,pl=new Y,Wr=new Y;function Yu(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){Wr.fromArray(s,l);const h=o.x*Math.abs(Wr.x)+o.y*Math.abs(Wr.y)+o.z*Math.abs(Wr.z),f=e.dot(Wr),p=t.dot(Wr),g=r.dot(Wr);if(Math.max(-Math.max(f,p,g),Math.min(f,p,g))>h)return!1}return!0}const Lx=new ia,Wo=new Y,qu=new Y;class bf{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Lx.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);const t=Wo.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Wo,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(qu)),this.expandByPoint(Wo.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ki=new Y,$u=new Y,ml=new Y,vr=new Y,Zu=new Y,gl=new Y,Ku=new Y;class t_{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){$u.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),vr.copy(this.origin).sub($u);const l=e.distanceTo(t)*.5,u=-this.direction.dot(ml),h=vr.dot(this.direction),f=-vr.dot(ml),p=vr.lengthSq(),g=Math.abs(1-u*u);let x,y,S,M;if(g>0)if(x=u*f-h,y=u*h-f,M=l*g,x>=0)if(y>=-M)if(y<=M){const T=1/g;x*=T,y*=T,S=x*(x+u*y+2*h)+y*(u*x+y+2*f)+p}else y=l,x=Math.max(0,-(u*y+h)),S=-x*x+y*(y+2*f)+p;else y=-l,x=Math.max(0,-(u*y+h)),S=-x*x+y*(y+2*f)+p;else y<=-M?(x=Math.max(0,-(-u*l+h)),y=x>0?-l:Math.min(Math.max(-l,-f),l),S=-x*x+y*(y+2*f)+p):y<=M?(x=0,y=Math.min(Math.max(-l,-f),l),S=y*(y+2*f)+p):(x=Math.max(0,-(u*l+h)),y=x>0?l:Math.min(Math.max(-l,-f),l),S=-x*x+y*(y+2*f)+p);else y=u>0?-l:l,x=Math.max(0,-(u*y+h)),S=-x*x+y*(y+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,x),o&&o.copy($u).addScaledVector(ml,y),S}intersectSphere(e,t){ki.subVectors(e.center,this.origin);const r=ki.dot(this.direction),o=ki.dot(ki)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),h=r-u,f=r+u;return f<0?null:h<0?this.at(f,t):this.at(h,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,h,f;const p=1/this.direction.x,g=1/this.direction.y,x=1/this.direction.z,y=this.origin;return p>=0?(r=(e.min.x-y.x)*p,o=(e.max.x-y.x)*p):(r=(e.max.x-y.x)*p,o=(e.min.x-y.x)*p),g>=0?(l=(e.min.y-y.y)*g,u=(e.max.y-y.y)*g):(l=(e.max.y-y.y)*g,u=(e.min.y-y.y)*g),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),x>=0?(h=(e.min.z-y.z)*x,f=(e.max.z-y.z)*x):(h=(e.max.z-y.z)*x,f=(e.min.z-y.z)*x),r>f||h>o)||((h>r||r!==r)&&(r=h),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,r,o,l){Zu.subVectors(t,e),gl.subVectors(r,e),Ku.crossVectors(Zu,gl);let u=this.direction.dot(Ku),h;if(u>0){if(o)return null;h=1}else if(u<0)h=-1,u=-u;else return null;vr.subVectors(this.origin,e);const f=h*this.direction.dot(gl.crossVectors(vr,gl));if(f<0)return null;const p=h*this.direction.dot(Zu.cross(vr));if(p<0||f+p>u)return null;const g=-h*vr.dot(Ku);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(e,t,r,o,l,u,h,f,p,g,x,y,S,M,T,v){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,h,f,p,g,x,y,S,M,T,v)}set(e,t,r,o,l,u,h,f,p,g,x,y,S,M,T,v){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=o,_[1]=l,_[5]=u,_[9]=h,_[13]=f,_[2]=p,_[6]=g,_[10]=x,_[14]=y,_[3]=S,_[7]=M,_[11]=T,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Fs.setFromMatrixColumn(e,0).length(),l=1/Fs.setFromMatrixColumn(e,1).length(),u=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),h=Math.sin(r),f=Math.cos(o),p=Math.sin(o),g=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const y=u*g,S=u*x,M=h*g,T=h*x;t[0]=f*g,t[4]=-f*x,t[8]=p,t[1]=S+M*p,t[5]=y-T*p,t[9]=-h*f,t[2]=T-y*p,t[6]=M+S*p,t[10]=u*f}else if(e.order==="YXZ"){const y=f*g,S=f*x,M=p*g,T=p*x;t[0]=y+T*h,t[4]=M*h-S,t[8]=u*p,t[1]=u*x,t[5]=u*g,t[9]=-h,t[2]=S*h-M,t[6]=T+y*h,t[10]=u*f}else if(e.order==="ZXY"){const y=f*g,S=f*x,M=p*g,T=p*x;t[0]=y-T*h,t[4]=-u*x,t[8]=M+S*h,t[1]=S+M*h,t[5]=u*g,t[9]=T-y*h,t[2]=-u*p,t[6]=h,t[10]=u*f}else if(e.order==="ZYX"){const y=u*g,S=u*x,M=h*g,T=h*x;t[0]=f*g,t[4]=M*p-S,t[8]=y*p+T,t[1]=f*x,t[5]=T*p+y,t[9]=S*p-M,t[2]=-p,t[6]=h*f,t[10]=u*f}else if(e.order==="YZX"){const y=u*f,S=u*p,M=h*f,T=h*p;t[0]=f*g,t[4]=T-y*x,t[8]=M*x+S,t[1]=x,t[5]=u*g,t[9]=-h*g,t[2]=-p*g,t[6]=S*x+M,t[10]=y-T*x}else if(e.order==="XZY"){const y=u*f,S=u*p,M=h*f,T=h*p;t[0]=f*g,t[4]=-x,t[8]=p*g,t[1]=y*x+T,t[5]=u*g,t[9]=S*x-M,t[2]=M*x-S,t[6]=h*g,t[10]=T*x+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dx,e,Nx)}lookAt(e,t,r){const o=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),xr.crossVectors(r,Bn),xr.lengthSq()===0&&(Math.abs(r.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),xr.crossVectors(r,Bn)),xr.normalize(),_l.crossVectors(Bn,xr),o[0]=xr.x,o[4]=_l.x,o[8]=Bn.x,o[1]=xr.y,o[5]=_l.y,o[9]=Bn.y,o[2]=xr.z,o[6]=_l.z,o[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],h=r[4],f=r[8],p=r[12],g=r[1],x=r[5],y=r[9],S=r[13],M=r[2],T=r[6],v=r[10],_=r[14],N=r[3],P=r[7],A=r[11],$=r[15],k=o[0],F=o[4],G=o[8],b=o[12],C=o[1],O=o[5],re=o[9],ee=o[13],he=o[2],ie=o[6],te=o[10],q=o[14],I=o[3],le=o[7],ce=o[11],L=o[15];return l[0]=u*k+h*C+f*he+p*I,l[4]=u*F+h*O+f*ie+p*le,l[8]=u*G+h*re+f*te+p*ce,l[12]=u*b+h*ee+f*q+p*L,l[1]=g*k+x*C+y*he+S*I,l[5]=g*F+x*O+y*ie+S*le,l[9]=g*G+x*re+y*te+S*ce,l[13]=g*b+x*ee+y*q+S*L,l[2]=M*k+T*C+v*he+_*I,l[6]=M*F+T*O+v*ie+_*le,l[10]=M*G+T*re+v*te+_*ce,l[14]=M*b+T*ee+v*q+_*L,l[3]=N*k+P*C+A*he+$*I,l[7]=N*F+P*O+A*ie+$*le,l[11]=N*G+P*re+A*te+$*ce,l[15]=N*b+P*ee+A*q+$*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],h=e[5],f=e[9],p=e[13],g=e[2],x=e[6],y=e[10],S=e[14],M=e[3],T=e[7],v=e[11],_=e[15];return M*(+l*f*x-o*p*x-l*h*y+r*p*y+o*h*S-r*f*S)+T*(+t*f*S-t*p*y+l*u*y-o*u*S+o*p*g-l*f*g)+v*(+t*p*x-t*h*S-l*u*x+r*u*S+l*h*g-r*p*g)+_*(-o*h*g-t*f*x+t*h*y+o*u*x-r*u*y+r*f*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],g=e[8],x=e[9],y=e[10],S=e[11],M=e[12],T=e[13],v=e[14],_=e[15],N=x*v*p-T*y*p+T*f*S-h*v*S-x*f*_+h*y*_,P=M*y*p-g*v*p-M*f*S+u*v*S+g*f*_-u*y*_,A=g*T*p-M*x*p+M*h*S-u*T*S-g*h*_+u*x*_,$=M*x*f-g*T*f-M*h*y+u*T*y+g*h*v-u*x*v,k=t*N+r*P+o*A+l*$;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/k;return e[0]=N*F,e[1]=(T*y*l-x*v*l-T*o*S+r*v*S+x*o*_-r*y*_)*F,e[2]=(h*v*l-T*f*l+T*o*p-r*v*p-h*o*_+r*f*_)*F,e[3]=(x*f*l-h*y*l-x*o*p+r*y*p+h*o*S-r*f*S)*F,e[4]=P*F,e[5]=(g*v*l-M*y*l+M*o*S-t*v*S-g*o*_+t*y*_)*F,e[6]=(M*f*l-u*v*l-M*o*p+t*v*p+u*o*_-t*f*_)*F,e[7]=(u*y*l-g*f*l+g*o*p-t*y*p-u*o*S+t*f*S)*F,e[8]=A*F,e[9]=(M*x*l-g*T*l-M*r*S+t*T*S+g*r*_-t*x*_)*F,e[10]=(u*T*l-M*h*l+M*r*p-t*T*p-u*r*_+t*h*_)*F,e[11]=(g*h*l-u*x*l-g*r*p+t*x*p+u*r*S-t*h*S)*F,e[12]=$*F,e[13]=(g*T*o-M*x*o+M*r*y-t*T*y-g*r*v+t*x*v)*F,e[14]=(M*h*o-u*T*o-M*r*f+t*T*f+u*r*v-t*h*v)*F,e[15]=(u*x*o-g*h*o+g*r*f-t*x*f-u*r*y+t*h*y)*F,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,h=e.y,f=e.z,p=l*u,g=l*h;return this.set(p*u+r,p*h-o*f,p*f+o*h,0,p*h+o*f,g*h+r,g*f-o*u,0,p*f-o*h,g*f+o*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,h=t._z,f=t._w,p=l+l,g=u+u,x=h+h,y=l*p,S=l*g,M=l*x,T=u*g,v=u*x,_=h*x,N=f*p,P=f*g,A=f*x,$=r.x,k=r.y,F=r.z;return o[0]=(1-(T+_))*$,o[1]=(S+A)*$,o[2]=(M-P)*$,o[3]=0,o[4]=(S-A)*k,o[5]=(1-(y+_))*k,o[6]=(v+N)*k,o[7]=0,o[8]=(M+P)*F,o[9]=(v-N)*F,o[10]=(1-(y+T))*F,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Fs.set(o[0],o[1],o[2]).length();const u=Fs.set(o[4],o[5],o[6]).length(),h=Fs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],ai.copy(this);const p=1/l,g=1/u,x=1/h;return ai.elements[0]*=p,ai.elements[1]*=p,ai.elements[2]*=p,ai.elements[4]*=g,ai.elements[5]*=g,ai.elements[6]*=g,ai.elements[8]*=x,ai.elements[9]*=x,ai.elements[10]*=x,t.setFromRotationMatrix(ai),r.x=l,r.y=u,r.z=h,this}makePerspective(e,t,r,o,l,u,h=Xi){const f=this.elements,p=2*l/(t-e),g=2*l/(r-o),x=(t+e)/(t-e),y=(r+o)/(r-o);let S,M;if(h===Xi)S=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(h===Yl)S=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=g,f[9]=y,f[13]=0,f[2]=0,f[6]=0,f[10]=S,f[14]=M,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,o,l,u,h=Xi){const f=this.elements,p=1/(t-e),g=1/(r-o),x=1/(u-l),y=(t+e)*p,S=(r+o)*g;let M,T;if(h===Xi)M=(u+l)*x,T=-2*x;else if(h===Yl)M=l*x,T=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=2*p,f[4]=0,f[8]=0,f[12]=-y,f[1]=0,f[5]=2*g,f[9]=0,f[13]=-S,f[2]=0,f[6]=0,f[10]=T,f[14]=-M,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Fs=new Y,ai=new Ht,Dx=new Y(0,0,0),Nx=new Y(1,1,1),xr=new Y,_l=new Y,Bn=new Y,Nm=new Ht,Um=new rs;class Ti{constructor(e=0,t=0,r=0,o=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],h=o[8],f=o[1],p=o[5],g=o[9],x=o[2],y=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(an(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-an(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(an(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-x,S),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-an(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(h,l)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Nm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Um.setFromEuler(this),this.setFromQuaternion(Um,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class n_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ux=0;const Im=new Y,Os=new rs,Bi=new Ht,vl=new Y,Xo=new Y,Ix=new Y,Fx=new rs,Fm=new Y(1,0,0),Om=new Y(0,1,0),km=new Y(0,0,1),Bm={type:"added"},Ox={type:"removed"},ks={type:"childadded",child:null},Ju={type:"childremoved",child:null};class gn extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new Y,t=new Ti,r=new rs,o=new Y(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ht},normalMatrix:{value:new lt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new n_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Fm,e)}rotateY(e){return this.rotateOnAxis(Om,e)}rotateZ(e){return this.rotateOnAxis(km,e)}translateOnAxis(e,t){return Im.copy(e).applyQuaternion(this.quaternion),this.position.add(Im.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fm,e)}translateY(e){return this.translateOnAxis(Om,e)}translateZ(e){return this.translateOnAxis(km,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?vl.copy(e):vl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Xo,vl,this.up):Bi.lookAt(vl,Xo,this.up),this.quaternion.setFromRotationMatrix(Bi),o&&(Bi.extractRotation(o.matrixWorld),Os.setFromRotationMatrix(Bi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bm),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ox),Ju.child=e,this.dispatchEvent(Ju),Ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bm),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,Ix),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,Fx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const f=h.shapes;if(Array.isArray(f))for(let p=0,g=f.length;p<g;p++){const x=f[p];l(e.shapes,x)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let f=0,p=this.material.length;f<p;f++)h.push(l(e.materials,this.material[f]));o.material=h}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const f=this.animations[h];o.animations.push(l(e.animations,f))}}if(t){const h=u(e.geometries),f=u(e.materials),p=u(e.textures),g=u(e.images),x=u(e.shapes),y=u(e.skeletons),S=u(e.animations),M=u(e.nodes);h.length>0&&(r.geometries=h),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),x.length>0&&(r.shapes=x),y.length>0&&(r.skeletons=y),S.length>0&&(r.animations=S),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(h){const f=[];for(const p in h){const g=h[p];delete g.metadata,f.push(g)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}gn.DEFAULT_UP=new Y(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new Y,zi=new Y,Qu=new Y,Hi=new Y,Bs=new Y,zs=new Y,zm=new Y,eh=new Y,th=new Y,nh=new Y,ih=new Gt,rh=new Gt,sh=new Gt;class ci{constructor(e=new Y,t=new Y,r=new Y){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),li.subVectors(e,t),o.cross(li);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){li.subVectors(o,t),zi.subVectors(r,t),Qu.subVectors(e,t);const u=li.dot(li),h=li.dot(zi),f=li.dot(Qu),p=zi.dot(zi),g=zi.dot(Qu),x=u*p-h*h;if(x===0)return l.set(0,0,0),null;const y=1/x,S=(p*f-h*g)*y,M=(u*g-h*f)*y;return l.set(1-S-M,M,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,r,o,l,u,h,f){return this.getBarycoord(e,t,r,o,Hi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,Hi.x),f.addScaledVector(u,Hi.y),f.addScaledVector(h,Hi.z),f)}static getInterpolatedAttribute(e,t,r,o,l,u){return ih.setScalar(0),rh.setScalar(0),sh.setScalar(0),ih.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,r),sh.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(ih,l.x),u.addScaledVector(rh,l.y),u.addScaledVector(sh,l.z),u}static isFrontFacing(e,t,r,o){return li.subVectors(r,t),zi.subVectors(e,t),li.cross(zi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return ci.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,h;Bs.subVectors(o,r),zs.subVectors(l,r),eh.subVectors(e,r);const f=Bs.dot(eh),p=zs.dot(eh);if(f<=0&&p<=0)return t.copy(r);th.subVectors(e,o);const g=Bs.dot(th),x=zs.dot(th);if(g>=0&&x<=g)return t.copy(o);const y=f*x-g*p;if(y<=0&&f>=0&&g<=0)return u=f/(f-g),t.copy(r).addScaledVector(Bs,u);nh.subVectors(e,l);const S=Bs.dot(nh),M=zs.dot(nh);if(M>=0&&S<=M)return t.copy(l);const T=S*p-f*M;if(T<=0&&p>=0&&M<=0)return h=p/(p-M),t.copy(r).addScaledVector(zs,h);const v=g*M-S*x;if(v<=0&&x-g>=0&&S-M>=0)return zm.subVectors(l,o),h=(x-g)/(x-g+(S-M)),t.copy(o).addScaledVector(zm,h);const _=1/(v+T+y);return u=T*_,h=y*_,t.copy(r).addScaledVector(Bs,u).addScaledVector(zs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const i_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},xl={h:0,s:0,l:0};function oh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Tt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=yt.workingColorSpace){return this.r=e,this.g=t,this.b=r,yt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=yt.workingColorSpace){if(e=yx(e,1),t=an(t,0,1),r=an(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=oh(u,l,e+1/3),this.g=oh(u,l,e),this.b=oh(u,l,e-1/3)}return yt.toWorkingColorSpace(this,o),this}setStyle(e,t=Zn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],h=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zn){const r=i_[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return yt.fromWorkingColorSpace(mn.copy(this),e),Math.round(an(mn.r*255,0,255))*65536+Math.round(an(mn.g*255,0,255))*256+Math.round(an(mn.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.fromWorkingColorSpace(mn.copy(this),t);const r=mn.r,o=mn.g,l=mn.b,u=Math.max(r,o,l),h=Math.min(r,o,l);let f,p;const g=(h+u)/2;if(h===u)f=0,p=0;else{const x=u-h;switch(p=g<=.5?x/(u+h):x/(2-u-h),u){case r:f=(o-l)/x+(o<l?6:0);break;case o:f=(l-r)/x+2;break;case l:f=(r-o)/x+4;break}f/=6}return e.h=f,e.s=p,e.l=g,e}getRGB(e,t=yt.workingColorSpace){return yt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Zn){yt.fromWorkingColorSpace(mn.copy(this),e);const t=mn.r,r=mn.g,o=mn.b;return e!==Zn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+t,yr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(yr),e.getHSL(xl);const r=Gu(yr.h,xl.h,t),o=Gu(yr.s,xl.s,t),l=Gu(yr.l,xl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new Tt;Tt.NAMES=i_;let kx=0;class ra extends os{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=oo(),this.name="",this.blending=Zs,this.side=Ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Ch,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(r.blending=this.blending),this.side!==Ar&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ah&&(r.blendSrc=this.blendSrc),this.blendDst!==Ch&&(r.blendDst=this.blendDst),this.blendEquation!==Kr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Em&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const h in l){const f=l[h];delete f.metadata,u.push(f)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class r_ extends ra{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=kg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jt=new Y,yl=new Ue;class Mi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Tm,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Vo(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ln(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),r=Ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),r=Ln(r,this.array),o=Ln(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),r=Ln(r,this.array),o=Ln(o,this.array),l=Ln(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tm&&(e.usage=this.usage),e}}class s_ extends Mi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class o_ extends Mi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Ei extends Mi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Bx=0;const $n=new Ht,ah=new gn,Hs=new Y,zn=new ia,jo=new ia,rn=new Y;class Rr extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=oo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jg(e)?o_:s_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new lt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,r){return $n.makeTranslation(e,t,r),this.applyMatrix4($n),this}scale(e,t,r){return $n.makeScale(e,t,r),this.applyMatrix4($n),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ei(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];zn.setFromBufferAttribute(l),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const r=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const h=t[l];jo.setFromBufferAttribute(h),this.morphTargetsRelative?(rn.addVectors(zn.min,jo.min),zn.expandByPoint(rn),rn.addVectors(zn.max,jo.max),zn.expandByPoint(rn)):(zn.expandByPoint(jo.min),zn.expandByPoint(jo.max))}zn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)rn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(rn));if(t)for(let l=0,u=t.length;l<u;l++){const h=t[l],f=this.morphTargetsRelative;for(let p=0,g=h.count;p<g;p++)rn.fromBufferAttribute(h,p),f&&(Hs.fromBufferAttribute(e,p),rn.add(Hs)),o=Math.max(o,r.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mi(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),h=[],f=[];for(let G=0;G<r.count;G++)h[G]=new Y,f[G]=new Y;const p=new Y,g=new Y,x=new Y,y=new Ue,S=new Ue,M=new Ue,T=new Y,v=new Y;function _(G,b,C){p.fromBufferAttribute(r,G),g.fromBufferAttribute(r,b),x.fromBufferAttribute(r,C),y.fromBufferAttribute(l,G),S.fromBufferAttribute(l,b),M.fromBufferAttribute(l,C),g.sub(p),x.sub(p),S.sub(y),M.sub(y);const O=1/(S.x*M.y-M.x*S.y);isFinite(O)&&(T.copy(g).multiplyScalar(M.y).addScaledVector(x,-S.y).multiplyScalar(O),v.copy(x).multiplyScalar(S.x).addScaledVector(g,-M.x).multiplyScalar(O),h[G].add(T),h[b].add(T),h[C].add(T),f[G].add(v),f[b].add(v),f[C].add(v))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let G=0,b=N.length;G<b;++G){const C=N[G],O=C.start,re=C.count;for(let ee=O,he=O+re;ee<he;ee+=3)_(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}const P=new Y,A=new Y,$=new Y,k=new Y;function F(G){$.fromBufferAttribute(o,G),k.copy($);const b=h[G];P.copy(b),P.sub($.multiplyScalar($.dot(b))).normalize(),A.crossVectors(k,b);const O=A.dot(f[G])<0?-1:1;u.setXYZW(G,P.x,P.y,P.z,O)}for(let G=0,b=N.length;G<b;++G){const C=N[G],O=C.start,re=C.count;for(let ee=O,he=O+re;ee<he;ee+=3)F(e.getX(ee+0)),F(e.getX(ee+1)),F(e.getX(ee+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let y=0,S=r.count;y<S;y++)r.setXYZ(y,0,0,0);const o=new Y,l=new Y,u=new Y,h=new Y,f=new Y,p=new Y,g=new Y,x=new Y;if(e)for(let y=0,S=e.count;y<S;y+=3){const M=e.getX(y+0),T=e.getX(y+1),v=e.getX(y+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,v),g.subVectors(u,l),x.subVectors(o,l),g.cross(x),h.fromBufferAttribute(r,M),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,v),h.add(g),f.add(g),p.add(g),r.setXYZ(M,h.x,h.y,h.z),r.setXYZ(T,f.x,f.y,f.z),r.setXYZ(v,p.x,p.y,p.z)}else for(let y=0,S=t.count;y<S;y+=3)o.fromBufferAttribute(t,y+0),l.fromBufferAttribute(t,y+1),u.fromBufferAttribute(t,y+2),g.subVectors(u,l),x.subVectors(o,l),g.cross(x),r.setXYZ(y+0,g.x,g.y,g.z),r.setXYZ(y+1,g.x,g.y,g.z),r.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(h,f){const p=h.array,g=h.itemSize,x=h.normalized,y=new p.constructor(f.length*g);let S=0,M=0;for(let T=0,v=f.length;T<v;T++){h.isInterleavedBufferAttribute?S=f[T]*h.data.stride+h.offset:S=f[T]*g;for(let _=0;_<g;_++)y[M++]=p[S++]}return new Mi(y,g,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rr,r=this.index.array,o=this.attributes;for(const h in o){const f=o[h],p=e(f,r);t.setAttribute(h,p)}const l=this.morphAttributes;for(const h in l){const f=[],p=l[h];for(let g=0,x=p.length;g<x;g++){const y=p[g],S=e(y,r);f.push(S)}t.morphAttributes[h]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,f=u.length;h<f;h++){const p=u[h];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],g=[];for(let x=0,y=p.length;x<y;x++){const S=p[x];g.push(S.toJSON(e.data))}g.length>0&&(o[f]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(t))}const l=e.morphAttributes;for(const p in l){const g=[],x=l[p];for(let y=0,S=x.length;y<S;y++)g.push(x[y].clone(t));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,g=u.length;p<g;p++){const x=u[p];this.addGroup(x.start,x.count,x.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hm=new Ht,Xr=new t_,Sl=new bf,Vm=new Y,Ml=new Y,El=new Y,Tl=new Y,lh=new Y,wl=new Y,Gm=new Y,Al=new Y;class fi extends gn{constructor(e=new Rr,t=new r_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const h=this.morphTargetInfluences;if(l&&h){wl.set(0,0,0);for(let f=0,p=l.length;f<p;f++){const g=h[f],x=l[f];g!==0&&(lh.fromBufferAttribute(x,e),u?wl.addScaledVector(lh,g):wl.addScaledVector(lh.sub(t),g))}t.add(wl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Sl.copy(r.boundingSphere),Sl.applyMatrix4(l),Xr.copy(e.ray).recast(e.near),!(Sl.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Sl,Vm)===null||Xr.origin.distanceToSquared(Vm)>(e.far-e.near)**2))&&(Hm.copy(l).invert(),Xr.copy(e.ray).applyMatrix4(Hm),!(r.boundingBox!==null&&Xr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,h=l.index,f=l.attributes.position,p=l.attributes.uv,g=l.attributes.uv1,x=l.attributes.normal,y=l.groups,S=l.drawRange;if(h!==null)if(Array.isArray(u))for(let M=0,T=y.length;M<T;M++){const v=y[M],_=u[v.materialIndex],N=Math.max(v.start,S.start),P=Math.min(h.count,Math.min(v.start+v.count,S.start+S.count));for(let A=N,$=P;A<$;A+=3){const k=h.getX(A),F=h.getX(A+1),G=h.getX(A+2);o=Cl(this,_,e,r,p,g,x,k,F,G),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=v.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),T=Math.min(h.count,S.start+S.count);for(let v=M,_=T;v<_;v+=3){const N=h.getX(v),P=h.getX(v+1),A=h.getX(v+2);o=Cl(this,u,e,r,p,g,x,N,P,A),o&&(o.faceIndex=Math.floor(v/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(u))for(let M=0,T=y.length;M<T;M++){const v=y[M],_=u[v.materialIndex],N=Math.max(v.start,S.start),P=Math.min(f.count,Math.min(v.start+v.count,S.start+S.count));for(let A=N,$=P;A<$;A+=3){const k=A,F=A+1,G=A+2;o=Cl(this,_,e,r,p,g,x,k,F,G),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=v.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),T=Math.min(f.count,S.start+S.count);for(let v=M,_=T;v<_;v+=3){const N=v,P=v+1,A=v+2;o=Cl(this,u,e,r,p,g,x,N,P,A),o&&(o.faceIndex=Math.floor(v/3),t.push(o))}}}}function zx(s,e,t,r,o,l,u,h){let f;if(e.side===Nn?f=r.intersectTriangle(u,l,o,!0,h):f=r.intersectTriangle(o,l,u,e.side===Ar,h),f===null)return null;Al.copy(h),Al.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Al);return p<t.near||p>t.far?null:{distance:p,point:Al.clone(),object:s}}function Cl(s,e,t,r,o,l,u,h,f,p){s.getVertexPosition(h,Ml),s.getVertexPosition(f,El),s.getVertexPosition(p,Tl);const g=zx(s,e,t,r,Ml,El,Tl,Gm);if(g){const x=new Y;ci.getBarycoord(Gm,Ml,El,Tl,x),o&&(g.uv=ci.getInterpolatedAttribute(o,h,f,p,x,new Ue)),l&&(g.uv1=ci.getInterpolatedAttribute(l,h,f,p,x,new Ue)),u&&(g.normal=ci.getInterpolatedAttribute(u,h,f,p,x,new Y),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const y={a:h,b:f,c:p,normal:new Y,materialIndex:0};ci.getNormal(Ml,El,Tl,y.normal),g.face=y,g.barycoord=x}return g}class ao extends Rr{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const h=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const f=[],p=[],g=[],x=[];let y=0,S=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new Ei(p,3)),this.setAttribute("normal",new Ei(g,3)),this.setAttribute("uv",new Ei(x,2));function M(T,v,_,N,P,A,$,k,F,G,b){const C=A/F,O=$/G,re=A/2,ee=$/2,he=k/2,ie=F+1,te=G+1;let q=0,I=0;const le=new Y;for(let ce=0;ce<te;ce++){const L=ce*O-ee;for(let J=0;J<ie;J++){const we=J*C-re;le[T]=we*N,le[v]=L*P,le[_]=he,p.push(le.x,le.y,le.z),le[T]=0,le[v]=0,le[_]=k>0?1:-1,g.push(le.x,le.y,le.z),x.push(J/F),x.push(1-ce/G),q+=1}}for(let ce=0;ce<G;ce++)for(let L=0;L<F;L++){const J=y+L+ie*ce,we=y+L+ie*(ce+1),K=y+(L+1)+ie*(ce+1),fe=y+(L+1)+ie*ce;f.push(J,we,fe),f.push(we,K,fe),I+=6}h.addGroup(S,I,b),S+=I,y+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ao(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ro(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Mn(s){const e={};for(let t=0;t<s.length;t++){const r=ro(s[t]);for(const o in r)e[o]=r[o]}return e}function Hx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function a_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const Vx={clone:ro,merge:Mn};var Gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Cr extends ra{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gx,this.fragmentShader=Wx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=Hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class l_ extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Sr=new Y,Wm=new Ue,Xm=new Ue;class Kn extends l_{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ff*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ff*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,Wm,Xm),t.subVectors(Xm,Wm)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gl*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/f,t-=u.offsetY*r/p,o*=u.width/f,r*=u.height/p}const h=this.filmOffset;h!==0&&(l+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vs=-90,Gs=1;class Xx extends gn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Kn(Vs,Gs,e,t);o.layers=this.layers,this.add(o);const l=new Kn(Vs,Gs,e,t);l.layers=this.layers,this.add(l);const u=new Kn(Vs,Gs,e,t);u.layers=this.layers,this.add(u);const h=new Kn(Vs,Gs,e,t);h.layers=this.layers,this.add(h);const f=new Kn(Vs,Gs,e,t);f.layers=this.layers,this.add(f);const p=new Kn(Vs,Gs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,h,f]=t;for(const p of t)this.remove(p);if(e===Xi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Yl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,h,f,p,g]=this.children,x=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,h),e.setRenderTarget(r,3,o),e.render(t,f),e.setRenderTarget(r,4,o),e.render(t,p),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,o),e.render(t,g),e.setRenderTarget(x,y,S),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class c_ extends Un{constructor(e,t,r,o,l,u,h,f,p,g){e=e!==void 0?e:[],t=t!==void 0?t:eo,super(e,t,r,o,l,u,h,f,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jx extends is{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new c_(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ao(5,5,5),l=new Cr({name:"CubemapFromEquirect",uniforms:ro(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Nn,blending:Tr});l.uniforms.tEquirect.value=t;const u=new fi(o,l),h=t.minFilter;return t.minFilter===es&&(t.minFilter=Si),new Xx(1,10,this).update(e,u),t.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const ch=new Y,Yx=new Y,qx=new lt;class Mr{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=ch.subVectors(r,t).cross(Yx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(ch),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||qx.getNormalMatrix(e),o=this.coplanarPoint(ch).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jr=new bf,Rl=new Y;class Pf{constructor(e=new Mr,t=new Mr,r=new Mr,o=new Mr,l=new Mr,u=new Mr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(r),h[3].copy(o),h[4].copy(l),h[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Xi){const r=this.planes,o=e.elements,l=o[0],u=o[1],h=o[2],f=o[3],p=o[4],g=o[5],x=o[6],y=o[7],S=o[8],M=o[9],T=o[10],v=o[11],_=o[12],N=o[13],P=o[14],A=o[15];if(r[0].setComponents(f-l,y-p,v-S,A-_).normalize(),r[1].setComponents(f+l,y+p,v+S,A+_).normalize(),r[2].setComponents(f+u,y+g,v+M,A+N).normalize(),r[3].setComponents(f-u,y-g,v-M,A-N).normalize(),r[4].setComponents(f-h,y-x,v-T,A-P).normalize(),t===Xi)r[5].setComponents(f+h,y+x,v+T,A+P).normalize();else if(t===Yl)r[5].setComponents(h,x,T,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){return jr.center.set(0,0,0),jr.radius=.7071067811865476,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Rl.x=o.normal.x>0?e.max.x:e.min.x,Rl.y=o.normal.y>0?e.max.y:e.min.y,Rl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function u_(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function $x(s){const e=new WeakMap;function t(h,f){const p=h.array,g=h.usage,x=p.byteLength,y=s.createBuffer();s.bindBuffer(f,y),s.bufferData(f,p,g),h.onUploadCallback();let S;if(p instanceof Float32Array)S=s.FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=s.SHORT;else if(p instanceof Uint32Array)S=s.UNSIGNED_INT;else if(p instanceof Int32Array)S=s.INT;else if(p instanceof Int8Array)S=s.BYTE;else if(p instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:x}}function r(h,f,p){const g=f.array,x=f.updateRanges;if(s.bindBuffer(p,h),x.length===0)s.bufferSubData(p,0,g);else{x.sort((S,M)=>S.start-M.start);let y=0;for(let S=1;S<x.length;S++){const M=x[y],T=x[S];T.start<=M.start+M.count+1?M.count=Math.max(M.count,T.start+T.count-M.start):(++y,x[y]=T)}x.length=y+1;for(let S=0,M=x.length;S<M;S++){const T=x[S];s.bufferSubData(p,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);const f=e.get(h);f&&(s.deleteBuffer(f.buffer),e.delete(h))}function u(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=e.get(h);(!g||g.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,t(h,f));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,f),p.version=h.version}}return{get:o,remove:l,update:u}}class nc extends Rr{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,h=Math.floor(r),f=Math.floor(o),p=h+1,g=f+1,x=e/h,y=t/f,S=[],M=[],T=[],v=[];for(let _=0;_<g;_++){const N=_*y-u;for(let P=0;P<p;P++){const A=P*x-l;M.push(A,-N,0),T.push(0,0,1),v.push(P/h),v.push(1-_/f)}}for(let _=0;_<f;_++)for(let N=0;N<h;N++){const P=N+p*_,A=N+p*(_+1),$=N+1+p*(_+1),k=N+1+p*_;S.push(P,A,k),S.push(A,$,k)}this.setIndex(S),this.setAttribute("position",new Ei(M,3)),this.setAttribute("normal",new Ei(T,3)),this.setAttribute("uv",new Ei(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.width,e.height,e.widthSegments,e.heightSegments)}}var Zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kx=`#ifdef USE_ALPHAHASH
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
#endif`,Jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ty=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ny=`#ifdef USE_AOMAP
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
#endif`,iy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ry=`#ifdef USE_BATCHING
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
#endif`,sy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ay=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ly=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cy=`#ifdef USE_IRIDESCENCE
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
#endif`,uy=`#ifdef USE_BUMPMAP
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
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_y=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xy=`#define PI 3.141592653589793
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
} // validated`,yy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sy=`vec3 transformedNormal = objectNormal;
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
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ty=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ry=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Ly=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Oy=`#ifdef USE_GRADIENTMAP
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
}`,ky=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,By=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hy=`uniform bool receiveShadow;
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
#endif`,Vy=`#ifdef USE_ENVMAP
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
#endif`,Gy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yy=`PhysicalMaterial material;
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
#endif`,qy=`struct PhysicalMaterial {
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
}`,$y=`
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
#endif`,Zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sS=`#if defined( USE_POINTS_UV )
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
#endif`,oS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hS=`#ifdef USE_MORPHTARGETS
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
#endif`,fS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_S=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vS=`#ifdef USE_NORMALMAP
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
#endif`,xS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ES=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,CS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,LS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,US=`float getShadowMask() {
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
}`,IS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FS=`#ifdef USE_SKINNING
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
#endif`,OS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kS=`#ifdef USE_SKINNING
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
#endif`,BS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,VS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GS=`#ifdef USE_TRANSMISSION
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
#endif`,WS=`#ifdef USE_TRANSMISSION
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
#endif`,XS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $S=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZS=`uniform sampler2D t2D;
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
}`,KS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,QS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`#include <common>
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
}`,nM=`#if DEPTH_PACKING == 3200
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
}`,iM=`#define DISTANCE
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
}`,rM=`#define DISTANCE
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`uniform float scale;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,uM=`uniform vec3 diffuse;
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
}`,hM=`#define LAMBERT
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
}`,fM=`#define LAMBERT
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
}`,dM=`#define MATCAP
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
}`,pM=`#define MATCAP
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
}`,mM=`#define NORMAL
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
}`,gM=`#define NORMAL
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
}`,_M=`#define PHONG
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
}`,vM=`#define PHONG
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
}`,xM=`#define STANDARD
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
}`,yM=`#define STANDARD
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
}`,SM=`#define TOON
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
}`,MM=`#define TOON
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
}`,EM=`uniform float size;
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
}`,TM=`uniform vec3 diffuse;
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
}`,wM=`#include <common>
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
}`,AM=`uniform vec3 color;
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
}`,CM=`uniform float rotation;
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
}`,RM=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Zx,alphahash_pars_fragment:Kx,alphamap_fragment:Jx,alphamap_pars_fragment:Qx,alphatest_fragment:ey,alphatest_pars_fragment:ty,aomap_fragment:ny,aomap_pars_fragment:iy,batching_pars_vertex:ry,batching_vertex:sy,begin_vertex:oy,beginnormal_vertex:ay,bsdfs:ly,iridescence_fragment:cy,bumpmap_pars_fragment:uy,clipping_planes_fragment:hy,clipping_planes_pars_fragment:fy,clipping_planes_pars_vertex:dy,clipping_planes_vertex:py,color_fragment:my,color_pars_fragment:gy,color_pars_vertex:_y,color_vertex:vy,common:xy,cube_uv_reflection_fragment:yy,defaultnormal_vertex:Sy,displacementmap_pars_vertex:My,displacementmap_vertex:Ey,emissivemap_fragment:Ty,emissivemap_pars_fragment:wy,colorspace_fragment:Ay,colorspace_pars_fragment:Cy,envmap_fragment:Ry,envmap_common_pars_fragment:by,envmap_pars_fragment:Py,envmap_pars_vertex:Ly,envmap_physical_pars_fragment:Vy,envmap_vertex:Dy,fog_vertex:Ny,fog_pars_vertex:Uy,fog_fragment:Iy,fog_pars_fragment:Fy,gradientmap_pars_fragment:Oy,lightmap_pars_fragment:ky,lights_lambert_fragment:By,lights_lambert_pars_fragment:zy,lights_pars_begin:Hy,lights_toon_fragment:Gy,lights_toon_pars_fragment:Wy,lights_phong_fragment:Xy,lights_phong_pars_fragment:jy,lights_physical_fragment:Yy,lights_physical_pars_fragment:qy,lights_fragment_begin:$y,lights_fragment_maps:Zy,lights_fragment_end:Ky,logdepthbuf_fragment:Jy,logdepthbuf_pars_fragment:Qy,logdepthbuf_pars_vertex:eS,logdepthbuf_vertex:tS,map_fragment:nS,map_pars_fragment:iS,map_particle_fragment:rS,map_particle_pars_fragment:sS,metalnessmap_fragment:oS,metalnessmap_pars_fragment:aS,morphinstance_vertex:lS,morphcolor_vertex:cS,morphnormal_vertex:uS,morphtarget_pars_vertex:hS,morphtarget_vertex:fS,normal_fragment_begin:dS,normal_fragment_maps:pS,normal_pars_fragment:mS,normal_pars_vertex:gS,normal_vertex:_S,normalmap_pars_fragment:vS,clearcoat_normal_fragment_begin:xS,clearcoat_normal_fragment_maps:yS,clearcoat_pars_fragment:SS,iridescence_pars_fragment:MS,opaque_fragment:ES,packing:TS,premultiplied_alpha_fragment:wS,project_vertex:AS,dithering_fragment:CS,dithering_pars_fragment:RS,roughnessmap_fragment:bS,roughnessmap_pars_fragment:PS,shadowmap_pars_fragment:LS,shadowmap_pars_vertex:DS,shadowmap_vertex:NS,shadowmask_pars_fragment:US,skinbase_vertex:IS,skinning_pars_vertex:FS,skinning_vertex:OS,skinnormal_vertex:kS,specularmap_fragment:BS,specularmap_pars_fragment:zS,tonemapping_fragment:HS,tonemapping_pars_fragment:VS,transmission_fragment:GS,transmission_pars_fragment:WS,uv_pars_fragment:XS,uv_pars_vertex:jS,uv_vertex:YS,worldpos_vertex:qS,background_vert:$S,background_frag:ZS,backgroundCube_vert:KS,backgroundCube_frag:JS,cube_vert:QS,cube_frag:eM,depth_vert:tM,depth_frag:nM,distanceRGBA_vert:iM,distanceRGBA_frag:rM,equirect_vert:sM,equirect_frag:oM,linedashed_vert:aM,linedashed_frag:lM,meshbasic_vert:cM,meshbasic_frag:uM,meshlambert_vert:hM,meshlambert_frag:fM,meshmatcap_vert:dM,meshmatcap_frag:pM,meshnormal_vert:mM,meshnormal_frag:gM,meshphong_vert:_M,meshphong_frag:vM,meshphysical_vert:xM,meshphysical_frag:yM,meshtoon_vert:SM,meshtoon_frag:MM,points_vert:EM,points_frag:TM,shadow_vert:wM,shadow_frag:AM,sprite_vert:CM,sprite_frag:RM},Pe={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},yi={basic:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Mn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Mn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Mn([Pe.points,Pe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Mn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Mn([Pe.common,Pe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Mn([Pe.sprite,Pe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Mn([Pe.common,Pe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Mn([Pe.lights,Pe.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};yi.physical={uniforms:Mn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const bl={r:0,b:0,g:0},Yr=new Ti,bM=new Ht;function PM(s,e,t,r,o,l,u){const h=new Tt(0);let f=l===!0?0:1,p,g,x=null,y=0,S=null;function M(N){let P=N.isScene===!0?N.background:null;return P&&P.isTexture&&(P=(N.backgroundBlurriness>0?t:e).get(P)),P}function T(N){let P=!1;const A=M(N);A===null?_(h,f):A&&A.isColor&&(_(A,1),P=!0);const $=s.xr.getEnvironmentBlendMode();$==="additive"?r.buffers.color.setClear(0,0,0,1,u):$==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(N,P){const A=M(P);A&&(A.isCubeTexture||A.mapping===ec)?(g===void 0&&(g=new fi(new ao(1,1,1),new Cr({name:"BackgroundCubeMaterial",uniforms:ro(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function($,k,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Yr.copy(P.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),g.material.uniforms.envMap.value=A,g.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(bM.makeRotationFromEuler(Yr)),g.material.toneMapped=yt.getTransfer(A.colorSpace)!==bt,(x!==A||y!==A.version||S!==s.toneMapping)&&(g.material.needsUpdate=!0,x=A,y=A.version,S=s.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null)):A&&A.isTexture&&(p===void 0&&(p=new fi(new nc(2,2),new Cr({name:"BackgroundMaterial",uniforms:ro(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Ar,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=A,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=yt.getTransfer(A.colorSpace)!==bt,A.matrixAutoUpdate===!0&&A.updateMatrix(),p.material.uniforms.uvTransform.value.copy(A.matrix),(x!==A||y!==A.version||S!==s.toneMapping)&&(p.material.needsUpdate=!0,x=A,y=A.version,S=s.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function _(N,P){N.getRGB(bl,a_(s)),r.buffers.color.setClear(bl.r,bl.g,bl.b,P,u)}return{getClearColor:function(){return h},setClearColor:function(N,P=1){h.set(N),f=P,_(h,f)},getClearAlpha:function(){return f},setClearAlpha:function(N){f=N,_(h,f)},render:T,addToRenderList:v}}function LM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=y(null);let l=o,u=!1;function h(C,O,re,ee,he){let ie=!1;const te=x(ee,re,O);l!==te&&(l=te,p(l.object)),ie=S(C,ee,re,he),ie&&M(C,ee,re,he),he!==null&&e.update(he,s.ELEMENT_ARRAY_BUFFER),(ie||u)&&(u=!1,A(C,O,re,ee),he!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(he).buffer))}function f(){return s.createVertexArray()}function p(C){return s.bindVertexArray(C)}function g(C){return s.deleteVertexArray(C)}function x(C,O,re){const ee=re.wireframe===!0;let he=r[C.id];he===void 0&&(he={},r[C.id]=he);let ie=he[O.id];ie===void 0&&(ie={},he[O.id]=ie);let te=ie[ee];return te===void 0&&(te=y(f()),ie[ee]=te),te}function y(C){const O=[],re=[],ee=[];for(let he=0;he<t;he++)O[he]=0,re[he]=0,ee[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:re,attributeDivisors:ee,object:C,attributes:{},index:null}}function S(C,O,re,ee){const he=l.attributes,ie=O.attributes;let te=0;const q=re.getAttributes();for(const I in q)if(q[I].location>=0){const ce=he[I];let L=ie[I];if(L===void 0&&(I==="instanceMatrix"&&C.instanceMatrix&&(L=C.instanceMatrix),I==="instanceColor"&&C.instanceColor&&(L=C.instanceColor)),ce===void 0||ce.attribute!==L||L&&ce.data!==L.data)return!0;te++}return l.attributesNum!==te||l.index!==ee}function M(C,O,re,ee){const he={},ie=O.attributes;let te=0;const q=re.getAttributes();for(const I in q)if(q[I].location>=0){let ce=ie[I];ce===void 0&&(I==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),I==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor));const L={};L.attribute=ce,ce&&ce.data&&(L.data=ce.data),he[I]=L,te++}l.attributes=he,l.attributesNum=te,l.index=ee}function T(){const C=l.newAttributes;for(let O=0,re=C.length;O<re;O++)C[O]=0}function v(C){_(C,0)}function _(C,O){const re=l.newAttributes,ee=l.enabledAttributes,he=l.attributeDivisors;re[C]=1,ee[C]===0&&(s.enableVertexAttribArray(C),ee[C]=1),he[C]!==O&&(s.vertexAttribDivisor(C,O),he[C]=O)}function N(){const C=l.newAttributes,O=l.enabledAttributes;for(let re=0,ee=O.length;re<ee;re++)O[re]!==C[re]&&(s.disableVertexAttribArray(re),O[re]=0)}function P(C,O,re,ee,he,ie,te){te===!0?s.vertexAttribIPointer(C,O,re,he,ie):s.vertexAttribPointer(C,O,re,ee,he,ie)}function A(C,O,re,ee){T();const he=ee.attributes,ie=re.getAttributes(),te=O.defaultAttributeValues;for(const q in ie){const I=ie[q];if(I.location>=0){let le=he[q];if(le===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(le=C.instanceColor)),le!==void 0){const ce=le.normalized,L=le.itemSize,J=e.get(le);if(J===void 0)continue;const we=J.buffer,K=J.type,fe=J.bytesPerElement,Ee=K===s.INT||K===s.UNSIGNED_INT||le.gpuType===Ef;if(le.isInterleavedBufferAttribute){const xe=le.data,Ce=xe.stride,Ie=le.offset;if(xe.isInstancedInterleavedBuffer){for(let Qe=0;Qe<I.locationSize;Qe++)_(I.location+Qe,xe.meshPerAttribute);C.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Qe=0;Qe<I.locationSize;Qe++)v(I.location+Qe);s.bindBuffer(s.ARRAY_BUFFER,we);for(let Qe=0;Qe<I.locationSize;Qe++)P(I.location+Qe,L/I.locationSize,K,ce,Ce*fe,(Ie+L/I.locationSize*Qe)*fe,Ee)}else{if(le.isInstancedBufferAttribute){for(let xe=0;xe<I.locationSize;xe++)_(I.location+xe,le.meshPerAttribute);C.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let xe=0;xe<I.locationSize;xe++)v(I.location+xe);s.bindBuffer(s.ARRAY_BUFFER,we);for(let xe=0;xe<I.locationSize;xe++)P(I.location+xe,L/I.locationSize,K,ce,L*fe,L/I.locationSize*xe*fe,Ee)}}else if(te!==void 0){const ce=te[q];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(I.location,ce);break;case 3:s.vertexAttrib3fv(I.location,ce);break;case 4:s.vertexAttrib4fv(I.location,ce);break;default:s.vertexAttrib1fv(I.location,ce)}}}}N()}function $(){G();for(const C in r){const O=r[C];for(const re in O){const ee=O[re];for(const he in ee)g(ee[he].object),delete ee[he];delete O[re]}delete r[C]}}function k(C){if(r[C.id]===void 0)return;const O=r[C.id];for(const re in O){const ee=O[re];for(const he in ee)g(ee[he].object),delete ee[he];delete O[re]}delete r[C.id]}function F(C){for(const O in r){const re=r[O];if(re[C.id]===void 0)continue;const ee=re[C.id];for(const he in ee)g(ee[he].object),delete ee[he];delete re[C.id]}}function G(){b(),u=!0,l!==o&&(l=o,p(l.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:G,resetDefaultState:b,dispose:$,releaseStatesOfGeometry:k,releaseStatesOfProgram:F,initAttributes:T,enableAttribute:v,disableUnusedAttributes:N}}function DM(s,e,t){let r;function o(p){r=p}function l(p,g){s.drawArrays(r,p,g),t.update(g,r,1)}function u(p,g,x){x!==0&&(s.drawArraysInstanced(r,p,g,x),t.update(g,r,x))}function h(p,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,g,0,x);let S=0;for(let M=0;M<x;M++)S+=g[M];t.update(S,r,1)}function f(p,g,x,y){if(x===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let M=0;M<p.length;M++)u(p[M],g[M],y[M]);else{S.multiDrawArraysInstancedWEBGL(r,p,0,g,0,y,0,x);let M=0;for(let T=0;T<x;T++)M+=g[T]*y[T];t.update(M,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function NM(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(F){return!(F!==hi&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(F){const G=F===na&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==qi&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Wi&&!G)}function f(F){if(F==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=f(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const x=t.logarithmicDepthBuffer===!0,y=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),N=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),$=M>0,k=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:x,reverseDepthBuffer:y,maxTextures:S,maxVertexTextures:M,maxTextureSize:T,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:N,maxVaryings:P,maxFragmentUniforms:A,vertexTextures:$,maxSamples:k}}function UM(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Mr,h=new lt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(x,y){const S=x.length!==0||y||r!==0||o;return o=y,r=x.length,S},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,y){t=g(x,y,0)},this.setState=function(x,y,S){const M=x.clippingPlanes,T=x.clipIntersection,v=x.clipShadows,_=s.get(x);if(!o||M===null||M.length===0||l&&!v)l?g(null):p();else{const N=l?0:r,P=N*4;let A=_.clippingState||null;f.value=A,A=g(M,y,P,S);for(let $=0;$!==P;++$)A[$]=t[$];_.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=N}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(x,y,S,M){const T=x!==null?x.length:0;let v=null;if(T!==0){if(v=f.value,M!==!0||v===null){const _=S+T*4,N=y.matrixWorldInverse;h.getNormalMatrix(N),(v===null||v.length<_)&&(v=new Float32Array(_));for(let P=0,A=S;P!==T;++P,A+=4)u.copy(x[P]).applyMatrix4(N,h),u.normal.toArray(v,A),v[A+3]=u.constant}f.value=v,f.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,v}}function IM(s){let e=new WeakMap;function t(u,h){return h===Ih?u.mapping=eo:h===Fh&&(u.mapping=to),u}function r(u){if(u&&u.isTexture){const h=u.mapping;if(h===Ih||h===Fh)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const p=new jx(f.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",o),t(p.texture,u.mapping)}else return null}}return u}function o(u){const h=u.target;h.removeEventListener("dispose",o);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class h_ extends l_{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,h=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,h-=g*this.view.offsetY,f=h-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,h,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ys=4,jm=[.125,.215,.35,.446,.526,.582],Jr=20,uh=new h_,Ym=new Tt;let hh=null,fh=0,dh=0,ph=!1;const $r=(1+Math.sqrt(5))/2,Ws=1/$r,qm=[new Y(-$r,Ws,0),new Y($r,Ws,0),new Y(-Ws,0,$r),new Y(Ws,0,$r),new Y(0,$r,-Ws),new Y(0,$r,Ws),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)];class $m{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){hh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hh,fh,dh),this._renderer.xr.enabled=ph,e.scissorTest=!1,Pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===eo||e.mapping===to?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:na,format:hi,colorSpace:so,depthBuffer:!1},o=Zm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zm(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=FM(l)),this._blurMaterial=OM(l,e,t)}return o}_compileMaterial(e){const t=new fi(this._lodPlanes[0],e);this._renderer.compile(t,uh)}_sceneToCubeUV(e,t,r,o){const h=new Kn(90,1,t,r),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,y=g.toneMapping;g.getClearColor(Ym),g.toneMapping=wr,g.autoClear=!1;const S=new r_({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),M=new fi(new ao,S);let T=!1;const v=e.background;v?v.isColor&&(S.color.copy(v),e.background=null,T=!0):(S.color.copy(Ym),T=!0);for(let _=0;_<6;_++){const N=_%3;N===0?(h.up.set(0,f[_],0),h.lookAt(p[_],0,0)):N===1?(h.up.set(0,0,f[_]),h.lookAt(0,p[_],0)):(h.up.set(0,f[_],0),h.lookAt(0,0,p[_]));const P=this._cubeSize;Pl(o,N*P,_>2?P:0,P,P),g.setRenderTarget(o),T&&g.render(M,h),g.render(e,h)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=y,g.autoClear=x,e.background=v}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===eo||e.mapping===to;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Km());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new fi(this._lodPlanes[0],l),h=l.uniforms;h.envMap.value=e;const f=this._cubeSize;Pl(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,uh)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=qm[(o-l-1)%qm.length];this._blur(e,l-1,l,u,h)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,h){const f=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,x=new fi(this._lodPlanes[o],p),y=p.uniforms,S=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*Jr-1),T=l/M,v=isFinite(l)?1+Math.floor(g*T):Jr;v>Jr&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Jr}`);const _=[];let N=0;for(let F=0;F<Jr;++F){const G=F/T,b=Math.exp(-G*G/2);_.push(b),F===0?N+=b:F<v&&(N+=2*b)}for(let F=0;F<_.length;F++)_[F]=_[F]/N;y.envMap.value=e.texture,y.samples.value=v,y.weights.value=_,y.latitudinal.value=u==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:P}=this;y.dTheta.value=M,y.mipInt.value=P-r;const A=this._sizeLods[o],$=3*A*(o>P-Ys?o-P+Ys:0),k=4*(this._cubeSize-A);Pl(t,$,k,3*A,2*A),f.setRenderTarget(t),f.render(x,uh)}}function FM(s){const e=[],t=[],r=[];let o=s;const l=s-Ys+1+jm.length;for(let u=0;u<l;u++){const h=Math.pow(2,o);t.push(h);let f=1/h;u>s-Ys?f=jm[u-s+Ys-1]:u===0&&(f=0),r.push(f);const p=1/(h-2),g=-p,x=1+p,y=[g,g,x,g,x,x,g,g,x,x,g,x],S=6,M=6,T=3,v=2,_=1,N=new Float32Array(T*M*S),P=new Float32Array(v*M*S),A=new Float32Array(_*M*S);for(let k=0;k<S;k++){const F=k%3*2/3-1,G=k>2?0:-1,b=[F,G,0,F+2/3,G,0,F+2/3,G+1,0,F,G,0,F+2/3,G+1,0,F,G+1,0];N.set(b,T*M*k),P.set(y,v*M*k);const C=[k,k,k,k,k,k];A.set(C,_*M*k)}const $=new Rr;$.setAttribute("position",new Mi(N,T)),$.setAttribute("uv",new Mi(P,v)),$.setAttribute("faceIndex",new Mi(A,_)),e.push($),o>Ys&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Zm(s,e,t){const r=new is(s,e,t);return r.texture.mapping=ec,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Pl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function OM(s,e,t){const r=new Float32Array(Jr),o=new Y(0,1,0);return new Cr({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Km(){return new Cr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Jm(){return new Cr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Lf(){return`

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
	`}function kM(s){let e=new WeakMap,t=null;function r(h){if(h&&h.isTexture){const f=h.mapping,p=f===Ih||f===Fh,g=f===eo||f===to;if(p||g){let x=e.get(h);const y=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return t===null&&(t=new $m(s)),x=p?t.fromEquirectangular(h,x):t.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{const S=h.image;return p&&S&&S.height>0||g&&S&&o(S)?(t===null&&(t=new $m(s)),x=p?t.fromEquirectangular(h):t.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",l),x.texture):null}}}return h}function o(h){let f=0;const p=6;for(let g=0;g<p;g++)h[g]!==void 0&&f++;return f===p}function l(h){const f=h.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function BM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Yo("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function zM(s,e,t,r){const o={},l=new WeakMap;function u(x){const y=x.target;y.index!==null&&e.remove(y.index);for(const M in y.attributes)e.remove(y.attributes[M]);for(const M in y.morphAttributes){const T=y.morphAttributes[M];for(let v=0,_=T.length;v<_;v++)e.remove(T[v])}y.removeEventListener("dispose",u),delete o[y.id];const S=l.get(y);S&&(e.remove(S),l.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function h(x,y){return o[y.id]===!0||(y.addEventListener("dispose",u),o[y.id]=!0,t.memory.geometries++),y}function f(x){const y=x.attributes;for(const M in y)e.update(y[M],s.ARRAY_BUFFER);const S=x.morphAttributes;for(const M in S){const T=S[M];for(let v=0,_=T.length;v<_;v++)e.update(T[v],s.ARRAY_BUFFER)}}function p(x){const y=[],S=x.index,M=x.attributes.position;let T=0;if(S!==null){const N=S.array;T=S.version;for(let P=0,A=N.length;P<A;P+=3){const $=N[P+0],k=N[P+1],F=N[P+2];y.push($,k,k,F,F,$)}}else if(M!==void 0){const N=M.array;T=M.version;for(let P=0,A=N.length/3-1;P<A;P+=3){const $=P+0,k=P+1,F=P+2;y.push($,k,k,F,F,$)}}else return;const v=new(Jg(y)?o_:s_)(y,1);v.version=T;const _=l.get(x);_&&e.remove(_),l.set(x,v)}function g(x){const y=l.get(x);if(y){const S=x.index;S!==null&&y.version<S.version&&p(x)}else p(x);return l.get(x)}return{get:h,update:f,getWireframeAttribute:g}}function HM(s,e,t){let r;function o(y){r=y}let l,u;function h(y){l=y.type,u=y.bytesPerElement}function f(y,S){s.drawElements(r,S,l,y*u),t.update(S,r,1)}function p(y,S,M){M!==0&&(s.drawElementsInstanced(r,S,l,y*u,M),t.update(S,r,M))}function g(y,S,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,y,0,M);let v=0;for(let _=0;_<M;_++)v+=S[_];t.update(v,r,1)}function x(y,S,M,T){if(M===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let _=0;_<y.length;_++)p(y[_]/u,S[_],T[_]);else{v.multiDrawElementsInstancedWEBGL(r,S,0,l,y,0,T,0,M);let _=0;for(let N=0;N<M;N++)_+=S[N]*T[N];t.update(_,r,1)}}this.setMode=o,this.setIndex=h,this.render=f,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=x}function VM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,h){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=h*(l/3);break;case s.LINES:t.lines+=h*(l/2);break;case s.LINE_STRIP:t.lines+=h*(l-1);break;case s.LINE_LOOP:t.lines+=h*l;break;case s.POINTS:t.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function GM(s,e,t){const r=new WeakMap,o=new Gt;function l(u,h,f){const p=u.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0;let y=r.get(h);if(y===void 0||y.count!==x){let C=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",C)};var S=C;y!==void 0&&y.texture.dispose();const M=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],N=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let A=0;M===!0&&(A=1),T===!0&&(A=2),v===!0&&(A=3);let $=h.attributes.position.count*A,k=1;$>e.maxTextureSize&&(k=Math.ceil($/e.maxTextureSize),$=e.maxTextureSize);const F=new Float32Array($*k*4*x),G=new e_(F,$,k,x);G.type=Wi,G.needsUpdate=!0;const b=A*4;for(let O=0;O<x;O++){const re=_[O],ee=N[O],he=P[O],ie=$*k*4*O;for(let te=0;te<re.count;te++){const q=te*b;M===!0&&(o.fromBufferAttribute(re,te),F[ie+q+0]=o.x,F[ie+q+1]=o.y,F[ie+q+2]=o.z,F[ie+q+3]=0),T===!0&&(o.fromBufferAttribute(ee,te),F[ie+q+4]=o.x,F[ie+q+5]=o.y,F[ie+q+6]=o.z,F[ie+q+7]=0),v===!0&&(o.fromBufferAttribute(he,te),F[ie+q+8]=o.x,F[ie+q+9]=o.y,F[ie+q+10]=o.z,F[ie+q+11]=he.itemSize===4?o.w:1)}}y={count:x,texture:G,size:new Ue($,k)},r.set(h,y),h.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let M=0;for(let v=0;v<p.length;v++)M+=p[v];const T=h.morphTargetsRelative?1:1-M;f.getUniforms().setValue(s,"morphTargetBaseInfluence",T),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:l}}function WM(s,e,t,r){let o=new WeakMap;function l(f){const p=r.render.frame,g=f.geometry,x=e.get(f,g);if(o.get(x)!==p&&(e.update(x),o.set(x,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),o.get(f)!==p&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),o.set(f,p))),f.isSkinnedMesh){const y=f.skeleton;o.get(y)!==p&&(y.update(),o.set(y,p))}return x}function u(){o=new WeakMap}function h(f){const p=f.target;p.removeEventListener("dispose",h),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}class f_ extends Un{constructor(e,t,r,o,l,u,h,f,p,g=Ks){if(g!==Ks&&g!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===Ks&&(r=ns),r===void 0&&g===io&&(r=no),super(null,o,l,u,h,f,g,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=h!==void 0?h:di,this.minFilter=f!==void 0?f:di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const d_=new Un,Qm=new f_(1,1),p_=new e_,m_=new Px,g_=new c_,eg=[],tg=[],ng=new Float32Array(16),ig=new Float32Array(9),rg=new Float32Array(4);function lo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=eg[o];if(l===void 0&&(l=new Float32Array(o),eg[o]=l),e!==0){r.toArray(l,0);for(let u=1,h=0;u!==e;++u)h+=t,s[u].toArray(l,h)}return l}function Jt(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function Qt(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function ic(s,e){let t=tg[e];t===void 0&&(t=new Int32Array(e),tg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function XM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function jM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2fv(this.addr,e),Qt(t,e)}}function YM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;s.uniform3fv(this.addr,e),Qt(t,e)}}function qM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4fv(this.addr,e),Qt(t,e)}}function $M(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,r))return;rg.set(r),s.uniformMatrix2fv(this.addr,!1,rg),Qt(t,r)}}function ZM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,r))return;ig.set(r),s.uniformMatrix3fv(this.addr,!1,ig),Qt(t,r)}}function KM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,r))return;ng.set(r),s.uniformMatrix4fv(this.addr,!1,ng),Qt(t,r)}}function JM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function QM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2iv(this.addr,e),Qt(t,e)}}function eE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3iv(this.addr,e),Qt(t,e)}}function tE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4iv(this.addr,e),Qt(t,e)}}function nE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function iE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2uiv(this.addr,e),Qt(t,e)}}function rE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3uiv(this.addr,e),Qt(t,e)}}function sE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4uiv(this.addr,e),Qt(t,e)}}function oE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(Qm.compareFunction=Kg,l=Qm):l=d_,t.setTexture2D(e||l,o)}function aE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||m_,o)}function lE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||g_,o)}function cE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||p_,o)}function uE(s){switch(s){case 5126:return XM;case 35664:return jM;case 35665:return YM;case 35666:return qM;case 35674:return $M;case 35675:return ZM;case 35676:return KM;case 5124:case 35670:return JM;case 35667:case 35671:return QM;case 35668:case 35672:return eE;case 35669:case 35673:return tE;case 5125:return nE;case 36294:return iE;case 36295:return rE;case 36296:return sE;case 35678:case 36198:case 36298:case 36306:case 35682:return oE;case 35679:case 36299:case 36307:return aE;case 35680:case 36300:case 36308:case 36293:return lE;case 36289:case 36303:case 36311:case 36292:return cE}}function hE(s,e){s.uniform1fv(this.addr,e)}function fE(s,e){const t=lo(e,this.size,2);s.uniform2fv(this.addr,t)}function dE(s,e){const t=lo(e,this.size,3);s.uniform3fv(this.addr,t)}function pE(s,e){const t=lo(e,this.size,4);s.uniform4fv(this.addr,t)}function mE(s,e){const t=lo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function gE(s,e){const t=lo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function _E(s,e){const t=lo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function vE(s,e){s.uniform1iv(this.addr,e)}function xE(s,e){s.uniform2iv(this.addr,e)}function yE(s,e){s.uniform3iv(this.addr,e)}function SE(s,e){s.uniform4iv(this.addr,e)}function ME(s,e){s.uniform1uiv(this.addr,e)}function EE(s,e){s.uniform2uiv(this.addr,e)}function TE(s,e){s.uniform3uiv(this.addr,e)}function wE(s,e){s.uniform4uiv(this.addr,e)}function AE(s,e,t){const r=this.cache,o=e.length,l=ic(t,o);Jt(r,l)||(s.uniform1iv(this.addr,l),Qt(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||d_,l[u])}function CE(s,e,t){const r=this.cache,o=e.length,l=ic(t,o);Jt(r,l)||(s.uniform1iv(this.addr,l),Qt(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||m_,l[u])}function RE(s,e,t){const r=this.cache,o=e.length,l=ic(t,o);Jt(r,l)||(s.uniform1iv(this.addr,l),Qt(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||g_,l[u])}function bE(s,e,t){const r=this.cache,o=e.length,l=ic(t,o);Jt(r,l)||(s.uniform1iv(this.addr,l),Qt(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||p_,l[u])}function PE(s){switch(s){case 5126:return hE;case 35664:return fE;case 35665:return dE;case 35666:return pE;case 35674:return mE;case 35675:return gE;case 35676:return _E;case 5124:case 35670:return vE;case 35667:case 35671:return xE;case 35668:case 35672:return yE;case 35669:case 35673:return SE;case 5125:return ME;case 36294:return EE;case 36295:return TE;case 36296:return wE;case 35678:case 36198:case 36298:case 36306:case 35682:return AE;case 35679:case 36299:case 36307:return CE;case 35680:case 36300:case 36308:case 36293:return RE;case 36289:case 36303:case 36311:case 36292:return bE}}class LE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=uE(t.type)}}class DE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PE(t.type)}}class NE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const h=o[l];h.setValue(e,t[h.id],r)}}}const mh=/(\w+)(\])?(\[|\.)?/g;function sg(s,e){s.seq.push(e),s.map[e.id]=e}function UE(s,e,t){const r=s.name,o=r.length;for(mh.lastIndex=0;;){const l=mh.exec(r),u=mh.lastIndex;let h=l[1];const f=l[2]==="]",p=l[3];if(f&&(h=h|0),p===void 0||p==="["&&u+2===o){sg(t,p===void 0?new LE(h,s,e):new DE(h,s,e));break}else{let x=t.map[h];x===void 0&&(x=new NE(h),sg(t,x)),t=x}}}class Wl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);UE(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const h=t[l],f=r[h.id];f.needsUpdate!==!1&&h.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function og(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const IE=37297;let FE=0;function OE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const h=u+1;r.push(`${h===e?">":" "} ${h}: ${t[u]}`)}return r.join(`
`)}const ag=new lt;function kE(s){yt._getMatrix(ag,yt.workingColorSpace,s);const e=`mat3( ${ag.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(s)){case tc:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function lg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+OE(s.getShaderSource(e),u)}else return o}function BE(s,e){const t=kE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zE(s,e){let t;switch(e){case nx:t="Linear";break;case ix:t="Reinhard";break;case rx:t="Cineon";break;case sx:t="ACESFilmic";break;case ax:t="AgX";break;case lx:t="Neutral";break;case ox:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ll=new Y;function HE(){yt.getLuminanceCoefficients(Ll);const s=Ll.x.toFixed(4),e=Ll.y.toFixed(4),t=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function GE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function WE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let h=1;l.type===s.FLOAT_MAT2&&(h=2),l.type===s.FLOAT_MAT3&&(h=3),l.type===s.FLOAT_MAT4&&(h=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:h}}return t}function qo(s){return s!==""}function cg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ug(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const XE=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(s){return s.replace(XE,YE)}const jE=new Map;function YE(s,e){let t=ct[e];if(t===void 0){const r=jE.get(e);if(r!==void 0)t=ct[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return df(t)}const qE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(s){return s.replace(qE,$E)}function $E(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function fg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function ZE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Og?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===I0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function KE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case eo:case to:e="ENVMAP_TYPE_CUBE";break;case ec:e="ENVMAP_TYPE_CUBE_UV";break}return e}function JE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case to:e="ENVMAP_MODE_REFRACTION";break}return e}function QE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case kg:e="ENVMAP_BLENDING_MULTIPLY";break;case ex:e="ENVMAP_BLENDING_MIX";break;case tx:e="ENVMAP_BLENDING_ADD";break}return e}function eT(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function tT(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,h=t.fragmentShader;const f=ZE(t),p=KE(t),g=JE(t),x=QE(t),y=eT(t),S=VE(t),M=GE(l),T=o.createProgram();let v,_,N=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(qo).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(qo).join(`
`),_.length>0&&(_+=`
`)):(v=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),_=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?ct.tonemapping_pars_fragment:"",t.toneMapping!==wr?zE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,BE("linearToOutputTexel",t.outputColorSpace),HE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),u=df(u),u=cg(u,t),u=ug(u,t),h=df(h),h=cg(h,t),h=ug(h,t),u=hg(u),h=hg(h),t.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,v=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",t.glslVersion===wm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const P=N+v+u,A=N+_+h,$=og(o,o.VERTEX_SHADER,P),k=og(o,o.FRAGMENT_SHADER,A);o.attachShader(T,$),o.attachShader(T,k),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function F(O){if(s.debug.checkShaderErrors){const re=o.getProgramInfoLog(T).trim(),ee=o.getShaderInfoLog($).trim(),he=o.getShaderInfoLog(k).trim();let ie=!0,te=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(ie=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,T,$,k);else{const q=lg(o,$,"vertex"),I=lg(o,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+re+`
`+q+`
`+I)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(ee===""||he==="")&&(te=!1);te&&(O.diagnostics={runnable:ie,programLog:re,vertexShader:{log:ee,prefix:v},fragmentShader:{log:he,prefix:_}})}o.deleteShader($),o.deleteShader(k),G=new Wl(o,T),b=WE(o,T)}let G;this.getUniforms=function(){return G===void 0&&F(this),G};let b;this.getAttributes=function(){return b===void 0&&F(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(T,IE)),C},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=FE++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=$,this.fragmentShader=k,this}let nT=0;class iT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new rT(e),t.set(e,r)),r}}class rT{constructor(e){this.id=nT++,this.code=e,this.usedTimes=0}}function sT(s,e,t,r,o,l,u){const h=new n_,f=new iT,p=new Set,g=[],x=o.logarithmicDepthBuffer,y=o.vertexTextures;let S=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(b){return p.add(b),b===0?"uv":`uv${b}`}function v(b,C,O,re,ee){const he=re.fog,ie=ee.geometry,te=b.isMeshStandardMaterial?re.environment:null,q=(b.isMeshStandardMaterial?t:e).get(b.envMap||te),I=q&&q.mapping===ec?q.image.height:null,le=M[b.type];b.precision!==null&&(S=o.getMaxPrecision(b.precision),S!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",S,"instead."));const ce=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,L=ce!==void 0?ce.length:0;let J=0;ie.morphAttributes.position!==void 0&&(J=1),ie.morphAttributes.normal!==void 0&&(J=2),ie.morphAttributes.color!==void 0&&(J=3);let we,K,fe,Ee;if(le){const vt=yi[le];we=vt.vertexShader,K=vt.fragmentShader}else we=b.vertexShader,K=b.fragmentShader,f.update(b),fe=f.getVertexShaderID(b),Ee=f.getFragmentShaderID(b);const xe=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),Ie=ee.isInstancedMesh===!0,Qe=ee.isBatchedMesh===!0,Rt=!!b.map,mt=!!b.matcap,Dt=!!q,j=!!b.aoMap,_n=!!b.lightMap,pt=!!b.bumpMap,ht=!!b.normalMap,Ze=!!b.displacementMap,At=!!b.emissiveMap,$e=!!b.metalnessMap,D=!!b.roughnessMap,w=b.anisotropy>0,ne=b.clearcoat>0,me=b.dispersion>0,_e=b.iridescence>0,de=b.sheen>0,Ge=b.transmission>0,Re=w&&!!b.anisotropyMap,Fe=ne&&!!b.clearcoatMap,ut=ne&&!!b.clearcoatNormalMap,Se=ne&&!!b.clearcoatRoughnessMap,ke=_e&&!!b.iridescenceMap,et=_e&&!!b.iridescenceThicknessMap,tt=de&&!!b.sheenColorMap,Be=de&&!!b.sheenRoughnessMap,ft=!!b.specularMap,st=!!b.specularColorMap,wt=!!b.specularIntensityMap,H=Ge&&!!b.transmissionMap,be=Ge&&!!b.thicknessMap,ue=!!b.gradientMap,pe=!!b.alphaMap,De=b.alphaTest>0,Le=!!b.alphaHash,ot=!!b.extensions;let Ut=wr;b.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Ut=s.toneMapping);const Yt={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:we,fragmentShader:K,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:Ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:S,batching:Qe,batchingColor:Qe&&ee._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&ee.instanceColor!==null,instancingMorph:Ie&&ee.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:so,alphaToCoverage:!!b.alphaToCoverage,map:Rt,matcap:mt,envMap:Dt,envMapMode:Dt&&q.mapping,envMapCubeUVHeight:I,aoMap:j,lightMap:_n,bumpMap:pt,normalMap:ht,displacementMap:y&&Ze,emissiveMap:At,normalMapObjectSpace:ht&&b.normalMapType===fx,normalMapTangentSpace:ht&&b.normalMapType===Zg,metalnessMap:$e,roughnessMap:D,anisotropy:w,anisotropyMap:Re,clearcoat:ne,clearcoatMap:Fe,clearcoatNormalMap:ut,clearcoatRoughnessMap:Se,dispersion:me,iridescence:_e,iridescenceMap:ke,iridescenceThicknessMap:et,sheen:de,sheenColorMap:tt,sheenRoughnessMap:Be,specularMap:ft,specularColorMap:st,specularIntensityMap:wt,transmission:Ge,transmissionMap:H,thicknessMap:be,gradientMap:ue,opaque:b.transparent===!1&&b.blending===Zs&&b.alphaToCoverage===!1,alphaMap:pe,alphaTest:De,alphaHash:Le,combine:b.combine,mapUv:Rt&&T(b.map.channel),aoMapUv:j&&T(b.aoMap.channel),lightMapUv:_n&&T(b.lightMap.channel),bumpMapUv:pt&&T(b.bumpMap.channel),normalMapUv:ht&&T(b.normalMap.channel),displacementMapUv:Ze&&T(b.displacementMap.channel),emissiveMapUv:At&&T(b.emissiveMap.channel),metalnessMapUv:$e&&T(b.metalnessMap.channel),roughnessMapUv:D&&T(b.roughnessMap.channel),anisotropyMapUv:Re&&T(b.anisotropyMap.channel),clearcoatMapUv:Fe&&T(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&T(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&T(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&T(b.iridescenceMap.channel),iridescenceThicknessMapUv:et&&T(b.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&T(b.sheenColorMap.channel),sheenRoughnessMapUv:Be&&T(b.sheenRoughnessMap.channel),specularMapUv:ft&&T(b.specularMap.channel),specularColorMapUv:st&&T(b.specularColorMap.channel),specularIntensityMapUv:wt&&T(b.specularIntensityMap.channel),transmissionMapUv:H&&T(b.transmissionMap.channel),thicknessMapUv:be&&T(b.thicknessMap.channel),alphaMapUv:pe&&T(b.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(ht||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!ie.attributes.uv&&(Rt||pe),fog:!!he,useFog:b.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:Ce,skinning:ee.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:J,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ut,decodeVideoTexture:Rt&&b.map.isVideoTexture===!0&&yt.getTransfer(b.map.colorSpace)===bt,decodeVideoTextureEmissive:At&&b.emissiveMap.isVideoTexture===!0&&yt.getTransfer(b.emissiveMap.colorSpace)===bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gi,flipSided:b.side===Nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ot&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&b.extensions.multiDraw===!0||Qe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Yt.vertexUv1s=p.has(1),Yt.vertexUv2s=p.has(2),Yt.vertexUv3s=p.has(3),p.clear(),Yt}function _(b){const C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(const O in b.defines)C.push(O),C.push(b.defines[O]);return b.isRawShaderMaterial===!1&&(N(C,b),P(C,b),C.push(s.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function N(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapCubeUVHeight),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.morphAttributeCount),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function P(b,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),b.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),b.push(h.mask)}function A(b){const C=M[b.type];let O;if(C){const re=yi[C];O=Vx.clone(re.uniforms)}else O=b.uniforms;return O}function $(b,C){let O;for(let re=0,ee=g.length;re<ee;re++){const he=g[re];if(he.cacheKey===C){O=he,++O.usedTimes;break}}return O===void 0&&(O=new tT(s,C,b,l),g.push(O)),O}function k(b){if(--b.usedTimes===0){const C=g.indexOf(b);g[C]=g[g.length-1],g.pop(),b.destroy()}}function F(b){f.remove(b)}function G(){f.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:A,acquireProgram:$,releaseProgram:k,releaseShaderCache:F,programs:g,dispose:G}}function oT(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function r(u){s.delete(u)}function o(u,h,f){s.get(u)[h]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function aT(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function dg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function pg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(x,y,S,M,T,v){let _=s[e];return _===void 0?(_={id:x.id,object:x,geometry:y,material:S,groupOrder:M,renderOrder:x.renderOrder,z:T,group:v},s[e]=_):(_.id=x.id,_.object=x,_.geometry=y,_.material=S,_.groupOrder=M,_.renderOrder=x.renderOrder,_.z=T,_.group=v),e++,_}function h(x,y,S,M,T,v){const _=u(x,y,S,M,T,v);S.transmission>0?r.push(_):S.transparent===!0?o.push(_):t.push(_)}function f(x,y,S,M,T,v){const _=u(x,y,S,M,T,v);S.transmission>0?r.unshift(_):S.transparent===!0?o.unshift(_):t.unshift(_)}function p(x,y){t.length>1&&t.sort(x||aT),r.length>1&&r.sort(y||dg),o.length>1&&o.sort(y||dg)}function g(){for(let x=e,y=s.length;x<y;x++){const S=s[x];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:h,unshift:f,finish:g,sort:p}}function lT(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new pg,s.set(r,[u])):o>=l.length?(u=new pg,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function cT(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Tt};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[e.id]=t,t}}}function uT(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let hT=0;function fT(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function dT(s){const e=new cT,t=uT(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new Y);const o=new Y,l=new Ht,u=new Ht;function h(p){let g=0,x=0,y=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let S=0,M=0,T=0,v=0,_=0,N=0,P=0,A=0,$=0,k=0,F=0;p.sort(fT);for(let b=0,C=p.length;b<C;b++){const O=p[b],re=O.color,ee=O.intensity,he=O.distance,ie=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)g+=re.r*ee,x+=re.g*ee,y+=re.b*ee;else if(O.isLightProbe){for(let te=0;te<9;te++)r.probe[te].addScaledVector(O.sh.coefficients[te],ee);F++}else if(O.isDirectionalLight){const te=e.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const q=O.shadow,I=t.get(O);I.shadowIntensity=q.intensity,I.shadowBias=q.bias,I.shadowNormalBias=q.normalBias,I.shadowRadius=q.radius,I.shadowMapSize=q.mapSize,r.directionalShadow[S]=I,r.directionalShadowMap[S]=ie,r.directionalShadowMatrix[S]=O.shadow.matrix,N++}r.directional[S]=te,S++}else if(O.isSpotLight){const te=e.get(O);te.position.setFromMatrixPosition(O.matrixWorld),te.color.copy(re).multiplyScalar(ee),te.distance=he,te.coneCos=Math.cos(O.angle),te.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),te.decay=O.decay,r.spot[T]=te;const q=O.shadow;if(O.map&&(r.spotLightMap[$]=O.map,$++,q.updateMatrices(O),O.castShadow&&k++),r.spotLightMatrix[T]=q.matrix,O.castShadow){const I=t.get(O);I.shadowIntensity=q.intensity,I.shadowBias=q.bias,I.shadowNormalBias=q.normalBias,I.shadowRadius=q.radius,I.shadowMapSize=q.mapSize,r.spotShadow[T]=I,r.spotShadowMap[T]=ie,A++}T++}else if(O.isRectAreaLight){const te=e.get(O);te.color.copy(re).multiplyScalar(ee),te.halfWidth.set(O.width*.5,0,0),te.halfHeight.set(0,O.height*.5,0),r.rectArea[v]=te,v++}else if(O.isPointLight){const te=e.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),te.distance=O.distance,te.decay=O.decay,O.castShadow){const q=O.shadow,I=t.get(O);I.shadowIntensity=q.intensity,I.shadowBias=q.bias,I.shadowNormalBias=q.normalBias,I.shadowRadius=q.radius,I.shadowMapSize=q.mapSize,I.shadowCameraNear=q.camera.near,I.shadowCameraFar=q.camera.far,r.pointShadow[M]=I,r.pointShadowMap[M]=ie,r.pointShadowMatrix[M]=O.shadow.matrix,P++}r.point[M]=te,M++}else if(O.isHemisphereLight){const te=e.get(O);te.skyColor.copy(O.color).multiplyScalar(ee),te.groundColor.copy(O.groundColor).multiplyScalar(ee),r.hemi[_]=te,_++}}v>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=x,r.ambient[2]=y;const G=r.hash;(G.directionalLength!==S||G.pointLength!==M||G.spotLength!==T||G.rectAreaLength!==v||G.hemiLength!==_||G.numDirectionalShadows!==N||G.numPointShadows!==P||G.numSpotShadows!==A||G.numSpotMaps!==$||G.numLightProbes!==F)&&(r.directional.length=S,r.spot.length=T,r.rectArea.length=v,r.point.length=M,r.hemi.length=_,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=N,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=A+$-k,r.spotLightMap.length=$,r.numSpotLightShadowsWithMaps=k,r.numLightProbes=F,G.directionalLength=S,G.pointLength=M,G.spotLength=T,G.rectAreaLength=v,G.hemiLength=_,G.numDirectionalShadows=N,G.numPointShadows=P,G.numSpotShadows=A,G.numSpotMaps=$,G.numLightProbes=F,r.version=hT++)}function f(p,g){let x=0,y=0,S=0,M=0,T=0;const v=g.matrixWorldInverse;for(let _=0,N=p.length;_<N;_++){const P=p[_];if(P.isDirectionalLight){const A=r.directional[x];A.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(v),x++}else if(P.isSpotLight){const A=r.spot[S];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(v),A.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(v),S++}else if(P.isRectAreaLight){const A=r.rectArea[M];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(v),u.identity(),l.copy(P.matrixWorld),l.premultiply(v),u.extractRotation(l),A.halfWidth.set(P.width*.5,0,0),A.halfHeight.set(0,P.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),M++}else if(P.isPointLight){const A=r.point[y];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(v),y++}else if(P.isHemisphereLight){const A=r.hemi[T];A.direction.setFromMatrixPosition(P.matrixWorld),A.direction.transformDirection(v),T++}}}return{setup:h,setupView:f,state:r}}function mg(s){const e=new dT(s),t=[],r=[];function o(g){p.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function u(g){r.push(g)}function h(){e.setup(t)}function f(g){e.setupView(t,g)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:h,setupLightsView:f,pushLight:l,pushShadow:u}}function pT(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let h;return u===void 0?(h=new mg(s),e.set(o,[h])):l>=u.length?(h=new mg(s),u.push(h)):h=u[l],h}function r(){e=new WeakMap}return{get:t,dispose:r}}class mT extends ra{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gT extends ra{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const _T=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vT=`uniform sampler2D shadow_pass;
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
}`;function xT(s,e,t){let r=new Pf;const o=new Ue,l=new Ue,u=new Gt,h=new mT({depthPacking:hx}),f=new gT,p={},g=t.maxTextureSize,x={[Ar]:Nn,[Nn]:Ar,[Gi]:Gi},y=new Cr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:_T,fragmentShader:vT}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const M=new Rr;M.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new fi(M,y),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Og;let _=this.type;this.render=function(k,F,G){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||k.length===0)return;const b=s.getRenderTarget(),C=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),re=s.state;re.setBlending(Tr),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);const ee=_!==Vi&&this.type===Vi,he=_===Vi&&this.type!==Vi;for(let ie=0,te=k.length;ie<te;ie++){const q=k[ie],I=q.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;o.copy(I.mapSize);const le=I.getFrameExtents();if(o.multiply(le),l.copy(I.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/le.x),o.x=l.x*le.x,I.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/le.y),o.y=l.y*le.y,I.mapSize.y=l.y)),I.map===null||ee===!0||he===!0){const L=this.type!==Vi?{minFilter:di,magFilter:di}:{};I.map!==null&&I.map.dispose(),I.map=new is(o.x,o.y,L),I.map.texture.name=q.name+".shadowMap",I.camera.updateProjectionMatrix()}s.setRenderTarget(I.map),s.clear();const ce=I.getViewportCount();for(let L=0;L<ce;L++){const J=I.getViewport(L);u.set(l.x*J.x,l.y*J.y,l.x*J.z,l.y*J.w),re.viewport(u),I.updateMatrices(q,L),r=I.getFrustum(),A(F,G,I.camera,q,this.type)}I.isPointLightShadow!==!0&&this.type===Vi&&N(I,G),I.needsUpdate=!1}_=this.type,v.needsUpdate=!1,s.setRenderTarget(b,C,O)};function N(k,F){const G=e.update(T);y.defines.VSM_SAMPLES!==k.blurSamples&&(y.defines.VSM_SAMPLES=k.blurSamples,S.defines.VSM_SAMPLES=k.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new is(o.x,o.y)),y.uniforms.shadow_pass.value=k.map.texture,y.uniforms.resolution.value=k.mapSize,y.uniforms.radius.value=k.radius,s.setRenderTarget(k.mapPass),s.clear(),s.renderBufferDirect(F,null,G,y,T,null),S.uniforms.shadow_pass.value=k.mapPass.texture,S.uniforms.resolution.value=k.mapSize,S.uniforms.radius.value=k.radius,s.setRenderTarget(k.map),s.clear(),s.renderBufferDirect(F,null,G,S,T,null)}function P(k,F,G,b){let C=null;const O=G.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(O!==void 0)C=O;else if(C=G.isPointLight===!0?f:h,s.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){const re=C.uuid,ee=F.uuid;let he=p[re];he===void 0&&(he={},p[re]=he);let ie=he[ee];ie===void 0&&(ie=C.clone(),he[ee]=ie,F.addEventListener("dispose",$)),C=ie}if(C.visible=F.visible,C.wireframe=F.wireframe,b===Vi?C.side=F.shadowSide!==null?F.shadowSide:F.side:C.side=F.shadowSide!==null?F.shadowSide:x[F.side],C.alphaMap=F.alphaMap,C.alphaTest=F.alphaTest,C.map=F.map,C.clipShadows=F.clipShadows,C.clippingPlanes=F.clippingPlanes,C.clipIntersection=F.clipIntersection,C.displacementMap=F.displacementMap,C.displacementScale=F.displacementScale,C.displacementBias=F.displacementBias,C.wireframeLinewidth=F.wireframeLinewidth,C.linewidth=F.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const re=s.properties.get(C);re.light=G}return C}function A(k,F,G,b,C){if(k.visible===!1)return;if(k.layers.test(F.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&C===Vi)&&(!k.frustumCulled||r.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,k.matrixWorld);const ee=e.update(k),he=k.material;if(Array.isArray(he)){const ie=ee.groups;for(let te=0,q=ie.length;te<q;te++){const I=ie[te],le=he[I.materialIndex];if(le&&le.visible){const ce=P(k,le,b,C);k.onBeforeShadow(s,k,F,G,ee,ce,I),s.renderBufferDirect(G,null,ee,ce,k,I),k.onAfterShadow(s,k,F,G,ee,ce,I)}}}else if(he.visible){const ie=P(k,he,b,C);k.onBeforeShadow(s,k,F,G,ee,ie,null),s.renderBufferDirect(G,null,ee,ie,k,null),k.onAfterShadow(s,k,F,G,ee,ie,null)}}const re=k.children;for(let ee=0,he=re.length;ee<he;ee++)A(re[ee],F,G,b,C)}function $(k){k.target.removeEventListener("dispose",$);for(const G in p){const b=p[G],C=k.target.uuid;C in b&&(b[C].dispose(),delete b[C])}}}const yT={[Rh]:bh,[Ph]:Nh,[Lh]:Uh,[Qs]:Dh,[bh]:Rh,[Nh]:Ph,[Uh]:Lh,[Dh]:Qs};function ST(s,e){function t(){let H=!1;const be=new Gt;let ue=null;const pe=new Gt(0,0,0,0);return{setMask:function(De){ue!==De&&!H&&(s.colorMask(De,De,De,De),ue=De)},setLocked:function(De){H=De},setClear:function(De,Le,ot,Ut,Yt){Yt===!0&&(De*=Ut,Le*=Ut,ot*=Ut),be.set(De,Le,ot,Ut),pe.equals(be)===!1&&(s.clearColor(De,Le,ot,Ut),pe.copy(be))},reset:function(){H=!1,ue=null,pe.set(-1,0,0,0)}}}function r(){let H=!1,be=!1,ue=null,pe=null,De=null;return{setReversed:function(Le){if(be!==Le){const ot=e.get("EXT_clip_control");be?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);const Ut=De;De=null,this.setClear(Ut)}be=Le},getReversed:function(){return be},setTest:function(Le){Le?xe(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(Le){ue!==Le&&!H&&(s.depthMask(Le),ue=Le)},setFunc:function(Le){if(be&&(Le=yT[Le]),pe!==Le){switch(Le){case Rh:s.depthFunc(s.NEVER);break;case bh:s.depthFunc(s.ALWAYS);break;case Ph:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case Lh:s.depthFunc(s.EQUAL);break;case Dh:s.depthFunc(s.GEQUAL);break;case Nh:s.depthFunc(s.GREATER);break;case Uh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=Le}},setLocked:function(Le){H=Le},setClear:function(Le){De!==Le&&(be&&(Le=1-Le),s.clearDepth(Le),De=Le)},reset:function(){H=!1,ue=null,pe=null,De=null,be=!1}}}function o(){let H=!1,be=null,ue=null,pe=null,De=null,Le=null,ot=null,Ut=null,Yt=null;return{setTest:function(vt){H||(vt?xe(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(vt){be!==vt&&!H&&(s.stencilMask(vt),be=vt)},setFunc:function(vt,En,vn){(ue!==vt||pe!==En||De!==vn)&&(s.stencilFunc(vt,En,vn),ue=vt,pe=En,De=vn)},setOp:function(vt,En,vn){(Le!==vt||ot!==En||Ut!==vn)&&(s.stencilOp(vt,En,vn),Le=vt,ot=En,Ut=vn)},setLocked:function(vt){H=vt},setClear:function(vt){Yt!==vt&&(s.clearStencil(vt),Yt=vt)},reset:function(){H=!1,be=null,ue=null,pe=null,De=null,Le=null,ot=null,Ut=null,Yt=null}}}const l=new t,u=new r,h=new o,f=new WeakMap,p=new WeakMap;let g={},x={},y=new WeakMap,S=[],M=null,T=!1,v=null,_=null,N=null,P=null,A=null,$=null,k=null,F=new Tt(0,0,0),G=0,b=!1,C=null,O=null,re=null,ee=null,he=null;const ie=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let te=!1,q=0;const I=s.getParameter(s.VERSION);I.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(I)[1]),te=q>=1):I.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),te=q>=2);let le=null,ce={};const L=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),we=new Gt().fromArray(L),K=new Gt().fromArray(J);function fe(H,be,ue,pe){const De=new Uint8Array(4),Le=s.createTexture();s.bindTexture(H,Le),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ot=0;ot<ue;ot++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(be,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,De):s.texImage2D(be+ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,De);return Le}const Ee={};Ee[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),h.setClear(0),xe(s.DEPTH_TEST),u.setFunc(Qs),pt(!1),ht(xm),xe(s.CULL_FACE),j(Tr);function xe(H){g[H]!==!0&&(s.enable(H),g[H]=!0)}function Ce(H){g[H]!==!1&&(s.disable(H),g[H]=!1)}function Ie(H,be){return x[H]!==be?(s.bindFramebuffer(H,be),x[H]=be,H===s.DRAW_FRAMEBUFFER&&(x[s.FRAMEBUFFER]=be),H===s.FRAMEBUFFER&&(x[s.DRAW_FRAMEBUFFER]=be),!0):!1}function Qe(H,be){let ue=S,pe=!1;if(H){ue=y.get(be),ue===void 0&&(ue=[],y.set(be,ue));const De=H.textures;if(ue.length!==De.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,ot=De.length;Le<ot;Le++)ue[Le]=s.COLOR_ATTACHMENT0+Le;ue.length=De.length,pe=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,pe=!0);pe&&s.drawBuffers(ue)}function Rt(H){return M!==H?(s.useProgram(H),M=H,!0):!1}const mt={[Kr]:s.FUNC_ADD,[O0]:s.FUNC_SUBTRACT,[k0]:s.FUNC_REVERSE_SUBTRACT};mt[B0]=s.MIN,mt[z0]=s.MAX;const Dt={[H0]:s.ZERO,[V0]:s.ONE,[G0]:s.SRC_COLOR,[Ah]:s.SRC_ALPHA,[$0]:s.SRC_ALPHA_SATURATE,[Y0]:s.DST_COLOR,[X0]:s.DST_ALPHA,[W0]:s.ONE_MINUS_SRC_COLOR,[Ch]:s.ONE_MINUS_SRC_ALPHA,[q0]:s.ONE_MINUS_DST_COLOR,[j0]:s.ONE_MINUS_DST_ALPHA,[Z0]:s.CONSTANT_COLOR,[K0]:s.ONE_MINUS_CONSTANT_COLOR,[J0]:s.CONSTANT_ALPHA,[Q0]:s.ONE_MINUS_CONSTANT_ALPHA};function j(H,be,ue,pe,De,Le,ot,Ut,Yt,vt){if(H===Tr){T===!0&&(Ce(s.BLEND),T=!1);return}if(T===!1&&(xe(s.BLEND),T=!0),H!==F0){if(H!==v||vt!==b){if((_!==Kr||A!==Kr)&&(s.blendEquation(s.FUNC_ADD),_=Kr,A=Kr),vt)switch(H){case Zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ym:s.blendFunc(s.ONE,s.ONE);break;case Sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ym:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}N=null,P=null,$=null,k=null,F.set(0,0,0),G=0,v=H,b=vt}return}De=De||be,Le=Le||ue,ot=ot||pe,(be!==_||De!==A)&&(s.blendEquationSeparate(mt[be],mt[De]),_=be,A=De),(ue!==N||pe!==P||Le!==$||ot!==k)&&(s.blendFuncSeparate(Dt[ue],Dt[pe],Dt[Le],Dt[ot]),N=ue,P=pe,$=Le,k=ot),(Ut.equals(F)===!1||Yt!==G)&&(s.blendColor(Ut.r,Ut.g,Ut.b,Yt),F.copy(Ut),G=Yt),v=H,b=!1}function _n(H,be){H.side===Gi?Ce(s.CULL_FACE):xe(s.CULL_FACE);let ue=H.side===Nn;be&&(ue=!ue),pt(ue),H.blending===Zs&&H.transparent===!1?j(Tr):j(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),u.setFunc(H.depthFunc),u.setTest(H.depthTest),u.setMask(H.depthWrite),l.setMask(H.colorWrite);const pe=H.stencilWrite;h.setTest(pe),pe&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),At(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(H){C!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),C=H)}function ht(H){H!==N0?(xe(s.CULL_FACE),H!==O&&(H===xm?s.cullFace(s.BACK):H===U0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),O=H}function Ze(H){H!==re&&(te&&s.lineWidth(H),re=H)}function At(H,be,ue){H?(xe(s.POLYGON_OFFSET_FILL),(ee!==be||he!==ue)&&(s.polygonOffset(be,ue),ee=be,he=ue)):Ce(s.POLYGON_OFFSET_FILL)}function $e(H){H?xe(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function D(H){H===void 0&&(H=s.TEXTURE0+ie-1),le!==H&&(s.activeTexture(H),le=H)}function w(H,be,ue){ue===void 0&&(le===null?ue=s.TEXTURE0+ie-1:ue=le);let pe=ce[ue];pe===void 0&&(pe={type:void 0,texture:void 0},ce[ue]=pe),(pe.type!==H||pe.texture!==be)&&(le!==ue&&(s.activeTexture(ue),le=ue),s.bindTexture(H,be||Ee[H]),pe.type=H,pe.texture=be)}function ne(){const H=ce[le];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(H){we.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),we.copy(H))}function Be(H){K.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),K.copy(H))}function ft(H,be){let ue=p.get(be);ue===void 0&&(ue=new WeakMap,p.set(be,ue));let pe=ue.get(H);pe===void 0&&(pe=s.getUniformBlockIndex(be,H.name),ue.set(H,pe))}function st(H,be){const pe=p.get(be).get(H);f.get(be)!==pe&&(s.uniformBlockBinding(be,pe,H.__bindingPointIndex),f.set(be,pe))}function wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},le=null,ce={},x={},y=new WeakMap,S=[],M=null,T=!1,v=null,_=null,N=null,P=null,A=null,$=null,k=null,F=new Tt(0,0,0),G=0,b=!1,C=null,O=null,re=null,ee=null,he=null,we.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),h.reset()}return{buffers:{color:l,depth:u,stencil:h},enable:xe,disable:Ce,bindFramebuffer:Ie,drawBuffers:Qe,useProgram:Rt,setBlending:j,setMaterial:_n,setFlipSided:pt,setCullFace:ht,setLineWidth:Ze,setPolygonOffset:At,setScissorTest:$e,activeTexture:D,bindTexture:w,unbindTexture:ne,compressedTexImage2D:me,compressedTexImage3D:_e,texImage2D:ke,texImage3D:et,updateUBOMapping:ft,uniformBlockBinding:st,texStorage2D:ut,texStorage3D:Se,texSubImage2D:de,texSubImage3D:Ge,compressedTexSubImage2D:Re,compressedTexSubImage3D:Fe,scissor:tt,viewport:Be,reset:wt}}function gg(s,e,t,r){const o=MT(r);switch(t){case Gg:return s*e;case Xg:return s*e;case jg:return s*e*2;case Yg:return s*e/o.components*o.byteLength;case Af:return s*e/o.components*o.byteLength;case qg:return s*e*2/o.components*o.byteLength;case Cf:return s*e*2/o.components*o.byteLength;case Wg:return s*e*3/o.components*o.byteLength;case hi:return s*e*4/o.components*o.byteLength;case Rf:return s*e*4/o.components*o.byteLength;case kl:case Bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zl:case Hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zh:case Vh:return Math.max(s,16)*Math.max(e,8)/4;case Bh:case Hh:return Math.max(s,8)*Math.max(e,8)/2;case Gh:case Wh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case qh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case $h:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ef:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case tf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case nf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case rf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case sf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case of:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Vl:case af:case lf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case $g:case cf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case uf:case hf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function MT(s){switch(s){case qi:case zg:return{byteLength:1,components:1};case Jo:case Hg:case na:return{byteLength:2,components:1};case Tf:case wf:return{byteLength:2,components:4};case ns:case Ef:case Wi:return{byteLength:4,components:1};case Vg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ET(s,e,t,r,o,l,u){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ue,g=new WeakMap;let x;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,w){return S?new OffscreenCanvas(D,w):ql("canvas")}function T(D,w,ne){let me=1;const _e=$e(D);if((_e.width>ne||_e.height>ne)&&(me=ne/Math.max(_e.width,_e.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const de=Math.floor(me*_e.width),Ge=Math.floor(me*_e.height);x===void 0&&(x=M(de,Ge));const Re=w?M(de,Ge):x;return Re.width=de,Re.height=Ge,Re.getContext("2d").drawImage(D,0,0,de,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+de+"x"+Ge+")."),Re}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),D;return D}function v(D){return D.generateMipmaps}function _(D){s.generateMipmap(D)}function N(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(D,w,ne,me,_e=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let de=w;if(w===s.RED&&(ne===s.FLOAT&&(de=s.R32F),ne===s.HALF_FLOAT&&(de=s.R16F),ne===s.UNSIGNED_BYTE&&(de=s.R8)),w===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.R8UI),ne===s.UNSIGNED_SHORT&&(de=s.R16UI),ne===s.UNSIGNED_INT&&(de=s.R32UI),ne===s.BYTE&&(de=s.R8I),ne===s.SHORT&&(de=s.R16I),ne===s.INT&&(de=s.R32I)),w===s.RG&&(ne===s.FLOAT&&(de=s.RG32F),ne===s.HALF_FLOAT&&(de=s.RG16F),ne===s.UNSIGNED_BYTE&&(de=s.RG8)),w===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RG8UI),ne===s.UNSIGNED_SHORT&&(de=s.RG16UI),ne===s.UNSIGNED_INT&&(de=s.RG32UI),ne===s.BYTE&&(de=s.RG8I),ne===s.SHORT&&(de=s.RG16I),ne===s.INT&&(de=s.RG32I)),w===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(de=s.RGB16UI),ne===s.UNSIGNED_INT&&(de=s.RGB32UI),ne===s.BYTE&&(de=s.RGB8I),ne===s.SHORT&&(de=s.RGB16I),ne===s.INT&&(de=s.RGB32I)),w===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),ne===s.UNSIGNED_INT&&(de=s.RGBA32UI),ne===s.BYTE&&(de=s.RGBA8I),ne===s.SHORT&&(de=s.RGBA16I),ne===s.INT&&(de=s.RGBA32I)),w===s.RGB&&ne===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),w===s.RGBA){const Ge=_e?tc:yt.getTransfer(me);ne===s.FLOAT&&(de=s.RGBA32F),ne===s.HALF_FLOAT&&(de=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(de=Ge===bt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function A(D,w){let ne;return D?w===null||w===ns||w===no?ne=s.DEPTH24_STENCIL8:w===Wi?ne=s.DEPTH32F_STENCIL8:w===Jo&&(ne=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ns||w===no?ne=s.DEPTH_COMPONENT24:w===Wi?ne=s.DEPTH_COMPONENT32F:w===Jo&&(ne=s.DEPTH_COMPONENT16),ne}function $(D,w){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==di&&D.minFilter!==Si?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function k(D){const w=D.target;w.removeEventListener("dispose",k),G(w),w.isVideoTexture&&g.delete(w)}function F(D){const w=D.target;w.removeEventListener("dispose",F),C(w)}function G(D){const w=r.get(D);if(w.__webglInit===void 0)return;const ne=D.source,me=y.get(ne);if(me){const _e=me[w.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&b(D),Object.keys(me).length===0&&y.delete(ne)}r.remove(D)}function b(D){const w=r.get(D);s.deleteTexture(w.__webglTexture);const ne=D.source,me=y.get(ne);delete me[w.__cacheKey],u.memory.textures--}function C(D){const w=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let _e=0;_e<w.__webglFramebuffer[me].length;_e++)s.deleteFramebuffer(w.__webglFramebuffer[me][_e]);else s.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)s.deleteFramebuffer(w.__webglFramebuffer[me]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ne=D.textures;for(let me=0,_e=ne.length;me<_e;me++){const de=r.get(ne[me]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),u.memory.textures--),r.remove(ne[me])}r.remove(D)}let O=0;function re(){O=0}function ee(){const D=O;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),O+=1,D}function he(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function ie(D,w){const ne=r.get(D);if(D.isVideoTexture&&Ze(D),D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){const me=D.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(ne,D,w);return}}t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+w)}function te(D,w){const ne=r.get(D);if(D.version>0&&ne.__version!==D.version){K(ne,D,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+w)}function q(D,w){const ne=r.get(D);if(D.version>0&&ne.__version!==D.version){K(ne,D,w);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+w)}function I(D,w){const ne=r.get(D);if(D.version>0&&ne.__version!==D.version){fe(ne,D,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+w)}const le={[Oh]:s.REPEAT,[Qr]:s.CLAMP_TO_EDGE,[kh]:s.MIRRORED_REPEAT},ce={[di]:s.NEAREST,[cx]:s.NEAREST_MIPMAP_NEAREST,[hl]:s.NEAREST_MIPMAP_LINEAR,[Si]:s.LINEAR,[Vu]:s.LINEAR_MIPMAP_NEAREST,[es]:s.LINEAR_MIPMAP_LINEAR},L={[dx]:s.NEVER,[xx]:s.ALWAYS,[px]:s.LESS,[Kg]:s.LEQUAL,[mx]:s.EQUAL,[vx]:s.GEQUAL,[gx]:s.GREATER,[_x]:s.NOTEQUAL};function J(D,w){if(w.type===Wi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Si||w.magFilter===Vu||w.magFilter===hl||w.magFilter===es||w.minFilter===Si||w.minFilter===Vu||w.minFilter===hl||w.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,le[w.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,le[w.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,le[w.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ce[w.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ce[w.minFilter]),w.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,L[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===di||w.minFilter!==hl&&w.minFilter!==es||w.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function we(D,w){let ne=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",k));const me=w.source;let _e=y.get(me);_e===void 0&&(_e={},y.set(me,_e));const de=he(w);if(de!==D.__cacheKey){_e[de]===void 0&&(_e[de]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),_e[de].usedTimes++;const Ge=_e[D.__cacheKey];Ge!==void 0&&(_e[D.__cacheKey].usedTimes--,Ge.usedTimes===0&&b(w)),D.__cacheKey=de,D.__webglTexture=_e[de].texture}return ne}function K(D,w,ne){let me=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(me=s.TEXTURE_3D);const _e=we(D,w),de=w.source;t.bindTexture(me,D.__webglTexture,s.TEXTURE0+ne);const Ge=r.get(de);if(de.version!==Ge.__version||_e===!0){t.activeTexture(s.TEXTURE0+ne);const Re=yt.getPrimaries(yt.workingColorSpace),Fe=w.colorSpace===Er?null:yt.getPrimaries(w.colorSpace),ut=w.colorSpace===Er||Re===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Se=T(w.image,!1,o.maxTextureSize);Se=At(w,Se);const ke=l.convert(w.format,w.colorSpace),et=l.convert(w.type);let tt=P(w.internalFormat,ke,et,w.colorSpace,w.isVideoTexture);J(me,w);let Be;const ft=w.mipmaps,st=w.isVideoTexture!==!0,wt=Ge.__version===void 0||_e===!0,H=de.dataReady,be=$(w,Se);if(w.isDepthTexture)tt=A(w.format===io,w.type),wt&&(st?t.texStorage2D(s.TEXTURE_2D,1,tt,Se.width,Se.height):t.texImage2D(s.TEXTURE_2D,0,tt,Se.width,Se.height,0,ke,et,null));else if(w.isDataTexture)if(ft.length>0){st&&wt&&t.texStorage2D(s.TEXTURE_2D,be,tt,ft[0].width,ft[0].height);for(let ue=0,pe=ft.length;ue<pe;ue++)Be=ft[ue],st?H&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Be.width,Be.height,ke,et,Be.data):t.texImage2D(s.TEXTURE_2D,ue,tt,Be.width,Be.height,0,ke,et,Be.data);w.generateMipmaps=!1}else st?(wt&&t.texStorage2D(s.TEXTURE_2D,be,tt,Se.width,Se.height),H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se.width,Se.height,ke,et,Se.data)):t.texImage2D(s.TEXTURE_2D,0,tt,Se.width,Se.height,0,ke,et,Se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){st&&wt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,tt,ft[0].width,ft[0].height,Se.depth);for(let ue=0,pe=ft.length;ue<pe;ue++)if(Be=ft[ue],w.format!==hi)if(ke!==null)if(st){if(H)if(w.layerUpdates.size>0){const De=gg(Be.width,Be.height,w.format,w.type);for(const Le of w.layerUpdates){const ot=Be.data.subarray(Le*De/Be.data.BYTES_PER_ELEMENT,(Le+1)*De/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,Le,Be.width,Be.height,1,ke,ot)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Be.width,Be.height,Se.depth,ke,Be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,tt,Be.width,Be.height,Se.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?H&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Be.width,Be.height,Se.depth,ke,et,Be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,tt,Be.width,Be.height,Se.depth,0,ke,et,Be.data)}else{st&&wt&&t.texStorage2D(s.TEXTURE_2D,be,tt,ft[0].width,ft[0].height);for(let ue=0,pe=ft.length;ue<pe;ue++)Be=ft[ue],w.format!==hi?ke!==null?st?H&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,Be.width,Be.height,ke,Be.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,tt,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?H&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Be.width,Be.height,ke,et,Be.data):t.texImage2D(s.TEXTURE_2D,ue,tt,Be.width,Be.height,0,ke,et,Be.data)}else if(w.isDataArrayTexture)if(st){if(wt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,tt,Se.width,Se.height,Se.depth),H)if(w.layerUpdates.size>0){const ue=gg(Se.width,Se.height,w.format,w.type);for(const pe of w.layerUpdates){const De=Se.data.subarray(pe*ue/Se.data.BYTES_PER_ELEMENT,(pe+1)*ue/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,Se.width,Se.height,1,ke,et,De)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,ke,et,Se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,Se.width,Se.height,Se.depth,0,ke,et,Se.data);else if(w.isData3DTexture)st?(wt&&t.texStorage3D(s.TEXTURE_3D,be,tt,Se.width,Se.height,Se.depth),H&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,ke,et,Se.data)):t.texImage3D(s.TEXTURE_3D,0,tt,Se.width,Se.height,Se.depth,0,ke,et,Se.data);else if(w.isFramebufferTexture){if(wt)if(st)t.texStorage2D(s.TEXTURE_2D,be,tt,Se.width,Se.height);else{let ue=Se.width,pe=Se.height;for(let De=0;De<be;De++)t.texImage2D(s.TEXTURE_2D,De,tt,ue,pe,0,ke,et,null),ue>>=1,pe>>=1}}else if(ft.length>0){if(st&&wt){const ue=$e(ft[0]);t.texStorage2D(s.TEXTURE_2D,be,tt,ue.width,ue.height)}for(let ue=0,pe=ft.length;ue<pe;ue++)Be=ft[ue],st?H&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ke,et,Be):t.texImage2D(s.TEXTURE_2D,ue,tt,ke,et,Be);w.generateMipmaps=!1}else if(st){if(wt){const ue=$e(Se);t.texStorage2D(s.TEXTURE_2D,be,tt,ue.width,ue.height)}H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ke,et,Se)}else t.texImage2D(s.TEXTURE_2D,0,tt,ke,et,Se);v(w)&&_(me),Ge.__version=de.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function fe(D,w,ne){if(w.image.length!==6)return;const me=we(D,w),_e=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+ne);const de=r.get(_e);if(_e.version!==de.__version||me===!0){t.activeTexture(s.TEXTURE0+ne);const Ge=yt.getPrimaries(yt.workingColorSpace),Re=w.colorSpace===Er?null:yt.getPrimaries(w.colorSpace),Fe=w.colorSpace===Er||Ge===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const ut=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,ke=[];for(let pe=0;pe<6;pe++)!ut&&!Se?ke[pe]=T(w.image[pe],!0,o.maxCubemapSize):ke[pe]=Se?w.image[pe].image:w.image[pe],ke[pe]=At(w,ke[pe]);const et=ke[0],tt=l.convert(w.format,w.colorSpace),Be=l.convert(w.type),ft=P(w.internalFormat,tt,Be,w.colorSpace),st=w.isVideoTexture!==!0,wt=de.__version===void 0||me===!0,H=_e.dataReady;let be=$(w,et);J(s.TEXTURE_CUBE_MAP,w);let ue;if(ut){st&&wt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,be,ft,et.width,et.height);for(let pe=0;pe<6;pe++){ue=ke[pe].mipmaps;for(let De=0;De<ue.length;De++){const Le=ue[De];w.format!==hi?tt!==null?st?H&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,0,0,Le.width,Le.height,tt,Le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,ft,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,0,0,Le.width,Le.height,tt,Be,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,ft,Le.width,Le.height,0,tt,Be,Le.data)}}}else{if(ue=w.mipmaps,st&&wt){ue.length>0&&be++;const pe=$e(ke[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,be,ft,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Se){st?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ke[pe].width,ke[pe].height,tt,Be,ke[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,ke[pe].width,ke[pe].height,0,tt,Be,ke[pe].data);for(let De=0;De<ue.length;De++){const ot=ue[De].image[pe].image;st?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,0,0,ot.width,ot.height,tt,Be,ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,ft,ot.width,ot.height,0,tt,Be,ot.data)}}else{st?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,tt,Be,ke[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,tt,Be,ke[pe]);for(let De=0;De<ue.length;De++){const Le=ue[De];st?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,0,0,tt,Be,Le.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,ft,tt,Be,Le.image[pe])}}}v(w)&&_(s.TEXTURE_CUBE_MAP),de.__version=_e.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Ee(D,w,ne,me,_e,de){const Ge=l.convert(ne.format,ne.colorSpace),Re=l.convert(ne.type),Fe=P(ne.internalFormat,Ge,Re,ne.colorSpace),ut=r.get(w),Se=r.get(ne);if(Se.__renderTarget=w,!ut.__hasExternalTextures){const ke=Math.max(1,w.width>>de),et=Math.max(1,w.height>>de);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,de,Fe,ke,et,w.depth,0,Ge,Re,null):t.texImage2D(_e,de,Fe,ke,et,0,Ge,Re,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),ht(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,_e,Se.__webglTexture,0,pt(w)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,_e,Se.__webglTexture,de),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(D,w,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,D),w.depthBuffer){const me=w.depthTexture,_e=me&&me.isDepthTexture?me.type:null,de=A(w.stencilBuffer,_e),Ge=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=pt(w);ht(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re,de,w.width,w.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,de,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,de,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ge,s.RENDERBUFFER,D)}else{const me=w.textures;for(let _e=0;_e<me.length;_e++){const de=me[_e],Ge=l.convert(de.format,de.colorSpace),Re=l.convert(de.type),Fe=P(de.internalFormat,Ge,Re,de.colorSpace),ut=pt(w);ne&&ht(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Fe,w.width,w.height):ht(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,Fe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(w.depthTexture);me.__renderTarget=w,(!me.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ie(w.depthTexture,0);const _e=me.__webglTexture,de=pt(w);if(w.depthTexture.format===Ks)ht(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(w.depthTexture.format===io)ht(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Ie(D){const w=r.get(D),ne=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const me=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),me){const _e=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,me.removeEventListener("dispose",_e)};me.addEventListener("dispose",_e),w.__depthDisposeCallback=_e}w.__boundDepthTexture=me}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");Ce(w.__webglFramebuffer,D)}else if(ne){w.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[me]),w.__webglDepthbuffer[me]===void 0)w.__webglDepthbuffer[me]=s.createRenderbuffer(),xe(w.__webglDepthbuffer[me],D,!1);else{const _e=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,de)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),xe(w.__webglDepthbuffer,D,!1);else{const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(D,w,ne){const me=r.get(D);w!==void 0&&Ee(me.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Ie(D)}function Rt(D){const w=D.texture,ne=r.get(D),me=r.get(w);D.addEventListener("dispose",F);const _e=D.textures,de=D.isWebGLCubeRenderTarget===!0,Ge=_e.length>1;if(Ge||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=w.version,u.memory.textures++),de){ne.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(w.mipmaps&&w.mipmaps.length>0){ne.__webglFramebuffer[Re]=[];for(let Fe=0;Fe<w.mipmaps.length;Fe++)ne.__webglFramebuffer[Re][Fe]=s.createFramebuffer()}else ne.__webglFramebuffer[Re]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Re=0;Re<w.mipmaps.length;Re++)ne.__webglFramebuffer[Re]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Ge)for(let Re=0,Fe=_e.length;Re<Fe;Re++){const ut=r.get(_e[Re]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&ht(D)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Re=0;Re<_e.length;Re++){const Fe=_e[Re];ne.__webglColorRenderbuffer[Re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[Re]);const ut=l.convert(Fe.format,Fe.colorSpace),Se=l.convert(Fe.type),ke=P(Fe.internalFormat,ut,Se,Fe.colorSpace,D.isXRRenderTarget===!0),et=pt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,ke,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Re])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(ne.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(de){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),J(s.TEXTURE_CUBE_MAP,w);for(let Re=0;Re<6;Re++)if(w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)Ee(ne.__webglFramebuffer[Re][Fe],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Fe);else Ee(ne.__webglFramebuffer[Re],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);v(w)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Re=0,Fe=_e.length;Re<Fe;Re++){const ut=_e[Re],Se=r.get(ut);t.bindTexture(s.TEXTURE_2D,Se.__webglTexture),J(s.TEXTURE_2D,ut),Ee(ne.__webglFramebuffer,D,ut,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,0),v(ut)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let Re=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Re=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Re,me.__webglTexture),J(Re,w),w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)Ee(ne.__webglFramebuffer[Fe],D,w,s.COLOR_ATTACHMENT0,Re,Fe);else Ee(ne.__webglFramebuffer,D,w,s.COLOR_ATTACHMENT0,Re,0);v(w)&&_(Re),t.unbindTexture()}D.depthBuffer&&Ie(D)}function mt(D){const w=D.textures;for(let ne=0,me=w.length;ne<me;ne++){const _e=w[ne];if(v(_e)){const de=N(D),Ge=r.get(_e).__webglTexture;t.bindTexture(de,Ge),_(de),t.unbindTexture()}}}const Dt=[],j=[];function _n(D){if(D.samples>0){if(ht(D)===!1){const w=D.textures,ne=D.width,me=D.height;let _e=s.COLOR_BUFFER_BIT;const de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ge=r.get(D),Re=w.length>1;if(Re)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);const ut=r.get(w[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,ne,me,0,0,ne,me,_e,s.NEAREST),f===!0&&(Dt.length=0,j.length=0,Dt.push(s.COLOR_ATTACHMENT0+Fe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Dt.push(de),j.push(de),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,j)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Re)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);const ut=r.get(w[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,ut,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&f){const w=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function pt(D){return Math.min(o.maxSamples,D.samples)}function ht(D){const w=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ze(D){const w=u.render.frame;g.get(D)!==w&&(g.set(D,w),D.update())}function At(D,w){const ne=D.colorSpace,me=D.format,_e=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ne!==so&&ne!==Er&&(yt.getTransfer(ne)===bt?(me!==hi||_e!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),w}function $e(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=ee,this.resetTextureUnits=re,this.setTexture2D=ie,this.setTexture2DArray=te,this.setTexture3D=q,this.setTextureCube=I,this.rebindTextures=Qe,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=_n,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ht}function TT(s,e){function t(r,o=Er){let l;const u=yt.getTransfer(o);if(r===qi)return s.UNSIGNED_BYTE;if(r===Tf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===wf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Vg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===zg)return s.BYTE;if(r===Hg)return s.SHORT;if(r===Jo)return s.UNSIGNED_SHORT;if(r===Ef)return s.INT;if(r===ns)return s.UNSIGNED_INT;if(r===Wi)return s.FLOAT;if(r===na)return s.HALF_FLOAT;if(r===Gg)return s.ALPHA;if(r===Wg)return s.RGB;if(r===hi)return s.RGBA;if(r===Xg)return s.LUMINANCE;if(r===jg)return s.LUMINANCE_ALPHA;if(r===Ks)return s.DEPTH_COMPONENT;if(r===io)return s.DEPTH_STENCIL;if(r===Yg)return s.RED;if(r===Af)return s.RED_INTEGER;if(r===qg)return s.RG;if(r===Cf)return s.RG_INTEGER;if(r===Rf)return s.RGBA_INTEGER;if(r===kl||r===Bl||r===zl||r===Hl)if(u===bt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===kl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Bl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===zl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Hl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===kl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Bl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===zl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Hl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bh||r===zh||r===Hh||r===Vh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Bh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Hh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Gh||r===Wh||r===Xh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Gh||r===Wh)return u===bt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Xh)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===jh||r===Yh||r===qh||r===$h||r===Zh||r===Kh||r===Jh||r===Qh||r===ef||r===tf||r===nf||r===rf||r===sf||r===of)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===jh)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Yh)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qh)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===$h)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zh)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Kh)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Jh)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Qh)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ef)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===tf)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===nf)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===rf)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===sf)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===of)return u===bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Vl||r===af||r===lf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Vl)return u===bt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===af)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===lf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$g||r===cf||r===uf||r===hf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Vl)return l.COMPRESSED_RED_RGTC1_EXT;if(r===cf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===uf)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===hf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===no?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class wT extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ts extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const AT={type:"move"};class gh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const h=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const T of e.hand.values()){const v=t.getJointPose(T,r),_=this._getHandJoint(p,T);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}const g=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],y=g.position.distanceTo(x.position),S=.02,M=.005;p.inputState.pinching&&y>S+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=S-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));h!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(AT)))}return h!==null&&(h.visible=o!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ts;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const CT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RT=`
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

}`;class bT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Un,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Cr({vertexShader:CT,fragmentShader:RT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fi(new nc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class PT extends os{constructor(e,t){super();const r=this;let o=null,l=1,u=null,h="local-floor",f=1,p=null,g=null,x=null,y=null,S=null,M=null;const T=new bT,v=t.getContextAttributes();let _=null,N=null;const P=[],A=[],$=new Ue;let k=null;const F=new Kn;F.viewport=new Gt;const G=new Kn;G.viewport=new Gt;const b=[F,G],C=new wT;let O=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=P[K];return fe===void 0&&(fe=new gh,P[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=P[K];return fe===void 0&&(fe=new gh,P[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=P[K];return fe===void 0&&(fe=new gh,P[K]=fe),fe.getHandSpace()};function ee(K){const fe=A.indexOf(K.inputSource);if(fe===-1)return;const Ee=P[fe];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,p||u),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function he(){o.removeEventListener("select",ee),o.removeEventListener("selectstart",ee),o.removeEventListener("selectend",ee),o.removeEventListener("squeeze",ee),o.removeEventListener("squeezestart",ee),o.removeEventListener("squeezeend",ee),o.removeEventListener("end",he),o.removeEventListener("inputsourceschange",ie);for(let K=0;K<P.length;K++){const fe=A[K];fe!==null&&(A[K]=null,P[K].disconnect(fe))}O=null,re=null,T.reset(),e.setRenderTarget(_),S=null,y=null,x=null,o=null,N=null,we.stop(),r.isPresenting=!1,e.setPixelRatio(k),e.setSize($.width,$.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){l=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){h=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(K){p=K},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return x},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(_=e.getRenderTarget(),o.addEventListener("select",ee),o.addEventListener("selectstart",ee),o.addEventListener("selectend",ee),o.addEventListener("squeeze",ee),o.addEventListener("squeezestart",ee),o.addEventListener("squeezeend",ee),o.addEventListener("end",he),o.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize($),o.renderState.layers===void 0){const fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),N=new is(S.framebufferWidth,S.framebufferHeight,{format:hi,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let fe=null,Ee=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?io:Ks,Ee=v.stencil?no:ns);const Ce={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};x=new XRWebGLBinding(o,t),y=x.createProjectionLayer(Ce),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),N=new is(y.textureWidth,y.textureHeight,{format:hi,type:qi,depthTexture:new f_(y.textureWidth,y.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await o.requestReferenceSpace(h),we.setContext(o),we.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ie(K){for(let fe=0;fe<K.removed.length;fe++){const Ee=K.removed[fe],xe=A.indexOf(Ee);xe>=0&&(A[xe]=null,P[xe].disconnect(Ee))}for(let fe=0;fe<K.added.length;fe++){const Ee=K.added[fe];let xe=A.indexOf(Ee);if(xe===-1){for(let Ie=0;Ie<P.length;Ie++)if(Ie>=A.length){A.push(Ee),xe=Ie;break}else if(A[Ie]===null){A[Ie]=Ee,xe=Ie;break}if(xe===-1)break}const Ce=P[xe];Ce&&Ce.connect(Ee)}}const te=new Y,q=new Y;function I(K,fe,Ee){te.setFromMatrixPosition(fe.matrixWorld),q.setFromMatrixPosition(Ee.matrixWorld);const xe=te.distanceTo(q),Ce=fe.projectionMatrix.elements,Ie=Ee.projectionMatrix.elements,Qe=Ce[14]/(Ce[10]-1),Rt=Ce[14]/(Ce[10]+1),mt=(Ce[9]+1)/Ce[5],Dt=(Ce[9]-1)/Ce[5],j=(Ce[8]-1)/Ce[0],_n=(Ie[8]+1)/Ie[0],pt=Qe*j,ht=Qe*_n,Ze=xe/(-j+_n),At=Ze*-j;if(fe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(At),K.translateZ(Ze),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ce[10]===-1)K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const $e=Qe+Ze,D=Rt+Ze,w=pt-At,ne=ht+(xe-At),me=mt*Rt/D*$e,_e=Dt*Rt/D*$e;K.projectionMatrix.makePerspective(w,ne,me,_e,$e,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function le(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let fe=K.near,Ee=K.far;T.texture!==null&&(T.depthNear>0&&(fe=T.depthNear),T.depthFar>0&&(Ee=T.depthFar)),C.near=G.near=F.near=fe,C.far=G.far=F.far=Ee,(O!==C.near||re!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,re=C.far),F.layers.mask=K.layers.mask|2,G.layers.mask=K.layers.mask|4,C.layers.mask=F.layers.mask|G.layers.mask;const xe=K.parent,Ce=C.cameras;le(C,xe);for(let Ie=0;Ie<Ce.length;Ie++)le(Ce[Ie],xe);Ce.length===2?I(C,F,G):C.projectionMatrix.copy(F.projectionMatrix),ce(K,C,xe)};function ce(K,fe,Ee){Ee===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ff*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(y===null&&S===null))return f},this.setFoveation=function(K){f=K,y!==null&&(y.fixedFoveation=K),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=K)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(C)};let L=null;function J(K,fe){if(g=fe.getViewerPose(p||u),M=fe,g!==null){const Ee=g.views;S!==null&&(e.setRenderTargetFramebuffer(N,S.framebuffer),e.setRenderTarget(N));let xe=!1;Ee.length!==C.cameras.length&&(C.cameras.length=0,xe=!0);for(let Ie=0;Ie<Ee.length;Ie++){const Qe=Ee[Ie];let Rt=null;if(S!==null)Rt=S.getViewport(Qe);else{const Dt=x.getViewSubImage(y,Qe);Rt=Dt.viewport,Ie===0&&(e.setRenderTargetTextures(N,Dt.colorTexture,y.ignoreDepthValues?void 0:Dt.depthStencilTexture),e.setRenderTarget(N))}let mt=b[Ie];mt===void 0&&(mt=new Kn,mt.layers.enable(Ie),mt.viewport=new Gt,b[Ie]=mt),mt.matrix.fromArray(Qe.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Qe.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Ie===0&&(C.matrix.copy(mt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xe===!0&&C.cameras.push(mt)}const Ce=o.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ie=x.getDepthInformation(Ee[0]);Ie&&Ie.isValid&&Ie.texture&&T.init(e,Ie,o.renderState)}}for(let Ee=0;Ee<P.length;Ee++){const xe=A[Ee],Ce=P[Ee];xe!==null&&Ce!==void 0&&Ce.update(xe,fe,p||u)}L&&L(K,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),M=null}const we=new u_;we.setAnimationLoop(J),this.setAnimationLoop=function(K){L=K},this.dispose=function(){}}}const qr=new Ti,LT=new Ht;function DT(s,e){function t(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function r(v,_){_.color.getRGB(v.fogColor.value,a_(s)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function o(v,_,N,P,A){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(v,_):_.isMeshToonMaterial?(l(v,_),x(v,_)):_.isMeshPhongMaterial?(l(v,_),g(v,_)):_.isMeshStandardMaterial?(l(v,_),y(v,_),_.isMeshPhysicalMaterial&&S(v,_,A)):_.isMeshMatcapMaterial?(l(v,_),M(v,_)):_.isMeshDepthMaterial?l(v,_):_.isMeshDistanceMaterial?(l(v,_),T(v,_)):_.isMeshNormalMaterial?l(v,_):_.isLineBasicMaterial?(u(v,_),_.isLineDashedMaterial&&h(v,_)):_.isPointsMaterial?f(v,_,N,P):_.isSpriteMaterial?p(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,t(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,t(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===Nn&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,t(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===Nn&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,t(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,t(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);const N=e.get(_),P=N.envMap,A=N.envMapRotation;P&&(v.envMap.value=P,qr.copy(A),qr.x*=-1,qr.y*=-1,qr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),v.envMapRotation.value.setFromMatrix4(LT.makeRotationFromEuler(qr)),v.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,v.aoMapTransform))}function u(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,t(_.map,v.mapTransform))}function h(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function f(v,_,N,P){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*N,v.scale.value=P*.5,_.map&&(v.map.value=_.map,t(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function p(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,t(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function g(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function x(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function y(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function S(v,_,N){v.ior.value=_.ior,_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Nn&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=N.texture,v.transmissionSamplerSize.value.set(N.width,N.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,v.specularIntensityMapTransform))}function M(v,_){_.matcap&&(v.matcap.value=_.matcap)}function T(v,_){const N=e.get(_).light;v.referencePosition.value.setFromMatrixPosition(N.matrixWorld),v.nearDistance.value=N.shadow.camera.near,v.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function NT(s,e,t,r){let o={},l={},u=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(N,P){const A=P.program;r.uniformBlockBinding(N,A)}function p(N,P){let A=o[N.id];A===void 0&&(M(N),A=g(N),o[N.id]=A,N.addEventListener("dispose",v));const $=P.program;r.updateUBOMapping(N,$);const k=e.render.frame;l[N.id]!==k&&(y(N),l[N.id]=k)}function g(N){const P=x();N.__bindingPointIndex=P;const A=s.createBuffer(),$=N.__size,k=N.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,$,k),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,A),A}function x(){for(let N=0;N<h;N++)if(u.indexOf(N)===-1)return u.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(N){const P=o[N.id],A=N.uniforms,$=N.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let k=0,F=A.length;k<F;k++){const G=Array.isArray(A[k])?A[k]:[A[k]];for(let b=0,C=G.length;b<C;b++){const O=G[b];if(S(O,k,b,$)===!0){const re=O.__offset,ee=Array.isArray(O.value)?O.value:[O.value];let he=0;for(let ie=0;ie<ee.length;ie++){const te=ee[ie],q=T(te);typeof te=="number"||typeof te=="boolean"?(O.__data[0]=te,s.bufferSubData(s.UNIFORM_BUFFER,re+he,O.__data)):te.isMatrix3?(O.__data[0]=te.elements[0],O.__data[1]=te.elements[1],O.__data[2]=te.elements[2],O.__data[3]=0,O.__data[4]=te.elements[3],O.__data[5]=te.elements[4],O.__data[6]=te.elements[5],O.__data[7]=0,O.__data[8]=te.elements[6],O.__data[9]=te.elements[7],O.__data[10]=te.elements[8],O.__data[11]=0):(te.toArray(O.__data,he),he+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,re,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(N,P,A,$){const k=N.value,F=P+"_"+A;if($[F]===void 0)return typeof k=="number"||typeof k=="boolean"?$[F]=k:$[F]=k.clone(),!0;{const G=$[F];if(typeof k=="number"||typeof k=="boolean"){if(G!==k)return $[F]=k,!0}else if(G.equals(k)===!1)return G.copy(k),!0}return!1}function M(N){const P=N.uniforms;let A=0;const $=16;for(let F=0,G=P.length;F<G;F++){const b=Array.isArray(P[F])?P[F]:[P[F]];for(let C=0,O=b.length;C<O;C++){const re=b[C],ee=Array.isArray(re.value)?re.value:[re.value];for(let he=0,ie=ee.length;he<ie;he++){const te=ee[he],q=T(te),I=A%$,le=I%q.boundary,ce=I+le;A+=le,ce!==0&&$-ce<q.storage&&(A+=$-ce),re.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=A,A+=q.storage}}}const k=A%$;return k>0&&(A+=$-k),N.__size=A,N.__cache={},this}function T(N){const P={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(P.boundary=4,P.storage=4):N.isVector2?(P.boundary=8,P.storage=8):N.isVector3||N.isColor?(P.boundary=16,P.storage=12):N.isVector4?(P.boundary=16,P.storage=16):N.isMatrix3?(P.boundary=48,P.storage=48):N.isMatrix4?(P.boundary=64,P.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),P}function v(N){const P=N.target;P.removeEventListener("dispose",v);const A=u.indexOf(P.__bindingPointIndex);u.splice(A,1),s.deleteBuffer(o[P.id]),delete o[P.id],delete l[P.id]}function _(){for(const N in o)s.deleteBuffer(o[N]);u=[],o={},l={}}return{bind:f,update:p,dispose:_}}class UT{constructor(e={}){const{canvas:t=Mx(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const M=new Uint32Array(4),T=new Int32Array(4);let v=null,_=null;const N=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zn,this.toneMapping=wr,this.toneMappingExposure=1;const A=this;let $=!1,k=0,F=0,G=null,b=-1,C=null;const O=new Gt,re=new Gt;let ee=null;const he=new Tt(0);let ie=0,te=t.width,q=t.height,I=1,le=null,ce=null;const L=new Gt(0,0,te,q),J=new Gt(0,0,te,q);let we=!1;const K=new Pf;let fe=!1,Ee=!1;const xe=new Ht,Ce=new Ht,Ie=new Y,Qe=new Gt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function Dt(){return G===null?I:1}let j=r;function _n(R,V){return t.getContext(R,V)}try{const R={alpha:!0,depth:o,stencil:l,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mf}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Le,!1),j===null){const V="webgl2";if(j=_n(V,R),j===null)throw _n(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let pt,ht,Ze,At,$e,D,w,ne,me,_e,de,Ge,Re,Fe,ut,Se,ke,et,tt,Be,ft,st,wt,H;function be(){pt=new BM(j),pt.init(),st=new TT(j,pt),ht=new NM(j,pt,e,st),Ze=new ST(j,pt),ht.reverseDepthBuffer&&y&&Ze.buffers.depth.setReversed(!0),At=new VM(j),$e=new oT,D=new ET(j,pt,Ze,$e,ht,st,At),w=new IM(A),ne=new kM(A),me=new $x(j),wt=new LM(j,me),_e=new zM(j,me,At,wt),de=new WM(j,_e,me,At),tt=new GM(j,ht,D),Se=new UM($e),Ge=new sT(A,w,ne,pt,ht,wt,Se),Re=new DT(A,$e),Fe=new lT,ut=new pT(pt),et=new PM(A,w,ne,Ze,de,S,f),ke=new xT(A,de,ht),H=new NT(j,At,ht,Ze),Be=new DM(j,pt,At),ft=new HM(j,pt,At),At.programs=Ge.programs,A.capabilities=ht,A.extensions=pt,A.properties=$e,A.renderLists=Fe,A.shadowMap=ke,A.state=Ze,A.info=At}be();const ue=new PT(A,j);this.xr=ue,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const R=pt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=pt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(R){R!==void 0&&(I=R,this.setSize(te,q,!1))},this.getSize=function(R){return R.set(te,q)},this.setSize=function(R,V,oe=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=R,q=V,t.width=Math.floor(R*I),t.height=Math.floor(V*I),oe===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(te*I,q*I).floor()},this.setDrawingBufferSize=function(R,V,oe){te=R,q=V,I=oe,t.width=Math.floor(R*oe),t.height=Math.floor(V*oe),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(L)},this.setViewport=function(R,V,oe,ae){R.isVector4?L.set(R.x,R.y,R.z,R.w):L.set(R,V,oe,ae),Ze.viewport(O.copy(L).multiplyScalar(I).round())},this.getScissor=function(R){return R.copy(J)},this.setScissor=function(R,V,oe,ae){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,V,oe,ae),Ze.scissor(re.copy(J).multiplyScalar(I).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(R){Ze.setScissorTest(we=R)},this.setOpaqueSort=function(R){le=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(R=!0,V=!0,oe=!0){let ae=0;if(R){let X=!1;if(G!==null){const Ae=G.texture.format;X=Ae===Rf||Ae===Cf||Ae===Af}if(X){const Ae=G.texture.type,Me=Ae===qi||Ae===ns||Ae===Jo||Ae===no||Ae===Tf||Ae===wf,We=et.getClearColor(),He=et.getClearAlpha(),nt=We.r,rt=We.g,Xe=We.b;Me?(M[0]=nt,M[1]=rt,M[2]=Xe,M[3]=He,j.clearBufferuiv(j.COLOR,0,M)):(T[0]=nt,T[1]=rt,T[2]=Xe,T[3]=He,j.clearBufferiv(j.COLOR,0,T))}else ae|=j.COLOR_BUFFER_BIT}V&&(ae|=j.DEPTH_BUFFER_BIT),oe&&(ae|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Fe.dispose(),ut.dispose(),$e.dispose(),w.dispose(),ne.dispose(),de.dispose(),wt.dispose(),H.dispose(),Ge.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",as),ue.removeEventListener("sessionend",$i),Ai.stop()};function pe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),$=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),$=!1;const R=At.autoReset,V=ke.enabled,oe=ke.autoUpdate,ae=ke.needsUpdate,X=ke.type;be(),At.autoReset=R,ke.enabled=V,ke.autoUpdate=oe,ke.needsUpdate=ae,ke.type=X}function Le(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ot(R){const V=R.target;V.removeEventListener("dispose",ot),Ut(V)}function Ut(R){Yt(R),$e.remove(R)}function Yt(R){const V=$e.get(R).programs;V!==void 0&&(V.forEach(function(oe){Ge.releaseProgram(oe)}),R.isShaderMaterial&&Ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,oe,ae,X,Ae){V===null&&(V=Rt);const Me=X.isMesh&&X.matrixWorld.determinant()<0,We=aa(R,V,oe,ae,X);Ze.setMaterial(ae,Me);let He=oe.index,nt=1;if(ae.wireframe===!0){if(He=_e.getWireframeAttribute(oe),He===void 0)return;nt=2}const rt=oe.drawRange,Xe=oe.attributes.position;let _t=rt.start*nt,Et=(rt.start+rt.count)*nt;Ae!==null&&(_t=Math.max(_t,Ae.start*nt),Et=Math.min(Et,(Ae.start+Ae.count)*nt)),He!==null?(_t=Math.max(_t,0),Et=Math.min(Et,He.count)):Xe!=null&&(_t=Math.max(_t,0),Et=Math.min(Et,Xe.count));const gt=Et-_t;if(gt<0||gt===1/0)return;wt.setup(X,ae,We,oe,He);let ln,at=Be;if(He!==null&&(ln=me.get(He),at=ft,at.setIndex(ln)),X.isMesh)ae.wireframe===!0?(Ze.setLineWidth(ae.wireframeLinewidth*Dt()),at.setMode(j.LINES)):at.setMode(j.TRIANGLES);else if(X.isLine){let Ye=ae.linewidth;Ye===void 0&&(Ye=1),Ze.setLineWidth(Ye*Dt()),X.isLineSegments?at.setMode(j.LINES):X.isLineLoop?at.setMode(j.LINE_LOOP):at.setMode(j.LINE_STRIP)}else X.isPoints?at.setMode(j.POINTS):X.isSprite&&at.setMode(j.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)at.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))at.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ye=X._multiDrawStarts,Jn=X._multiDrawCounts,St=X._multiDrawCount,cn=He?me.get(He).bytesPerElement:1,Qn=$e.get(ae).currentProgram.getUniforms();for(let qt=0;qt<St;qt++)Qn.setValue(j,"_gl_DrawID",qt),at.render(Ye[qt]/cn,Jn[qt])}else if(X.isInstancedMesh)at.renderInstances(_t,gt,X.count);else if(oe.isInstancedBufferGeometry){const Ye=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Jn=Math.min(oe.instanceCount,Ye);at.renderInstances(_t,gt,Jn)}else at.render(_t,gt)};function vt(R,V,oe){R.transparent===!0&&R.side===Gi&&R.forceSinglePass===!1?(R.side=Nn,R.needsUpdate=!0,ls(R,V,oe),R.side=Ar,R.needsUpdate=!0,ls(R,V,oe),R.side=Gi):ls(R,V,oe)}this.compile=function(R,V,oe=null){oe===null&&(oe=R),_=ut.get(oe),_.init(V),P.push(_),oe.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),R!==oe&&R.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights();const ae=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let Me=0;Me<Ae.length;Me++){const We=Ae[Me];vt(We,oe,X),ae.add(We)}else vt(Ae,oe,X),ae.add(Ae)}),P.pop(),_=null,ae},this.compileAsync=function(R,V,oe=null){const ae=this.compile(R,V,oe);return new Promise(X=>{function Ae(){if(ae.forEach(function(Me){$e.get(Me).currentProgram.isReady()&&ae.delete(Me)}),ae.size===0){X(R);return}setTimeout(Ae,10)}pt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let En=null;function vn(R){En&&En(R)}function as(){Ai.stop()}function $i(){Ai.start()}const Ai=new u_;Ai.setAnimationLoop(vn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(R){En=R,ue.setAnimationLoop(R),R===null?Ai.stop():Ai.start()},ue.addEventListener("sessionstart",as),ue.addEventListener("sessionend",$i),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(V),V=ue.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,V,G),_=ut.get(R,P.length),_.init(V),P.push(_),Ce.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),K.setFromProjectionMatrix(Ce),Ee=this.localClippingEnabled,fe=Se.init(this.clippingPlanes,Ee),v=Fe.get(R,N.length),v.init(),N.push(v),ue.enabled===!0&&ue.isPresenting===!0){const Ae=A.xr.getDepthSensingMesh();Ae!==null&&Ci(Ae,V,-1/0,A.sortObjects)}Ci(R,V,0,A.sortObjects),v.finish(),A.sortObjects===!0&&v.sort(le,ce),mt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,mt&&et.addToRenderList(v,R),this.info.render.frame++,fe===!0&&Se.beginShadows();const oe=_.state.shadowsArray;ke.render(oe,R,V),fe===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=v.opaque,X=v.transmissive;if(_.setupLights(),V.isArrayCamera){const Ae=V.cameras;if(X.length>0)for(let Me=0,We=Ae.length;Me<We;Me++){const He=Ae[Me];Pr(ae,X,R,He)}mt&&et.render(R);for(let Me=0,We=Ae.length;Me<We;Me++){const He=Ae[Me];br(v,R,He,He.viewport)}}else X.length>0&&Pr(ae,X,R,V),mt&&et.render(R),br(v,R,V);G!==null&&(D.updateMultisampleRenderTarget(G),D.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(A,R,V),wt.resetDefaultState(),b=-1,C=null,P.pop(),P.length>0?(_=P[P.length-1],fe===!0&&Se.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,N.pop(),N.length>0?v=N[N.length-1]:v=null};function Ci(R,V,oe,ae){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)oe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||K.intersectsSprite(R)){ae&&Qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ce);const Me=de.update(R),We=R.material;We.visible&&v.push(R,Me,We,oe,Qe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||K.intersectsObject(R))){const Me=de.update(R),We=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qe.copy(R.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Qe.copy(Me.boundingSphere.center)),Qe.applyMatrix4(R.matrixWorld).applyMatrix4(Ce)),Array.isArray(We)){const He=Me.groups;for(let nt=0,rt=He.length;nt<rt;nt++){const Xe=He[nt],_t=We[Xe.materialIndex];_t&&_t.visible&&v.push(R,Me,_t,oe,Qe.z,Xe)}}else We.visible&&v.push(R,Me,We,oe,Qe.z,null)}}const Ae=R.children;for(let Me=0,We=Ae.length;Me<We;Me++)Ci(Ae[Me],V,oe,ae)}function br(R,V,oe,ae){const X=R.opaque,Ae=R.transmissive,Me=R.transparent;_.setupLightsView(oe),fe===!0&&Se.setGlobalState(A.clippingPlanes,oe),ae&&Ze.viewport(O.copy(ae)),X.length>0&&Zi(X,V,oe),Ae.length>0&&Zi(Ae,V,oe),Me.length>0&&Zi(Me,V,oe),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function Pr(R,V,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ae.id]===void 0&&(_.state.transmissionRenderTarget[ae.id]=new is(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?na:qi,minFilter:es,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));const Ae=_.state.transmissionRenderTarget[ae.id],Me=ae.viewport||O;Ae.setSize(Me.z,Me.w);const We=A.getRenderTarget();A.setRenderTarget(Ae),A.getClearColor(he),ie=A.getClearAlpha(),ie<1&&A.setClearColor(16777215,.5),A.clear(),mt&&et.render(oe);const He=A.toneMapping;A.toneMapping=wr;const nt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),_.setupLightsView(ae),fe===!0&&Se.setGlobalState(A.clippingPlanes,ae),Zi(R,oe,ae),D.updateMultisampleRenderTarget(Ae),D.updateRenderTargetMipmap(Ae),pt.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Xe=0,_t=V.length;Xe<_t;Xe++){const Et=V[Xe],gt=Et.object,ln=Et.geometry,at=Et.material,Ye=Et.group;if(at.side===Gi&&gt.layers.test(ae.layers)){const Jn=at.side;at.side=Nn,at.needsUpdate=!0,sa(gt,oe,ae,ln,at,Ye),at.side=Jn,at.needsUpdate=!0,rt=!0}}rt===!0&&(D.updateMultisampleRenderTarget(Ae),D.updateRenderTargetMipmap(Ae))}A.setRenderTarget(We),A.setClearColor(he,ie),nt!==void 0&&(ae.viewport=nt),A.toneMapping=He}function Zi(R,V,oe){const ae=V.isScene===!0?V.overrideMaterial:null;for(let X=0,Ae=R.length;X<Ae;X++){const Me=R[X],We=Me.object,He=Me.geometry,nt=ae===null?Me.material:ae,rt=Me.group;We.layers.test(oe.layers)&&sa(We,V,oe,He,nt,rt)}}function sa(R,V,oe,ae,X,Ae){R.onBeforeRender(A,V,oe,ae,X,Ae),R.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(A,V,oe,ae,R,Ae),X.transparent===!0&&X.side===Gi&&X.forceSinglePass===!1?(X.side=Nn,X.needsUpdate=!0,A.renderBufferDirect(oe,V,ae,X,R,Ae),X.side=Ar,X.needsUpdate=!0,A.renderBufferDirect(oe,V,ae,X,R,Ae),X.side=Gi):A.renderBufferDirect(oe,V,ae,X,R,Ae),R.onAfterRender(A,V,oe,ae,X,Ae)}function ls(R,V,oe){V.isScene!==!0&&(V=Rt);const ae=$e.get(R),X=_.state.lights,Ae=_.state.shadowsArray,Me=X.state.version,We=Ge.getParameters(R,X.state,Ae,V,oe),He=Ge.getProgramCacheKey(We);let nt=ae.programs;ae.environment=R.isMeshStandardMaterial?V.environment:null,ae.fog=V.fog,ae.envMap=(R.isMeshStandardMaterial?ne:w).get(R.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,nt===void 0&&(R.addEventListener("dispose",ot),nt=new Map,ae.programs=nt);let rt=nt.get(He);if(rt!==void 0){if(ae.currentProgram===rt&&ae.lightsStateVersion===Me)return pi(R,We),rt}else We.uniforms=Ge.getUniforms(R),R.onBeforeCompile(We,A),rt=Ge.acquireProgram(We,He),nt.set(He,rt),ae.uniforms=We.uniforms;const Xe=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=Se.uniform),pi(R,We),ae.needsLights=sc(R),ae.lightsStateVersion=Me,ae.needsLights&&(Xe.ambientLightColor.value=X.state.ambient,Xe.lightProbe.value=X.state.probe,Xe.directionalLights.value=X.state.directional,Xe.directionalLightShadows.value=X.state.directionalShadow,Xe.spotLights.value=X.state.spot,Xe.spotLightShadows.value=X.state.spotShadow,Xe.rectAreaLights.value=X.state.rectArea,Xe.ltc_1.value=X.state.rectAreaLTC1,Xe.ltc_2.value=X.state.rectAreaLTC2,Xe.pointLights.value=X.state.point,Xe.pointLightShadows.value=X.state.pointShadow,Xe.hemisphereLights.value=X.state.hemi,Xe.directionalShadowMap.value=X.state.directionalShadowMap,Xe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xe.spotShadowMap.value=X.state.spotShadowMap,Xe.spotLightMatrix.value=X.state.spotLightMatrix,Xe.spotLightMap.value=X.state.spotLightMap,Xe.pointShadowMap.value=X.state.pointShadowMap,Xe.pointShadowMatrix.value=X.state.pointShadowMatrix),ae.currentProgram=rt,ae.uniformsList=null,rt}function oa(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Wl.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function pi(R,V){const oe=$e.get(R);oe.outputColorSpace=V.outputColorSpace,oe.batching=V.batching,oe.batchingColor=V.batchingColor,oe.instancing=V.instancing,oe.instancingColor=V.instancingColor,oe.instancingMorph=V.instancingMorph,oe.skinning=V.skinning,oe.morphTargets=V.morphTargets,oe.morphNormals=V.morphNormals,oe.morphColors=V.morphColors,oe.morphTargetsCount=V.morphTargetsCount,oe.numClippingPlanes=V.numClippingPlanes,oe.numIntersection=V.numClipIntersection,oe.vertexAlphas=V.vertexAlphas,oe.vertexTangents=V.vertexTangents,oe.toneMapping=V.toneMapping}function aa(R,V,oe,ae,X){V.isScene!==!0&&(V=Rt),D.resetTextureUnits();const Ae=V.fog,Me=ae.isMeshStandardMaterial?V.environment:null,We=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:so,He=(ae.isMeshStandardMaterial?ne:w).get(ae.envMap||Me),nt=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,rt=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Xe=!!oe.morphAttributes.position,_t=!!oe.morphAttributes.normal,Et=!!oe.morphAttributes.color;let gt=wr;ae.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(gt=A.toneMapping);const ln=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,at=ln!==void 0?ln.length:0,Ye=$e.get(ae),Jn=_.state.lights;if(fe===!0&&(Ee===!0||R!==C)){const xn=R===C&&ae.id===b;Se.setState(ae,R,xn)}let St=!1;ae.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Jn.state.version||Ye.outputColorSpace!==We||X.isBatchedMesh&&Ye.batching===!1||!X.isBatchedMesh&&Ye.batching===!0||X.isBatchedMesh&&Ye.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ye.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ye.instancing===!1||!X.isInstancedMesh&&Ye.instancing===!0||X.isSkinnedMesh&&Ye.skinning===!1||!X.isSkinnedMesh&&Ye.skinning===!0||X.isInstancedMesh&&Ye.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ye.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ye.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ye.instancingMorph===!1&&X.morphTexture!==null||Ye.envMap!==He||ae.fog===!0&&Ye.fog!==Ae||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Se.numPlanes||Ye.numIntersection!==Se.numIntersection)||Ye.vertexAlphas!==nt||Ye.vertexTangents!==rt||Ye.morphTargets!==Xe||Ye.morphNormals!==_t||Ye.morphColors!==Et||Ye.toneMapping!==gt||Ye.morphTargetsCount!==at)&&(St=!0):(St=!0,Ye.__version=ae.version);let cn=Ye.currentProgram;St===!0&&(cn=ls(ae,V,X));let Qn=!1,qt=!1,mi=!1;const Lt=cn.getUniforms(),Hn=Ye.uniforms;if(Ze.useProgram(cn.program)&&(Qn=!0,qt=!0,mi=!0),ae.id!==b&&(b=ae.id,qt=!0),Qn||C!==R){Ze.buffers.depth.getReversed()?(xe.copy(R.projectionMatrix),Tx(xe),wx(xe),Lt.setValue(j,"projectionMatrix",xe)):Lt.setValue(j,"projectionMatrix",R.projectionMatrix),Lt.setValue(j,"viewMatrix",R.matrixWorldInverse);const Vn=Lt.map.cameraPosition;Vn!==void 0&&Vn.setValue(j,Ie.setFromMatrixPosition(R.matrixWorld)),ht.logarithmicDepthBuffer&&Lt.setValue(j,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Lt.setValue(j,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,qt=!0,mi=!0)}if(X.isSkinnedMesh){Lt.setOptional(j,X,"bindMatrix"),Lt.setOptional(j,X,"bindMatrixInverse");const xn=X.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Lt.setValue(j,"boneTexture",xn.boneTexture,D))}X.isBatchedMesh&&(Lt.setOptional(j,X,"batchingTexture"),Lt.setValue(j,"batchingTexture",X._matricesTexture,D),Lt.setOptional(j,X,"batchingIdTexture"),Lt.setValue(j,"batchingIdTexture",X._indirectTexture,D),Lt.setOptional(j,X,"batchingColorTexture"),X._colorsTexture!==null&&Lt.setValue(j,"batchingColorTexture",X._colorsTexture,D));const Ri=oe.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&tt.update(X,oe,cn),(qt||Ye.receiveShadow!==X.receiveShadow)&&(Ye.receiveShadow=X.receiveShadow,Lt.setValue(j,"receiveShadow",X.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Hn.envMap.value=He,Hn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&V.environment!==null&&(Hn.envMapIntensity.value=V.environmentIntensity),qt&&(Lt.setValue(j,"toneMappingExposure",A.toneMappingExposure),Ye.needsLights&&la(Hn,mi),Ae&&ae.fog===!0&&Re.refreshFogUniforms(Hn,Ae),Re.refreshMaterialUniforms(Hn,ae,I,q,_.state.transmissionRenderTarget[R.id]),Wl.upload(j,oa(Ye),Hn,D)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Wl.upload(j,oa(Ye),Hn,D),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Lt.setValue(j,"center",X.center),Lt.setValue(j,"modelViewMatrix",X.modelViewMatrix),Lt.setValue(j,"normalMatrix",X.normalMatrix),Lt.setValue(j,"modelMatrix",X.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const xn=ae.uniformsGroups;for(let Vn=0,Tn=xn.length;Vn<Tn;Vn++){const ca=xn[Vn];H.update(ca,cn),H.bind(ca,cn)}}return cn}function la(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function sc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,V,oe){$e.get(R.texture).__webglTexture=V,$e.get(R.depthTexture).__webglTexture=oe;const ae=$e.get(R);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const oe=$e.get(R);oe.__webglFramebuffer=V,oe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,oe=0){G=R,k=V,F=oe;let ae=!0,X=null,Ae=!1,Me=!1;if(R){const He=$e.get(R);if(He.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(j.FRAMEBUFFER,null),ae=!1;else if(He.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(He.__hasExternalTextures)D.rebindTextures(R,$e.get(R.texture).__webglTexture,$e.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Xe=R.depthTexture;if(He.__boundDepthTexture!==Xe){if(Xe!==null&&$e.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const nt=R.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Me=!0);const rt=$e.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(rt[V])?X=rt[V][oe]:X=rt[V],Ae=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?X=$e.get(R).__webglMultisampledFramebuffer:Array.isArray(rt)?X=rt[oe]:X=rt,O.copy(R.viewport),re.copy(R.scissor),ee=R.scissorTest}else O.copy(L).multiplyScalar(I).floor(),re.copy(J).multiplyScalar(I).floor(),ee=we;if(Ze.bindFramebuffer(j.FRAMEBUFFER,X)&&ae&&Ze.drawBuffers(R,X),Ze.viewport(O),Ze.scissor(re),Ze.setScissorTest(ee),Ae){const He=$e.get(R.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+V,He.__webglTexture,oe)}else if(Me){const He=$e.get(R.texture),nt=V||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,He.__webglTexture,oe||0,nt)}b=-1},this.readRenderTargetPixels=function(R,V,oe,ae,X,Ae,Me){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=$e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(We=We[Me]),We){Ze.bindFramebuffer(j.FRAMEBUFFER,We);try{const He=R.texture,nt=He.format,rt=He.type;if(!ht.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-ae&&oe>=0&&oe<=R.height-X&&j.readPixels(V,oe,ae,X,st.convert(nt),st.convert(rt),Ae)}finally{const He=G!==null?$e.get(G).__webglFramebuffer:null;Ze.bindFramebuffer(j.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(R,V,oe,ae,X,Ae,Me){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=$e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(We=We[Me]),We){const He=R.texture,nt=He.format,rt=He.type;if(!ht.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-ae&&oe>=0&&oe<=R.height-X){Ze.bindFramebuffer(j.FRAMEBUFFER,We);const Xe=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Xe),j.bufferData(j.PIXEL_PACK_BUFFER,Ae.byteLength,j.STREAM_READ),j.readPixels(V,oe,ae,X,st.convert(nt),st.convert(rt),0);const _t=G!==null?$e.get(G).__webglFramebuffer:null;Ze.bindFramebuffer(j.FRAMEBUFFER,_t);const Et=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Ex(j,Et,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Xe),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Ae),j.deleteBuffer(Xe),j.deleteSync(Et),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,oe=0){R.isTexture!==!0&&(Yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);const ae=Math.pow(2,-oe),X=Math.floor(R.image.width*ae),Ae=Math.floor(R.image.height*ae),Me=V!==null?V.x:0,We=V!==null?V.y:0;D.setTexture2D(R,0),j.copyTexSubImage2D(j.TEXTURE_2D,oe,0,0,Me,We,X,Ae),Ze.unbindTexture()},this.copyTextureToTexture=function(R,V,oe=null,ae=null,X=0){R.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,R=arguments[1],V=arguments[2],X=arguments[3]||0,oe=null);let Ae,Me,We,He,nt,rt,Xe,_t,Et;const gt=R.isCompressedTexture?R.mipmaps[X]:R.image;oe!==null?(Ae=oe.max.x-oe.min.x,Me=oe.max.y-oe.min.y,We=oe.isBox3?oe.max.z-oe.min.z:1,He=oe.min.x,nt=oe.min.y,rt=oe.isBox3?oe.min.z:0):(Ae=gt.width,Me=gt.height,We=gt.depth||1,He=0,nt=0,rt=0),ae!==null?(Xe=ae.x,_t=ae.y,Et=ae.z):(Xe=0,_t=0,Et=0);const ln=st.convert(V.format),at=st.convert(V.type);let Ye;V.isData3DTexture?(D.setTexture3D(V,0),Ye=j.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(D.setTexture2DArray(V,0),Ye=j.TEXTURE_2D_ARRAY):(D.setTexture2D(V,0),Ye=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,V.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,V.unpackAlignment);const Jn=j.getParameter(j.UNPACK_ROW_LENGTH),St=j.getParameter(j.UNPACK_IMAGE_HEIGHT),cn=j.getParameter(j.UNPACK_SKIP_PIXELS),Qn=j.getParameter(j.UNPACK_SKIP_ROWS),qt=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,gt.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,gt.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,He),j.pixelStorei(j.UNPACK_SKIP_ROWS,nt),j.pixelStorei(j.UNPACK_SKIP_IMAGES,rt);const mi=R.isDataArrayTexture||R.isData3DTexture,Lt=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Hn=$e.get(R),Ri=$e.get(V),xn=$e.get(Hn.__renderTarget),Vn=$e.get(Ri.__renderTarget);Ze.bindFramebuffer(j.READ_FRAMEBUFFER,xn.__webglFramebuffer),Ze.bindFramebuffer(j.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Tn=0;Tn<We;Tn++)mi&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,$e.get(R).__webglTexture,X,rt+Tn),R.isDepthTexture?(Lt&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,$e.get(V).__webglTexture,X,Et+Tn),j.blitFramebuffer(He,nt,Ae,Me,Xe,_t,Ae,Me,j.DEPTH_BUFFER_BIT,j.NEAREST)):Lt?j.copyTexSubImage3D(Ye,X,Xe,_t,Et+Tn,He,nt,Ae,Me):j.copyTexSubImage2D(Ye,X,Xe,_t,Et+Tn,He,nt,Ae,Me);Ze.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Lt?R.isDataTexture||R.isData3DTexture?j.texSubImage3D(Ye,X,Xe,_t,Et,Ae,Me,We,ln,at,gt.data):V.isCompressedArrayTexture?j.compressedTexSubImage3D(Ye,X,Xe,_t,Et,Ae,Me,We,ln,gt.data):j.texSubImage3D(Ye,X,Xe,_t,Et,Ae,Me,We,ln,at,gt):R.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,X,Xe,_t,Ae,Me,ln,at,gt.data):R.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,X,Xe,_t,gt.width,gt.height,ln,gt.data):j.texSubImage2D(j.TEXTURE_2D,X,Xe,_t,Ae,Me,ln,at,gt);j.pixelStorei(j.UNPACK_ROW_LENGTH,Jn),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,St),j.pixelStorei(j.UNPACK_SKIP_PIXELS,cn),j.pixelStorei(j.UNPACK_SKIP_ROWS,Qn),j.pixelStorei(j.UNPACK_SKIP_IMAGES,qt),X===0&&V.generateMipmaps&&j.generateMipmap(Ye),Ze.unbindTexture()},this.copyTextureToTexture3D=function(R,V,oe=null,ae=null,X=0){return R.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ae=arguments[1]||null,R=arguments[2],V=arguments[3],X=arguments[4]||0),Yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,oe,ae,X)},this.initRenderTarget=function(R){$e.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Ze.unbindTexture()},this.resetState=function(){k=0,F=0,G=null,Ze.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}class IT extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let h=0,f=l-1,p;for(;h<=f;)if(o=Math.floor(h+(f-h)/2),p=r[o]-u,p<0)h=o+1;else if(p>0)f=o-1;else{f=o;break}if(o=f,r[o]===u)return o/(l-1);const g=r[o],y=r[o+1]-g,S=(u-g)/y;return(o+S)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),h=this.getPoint(l),f=t||(u.isVector2?new Ue:new Y);return f.copy(h).sub(u).normalize(),f}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new Y,o=[],l=[],u=[],h=new Y,f=new Ht;for(let S=0;S<=e;S++){const M=S/e;o[S]=this.getTangentAt(M,new Y)}l[0]=new Y,u[0]=new Y;let p=Number.MAX_VALUE;const g=Math.abs(o[0].x),x=Math.abs(o[0].y),y=Math.abs(o[0].z);g<=p&&(p=g,r.set(1,0,0)),x<=p&&(p=x,r.set(0,1,0)),y<=p&&r.set(0,0,1),h.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],h),u[0].crossVectors(o[0],l[0]);for(let S=1;S<=e;S++){if(l[S]=l[S-1].clone(),u[S]=u[S-1].clone(),h.crossVectors(o[S-1],o[S]),h.length()>Number.EPSILON){h.normalize();const M=Math.acos(an(o[S-1].dot(o[S]),-1,1));l[S].applyMatrix4(f.makeRotationAxis(h,M))}u[S].crossVectors(o[S],l[S])}if(t===!0){let S=Math.acos(an(l[0].dot(l[e]),-1,1));S/=e,o[0].dot(h.crossVectors(l[0],l[e]))>0&&(S=-S);for(let M=1;M<=e;M++)l[M].applyMatrix4(f.makeRotationAxis(o[M],S*M)),u[M].crossVectors(o[M],l[M])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Df extends wi{constructor(e=0,t=0,r=1,o=1,l=0,u=Math.PI*2,h=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=h,this.aRotation=f}getPoint(e,t=new Ue){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(u?l=0:l=o),this.aClockwise===!0&&!u&&(l===o?l=-o:l=l-o);const h=this.aStartAngle+e*l;let f=this.aX+this.xRadius*Math.cos(h),p=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const g=Math.cos(this.aRotation),x=Math.sin(this.aRotation),y=f-this.aX,S=p-this.aY;f=y*g-S*x+this.aX,p=y*x+S*g+this.aY}return r.set(f,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class FT extends Df{constructor(e,t,r,o,l,u){super(e,t,r,r,o,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function Nf(){let s=0,e=0,t=0,r=0;function o(l,u,h,f){s=l,e=h,t=-3*l+3*u-2*h-f,r=2*l-2*u+h+f}return{initCatmullRom:function(l,u,h,f,p){o(u,h,p*(h-l),p*(f-u))},initNonuniformCatmullRom:function(l,u,h,f,p,g,x){let y=(u-l)/p-(h-l)/(p+g)+(h-u)/g,S=(h-u)/g-(f-u)/(g+x)+(f-h)/x;y*=g,S*=g,o(u,h,y,S)},calc:function(l){const u=l*l,h=u*l;return s+e*l+t*u+r*h}}}const Dl=new Y,_h=new Nf,vh=new Nf,xh=new Nf;class OT extends wi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new Y){const r=t,o=this.points,l=o.length,u=(l-(this.closed?0:1))*e;let h=Math.floor(u),f=u-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/l)+1)*l:f===0&&h===l-1&&(h=l-2,f=1);let p,g;this.closed||h>0?p=o[(h-1)%l]:(Dl.subVectors(o[0],o[1]).add(o[0]),p=Dl);const x=o[h%l],y=o[(h+1)%l];if(this.closed||h+2<l?g=o[(h+2)%l]:(Dl.subVectors(o[l-1],o[l-2]).add(o[l-1]),g=Dl),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let M=Math.pow(p.distanceToSquared(x),S),T=Math.pow(x.distanceToSquared(y),S),v=Math.pow(y.distanceToSquared(g),S);T<1e-4&&(T=1),M<1e-4&&(M=T),v<1e-4&&(v=T),_h.initNonuniformCatmullRom(p.x,x.x,y.x,g.x,M,T,v),vh.initNonuniformCatmullRom(p.y,x.y,y.y,g.y,M,T,v),xh.initNonuniformCatmullRom(p.z,x.z,y.z,g.z,M,T,v)}else this.curveType==="catmullrom"&&(_h.initCatmullRom(p.x,x.x,y.x,g.x,this.tension),vh.initCatmullRom(p.y,x.y,y.y,g.y,this.tension),xh.initCatmullRom(p.z,x.z,y.z,g.z,this.tension));return r.set(_h.calc(f),vh.calc(f),xh.calc(f)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Y().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _g(s,e,t,r,o){const l=(r-e)*.5,u=(o-t)*.5,h=s*s,f=s*h;return(2*t-2*r+l+u)*f+(-3*t+3*r-2*l-u)*h+l*s+t}function kT(s,e){const t=1-s;return t*t*e}function BT(s,e){return 2*(1-s)*s*e}function zT(s,e){return s*s*e}function $o(s,e,t,r){return kT(s,e)+BT(s,t)+zT(s,r)}function HT(s,e){const t=1-s;return t*t*t*e}function VT(s,e){const t=1-s;return 3*t*t*s*e}function GT(s,e){return 3*(1-s)*s*s*e}function WT(s,e){return s*s*s*e}function Zo(s,e,t,r,o){return HT(s,e)+VT(s,t)+GT(s,r)+WT(s,o)}class __ extends wi{constructor(e=new Ue,t=new Ue,r=new Ue,o=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Ue){const r=t,o=this.v0,l=this.v1,u=this.v2,h=this.v3;return r.set(Zo(e,o.x,l.x,u.x,h.x),Zo(e,o.y,l.y,u.y,h.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class XT extends wi{constructor(e=new Y,t=new Y,r=new Y,o=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Y){const r=t,o=this.v0,l=this.v1,u=this.v2,h=this.v3;return r.set(Zo(e,o.x,l.x,u.x,h.x),Zo(e,o.y,l.y,u.y,h.y),Zo(e,o.z,l.z,u.z,h.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class v_ extends wi{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jT extends wi{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class x_ extends wi{constructor(e=new Ue,t=new Ue,r=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Ue){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set($o(e,o.x,l.x,u.x),$o(e,o.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class YT extends wi{constructor(e=new Y,t=new Y,r=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Y){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set($o(e,o.x,l.x,u.x),$o(e,o.y,l.y,u.y),$o(e,o.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class y_ extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){const r=t,o=this.points,l=(o.length-1)*e,u=Math.floor(l),h=l-u,f=o[u===0?u:u-1],p=o[u],g=o[u>o.length-2?o.length-1:u+1],x=o[u>o.length-3?o.length-1:u+2];return r.set(_g(h,f.x,p.x,g.x,x.x),_g(h,f.y,p.y,g.y,x.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Ue().fromArray(o))}return this}}var vg=Object.freeze({__proto__:null,ArcCurve:FT,CatmullRomCurve3:OT,CubicBezierCurve:__,CubicBezierCurve3:XT,EllipseCurve:Df,LineCurve:v_,LineCurve3:jT,QuadraticBezierCurve:x_,QuadraticBezierCurve3:YT,SplineCurve:y_});class qT extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vg[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=r){const u=o[l]-r,h=this.curves[l],f=h.getLength(),p=f===0?0:1-u/f;return h.getPointAt(p,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,l=this.curves;o<l.length;o++){const u=l[o],h=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,f=u.getPoints(h);for(let p=0;p<f.length;p++){const g=f[p];r&&r.equals(g)||(t.push(g),r=g)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new vg[o.type]().fromJSON(o))}return this}}class xg extends qT{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new v_(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const l=new x_(this.currentPoint.clone(),new Ue(e,t),new Ue(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,l,u){const h=new __(this.currentPoint.clone(),new Ue(e,t),new Ue(r,o),new Ue(l,u));return this.curves.push(h),this.currentPoint.set(l,u),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new y_(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,l,u){const h=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+h,t+f,r,o,l,u),this}absarc(e,t,r,o,l,u){return this.absellipse(e,t,r,r,o,l,u),this}ellipse(e,t,r,o,l,u,h,f){const p=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(e+p,t+g,r,o,l,u,h,f),this}absellipse(e,t,r,o,l,u,h,f){const p=new Df(e,t,r,o,l,u,h,f);if(this.curves.length>0){const x=p.getPoint(0);x.equals(this.currentPoint)||this.lineTo(x.x,x.y)}this.curves.push(p);const g=p.getPoint(1);return this.currentPoint.copy(g),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class S_ extends xg{constructor(e){super(e),this.uuid=oo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new xg().fromJSON(o))}return this}}const $T={triangulate:function(s,e,t=2){const r=e&&e.length,o=r?e[0]*t:s.length;let l=M_(s,0,o,t,!0);const u=[];if(!l||l.next===l.prev)return u;let h,f,p,g,x,y,S;if(r&&(l=e1(s,e,l,t)),s.length>80*t){h=p=s[0],f=g=s[1];for(let M=t;M<o;M+=t)x=s[M],y=s[M+1],x<h&&(h=x),y<f&&(f=y),x>p&&(p=x),y>g&&(g=y);S=Math.max(p-h,g-f),S=S!==0?32767/S:0}return Qo(l,u,t,h,f,S,0),u}};function M_(s,e,t,r,o){let l,u;if(o===h1(s,e,t,r)>0)for(l=e;l<t;l+=r)u=yg(l,s[l],s[l+1],u);else for(l=t-r;l>=e;l-=r)u=yg(l,s[l],s[l+1],u);return u&&rc(u,u.next)&&(ta(u),u=u.next),u}function ss(s,e){if(!s)return s;e||(e=s);let t=s,r;do if(r=!1,!t.steiner&&(rc(t,t.next)||zt(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Qo(s,e,t,r,o,l,u){if(!s)return;!u&&l&&s1(s,r,o,l);let h=s,f,p;for(;s.prev!==s.next;){if(f=s.prev,p=s.next,l?KT(s,r,o,l):ZT(s)){e.push(f.i/t|0),e.push(s.i/t|0),e.push(p.i/t|0),ta(s),s=p.next,h=p.next;continue}if(s=p,s===h){u?u===1?(s=JT(ss(s),e,t),Qo(s,e,t,r,o,l,2)):u===2&&QT(s,e,t,r,o,l):Qo(ss(s),e,t,r,o,l,1);break}}}function ZT(s){const e=s.prev,t=s,r=s.next;if(zt(e,t,r)>=0)return!1;const o=e.x,l=t.x,u=r.x,h=e.y,f=t.y,p=r.y,g=o<l?o<u?o:u:l<u?l:u,x=h<f?h<p?h:p:f<p?f:p,y=o>l?o>u?o:u:l>u?l:u,S=h>f?h>p?h:p:f>p?f:p;let M=r.next;for(;M!==e;){if(M.x>=g&&M.x<=y&&M.y>=x&&M.y<=S&&qs(o,h,l,f,u,p,M.x,M.y)&&zt(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function KT(s,e,t,r){const o=s.prev,l=s,u=s.next;if(zt(o,l,u)>=0)return!1;const h=o.x,f=l.x,p=u.x,g=o.y,x=l.y,y=u.y,S=h<f?h<p?h:p:f<p?f:p,M=g<x?g<y?g:y:x<y?x:y,T=h>f?h>p?h:p:f>p?f:p,v=g>x?g>y?g:y:x>y?x:y,_=pf(S,M,e,t,r),N=pf(T,v,e,t,r);let P=s.prevZ,A=s.nextZ;for(;P&&P.z>=_&&A&&A.z<=N;){if(P.x>=S&&P.x<=T&&P.y>=M&&P.y<=v&&P!==o&&P!==u&&qs(h,g,f,x,p,y,P.x,P.y)&&zt(P.prev,P,P.next)>=0||(P=P.prevZ,A.x>=S&&A.x<=T&&A.y>=M&&A.y<=v&&A!==o&&A!==u&&qs(h,g,f,x,p,y,A.x,A.y)&&zt(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;P&&P.z>=_;){if(P.x>=S&&P.x<=T&&P.y>=M&&P.y<=v&&P!==o&&P!==u&&qs(h,g,f,x,p,y,P.x,P.y)&&zt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;A&&A.z<=N;){if(A.x>=S&&A.x<=T&&A.y>=M&&A.y<=v&&A!==o&&A!==u&&qs(h,g,f,x,p,y,A.x,A.y)&&zt(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function JT(s,e,t){let r=s;do{const o=r.prev,l=r.next.next;!rc(o,l)&&E_(o,r,r.next,l)&&ea(o,l)&&ea(l,o)&&(e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),ta(r),ta(r.next),r=s=l),r=r.next}while(r!==s);return ss(r)}function QT(s,e,t,r,o,l){let u=s;do{let h=u.next.next;for(;h!==u.prev;){if(u.i!==h.i&&l1(u,h)){let f=T_(u,h);u=ss(u,u.next),f=ss(f,f.next),Qo(u,e,t,r,o,l,0),Qo(f,e,t,r,o,l,0);return}h=h.next}u=u.next}while(u!==s)}function e1(s,e,t,r){const o=[];let l,u,h,f,p;for(l=0,u=e.length;l<u;l++)h=e[l]*r,f=l<u-1?e[l+1]*r:s.length,p=M_(s,h,f,r,!1),p===p.next&&(p.steiner=!0),o.push(a1(p));for(o.sort(t1),l=0;l<o.length;l++)t=n1(o[l],t);return t}function t1(s,e){return s.x-e.x}function n1(s,e){const t=i1(s,e);if(!t)return e;const r=T_(t,s);return ss(r,r.next),ss(t,t.next)}function i1(s,e){let t=e,r=-1/0,o;const l=s.x,u=s.y;do{if(u<=t.y&&u>=t.next.y&&t.next.y!==t.y){const y=t.x+(u-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(y<=l&&y>r&&(r=y,o=t.x<t.next.x?t:t.next,y===l))return o}t=t.next}while(t!==e);if(!o)return null;const h=o,f=o.x,p=o.y;let g=1/0,x;t=o;do l>=t.x&&t.x>=f&&l!==t.x&&qs(u<p?l:r,u,f,p,u<p?r:l,u,t.x,t.y)&&(x=Math.abs(u-t.y)/(l-t.x),ea(t,s)&&(x<g||x===g&&(t.x>o.x||t.x===o.x&&r1(o,t)))&&(o=t,g=x)),t=t.next;while(t!==h);return o}function r1(s,e){return zt(s.prev,s,e.prev)<0&&zt(e.next,s,s.next)<0}function s1(s,e,t,r){let o=s;do o.z===0&&(o.z=pf(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,o1(o)}function o1(s){let e,t,r,o,l,u,h,f,p=1;do{for(t=s,s=null,l=null,u=0;t;){for(u++,r=t,h=0,e=0;e<p&&(h++,r=r.nextZ,!!r);e++);for(f=p;h>0||f>0&&r;)h!==0&&(f===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,h--):(o=r,r=r.nextZ,f--),l?l.nextZ=o:s=o,o.prevZ=l,l=o;t=r}l.nextZ=null,p*=2}while(u>1);return s}function pf(s,e,t,r,o){return s=(s-t)*o|0,e=(e-r)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function a1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function qs(s,e,t,r,o,l,u,h){return(o-u)*(e-h)>=(s-u)*(l-h)&&(s-u)*(r-h)>=(t-u)*(e-h)&&(t-u)*(l-h)>=(o-u)*(r-h)}function l1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!c1(s,e)&&(ea(s,e)&&ea(e,s)&&u1(s,e)&&(zt(s.prev,s,e.prev)||zt(s,e.prev,e))||rc(s,e)&&zt(s.prev,s,s.next)>0&&zt(e.prev,e,e.next)>0)}function zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function rc(s,e){return s.x===e.x&&s.y===e.y}function E_(s,e,t,r){const o=Ul(zt(s,e,t)),l=Ul(zt(s,e,r)),u=Ul(zt(t,r,s)),h=Ul(zt(t,r,e));return!!(o!==l&&u!==h||o===0&&Nl(s,t,e)||l===0&&Nl(s,r,e)||u===0&&Nl(t,s,r)||h===0&&Nl(t,e,r))}function Nl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ul(s){return s>0?1:s<0?-1:0}function c1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&E_(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ea(s,e){return zt(s.prev,s,s.next)<0?zt(s,e,s.next)>=0&&zt(s,s.prev,e)>=0:zt(s,e,s.prev)<0||zt(s,s.next,e)<0}function u1(s,e){let t=s,r=!1;const o=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==s);return r}function T_(s,e){const t=new mf(s.i,s.x,s.y),r=new mf(e.i,e.x,e.y),o=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=o,o.prev=t,r.next=t,t.prev=r,l.next=r,r.prev=l,r}function yg(s,e,t,r){const o=new mf(s,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function ta(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function mf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function h1(s,e,t,r){let o=0;for(let l=e,u=t-r;l<t;l+=r)o+=(s[u]-s[l])*(s[l+1]+s[u+1]),u=l;return o}class Ko{static area(e){const t=e.length;let r=0;for(let o=t-1,l=0;l<t;o=l++)r+=e[o].x*e[l].y-e[l].x*e[o].y;return r*.5}static isClockWise(e){return Ko.area(e)<0}static triangulateShape(e,t){const r=[],o=[],l=[];Sg(e),Mg(r,e);let u=e.length;t.forEach(Sg);for(let f=0;f<t.length;f++)o.push(u),u+=t[f].length,Mg(r,t[f]);const h=$T.triangulate(r,o);for(let f=0;f<h.length;f+=3)l.push(h.slice(f,f+3));return l}}function Sg(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Mg(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Uf extends Rr{constructor(e=new S_([new Ue(0,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const r=[],o=[],l=[],u=[];let h=0,f=0;if(Array.isArray(e)===!1)p(e);else for(let g=0;g<e.length;g++)p(e[g]),this.addGroup(h,f,g),h+=f,f=0;this.setIndex(r),this.setAttribute("position",new Ei(o,3)),this.setAttribute("normal",new Ei(l,3)),this.setAttribute("uv",new Ei(u,2));function p(g){const x=o.length/3,y=g.extractPoints(t);let S=y.shape;const M=y.holes;Ko.isClockWise(S)===!1&&(S=S.reverse());for(let v=0,_=M.length;v<_;v++){const N=M[v];Ko.isClockWise(N)===!0&&(M[v]=N.reverse())}const T=Ko.triangulateShape(S,M);for(let v=0,_=M.length;v<_;v++){const N=M[v];S=S.concat(N)}for(let v=0,_=S.length;v<_;v++){const N=S[v];o.push(N.x,N.y,0),l.push(0,0,1),u.push(N.x,N.y)}for(let v=0,_=T.length;v<_;v++){const N=T[v],P=N[0]+x,A=N[1]+x,$=N[2]+x;r.push(P,A,$),f+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return f1(t,e)}static fromJSON(e,t){const r=[];for(let o=0,l=e.shapes.length;o<l;o++){const u=t[e.shapes[o]];r.push(u)}return new Uf(r,e.curveSegments)}}function f1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,r=s.length;t<r;t++){const o=s[t];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e}class Eg extends ra{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zg,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class w_ extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const yh=new Ht,Tg=new Y,wg=new Y;class d1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pf,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tg),wg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wg),t.updateMatrixWorld(),yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class p1 extends d1{constructor(){super(new h_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ag extends w_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new p1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class m1 extends w_{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Cg{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(an(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class g1 extends os{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mf);const Rg={type:"change"},If={type:"start"},A_={type:"end"},Il=new t_,bg=new Mr,_1=Math.cos(70*Sx.DEG2RAD),Kt=new Y,Dn=2*Math.PI,Pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sh=1e-6;class v1 extends g1{constructor(e,t=null){super(e,t),this.state=Pt.NONE,this.enabled=!0,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$s.ROTATE,MIDDLE:$s.DOLLY,RIGHT:$s.PAN},this.touches={ONE:js.ROTATE,TWO:js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new rs,this._lastTargetPosition=new Y,this._quat=new rs().setFromUnitVectors(e.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cg,this._sphericalDelta=new Cg,this._scale=1,this._panOffset=new Y,this._rotateStart=new Ue,this._rotateEnd=new Ue,this._rotateDelta=new Ue,this._panStart=new Ue,this._panEnd=new Ue,this._panDelta=new Ue,this._dollyStart=new Ue,this._dollyEnd=new Ue,this._dollyDelta=new Ue,this._dollyDirection=new Y,this._mouse=new Ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=y1.bind(this),this._onPointerDown=x1.bind(this),this._onPointerUp=S1.bind(this),this._onContextMenu=R1.bind(this),this._onMouseWheel=T1.bind(this),this._onKeyDown=w1.bind(this),this._onTouchStart=A1.bind(this),this._onTouchMove=C1.bind(this),this._onMouseDown=M1.bind(this),this._onMouseMove=E1.bind(this),this._interceptControlDown=b1.bind(this),this._interceptControlUp=P1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rg),this.update(),this.state=Pt.NONE}update(e=null){const t=this.object.position;Kt.copy(t).sub(this.target),Kt.applyQuaternion(this._quat),this._spherical.setFromVector3(Kt),this.autoRotate&&this.state===Pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Dn:r>Math.PI&&(r-=Dn),o<-Math.PI?o+=Dn:o>Math.PI&&(o-=Dn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(Kt.setFromSpherical(this._spherical),Kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const h=Kt.length();u=this._clampDistance(h*this._scale);const f=h-u;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const h=new Y(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const p=new Y(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(h),this.object.updateMatrixWorld(),u=Kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Il.origin.copy(this.object.position),Il.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Il.direction))<_1?this.object.lookAt(this.target):(bg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Il.intersectPlane(bg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Sh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sh||this._lastTargetPosition.distanceToSquared(this.target)>Sh?(this.dispatchEvent(Rg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Dn/60*this.autoRotateSpeed*e:Dn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Kt.setFromMatrixColumn(t,0),Kt.multiplyScalar(-e),this._panOffset.add(Kt)}_panUp(e,t){this.screenSpacePanning===!0?Kt.setFromMatrixColumn(t,1):(Kt.setFromMatrixColumn(t,0),Kt.crossVectors(this.object.up,Kt)),Kt.multiplyScalar(e),this._panOffset.add(Kt)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;Kt.copy(o).sub(this.target);let l=Kt.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,h=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,h=(e.pageY+t.y)*.5;this._updateZoomParameters(u,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function x1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function y1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function S1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(A_),this.state=Pt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function M1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Pt.DOLLY;break;case $s.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Pt.ROTATE}break;case $s.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Pt.PAN}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(If)}function E1(s){switch(this.state){case Pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function T1(s){this.enabled===!1||this.enableZoom===!1||this.state!==Pt.NONE||(s.preventDefault(),this.dispatchEvent(If),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(A_))}function w1(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function A1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case js.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Pt.TOUCH_ROTATE;break;case js.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Pt.TOUCH_PAN;break;default:this.state=Pt.NONE}break;case 2:switch(this.touches.TWO){case js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Pt.TOUCH_DOLLY_PAN;break;case js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Pt.TOUCH_DOLLY_ROTATE;break;default:this.state=Pt.NONE}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(If)}function C1(s){switch(this._trackPointer(s),this.state){case Pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Pt.NONE}}function R1(s){this.enabled!==!1&&s.preventDefault()}function b1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function P1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ff={U:"#F5F5F0",R:"#D8322B",F:"#1FA45B",D:"#F3C70F",L:"#F58A1D",B:"#2562D6"},gf={U:"White",R:"Red",F:"Green",D:"Yellow",L:"Orange",B:"Blue"},_f={easy:"#1FA45B",intermediate:"#2562D6",hard:"#D8322B"},Mh=1.04,L1={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]};function D1(s,e){const t=s/2,r=new S_;return r.moveTo(-t+e,-t),r.lineTo(t-e,-t),r.quadraticCurveTo(t,-t,t,-t+e),r.lineTo(t,t-e),r.quadraticCurveTo(t,t,t-e,t),r.lineTo(-t+e,t),r.quadraticCurveTo(-t,t,-t,t-e),r.lineTo(-t,-t+e),r.quadraticCurveTo(-t,-t,-t+e,-t),new Uf(r,6)}const N1=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2,U1=qe.forwardRef(function({initialState:e},t){const r=qe.useRef(null),o=qe.useRef(null);return qe.useImperativeHandle(t,()=>({setState:l=>{var u;return(u=o.current)==null?void 0:u.setState(l)},playMove:(l,u)=>o.current?o.current.playMove(l,u):Promise.resolve(!1),resetView:()=>{var l;return(l=o.current)==null?void 0:l.resetView()},getState:()=>{var l;return(l=o.current)==null?void 0:l.getState()}}),[]),qe.useEffect(()=>{const l=r.current,u=new UT({antialias:!0,alpha:!0});u.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),l.appendChild(u.domElement),u.domElement.style.display="block",u.domElement.setAttribute("aria-label","3D Rubik's cube. Drag to rotate.");const h=new IT,f=new Kn(35,1,.1,100),p=new Y(1,.9,1.3).normalize();h.add(new m1(16777215,1.35));const g=new Ag(16777215,1.5);g.position.set(4,7,6),h.add(g);const x=new Ag(12571391,.55);x.position.set(-6,-2,-4),h.add(x);const y=new ts;h.add(y);const S=Object.fromEntries(Object.entries(Ff).map(([ie,te])=>[ie,new Eg({color:te,roughness:.42,metalness:0})])),M=new Eg({color:856349,roughness:.7}),T=new ao(1,1,1),v=D1(.86,.12),_=new Map;for(let ie=-1;ie<=1;ie++)for(let te=-1;te<=1;te++)for(let q=-1;q<=1;q++){if(ie===0&&te===0&&q===0)continue;const I=new ts;I.add(new fi(T,M)),I.position.set(ie*Mh,te*Mh,q*Mh),I.userData.home=new Y(ie,te,q),y.add(I),_.set(`${ie},${te},${q}`,I)}let N=e;const P=ui.map((ie,te)=>{const q=_.get(ie.pos.join(",")),I=new fi(v,S[N[te]]),le=new Y(...ie.normal);return I.quaternion.setFromUnitVectors(new Y(0,0,1),le),I.position.copy(le).multiplyScalar(.502),q.add(I),I}),A=()=>u.render(h,f),$=ie=>{N=ie;for(let te=0;te<54;te++)P[te].material=S[ie[te]];A()},k=new v1(f,u.domElement);k.enablePan=!1,k.enableZoom=!1,k.rotateSpeed=.9,k.addEventListener("change",A);let F=9.6;const G=()=>{const ie=l.clientWidth||1,te=l.clientHeight||1;u.setSize(ie,te),f.aspect=ie/te,f.updateProjectionMatrix(),F=9.6*Math.max(1,1/f.aspect);const q=f.position.lengthSq()>0?f.position.clone().normalize():p.clone();f.position.copy(q.multiplyScalar(F)),k.update(),A()},b=()=>{f.position.copy(p.clone().multiplyScalar(F)),f.lookAt(0,0,0),k.update(),A()};f.position.copy(p.clone().multiplyScalar(F));const C=new ResizeObserver(G);C.observe(l),G();const O=new ts;h.add(O);let re=null;const ee=ie=>{if(!re)return;const te=re;re=null,cancelAnimationFrame(te.raf),O.quaternion.identity(),te.layer.forEach(q=>y.add(q)),ie?$(jl(N,[te.move])):A(),te.resolve(ie)},he=(ie,te=420)=>new Promise(q=>{re&&ee(!1);const I=new Y(...L1[ie[0]]),le=ie.endsWith("2")?-Math.PI:ie.endsWith("'")?Math.PI/2:-Math.PI/2,ce=[..._.values()].filter(we=>we.userData.home.dot(I)===1);ce.forEach(we=>O.add(we));const L=performance.now();re={layer:ce,move:ie,resolve:q,raf:0};const J=we=>{if(!re)return;const K=te<=16?1:Math.min(1,(we-L)/te);O.quaternion.setFromAxisAngle(I,le*N1(K)),A(),K>=1?ee(!0):re.raf=requestAnimationFrame(J)};re.raf=requestAnimationFrame(J)});return o.current={setState:ie=>{ee(!1),$(ie)},playMove:he,resetView:b,getState:()=>N},A(),()=>{ee(!1),C.disconnect(),k.dispose(),u.dispose(),T.dispose(),v.dispose(),M.dispose(),Object.values(S).forEach(ie=>ie.dispose()),l.removeChild(u.domElement),o.current=null}},[]),W.jsx("div",{className:"cube-host",ref:r})}),I1={U:[4,1],L:[1,4],F:[4,4],R:[7,4],B:[10,4],D:[4,7]},F1={U:"Top",L:"Left",F:"Front",R:"Right",B:"Back",D:"Bottom"};function O1({value:s,onChange:e,disabled:t}){return W.jsx("div",{className:"palette",role:"radiogroup","aria-label":"Sticker colour",children:Yi.map(r=>W.jsx("button",{type:"button",role:"radio","aria-checked":s===r,"aria-label":gf[r],disabled:t,className:`swatch${s===r?" on":""}`,style:{"--c":Ff[r]},onClick:()=>e(r),children:W.jsx("span",{children:gf[r]})},r))})}function k1({state:s,onPaint:e,disabled:t}){return W.jsx("div",{className:"net",role:"group","aria-label":"Cube net: unfolded view of all six faces",children:Yi.map(r=>{const[o,l]=I1[r];return W.jsx("div",{className:"net-face",style:{gridColumn:`${o} / span 3`,gridRow:`${l} / span 3`},children:Array.from({length:9},(u,h)=>{const f=Yi.indexOf(r)*9+h,p=Dg.includes(f);return W.jsx("button",{type:"button",disabled:t||p,className:`sticker${p?" centre":""}`,style:{background:Ff[s[f]]},"aria-label":`${F1[r]} face, sticker ${h+1}, ${gf[s[f]]}${p?" (centre, fixed)":""}`,onClick:()=>e(f)},f)})},r)})})}const B1={U:"top",D:"bottom",F:"front",B:"back",L:"left",R:"right"};function z1(s){const e=B1[s[0]];return s.endsWith("2")?`Turn the ${e} face a half turn (180 degrees)`:s.endsWith("'")?`Turn the ${e} face a quarter turn counter-clockwise`:`Turn the ${e} face a quarter turn clockwise`}function $l(s){if(s<60)return`${s.toFixed(s<10?1:0)} s`;const e=Math.floor(s/60),t=Math.round(s-e*60);return t===0?`${e} min`:`${e} min ${t} s`}function C_(s){return s<1?`${Math.round((1-s)*100)}% faster than the average solver`:s>1?`${Math.round((s-1)*100)}% slower than the average solver`:"Same as the average solver"}const vf=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},H1=[{id:"easy",label:"Easy",method:"Beginner layer-by-layer",blurb:"Build the cube one layer at a time. The most moves, but every step is short and easy to follow."},{id:"intermediate",label:"Intermediate",method:"CFOP (cross, F2L, OLL, PLL)",blurb:"The method most speedcubers use. Fewer moves, with pairs of pieces solved together."},{id:"hard",label:"Hard",method:"Two-phase, near-optimal",blurb:"About 20 moves in two big steps. Nothing to memorise, but every turn has to be exact and quick."}];function V1({results:s,loading:e,onPick:t,onRetry:r}){return W.jsx("div",{className:"modes",children:H1.map(o=>{const l=s==null?void 0:s[o.id],u=l==null?void 0:l.data;return W.jsxs("article",{className:"mode",style:{"--mc":_f[o.id]},children:[W.jsxs("header",{children:[W.jsx("h3",{children:o.label}),W.jsx("p",{className:"method",children:o.method})]}),W.jsx("p",{className:"blurb",children:o.blurb}),e&&!l&&W.jsx("p",{className:"muted","aria-live":"polite",children:"Working out the solution"}),(l==null?void 0:l.error)&&W.jsx("p",{className:"error",role:"alert",children:l.error}),u&&W.jsxs(W.Fragment,{children:[W.jsxs("dl",{className:"stats",children:[W.jsxs("div",{children:[W.jsx("dt",{children:"Moves"}),W.jsx("dd",{children:u.moveCount})]}),W.jsxs("div",{children:[W.jsx("dt",{children:"Steps"}),W.jsx("dd",{children:u.steps.length})]}),W.jsxs("div",{children:[W.jsx("dt",{children:"Likely time"}),W.jsx("dd",{children:$l(u.estimate.seconds)})]})]}),W.jsxs("p",{className:"band",children:[W.jsxs("strong",{children:[u.estimate.band.label," pace."]})," ",C_(u.estimate.vsAverage),"."]}),W.jsxs("button",{type:"button",className:"btn solid",onClick:()=>t(o.id),children:["Solve in ",o.label.toLowerCase()," mode"]})]}),(l==null?void 0:l.error)&&W.jsx("button",{type:"button",className:"btn ghost",onClick:r,children:"Try again"})]},o.id)})})}const Fl=2,Eh=600,G1=["#1d6b55","#2f7f9a","#4d6bb0","#7f7fb8","#c9ccda"],W1=[3,10,30,60,180,300,600],Pg=18,X1=s=>s<60?`${s} s`:`${s/60} min`;function R_({bench:s,markers:e}){const t=qe.useRef(null),[r,o]=qe.useState(320);qe.useEffect(()=>{const v=t.current,_=new ResizeObserver(()=>o(Math.max(260,v.clientWidth)));return _.observe(v),o(Math.max(260,v.clientWidth)),()=>_.disconnect()},[]);const l=14,u=v=>l+(Math.log(Math.min(Math.max(v,Fl),Eh))-Math.log(Fl))/(Math.log(Eh)-Math.log(Fl))*(r-l*2),h=[Fl,10,30,60,300,Eh],f=["Expert","Advanced","Intermediate","Beginner","Over 5 min"],p=[{label:"World record",sec:s.records.single.sec,color:"#161c2d",kind:"record"},{label:"Average solver",sec:s.referenceAverageSec,color:"#161c2d",kind:"ref"},...e].sort((v,_)=>v.sec-_.sec),g=[],x=p.map(v=>{const _=u(v.sec),N=v.kind==="record"?` ${v.sec} s`:v.kind==="mode"||v.kind==="you"?` ${$l(v.sec)}`:"",P=`${v.label}${N}`,A=P.length*6.7+6,$=_<A/2+4?"start":_>r-A/2-4?"end":"middle";let k;$==="start"?k=Math.max(_-6,2):$==="end"?k=Math.min(_+6,r-2)-A:k=_-A/2;const F=k+A,G=O=>g.some(re=>re.level===O&&k<re.right+6&&F>re.left-6),b=O=>g.some(re=>re.level>O?re.px>k-4&&re.px<F+4:re.level<O?_>re.left-4&&_<re.right+4:!1);let C=-1;for(let O=0;O<6&&C<0;O++)!G(O)&&!b(O)&&(C=O);if(C<0)for(C=0;G(C);)C+=1;return g.push({level:C,left:k,right:F,px:_}),{...v,px:_,text:P,anchor:$,level:C,tx:$==="start"?k:$==="end"?F:_}}),y=Math.max(...x.map(v=>v.level)),S=24,M=30+y*Pg,T=M+S+26;return W.jsx("div",{className:"ruler",ref:t,children:W.jsxs("svg",{width:r,height:T,role:"img","aria-label":"Time ruler comparing your estimated solve times with the average solver and the world record",children:[h.slice(0,-1).map((v,_)=>W.jsxs("g",{children:[W.jsx("rect",{x:u(v),y:M,width:Math.max(0,u(h[_+1])-u(v)),height:S,fill:G1[_]}),u(h[_+1])-u(v)>62&&W.jsx("text",{x:(u(v)+u(h[_+1]))/2,y:M+16,textAnchor:"middle",className:"ruler-band",fill:_===4?"#3b4157":"#fff",children:f[_]})]},f[_])),W1.map(v=>W.jsxs("g",{children:[W.jsx("line",{x1:u(v),x2:u(v),y1:M+S,y2:M+S+5,stroke:"#6a7189"}),W.jsx("text",{x:u(v),y:M+S+18,textAnchor:"middle",className:"ruler-tick",children:X1(v)})]},v)),x.map(v=>{const _=M-12-v.level*Pg,N=v.kind==="ref"||v.kind==="record";return W.jsxs("g",{children:[W.jsx("line",{x1:v.px,x2:v.px,y1:_+4,y2:M,stroke:v.color,strokeWidth:N?1.25:2,strokeDasharray:N?"3 3":void 0}),!N&&W.jsx("circle",{cx:v.px,cy:M,r:"5.5",fill:v.color,stroke:"#fff",strokeWidth:"2"}),W.jsx("text",{x:v.tx,y:_,textAnchor:v.anchor,className:"ruler-label",fill:v.color,children:v.text})]},`${v.label}-${v.sec}`)})]})})}const Xs=({d:s,children:e})=>W.jsx("svg",{viewBox:"0 0 24 24",width:"22",height:"22","aria-hidden":"true",fill:"currentColor",children:s?W.jsx("path",{d:s}):e}),j1="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z",Y1="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z";function q1({player:s,onResetView:e}){const{index:t,total:r,playing:o,toggle:l,stepMove:u,nextStep:h,prevStep:f,goto:p}=s,g=r?t/r*100:0;return W.jsxs("div",{className:"transport",children:[W.jsx("div",{className:"progress",role:"progressbar","aria-valuemin":0,"aria-valuemax":r,"aria-valuenow":t,"aria-label":"Solution progress",children:W.jsx("i",{style:{width:`${g}%`}})}),W.jsxs("div",{className:"transport-row",children:[W.jsx("button",{type:"button",className:"tbtn","aria-label":"Restart",onClick:()=>p(0),disabled:t===0,children:W.jsx(Xs,{children:W.jsx("path",{d:"M6 5h2v14H6zM9.5 12 19 5.5v13z"})})}),W.jsx("button",{type:"button",className:"tbtn","aria-label":"Previous step",onClick:f,disabled:t===0,children:W.jsx(Xs,{children:W.jsx("path",{d:"M5 6h2v12H5zM20 6v12l-9-6zM12 6v12l-9-6z",transform:"translate(1 0)"})})}),W.jsx("button",{type:"button",className:"tbtn","aria-label":"Back one move",onClick:()=>u(-1),disabled:t===0,children:W.jsx(Xs,{children:W.jsx("path",{d:"M15.5 5.5v13L6 12z"})})}),W.jsx("button",{type:"button",className:"tbtn play","aria-label":o?"Pause":"Play",onClick:l,children:W.jsx(Xs,{d:o?Y1:j1})}),W.jsx("button",{type:"button",className:"tbtn","aria-label":"Forward one move",onClick:()=>u(1),disabled:t>=r,children:W.jsx(Xs,{children:W.jsx("path",{d:"M8.5 5.5v13L18 12z"})})}),W.jsx("button",{type:"button",className:"tbtn","aria-label":"Next step",onClick:h,disabled:t>=r,children:W.jsx(Xs,{children:W.jsx("path",{d:"M17 6h2v12h-2zM4 6l9 6-9 6zM12 6l9 6-9 6z",transform:"translate(-1 0)"})})})]}),W.jsxs("div",{className:"transport-meta",children:[W.jsxs("span",{className:"count",children:["Move ",Math.min(t+(t<r?1:0),r)," of ",r]}),W.jsx("button",{type:"button",className:"link",onClick:e,children:"Reset view"})]})]})}function $1({player:s,algorithms:e}){var T;const{currentStep:t,stepIndex:r,steps:o,bounds:l,index:u,done:h,nextMove:f,pauseEachStep:p,setPauseEachStep:g,goto:x,speed:y,setSpeed:S}=s;if(h)return W.jsxs("section",{className:"done","aria-live":"polite",children:[W.jsx("h2",{children:"Cube solved"}),W.jsx("p",{children:"All six faces are one colour. Scramble again, or time yourself doing the same solve without the simulation."}),W.jsx("button",{type:"button",className:"btn ghost",onClick:()=>x(0),children:"Watch it again"})]});if(!t)return null;const M=l[r];return W.jsxs("section",{className:"current","aria-live":"polite",children:[W.jsxs("p",{className:"crumb",children:[t.group.replace(/^\d+\.\s*/,""),", step ",r+1," of ",o.length]}),W.jsx("h2",{children:t.title}),W.jsx("p",{className:"lede",children:t.description}),f&&W.jsxs("div",{className:"next-move",children:[W.jsx("div",{className:"big","aria-hidden":"true",children:f}),W.jsxs("div",{children:[W.jsx("p",{className:"what",children:z1(f)}),W.jsx("p",{className:"hint",children:"Clockwise and counter-clockwise are as you look straight at that face."})]})]}),W.jsx("ol",{className:"chips","aria-label":"Moves in this step",children:t.moves.map((v,_)=>{const N=M.start+_,P=N<u?"done":N===u?"now":"todo";return W.jsx("li",{children:W.jsx("button",{type:"button",className:`chip ${P}`,onClick:()=>x(N),"aria-current":P==="now"?"step":void 0,children:v})},N)})}),((T=t.algorithms)==null?void 0:T.length)>0&&W.jsxs("p",{className:"algs",children:["Uses ",t.algorithms.map((v,_)=>W.jsxs("span",{children:[_>0?", ":"",W.jsx("strong",{children:v})]},v)),e.length>0&&" (full list below)"]}),W.jsxs("div",{className:"controls-row",children:[W.jsxs("label",{className:"check",children:[W.jsx("input",{type:"checkbox",checked:p,onChange:v=>g(v.target.checked)}),W.jsx("span",{children:"Pause after each step"})]}),W.jsxs("label",{className:"speed",children:[W.jsx("span",{children:"Animation speed"}),W.jsx("input",{type:"range",min:"0.5",max:"3",step:"0.25",value:y,onChange:v=>S(Number(v.target.value))})]})]})]})}function Z1({player:s}){const{steps:e,stepIndex:t,gotoStep:r,done:o}=s;let l="";return W.jsxs("section",{className:"steps","aria-label":"All steps",children:[W.jsx("h3",{children:"All steps"}),W.jsx("ol",{children:e.map((u,h)=>{const f=u.group!==l;l=u.group;const p=o||h<t?"done":h===t?"now":"todo";return W.jsxs("li",{className:p,children:[f&&W.jsx("p",{className:"group",children:u.group.replace(/^\d+\.\s*/,"")}),W.jsxs("button",{type:"button",onClick:()=>r(h),"aria-current":p==="now"?"step":void 0,children:[W.jsx("span",{className:"dot","aria-hidden":"true"}),W.jsx("span",{className:"t",children:u.title}),W.jsxs("span",{className:"n",children:[u.moves.length," ",u.moves.length===1?"move":"moves"]})]})]},u.id)})})]})}const K1="";async function Ol(s,e){let t;try{t=await fetch(K1+s,e?{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)}:void 0)}catch{throw new Error("Cannot reach the solver service. Start the backend (npm start inside /backend) and try again.")}const r=await t.json().catch(()=>({}));if(!t.ok){const o=new Error(r.error||"Request failed");throw o.details=r.details,o}return r}const Xl={benchmarks:()=>Ol("/api/benchmarks"),scramble:s=>Ol("/api/scramble",{preset:s}),solve:(s,e)=>Ol("/api/solve",{state:s,mode:e}),compare:s=>Ol("/api/compare",{seconds:s})},J1={referenceAverageSec:180,bands:[{id:"expert",label:"Expert",minSec:0,maxSec:10},{id:"advanced",label:"Advanced",minSec:10,maxSec:30},{id:"intermediate",label:"Intermediate",minSec:30,maxSec:60},{id:"beginner",label:"Beginner / average solver",minSec:60,maxSec:300}],records:{single:{sec:2.51,holder:"Xuanyi Geng",date:"Oct 2026"},average:{sec:3.51,holder:"Yiheng Wang",date:"Jun 2026"}},sources:[]},b_="cubewise.best",Th=()=>{try{return JSON.parse(localStorage.getItem(b_))||{}}catch{return{}}},Q1=s=>{try{localStorage.setItem(b_,JSON.stringify(s))}catch{}};function ew({mode:s,onResult:e}){const[t,r]=qe.useState(!1),[o,l]=qe.useState(0),[u,h]=qe.useState(null),[f,p]=qe.useState(""),[g,x]=qe.useState(()=>Th()[s]),y=qe.useRef(0),S=qe.useRef(0);qe.useEffect(()=>{x(Th()[s])},[s]),qe.useEffect(()=>()=>cancelAnimationFrame(S.current),[]);const M=()=>{l((performance.now()-y.current)/1e3),S.current=requestAnimationFrame(M)},T=()=>{h(null),p(""),e(null),y.current=performance.now(),r(!0),S.current=requestAnimationFrame(M)},v=async()=>{cancelAnimationFrame(S.current);const _=(performance.now()-y.current)/1e3;l(_),r(!1);try{const N=await Xl.compare(_);h(N),e(_);const P=Th();(!P[s]||_<P[s])&&(P[s]=_,Q1(P),x(_))}catch(N){p(N.message)}};return W.jsxs("section",{className:"timer","aria-label":"Time your own solve",children:[W.jsx("h3",{children:"Time your own solve"}),W.jsx("p",{className:"muted",children:"Solve your physical cube with the steps above, then see where your time lands."}),W.jsxs("div",{className:"timer-row",children:[W.jsx("output",{className:"clock","aria-live":"off",children:$l(o)}),t?W.jsx("button",{type:"button",className:"btn solid",onClick:v,children:"Stop"}):W.jsx("button",{type:"button",className:"btn solid",onClick:T,children:u?"Try again":"Start timer"})]}),u&&W.jsxs("p",{className:"verdict","aria-live":"polite",children:[W.jsxs("strong",{children:[u.band.label,"."]})," ",C_(u.vsAverage),", and ",u.vsWorldRecordSingle,"x the world record single."]}),g&&W.jsxs("p",{className:"muted",children:["Your best in this mode: ",$l(g)]}),f&&W.jsx("p",{className:"error",role:"alert",children:f})]})}const tw=s=>new Promise(e=>{setTimeout(e,s)});function nw(s,e,t){const r=qe.useMemo(()=>(e==null?void 0:e.moves)||[],[e]),o=qe.useMemo(()=>(e==null?void 0:e.steps)||[],[e]),l=r.length,u=qe.useMemo(()=>{let q=0;return o.map(I=>{const le={start:q,end:q+I.moves.length};return q=le.end,le})},[o]),[h,f]=qe.useState(0),[p,g]=qe.useState(!1),[x,y]=qe.useState(1),[S,M]=qe.useState(!0),T=qe.useRef(0),v=qe.useRef(!1),_=qe.useRef(0),N=qe.useRef(1),P=qe.useRef(!0),A=qe.useRef(u);A.current=u;const $=qe.useCallback(()=>{v.current=!1,_.current+=1,g(!1)},[]),k=()=>vf()?1:520/N.current,F=qe.useCallback(q=>{var le;$();const I=Math.max(0,Math.min(l,q));T.current=I,f(I),(le=s.current)==null||le.setState(jl(t,r.slice(0,I)))},[$,l,t,r,s]);qe.useEffect(()=>{var q;e&&($(),T.current=0,f(0),(q=s.current)==null||q.setState(t))},[e]),qe.useEffect(()=>$,[$]);const G=qe.useCallback(async()=>{if(!l)return;T.current>=l&&F(0),v.current=!0;const q=++_.current;for(g(!0);v.current&&_.current===q&&T.current<l;){const I=T.current;if(!await s.current.playMove(r[I],k())||_.current!==q)return;if(T.current=I+1,f(I+1),P.current&&A.current.some(ce=>ce.end===I+1)&&I+1<l)break;await tw(vf()?0:140/N.current)}_.current===q&&(v.current=!1,g(!1))},[l,F,r,s]),b=qe.useCallback(()=>{v.current?$():G()},[G,$]),C=qe.useCallback(async q=>{$();const I=T.current,le=++_.current;q>0&&I<l?await s.current.playMove(r[I],k())&&_.current===le&&(T.current=I+1,f(I+1)):q<0&&I>0&&await s.current.playMove(T0(r[I-1]),k())&&_.current===le&&(T.current=I-1,f(I-1))},[$,l,r,s]),O=qe.useMemo(()=>u.findIndex(I=>h>=I.start&&h<I.end),[u,h]),re=qe.useCallback(()=>{const q=A.current.findIndex(I=>T.current>=I.start&&T.current<I.end);q>=0&&F(A.current[q].end)},[F]),ee=qe.useCallback(()=>{const q=A.current.findIndex(le=>T.current>=le.start&&T.current<le.end),I=q>=0?A.current[q]:A.current[A.current.length-1];I&&(T.current>I.start?F(I.start):q>0?F(A.current[q-1].start):F(0))},[F]),he=qe.useCallback(q=>{var I;return F(((I=A.current[q])==null?void 0:I.start)??0)},[F]),ie=q=>{N.current=q,y(q)},te=q=>{P.current=q,M(q)};return{ready:!!e,moves:r,steps:o,bounds:u,total:l,index:h,playing:p,speed:x,pauseEachStep:S,stepIndex:O,done:l>0&&h>=l,currentStep:O>=0?o[O]:null,nextMove:h<l?r[h]:null,toggle:b,stop:$,goto:F,gotoStep:he,nextStep:re,prevStep:ee,stepMove:C,setSpeed:ie,setPauseEachStep:te}}const Lg={easy:"Easy",intermediate:"Intermediate",hard:"Hard"},iw=[{id:"setup",label:"Your cube",short:"Cube"},{id:"difficulty",label:"Difficulty",short:"Level"},{id:"solve",label:"Follow along",short:"Solve"}],rw=()=>W.jsx("svg",{viewBox:"0 0 24 24",width:"26",height:"26","aria-hidden":"true",children:["#F5F5F0","#D8322B","#1FA45B","#F3C70F","#F58A1D","#2562D6","#1FA45B","#D8322B","#2562D6"].map((s,e)=>W.jsx("rect",{x:e%3*8,y:Math.floor(e/3)*8,width:"7",height:"7",rx:"1.6",fill:s},e))});function sw(){var ce;const s=qe.useRef(null),[e,t]=qe.useState(J1),[r,o]=qe.useState("setup"),[l]=qe.useState(()=>jl(Zr,vm(14))),[u,h]=qe.useState(l),[f,p]=qe.useState("U"),[g,x]=qe.useState(!1),[y,S]=qe.useState(""),[M,T]=qe.useState(null),[v,_]=qe.useState(!1),[N,P]=qe.useState(null),[A,$]=qe.useState(null),k=qe.useRef(u),F=qe.useMemo(()=>D0(u),[u]),G=u===Zr,b=N?(ce=M==null?void 0:M[N])==null?void 0:ce.data:null,C=nw(s,b,M==null?void 0:M.for);qe.useEffect(()=>{Xl.benchmarks().then(t).catch(()=>{})},[]);const O=(L,{sync:J=!0}={})=>{var we;k.current=L,h(L),T(null),P(null),$(null),J&&((we=s.current)==null||we.setState(L))},re=L=>{g||O(u.slice(0,L)+f+u.slice(L+1))},ee=async L=>{if(g)return;x(!0),S("");let J;try{({moves:J}=await Xl.scramble(L))}catch{J=vm(L==="light"?6:L==="full"?22:14),S("The solver service is offline, so a local scramble was used.")}const we=s.current;we.setState(Zr);const K=vf()?1:110;for(const fe of J)await we.playMove(fe,K);O(jl(Zr,J)),x(!1)},he=async()=>{const L=k.current;_(!0),T(null);const J=await Promise.all(["easy","intermediate","hard"].map(we=>Xl.solve(L,we).then(K=>[we,{data:K}]).catch(K=>[we,{error:K.message}])));k.current===L&&(T({for:L,...Object.fromEntries(J)}),_(!1))},ie=L=>{var J;g||(o(L),L==="difficulty"&&!M&&!v&&he(),L!=="solve"&&(C.stop(),(J=s.current)==null||J.setState(u)))},te=L=>{P(L),o("solve")},q=F.ok&&!G&&!g,I=!!b,le=qe.useMemo(()=>{const L=[];return M&&["easy","intermediate","hard"].forEach(J=>{var K;const we=(K=M[J])==null?void 0:K.data;we&&L.push({label:Lg[J],sec:we.estimate.seconds,color:_f[J],kind:"mode"})}),A&&L.push({label:"You",sec:A,color:"#161c2d",kind:"you"}),L},[M,A]);return W.jsxs("div",{className:"app",children:[W.jsxs("header",{className:"top",children:[W.jsxs("div",{className:"brand",children:[W.jsx(rw,{}),W.jsx("span",{children:"Cubewise"})]}),W.jsx("nav",{className:"tabs","aria-label":"Steps",children:iw.map((L,J)=>{const we=L.id==="setup"||L.id==="difficulty"&&q||L.id==="solve"&&I;return W.jsxs("button",{type:"button",className:`tab${r===L.id?" on":""}`,"aria-current":r===L.id?"step":void 0,disabled:!we,onClick:()=>ie(L.id),children:[W.jsx("span",{className:"num","aria-hidden":"true",children:J+1}),W.jsx("span",{className:"lbl-long",children:L.label}),W.jsx("span",{className:"lbl-short",children:L.short})]},L.id)})})]}),W.jsxs("main",{className:"layout",children:[W.jsxs("div",{className:"stage","aria-label":"Cube simulation",children:[W.jsx(U1,{ref:s,initialState:l}),r==="solve"&&C.ready&&W.jsx(q1,{player:C,onResetView:()=>{var L;return(L=s.current)==null?void 0:L.resetView()}}),r!=="solve"&&W.jsx("button",{type:"button",className:"stage-btn",onClick:()=>{var L;return(L=s.current)==null?void 0:L.resetView()},children:"Reset view"}),W.jsx("p",{className:"drag-hint",children:"Drag the cube to look around"})]}),W.jsxs("div",{className:"panel",children:[r==="setup"&&W.jsxs("section",{className:"pane","aria-labelledby":"h-setup",children:[W.jsx("h1",{id:"h-setup",children:"Enter your cube"}),W.jsx("p",{className:"lede",children:"Hold your cube with the white centre on top and the green centre facing you. Pick a colour, then tap stickers on the net until it matches your cube. Centres can't change."}),W.jsx(O1,{value:f,onChange:p,disabled:g}),W.jsx(k1,{state:u,onPaint:re,disabled:g}),!F.ok&&W.jsx("ul",{className:"problems",role:"alert",children:F.errors.map(L=>W.jsx("li",{children:L.message},L.message))}),F.ok&&G&&W.jsx("p",{className:"note",children:"This cube is already solved. Scramble it, or paint your own cube, to continue."}),y&&W.jsx("p",{className:"note",children:y}),W.jsxs("div",{className:"row",children:[W.jsx("button",{type:"button",className:"btn ghost",disabled:g,onClick:()=>ee("light"),children:"Light scramble"}),W.jsx("button",{type:"button",className:"btn ghost",disabled:g,onClick:()=>ee("medium"),children:"Medium scramble"}),W.jsx("button",{type:"button",className:"btn ghost",disabled:g,onClick:()=>ee("full"),children:"Full scramble"}),W.jsx("button",{type:"button",className:"btn ghost",disabled:g,onClick:()=>O(Zr),children:"Reset to solved"})]}),W.jsx("button",{type:"button",className:"btn solid wide",disabled:!q,onClick:()=>ie("difficulty"),children:"Choose a difficulty"})]}),r==="difficulty"&&W.jsxs("section",{className:"pane","aria-labelledby":"h-diff",children:[W.jsx("h1",{id:"h-diff",children:"How hard do you want it?"}),W.jsxs("p",{className:"lede",children:["Each mode solves your exact cube. Times are estimates for a person following the steps, measured against the average solver, who takes about ",Math.round(e.referenceAverageSec/60)," minutes."]}),W.jsx(V1,{results:M,loading:v,onPick:te,onRetry:he}),W.jsx("h3",{className:"sub",children:"Where each mode lands"}),W.jsx(R_,{bench:e,markers:le}),W.jsxs("p",{className:"fine",children:["Estimate = moves at a realistic turning speed plus time to read each step. Average and band figures come from published speedcubing guides; the world record single is ",e.records.single.sec," s (",e.records.single.holder,")."]}),W.jsx("button",{type:"button",className:"btn ghost",onClick:()=>ie("setup"),children:"Back to your cube"})]}),r==="solve"&&b&&W.jsxs("section",{className:"pane","aria-label":"Solution",children:[W.jsxs("p",{className:"mode-tag",style:{"--mc":_f[N]},children:[W.jsx("i",{"aria-hidden":"true"}),Lg[N]," mode, ",b.method]}),W.jsx($1,{player:C,algorithms:b.algorithms}),W.jsx(Z1,{player:C}),b.algorithms.length>0&&W.jsxs("details",{className:"algs-box",children:[W.jsx("summary",{children:"Algorithms used in this solution"}),W.jsx("ul",{children:b.algorithms.map(L=>W.jsxs("li",{children:[W.jsx("span",{children:L.name}),W.jsx("code",{children:L.moves})]},L.name))})]}),W.jsx(ow,{bench:e,markers:le}),W.jsx(ew,{mode:N,onResult:$}),W.jsxs("div",{className:"row",children:[W.jsx("button",{type:"button",className:"btn ghost",onClick:()=>ie("difficulty"),children:"Change difficulty"}),W.jsx("button",{type:"button",className:"btn ghost",onClick:()=>ie("setup"),children:"New cube"})]})]})]})]})]})}function ow({bench:s,markers:e}){return W.jsxs("section",{className:"ruler-block",children:[W.jsx("h3",{children:"Your pace against the benchmarks"}),W.jsx(R_,{bench:s,markers:e})]})}v0.createRoot(document.getElementById("root")).render(W.jsx(f0.StrictMode,{children:W.jsx(sw,{})}));
