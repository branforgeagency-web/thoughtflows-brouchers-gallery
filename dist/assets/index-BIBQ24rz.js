function uf(s,f){for(var u=0;u<f.length;u++){const v=f[u];if(typeof v!="string"&&!Array.isArray(v)){for(const x in v)if(x!=="default"&&!(x in s)){const y=Object.getOwnPropertyDescriptor(v,x);y&&Object.defineProperty(s,x,y.get?y:{enumerable:!0,get:()=>v[x]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const f=document.createElement("link").relList;if(f&&f.supports&&f.supports("modulepreload"))return;for(const x of document.querySelectorAll('link[rel="modulepreload"]'))v(x);new MutationObserver(x=>{for(const y of x)if(y.type==="childList")for(const C of y.addedNodes)C.tagName==="LINK"&&C.rel==="modulepreload"&&v(C)}).observe(document,{childList:!0,subtree:!0});function u(x){const y={};return x.integrity&&(y.integrity=x.integrity),x.referrerPolicy&&(y.referrerPolicy=x.referrerPolicy),x.crossOrigin==="use-credentials"?y.credentials="include":x.crossOrigin==="anonymous"?y.credentials="omit":y.credentials="same-origin",y}function v(x){if(x.ep)return;x.ep=!0;const y=u(x);fetch(x.href,y)}})();function tc(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var zi={exports:{}},Sr={},Mi={exports:{}},Y={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ju;function cf(){if(ju)return Y;ju=1;var s=Symbol.for("react.element"),f=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),v=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),y=Symbol.for("react.provider"),C=Symbol.for("react.context"),b=Symbol.for("react.forward_ref"),T=Symbol.for("react.suspense"),D=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),_=Symbol.iterator;function V(p){return p===null||typeof p!="object"?null:(p=_&&p[_]||p["@@iterator"],typeof p=="function"?p:null)}var ee={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},J=Object.assign,U={};function I(p,S,K){this.props=p,this.context=S,this.refs=U,this.updater=K||ee}I.prototype.isReactComponent={},I.prototype.setState=function(p,S){if(typeof p!="object"&&typeof p!="function"&&p!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,p,S,"setState")},I.prototype.forceUpdate=function(p){this.updater.enqueueForceUpdate(this,p,"forceUpdate")};function re(){}re.prototype=I.prototype;function le(p,S,K){this.props=p,this.context=S,this.refs=U,this.updater=K||ee}var pe=le.prototype=new re;pe.constructor=le,J(pe,I.prototype),pe.isPureReactComponent=!0;var ge=Array.isArray,_e=Object.prototype.hasOwnProperty,Ne={current:null},Be={key:!0,ref:!0,__self:!0,__source:!0};function Xe(p,S,K){var Q,q={},X=null,oe=null;if(S!=null)for(Q in S.ref!==void 0&&(oe=S.ref),S.key!==void 0&&(X=""+S.key),S)_e.call(S,Q)&&!Be.hasOwnProperty(Q)&&(q[Q]=S[Q]);var ne=arguments.length-2;if(ne===1)q.children=K;else if(1<ne){for(var ue=Array(ne),We=0;We<ne;We++)ue[We]=arguments[We+2];q.children=ue}if(p&&p.defaultProps)for(Q in ne=p.defaultProps,ne)q[Q]===void 0&&(q[Q]=ne[Q]);return{$$typeof:s,type:p,key:X,ref:oe,props:q,_owner:Ne.current}}function In(p,S){return{$$typeof:s,type:p.type,key:S,ref:p.ref,props:p.props,_owner:p._owner}}function wn(p){return typeof p=="object"&&p!==null&&p.$$typeof===s}function qn(p){var S={"=":"=0",":":"=2"};return"$"+p.replace(/[=:]/g,function(K){return S[K]})}var pn=/\/+/g;function Ve(p,S){return typeof p=="object"&&p!==null&&p.key!=null?qn(""+p.key):S.toString(36)}function ln(p,S,K,Q,q){var X=typeof p;(X==="undefined"||X==="boolean")&&(p=null);var oe=!1;if(p===null)oe=!0;else switch(X){case"string":case"number":oe=!0;break;case"object":switch(p.$$typeof){case s:case f:oe=!0}}if(oe)return oe=p,q=q(oe),p=Q===""?"."+Ve(oe,0):Q,ge(q)?(K="",p!=null&&(K=p.replace(pn,"$&/")+"/"),ln(q,S,K,"",function(We){return We})):q!=null&&(wn(q)&&(q=In(q,K+(!q.key||oe&&oe.key===q.key?"":(""+q.key).replace(pn,"$&/")+"/")+p)),S.push(q)),1;if(oe=0,Q=Q===""?".":Q+":",ge(p))for(var ne=0;ne<p.length;ne++){X=p[ne];var ue=Q+Ve(X,ne);oe+=ln(X,S,K,ue,q)}else if(ue=V(p),typeof ue=="function")for(p=ue.call(p),ne=0;!(X=p.next()).done;)X=X.value,ue=Q+Ve(X,ne++),oe+=ln(X,S,K,ue,q);else if(X==="object")throw S=String(p),Error("Objects are not valid as a React child (found: "+(S==="[object Object]"?"object with keys {"+Object.keys(p).join(", ")+"}":S)+"). If you meant to render a collection of children, use an array instead.");return oe}function mn(p,S,K){if(p==null)return p;var Q=[],q=0;return ln(p,Q,"","",function(X){return S.call(K,X,q++)}),Q}function De(p){if(p._status===-1){var S=p._result;S=S(),S.then(function(K){(p._status===0||p._status===-1)&&(p._status=1,p._result=K)},function(K){(p._status===0||p._status===-1)&&(p._status=2,p._result=K)}),p._status===-1&&(p._status=0,p._result=S)}if(p._status===1)return p._result.default;throw p._result}var me={current:null},P={transition:null},H={ReactCurrentDispatcher:me,ReactCurrentBatchConfig:P,ReactCurrentOwner:Ne};function z(){throw Error("act(...) is not supported in production builds of React.")}return Y.Children={map:mn,forEach:function(p,S,K){mn(p,function(){S.apply(this,arguments)},K)},count:function(p){var S=0;return mn(p,function(){S++}),S},toArray:function(p){return mn(p,function(S){return S})||[]},only:function(p){if(!wn(p))throw Error("React.Children.only expected to receive a single React element child.");return p}},Y.Component=I,Y.Fragment=u,Y.Profiler=x,Y.PureComponent=le,Y.StrictMode=v,Y.Suspense=T,Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=H,Y.act=z,Y.cloneElement=function(p,S,K){if(p==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+p+".");var Q=J({},p.props),q=p.key,X=p.ref,oe=p._owner;if(S!=null){if(S.ref!==void 0&&(X=S.ref,oe=Ne.current),S.key!==void 0&&(q=""+S.key),p.type&&p.type.defaultProps)var ne=p.type.defaultProps;for(ue in S)_e.call(S,ue)&&!Be.hasOwnProperty(ue)&&(Q[ue]=S[ue]===void 0&&ne!==void 0?ne[ue]:S[ue])}var ue=arguments.length-2;if(ue===1)Q.children=K;else if(1<ue){ne=Array(ue);for(var We=0;We<ue;We++)ne[We]=arguments[We+2];Q.children=ne}return{$$typeof:s,type:p.type,key:q,ref:X,props:Q,_owner:oe}},Y.createContext=function(p){return p={$$typeof:C,_currentValue:p,_currentValue2:p,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},p.Provider={$$typeof:y,_context:p},p.Consumer=p},Y.createElement=Xe,Y.createFactory=function(p){var S=Xe.bind(null,p);return S.type=p,S},Y.createRef=function(){return{current:null}},Y.forwardRef=function(p){return{$$typeof:b,render:p}},Y.isValidElement=wn,Y.lazy=function(p){return{$$typeof:j,_payload:{_status:-1,_result:p},_init:De}},Y.memo=function(p,S){return{$$typeof:D,type:p,compare:S===void 0?null:S}},Y.startTransition=function(p){var S=P.transition;P.transition={};try{p()}finally{P.transition=S}},Y.unstable_act=z,Y.useCallback=function(p,S){return me.current.useCallback(p,S)},Y.useContext=function(p){return me.current.useContext(p)},Y.useDebugValue=function(){},Y.useDeferredValue=function(p){return me.current.useDeferredValue(p)},Y.useEffect=function(p,S){return me.current.useEffect(p,S)},Y.useId=function(){return me.current.useId()},Y.useImperativeHandle=function(p,S,K){return me.current.useImperativeHandle(p,S,K)},Y.useInsertionEffect=function(p,S){return me.current.useInsertionEffect(p,S)},Y.useLayoutEffect=function(p,S){return me.current.useLayoutEffect(p,S)},Y.useMemo=function(p,S){return me.current.useMemo(p,S)},Y.useReducer=function(p,S,K){return me.current.useReducer(p,S,K)},Y.useRef=function(p){return me.current.useRef(p)},Y.useState=function(p){return me.current.useState(p)},Y.useSyncExternalStore=function(p,S,K){return me.current.useSyncExternalStore(p,S,K)},Y.useTransition=function(){return me.current.useTransition()},Y.version="18.3.1",Y}var Ou;function Fi(){return Ou||(Ou=1,Mi.exports=cf()),Mi.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fu;function df(){if(Fu)return Sr;Fu=1;var s=Fi(),f=Symbol.for("react.element"),u=Symbol.for("react.fragment"),v=Object.prototype.hasOwnProperty,x=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,y={key:!0,ref:!0,__self:!0,__source:!0};function C(b,T,D){var j,_={},V=null,ee=null;D!==void 0&&(V=""+D),T.key!==void 0&&(V=""+T.key),T.ref!==void 0&&(ee=T.ref);for(j in T)v.call(T,j)&&!y.hasOwnProperty(j)&&(_[j]=T[j]);if(b&&b.defaultProps)for(j in T=b.defaultProps,T)_[j]===void 0&&(_[j]=T[j]);return{$$typeof:f,type:b,key:V,ref:ee,props:_,_owner:x.current}}return Sr.Fragment=u,Sr.jsx=C,Sr.jsxs=C,Sr}var Hu;function ff(){return Hu||(Hu=1,zi.exports=df()),zi.exports}var qe=ff(),W=Fi();const pf=tc(W),mf=uf({__proto__:null,default:pf},[W]);var Ml={},Bi={exports:{}},$e={},Di={exports:{}},Ai={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $u;function hf(){return $u||($u=1,(function(s){function f(P,H){var z=P.length;P.push(H);e:for(;0<z;){var p=z-1>>>1,S=P[p];if(0<x(S,H))P[p]=H,P[z]=S,z=p;else break e}}function u(P){return P.length===0?null:P[0]}function v(P){if(P.length===0)return null;var H=P[0],z=P.pop();if(z!==H){P[0]=z;e:for(var p=0,S=P.length,K=S>>>1;p<K;){var Q=2*(p+1)-1,q=P[Q],X=Q+1,oe=P[X];if(0>x(q,z))X<S&&0>x(oe,q)?(P[p]=oe,P[X]=z,p=X):(P[p]=q,P[Q]=z,p=Q);else if(X<S&&0>x(oe,z))P[p]=oe,P[X]=z,p=X;else break e}}return H}function x(P,H){var z=P.sortIndex-H.sortIndex;return z!==0?z:P.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var y=performance;s.unstable_now=function(){return y.now()}}else{var C=Date,b=C.now();s.unstable_now=function(){return C.now()-b}}var T=[],D=[],j=1,_=null,V=3,ee=!1,J=!1,U=!1,I=typeof setTimeout=="function"?setTimeout:null,re=typeof clearTimeout=="function"?clearTimeout:null,le=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function pe(P){for(var H=u(D);H!==null;){if(H.callback===null)v(D);else if(H.startTime<=P)v(D),H.sortIndex=H.expirationTime,f(T,H);else break;H=u(D)}}function ge(P){if(U=!1,pe(P),!J)if(u(T)!==null)J=!0,De(_e);else{var H=u(D);H!==null&&me(ge,H.startTime-P)}}function _e(P,H){J=!1,U&&(U=!1,re(Xe),Xe=-1),ee=!0;var z=V;try{for(pe(H),_=u(T);_!==null&&(!(_.expirationTime>H)||P&&!qn());){var p=_.callback;if(typeof p=="function"){_.callback=null,V=_.priorityLevel;var S=p(_.expirationTime<=H);H=s.unstable_now(),typeof S=="function"?_.callback=S:_===u(T)&&v(T),pe(H)}else v(T);_=u(T)}if(_!==null)var K=!0;else{var Q=u(D);Q!==null&&me(ge,Q.startTime-H),K=!1}return K}finally{_=null,V=z,ee=!1}}var Ne=!1,Be=null,Xe=-1,In=5,wn=-1;function qn(){return!(s.unstable_now()-wn<In)}function pn(){if(Be!==null){var P=s.unstable_now();wn=P;var H=!0;try{H=Be(!0,P)}finally{H?Ve():(Ne=!1,Be=null)}}else Ne=!1}var Ve;if(typeof le=="function")Ve=function(){le(pn)};else if(typeof MessageChannel<"u"){var ln=new MessageChannel,mn=ln.port2;ln.port1.onmessage=pn,Ve=function(){mn.postMessage(null)}}else Ve=function(){I(pn,0)};function De(P){Be=P,Ne||(Ne=!0,Ve())}function me(P,H){Xe=I(function(){P(s.unstable_now())},H)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(P){P.callback=null},s.unstable_continueExecution=function(){J||ee||(J=!0,De(_e))},s.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):In=0<P?Math.floor(1e3/P):5},s.unstable_getCurrentPriorityLevel=function(){return V},s.unstable_getFirstCallbackNode=function(){return u(T)},s.unstable_next=function(P){switch(V){case 1:case 2:case 3:var H=3;break;default:H=V}var z=V;V=H;try{return P()}finally{V=z}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(P,H){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var z=V;V=P;try{return H()}finally{V=z}},s.unstable_scheduleCallback=function(P,H,z){var p=s.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?p+z:p):z=p,P){case 1:var S=-1;break;case 2:S=250;break;case 5:S=1073741823;break;case 4:S=1e4;break;default:S=5e3}return S=z+S,P={id:j++,callback:H,priorityLevel:P,startTime:z,expirationTime:S,sortIndex:-1},z>p?(P.sortIndex=z,f(D,P),u(T)===null&&P===u(D)&&(U?(re(Xe),Xe=-1):U=!0,me(ge,z-p))):(P.sortIndex=S,f(T,P),J||ee||(J=!0,De(_e))),P},s.unstable_shouldYield=qn,s.unstable_wrapCallback=function(P){var H=V;return function(){var z=V;V=H;try{return P.apply(this,arguments)}finally{V=z}}}})(Ai)),Ai}var Uu;function gf(){return Uu||(Uu=1,Di.exports=hf()),Di.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vu;function vf(){if(Vu)return $e;Vu=1;var s=Fi(),f=gf();function u(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var v=new Set,x={};function y(e,n){C(e,n),C(e+"Capture",n)}function C(e,n){for(x[e]=n,e=0;e<n.length;e++)v.add(n[e])}var b=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),T=Object.prototype.hasOwnProperty,D=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,j={},_={};function V(e){return T.call(_,e)?!0:T.call(j,e)?!1:D.test(e)?_[e]=!0:(j[e]=!0,!1)}function ee(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function J(e,n,t,r){if(n===null||typeof n>"u"||ee(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function U(e,n,t,r,l,o,i){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=o,this.removeEmptyString=i}var I={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){I[e]=new U(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];I[n]=new U(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){I[e]=new U(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){I[e]=new U(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){I[e]=new U(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){I[e]=new U(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){I[e]=new U(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){I[e]=new U(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){I[e]=new U(e,5,!1,e.toLowerCase(),null,!1,!1)});var re=/[\-:]([a-z])/g;function le(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(re,le);I[n]=new U(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(re,le);I[n]=new U(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(re,le);I[n]=new U(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){I[e]=new U(e,1,!1,e.toLowerCase(),null,!1,!1)}),I.xlinkHref=new U("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){I[e]=new U(e,1,!1,e.toLowerCase(),null,!0,!0)});function pe(e,n,t,r){var l=I.hasOwnProperty(n)?I[n]:null;(l!==null?l.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(J(n,t,l,r)&&(t=null),r||l===null?V(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):l.mustUseProperty?e[l.propertyName]=t===null?l.type===3?!1:"":t:(n=l.attributeName,r=l.attributeNamespace,t===null?e.removeAttribute(n):(l=l.type,t=l===3||l===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var ge=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,_e=Symbol.for("react.element"),Ne=Symbol.for("react.portal"),Be=Symbol.for("react.fragment"),Xe=Symbol.for("react.strict_mode"),In=Symbol.for("react.profiler"),wn=Symbol.for("react.provider"),qn=Symbol.for("react.context"),pn=Symbol.for("react.forward_ref"),Ve=Symbol.for("react.suspense"),ln=Symbol.for("react.suspense_list"),mn=Symbol.for("react.memo"),De=Symbol.for("react.lazy"),me=Symbol.for("react.offscreen"),P=Symbol.iterator;function H(e){return e===null||typeof e!="object"?null:(e=P&&e[P]||e["@@iterator"],typeof e=="function"?e:null)}var z=Object.assign,p;function S(e){if(p===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);p=n&&n[1]||""}return`
`+p+e}var K=!1;function Q(e,n){if(!e||K)return"";K=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(g){var r=g}Reflect.construct(e,[],n)}else{try{n.call()}catch(g){r=g}e.call(n.prototype)}else{try{throw Error()}catch(g){r=g}e()}}catch(g){if(g&&r&&typeof g.stack=="string"){for(var l=g.stack.split(`
`),o=r.stack.split(`
`),i=l.length-1,a=o.length-1;1<=i&&0<=a&&l[i]!==o[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==o[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==o[a]){var c=`
`+l[i].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=i&&0<=a);break}}}finally{K=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?S(e):""}function q(e){switch(e.tag){case 5:return S(e.type);case 16:return S("Lazy");case 13:return S("Suspense");case 19:return S("SuspenseList");case 0:case 2:case 15:return e=Q(e.type,!1),e;case 11:return e=Q(e.type.render,!1),e;case 1:return e=Q(e.type,!0),e;default:return""}}function X(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Be:return"Fragment";case Ne:return"Portal";case In:return"Profiler";case Xe:return"StrictMode";case Ve:return"Suspense";case ln:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case qn:return(e.displayName||"Context")+".Consumer";case wn:return(e._context.displayName||"Context")+".Provider";case pn:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case mn:return n=e.displayName||null,n!==null?n:X(e.type)||"Memo";case De:n=e._payload,e=e._init;try{return X(e(n))}catch{}}return null}function oe(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return X(n);case 8:return n===Xe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ne(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ue(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function We(e){var n=ue(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var l=t.get,o=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Er(e){e._valueTracker||(e._valueTracker=We(e))}function Vi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ue(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Tr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ol(e,n){var t=n.checked;return z({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Wi(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=ne(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Ki(e,n){n=n.checked,n!=null&&pe(e,"checked",n,!1)}function Fl(e,n){Ki(e,n);var t=ne(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Hl(e,n.type,t):n.hasOwnProperty("defaultValue")&&Hl(e,n.type,ne(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Yi(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Hl(e,n,t){(n!=="number"||Tr(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Dt=Array.isArray;function ct(e,n,t,r){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&r&&(e[t].defaultSelected=!0)}else{for(t=""+ne(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function $l(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(u(91));return z({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Qi(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(u(92));if(Dt(t)){if(1<t.length)throw Error(u(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:ne(t)}}function Gi(e,n){var t=ne(n.value),r=ne(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function qi(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Xi(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ul(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Xi(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Lr,Zi=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,l){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,l)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Lr=Lr||document.createElement("div"),Lr.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Lr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function At(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var jt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},fc=["Webkit","ms","Moz","O"];Object.keys(jt).forEach(function(e){fc.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),jt[n]=jt[e]})});function Ji(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||jt.hasOwnProperty(e)&&jt[e]?(""+n).trim():n+"px"}function ea(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,l=Ji(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,l):e[t]=l}}var pc=z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Vl(e,n){if(n){if(pc[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(u(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(u(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(u(61))}if(n.style!=null&&typeof n.style!="object")throw Error(u(62))}}function Wl(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kl=null;function Yl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ql=null,dt=null,ft=null;function na(e){if(e=ir(e)){if(typeof Ql!="function")throw Error(u(280));var n=e.stateNode;n&&(n=Gr(n),Ql(e.stateNode,e.type,n))}}function ta(e){dt?ft?ft.push(e):ft=[e]:dt=e}function ra(){if(dt){var e=dt,n=ft;if(ft=dt=null,na(e),n)for(e=0;e<n.length;e++)na(n[e])}}function la(e,n){return e(n)}function oa(){}var Gl=!1;function ia(e,n,t){if(Gl)return e(n,t);Gl=!0;try{return la(e,n,t)}finally{Gl=!1,(dt!==null||ft!==null)&&(oa(),ra())}}function Ot(e,n){var t=e.stateNode;if(t===null)return null;var r=Gr(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(u(231,n,typeof t));return t}var ql=!1;if(b)try{var Ft={};Object.defineProperty(Ft,"passive",{get:function(){ql=!0}}),window.addEventListener("test",Ft,Ft),window.removeEventListener("test",Ft,Ft)}catch{ql=!1}function mc(e,n,t,r,l,o,i,a,c){var g=Array.prototype.slice.call(arguments,3);try{n.apply(t,g)}catch(k){this.onError(k)}}var Ht=!1,br=null,Pr=!1,Xl=null,hc={onError:function(e){Ht=!0,br=e}};function gc(e,n,t,r,l,o,i,a,c){Ht=!1,br=null,mc.apply(hc,arguments)}function vc(e,n,t,r,l,o,i,a,c){if(gc.apply(this,arguments),Ht){if(Ht){var g=br;Ht=!1,br=null}else throw Error(u(198));Pr||(Pr=!0,Xl=g)}}function Xn(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function aa(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function sa(e){if(Xn(e)!==e)throw Error(u(188))}function yc(e){var n=e.alternate;if(!n){if(n=Xn(e),n===null)throw Error(u(188));return n!==e?null:e}for(var t=e,r=n;;){var l=t.return;if(l===null)break;var o=l.alternate;if(o===null){if(r=l.return,r!==null){t=r;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===t)return sa(l),e;if(o===r)return sa(l),n;o=o.sibling}throw Error(u(188))}if(t.return!==r.return)t=l,r=o;else{for(var i=!1,a=l.child;a;){if(a===t){i=!0,t=l,r=o;break}if(a===r){i=!0,r=l,t=o;break}a=a.sibling}if(!i){for(a=o.child;a;){if(a===t){i=!0,t=o,r=l;break}if(a===r){i=!0,r=o,t=l;break}a=a.sibling}if(!i)throw Error(u(189))}}if(t.alternate!==r)throw Error(u(190))}if(t.tag!==3)throw Error(u(188));return t.stateNode.current===t?e:n}function ua(e){return e=yc(e),e!==null?ca(e):null}function ca(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=ca(e);if(n!==null)return n;e=e.sibling}return null}var da=f.unstable_scheduleCallback,fa=f.unstable_cancelCallback,xc=f.unstable_shouldYield,wc=f.unstable_requestPaint,ve=f.unstable_now,Sc=f.unstable_getCurrentPriorityLevel,Zl=f.unstable_ImmediatePriority,pa=f.unstable_UserBlockingPriority,Ir=f.unstable_NormalPriority,kc=f.unstable_LowPriority,ma=f.unstable_IdlePriority,Rr=null,hn=null;function Cc(e){if(hn&&typeof hn.onCommitFiberRoot=="function")try{hn.onCommitFiberRoot(Rr,e,void 0,(e.current.flags&128)===128)}catch{}}var on=Math.clz32?Math.clz32:Lc,Ec=Math.log,Tc=Math.LN2;function Lc(e){return e>>>=0,e===0?32:31-(Ec(e)/Tc|0)|0}var _r=64,Nr=4194304;function $t(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function zr(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,l=e.suspendedLanes,o=e.pingedLanes,i=t&268435455;if(i!==0){var a=i&~l;a!==0?r=$t(a):(o&=i,o!==0&&(r=$t(o)))}else i=t&~l,i!==0?r=$t(i):o!==0&&(r=$t(o));if(r===0)return 0;if(n!==0&&n!==r&&(n&l)===0&&(l=r&-r,o=n&-n,l>=o||l===16&&(o&4194240)!==0))return n;if((r&4)!==0&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-on(n),l=1<<t,r|=e[t],n&=~l;return r}function bc(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pc(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-on(o),a=1<<i,c=l[i];c===-1?((a&t)===0||(a&r)!==0)&&(l[i]=bc(a,n)):c<=n&&(e.expiredLanes|=a),o&=~a}}function Jl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ha(){var e=_r;return _r<<=1,(_r&4194240)===0&&(_r=64),e}function eo(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Ut(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-on(n),e[n]=t}function Ic(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var l=31-on(t),o=1<<l;n[l]=0,r[l]=-1,e[l]=-1,t&=~o}}function no(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-on(t),l=1<<r;l&n|e[r]&n&&(e[r]|=n),t&=~l}}var te=0;function ga(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var va,to,ya,xa,wa,ro=!1,Mr=[],Rn=null,_n=null,Nn=null,Vt=new Map,Wt=new Map,zn=[],Rc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Sa(e,n){switch(e){case"focusin":case"focusout":Rn=null;break;case"dragenter":case"dragleave":_n=null;break;case"mouseover":case"mouseout":Nn=null;break;case"pointerover":case"pointerout":Vt.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wt.delete(n.pointerId)}}function Kt(e,n,t,r,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:o,targetContainers:[l]},n!==null&&(n=ir(n),n!==null&&to(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function _c(e,n,t,r,l){switch(n){case"focusin":return Rn=Kt(Rn,e,n,t,r,l),!0;case"dragenter":return _n=Kt(_n,e,n,t,r,l),!0;case"mouseover":return Nn=Kt(Nn,e,n,t,r,l),!0;case"pointerover":var o=l.pointerId;return Vt.set(o,Kt(Vt.get(o)||null,e,n,t,r,l)),!0;case"gotpointercapture":return o=l.pointerId,Wt.set(o,Kt(Wt.get(o)||null,e,n,t,r,l)),!0}return!1}function ka(e){var n=Zn(e.target);if(n!==null){var t=Xn(n);if(t!==null){if(n=t.tag,n===13){if(n=aa(t),n!==null){e.blockedOn=n,wa(e.priority,function(){ya(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Br(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=oo(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Kl=r,t.target.dispatchEvent(r),Kl=null}else return n=ir(t),n!==null&&to(n),e.blockedOn=t,!1;n.shift()}return!0}function Ca(e,n,t){Br(e)&&t.delete(n)}function Nc(){ro=!1,Rn!==null&&Br(Rn)&&(Rn=null),_n!==null&&Br(_n)&&(_n=null),Nn!==null&&Br(Nn)&&(Nn=null),Vt.forEach(Ca),Wt.forEach(Ca)}function Yt(e,n){e.blockedOn===n&&(e.blockedOn=null,ro||(ro=!0,f.unstable_scheduleCallback(f.unstable_NormalPriority,Nc)))}function Qt(e){function n(l){return Yt(l,e)}if(0<Mr.length){Yt(Mr[0],e);for(var t=1;t<Mr.length;t++){var r=Mr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Rn!==null&&Yt(Rn,e),_n!==null&&Yt(_n,e),Nn!==null&&Yt(Nn,e),Vt.forEach(n),Wt.forEach(n),t=0;t<zn.length;t++)r=zn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<zn.length&&(t=zn[0],t.blockedOn===null);)ka(t),t.blockedOn===null&&zn.shift()}var pt=ge.ReactCurrentBatchConfig,Dr=!0;function zc(e,n,t,r){var l=te,o=pt.transition;pt.transition=null;try{te=1,lo(e,n,t,r)}finally{te=l,pt.transition=o}}function Mc(e,n,t,r){var l=te,o=pt.transition;pt.transition=null;try{te=4,lo(e,n,t,r)}finally{te=l,pt.transition=o}}function lo(e,n,t,r){if(Dr){var l=oo(e,n,t,r);if(l===null)Co(e,n,r,Ar,t),Sa(e,r);else if(_c(l,e,n,t,r))r.stopPropagation();else if(Sa(e,r),n&4&&-1<Rc.indexOf(e)){for(;l!==null;){var o=ir(l);if(o!==null&&va(o),o=oo(e,n,t,r),o===null&&Co(e,n,r,Ar,t),o===l)break;l=o}l!==null&&r.stopPropagation()}else Co(e,n,r,null,t)}}var Ar=null;function oo(e,n,t,r){if(Ar=null,e=Yl(r),e=Zn(e),e!==null)if(n=Xn(e),n===null)e=null;else if(t=n.tag,t===13){if(e=aa(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Ar=e,null}function Ea(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Sc()){case Zl:return 1;case pa:return 4;case Ir:case kc:return 16;case ma:return 536870912;default:return 16}default:return 16}}var Mn=null,io=null,jr=null;function Ta(){if(jr)return jr;var e,n=io,t=n.length,r,l="value"in Mn?Mn.value:Mn.textContent,o=l.length;for(e=0;e<t&&n[e]===l[e];e++);var i=t-e;for(r=1;r<=i&&n[t-r]===l[o-r];r++);return jr=l.slice(e,1<r?1-r:void 0)}function Or(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Fr(){return!0}function La(){return!1}function Ke(e){function n(t,r,l,o,i){this._reactName=t,this._targetInst=l,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(t=e[a],this[a]=t?t(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Fr:La,this.isPropagationStopped=La,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Fr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Fr)},persist:function(){},isPersistent:Fr}),n}var mt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ao=Ke(mt),Gt=z({},mt,{view:0,detail:0}),Bc=Ke(Gt),so,uo,qt,Hr=z({},Gt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==qt&&(qt&&e.type==="mousemove"?(so=e.screenX-qt.screenX,uo=e.screenY-qt.screenY):uo=so=0,qt=e),so)},movementY:function(e){return"movementY"in e?e.movementY:uo}}),ba=Ke(Hr),Dc=z({},Hr,{dataTransfer:0}),Ac=Ke(Dc),jc=z({},Gt,{relatedTarget:0}),co=Ke(jc),Oc=z({},mt,{animationName:0,elapsedTime:0,pseudoElement:0}),Fc=Ke(Oc),Hc=z({},mt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),$c=Ke(Hc),Uc=z({},mt,{data:0}),Pa=Ke(Uc),Vc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Kc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yc(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Kc[e])?!!n[e]:!1}function fo(){return Yc}var Qc=z({},Gt,{key:function(e){if(e.key){var n=Vc[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Or(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Wc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fo,charCode:function(e){return e.type==="keypress"?Or(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Or(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Gc=Ke(Qc),qc=z({},Hr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ia=Ke(qc),Xc=z({},Gt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fo}),Zc=Ke(Xc),Jc=z({},mt,{propertyName:0,elapsedTime:0,pseudoElement:0}),ed=Ke(Jc),nd=z({},Hr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),td=Ke(nd),rd=[9,13,27,32],po=b&&"CompositionEvent"in window,Xt=null;b&&"documentMode"in document&&(Xt=document.documentMode);var ld=b&&"TextEvent"in window&&!Xt,Ra=b&&(!po||Xt&&8<Xt&&11>=Xt),_a=" ",Na=!1;function za(e,n){switch(e){case"keyup":return rd.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ma(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ht=!1;function od(e,n){switch(e){case"compositionend":return Ma(n);case"keypress":return n.which!==32?null:(Na=!0,_a);case"textInput":return e=n.data,e===_a&&Na?null:e;default:return null}}function id(e,n){if(ht)return e==="compositionend"||!po&&za(e,n)?(e=Ta(),jr=io=Mn=null,ht=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ra&&n.locale!=="ko"?null:n.data;default:return null}}var ad={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ba(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!ad[e.type]:n==="textarea"}function Da(e,n,t,r){ta(r),n=Kr(n,"onChange"),0<n.length&&(t=new ao("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Zt=null,Jt=null;function sd(e){es(e,0)}function $r(e){var n=wt(e);if(Vi(n))return e}function ud(e,n){if(e==="change")return n}var Aa=!1;if(b){var mo;if(b){var ho="oninput"in document;if(!ho){var ja=document.createElement("div");ja.setAttribute("oninput","return;"),ho=typeof ja.oninput=="function"}mo=ho}else mo=!1;Aa=mo&&(!document.documentMode||9<document.documentMode)}function Oa(){Zt&&(Zt.detachEvent("onpropertychange",Fa),Jt=Zt=null)}function Fa(e){if(e.propertyName==="value"&&$r(Jt)){var n=[];Da(n,Jt,e,Yl(e)),ia(sd,n)}}function cd(e,n,t){e==="focusin"?(Oa(),Zt=n,Jt=t,Zt.attachEvent("onpropertychange",Fa)):e==="focusout"&&Oa()}function dd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return $r(Jt)}function fd(e,n){if(e==="click")return $r(n)}function pd(e,n){if(e==="input"||e==="change")return $r(n)}function md(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var an=typeof Object.is=="function"?Object.is:md;function er(e,n){if(an(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var l=t[r];if(!T.call(n,l)||!an(e[l],n[l]))return!1}return!0}function Ha(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $a(e,n){var t=Ha(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Ha(t)}}function Ua(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Ua(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Va(){for(var e=window,n=Tr();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Tr(e.document)}return n}function go(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function hd(e){var n=Va(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Ua(t.ownerDocument.documentElement,t)){if(r!==null&&go(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=t.textContent.length,o=Math.min(r.start,l);r=r.end===void 0?o:Math.min(r.end,l),!e.extend&&o>r&&(l=r,r=o,o=l),l=$a(t,o);var i=$a(t,r);l&&i&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),o>r?(e.addRange(n),e.extend(i.node,i.offset)):(n.setEnd(i.node,i.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var gd=b&&"documentMode"in document&&11>=document.documentMode,gt=null,vo=null,nr=null,yo=!1;function Wa(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;yo||gt==null||gt!==Tr(r)||(r=gt,"selectionStart"in r&&go(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),nr&&er(nr,r)||(nr=r,r=Kr(vo,"onSelect"),0<r.length&&(n=new ao("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=gt)))}function Ur(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var vt={animationend:Ur("Animation","AnimationEnd"),animationiteration:Ur("Animation","AnimationIteration"),animationstart:Ur("Animation","AnimationStart"),transitionend:Ur("Transition","TransitionEnd")},xo={},Ka={};b&&(Ka=document.createElement("div").style,"AnimationEvent"in window||(delete vt.animationend.animation,delete vt.animationiteration.animation,delete vt.animationstart.animation),"TransitionEvent"in window||delete vt.transitionend.transition);function Vr(e){if(xo[e])return xo[e];if(!vt[e])return e;var n=vt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Ka)return xo[e]=n[t];return e}var Ya=Vr("animationend"),Qa=Vr("animationiteration"),Ga=Vr("animationstart"),qa=Vr("transitionend"),Xa=new Map,Za="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Bn(e,n){Xa.set(e,n),y(n,[e])}for(var wo=0;wo<Za.length;wo++){var So=Za[wo],vd=So.toLowerCase(),yd=So[0].toUpperCase()+So.slice(1);Bn(vd,"on"+yd)}Bn(Ya,"onAnimationEnd"),Bn(Qa,"onAnimationIteration"),Bn(Ga,"onAnimationStart"),Bn("dblclick","onDoubleClick"),Bn("focusin","onFocus"),Bn("focusout","onBlur"),Bn(qa,"onTransitionEnd"),C("onMouseEnter",["mouseout","mouseover"]),C("onMouseLeave",["mouseout","mouseover"]),C("onPointerEnter",["pointerout","pointerover"]),C("onPointerLeave",["pointerout","pointerover"]),y("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),y("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),y("onBeforeInput",["compositionend","keypress","textInput","paste"]),y("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),y("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),y("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xd=new Set("cancel close invalid load scroll toggle".split(" ").concat(tr));function Ja(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,vc(r,n,void 0,e),e.currentTarget=null}function es(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],l=r.event;r=r.listeners;e:{var o=void 0;if(n)for(var i=r.length-1;0<=i;i--){var a=r[i],c=a.instance,g=a.currentTarget;if(a=a.listener,c!==o&&l.isPropagationStopped())break e;Ja(l,a,g),o=c}else for(i=0;i<r.length;i++){if(a=r[i],c=a.instance,g=a.currentTarget,a=a.listener,c!==o&&l.isPropagationStopped())break e;Ja(l,a,g),o=c}}}if(Pr)throw e=Xl,Pr=!1,Xl=null,e}function ae(e,n){var t=n[Io];t===void 0&&(t=n[Io]=new Set);var r=e+"__bubble";t.has(r)||(ns(n,e,2,!1),t.add(r))}function ko(e,n,t){var r=0;n&&(r|=4),ns(t,e,r,n)}var Wr="_reactListening"+Math.random().toString(36).slice(2);function rr(e){if(!e[Wr]){e[Wr]=!0,v.forEach(function(t){t!=="selectionchange"&&(xd.has(t)||ko(t,!1,e),ko(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Wr]||(n[Wr]=!0,ko("selectionchange",!1,n))}}function ns(e,n,t,r){switch(Ea(n)){case 1:var l=zc;break;case 4:l=Mc;break;default:l=lo}t=l.bind(null,n,t,e),l=void 0,!ql||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function Co(e,n,t,r,l){var o=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var a=r.stateNode.containerInfo;if(a===l||a.nodeType===8&&a.parentNode===l)break;if(i===4)for(i=r.return;i!==null;){var c=i.tag;if((c===3||c===4)&&(c=i.stateNode.containerInfo,c===l||c.nodeType===8&&c.parentNode===l))return;i=i.return}for(;a!==null;){if(i=Zn(a),i===null)return;if(c=i.tag,c===5||c===6){r=o=i;continue e}a=a.parentNode}}r=r.return}ia(function(){var g=o,k=Yl(t),E=[];e:{var w=Xa.get(e);if(w!==void 0){var R=ao,M=e;switch(e){case"keypress":if(Or(t)===0)break e;case"keydown":case"keyup":R=Gc;break;case"focusin":M="focus",R=co;break;case"focusout":M="blur",R=co;break;case"beforeblur":case"afterblur":R=co;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":R=ba;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":R=Ac;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":R=Zc;break;case Ya:case Qa:case Ga:R=Fc;break;case qa:R=ed;break;case"scroll":R=Bc;break;case"wheel":R=td;break;case"copy":case"cut":case"paste":R=$c;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":R=Ia}var B=(n&4)!==0,ye=!B&&e==="scroll",m=B?w!==null?w+"Capture":null:w;B=[];for(var d=g,h;d!==null;){h=d;var L=h.stateNode;if(h.tag===5&&L!==null&&(h=L,m!==null&&(L=Ot(d,m),L!=null&&B.push(lr(d,L,h)))),ye)break;d=d.return}0<B.length&&(w=new R(w,M,null,t,k),E.push({event:w,listeners:B}))}}if((n&7)===0){e:{if(w=e==="mouseover"||e==="pointerover",R=e==="mouseout"||e==="pointerout",w&&t!==Kl&&(M=t.relatedTarget||t.fromElement)&&(Zn(M)||M[Sn]))break e;if((R||w)&&(w=k.window===k?k:(w=k.ownerDocument)?w.defaultView||w.parentWindow:window,R?(M=t.relatedTarget||t.toElement,R=g,M=M?Zn(M):null,M!==null&&(ye=Xn(M),M!==ye||M.tag!==5&&M.tag!==6)&&(M=null)):(R=null,M=g),R!==M)){if(B=ba,L="onMouseLeave",m="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(B=Ia,L="onPointerLeave",m="onPointerEnter",d="pointer"),ye=R==null?w:wt(R),h=M==null?w:wt(M),w=new B(L,d+"leave",R,t,k),w.target=ye,w.relatedTarget=h,L=null,Zn(k)===g&&(B=new B(m,d+"enter",M,t,k),B.target=h,B.relatedTarget=ye,L=B),ye=L,R&&M)n:{for(B=R,m=M,d=0,h=B;h;h=yt(h))d++;for(h=0,L=m;L;L=yt(L))h++;for(;0<d-h;)B=yt(B),d--;for(;0<h-d;)m=yt(m),h--;for(;d--;){if(B===m||m!==null&&B===m.alternate)break n;B=yt(B),m=yt(m)}B=null}else B=null;R!==null&&ts(E,w,R,B,!1),M!==null&&ye!==null&&ts(E,ye,M,B,!0)}}e:{if(w=g?wt(g):window,R=w.nodeName&&w.nodeName.toLowerCase(),R==="select"||R==="input"&&w.type==="file")var A=ud;else if(Ba(w))if(Aa)A=pd;else{A=dd;var O=cd}else(R=w.nodeName)&&R.toLowerCase()==="input"&&(w.type==="checkbox"||w.type==="radio")&&(A=fd);if(A&&(A=A(e,g))){Da(E,A,t,k);break e}O&&O(e,w,g),e==="focusout"&&(O=w._wrapperState)&&O.controlled&&w.type==="number"&&Hl(w,"number",w.value)}switch(O=g?wt(g):window,e){case"focusin":(Ba(O)||O.contentEditable==="true")&&(gt=O,vo=g,nr=null);break;case"focusout":nr=vo=gt=null;break;case"mousedown":yo=!0;break;case"contextmenu":case"mouseup":case"dragend":yo=!1,Wa(E,t,k);break;case"selectionchange":if(gd)break;case"keydown":case"keyup":Wa(E,t,k)}var F;if(po)e:{switch(e){case"compositionstart":var $="onCompositionStart";break e;case"compositionend":$="onCompositionEnd";break e;case"compositionupdate":$="onCompositionUpdate";break e}$=void 0}else ht?za(e,t)&&($="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&($="onCompositionStart");$&&(Ra&&t.locale!=="ko"&&(ht||$!=="onCompositionStart"?$==="onCompositionEnd"&&ht&&(F=Ta()):(Mn=k,io="value"in Mn?Mn.value:Mn.textContent,ht=!0)),O=Kr(g,$),0<O.length&&($=new Pa($,e,null,t,k),E.push({event:$,listeners:O}),F?$.data=F:(F=Ma(t),F!==null&&($.data=F)))),(F=ld?od(e,t):id(e,t))&&(g=Kr(g,"onBeforeInput"),0<g.length&&(k=new Pa("onBeforeInput","beforeinput",null,t,k),E.push({event:k,listeners:g}),k.data=F))}es(E,n)})}function lr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Kr(e,n){for(var t=n+"Capture",r=[];e!==null;){var l=e,o=l.stateNode;l.tag===5&&o!==null&&(l=o,o=Ot(e,t),o!=null&&r.unshift(lr(e,o,l)),o=Ot(e,n),o!=null&&r.push(lr(e,o,l))),e=e.return}return r}function yt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ts(e,n,t,r,l){for(var o=n._reactName,i=[];t!==null&&t!==r;){var a=t,c=a.alternate,g=a.stateNode;if(c!==null&&c===r)break;a.tag===5&&g!==null&&(a=g,l?(c=Ot(t,o),c!=null&&i.unshift(lr(t,c,a))):l||(c=Ot(t,o),c!=null&&i.push(lr(t,c,a)))),t=t.return}i.length!==0&&e.push({event:n,listeners:i})}var wd=/\r\n?/g,Sd=/\u0000|\uFFFD/g;function rs(e){return(typeof e=="string"?e:""+e).replace(wd,`
`).replace(Sd,"")}function Yr(e,n,t){if(n=rs(n),rs(e)!==n&&t)throw Error(u(425))}function Qr(){}var Eo=null,To=null;function Lo(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var bo=typeof setTimeout=="function"?setTimeout:void 0,kd=typeof clearTimeout=="function"?clearTimeout:void 0,ls=typeof Promise=="function"?Promise:void 0,Cd=typeof queueMicrotask=="function"?queueMicrotask:typeof ls<"u"?function(e){return ls.resolve(null).then(e).catch(Ed)}:bo;function Ed(e){setTimeout(function(){throw e})}function Po(e,n){var t=n,r=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(r===0){e.removeChild(l),Qt(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=l}while(t);Qt(n)}function Dn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function os(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var xt=Math.random().toString(36).slice(2),gn="__reactFiber$"+xt,or="__reactProps$"+xt,Sn="__reactContainer$"+xt,Io="__reactEvents$"+xt,Td="__reactListeners$"+xt,Ld="__reactHandles$"+xt;function Zn(e){var n=e[gn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Sn]||t[gn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=os(e);e!==null;){if(t=e[gn])return t;e=os(e)}return n}e=t,t=e.parentNode}return null}function ir(e){return e=e[gn]||e[Sn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function wt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(u(33))}function Gr(e){return e[or]||null}var Ro=[],St=-1;function An(e){return{current:e}}function se(e){0>St||(e.current=Ro[St],Ro[St]=null,St--)}function ie(e,n){St++,Ro[St]=e.current,e.current=n}var jn={},be=An(jn),Ae=An(!1),Jn=jn;function kt(e,n){var t=e.type.contextTypes;if(!t)return jn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var l={},o;for(o in t)l[o]=n[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l),l}function je(e){return e=e.childContextTypes,e!=null}function qr(){se(Ae),se(be)}function is(e,n,t){if(be.current!==jn)throw Error(u(168));ie(be,n),ie(Ae,t)}function as(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var l in r)if(!(l in n))throw Error(u(108,oe(e)||"Unknown",l));return z({},t,r)}function Xr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||jn,Jn=be.current,ie(be,e),ie(Ae,Ae.current),!0}function ss(e,n,t){var r=e.stateNode;if(!r)throw Error(u(169));t?(e=as(e,n,Jn),r.__reactInternalMemoizedMergedChildContext=e,se(Ae),se(be),ie(be,e)):se(Ae),ie(Ae,t)}var kn=null,Zr=!1,_o=!1;function us(e){kn===null?kn=[e]:kn.push(e)}function bd(e){Zr=!0,us(e)}function On(){if(!_o&&kn!==null){_o=!0;var e=0,n=te;try{var t=kn;for(te=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}kn=null,Zr=!1}catch(l){throw kn!==null&&(kn=kn.slice(e+1)),da(Zl,On),l}finally{te=n,_o=!1}}return null}var Ct=[],Et=0,Jr=null,el=0,Ze=[],Je=0,et=null,Cn=1,En="";function nt(e,n){Ct[Et++]=el,Ct[Et++]=Jr,Jr=e,el=n}function cs(e,n,t){Ze[Je++]=Cn,Ze[Je++]=En,Ze[Je++]=et,et=e;var r=Cn;e=En;var l=32-on(r)-1;r&=~(1<<l),t+=1;var o=32-on(n)+l;if(30<o){var i=l-l%5;o=(r&(1<<i)-1).toString(32),r>>=i,l-=i,Cn=1<<32-on(n)+l|t<<l|r,En=o+e}else Cn=1<<o|t<<l|r,En=e}function No(e){e.return!==null&&(nt(e,1),cs(e,1,0))}function zo(e){for(;e===Jr;)Jr=Ct[--Et],Ct[Et]=null,el=Ct[--Et],Ct[Et]=null;for(;e===et;)et=Ze[--Je],Ze[Je]=null,En=Ze[--Je],Ze[Je]=null,Cn=Ze[--Je],Ze[Je]=null}var Ye=null,Qe=null,ce=!1,sn=null;function ds(e,n){var t=rn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function fs(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Ye=e,Qe=Dn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Ye=e,Qe=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=et!==null?{id:Cn,overflow:En}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=rn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Ye=e,Qe=null,!0):!1;default:return!1}}function Mo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Bo(e){if(ce){var n=Qe;if(n){var t=n;if(!fs(e,n)){if(Mo(e))throw Error(u(418));n=Dn(t.nextSibling);var r=Ye;n&&fs(e,n)?ds(r,t):(e.flags=e.flags&-4097|2,ce=!1,Ye=e)}}else{if(Mo(e))throw Error(u(418));e.flags=e.flags&-4097|2,ce=!1,Ye=e}}}function ps(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ye=e}function nl(e){if(e!==Ye)return!1;if(!ce)return ps(e),ce=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Lo(e.type,e.memoizedProps)),n&&(n=Qe)){if(Mo(e))throw ms(),Error(u(418));for(;n;)ds(e,n),n=Dn(n.nextSibling)}if(ps(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Qe=Dn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Qe=null}}else Qe=Ye?Dn(e.stateNode.nextSibling):null;return!0}function ms(){for(var e=Qe;e;)e=Dn(e.nextSibling)}function Tt(){Qe=Ye=null,ce=!1}function Do(e){sn===null?sn=[e]:sn.push(e)}var Pd=ge.ReactCurrentBatchConfig;function ar(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(u(309));var r=t.stateNode}if(!r)throw Error(u(147,e));var l=r,o=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===o?n.ref:(n=function(i){var a=l.refs;i===null?delete a[o]:a[o]=i},n._stringRef=o,n)}if(typeof e!="string")throw Error(u(284));if(!t._owner)throw Error(u(290,e))}return e}function tl(e,n){throw e=Object.prototype.toString.call(n),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function hs(e){var n=e._init;return n(e._payload)}function gs(e){function n(m,d){if(e){var h=m.deletions;h===null?(m.deletions=[d],m.flags|=16):h.push(d)}}function t(m,d){if(!e)return null;for(;d!==null;)n(m,d),d=d.sibling;return null}function r(m,d){for(m=new Map;d!==null;)d.key!==null?m.set(d.key,d):m.set(d.index,d),d=d.sibling;return m}function l(m,d){return m=Yn(m,d),m.index=0,m.sibling=null,m}function o(m,d,h){return m.index=h,e?(h=m.alternate,h!==null?(h=h.index,h<d?(m.flags|=2,d):h):(m.flags|=2,d)):(m.flags|=1048576,d)}function i(m){return e&&m.alternate===null&&(m.flags|=2),m}function a(m,d,h,L){return d===null||d.tag!==6?(d=bi(h,m.mode,L),d.return=m,d):(d=l(d,h),d.return=m,d)}function c(m,d,h,L){var A=h.type;return A===Be?k(m,d,h.props.children,L,h.key):d!==null&&(d.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===De&&hs(A)===d.type)?(L=l(d,h.props),L.ref=ar(m,d,h),L.return=m,L):(L=Ll(h.type,h.key,h.props,null,m.mode,L),L.ref=ar(m,d,h),L.return=m,L)}function g(m,d,h,L){return d===null||d.tag!==4||d.stateNode.containerInfo!==h.containerInfo||d.stateNode.implementation!==h.implementation?(d=Pi(h,m.mode,L),d.return=m,d):(d=l(d,h.children||[]),d.return=m,d)}function k(m,d,h,L,A){return d===null||d.tag!==7?(d=ut(h,m.mode,L,A),d.return=m,d):(d=l(d,h),d.return=m,d)}function E(m,d,h){if(typeof d=="string"&&d!==""||typeof d=="number")return d=bi(""+d,m.mode,h),d.return=m,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case _e:return h=Ll(d.type,d.key,d.props,null,m.mode,h),h.ref=ar(m,null,d),h.return=m,h;case Ne:return d=Pi(d,m.mode,h),d.return=m,d;case De:var L=d._init;return E(m,L(d._payload),h)}if(Dt(d)||H(d))return d=ut(d,m.mode,h,null),d.return=m,d;tl(m,d)}return null}function w(m,d,h,L){var A=d!==null?d.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return A!==null?null:a(m,d,""+h,L);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case _e:return h.key===A?c(m,d,h,L):null;case Ne:return h.key===A?g(m,d,h,L):null;case De:return A=h._init,w(m,d,A(h._payload),L)}if(Dt(h)||H(h))return A!==null?null:k(m,d,h,L,null);tl(m,h)}return null}function R(m,d,h,L,A){if(typeof L=="string"&&L!==""||typeof L=="number")return m=m.get(h)||null,a(d,m,""+L,A);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case _e:return m=m.get(L.key===null?h:L.key)||null,c(d,m,L,A);case Ne:return m=m.get(L.key===null?h:L.key)||null,g(d,m,L,A);case De:var O=L._init;return R(m,d,h,O(L._payload),A)}if(Dt(L)||H(L))return m=m.get(h)||null,k(d,m,L,A,null);tl(d,L)}return null}function M(m,d,h,L){for(var A=null,O=null,F=d,$=d=0,Ee=null;F!==null&&$<h.length;$++){F.index>$?(Ee=F,F=null):Ee=F.sibling;var Z=w(m,F,h[$],L);if(Z===null){F===null&&(F=Ee);break}e&&F&&Z.alternate===null&&n(m,F),d=o(Z,d,$),O===null?A=Z:O.sibling=Z,O=Z,F=Ee}if($===h.length)return t(m,F),ce&&nt(m,$),A;if(F===null){for(;$<h.length;$++)F=E(m,h[$],L),F!==null&&(d=o(F,d,$),O===null?A=F:O.sibling=F,O=F);return ce&&nt(m,$),A}for(F=r(m,F);$<h.length;$++)Ee=R(F,m,$,h[$],L),Ee!==null&&(e&&Ee.alternate!==null&&F.delete(Ee.key===null?$:Ee.key),d=o(Ee,d,$),O===null?A=Ee:O.sibling=Ee,O=Ee);return e&&F.forEach(function(Qn){return n(m,Qn)}),ce&&nt(m,$),A}function B(m,d,h,L){var A=H(h);if(typeof A!="function")throw Error(u(150));if(h=A.call(h),h==null)throw Error(u(151));for(var O=A=null,F=d,$=d=0,Ee=null,Z=h.next();F!==null&&!Z.done;$++,Z=h.next()){F.index>$?(Ee=F,F=null):Ee=F.sibling;var Qn=w(m,F,Z.value,L);if(Qn===null){F===null&&(F=Ee);break}e&&F&&Qn.alternate===null&&n(m,F),d=o(Qn,d,$),O===null?A=Qn:O.sibling=Qn,O=Qn,F=Ee}if(Z.done)return t(m,F),ce&&nt(m,$),A;if(F===null){for(;!Z.done;$++,Z=h.next())Z=E(m,Z.value,L),Z!==null&&(d=o(Z,d,$),O===null?A=Z:O.sibling=Z,O=Z);return ce&&nt(m,$),A}for(F=r(m,F);!Z.done;$++,Z=h.next())Z=R(F,m,$,Z.value,L),Z!==null&&(e&&Z.alternate!==null&&F.delete(Z.key===null?$:Z.key),d=o(Z,d,$),O===null?A=Z:O.sibling=Z,O=Z);return e&&F.forEach(function(sf){return n(m,sf)}),ce&&nt(m,$),A}function ye(m,d,h,L){if(typeof h=="object"&&h!==null&&h.type===Be&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case _e:e:{for(var A=h.key,O=d;O!==null;){if(O.key===A){if(A=h.type,A===Be){if(O.tag===7){t(m,O.sibling),d=l(O,h.props.children),d.return=m,m=d;break e}}else if(O.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===De&&hs(A)===O.type){t(m,O.sibling),d=l(O,h.props),d.ref=ar(m,O,h),d.return=m,m=d;break e}t(m,O);break}else n(m,O);O=O.sibling}h.type===Be?(d=ut(h.props.children,m.mode,L,h.key),d.return=m,m=d):(L=Ll(h.type,h.key,h.props,null,m.mode,L),L.ref=ar(m,d,h),L.return=m,m=L)}return i(m);case Ne:e:{for(O=h.key;d!==null;){if(d.key===O)if(d.tag===4&&d.stateNode.containerInfo===h.containerInfo&&d.stateNode.implementation===h.implementation){t(m,d.sibling),d=l(d,h.children||[]),d.return=m,m=d;break e}else{t(m,d);break}else n(m,d);d=d.sibling}d=Pi(h,m.mode,L),d.return=m,m=d}return i(m);case De:return O=h._init,ye(m,d,O(h._payload),L)}if(Dt(h))return M(m,d,h,L);if(H(h))return B(m,d,h,L);tl(m,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,d!==null&&d.tag===6?(t(m,d.sibling),d=l(d,h),d.return=m,m=d):(t(m,d),d=bi(h,m.mode,L),d.return=m,m=d),i(m)):t(m,d)}return ye}var Lt=gs(!0),vs=gs(!1),rl=An(null),ll=null,bt=null,Ao=null;function jo(){Ao=bt=ll=null}function Oo(e){var n=rl.current;se(rl),e._currentValue=n}function Fo(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Pt(e,n){ll=e,Ao=bt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(Oe=!0),e.firstContext=null)}function en(e){var n=e._currentValue;if(Ao!==e)if(e={context:e,memoizedValue:n,next:null},bt===null){if(ll===null)throw Error(u(308));bt=e,ll.dependencies={lanes:0,firstContext:e}}else bt=bt.next=e;return n}var tt=null;function Ho(e){tt===null?tt=[e]:tt.push(e)}function ys(e,n,t,r){var l=n.interleaved;return l===null?(t.next=t,Ho(n)):(t.next=l.next,l.next=t),n.interleaved=t,Tn(e,r)}function Tn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Fn=!1;function $o(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function xs(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ln(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Hn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(G&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,Tn(e,t)}return l=r.interleaved,l===null?(n.next=n,Ho(r)):(n.next=l.next,l.next=n),r.interleaved=n,Tn(e,t)}function ol(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,no(e,t)}}function ws(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var l=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var i={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};o===null?l=o=i:o=o.next=i,t=t.next}while(t!==null);o===null?l=o=n:o=o.next=n}else l=o=n;t={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function il(e,n,t,r){var l=e.updateQueue;Fn=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,a=l.shared.pending;if(a!==null){l.shared.pending=null;var c=a,g=c.next;c.next=null,i===null?o=g:i.next=g,i=c;var k=e.alternate;k!==null&&(k=k.updateQueue,a=k.lastBaseUpdate,a!==i&&(a===null?k.firstBaseUpdate=g:a.next=g,k.lastBaseUpdate=c))}if(o!==null){var E=l.baseState;i=0,k=g=c=null,a=o;do{var w=a.lane,R=a.eventTime;if((r&w)===w){k!==null&&(k=k.next={eventTime:R,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var M=e,B=a;switch(w=n,R=t,B.tag){case 1:if(M=B.payload,typeof M=="function"){E=M.call(R,E,w);break e}E=M;break e;case 3:M.flags=M.flags&-65537|128;case 0:if(M=B.payload,w=typeof M=="function"?M.call(R,E,w):M,w==null)break e;E=z({},E,w);break e;case 2:Fn=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,w=l.effects,w===null?l.effects=[a]:w.push(a))}else R={eventTime:R,lane:w,tag:a.tag,payload:a.payload,callback:a.callback,next:null},k===null?(g=k=R,c=E):k=k.next=R,i|=w;if(a=a.next,a===null){if(a=l.shared.pending,a===null)break;w=a,a=w.next,w.next=null,l.lastBaseUpdate=w,l.shared.pending=null}}while(!0);if(k===null&&(c=E),l.baseState=c,l.firstBaseUpdate=g,l.lastBaseUpdate=k,n=l.shared.interleaved,n!==null){l=n;do i|=l.lane,l=l.next;while(l!==n)}else o===null&&(l.shared.lanes=0);ot|=i,e.lanes=i,e.memoizedState=E}}function Ss(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],l=r.callback;if(l!==null){if(r.callback=null,r=t,typeof l!="function")throw Error(u(191,l));l.call(r)}}}var sr={},vn=An(sr),ur=An(sr),cr=An(sr);function rt(e){if(e===sr)throw Error(u(174));return e}function Uo(e,n){switch(ie(cr,n),ie(ur,e),ie(vn,sr),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Ul(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Ul(n,e)}se(vn),ie(vn,n)}function It(){se(vn),se(ur),se(cr)}function ks(e){rt(cr.current);var n=rt(vn.current),t=Ul(n,e.type);n!==t&&(ie(ur,e),ie(vn,t))}function Vo(e){ur.current===e&&(se(vn),se(ur))}var de=An(0);function al(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Wo=[];function Ko(){for(var e=0;e<Wo.length;e++)Wo[e]._workInProgressVersionPrimary=null;Wo.length=0}var sl=ge.ReactCurrentDispatcher,Yo=ge.ReactCurrentBatchConfig,lt=0,fe=null,we=null,ke=null,ul=!1,dr=!1,fr=0,Id=0;function Pe(){throw Error(u(321))}function Qo(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!an(e[t],n[t]))return!1;return!0}function Go(e,n,t,r,l,o){if(lt=o,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,sl.current=e===null||e.memoizedState===null?zd:Md,e=t(r,l),dr){o=0;do{if(dr=!1,fr=0,25<=o)throw Error(u(301));o+=1,ke=we=null,n.updateQueue=null,sl.current=Bd,e=t(r,l)}while(dr)}if(sl.current=fl,n=we!==null&&we.next!==null,lt=0,ke=we=fe=null,ul=!1,n)throw Error(u(300));return e}function qo(){var e=fr!==0;return fr=0,e}function yn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ke===null?fe.memoizedState=ke=e:ke=ke.next=e,ke}function nn(){if(we===null){var e=fe.alternate;e=e!==null?e.memoizedState:null}else e=we.next;var n=ke===null?fe.memoizedState:ke.next;if(n!==null)ke=n,we=e;else{if(e===null)throw Error(u(310));we=e,e={memoizedState:we.memoizedState,baseState:we.baseState,baseQueue:we.baseQueue,queue:we.queue,next:null},ke===null?fe.memoizedState=ke=e:ke=ke.next=e}return ke}function pr(e,n){return typeof n=="function"?n(e):n}function Xo(e){var n=nn(),t=n.queue;if(t===null)throw Error(u(311));t.lastRenderedReducer=e;var r=we,l=r.baseQueue,o=t.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}r.baseQueue=l=o,t.pending=null}if(l!==null){o=l.next,r=r.baseState;var a=i=null,c=null,g=o;do{var k=g.lane;if((lt&k)===k)c!==null&&(c=c.next={lane:0,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),r=g.hasEagerState?g.eagerState:e(r,g.action);else{var E={lane:k,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null};c===null?(a=c=E,i=r):c=c.next=E,fe.lanes|=k,ot|=k}g=g.next}while(g!==null&&g!==o);c===null?i=r:c.next=a,an(r,n.memoizedState)||(Oe=!0),n.memoizedState=r,n.baseState=i,n.baseQueue=c,t.lastRenderedState=r}if(e=t.interleaved,e!==null){l=e;do o=l.lane,fe.lanes|=o,ot|=o,l=l.next;while(l!==e)}else l===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Zo(e){var n=nn(),t=n.queue;if(t===null)throw Error(u(311));t.lastRenderedReducer=e;var r=t.dispatch,l=t.pending,o=n.memoizedState;if(l!==null){t.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);an(o,n.memoizedState)||(Oe=!0),n.memoizedState=o,n.baseQueue===null&&(n.baseState=o),t.lastRenderedState=o}return[o,r]}function Cs(){}function Es(e,n){var t=fe,r=nn(),l=n(),o=!an(r.memoizedState,l);if(o&&(r.memoizedState=l,Oe=!0),r=r.queue,Jo(bs.bind(null,t,r,e),[e]),r.getSnapshot!==n||o||ke!==null&&ke.memoizedState.tag&1){if(t.flags|=2048,mr(9,Ls.bind(null,t,r,l,n),void 0,null),Ce===null)throw Error(u(349));(lt&30)!==0||Ts(t,n,l)}return l}function Ts(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=fe.updateQueue,n===null?(n={lastEffect:null,stores:null},fe.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Ls(e,n,t,r){n.value=t,n.getSnapshot=r,Ps(n)&&Is(e)}function bs(e,n,t){return t(function(){Ps(n)&&Is(e)})}function Ps(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!an(e,t)}catch{return!0}}function Is(e){var n=Tn(e,1);n!==null&&fn(n,e,1,-1)}function Rs(e){var n=yn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:pr,lastRenderedState:e},n.queue=e,e=e.dispatch=Nd.bind(null,fe,e),[n.memoizedState,e]}function mr(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=fe.updateQueue,n===null?(n={lastEffect:null,stores:null},fe.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function _s(){return nn().memoizedState}function cl(e,n,t,r){var l=yn();fe.flags|=e,l.memoizedState=mr(1|n,t,void 0,r===void 0?null:r)}function dl(e,n,t,r){var l=nn();r=r===void 0?null:r;var o=void 0;if(we!==null){var i=we.memoizedState;if(o=i.destroy,r!==null&&Qo(r,i.deps)){l.memoizedState=mr(n,t,o,r);return}}fe.flags|=e,l.memoizedState=mr(1|n,t,o,r)}function Ns(e,n){return cl(8390656,8,e,n)}function Jo(e,n){return dl(2048,8,e,n)}function zs(e,n){return dl(4,2,e,n)}function Ms(e,n){return dl(4,4,e,n)}function Bs(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Ds(e,n,t){return t=t!=null?t.concat([e]):null,dl(4,4,Bs.bind(null,n,e),t)}function ei(){}function As(e,n){var t=nn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Qo(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function js(e,n){var t=nn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Qo(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function Os(e,n,t){return(lt&21)===0?(e.baseState&&(e.baseState=!1,Oe=!0),e.memoizedState=t):(an(t,n)||(t=ha(),fe.lanes|=t,ot|=t,e.baseState=!0),n)}function Rd(e,n){var t=te;te=t!==0&&4>t?t:4,e(!0);var r=Yo.transition;Yo.transition={};try{e(!1),n()}finally{te=t,Yo.transition=r}}function Fs(){return nn().memoizedState}function _d(e,n,t){var r=Wn(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Hs(e))$s(n,t);else if(t=ys(e,n,t,r),t!==null){var l=Me();fn(t,e,r,l),Us(t,n,r)}}function Nd(e,n,t){var r=Wn(e),l={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Hs(e))$s(n,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=n.lastRenderedReducer,o!==null))try{var i=n.lastRenderedState,a=o(i,t);if(l.hasEagerState=!0,l.eagerState=a,an(a,i)){var c=n.interleaved;c===null?(l.next=l,Ho(n)):(l.next=c.next,c.next=l),n.interleaved=l;return}}catch{}finally{}t=ys(e,n,l,r),t!==null&&(l=Me(),fn(t,e,r,l),Us(t,n,r))}}function Hs(e){var n=e.alternate;return e===fe||n!==null&&n===fe}function $s(e,n){dr=ul=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Us(e,n,t){if((t&4194240)!==0){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,no(e,t)}}var fl={readContext:en,useCallback:Pe,useContext:Pe,useEffect:Pe,useImperativeHandle:Pe,useInsertionEffect:Pe,useLayoutEffect:Pe,useMemo:Pe,useReducer:Pe,useRef:Pe,useState:Pe,useDebugValue:Pe,useDeferredValue:Pe,useTransition:Pe,useMutableSource:Pe,useSyncExternalStore:Pe,useId:Pe,unstable_isNewReconciler:!1},zd={readContext:en,useCallback:function(e,n){return yn().memoizedState=[e,n===void 0?null:n],e},useContext:en,useEffect:Ns,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,cl(4194308,4,Bs.bind(null,n,e),t)},useLayoutEffect:function(e,n){return cl(4194308,4,e,n)},useInsertionEffect:function(e,n){return cl(4,2,e,n)},useMemo:function(e,n){var t=yn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=yn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=_d.bind(null,fe,e),[r.memoizedState,e]},useRef:function(e){var n=yn();return e={current:e},n.memoizedState=e},useState:Rs,useDebugValue:ei,useDeferredValue:function(e){return yn().memoizedState=e},useTransition:function(){var e=Rs(!1),n=e[0];return e=Rd.bind(null,e[1]),yn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=fe,l=yn();if(ce){if(t===void 0)throw Error(u(407));t=t()}else{if(t=n(),Ce===null)throw Error(u(349));(lt&30)!==0||Ts(r,n,t)}l.memoizedState=t;var o={value:t,getSnapshot:n};return l.queue=o,Ns(bs.bind(null,r,o,e),[e]),r.flags|=2048,mr(9,Ls.bind(null,r,o,t,n),void 0,null),t},useId:function(){var e=yn(),n=Ce.identifierPrefix;if(ce){var t=En,r=Cn;t=(r&~(1<<32-on(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=fr++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Id++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Md={readContext:en,useCallback:As,useContext:en,useEffect:Jo,useImperativeHandle:Ds,useInsertionEffect:zs,useLayoutEffect:Ms,useMemo:js,useReducer:Xo,useRef:_s,useState:function(){return Xo(pr)},useDebugValue:ei,useDeferredValue:function(e){var n=nn();return Os(n,we.memoizedState,e)},useTransition:function(){var e=Xo(pr)[0],n=nn().memoizedState;return[e,n]},useMutableSource:Cs,useSyncExternalStore:Es,useId:Fs,unstable_isNewReconciler:!1},Bd={readContext:en,useCallback:As,useContext:en,useEffect:Jo,useImperativeHandle:Ds,useInsertionEffect:zs,useLayoutEffect:Ms,useMemo:js,useReducer:Zo,useRef:_s,useState:function(){return Zo(pr)},useDebugValue:ei,useDeferredValue:function(e){var n=nn();return we===null?n.memoizedState=e:Os(n,we.memoizedState,e)},useTransition:function(){var e=Zo(pr)[0],n=nn().memoizedState;return[e,n]},useMutableSource:Cs,useSyncExternalStore:Es,useId:Fs,unstable_isNewReconciler:!1};function un(e,n){if(e&&e.defaultProps){n=z({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function ni(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:z({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var pl={isMounted:function(e){return(e=e._reactInternals)?Xn(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=Me(),l=Wn(e),o=Ln(r,l);o.payload=n,t!=null&&(o.callback=t),n=Hn(e,o,l),n!==null&&(fn(n,e,l,r),ol(n,e,l))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=Me(),l=Wn(e),o=Ln(r,l);o.tag=1,o.payload=n,t!=null&&(o.callback=t),n=Hn(e,o,l),n!==null&&(fn(n,e,l,r),ol(n,e,l))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Me(),r=Wn(e),l=Ln(t,r);l.tag=2,n!=null&&(l.callback=n),n=Hn(e,l,r),n!==null&&(fn(n,e,r,t),ol(n,e,r))}};function Vs(e,n,t,r,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):n.prototype&&n.prototype.isPureReactComponent?!er(t,r)||!er(l,o):!0}function Ws(e,n,t){var r=!1,l=jn,o=n.contextType;return typeof o=="object"&&o!==null?o=en(o):(l=je(n)?Jn:be.current,r=n.contextTypes,o=(r=r!=null)?kt(e,l):jn),n=new n(t,o),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=pl,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=o),n}function Ks(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&pl.enqueueReplaceState(n,n.state,null)}function ti(e,n,t,r){var l=e.stateNode;l.props=t,l.state=e.memoizedState,l.refs={},$o(e);var o=n.contextType;typeof o=="object"&&o!==null?l.context=en(o):(o=je(n)?Jn:be.current,l.context=kt(e,o)),l.state=e.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(ni(e,n,o,t),l.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(n=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),n!==l.state&&pl.enqueueReplaceState(l,l.state,null),il(e,t,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Rt(e,n){try{var t="",r=n;do t+=q(r),r=r.return;while(r);var l=t}catch(o){l=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:n,stack:l,digest:null}}function ri(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function li(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Dd=typeof WeakMap=="function"?WeakMap:Map;function Ys(e,n,t){t=Ln(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){wl||(wl=!0,xi=r),li(e,n)},t}function Qs(e,n,t){t=Ln(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=n.value;t.payload=function(){return r(l)},t.callback=function(){li(e,n)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){li(e,n),typeof r!="function"&&(Un===null?Un=new Set([this]):Un.add(this));var i=n.stack;this.componentDidCatch(n.value,{componentStack:i!==null?i:""})}),t}function Gs(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Dd;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(t)||(l.add(t),e=qd.bind(null,e,n,t),n.then(e,e))}function qs(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Xs(e,n,t,r,l){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Ln(-1,1),n.tag=2,Hn(t,n,1))),t.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Ad=ge.ReactCurrentOwner,Oe=!1;function ze(e,n,t,r){n.child=e===null?vs(n,null,t,r):Lt(n,e.child,t,r)}function Zs(e,n,t,r,l){t=t.render;var o=n.ref;return Pt(n,l),r=Go(e,n,t,r,o,l),t=qo(),e!==null&&!Oe?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,bn(e,n,l)):(ce&&t&&No(n),n.flags|=1,ze(e,n,r,l),n.child)}function Js(e,n,t,r,l){if(e===null){var o=t.type;return typeof o=="function"&&!Li(o)&&o.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=o,eu(e,n,o,r,l)):(e=Ll(t.type,null,r,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(o=e.child,(e.lanes&l)===0){var i=o.memoizedProps;if(t=t.compare,t=t!==null?t:er,t(i,r)&&e.ref===n.ref)return bn(e,n,l)}return n.flags|=1,e=Yn(o,r),e.ref=n.ref,e.return=n,n.child=e}function eu(e,n,t,r,l){if(e!==null){var o=e.memoizedProps;if(er(o,r)&&e.ref===n.ref)if(Oe=!1,n.pendingProps=r=o,(e.lanes&l)!==0)(e.flags&131072)!==0&&(Oe=!0);else return n.lanes=e.lanes,bn(e,n,l)}return oi(e,n,t,r,l)}function nu(e,n,t){var r=n.pendingProps,l=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},ie(Nt,Ge),Ge|=t;else{if((t&1073741824)===0)return e=o!==null?o.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,ie(Nt,Ge),Ge|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:t,ie(Nt,Ge),Ge|=r}else o!==null?(r=o.baseLanes|t,n.memoizedState=null):r=t,ie(Nt,Ge),Ge|=r;return ze(e,n,l,t),n.child}function tu(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function oi(e,n,t,r,l){var o=je(t)?Jn:be.current;return o=kt(n,o),Pt(n,l),t=Go(e,n,t,r,o,l),r=qo(),e!==null&&!Oe?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,bn(e,n,l)):(ce&&r&&No(n),n.flags|=1,ze(e,n,t,l),n.child)}function ru(e,n,t,r,l){if(je(t)){var o=!0;Xr(n)}else o=!1;if(Pt(n,l),n.stateNode===null)hl(e,n),Ws(n,t,r),ti(n,t,r,l),r=!0;else if(e===null){var i=n.stateNode,a=n.memoizedProps;i.props=a;var c=i.context,g=t.contextType;typeof g=="object"&&g!==null?g=en(g):(g=je(t)?Jn:be.current,g=kt(n,g));var k=t.getDerivedStateFromProps,E=typeof k=="function"||typeof i.getSnapshotBeforeUpdate=="function";E||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(a!==r||c!==g)&&Ks(n,i,r,g),Fn=!1;var w=n.memoizedState;i.state=w,il(n,r,i,l),c=n.memoizedState,a!==r||w!==c||Ae.current||Fn?(typeof k=="function"&&(ni(n,t,k,r),c=n.memoizedState),(a=Fn||Vs(n,t,a,r,w,c,g))?(E||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=c),i.props=r,i.state=c,i.context=g,r=a):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{i=n.stateNode,xs(e,n),a=n.memoizedProps,g=n.type===n.elementType?a:un(n.type,a),i.props=g,E=n.pendingProps,w=i.context,c=t.contextType,typeof c=="object"&&c!==null?c=en(c):(c=je(t)?Jn:be.current,c=kt(n,c));var R=t.getDerivedStateFromProps;(k=typeof R=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(a!==E||w!==c)&&Ks(n,i,r,c),Fn=!1,w=n.memoizedState,i.state=w,il(n,r,i,l);var M=n.memoizedState;a!==E||w!==M||Ae.current||Fn?(typeof R=="function"&&(ni(n,t,R,r),M=n.memoizedState),(g=Fn||Vs(n,t,g,r,w,M,c)||!1)?(k||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,M,c),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,M,c)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||a===e.memoizedProps&&w===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&w===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=M),i.props=r,i.state=M,i.context=c,r=g):(typeof i.componentDidUpdate!="function"||a===e.memoizedProps&&w===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&w===e.memoizedState||(n.flags|=1024),r=!1)}return ii(e,n,t,r,o,l)}function ii(e,n,t,r,l,o){tu(e,n);var i=(n.flags&128)!==0;if(!r&&!i)return l&&ss(n,t,!1),bn(e,n,o);r=n.stateNode,Ad.current=n;var a=i&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&i?(n.child=Lt(n,e.child,null,o),n.child=Lt(n,null,a,o)):ze(e,n,a,o),n.memoizedState=r.state,l&&ss(n,t,!0),n.child}function lu(e){var n=e.stateNode;n.pendingContext?is(e,n.pendingContext,n.pendingContext!==n.context):n.context&&is(e,n.context,!1),Uo(e,n.containerInfo)}function ou(e,n,t,r,l){return Tt(),Do(l),n.flags|=256,ze(e,n,t,r),n.child}var ai={dehydrated:null,treeContext:null,retryLane:0};function si(e){return{baseLanes:e,cachePool:null,transitions:null}}function iu(e,n,t){var r=n.pendingProps,l=de.current,o=!1,i=(n.flags&128)!==0,a;if((a=i)||(a=e!==null&&e.memoizedState===null?!1:(l&2)!==0),a?(o=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),ie(de,l&1),e===null)return Bo(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(i=r.children,e=r.fallback,o?(r=n.mode,o=n.child,i={mode:"hidden",children:i},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=i):o=bl(i,r,0,null),e=ut(e,r,t,null),o.return=n,e.return=n,o.sibling=e,n.child=o,n.child.memoizedState=si(t),n.memoizedState=ai,e):ui(n,i));if(l=e.memoizedState,l!==null&&(a=l.dehydrated,a!==null))return jd(e,n,i,r,a,l,t);if(o){o=r.fallback,i=n.mode,l=e.child,a=l.sibling;var c={mode:"hidden",children:r.children};return(i&1)===0&&n.child!==l?(r=n.child,r.childLanes=0,r.pendingProps=c,n.deletions=null):(r=Yn(l,c),r.subtreeFlags=l.subtreeFlags&14680064),a!==null?o=Yn(a,o):(o=ut(o,i,t,null),o.flags|=2),o.return=n,r.return=n,r.sibling=o,n.child=r,r=o,o=n.child,i=e.child.memoizedState,i=i===null?si(t):{baseLanes:i.baseLanes|t,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~t,n.memoizedState=ai,r}return o=e.child,e=o.sibling,r=Yn(o,{mode:"visible",children:r.children}),(n.mode&1)===0&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function ui(e,n){return n=bl({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function ml(e,n,t,r){return r!==null&&Do(r),Lt(n,e.child,null,t),e=ui(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function jd(e,n,t,r,l,o,i){if(t)return n.flags&256?(n.flags&=-257,r=ri(Error(u(422))),ml(e,n,i,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(o=r.fallback,l=n.mode,r=bl({mode:"visible",children:r.children},l,0,null),o=ut(o,l,i,null),o.flags|=2,r.return=n,o.return=n,r.sibling=o,n.child=r,(n.mode&1)!==0&&Lt(n,e.child,null,i),n.child.memoizedState=si(i),n.memoizedState=ai,o);if((n.mode&1)===0)return ml(e,n,i,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var a=r.dgst;return r=a,o=Error(u(419)),r=ri(o,r,void 0),ml(e,n,i,r)}if(a=(i&e.childLanes)!==0,Oe||a){if(r=Ce,r!==null){switch(i&-i){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|i))!==0?0:l,l!==0&&l!==o.retryLane&&(o.retryLane=l,Tn(e,l),fn(r,e,l,-1))}return Ti(),r=ri(Error(u(421))),ml(e,n,i,r)}return l.data==="$?"?(n.flags|=128,n.child=e.child,n=Xd.bind(null,e),l._reactRetry=n,null):(e=o.treeContext,Qe=Dn(l.nextSibling),Ye=n,ce=!0,sn=null,e!==null&&(Ze[Je++]=Cn,Ze[Je++]=En,Ze[Je++]=et,Cn=e.id,En=e.overflow,et=n),n=ui(n,r.children),n.flags|=4096,n)}function au(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Fo(e.return,n,t)}function ci(e,n,t,r,l){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:l}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=t,o.tailMode=l)}function su(e,n,t){var r=n.pendingProps,l=r.revealOrder,o=r.tail;if(ze(e,n,r.children,t),r=de.current,(r&2)!==0)r=r&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&au(e,t,n);else if(e.tag===19)au(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ie(de,r),(n.mode&1)===0)n.memoizedState=null;else switch(l){case"forwards":for(t=n.child,l=null;t!==null;)e=t.alternate,e!==null&&al(e)===null&&(l=t),t=t.sibling;t=l,t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),ci(n,!1,l,t,o);break;case"backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&al(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}ci(n,!0,t,null,o);break;case"together":ci(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function hl(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function bn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),ot|=n.lanes,(t&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(u(153));if(n.child!==null){for(e=n.child,t=Yn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Yn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Od(e,n,t){switch(n.tag){case 3:lu(n),Tt();break;case 5:ks(n);break;case 1:je(n.type)&&Xr(n);break;case 4:Uo(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,l=n.memoizedProps.value;ie(rl,r._currentValue),r._currentValue=l;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(ie(de,de.current&1),n.flags|=128,null):(t&n.child.childLanes)!==0?iu(e,n,t):(ie(de,de.current&1),e=bn(e,n,t),e!==null?e.sibling:null);ie(de,de.current&1);break;case 19:if(r=(t&n.childLanes)!==0,(e.flags&128)!==0){if(r)return su(e,n,t);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),ie(de,de.current),r)break;return null;case 22:case 23:return n.lanes=0,nu(e,n,t)}return bn(e,n,t)}var uu,di,cu,du;uu=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},di=function(){},cu=function(e,n,t,r){var l=e.memoizedProps;if(l!==r){e=n.stateNode,rt(vn.current);var o=null;switch(t){case"input":l=Ol(e,l),r=Ol(e,r),o=[];break;case"select":l=z({},l,{value:void 0}),r=z({},r,{value:void 0}),o=[];break;case"textarea":l=$l(e,l),r=$l(e,r),o=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Qr)}Vl(t,r);var i;t=null;for(g in l)if(!r.hasOwnProperty(g)&&l.hasOwnProperty(g)&&l[g]!=null)if(g==="style"){var a=l[g];for(i in a)a.hasOwnProperty(i)&&(t||(t={}),t[i]="")}else g!=="dangerouslySetInnerHTML"&&g!=="children"&&g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(x.hasOwnProperty(g)?o||(o=[]):(o=o||[]).push(g,null));for(g in r){var c=r[g];if(a=l!=null?l[g]:void 0,r.hasOwnProperty(g)&&c!==a&&(c!=null||a!=null))if(g==="style")if(a){for(i in a)!a.hasOwnProperty(i)||c&&c.hasOwnProperty(i)||(t||(t={}),t[i]="");for(i in c)c.hasOwnProperty(i)&&a[i]!==c[i]&&(t||(t={}),t[i]=c[i])}else t||(o||(o=[]),o.push(g,t)),t=c;else g==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(o=o||[]).push(g,c)):g==="children"?typeof c!="string"&&typeof c!="number"||(o=o||[]).push(g,""+c):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&(x.hasOwnProperty(g)?(c!=null&&g==="onScroll"&&ae("scroll",e),o||a===c||(o=[])):(o=o||[]).push(g,c))}t&&(o=o||[]).push("style",t);var g=o;(n.updateQueue=g)&&(n.flags|=4)}},du=function(e,n,t,r){t!==r&&(n.flags|=4)};function hr(e,n){if(!ce)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ie(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function Fd(e,n,t){var r=n.pendingProps;switch(zo(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ie(n),null;case 1:return je(n.type)&&qr(),Ie(n),null;case 3:return r=n.stateNode,It(),se(Ae),se(be),Ko(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(nl(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,sn!==null&&(ki(sn),sn=null))),di(e,n),Ie(n),null;case 5:Vo(n);var l=rt(cr.current);if(t=n.type,e!==null&&n.stateNode!=null)cu(e,n,t,r,l),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(u(166));return Ie(n),null}if(e=rt(vn.current),nl(n)){r=n.stateNode,t=n.type;var o=n.memoizedProps;switch(r[gn]=n,r[or]=o,e=(n.mode&1)!==0,t){case"dialog":ae("cancel",r),ae("close",r);break;case"iframe":case"object":case"embed":ae("load",r);break;case"video":case"audio":for(l=0;l<tr.length;l++)ae(tr[l],r);break;case"source":ae("error",r);break;case"img":case"image":case"link":ae("error",r),ae("load",r);break;case"details":ae("toggle",r);break;case"input":Wi(r,o),ae("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},ae("invalid",r);break;case"textarea":Qi(r,o),ae("invalid",r)}Vl(t,o),l=null;for(var i in o)if(o.hasOwnProperty(i)){var a=o[i];i==="children"?typeof a=="string"?r.textContent!==a&&(o.suppressHydrationWarning!==!0&&Yr(r.textContent,a,e),l=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&Yr(r.textContent,a,e),l=["children",""+a]):x.hasOwnProperty(i)&&a!=null&&i==="onScroll"&&ae("scroll",r)}switch(t){case"input":Er(r),Yi(r,o,!0);break;case"textarea":Er(r),qi(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Qr)}r=l,n.updateQueue=r,r!==null&&(n.flags|=4)}else{i=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Xi(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(t,{is:r.is}):(e=i.createElement(t),t==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,t),e[gn]=n,e[or]=r,uu(e,n,!1,!1),n.stateNode=e;e:{switch(i=Wl(t,r),t){case"dialog":ae("cancel",e),ae("close",e),l=r;break;case"iframe":case"object":case"embed":ae("load",e),l=r;break;case"video":case"audio":for(l=0;l<tr.length;l++)ae(tr[l],e);l=r;break;case"source":ae("error",e),l=r;break;case"img":case"image":case"link":ae("error",e),ae("load",e),l=r;break;case"details":ae("toggle",e),l=r;break;case"input":Wi(e,r),l=Ol(e,r),ae("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=z({},r,{value:void 0}),ae("invalid",e);break;case"textarea":Qi(e,r),l=$l(e,r),ae("invalid",e);break;default:l=r}Vl(t,l),a=l;for(o in a)if(a.hasOwnProperty(o)){var c=a[o];o==="style"?ea(e,c):o==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Zi(e,c)):o==="children"?typeof c=="string"?(t!=="textarea"||c!=="")&&At(e,c):typeof c=="number"&&At(e,""+c):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(x.hasOwnProperty(o)?c!=null&&o==="onScroll"&&ae("scroll",e):c!=null&&pe(e,o,c,i))}switch(t){case"input":Er(e),Yi(e,r,!1);break;case"textarea":Er(e),qi(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ne(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?ct(e,!!r.multiple,o,!1):r.defaultValue!=null&&ct(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Qr)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Ie(n),null;case 6:if(e&&n.stateNode!=null)du(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(u(166));if(t=rt(cr.current),rt(vn.current),nl(n)){if(r=n.stateNode,t=n.memoizedProps,r[gn]=n,(o=r.nodeValue!==t)&&(e=Ye,e!==null))switch(e.tag){case 3:Yr(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Yr(r.nodeValue,t,(e.mode&1)!==0)}o&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[gn]=n,n.stateNode=r}return Ie(n),null;case 13:if(se(de),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ce&&Qe!==null&&(n.mode&1)!==0&&(n.flags&128)===0)ms(),Tt(),n.flags|=98560,o=!1;else if(o=nl(n),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(u(318));if(o=n.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(u(317));o[gn]=n}else Tt(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ie(n),o=!1}else sn!==null&&(ki(sn),sn=null),o=!0;if(!o)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(de.current&1)!==0?Se===0&&(Se=3):Ti())),n.updateQueue!==null&&(n.flags|=4),Ie(n),null);case 4:return It(),di(e,n),e===null&&rr(n.stateNode.containerInfo),Ie(n),null;case 10:return Oo(n.type._context),Ie(n),null;case 17:return je(n.type)&&qr(),Ie(n),null;case 19:if(se(de),o=n.memoizedState,o===null)return Ie(n),null;if(r=(n.flags&128)!==0,i=o.rendering,i===null)if(r)hr(o,!1);else{if(Se!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(i=al(e),i!==null){for(n.flags|=128,hr(o,!1),r=i.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)o=t,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return ie(de,de.current&1|2),n.child}e=e.sibling}o.tail!==null&&ve()>zt&&(n.flags|=128,r=!0,hr(o,!1),n.lanes=4194304)}else{if(!r)if(e=al(i),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),hr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!ce)return Ie(n),null}else 2*ve()-o.renderingStartTime>zt&&t!==1073741824&&(n.flags|=128,r=!0,hr(o,!1),n.lanes=4194304);o.isBackwards?(i.sibling=n.child,n.child=i):(t=o.last,t!==null?t.sibling=i:n.child=i,o.last=i)}return o.tail!==null?(n=o.tail,o.rendering=n,o.tail=n.sibling,o.renderingStartTime=ve(),n.sibling=null,t=de.current,ie(de,r?t&1|2:t&1),n):(Ie(n),null);case 22:case 23:return Ei(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&(n.mode&1)!==0?(Ge&1073741824)!==0&&(Ie(n),n.subtreeFlags&6&&(n.flags|=8192)):Ie(n),null;case 24:return null;case 25:return null}throw Error(u(156,n.tag))}function Hd(e,n){switch(zo(n),n.tag){case 1:return je(n.type)&&qr(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return It(),se(Ae),se(be),Ko(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return Vo(n),null;case 13:if(se(de),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(u(340));Tt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return se(de),null;case 4:return It(),null;case 10:return Oo(n.type._context),null;case 22:case 23:return Ei(),null;case 24:return null;default:return null}}var gl=!1,Re=!1,$d=typeof WeakSet=="function"?WeakSet:Set,N=null;function _t(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){he(e,n,r)}else t.current=null}function fi(e,n,t){try{t()}catch(r){he(e,n,r)}}var fu=!1;function Ud(e,n){if(Eo=Dr,e=Va(),go(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var l=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{t.nodeType,o.nodeType}catch{t=null;break e}var i=0,a=-1,c=-1,g=0,k=0,E=e,w=null;n:for(;;){for(var R;E!==t||l!==0&&E.nodeType!==3||(a=i+l),E!==o||r!==0&&E.nodeType!==3||(c=i+r),E.nodeType===3&&(i+=E.nodeValue.length),(R=E.firstChild)!==null;)w=E,E=R;for(;;){if(E===e)break n;if(w===t&&++g===l&&(a=i),w===o&&++k===r&&(c=i),(R=E.nextSibling)!==null)break;E=w,w=E.parentNode}E=R}t=a===-1||c===-1?null:{start:a,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(To={focusedElem:e,selectionRange:t},Dr=!1,N=n;N!==null;)if(n=N,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,N=e;else for(;N!==null;){n=N;try{var M=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(M!==null){var B=M.memoizedProps,ye=M.memoizedState,m=n.stateNode,d=m.getSnapshotBeforeUpdate(n.elementType===n.type?B:un(n.type,B),ye);m.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var h=n.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(u(163))}}catch(L){he(n,n.return,L)}if(e=n.sibling,e!==null){e.return=n.return,N=e;break}N=n.return}return M=fu,fu=!1,M}function gr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var o=l.destroy;l.destroy=void 0,o!==void 0&&fi(n,t,o)}l=l.next}while(l!==r)}}function vl(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function pi(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function pu(e){var n=e.alternate;n!==null&&(e.alternate=null,pu(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[gn],delete n[or],delete n[Io],delete n[Td],delete n[Ld])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function mu(e){return e.tag===5||e.tag===3||e.tag===4}function hu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||mu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function mi(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Qr));else if(r!==4&&(e=e.child,e!==null))for(mi(e,n,t),e=e.sibling;e!==null;)mi(e,n,t),e=e.sibling}function hi(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(hi(e,n,t),e=e.sibling;e!==null;)hi(e,n,t),e=e.sibling}var Te=null,cn=!1;function $n(e,n,t){for(t=t.child;t!==null;)gu(e,n,t),t=t.sibling}function gu(e,n,t){if(hn&&typeof hn.onCommitFiberUnmount=="function")try{hn.onCommitFiberUnmount(Rr,t)}catch{}switch(t.tag){case 5:Re||_t(t,n);case 6:var r=Te,l=cn;Te=null,$n(e,n,t),Te=r,cn=l,Te!==null&&(cn?(e=Te,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Te.removeChild(t.stateNode));break;case 18:Te!==null&&(cn?(e=Te,t=t.stateNode,e.nodeType===8?Po(e.parentNode,t):e.nodeType===1&&Po(e,t),Qt(e)):Po(Te,t.stateNode));break;case 4:r=Te,l=cn,Te=t.stateNode.containerInfo,cn=!0,$n(e,n,t),Te=r,cn=l;break;case 0:case 11:case 14:case 15:if(!Re&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var o=l,i=o.destroy;o=o.tag,i!==void 0&&((o&2)!==0||(o&4)!==0)&&fi(t,n,i),l=l.next}while(l!==r)}$n(e,n,t);break;case 1:if(!Re&&(_t(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(a){he(t,n,a)}$n(e,n,t);break;case 21:$n(e,n,t);break;case 22:t.mode&1?(Re=(r=Re)||t.memoizedState!==null,$n(e,n,t),Re=r):$n(e,n,t);break;default:$n(e,n,t)}}function vu(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new $d),n.forEach(function(r){var l=Zd.bind(null,e,r);t.has(r)||(t.add(r),r.then(l,l))})}}function dn(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var l=t[r];try{var o=e,i=n,a=i;e:for(;a!==null;){switch(a.tag){case 5:Te=a.stateNode,cn=!1;break e;case 3:Te=a.stateNode.containerInfo,cn=!0;break e;case 4:Te=a.stateNode.containerInfo,cn=!0;break e}a=a.return}if(Te===null)throw Error(u(160));gu(o,i,l),Te=null,cn=!1;var c=l.alternate;c!==null&&(c.return=null),l.return=null}catch(g){he(l,n,g)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)yu(n,e),n=n.sibling}function yu(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(dn(n,e),xn(e),r&4){try{gr(3,e,e.return),vl(3,e)}catch(B){he(e,e.return,B)}try{gr(5,e,e.return)}catch(B){he(e,e.return,B)}}break;case 1:dn(n,e),xn(e),r&512&&t!==null&&_t(t,t.return);break;case 5:if(dn(n,e),xn(e),r&512&&t!==null&&_t(t,t.return),e.flags&32){var l=e.stateNode;try{At(l,"")}catch(B){he(e,e.return,B)}}if(r&4&&(l=e.stateNode,l!=null)){var o=e.memoizedProps,i=t!==null?t.memoizedProps:o,a=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&Ki(l,o),Wl(a,i);var g=Wl(a,o);for(i=0;i<c.length;i+=2){var k=c[i],E=c[i+1];k==="style"?ea(l,E):k==="dangerouslySetInnerHTML"?Zi(l,E):k==="children"?At(l,E):pe(l,k,E,g)}switch(a){case"input":Fl(l,o);break;case"textarea":Gi(l,o);break;case"select":var w=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!o.multiple;var R=o.value;R!=null?ct(l,!!o.multiple,R,!1):w!==!!o.multiple&&(o.defaultValue!=null?ct(l,!!o.multiple,o.defaultValue,!0):ct(l,!!o.multiple,o.multiple?[]:"",!1))}l[or]=o}catch(B){he(e,e.return,B)}}break;case 6:if(dn(n,e),xn(e),r&4){if(e.stateNode===null)throw Error(u(162));l=e.stateNode,o=e.memoizedProps;try{l.nodeValue=o}catch(B){he(e,e.return,B)}}break;case 3:if(dn(n,e),xn(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Qt(n.containerInfo)}catch(B){he(e,e.return,B)}break;case 4:dn(n,e),xn(e);break;case 13:dn(n,e),xn(e),l=e.child,l.flags&8192&&(o=l.memoizedState!==null,l.stateNode.isHidden=o,!o||l.alternate!==null&&l.alternate.memoizedState!==null||(yi=ve())),r&4&&vu(e);break;case 22:if(k=t!==null&&t.memoizedState!==null,e.mode&1?(Re=(g=Re)||k,dn(n,e),Re=g):dn(n,e),xn(e),r&8192){if(g=e.memoizedState!==null,(e.stateNode.isHidden=g)&&!k&&(e.mode&1)!==0)for(N=e,k=e.child;k!==null;){for(E=N=k;N!==null;){switch(w=N,R=w.child,w.tag){case 0:case 11:case 14:case 15:gr(4,w,w.return);break;case 1:_t(w,w.return);var M=w.stateNode;if(typeof M.componentWillUnmount=="function"){r=w,t=w.return;try{n=r,M.props=n.memoizedProps,M.state=n.memoizedState,M.componentWillUnmount()}catch(B){he(r,t,B)}}break;case 5:_t(w,w.return);break;case 22:if(w.memoizedState!==null){Su(E);continue}}R!==null?(R.return=w,N=R):Su(E)}k=k.sibling}e:for(k=null,E=e;;){if(E.tag===5){if(k===null){k=E;try{l=E.stateNode,g?(o=l.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=E.stateNode,c=E.memoizedProps.style,i=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=Ji("display",i))}catch(B){he(e,e.return,B)}}}else if(E.tag===6){if(k===null)try{E.stateNode.nodeValue=g?"":E.memoizedProps}catch(B){he(e,e.return,B)}}else if((E.tag!==22&&E.tag!==23||E.memoizedState===null||E===e)&&E.child!==null){E.child.return=E,E=E.child;continue}if(E===e)break e;for(;E.sibling===null;){if(E.return===null||E.return===e)break e;k===E&&(k=null),E=E.return}k===E&&(k=null),E.sibling.return=E.return,E=E.sibling}}break;case 19:dn(n,e),xn(e),r&4&&vu(e);break;case 21:break;default:dn(n,e),xn(e)}}function xn(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(mu(t)){var r=t;break e}t=t.return}throw Error(u(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(At(l,""),r.flags&=-33);var o=hu(e);hi(e,o,l);break;case 3:case 4:var i=r.stateNode.containerInfo,a=hu(e);mi(e,a,i);break;default:throw Error(u(161))}}catch(c){he(e,e.return,c)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Vd(e,n,t){N=e,xu(e)}function xu(e,n,t){for(var r=(e.mode&1)!==0;N!==null;){var l=N,o=l.child;if(l.tag===22&&r){var i=l.memoizedState!==null||gl;if(!i){var a=l.alternate,c=a!==null&&a.memoizedState!==null||Re;a=gl;var g=Re;if(gl=i,(Re=c)&&!g)for(N=l;N!==null;)i=N,c=i.child,i.tag===22&&i.memoizedState!==null?ku(l):c!==null?(c.return=i,N=c):ku(l);for(;o!==null;)N=o,xu(o),o=o.sibling;N=l,gl=a,Re=g}wu(e)}else(l.subtreeFlags&8772)!==0&&o!==null?(o.return=l,N=o):wu(e)}}function wu(e){for(;N!==null;){var n=N;if((n.flags&8772)!==0){var t=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Re||vl(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!Re)if(t===null)r.componentDidMount();else{var l=n.elementType===n.type?t.memoizedProps:un(n.type,t.memoizedProps);r.componentDidUpdate(l,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=n.updateQueue;o!==null&&Ss(n,o,r);break;case 3:var i=n.updateQueue;if(i!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Ss(n,i,t)}break;case 5:var a=n.stateNode;if(t===null&&n.flags&4){t=a;var c=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&t.focus();break;case"img":c.src&&(t.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var g=n.alternate;if(g!==null){var k=g.memoizedState;if(k!==null){var E=k.dehydrated;E!==null&&Qt(E)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(u(163))}Re||n.flags&512&&pi(n)}catch(w){he(n,n.return,w)}}if(n===e){N=null;break}if(t=n.sibling,t!==null){t.return=n.return,N=t;break}N=n.return}}function Su(e){for(;N!==null;){var n=N;if(n===e){N=null;break}var t=n.sibling;if(t!==null){t.return=n.return,N=t;break}N=n.return}}function ku(e){for(;N!==null;){var n=N;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{vl(4,n)}catch(c){he(n,t,c)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var l=n.return;try{r.componentDidMount()}catch(c){he(n,l,c)}}var o=n.return;try{pi(n)}catch(c){he(n,o,c)}break;case 5:var i=n.return;try{pi(n)}catch(c){he(n,i,c)}}}catch(c){he(n,n.return,c)}if(n===e){N=null;break}var a=n.sibling;if(a!==null){a.return=n.return,N=a;break}N=n.return}}var Wd=Math.ceil,yl=ge.ReactCurrentDispatcher,gi=ge.ReactCurrentOwner,tn=ge.ReactCurrentBatchConfig,G=0,Ce=null,xe=null,Le=0,Ge=0,Nt=An(0),Se=0,vr=null,ot=0,xl=0,vi=0,yr=null,Fe=null,yi=0,zt=1/0,Pn=null,wl=!1,xi=null,Un=null,Sl=!1,Vn=null,kl=0,xr=0,wi=null,Cl=-1,El=0;function Me(){return(G&6)!==0?ve():Cl!==-1?Cl:Cl=ve()}function Wn(e){return(e.mode&1)===0?1:(G&2)!==0&&Le!==0?Le&-Le:Pd.transition!==null?(El===0&&(El=ha()),El):(e=te,e!==0||(e=window.event,e=e===void 0?16:Ea(e.type)),e)}function fn(e,n,t,r){if(50<xr)throw xr=0,wi=null,Error(u(185));Ut(e,t,r),((G&2)===0||e!==Ce)&&(e===Ce&&((G&2)===0&&(xl|=t),Se===4&&Kn(e,Le)),He(e,r),t===1&&G===0&&(n.mode&1)===0&&(zt=ve()+500,Zr&&On()))}function He(e,n){var t=e.callbackNode;Pc(e,n);var r=zr(e,e===Ce?Le:0);if(r===0)t!==null&&fa(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&fa(t),n===1)e.tag===0?bd(Eu.bind(null,e)):us(Eu.bind(null,e)),Cd(function(){(G&6)===0&&On()}),t=null;else{switch(ga(r)){case 1:t=Zl;break;case 4:t=pa;break;case 16:t=Ir;break;case 536870912:t=ma;break;default:t=Ir}t=Nu(t,Cu.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Cu(e,n){if(Cl=-1,El=0,(G&6)!==0)throw Error(u(327));var t=e.callbackNode;if(Mt()&&e.callbackNode!==t)return null;var r=zr(e,e===Ce?Le:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||n)n=Tl(e,r);else{n=r;var l=G;G|=2;var o=Lu();(Ce!==e||Le!==n)&&(Pn=null,zt=ve()+500,at(e,n));do try{Qd();break}catch(a){Tu(e,a)}while(!0);jo(),yl.current=o,G=l,xe!==null?n=0:(Ce=null,Le=0,n=Se)}if(n!==0){if(n===2&&(l=Jl(e),l!==0&&(r=l,n=Si(e,l))),n===1)throw t=vr,at(e,0),Kn(e,r),He(e,ve()),t;if(n===6)Kn(e,r);else{if(l=e.current.alternate,(r&30)===0&&!Kd(l)&&(n=Tl(e,r),n===2&&(o=Jl(e),o!==0&&(r=o,n=Si(e,o))),n===1))throw t=vr,at(e,0),Kn(e,r),He(e,ve()),t;switch(e.finishedWork=l,e.finishedLanes=r,n){case 0:case 1:throw Error(u(345));case 2:st(e,Fe,Pn);break;case 3:if(Kn(e,r),(r&130023424)===r&&(n=yi+500-ve(),10<n)){if(zr(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){Me(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=bo(st.bind(null,e,Fe,Pn),n);break}st(e,Fe,Pn);break;case 4:if(Kn(e,r),(r&4194240)===r)break;for(n=e.eventTimes,l=-1;0<r;){var i=31-on(r);o=1<<i,i=n[i],i>l&&(l=i),r&=~o}if(r=l,r=ve()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Wd(r/1960))-r,10<r){e.timeoutHandle=bo(st.bind(null,e,Fe,Pn),r);break}st(e,Fe,Pn);break;case 5:st(e,Fe,Pn);break;default:throw Error(u(329))}}}return He(e,ve()),e.callbackNode===t?Cu.bind(null,e):null}function Si(e,n){var t=yr;return e.current.memoizedState.isDehydrated&&(at(e,n).flags|=256),e=Tl(e,n),e!==2&&(n=Fe,Fe=t,n!==null&&ki(n)),e}function ki(e){Fe===null?Fe=e:Fe.push.apply(Fe,e)}function Kd(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var l=t[r],o=l.getSnapshot;l=l.value;try{if(!an(o(),l))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Kn(e,n){for(n&=~vi,n&=~xl,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-on(n),r=1<<t;e[t]=-1,n&=~r}}function Eu(e){if((G&6)!==0)throw Error(u(327));Mt();var n=zr(e,0);if((n&1)===0)return He(e,ve()),null;var t=Tl(e,n);if(e.tag!==0&&t===2){var r=Jl(e);r!==0&&(n=r,t=Si(e,r))}if(t===1)throw t=vr,at(e,0),Kn(e,n),He(e,ve()),t;if(t===6)throw Error(u(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,st(e,Fe,Pn),He(e,ve()),null}function Ci(e,n){var t=G;G|=1;try{return e(n)}finally{G=t,G===0&&(zt=ve()+500,Zr&&On())}}function it(e){Vn!==null&&Vn.tag===0&&(G&6)===0&&Mt();var n=G;G|=1;var t=tn.transition,r=te;try{if(tn.transition=null,te=1,e)return e()}finally{te=r,tn.transition=t,G=n,(G&6)===0&&On()}}function Ei(){Ge=Nt.current,se(Nt)}function at(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,kd(t)),xe!==null)for(t=xe.return;t!==null;){var r=t;switch(zo(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&qr();break;case 3:It(),se(Ae),se(be),Ko();break;case 5:Vo(r);break;case 4:It();break;case 13:se(de);break;case 19:se(de);break;case 10:Oo(r.type._context);break;case 22:case 23:Ei()}t=t.return}if(Ce=e,xe=e=Yn(e.current,null),Le=Ge=n,Se=0,vr=null,vi=xl=ot=0,Fe=yr=null,tt!==null){for(n=0;n<tt.length;n++)if(t=tt[n],r=t.interleaved,r!==null){t.interleaved=null;var l=r.next,o=t.pending;if(o!==null){var i=o.next;o.next=l,r.next=i}t.pending=r}tt=null}return e}function Tu(e,n){do{var t=xe;try{if(jo(),sl.current=fl,ul){for(var r=fe.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}ul=!1}if(lt=0,ke=we=fe=null,dr=!1,fr=0,gi.current=null,t===null||t.return===null){Se=1,vr=n,xe=null;break}e:{var o=e,i=t.return,a=t,c=n;if(n=Le,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var g=c,k=a,E=k.tag;if((k.mode&1)===0&&(E===0||E===11||E===15)){var w=k.alternate;w?(k.updateQueue=w.updateQueue,k.memoizedState=w.memoizedState,k.lanes=w.lanes):(k.updateQueue=null,k.memoizedState=null)}var R=qs(i);if(R!==null){R.flags&=-257,Xs(R,i,a,o,n),R.mode&1&&Gs(o,g,n),n=R,c=g;var M=n.updateQueue;if(M===null){var B=new Set;B.add(c),n.updateQueue=B}else M.add(c);break e}else{if((n&1)===0){Gs(o,g,n),Ti();break e}c=Error(u(426))}}else if(ce&&a.mode&1){var ye=qs(i);if(ye!==null){(ye.flags&65536)===0&&(ye.flags|=256),Xs(ye,i,a,o,n),Do(Rt(c,a));break e}}o=c=Rt(c,a),Se!==4&&(Se=2),yr===null?yr=[o]:yr.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,n&=-n,o.lanes|=n;var m=Ys(o,c,n);ws(o,m);break e;case 1:a=c;var d=o.type,h=o.stateNode;if((o.flags&128)===0&&(typeof d.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Un===null||!Un.has(h)))){o.flags|=65536,n&=-n,o.lanes|=n;var L=Qs(o,a,n);ws(o,L);break e}}o=o.return}while(o!==null)}Pu(t)}catch(A){n=A,xe===t&&t!==null&&(xe=t=t.return);continue}break}while(!0)}function Lu(){var e=yl.current;return yl.current=fl,e===null?fl:e}function Ti(){(Se===0||Se===3||Se===2)&&(Se=4),Ce===null||(ot&268435455)===0&&(xl&268435455)===0||Kn(Ce,Le)}function Tl(e,n){var t=G;G|=2;var r=Lu();(Ce!==e||Le!==n)&&(Pn=null,at(e,n));do try{Yd();break}catch(l){Tu(e,l)}while(!0);if(jo(),G=t,yl.current=r,xe!==null)throw Error(u(261));return Ce=null,Le=0,Se}function Yd(){for(;xe!==null;)bu(xe)}function Qd(){for(;xe!==null&&!xc();)bu(xe)}function bu(e){var n=_u(e.alternate,e,Ge);e.memoizedProps=e.pendingProps,n===null?Pu(e):xe=n,gi.current=null}function Pu(e){var n=e;do{var t=n.alternate;if(e=n.return,(n.flags&32768)===0){if(t=Fd(t,n,Ge),t!==null){xe=t;return}}else{if(t=Hd(t,n),t!==null){t.flags&=32767,xe=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Se=6,xe=null;return}}if(n=n.sibling,n!==null){xe=n;return}xe=n=e}while(n!==null);Se===0&&(Se=5)}function st(e,n,t){var r=te,l=tn.transition;try{tn.transition=null,te=1,Gd(e,n,t,r)}finally{tn.transition=l,te=r}return null}function Gd(e,n,t,r){do Mt();while(Vn!==null);if((G&6)!==0)throw Error(u(327));t=e.finishedWork;var l=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(u(177));e.callbackNode=null,e.callbackPriority=0;var o=t.lanes|t.childLanes;if(Ic(e,o),e===Ce&&(xe=Ce=null,Le=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||Sl||(Sl=!0,Nu(Ir,function(){return Mt(),null})),o=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||o){o=tn.transition,tn.transition=null;var i=te;te=1;var a=G;G|=4,gi.current=null,Ud(e,t),yu(t,e),hd(To),Dr=!!Eo,To=Eo=null,e.current=t,Vd(t),wc(),G=a,te=i,tn.transition=o}else e.current=t;if(Sl&&(Sl=!1,Vn=e,kl=l),o=e.pendingLanes,o===0&&(Un=null),Cc(t.stateNode),He(e,ve()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)l=n[t],r(l.value,{componentStack:l.stack,digest:l.digest});if(wl)throw wl=!1,e=xi,xi=null,e;return(kl&1)!==0&&e.tag!==0&&Mt(),o=e.pendingLanes,(o&1)!==0?e===wi?xr++:(xr=0,wi=e):xr=0,On(),null}function Mt(){if(Vn!==null){var e=ga(kl),n=tn.transition,t=te;try{if(tn.transition=null,te=16>e?16:e,Vn===null)var r=!1;else{if(e=Vn,Vn=null,kl=0,(G&6)!==0)throw Error(u(331));var l=G;for(G|=4,N=e.current;N!==null;){var o=N,i=o.child;if((N.flags&16)!==0){var a=o.deletions;if(a!==null){for(var c=0;c<a.length;c++){var g=a[c];for(N=g;N!==null;){var k=N;switch(k.tag){case 0:case 11:case 15:gr(8,k,o)}var E=k.child;if(E!==null)E.return=k,N=E;else for(;N!==null;){k=N;var w=k.sibling,R=k.return;if(pu(k),k===g){N=null;break}if(w!==null){w.return=R,N=w;break}N=R}}}var M=o.alternate;if(M!==null){var B=M.child;if(B!==null){M.child=null;do{var ye=B.sibling;B.sibling=null,B=ye}while(B!==null)}}N=o}}if((o.subtreeFlags&2064)!==0&&i!==null)i.return=o,N=i;else e:for(;N!==null;){if(o=N,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:gr(9,o,o.return)}var m=o.sibling;if(m!==null){m.return=o.return,N=m;break e}N=o.return}}var d=e.current;for(N=d;N!==null;){i=N;var h=i.child;if((i.subtreeFlags&2064)!==0&&h!==null)h.return=i,N=h;else e:for(i=d;N!==null;){if(a=N,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:vl(9,a)}}catch(A){he(a,a.return,A)}if(a===i){N=null;break e}var L=a.sibling;if(L!==null){L.return=a.return,N=L;break e}N=a.return}}if(G=l,On(),hn&&typeof hn.onPostCommitFiberRoot=="function")try{hn.onPostCommitFiberRoot(Rr,e)}catch{}r=!0}return r}finally{te=t,tn.transition=n}}return!1}function Iu(e,n,t){n=Rt(t,n),n=Ys(e,n,1),e=Hn(e,n,1),n=Me(),e!==null&&(Ut(e,1,n),He(e,n))}function he(e,n,t){if(e.tag===3)Iu(e,e,t);else for(;n!==null;){if(n.tag===3){Iu(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Un===null||!Un.has(r))){e=Rt(t,e),e=Qs(n,e,1),n=Hn(n,e,1),e=Me(),n!==null&&(Ut(n,1,e),He(n,e));break}}n=n.return}}function qd(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=Me(),e.pingedLanes|=e.suspendedLanes&t,Ce===e&&(Le&t)===t&&(Se===4||Se===3&&(Le&130023424)===Le&&500>ve()-yi?at(e,0):vi|=t),He(e,n)}function Ru(e,n){n===0&&((e.mode&1)===0?n=1:(n=Nr,Nr<<=1,(Nr&130023424)===0&&(Nr=4194304)));var t=Me();e=Tn(e,n),e!==null&&(Ut(e,n,t),He(e,t))}function Xd(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Ru(e,t)}function Zd(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(u(314))}r!==null&&r.delete(n),Ru(e,t)}var _u;_u=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Ae.current)Oe=!0;else{if((e.lanes&t)===0&&(n.flags&128)===0)return Oe=!1,Od(e,n,t);Oe=(e.flags&131072)!==0}else Oe=!1,ce&&(n.flags&1048576)!==0&&cs(n,el,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;hl(e,n),e=n.pendingProps;var l=kt(n,be.current);Pt(n,t),l=Go(null,n,r,e,l,t);var o=qo();return n.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,je(r)?(o=!0,Xr(n)):o=!1,n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,$o(n),l.updater=pl,n.stateNode=l,l._reactInternals=n,ti(n,r,e,t),n=ii(null,n,r,!0,o,t)):(n.tag=0,ce&&o&&No(n),ze(null,n,l,t),n=n.child),n;case 16:r=n.elementType;e:{switch(hl(e,n),e=n.pendingProps,l=r._init,r=l(r._payload),n.type=r,l=n.tag=ef(r),e=un(r,e),l){case 0:n=oi(null,n,r,e,t);break e;case 1:n=ru(null,n,r,e,t);break e;case 11:n=Zs(null,n,r,e,t);break e;case 14:n=Js(null,n,r,un(r.type,e),t);break e}throw Error(u(306,r,""))}return n;case 0:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:un(r,l),oi(e,n,r,l,t);case 1:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:un(r,l),ru(e,n,r,l,t);case 3:e:{if(lu(n),e===null)throw Error(u(387));r=n.pendingProps,o=n.memoizedState,l=o.element,xs(e,n),il(n,r,null,t);var i=n.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},n.updateQueue.baseState=o,n.memoizedState=o,n.flags&256){l=Rt(Error(u(423)),n),n=ou(e,n,r,t,l);break e}else if(r!==l){l=Rt(Error(u(424)),n),n=ou(e,n,r,t,l);break e}else for(Qe=Dn(n.stateNode.containerInfo.firstChild),Ye=n,ce=!0,sn=null,t=vs(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Tt(),r===l){n=bn(e,n,t);break e}ze(e,n,r,t)}n=n.child}return n;case 5:return ks(n),e===null&&Bo(n),r=n.type,l=n.pendingProps,o=e!==null?e.memoizedProps:null,i=l.children,Lo(r,l)?i=null:o!==null&&Lo(r,o)&&(n.flags|=32),tu(e,n),ze(e,n,i,t),n.child;case 6:return e===null&&Bo(n),null;case 13:return iu(e,n,t);case 4:return Uo(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Lt(n,null,r,t):ze(e,n,r,t),n.child;case 11:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:un(r,l),Zs(e,n,r,l,t);case 7:return ze(e,n,n.pendingProps,t),n.child;case 8:return ze(e,n,n.pendingProps.children,t),n.child;case 12:return ze(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,l=n.pendingProps,o=n.memoizedProps,i=l.value,ie(rl,r._currentValue),r._currentValue=i,o!==null)if(an(o.value,i)){if(o.children===l.children&&!Ae.current){n=bn(e,n,t);break e}}else for(o=n.child,o!==null&&(o.return=n);o!==null;){var a=o.dependencies;if(a!==null){i=o.child;for(var c=a.firstContext;c!==null;){if(c.context===r){if(o.tag===1){c=Ln(-1,t&-t),c.tag=2;var g=o.updateQueue;if(g!==null){g=g.shared;var k=g.pending;k===null?c.next=c:(c.next=k.next,k.next=c),g.pending=c}}o.lanes|=t,c=o.alternate,c!==null&&(c.lanes|=t),Fo(o.return,t,n),a.lanes|=t;break}c=c.next}}else if(o.tag===10)i=o.type===n.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(u(341));i.lanes|=t,a=i.alternate,a!==null&&(a.lanes|=t),Fo(i,t,n),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===n){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}ze(e,n,l.children,t),n=n.child}return n;case 9:return l=n.type,r=n.pendingProps.children,Pt(n,t),l=en(l),r=r(l),n.flags|=1,ze(e,n,r,t),n.child;case 14:return r=n.type,l=un(r,n.pendingProps),l=un(r.type,l),Js(e,n,r,l,t);case 15:return eu(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:un(r,l),hl(e,n),n.tag=1,je(r)?(e=!0,Xr(n)):e=!1,Pt(n,t),Ws(n,r,l),ti(n,r,l,t),ii(null,n,r,!0,e,t);case 19:return su(e,n,t);case 22:return nu(e,n,t)}throw Error(u(156,n.tag))};function Nu(e,n){return da(e,n)}function Jd(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function rn(e,n,t,r){return new Jd(e,n,t,r)}function Li(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ef(e){if(typeof e=="function")return Li(e)?1:0;if(e!=null){if(e=e.$$typeof,e===pn)return 11;if(e===mn)return 14}return 2}function Yn(e,n){var t=e.alternate;return t===null?(t=rn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Ll(e,n,t,r,l,o){var i=2;if(r=e,typeof e=="function")Li(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Be:return ut(t.children,l,o,n);case Xe:i=8,l|=8;break;case In:return e=rn(12,t,n,l|2),e.elementType=In,e.lanes=o,e;case Ve:return e=rn(13,t,n,l),e.elementType=Ve,e.lanes=o,e;case ln:return e=rn(19,t,n,l),e.elementType=ln,e.lanes=o,e;case me:return bl(t,l,o,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case wn:i=10;break e;case qn:i=9;break e;case pn:i=11;break e;case mn:i=14;break e;case De:i=16,r=null;break e}throw Error(u(130,e==null?e:typeof e,""))}return n=rn(i,t,n,l),n.elementType=e,n.type=r,n.lanes=o,n}function ut(e,n,t,r){return e=rn(7,e,r,n),e.lanes=t,e}function bl(e,n,t,r){return e=rn(22,e,r,n),e.elementType=me,e.lanes=t,e.stateNode={isHidden:!1},e}function bi(e,n,t){return e=rn(6,e,null,n),e.lanes=t,e}function Pi(e,n,t){return n=rn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function nf(e,n,t,r,l){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=eo(0),this.expirationTimes=eo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=eo(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Ii(e,n,t,r,l,o,i,a,c){return e=new nf(e,n,t,a,c),n===1?(n=1,o===!0&&(n|=8)):n=0,o=rn(3,null,null,n),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},$o(o),e}function tf(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ne,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function zu(e){if(!e)return jn;e=e._reactInternals;e:{if(Xn(e)!==e||e.tag!==1)throw Error(u(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(je(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(u(171))}if(e.tag===1){var t=e.type;if(je(t))return as(e,t,n)}return n}function Mu(e,n,t,r,l,o,i,a,c){return e=Ii(t,r,!0,e,l,o,i,a,c),e.context=zu(null),t=e.current,r=Me(),l=Wn(t),o=Ln(r,l),o.callback=n??null,Hn(t,o,l),e.current.lanes=l,Ut(e,l,r),He(e,r),e}function Pl(e,n,t,r){var l=n.current,o=Me(),i=Wn(l);return t=zu(t),n.context===null?n.context=t:n.pendingContext=t,n=Ln(o,i),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Hn(l,n,i),e!==null&&(fn(e,l,i,o),ol(e,l,i)),i}function Il(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Bu(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Ri(e,n){Bu(e,n),(e=e.alternate)&&Bu(e,n)}function rf(){return null}var Du=typeof reportError=="function"?reportError:function(e){console.error(e)};function _i(e){this._internalRoot=e}Rl.prototype.render=_i.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(u(409));Pl(e,n,null,null)},Rl.prototype.unmount=_i.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;it(function(){Pl(null,e,null,null)}),n[Sn]=null}};function Rl(e){this._internalRoot=e}Rl.prototype.unstable_scheduleHydration=function(e){if(e){var n=xa();e={blockedOn:null,target:e,priority:n};for(var t=0;t<zn.length&&n!==0&&n<zn[t].priority;t++);zn.splice(t,0,e),t===0&&ka(e)}};function Ni(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Au(){}function lf(e,n,t,r,l){if(l){if(typeof r=="function"){var o=r;r=function(){var g=Il(i);o.call(g)}}var i=Mu(n,r,e,0,null,!1,!1,"",Au);return e._reactRootContainer=i,e[Sn]=i.current,rr(e.nodeType===8?e.parentNode:e),it(),i}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var a=r;r=function(){var g=Il(c);a.call(g)}}var c=Ii(e,0,!1,null,null,!1,!1,"",Au);return e._reactRootContainer=c,e[Sn]=c.current,rr(e.nodeType===8?e.parentNode:e),it(function(){Pl(n,c,t,r)}),c}function Nl(e,n,t,r,l){var o=t._reactRootContainer;if(o){var i=o;if(typeof l=="function"){var a=l;l=function(){var c=Il(i);a.call(c)}}Pl(n,i,e,l)}else i=lf(t,n,e,l,r);return Il(i)}va=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=$t(n.pendingLanes);t!==0&&(no(n,t|1),He(n,ve()),(G&6)===0&&(zt=ve()+500,On()))}break;case 13:it(function(){var r=Tn(e,1);if(r!==null){var l=Me();fn(r,e,1,l)}}),Ri(e,1)}},to=function(e){if(e.tag===13){var n=Tn(e,134217728);if(n!==null){var t=Me();fn(n,e,134217728,t)}Ri(e,134217728)}},ya=function(e){if(e.tag===13){var n=Wn(e),t=Tn(e,n);if(t!==null){var r=Me();fn(t,e,n,r)}Ri(e,n)}},xa=function(){return te},wa=function(e,n){var t=te;try{return te=e,n()}finally{te=t}},Ql=function(e,n,t){switch(n){case"input":if(Fl(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var l=Gr(r);if(!l)throw Error(u(90));Vi(r),Fl(r,l)}}}break;case"textarea":Gi(e,t);break;case"select":n=t.value,n!=null&&ct(e,!!t.multiple,n,!1)}},la=Ci,oa=it;var of={usingClientEntryPoint:!1,Events:[ir,wt,Gr,ta,ra,Ci]},wr={findFiberByHostInstance:Zn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},af={bundleType:wr.bundleType,version:wr.version,rendererPackageName:wr.rendererPackageName,rendererConfig:wr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ge.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ua(e),e===null?null:e.stateNode},findFiberByHostInstance:wr.findFiberByHostInstance||rf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zl.isDisabled&&zl.supportsFiber)try{Rr=zl.inject(af),hn=zl}catch{}}return $e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=of,$e.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ni(n))throw Error(u(200));return tf(e,n,null,t)},$e.createRoot=function(e,n){if(!Ni(e))throw Error(u(299));var t=!1,r="",l=Du;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=Ii(e,1,!1,null,null,t,!1,r,l),e[Sn]=n.current,rr(e.nodeType===8?e.parentNode:e),new _i(n)},$e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=ua(n),e=e===null?null:e.stateNode,e},$e.flushSync=function(e){return it(e)},$e.hydrate=function(e,n,t){if(!_l(n))throw Error(u(200));return Nl(null,e,n,!0,t)},$e.hydrateRoot=function(e,n,t){if(!Ni(e))throw Error(u(405));var r=t!=null&&t.hydratedSources||null,l=!1,o="",i=Du;if(t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),n=Mu(n,null,e,1,t??null,l,!1,o,i),e[Sn]=n.current,rr(e),r)for(e=0;e<r.length;e++)t=r[e],l=t._getVersion,l=l(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,l]:n.mutableSourceEagerHydrationData.push(t,l);return new Rl(n)},$e.render=function(e,n,t){if(!_l(n))throw Error(u(200));return Nl(null,e,n,!1,t)},$e.unmountComponentAtNode=function(e){if(!_l(e))throw Error(u(40));return e._reactRootContainer?(it(function(){Nl(null,null,e,!1,function(){e._reactRootContainer=null,e[Sn]=null})}),!0):!1},$e.unstable_batchedUpdates=Ci,$e.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!_l(t))throw Error(u(200));if(e==null||e._reactInternals===void 0)throw Error(u(38));return Nl(e,n,t,!1,r)},$e.version="18.3.1-next-f1338f8080-20240426",$e}var Wu;function rc(){if(Wu)return Bi.exports;Wu=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(f){console.error(f)}}return s(),Bi.exports=vf(),Bi.exports}var Ku;function yf(){if(Ku)return Ml;Ku=1;var s=rc();return Ml.createRoot=s.createRoot,Ml.hydrateRoot=s.hydrateRoot,Ml}var xf=yf();const wf=tc(xf);rc();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Bl(){return Bl=Object.assign?Object.assign.bind():function(s){for(var f=1;f<arguments.length;f++){var u=arguments[f];for(var v in u)({}).hasOwnProperty.call(u,v)&&(s[v]=u[v])}return s},Bl.apply(null,arguments)}var Gn;(function(s){s.Pop="POP",s.Push="PUSH",s.Replace="REPLACE"})(Gn||(Gn={}));const Yu="popstate";function Sf(s){s===void 0&&(s={});function f(x,y){let{pathname:C="/",search:b="",hash:T=""}=Cr(x.location.hash.substr(1));return!C.startsWith("/")&&!C.startsWith(".")&&(C="/"+C),ji("",{pathname:C,search:b,hash:T},y.state&&y.state.usr||null,y.state&&y.state.key||"default")}function u(x,y){let C=x.document.querySelector("base"),b="";if(C&&C.getAttribute("href")){let T=x.location.href,D=T.indexOf("#");b=D===-1?T:T.slice(0,D)}return b+"#"+(typeof y=="string"?y:lc(y))}function v(x,y){Hi(x.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(y)+")")}return Cf(f,u,v,s)}function Ue(s,f){if(s===!1||s===null||typeof s>"u")throw new Error(f)}function Hi(s,f){if(!s){typeof console<"u"&&console.warn(f);try{throw new Error(f)}catch{}}}function kf(){return Math.random().toString(36).substr(2,8)}function Qu(s,f){return{usr:s.state,key:s.key,idx:f}}function ji(s,f,u,v){return u===void 0&&(u=null),Bl({pathname:typeof s=="string"?s:s.pathname,search:"",hash:""},typeof f=="string"?Cr(f):f,{state:u,key:f&&f.key||v||kf()})}function lc(s){let{pathname:f="/",search:u="",hash:v=""}=s;return u&&u!=="?"&&(f+=u.charAt(0)==="?"?u:"?"+u),v&&v!=="#"&&(f+=v.charAt(0)==="#"?v:"#"+v),f}function Cr(s){let f={};if(s){let u=s.indexOf("#");u>=0&&(f.hash=s.substr(u),s=s.substr(0,u));let v=s.indexOf("?");v>=0&&(f.search=s.substr(v),s=s.substr(0,v)),s&&(f.pathname=s)}return f}function Cf(s,f,u,v){v===void 0&&(v={});let{window:x=document.defaultView,v5Compat:y=!1}=v,C=x.history,b=Gn.Pop,T=null,D=j();D==null&&(D=0,C.replaceState(Bl({},C.state,{idx:D}),""));function j(){return(C.state||{idx:null}).idx}function _(){b=Gn.Pop;let I=j(),re=I==null?null:I-D;D=I,T&&T({action:b,location:U.location,delta:re})}function V(I,re){b=Gn.Push;let le=ji(U.location,I,re);u&&u(le,I),D=j()+1;let pe=Qu(le,D),ge=U.createHref(le);try{C.pushState(pe,"",ge)}catch(_e){if(_e instanceof DOMException&&_e.name==="DataCloneError")throw _e;x.location.assign(ge)}y&&T&&T({action:b,location:U.location,delta:1})}function ee(I,re){b=Gn.Replace;let le=ji(U.location,I,re);u&&u(le,I),D=j();let pe=Qu(le,D),ge=U.createHref(le);C.replaceState(pe,"",ge),y&&T&&T({action:b,location:U.location,delta:0})}function J(I){let re=x.location.origin!=="null"?x.location.origin:x.location.href,le=typeof I=="string"?I:lc(I);return le=le.replace(/ $/,"%20"),Ue(re,"No window.location.(origin|href) available to create URL for href: "+le),new URL(le,re)}let U={get action(){return b},get location(){return s(x,C)},listen(I){if(T)throw new Error("A history only accepts one active listener");return x.addEventListener(Yu,_),T=I,()=>{x.removeEventListener(Yu,_),T=null}},createHref(I){return f(x,I)},createURL:J,encodeLocation(I){let re=J(I);return{pathname:re.pathname,search:re.search,hash:re.hash}},push:V,replace:ee,go(I){return C.go(I)}};return U}var Gu;(function(s){s.data="data",s.deferred="deferred",s.redirect="redirect",s.error="error"})(Gu||(Gu={}));function Ef(s,f,u){return u===void 0&&(u="/"),Tf(s,f,u)}function Tf(s,f,u,v){let x=typeof f=="string"?Cr(f):f,y=ac(x.pathname||"/",u);if(y==null)return null;let C=oc(s);Lf(C);let b=null,T=jf(y);for(let D=0;b==null&&D<C.length;++D)b=Bf(C[D],T);return b}function oc(s,f,u,v){f===void 0&&(f=[]),u===void 0&&(u=[]),v===void 0&&(v="");let x=(y,C,b)=>{let T={relativePath:b===void 0?y.path||"":b,caseSensitive:y.caseSensitive===!0,childrenIndex:C,route:y};T.relativePath.startsWith("/")&&(Ue(T.relativePath.startsWith(v),'Absolute route path "'+T.relativePath+'" nested under path '+('"'+v+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),T.relativePath=T.relativePath.slice(v.length));let D=Bt([v,T.relativePath]),j=u.concat(T);y.children&&y.children.length>0&&(Ue(y.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+D+'".')),oc(y.children,f,j,D)),!(y.path==null&&!y.index)&&f.push({path:D,score:zf(D,y.index),routesMeta:j})};return s.forEach((y,C)=>{var b;if(y.path===""||!((b=y.path)!=null&&b.includes("?")))x(y,C);else for(let T of ic(y.path))x(y,C,T)}),f}function ic(s){let f=s.split("/");if(f.length===0)return[];let[u,...v]=f,x=u.endsWith("?"),y=u.replace(/\?$/,"");if(v.length===0)return x?[y,""]:[y];let C=ic(v.join("/")),b=[];return b.push(...C.map(T=>T===""?y:[y,T].join("/"))),x&&b.push(...C),b.map(T=>s.startsWith("/")&&T===""?"/":T)}function Lf(s){s.sort((f,u)=>f.score!==u.score?u.score-f.score:Mf(f.routesMeta.map(v=>v.childrenIndex),u.routesMeta.map(v=>v.childrenIndex)))}const bf=/^:[\w-]+$/,Pf=3,If=2,Rf=1,_f=10,Nf=-2,qu=s=>s==="*";function zf(s,f){let u=s.split("/"),v=u.length;return u.some(qu)&&(v+=Nf),f&&(v+=If),u.filter(x=>!qu(x)).reduce((x,y)=>x+(bf.test(y)?Pf:y===""?Rf:_f),v)}function Mf(s,f){return s.length===f.length&&s.slice(0,-1).every((v,x)=>v===f[x])?s[s.length-1]-f[f.length-1]:0}function Bf(s,f,u){let{routesMeta:v}=s,x={},y="/",C=[];for(let b=0;b<v.length;++b){let T=v[b],D=b===v.length-1,j=y==="/"?f:f.slice(y.length)||"/",_=Df({path:T.relativePath,caseSensitive:T.caseSensitive,end:D},j),V=T.route;if(!_)return null;Object.assign(x,_.params),C.push({params:x,pathname:Bt([y,_.pathname]),pathnameBase:Ff(Bt([y,_.pathnameBase])),route:V}),_.pathnameBase!=="/"&&(y=Bt([y,_.pathnameBase]))}return C}function Df(s,f){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[u,v]=Af(s.path,s.caseSensitive,s.end),x=f.match(u);if(!x)return null;let y=x[0],C=y.replace(/(.)\/+$/,"$1"),b=x.slice(1);return{params:v.reduce((D,j,_)=>{let{paramName:V,isOptional:ee}=j;if(V==="*"){let U=b[_]||"";C=y.slice(0,y.length-U.length).replace(/(.)\/+$/,"$1")}const J=b[_];return ee&&!J?D[V]=void 0:D[V]=(J||"").replace(/%2F/g,"/"),D},{}),pathname:y,pathnameBase:C,pattern:s}}function Af(s,f,u){f===void 0&&(f=!1),u===void 0&&(u=!0),Hi(s==="*"||!s.endsWith("*")||s.endsWith("/*"),'Route path "'+s+'" will be treated as if it were '+('"'+s.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+s.replace(/\*$/,"/*")+'".'));let v=[],x="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(C,b,T)=>(v.push({paramName:b,isOptional:T!=null}),T?"/?([^\\/]+)?":"/([^\\/]+)"));return s.endsWith("*")?(v.push({paramName:"*"}),x+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):u?x+="\\/*$":s!==""&&s!=="/"&&(x+="(?:(?=\\/|$))"),[new RegExp(x,f?void 0:"i"),v]}function jf(s){try{return s.split("/").map(f=>decodeURIComponent(f).replace(/\//g,"%2F")).join("/")}catch(f){return Hi(!1,'The URL path "'+s+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+f+").")),s}}function ac(s,f){if(f==="/")return s;if(!s.toLowerCase().startsWith(f.toLowerCase()))return null;let u=f.endsWith("/")?f.length-1:f.length,v=s.charAt(u);return v&&v!=="/"?null:s.slice(u)||"/"}const Of=s=>s.replace(/\/\/+/g,"/"),Bt=s=>Of(s.join("/")),Ff=s=>s.replace(/\/+$/,"").replace(/^\/*/,"/");function Hf(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}const sc=["post","put","patch","delete"];new Set(sc);const $f=["get",...sc];new Set($f);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Dl(){return Dl=Object.assign?Object.assign.bind():function(s){for(var f=1;f<arguments.length;f++){var u=arguments[f];for(var v in u)({}).hasOwnProperty.call(u,v)&&(s[v]=u[v])}return s},Dl.apply(null,arguments)}const Uf=W.createContext(null),Vf=W.createContext(null),uc=W.createContext(null),Al=W.createContext(null),jl=W.createContext({outlet:null,matches:[],isDataRoute:!1}),cc=W.createContext(null);function $i(){return W.useContext(Al)!=null}function Wf(){return $i()||Ue(!1),W.useContext(Al).location}function Kf(s,f){return Yf(s,f)}function Yf(s,f,u,v){$i()||Ue(!1);let{navigator:x}=W.useContext(uc),{matches:y}=W.useContext(jl),C=y[y.length-1],b=C?C.params:{};C&&C.pathname;let T=C?C.pathnameBase:"/";C&&C.route;let D=Wf(),j;if(f){var _;let I=typeof f=="string"?Cr(f):f;T==="/"||(_=I.pathname)!=null&&_.startsWith(T)||Ue(!1),j=I}else j=D;let V=j.pathname||"/",ee=V;if(T!=="/"){let I=T.replace(/^\//,"").split("/");ee="/"+V.replace(/^\//,"").split("/").slice(I.length).join("/")}let J=Ef(s,{pathname:ee}),U=Zf(J&&J.map(I=>Object.assign({},I,{params:Object.assign({},b,I.params),pathname:Bt([T,x.encodeLocation?x.encodeLocation(I.pathname).pathname:I.pathname]),pathnameBase:I.pathnameBase==="/"?T:Bt([T,x.encodeLocation?x.encodeLocation(I.pathnameBase).pathname:I.pathnameBase])})),y,u,v);return f&&U?W.createElement(Al.Provider,{value:{location:Dl({pathname:"/",search:"",hash:"",state:null,key:"default"},j),navigationType:Gn.Pop}},U):U}function Qf(){let s=tp(),f=Hf(s)?s.status+" "+s.statusText:s instanceof Error?s.message:JSON.stringify(s),u=s instanceof Error?s.stack:null,x={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return W.createElement(W.Fragment,null,W.createElement("h2",null,"Unexpected Application Error!"),W.createElement("h3",{style:{fontStyle:"italic"}},f),u?W.createElement("pre",{style:x},u):null,null)}const Gf=W.createElement(Qf,null);class qf extends W.Component{constructor(f){super(f),this.state={location:f.location,revalidation:f.revalidation,error:f.error}}static getDerivedStateFromError(f){return{error:f}}static getDerivedStateFromProps(f,u){return u.location!==f.location||u.revalidation!=="idle"&&f.revalidation==="idle"?{error:f.error,location:f.location,revalidation:f.revalidation}:{error:f.error!==void 0?f.error:u.error,location:u.location,revalidation:f.revalidation||u.revalidation}}componentDidCatch(f,u){console.error("React Router caught the following error during render",f,u)}render(){return this.state.error!==void 0?W.createElement(jl.Provider,{value:this.props.routeContext},W.createElement(cc.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Xf(s){let{routeContext:f,match:u,children:v}=s,x=W.useContext(Uf);return x&&x.static&&x.staticContext&&(u.route.errorElement||u.route.ErrorBoundary)&&(x.staticContext._deepestRenderedBoundaryId=u.route.id),W.createElement(jl.Provider,{value:f},v)}function Zf(s,f,u,v){var x;if(f===void 0&&(f=[]),u===void 0&&(u=null),v===void 0&&(v=null),s==null){var y;if(!u)return null;if(u.errors)s=u.matches;else if((y=v)!=null&&y.v7_partialHydration&&f.length===0&&!u.initialized&&u.matches.length>0)s=u.matches;else return null}let C=s,b=(x=u)==null?void 0:x.errors;if(b!=null){let j=C.findIndex(_=>_.route.id&&(b==null?void 0:b[_.route.id])!==void 0);j>=0||Ue(!1),C=C.slice(0,Math.min(C.length,j+1))}let T=!1,D=-1;if(u&&v&&v.v7_partialHydration)for(let j=0;j<C.length;j++){let _=C[j];if((_.route.HydrateFallback||_.route.hydrateFallbackElement)&&(D=j),_.route.id){let{loaderData:V,errors:ee}=u,J=_.route.loader&&V[_.route.id]===void 0&&(!ee||ee[_.route.id]===void 0);if(_.route.lazy||J){T=!0,D>=0?C=C.slice(0,D+1):C=[C[0]];break}}}return C.reduceRight((j,_,V)=>{let ee,J=!1,U=null,I=null;u&&(ee=b&&_.route.id?b[_.route.id]:void 0,U=_.route.errorElement||Gf,T&&(D<0&&V===0?(rp("route-fallback"),J=!0,I=null):D===V&&(J=!0,I=_.route.hydrateFallbackElement||null)));let re=f.concat(C.slice(0,V+1)),le=()=>{let pe;return ee?pe=U:J?pe=I:_.route.Component?pe=W.createElement(_.route.Component,null):_.route.element?pe=_.route.element:pe=j,W.createElement(Xf,{match:_,routeContext:{outlet:j,matches:re,isDataRoute:u!=null},children:pe})};return u&&(_.route.ErrorBoundary||_.route.errorElement||V===0)?W.createElement(qf,{location:u.location,revalidation:u.revalidation,component:U,error:ee,children:le(),routeContext:{outlet:null,matches:re,isDataRoute:!0}}):le()},null)}var dc=(function(s){return s.UseBlocker="useBlocker",s.UseLoaderData="useLoaderData",s.UseActionData="useActionData",s.UseRouteError="useRouteError",s.UseNavigation="useNavigation",s.UseRouteLoaderData="useRouteLoaderData",s.UseMatches="useMatches",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s.UseRouteId="useRouteId",s})(dc||{});function Jf(s){let f=W.useContext(Vf);return f||Ue(!1),f}function ep(s){let f=W.useContext(jl);return f||Ue(!1),f}function np(s){let f=ep(),u=f.matches[f.matches.length-1];return u.route.id||Ue(!1),u.route.id}function tp(){var s;let f=W.useContext(cc),u=Jf(dc.UseRouteError),v=np();return f!==void 0?f:(s=u.errors)==null?void 0:s[v]}const Xu={};function rp(s,f,u){Xu[s]||(Xu[s]=!0)}function lp(s,f){s==null||s.v7_startTransition,s==null||s.v7_relativeSplatPath}function kr(s){Ue(!1)}function op(s){let{basename:f="/",children:u=null,location:v,navigationType:x=Gn.Pop,navigator:y,static:C=!1,future:b}=s;$i()&&Ue(!1);let T=f.replace(/^\/*/,"/"),D=W.useMemo(()=>({basename:T,navigator:y,static:C,future:Dl({v7_relativeSplatPath:!1},b)}),[T,b,y,C]);typeof v=="string"&&(v=Cr(v));let{pathname:j="/",search:_="",hash:V="",state:ee=null,key:J="default"}=v,U=W.useMemo(()=>{let I=ac(j,T);return I==null?null:{location:{pathname:I,search:_,hash:V,state:ee,key:J},navigationType:x}},[T,j,_,V,ee,J,x]);return U==null?null:W.createElement(uc.Provider,{value:D},W.createElement(Al.Provider,{children:u,value:U}))}function ip(s){let{children:f,location:u}=s;return Kf(Oi(f),u)}new Promise(()=>{});function Oi(s,f){f===void 0&&(f=[]);let u=[];return W.Children.forEach(s,(v,x)=>{if(!W.isValidElement(v))return;let y=[...f,x];if(v.type===W.Fragment){u.push.apply(u,Oi(v.props.children,y));return}v.type!==kr&&Ue(!1),!v.props.index||!v.props.children||Ue(!1);let C={id:v.props.id||y.join("-"),caseSensitive:v.props.caseSensitive,element:v.props.element,Component:v.props.Component,index:v.props.index,path:v.props.path,loader:v.props.loader,action:v.props.action,errorElement:v.props.errorElement,ErrorBoundary:v.props.ErrorBoundary,hasErrorBoundary:v.props.ErrorBoundary!=null||v.props.errorElement!=null,shouldRevalidate:v.props.shouldRevalidate,handle:v.props.handle,lazy:v.props.lazy};v.props.children&&(C.children=Oi(v.props.children,y)),u.push(C)}),u}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const ap="6";try{window.__reactRouterVersion=ap}catch{}const sp="startTransition",Zu=mf[sp];function up(s){let{basename:f,children:u,future:v,window:x}=s,y=W.useRef();y.current==null&&(y.current=Sf({window:x,v5Compat:!0}));let C=y.current,[b,T]=W.useState({action:C.action,location:C.location}),{v7_startTransition:D}=v||{},j=W.useCallback(_=>{D&&Zu?Zu(()=>T(_)):T(_)},[T,D]);return W.useLayoutEffect(()=>C.listen(j),[C,j]),W.useEffect(()=>lp(v),[v]),W.createElement(op,{basename:f,children:u,location:b.location,navigationType:b.action,navigator:C,future:v})}var Ju;(function(s){s.UseScrollRestoration="useScrollRestoration",s.UseSubmit="useSubmit",s.UseSubmitFetcher="useSubmitFetcher",s.UseFetcher="useFetcher",s.useViewTransitionState="useViewTransitionState"})(Ju||(Ju={}));var ec;(function(s){s.UseFetcher="useFetcher",s.UseFetchers="useFetchers",s.UseScrollRestoration="useScrollRestoration"})(ec||(ec={}));function Ui(s){W.useEffect(()=>{const f=[],u=C=>{const b=C.addEventListener;return C.addEventListener=function(T,D,j){return f.push([C,T,D,j]),b.call(C,T,D,j)},()=>{C.addEventListener=b}},v=u(window),x=u(document),y=document.createElement("script");return y.textContent=s,document.body.appendChild(y),v(),x(),window.dispatchEvent(new Event("DOMContentLoaded")),()=>{f.forEach(([C,b,T,D])=>{try{C.removeEventListener(b,T,D)}catch{}}),y.remove(),document.documentElement.style.overflow="",document.body.style.overflow=""}},[s])}const cp=`

  <!-- Intro video splash (plays once on load; reveals the site when it ends) -->
  <div id="introOverlay">
    <video id="introVideo" class="intro-video" muted autoplay playsinline webkit-playsinline="true" preload="auto" disablepictureinpicture disableremoteplayback>
      <source src="intro.mp4" type="video/mp4" />
    </video>
  </div>

  <!-- Atmospheric background glowing orbs -->
  <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[680px] h-[380px] sm:h-[680px] bg-teal-400/15 rounded-full blur-[110px] sm:blur-[160px] pointer-events-none -z-10"></div>
  <div class="absolute bottom-10 right-10 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-sky-400/12 rounded-full blur-[120px] pointer-events-none -z-10"></div>
  <div class="absolute top-10 left-10 w-[260px] sm:w-[420px] h-[260px] sm:h-[420px] bg-indigo-300/15 rounded-full blur-[100px] pointer-events-none -z-10"></div>

  <!-- ========================================================================= -->
  <!-- MINIMALIST STICKY NAVBAR (LIGHT THEME)                                    -->
  <!-- ========================================================================= -->
  <header class="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 shrink-0 shadow-xs">
    <div class="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
      
      <!-- Brand Logo on Left -->
      <a href="index.html" class="flex items-center group focus:outline-none">
        <img src="thoughtflows-logo.png" alt="ThoughtFlows - No:1 Medical Coding Academy" class="h-7 sm:h-8 md:h-9 w-auto object-contain transition-transform group-hover:scale-102" />
      </a>

    </div>
  </header>

  <!-- ========================================================================= -->
  <!-- MAIN FULL-SCREEN INTERACTIVE 3D STACK SECTION (KEY SHAPE CARDS)           -->
  <!-- ========================================================================= -->
  <main id="screenContainer" class="flex-1 flex flex-col items-center justify-between sm:justify-center relative overflow-hidden px-2 sm:px-4 py-2 sm:py-3 w-full cursor-grab active:cursor-grabbing touch-none select-none">
    
    <!-- Ambient Radial Glow behind stack -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[620px] h-[340px] sm:h-[620px] bg-teal-200/35 rounded-full blur-[100px] sm:blur-[160px] pointer-events-none"></div>

    <!-- Top Section Header -->
    <div class="w-full pt-3 sm:pt-4 pb-5 sm:pb-7 px-3 sm:px-4 z-[120] pointer-events-auto flex flex-col items-center text-center shrink-0 -mb-4 sm:-mb-6" style="background:#ffffff; position:relative;">
      <div class="max-w-xl mx-auto flex flex-col items-center px-4 sm:px-6 py-2.5 sm:py-3.5">
        <h1 class="text-lg sm:text-2xl md:text-3xl font-extrabold text-[#0B2538] tracking-tight leading-tight">
          Choose a Branch to Explore Campus Tours &amp; Photos
        </h1>
        <p class="text-xs sm:text-sm text-slate-600 font-normal mt-1 max-w-md mx-auto">
          Select any campus below to view simulation labs, walkthrough videos, and transit directions.
        </p>
      </div>
    </div>

    <!-- Stack Cards Canvas -->
    <div id="stackCanvas" class="relative w-full flex items-center justify-center select-none" style="height: 480px; max-width: 640px;">
      <!-- 14 Branches injected dynamically by JS -->
    </div>

    <!-- Indicator Dots & Navigation Hint -->
    <div class="flex flex-col items-center gap-2 mt-2 sm:mt-3 z-20 pointer-events-auto">
      <div id="dotIndicators" class="flex items-center gap-1 sm:gap-1.5 max-w-[92vw] overflow-x-auto py-1">
        <!-- Rendered by JS -->
      </div>

    </div>

  </main>

  <!-- ========================================================================= -->
  <!-- JAVASCRIPT ENGINE (KEY SHAPE CARDS: BIG CIRCLE LEFT, RECTANGLE RIGHT)     -->
  <!-- ========================================================================= -->
  `,dp=`
    // ---------------------------------------------------------------------------
    // The 14 Authentic ThoughtFlows Branches from User's Screenshots
    // ---------------------------------------------------------------------------
    var BRANCHES = [
      {
        id: "01",
        name: "Saravanampatti",
        isMain: true,
        region: "Tamil Nadu • Coimbatore",
        phone: "+91 93845 76852",
        tel: "+919384576852",
        image: "branches/branch-01.png"
      },
      {
        id: "02",
        name: "Gandhipuram",
        isMain: false,
        region: "Tamil Nadu • Coimbatore",
        phone: "+91 93845 76852",
        tel: "+919384576852",
        image: "branches/branch-02.png"
      },
      {
        id: "03",
        name: "Hopes",
        isMain: false,
        region: "Tamil Nadu • Coimbatore",
        phone: "+91 93845 76852",
        tel: "+919384576852",
        image: "branches/branch-03.png"
      },
      {
        id: "04",
        name: "Salem",
        isMain: false,
        region: "Tamil Nadu • Salem",
        phone: "+91 81487 32017",
        tel: "+918148732017",
        image: "branches/branch-04.png"
      },
      {
        id: "05",
        name: "Trichy",
        isMain: false,
        region: "Tamil Nadu • Tiruchirappalli",
        phone: "+91 93845 76852",
        tel: "+919384576852",
        image: "branches/branch-05.png"
      },
      {
        id: "06",
        name: "Theni",
        isMain: false,
        region: "Tamil Nadu • Theni",
        phone: "+91 75388 43236 & +91 93845 76852",
        tel: "+917538843236",
        image: "branches/branch-06.png"
      },
      {
        id: "07",
        name: "Kochi",
        isMain: false,
        region: "Kerala • Ernakulam",
        phone: "+91 90480 23242",
        tel: "+919048023242",
        image: "branches/branch-07.png"
      },
      {
        id: "08",
        name: "Trivandrum",
        isMain: false,
        region: "Kerala • Thiruvananthapuram",
        phone: "+91 90480 23242",
        tel: "+919048023242",
        image: "branches/branch-08.png"
      },
      {
        id: "09",
        name: "Ameerpet",
        isMain: false,
        region: "Telangana • Hyderabad",
        phone: "+91 87907 51742",
        tel: "+918790751742",
        image: "branches/branch-09.png"
      },
      {
        id: "10",
        name: "Dilsukhnagar",
        isMain: false,
        region: "Telangana • Hyderabad",
        phone: "+91 90305 08844",
        tel: "+919030508844",
        image: "branches/branch-10.png"
      },
      {
        id: "11",
        name: "Tirupati",
        isMain: false,
        region: "Andhra Pradesh • Tirupati",
        phone: "+91 87904 24835",
        tel: "+918790424835",
        image: "branches/branch-11.png"
      },
      {
        id: "12",
        name: "Vizag",
        isMain: false,
        region: "Andhra Pradesh • Visakhapatnam",
        phone: "+91 89775 07230",
        tel: "+918977507230",
        image: "branches/branch-12.png"
      },
      {
        id: "13",
        name: "Pune",
        isMain: false,
        region: "Maharashtra • Pune",
        phone: "+91 81213 45955 / +91 72195 57734",
        tel: "+918121345955",
        image: "branches/branch-13.png"
      },
      {
        id: "14",
        name: "Kolhapur",
        isMain: false,
        region: "Maharashtra • Kolhapur",
        phone: "+91 83904 52121 / +91 72195 57734",
        tel: "+918390452121",
        image: "branches/branch-14.png"
      }
    ];

    var SCALE_BY_DISTANCE = [1, 0.92, 0.84, 0.76, 0.70, 0.65, 0.61, 0.57, 0.54, 0.51, 0.49, 0.47, 0.45, 0.43];
    var OPACITY_BY_DISTANCE = [1, 0.96, 0.85, 0.42, 0.22, 0.13, 0.08, 0.05, 0.03, 0.02, 0.01, 0, 0, 0];

    var clamp = (val, min, max) => Math.min(max, Math.max(min, val));

    function distanceValue(array, distance) {
      return array[Math.min(distance, array.length - 1)];
    }

    // ---------------------------------------------------------------------------
    // Responsive Geometry: Key Shape (Circle Left, Rectangle Right)
    // ---------------------------------------------------------------------------
    var geometry = {};

    function updateGeometry() {
      const width = window.innerWidth;

      // Card width scales between 330px (mobile) and 640px (desktop)
      const cardWidth = Math.min(640, Math.max(330, width - 20));

      // Key Shape Geometry (Matching User's Hand Sketch with prominently enlarged image)
      // Left: Big double-ring circle for image
      // Right: Rectangular stem/blade for Name & Location
      let circleSize = 126;
      let innerImageSize = 110;
      let rectHeight = 80;
      let rectRadius = 22;
      let overlap = 28;
      let titleFontSize = 19.5;
      let subFontSize = 13.5;

      if (width < 420) {
        circleSize = 102;
        innerImageSize = 88;
        rectHeight = 68;
        rectRadius = 18;
        overlap = 22;
        titleFontSize = 16;
        subFontSize = 12;
      } else if (width < 640) {
        circleSize = 114;
        innerImageSize = 98;
        rectHeight = 74;
        rectRadius = 20;
        overlap = 24;
        titleFontSize = 17.5;
        subFontSize = 12.5;
      }

      const cardHeight = circleSize;
      const isMobile = width < 640;
      const nearStep = isMobile ? 74 : 86;
      const farStep = isMobile ? 52 : 62;

      const visibleCardsCount = isMobile ? 3 : 4;
      const visualHalfHeight = nearStep + (visibleCardsCount - 1) * farStep + (cardHeight * 0.45);
      const stageHeight = Math.round(visualHalfHeight * 2);

      geometry = {
        cardWidth,
        cardHeight,
        circleSize,
        innerImageSize,
        rectHeight,
        rectRadius,
        overlap,
        titleFontSize,
        subFontSize,
        nearStep,
        farStep,
        stageHeight,
        centerTop: stageHeight / 2 - cardHeight / 2
      };

      const canvas = document.getElementById("stackCanvas");
      if (canvas) {
        canvas.style.height = \`\${stageHeight}px\`;
        canvas.style.maxWidth = \`\${cardWidth}px\`;
      }
    }

    // ---------------------------------------------------------------------------
    // Piecewise Interpolation
    // ---------------------------------------------------------------------------
    function positionForSelection(index, focusIndex) {
      const relative = index - focusIndex;
      if (relative === 0) return 0;
      const distance = Math.abs(relative);
      const offset = geometry.nearStep + Math.max(0, distance - 1) * geometry.farStep;
      return relative < 0 ? -offset : offset;
    }

    function scaleForSelection(index, focusIndex) {
      return distanceValue(SCALE_BY_DISTANCE, Math.abs(index - focusIndex));
    }

    function opacityForSelection(index, focusIndex) {
      return distanceValue(OPACITY_BY_DISTANCE, Math.abs(index - focusIndex));
    }

    function interpolateValue(val, getter) {
      const clamped = clamp(val, 0, BRANCHES.length - 1);
      const floorIndex = Math.floor(clamped);
      const ceilIndex = Math.min(floorIndex + 1, BRANCHES.length - 1);
      const frac = clamped - floorIndex;
      const v0 = getter(floorIndex);
      const v1 = getter(ceilIndex);
      return v0 + (v1 - v0) * frac;
    }

    // ---------------------------------------------------------------------------
    // Render Cards DOM (Key Shape: Big Circle Left, Rectangle Right)
    // ---------------------------------------------------------------------------
    var currentSelection = 0.0;
    var selectedIndex = 0;
    var isDragging = false;
    var dragStartIndex = 0;
    var dragStartY = 0;
    var lastDragY = 0;
    var lastDragTime = 0;
    var dragVelocityY = 0;
    var suppressPressUntil = 0;
    var animFrameId = null;
    var springVelocity = 0;
    var wheelTimeout = null;

    function renderDOM() {
      const canvas = document.getElementById("stackCanvas");
      if (!canvas) return;

      updateGeometry();

      canvas.innerHTML = BRANCHES.map((b, index) => \`
        <div id="branch-card-\${index}"
             class="card-element flex items-center"
             style="
               top: \${geometry.centerTop}px;
               width: \${geometry.cardWidth}px;
               height: \${geometry.cardHeight}px;
             "
             onclick="selectCard(\${index})">
          
          <!-- Key Circular Head (Big Double Ring Circle on Left with Image) -->
          <div id="key-head-\${index}"
               class="key-head key-head-inactive relative shrink-0 flex items-center justify-center z-10 cursor-pointer"
               style="
                 width: \${geometry.circleSize}px;
                 height: \${geometry.circleSize}px;
                 margin-right: -\${geometry.overlap}px;
               ">
            <!-- Inner Ring with Image (Double Ring from sketch) -->
            <div id="key-inner-\${index}"
                 class="key-inner-ring key-inner-ring-inactive relative flex items-center justify-center"
                 style="
                   width: \${geometry.innerImageSize}px;
                   height: \${geometry.innerImageSize}px;
                 ">
              <img src="\${b.image}" 
                   alt="\${b.name} Campus" 
                   class="w-full h-full object-cover object-center rounded-full pointer-events-none" 
                   onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
              <div class="hidden w-full h-full items-center justify-center bg-brand-navy text-white text-sm font-bold rounded-full">
                \${b.name.substring(0,2).toUpperCase()}
              </div>
            </div>

            <!-- Number Badge on Circle -->
            <span id="key-badge-\${index}"
                  class="absolute top-0 right-0 z-20 px-1.5 py-0.5 rounded-full font-mono font-bold text-[9px] sm:text-[10px] bg-brand-navy text-white ring-2 ring-white shadow-xs">
              \${b.id}
            </span>
          </div>

          <!-- Key Stem / Blade (Rectangle on Right with Name & Location) -->
          <div id="key-blade-\${index}"
               class="key-blade key-blade-inactive flex-1 flex items-center justify-between z-0 min-w-0"
               style="
                 height: \${geometry.rectHeight}px;
                 padding-left: \${geometry.overlap + 14}px;
                 padding-right: 14px;
                 border-radius: 0 \${geometry.rectRadius}px \${geometry.rectRadius}px 0;
               ">
            <!-- Text Details: "Name" & "location" as in hand sketch -->
            <div class="flex flex-col min-w-0 pr-2 overflow-hidden justify-center">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-serif font-bold text-[#0B2538] tracking-tight truncate"
                      style="font-size: \${geometry.titleFontSize}px; line-height: 1.2;">
                  \${b.name}
                </span>
                \${b.isMain ? \`
                  <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[8.5px] font-mono font-bold bg-[#E6F7F5] text-[#008577] border border-[#008577]/30 shrink-0">
                    MAIN
                  </span>
                \` : ''}
              </div>

              <!-- Location (city • state) -->
              <span class="text-[#008577] font-semibold tracking-tight truncate mt-0.5"
                    style="font-size: \${geometry.subFontSize}px;">
                \${b.region}
              </span>
            </div>

            <!-- Right Action Arrow Button -->
            <div class="action-btn-circle shrink-0 ml-1">
              <a href="#/branch-tour?branch=\${encodeURIComponent(b.name.toLowerCase())}"
                 onclick="event.stopPropagation();"
                 id="arrow-btn-\${index}" 
                 aria-label="View \${b.name} campus photos and videos"
                 class="w-8 h-8 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-200">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>
          </div>

        </div>
      \`).join('');

      // Dots Indicator (Light Theme)
      const dotContainer = document.getElementById("dotIndicators");
      if (dotContainer) {
        dotContainer.innerHTML = BRANCHES.map((_, i) => \`
          <button onclick="selectCard(\${i})" aria-label="Branch \${i+1}"
                  class="dot-pill h-1.5 sm:h-2 rounded-full transition-all duration-300 \${i === selectedIndex ? 'w-5 sm:w-6 bg-[#008577]' : 'w-1.5 sm:w-2 bg-slate-300 hover:bg-slate-400'}">
          </button>
        \`).join('');
      }

      applyTransforms();
    }

    function applyTransforms() {
      BRANCHES.forEach((_, index) => {
        const card = document.getElementById(\`branch-card-\${index}\`);
        const head = document.getElementById(\`key-head-\${index}\`);
        const inner = document.getElementById(\`key-inner-\${index}\`);
        const blade = document.getElementById(\`key-blade-\${index}\`);
        const badge = document.getElementById(\`key-badge-\${index}\`);
        const arrowBtn = document.getElementById(\`arrow-btn-\${index}\`);
        if (!card) return;

        const translateY = interpolateValue(currentSelection, (focusIdx) => positionForSelection(index, focusIdx));
        const scale = interpolateValue(currentSelection, (focusIdx) => scaleForSelection(index, focusIdx));
        const opacity = interpolateValue(currentSelection, (focusIdx) => opacityForSelection(index, focusIdx));

        const targetDistance = Math.abs(index - selectedIndex);
        const isSelected = index === selectedIndex;
        const zIndex = 100 - targetDistance;

        card.style.transform = \`translate3d(0, \${translateY}px, 0) scale(\${scale})\`;
        card.style.opacity = opacity;
        card.style.zIndex = zIndex;

        if (isSelected) {
          if (head) head.className = "key-head key-head-active relative shrink-0 flex items-center justify-center z-10 cursor-pointer";
          if (inner) inner.className = "key-inner-ring key-inner-ring-active relative flex items-center justify-center";
          if (blade) blade.className = "key-blade key-blade-active flex-1 flex items-center justify-between z-0 min-w-0";
          if (badge) badge.className = "absolute top-0 right-0 z-20 px-1.5 py-0.5 rounded-full font-mono font-bold text-[9px] sm:text-[10px] bg-[#008577] text-white ring-2 ring-white shadow-sm";
          if (arrowBtn) {
            arrowBtn.className = "w-8 h-8 sm:w-8 sm:h-8 rounded-full bg-[#008577] text-white flex items-center justify-center shadow-md shadow-teal-700/25 hover:scale-105 active:scale-95";
          }
        } else {
          if (head) head.className = "key-head key-head-inactive relative shrink-0 flex items-center justify-center z-10 cursor-pointer";
          if (inner) inner.className = "key-inner-ring key-inner-ring-inactive relative flex items-center justify-center";
          if (blade) blade.className = "key-blade key-blade-inactive flex-1 flex items-center justify-between z-0 min-w-0";
          if (badge) badge.className = "absolute top-0 right-0 z-20 px-1.5 py-0.5 rounded-full font-mono font-bold text-[9px] sm:text-[10px] bg-brand-navy text-white ring-2 ring-white shadow-xs";
          if (arrowBtn) {
            arrowBtn.className = "w-8 h-8 sm:w-8 sm:h-8 rounded-full border border-slate-200 text-slate-400 bg-white hover:text-[#008577] hover:border-[#008577] flex items-center justify-center transition-all";
          }
        }
      });

      // Update active dot in Light Theme
      const nearest = clamp(Math.round(currentSelection), 0, BRANCHES.length - 1);
      document.querySelectorAll(".dot-pill").forEach((dot, i) => {
        if (i === nearest) {
          dot.className = "dot-pill w-5 sm:w-6 h-1.5 sm:h-2 rounded-full bg-[#008577] transition-all duration-300 shadow-xs";
        } else {
          dot.className = "dot-pill w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-slate-300 hover:bg-slate-400 transition-all duration-300";
        }
      });
    }

    // ---------------------------------------------------------------------------
    // Damped Harmonic Spring Physics (stiffness: 260, damping: 25, mass: 0.72)
    // ---------------------------------------------------------------------------
    function animateToIndex(targetIndex, initialVelocity = 0) {
      const target = clamp(targetIndex, 0, BRANCHES.length - 1);
      selectedIndex = target;
      springVelocity = initialVelocity;

      if (animFrameId) cancelAnimationFrame(animFrameId);

      const stiffness = 260;
      const damping = 25;
      const mass = 0.72;
      let lastTime = performance.now();

      function step(now) {
        const dt = Math.min((now - lastTime) / 1000, 0.032);
        lastTime = now;

        const force = -stiffness * (currentSelection - target);
        const dampingForce = -damping * springVelocity;
        const accel = (force + dampingForce) / mass;
        springVelocity += accel * dt;
        currentSelection += springVelocity * dt;

        applyTransforms();

        if (Math.abs(currentSelection - target) < 0.001 && Math.abs(springVelocity) < 0.001) {
          currentSelection = target;
          applyTransforms();
          animFrameId = null;
          return;
        }

        animFrameId = requestAnimationFrame(step);
      }

      animFrameId = requestAnimationFrame(step);
    }

    function selectCard(index) {
      if (Date.now() < suppressPressUntil) return;
      if (index === selectedIndex) {
        // Tapping active card opens its dedicated Photo & Video Tour page
        const branch = BRANCHES[index];
        window.location.href = \`#/branch-tour?branch=\${encodeURIComponent(branch.name.toLowerCase())}\`;
        return;
      }

      if (animFrameId) cancelAnimationFrame(animFrameId);
      animateToIndex(index);
    }

    // ---------------------------------------------------------------------------
    // Smooth Wheel & Trackpad
    // ---------------------------------------------------------------------------
    window.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (animFrameId) cancelAnimationFrame(animFrameId);

      const dragDistancePerCard = Math.max(geometry.nearStep, 58);
      const dy = e.deltaY;
      const normalizedStep = (dy / dragDistancePerCard) * 0.42;

      currentSelection = clamp(currentSelection + normalizedStep, 0, BRANCHES.length - 1);
      selectedIndex = clamp(Math.round(currentSelection), 0, BRANCHES.length - 1);
      applyTransforms();

      clearTimeout(wheelTimeout);
      wheelTimeout = setTimeout(() => {
        let target = Math.round(currentSelection);
        if (Math.abs(dy) > 40) {
          target = dy > 0 ? Math.ceil(currentSelection) : Math.floor(currentSelection);
        }
        animateToIndex(clamp(target, 0, BRANCHES.length - 1));
      }, 75);
    }, { passive: false });

    // ---------------------------------------------------------------------------
    // Keyboard Navigation
    // ---------------------------------------------------------------------------
    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        animateToIndex(selectedIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        animateToIndex(selectedIndex - 1);
      }
    });

    // ---------------------------------------------------------------------------
    // Gesture Engine (Touch & Mouse Drag)
    // ---------------------------------------------------------------------------
    window.addEventListener("DOMContentLoaded", () => {
      renderDOM();

      const onStart = (clientY) => {
        isDragging = true;
        if (animFrameId) cancelAnimationFrame(animFrameId);

        dragStartIndex = currentSelection;
        dragStartY = clientY;
        lastDragY = clientY;
        lastDragTime = performance.now();
        dragVelocityY = 0;
      };

      const onMove = (clientY) => {
        if (!isDragging) return;

        const dy = clientY - dragStartY;
        const now = performance.now();
        const dt = now - lastDragTime;
        if (dt > 0) {
          dragVelocityY = (clientY - lastDragY) / dt;
          lastDragY = clientY;
          lastDragTime = now;
        }

        const dragDistancePerCard = Math.max(geometry.nearStep, 58);
        const nextValue = dragStartIndex - dy / dragDistancePerCard;
        currentSelection = clamp(nextValue, 0, BRANCHES.length - 1);
        selectedIndex = clamp(Math.round(currentSelection), 0, BRANCHES.length - 1);
        applyTransforms();
      };

      const onRelease = () => {
        if (!isDragging) return;
        isDragging = false;

        suppressPressUntil = Date.now() + 180;
        const dragDistancePerCard = Math.max(geometry.nearStep, 58);

        // Velocity projection
        const vy = dragVelocityY;
        const velocityProjection = vy * 230 * 0.24;
        const projectedValue = currentSelection - velocityProjection / dragDistancePerCard;

        let target = Math.round(projectedValue);

        if (Math.abs(vy) > 0.6) {
          target = vy < 0 ? Math.ceil(currentSelection) : Math.floor(currentSelection);
        }

        target = clamp(target, 0, BRANCHES.length - 1);
        animateToIndex(target, -vy / dragDistancePerCard);
      };

      // Mouse Listeners
      window.addEventListener("mousedown", (e) => {
        if (e.target.closest("header") || e.target.closest("#dotIndicators") || e.target.closest("a")) return;
        onStart(e.clientY);
      });
      window.addEventListener("mousemove", (e) => {
        onMove(e.clientY);
      });
      window.addEventListener("mouseup", () => {
        onRelease();
      });

      // Touch Listeners (Mobile Swipe)
      window.addEventListener("touchstart", (e) => {
        if (e.target.closest("header") || e.target.closest("#dotIndicators") || e.target.closest("a")) return;
        if (e.touches && e.touches[0]) {
          onStart(e.touches[0].clientY);
        }
      }, { passive: true });

      window.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) {
          onMove(e.touches[0].clientY);
        }
      }, { passive: true });

      window.addEventListener("touchend", () => {
        onRelease();
      });

      // Resize Listener
      window.addEventListener("resize", () => {
        renderDOM();
      });
    });
  

    (function () {
      var ov = document.getElementById("introOverlay");
      var v = document.getElementById("introVideo");
      if (!ov || !v) { return; }
      var RATE = 0.65;
      document.documentElement.style.overflow = "hidden";
      function applyRate() { try { v.playbackRate = RATE; } catch (e) {} }
      var closed = false;
      function endIntro() {
        if (closed) return; closed = true;
        // Fade the video AND the whole layer together, revealing the site behind it.
        ov.classList.add("intro-fading");
        ov.classList.add("intro-hide");
        document.documentElement.style.overflow = "";
        setTimeout(function () {
          try { v.pause(); } catch (e) {}
          if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
        }, 1000);
      }
      // Begin the dissolve ~1s (media time, so unaffected by 0.8x) before the clip ends.
      v.addEventListener("timeupdate", function () {
        if (isFinite(v.duration) && v.duration > 0 && (v.duration - v.currentTime) <= 1.0) endIntro();
      });
      v.addEventListener("ended", endIntro);
      v.addEventListener("error", endIntro);
      // Play at 0.8x; muted autoplay (allowed without a gesture). Keep trying on a transient reject.
      // Set the slow rate only AFTER playback starts (setting it before play() can block mobile autoplay).
      v.addEventListener("playing", function () { started = true; applyRate(); });
      try { v.muted = true; v.defaultMuted = true; v.setAttribute("muted", ""); } catch (e) {}
      var pr = v.play && v.play();
      if (pr && pr.catch) {
        pr.catch(function () {
          // Retry once; if autoplay is still blocked (e.g. iOS Low Power Mode), skip the
          // intro and show the site immediately -- no play button, no frozen frame.
          var p2 = v.play && v.play();
          if (p2 && p2.catch) { p2.catch(function () { endIntro(); }); }
        });
      }
      // Absolute cap (accounts for 0.8x slowdown) in case 'ended' never fires.
      v.addEventListener("loadedmetadata", function () {
        if (isFinite(v.duration) && v.duration > 0) setTimeout(endIntro, (v.duration / RATE + 2.5) * 1000);
      });
      // Safety: if the video never starts (autoplay blocked / fails), reveal the site.
      var started = false;
      setTimeout(function () { if (!started && (!v.currentTime || v.currentTime === 0)) endIntro(); }, 2500);
    })();
  `;function nc(){return W.useEffect(()=>{const s=document.documentElement,f=document.body,u={d:s.style.overflow,bo:f.style.overflow,bt:f.style.touchAction};return s.style.overflow="hidden",f.style.overflow="hidden",f.style.touchAction="none",()=>{s.style.overflow=u.d,f.style.overflow=u.bo,f.style.touchAction=u.bt}},[]),Ui(dp),qe.jsx("div",{className:"w-full h-screen flex flex-col font-sans antialiased landing-bg-surface select-none relative overflow-hidden",dangerouslySetInnerHTML:{__html:cp}})}const fp=`

  <!-- ========================================================================= -->
  <!-- EXECUTIVE STICKY NAVBAR                                                   -->
  <!-- ========================================================================= -->
  <header class="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 shrink-0 shadow-xs">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
      
      <!-- Left: Logo & Back Link -->
      <div class="flex items-center gap-3 sm:gap-4">
        <a href="#/" class="flex items-center group">
            <img src="thoughtflows-logo.png" alt="ThoughtFlows Logo" class="h-7 sm:h-8 w-auto object-contain transition-transform group-hover:scale-102" />
        </a>

        <a href="#/" class="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-brand-navy px-3 py-1.5 rounded-full border border-slate-200 hover:border-slate-300 transition-all bg-white shadow-xs">
          <svg class="w-3.5 h-3.5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>All 14 Campuses</span>
        </a>
      </div>

    </div>
  </header>

  <!-- ========================================================================= -->
  <!-- MAIN CAMPUS TOUR SHOWCASE                                                 -->
  <!-- ========================================================================= -->
  <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-8">

    <!-- Campus Hero Banner -->
    <section class="glass-panel rounded-3xl p-5 sm:p-8 shadow-card relative overflow-hidden">
      <!-- Ambient decorative gradient orb -->
      <div class="absolute -top-12 -right-12 w-64 h-64 bg-teal-400/15 rounded-full blur-3xl pointer-events-none"></div>

      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        
        <!-- Left: Branch Identity & Authentic Thumbnail -->
        <div class="flex items-center gap-4 sm:gap-6">
          <!-- Double-Ring Key Avatar -->
          <div class="relative shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-white border-2 border-brand-teal/40 shadow-md">
            <div class="w-full h-full rounded-full overflow-hidden border border-slate-200">
              <img id="branchAvatar" src="branches/branch-01.png" alt="Branch Campus" class="w-full h-full object-cover" />
            </div>
            <span id="branchNumberBadge" class="absolute -top-1 -right-1 px-2 py-0.5 rounded-full font-mono font-bold text-[10px] bg-brand-navy text-white ring-2 ring-white shadow-xs">
              01
            </span>
          </div>

          <!-- Branch Title & Meta -->
          <div class="flex flex-col">
            <div class="flex items-center gap-2 flex-wrap mb-1">
              <h1 id="branchTitle" class="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#0B2538] tracking-tight">
                Saravanampatti
              </h1>
              <span id="branchMainTag" class="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#E6F7F5] text-[#008577] border border-[#008577]/30">
                MAIN CAMPUS
              </span>
            </div>
            
            <p id="branchRegion" class="text-sm sm:text-base font-semibold text-[#008577] flex items-center gap-1.5">
              <svg class="w-4 h-4 text-[#008577] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                <circle cx="12" cy="9" r="3"></circle>
              </svg>
              <span>Tamil Nadu • Coimbatore</span>
            </p>

            <p id="branchTagline" class="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
              Premier regional training center featuring ergonomic simulation bays, AAPC CPC mock test suites, and dedicated placement interview suites.
            </p>
          </div>
        </div>

        <!-- Right: Action Buttons -->
        <div class="flex shrink-0 flex-col sm:flex-row gap-2">
          <a id="branchCallBtn" href="tel:+919384576852" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#008577] hover:bg-[#007065] text-white text-xs font-bold transition-all shadow-sm">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span>Call Campus Desk</span>
          </a>
          <a id="branchDirectionsLink" href="#" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2538] hover:bg-[#143047] text-white text-xs font-bold transition-all shadow-sm">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
            </svg>
            <span>Directions</span>
          </a>
        </div>

      </div>

      <!-- Quick 14 Campus Hopper Bar -->
      <div class="mt-6 pt-5 border-t border-slate-200/80">
        <div class="flex items-center justify-between mb-2">
          <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">Quick Branch Switcher</span>
          <span class="text-[11px] font-mono text-slate-400">14 Active Campuses</span>
        </div>
        <div id="branchHopperList" class="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          <!-- Populated by JS -->
        </div>
      </div>
    </section>

    <!-- ========================================================================= -->
    <!-- SIMPLE GRIDS: PHOTOS & VIDEOS                                             -->
    <!-- ========================================================================= -->
    
    <!-- Photos Section -->
    <!-- Tab Bar -->
    <div class="flex items-center gap-1 p-1 rounded-2xl bg-slate-100 border border-slate-200 self-start shadow-inner">
      <button id="tabPhotosBtn" onclick="switchTab('photos')"
        class="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all bg-white text-[#0B2538] shadow-sm">
        <svg class="w-4 h-4 text-[#008577]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="3" width="18" height="18" rx="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        <span>Photos</span>
        <span id="photoCountBadge" class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600">0</span>
      </button>

      <button id="tabVideosBtn" onclick="switchTab('videos')"
        class="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all text-slate-500 hover:text-[#0B2538]">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="23 7 16 12 23 17 23 7"></polygon>
          <rect x="1" y="5" width="15" height="14" rx="2"></rect>
        </svg>
        <span>Videos</span>
        <span id="videoCountBadge" class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600">0</span>
      </button>
    </div>

    <!-- Photos Section -->
    <section id="photoGallerySection" class="flex flex-col gap-4">
      <div id="photosGrid" class="grid grid-cols-3 gap-1 sm:gap-1.5">
        <!-- Rendered by JS -->
      </div>
    </section>

    <!-- Videos Section -->
    <section id="videoGallerySection" class="hidden flex-col gap-4">
      <div id="videosGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <!-- Rendered by JS -->
      </div>
    </section>


  </main>

  <!-- ========================================================================= -->
  <!-- FULL-SCREEN LIGHTBOX MODAL FOR PHOTOS & VIDEOS                            -->
  <!-- ========================================================================= -->
  <div id="mediaLightbox" class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm hidden items-center justify-center p-4 sm:p-6 text-white select-none" onclick="onBackdropClick(event)">
    <!-- Close (outside the slide, top-right of the screen) -->
    <button onclick="closeLightbox()" aria-label="Close" class="absolute top-4 right-4 z-[60] w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 flex items-center justify-center transition-all text-white cursor-pointer backdrop-blur-sm">
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
   <div class="relative w-[96vw] h-[94vh] max-w-7xl rounded-2xl flex flex-col overflow-hidden" onclick="event.stopPropagation()">

    <!-- Center Stage with Media & Navigation -->
    <div class="relative flex-1 w-full flex items-center justify-center overflow-hidden px-1 sm:px-2 py-1 min-h-0">
      <!-- Media Element Container -->
      <div id="modalMediaContainer" class="relative max-h-full max-w-full rounded-xl overflow-hidden flex items-center justify-center touch-none">
        <!-- Injected dynamically by JS (Img or Video) -->
      </div>

      <!-- Navigation Arrows -->
      <button onclick="navigateLightbox(-1); event.stopPropagation();" aria-label="Previous" class="absolute left-2 sm:left-4 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer">
        <svg class="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>

      <button onclick="navigateLightbox(1); event.stopPropagation();" aria-label="Next" class="absolute right-2 sm:right-4 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer">
        <svg class="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>
    </div>

    <!-- Thumbnail strip (click a thumb to open it in the main slide) -->
    <div id="modalThumbs" class="shrink-0 w-full flex gap-2 overflow-x-auto no-scrollbar pt-1.5 pb-2"></div>

   </div>
  </div>

  <!-- ========================================================================= -->
  <!-- JAVASCRIPT: BRANCH DATA & DYNAMIC GALLERY ENGINE                          -->
  <!-- ========================================================================= -->
  `,pp=`
    // ---------------------------------------------------------------------------
    // The 14 Official ThoughtFlows Branches
    // ---------------------------------------------------------------------------
    var BRANCHES_DATA = {
      "saravanampatti": {
        id: "01",
        name: "Saravanampatti",
        isMain: true,
        region: "Tamil Nadu • Coimbatore",
        phone: "+91 93845 76852",
        tel: "+919384576852",
        avatar: "branches/branch-01.png",
        tagline: "Global Headquarters featuring primary ICD-10 simulation labs, executive conference halls, and central placement operations.",
        photos: [
          { title: "Dual-Monitor ICD-10 & CPT Clinical Lab", category: "labs", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80", desc: "Equipped with dual HD IPS panels, 3M Codefinder encoder workstations, and ICD-10-CM / CPT reference libraries." },
          { title: "Executive Coding Lecture Theater", category: "studios", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80", desc: "Acoustically treated amphitheater with laser 4K projection for anatomical chart abstraction lectures." },
          { title: "Cherry Blossom Collaborative Lounge", category: "lounge", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80", desc: "Ergonomic study breakout pod with ultra-fast Wi-Fi 6 for peer medical review discussions." },
          { title: "Enterprise Healthcare Recruitment Suite", category: "placement", image: "https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=1000&q=80", desc: "Private client tele-interview bays equipped for Optum, Omega, and Access Healthcare campus placements." },
          { title: "AAPC CPC Mock Examination Hall", category: "labs", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80", desc: "Timed examination desks replicating live AAPC proctored board testing conditions." },
          { title: "Faculty Mentorship & Counseling Cabin", category: "placement", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80", desc: "Dedicated one-on-one medical record analysis desks with CPC-certified senior mentors." },
          { title: "Reception & Student Welcome Desk", category: "lounge", image: "https://picsum.photos/seed/tf-reception/1000/700", desc: "Demo image — front office and candidate check-in area." },
          { title: "Medical Records Abstraction Bay", category: "labs", image: "https://picsum.photos/seed/tf-records/1000/700", desc: "Demo image — workstation cluster for chart abstraction practice." },
          { title: "Group Discussion Studio", category: "studios", image: "https://picsum.photos/seed/tf-studio/1000/700", desc: "Demo image — collaborative learning studio." },
          { title: "Campus Cafeteria & Breakout Zone", category: "lounge", image: "https://picsum.photos/seed/tf-cafe/1000/700", desc: "Demo image — student relaxation and networking space." }
        ],
        videos: [
          { title: "Saravanampatti Campus 4K Tour", duration: "02:45", poster: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", src: "https://media.w3.org/2010/05/sintel/trailer.mp4", desc: "Full walkthrough from reception through coding labs to placement interview rooms." },
          { title: "Live ICD-10 Medical Coding Lab Session", duration: "01:50", poster: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80", src: "https://media.w3.org/2010/05/bunny/trailer.mp4", desc: "Watch our students code operative inpatient surgery charts on dual-monitor bays." },
          { title: "AAPC Certified Trainer Classroom Demo", duration: "02:15", poster: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80", src: "https://media.w3.org/2010/05/video/movie_300.mp4", desc: "In-depth clinical pathology & modifier abstraction demo with real-time feedback." },
          { title: "Campus Placement Interview Drive", duration: "01:30", poster: "https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=800&q=80", src: "https://www.w3schools.com/html/mov_bbb.mp4", desc: "Omega & Access Healthcare live hiring screening inside Saravanampatti placement cells." },
          { title: "Simulation Lab Walkthrough (Demo)", duration: "02:00", poster: "https://picsum.photos/seed/tf-video5/800/450", src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", desc: "Demo video — sample campus simulation lab walkthrough." }
        ]
      },
      "gandhipuram": {
        id: "02",
        name: "Gandhipuram",
        isMain: false,
        region: "Tamil Nadu • Coimbatore",
        phone: "+91 93845 76852",
        tel: "+919384576852",
        avatar: "branches/branch-02.png",
        tagline: "Centrally located training studio next to Gandhipuram Central Bus Terminus with high-capacity simulation labs.",
        photos: [
          { title: "Central Bus Terminus Coding Studio", category: "labs", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80", desc: "Spacious dual-monitor workstation floor designed for intensive chart review." },
          { title: "Acoustic Seminar Hall", category: "studios", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80", desc: "Sound-isolated lecture room for clinical coding specialty modules." },
          { title: "Breakout Study Bays", category: "lounge", image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80", desc: "Quiet collaborative spaces for medical terminology and anatomy flashcard study." },
          { title: "HR Interview Room", category: "placement", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80", desc: "Mock interview environment for corporate recruitment readiness." }
        ],
        videos: [
          { title: "Gandhipuram Campus Overview", duration: "02:10", poster: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80", desc: "Step inside our high-connectivity city center campus." },
          { title: "Student Mock Test Experience", duration: "01:40", poster: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80", desc: "Hear from students completing their final CPC practice assessments." }
        ]
      },
      "hopes": {
        id: "03",
        name: "Hopes",
        isMain: false,
        region: "Tamil Nadu • Coimbatore",
        phone: "+91 93845 76852",
        tel: "+919384576852",
        avatar: "branches/branch-03.png",
        tagline: "Located on Avinashi Road near PSG Tech with modern glass-facade learning studios and tech amenities.",
        photos: [
          { title: "Avinashi Road Clinical Bay", category: "labs", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80", desc: "Hi-tech coding studio equipped with high-speed leased line fiber." },
          { title: "Executive Classroom", category: "studios", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80", desc: "Smart screen display systems for ICD-10 guidelines." }
        ],
        videos: [
          { title: "Hopes Campus Virtual Tour", duration: "02:00", poster: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", desc: "Tour the Avinashi Road facility and student labs." }
        ]
      },
      "salem": {
        id: "04",
        name: "Salem",
        isMain: false,
        region: "Tamil Nadu • Salem",
        phone: "+91 81487 32017",
        tel: "+918148732017",
        avatar: "branches/branch-04.png",
        tagline: "Regional training academy serving Central Tamil Nadu with dedicated simulation classrooms.",
        photos: [
          { title: "Salem Regional Simulation Lab", category: "labs", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80", desc: "State-of-the-art computer labs with medical encoder software." }
        ],
        videos: [
          { title: "Salem Center Tour & Student Experience", duration: "01:55", poster: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80", desc: "Discover how students in Salem achieve 90%+ first-attempt CPC pass rates." }
        ]
      },
      "trichy": {
        id: "05",
        name: "Trichy",
        isMain: false,
        region: "Tamil Nadu • Tiruchirappalli",
        phone: "+91 93845 76852",
        tel: "+919384576852",
        avatar: "branches/branch-05.png",
        tagline: "Central Tamil Nadu flagship branch featuring medical coding labs and campus recruitment desks.",
        photos: [
          { title: "Trichy Medical Coding Center", category: "labs", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80", desc: "Comfortable ergonomic workstations designed for full-day clinical simulations." }
        ],
        videos: [
          { title: "Trichy Campus Walkthrough", duration: "02:15", poster: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80", desc: "Explore our Tiruchirappalli facility." }
        ]
      },
      "theni": {
        id: "06",
        name: "Theni",
        isMain: false,
        region: "Tamil Nadu • Theni",
        phone: "+91 75388 43236",
        tel: "+917538843236",
        avatar: "branches/branch-06.png",
        tagline: "Southern Tamil Nadu healthcare training academy empowering students with certified coding careers.",
        photos: [
          { title: "Theni Campus Learning Lab", category: "labs", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80", desc: "Focused clinical training environment." }
        ],
        videos: [
          { title: "Theni Branch Facility Tour", duration: "01:35", poster: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80", desc: "See our vibrant student coding sessions in Theni." }
        ]
      },
      "kochi": {
        id: "07",
        name: "Kochi",
        isMain: false,
        region: "Kerala • Ernakulam",
        phone: "+91 90480 23242",
        tel: "+919048023242",
        avatar: "branches/branch-07.png",
        tagline: "Kerala hub in Ernakulam with premier AAPC exam preparation studio and international healthcare recruiters.",
        photos: [
          { title: "Kochi Marine Drive Facility", category: "labs", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80", desc: "Contemporary aesthetic paired with high-performance coding terminals." }
        ],
        videos: [
          { title: "Kochi Ernakulam Campus Video", duration: "02:20", poster: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", desc: "Walk through Kerala's top medical coding academy campus." }
        ]
      },
      "trivandrum": {
        id: "08",
        name: "Trivandrum",
        isMain: false,
        region: "Kerala • Thiruvananthapuram",
        phone: "+91 90480 23242",
        tel: "+919048023242",
        avatar: "branches/branch-08.png",
        tagline: "Capital city campus near Technopark with close ties to enterprise healthcare IT clients.",
        photos: [
          { title: "Technopark Gateway Studio", category: "labs", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80", desc: "IT-grade infrastructure with seamless mock client interview pods." }
        ],
        videos: [
          { title: "Trivandrum Center Showcase", duration: "01:50", poster: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80", desc: "Virtual tour of our Thiruvananthapuram branch." }
        ]
      },
      "ameerpet": {
        id: "09",
        name: "Ameerpet",
        isMain: false,
        region: "Telangana • Hyderabad",
        phone: "+91 87907 51742",
        tel: "+918790751742",
        avatar: "branches/branch-09.png",
        tagline: "Hyderabad education hub campus connected via Metro with dual-monitor coding studios.",
        photos: [
          { title: "Hyderabad Metro Coding Hub", category: "labs", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80", desc: "High-density computer lab with individual student dual monitors." }
        ],
        videos: [
          { title: "Ameerpet Campus Video Tour", duration: "02:05", poster: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80", desc: "Explore our Hyderabad flagship facility." }
        ]
      },
      "dilsukhnagar": {
        id: "10",
        name: "Dilsukhnagar",
        isMain: false,
        region: "Telangana • Hyderabad",
        phone: "+91 90305 08844",
        tel: "+919030508844",
        avatar: "branches/branch-10.png",
        tagline: "East Hyderabad training facility with expert instructors in ICD-10, CPT, and HCPCS.",
        photos: [
          { title: "Dilsukhnagar Classroom Arena", category: "studios", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80", desc: "Interactive smart learning with live medical chart reviews." }
        ],
        videos: [
          { title: "Dilsukhnagar Campus Walkthrough", duration: "01:45", poster: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80", desc: "Watch the daily routine of our coding students in Dilsukhnagar." }
        ]
      },
      "tirupati": {
        id: "11",
        name: "Tirupati",
        isMain: false,
        region: "Andhra Pradesh • Tirupati",
        phone: "+91 87904 24835",
        tel: "+918790424835",
        avatar: "branches/branch-11.png",
        tagline: "Rayalaseema premier academy campus providing accredited medical coding certifications.",
        photos: [
          { title: "Tirupati Regional Center", category: "labs", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80", desc: "Comfortable air-conditioned coding labs." }
        ],
        videos: [
          { title: "Tirupati Branch Overview", duration: "01:40", poster: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80", desc: "Experience our learning spaces in Tirupati." }
        ]
      },
      "vizag": {
        id: "12",
        name: "Vizag",
        isMain: false,
        region: "Andhra Pradesh • Visakhapatnam",
        phone: "+91 89775 07230",
        tel: "+918977507230",
        avatar: "branches/branch-12.png",
        tagline: "Coastal Andhra flagship campus in Visakhapatnam with world-class facilities and high placement records.",
        photos: [
          { title: "Visakhapatnam Coding Studio", category: "labs", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80", desc: "Modern coastal training center with high-spec equipment." }
        ],
        videos: [
          { title: "Vizag Campus Walkthrough", duration: "02:15", poster: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", desc: "Tour the premier coding academy in Visakhapatnam." }
        ]
      },
      "pune": {
        id: "13",
        name: "Pune",
        isMain: false,
        region: "Maharashtra • Pune",
        phone: "+91 81213 45955",
        tel: "+918121345955",
        avatar: "branches/branch-13.png",
        tagline: "Maharashtra flagship academy in Pune with top healthcare IT placement connections.",
        photos: [
          { title: "Pune Tech Corridor Lab", category: "labs", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80", desc: "Ultra-modern learning spaces with high-speed fiber." }
        ],
        videos: [
          { title: "Pune Campus 4K Video Tour", duration: "02:25", poster: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80", desc: "Explore our Pune center." }
        ]
      },
      "kolhapur": {
        id: "14",
        name: "Kolhapur",
        isMain: false,
        region: "Maharashtra • Kolhapur",
        phone: "+91 83904 52121",
        tel: "+918390452121",
        avatar: "branches/branch-14.png",
        tagline: "Western Maharashtra regional center empowering students with accredited AAPC coding careers.",
        photos: [
          { title: "Kolhapur Training Facility", category: "labs", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80", desc: "Ergonomic student desks and clinical libraries." }
        ],
        videos: [
          { title: "Kolhapur Center Video Overview", duration: "01:50", poster: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80", desc: "Tour our Kolhapur academy." }
        ]
      }
    };

    // ---------------------------------------------------------------------------
    // State & Dynamic Initialization
    // ---------------------------------------------------------------------------
    var activeBranchKey = "saravanampatti";
    var activeTab = "photos";
    var currentLightboxList = [];
    var currentLightboxIndex = 0;

    function initPage() {
      // 1. Read URL Query Parameter (?branch=...)
      const urlParams = new URLSearchParams((window.location.hash.split('?')[1] || ''));
      const branchParam = urlParams.get('branch');
      if (branchParam && BRANCHES_DATA[branchParam.toLowerCase()]) {
        activeBranchKey = branchParam.toLowerCase();
      }

      // 2. Render Branch Hopper Bar
      renderBranchHopper();
      enableDragScroll(document.getElementById("branchHopperList"));

      // 3. Load Branch Data
      loadBranch(activeBranchKey);
    }

    // Make a horizontal strip swipable: native touch swipe + mouse/trackpad drag-to-scroll.
    function enableDragScroll(el) {
      if (!el || el.dataset.dragScroll === "1") return;
      el.dataset.dragScroll = "1";
      let isDown = false, startX = 0, startScroll = 0, moved = false;

      el.addEventListener("mousedown", (e) => {
        isDown = true; moved = false;
        startX = e.pageX - el.offsetLeft;
        startScroll = el.scrollLeft;
        el.classList.add("dragging");
      });
      window.addEventListener("mouseup", () => {
        isDown = false; el.classList.remove("dragging");
      });
      el.addEventListener("mouseleave", () => {
        isDown = false; el.classList.remove("dragging");
      });
      el.addEventListener("mousemove", (e) => {
        if (!isDown) return;
        e.preventDefault();
        const walk = (e.pageX - el.offsetLeft) - startX;
        if (Math.abs(walk) > 4) moved = true;
        el.scrollLeft = startScroll - walk;
      });
      // Swallow the click that ends a drag so it doesn't switch branches.
      el.addEventListener("click", (e) => {
        if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
      }, true);
      // Vertical wheel / trackpad scrolls the strip horizontally, releasing to the page at the ends.
      el.addEventListener("wheel", (e) => {
        if (e.deltaY === 0) return;
        const atStart = el.scrollLeft <= 0;
        const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
        if ((e.deltaY < 0 && atStart) || (e.deltaY > 0 && atEnd)) return;
        el.scrollLeft += e.deltaY;
        e.preventDefault();
      }, { passive: false });
    }

    // ---------------------------------------------------------------------------
    // Tab Switcher
    // ---------------------------------------------------------------------------
    function switchTab(tab) {
      activeTab = tab;
      const photosBtn = document.getElementById("tabPhotosBtn");
      const videosBtn = document.getElementById("tabVideosBtn");
      const photosSec = document.getElementById("photoGallerySection");
      const videosSec = document.getElementById("videoGallerySection");

      const activeClass = "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all bg-white text-[#0B2538] shadow-sm";
      const inactiveClass = "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all text-slate-500 hover:text-[#0B2538]";

      if (tab === "photos") {
        photosBtn.className = activeClass;
        videosBtn.className = inactiveClass;
        photosSec.classList.remove("hidden");
        photosSec.classList.add("flex");
        videosSec.classList.add("hidden");
        videosSec.classList.remove("flex");
      } else {
        videosBtn.className = activeClass;
        photosBtn.className = inactiveClass;
        videosSec.classList.remove("hidden");
        videosSec.classList.add("flex");
        photosSec.classList.add("hidden");
        photosSec.classList.remove("flex");
      }
    }


    function renderBranchHopper() {
      const container = document.getElementById("branchHopperList");
      if (!container) return;

      container.innerHTML = Object.keys(BRANCHES_DATA).map(key => {
        const b = BRANCHES_DATA[key];
        const isSelected = key === activeBranchKey;
        return \`
          <button onclick="changeBranch('\${key}')" class="shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer \${
            isSelected 
              ? 'bg-[#0B2538] text-white shadow-xs' 
              : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0B2538]'
          }">
            <img src="\${b.avatar}" alt="\${b.name}" class="w-4 h-4 rounded-full object-cover" />
            <span>\${b.name}</span>
            <span class="text-[10px] font-mono opacity-70">#\${b.id}</span>
          </button>
        \`;
      }).join('');
    }

    function changeBranch(key) {
      if (!BRANCHES_DATA[key]) return;
      activeBranchKey = key;
      
      // Update URL without reload
      const newUrl = \`#/branch-tour?branch=\${encodeURIComponent(key)}\`;
      window.history.replaceState({ path: newUrl }, '', newUrl);

      renderBranchHopper();
      loadBranch(key);
    }

    function loadBranch(key) {
      const data = BRANCHES_DATA[key];
      if (!data) return;

      // Update Hero Elements
      document.getElementById("branchAvatar").src = data.avatar;
      const bannerEl = document.getElementById("branchBanner");
      if (bannerEl) bannerEl.src = (data.photos && data.photos[0] && data.photos[0].image) ? data.photos[0].image : data.avatar;
      document.getElementById("branchNumberBadge").textContent = data.id;
      document.getElementById("branchTitle").textContent = data.name;
      document.getElementById("branchRegion").innerHTML = \`
        <svg class="w-4 h-4 text-[#008577] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
          <circle cx="12" cy="9" r="3"></circle>
        </svg>
        <span>\${data.region}</span>
      \`;
      document.getElementById("branchTagline").textContent = data.tagline;

      const mainTag = document.getElementById("branchMainTag");
      if (mainTag) {
        mainTag.style.display = data.isMain ? 'inline-block' : 'none';
      }

      // Update Call & Directions links
      const branchDirectionsLink = document.getElementById("branchDirectionsLink");
      if (branchDirectionsLink) {
        const mapQuery = \`ThoughtFlows Medical Coding Academy \${data.name} \${data.region || ""}\`.trim();
        const mapsUrl = \`https://www.google.com/maps/search/?api=1&query=\${encodeURIComponent(mapQuery)}\`;
        branchDirectionsLink.href = mapsUrl;
        document.querySelectorAll("[data-dir-proxy]").forEach(a => { a.href = mapsUrl; });
      }
      const branchCallBtn = document.getElementById("branchCallBtn");
      if (branchCallBtn) branchCallBtn.href = \`tel:\${data.tel}\`;
      document.querySelectorAll("[data-call-proxy]").forEach(a => { a.href = \`tel:\${data.tel}\`; });

      // Update Badges Count
      const pCount = document.getElementById("photoCountBadge");
      if (pCount) pCount.textContent = data.photos.length;
      const vCount = document.getElementById("videoCountBadge");
      if (vCount) vCount.textContent = data.videos.length;

      // Render Simple Grids
      renderPhotos(data.photos);
      renderVideos(data.videos);
    }

    // ---------------------------------------------------------------------------
    // Simple Photos Grid Engine
    // ---------------------------------------------------------------------------
    function renderPhotos(photosList) {
      const grid = document.getElementById("photosGrid");
      if (!grid) return;

      if (!photosList || photosList.length === 0) {
        grid.innerHTML = \`
          <div class="col-span-full py-10 text-center text-slate-400 font-mono text-xs">
            No photos uploaded yet for this campus.
          </div>
        \`;
        return;
      }

      grid.innerHTML = photosList.map((photo, index) => \`
        <div onclick="openPhotoLightbox(\${index})" class="group relative aspect-square overflow-hidden bg-slate-100 rounded-md sm:rounded-lg cursor-pointer">
          <img src="\${photo.image}" alt="\${photo.title}" title="\${photo.title}" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 group-active:scale-95" loading="lazy" />
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
        </div>
      \`).join('');
    }

    // ---------------------------------------------------------------------------
    // Simple Videos Grid Engine
    // ---------------------------------------------------------------------------
    function renderVideos(videosList) {
      const grid = document.getElementById("videosGrid");
      if (!grid) return;

      if (!videosList || videosList.length === 0) {
        grid.innerHTML = \`
          <div class="col-span-full py-10 text-center text-slate-400 font-mono text-xs">
            No video tours uploaded yet for this campus.
          </div>
        \`;
        return;
      }

      grid.innerHTML = videosList.map((video, index) => \`
        <div onclick="openVideoLightbox(\${index})" class="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-xs hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col">
          <div class="relative w-full aspect-video overflow-hidden bg-slate-900">
            <img src="\${video.poster}" alt="\${video.title}" class="w-full h-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            <div class="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
            
            <!-- Play Circle -->
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-12 h-12 rounded-full bg-[#008577] text-white flex items-center justify-center shadow-md group-hover:scale-110 active:scale-95 transition-all">
                <svg class="w-5 h-5 fill-current ml-0.5" viewBox="0 0 24 24">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </div>
            </div>

            <!-- Duration Badge -->
            <div class="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-black/75 text-white">
              \${video.duration}
            </div>
          </div>
        </div>
      \`).join('');
    }

    // ---------------------------------------------------------------------------
    // Full-Screen Lightbox Modal Engine
    // ---------------------------------------------------------------------------
    function openPhotoLightbox(index) {
      const data = BRANCHES_DATA[activeBranchKey];
      if (!data) return;
      currentLightboxList = data.photos.map(p => ({
        type: 'photo',
        title: p.title,
        desc: p.desc,
        url: p.image
      }));
      currentLightboxIndex = index;
      showLightbox();
    }

    function openVideoLightbox(index) {
      const data = BRANCHES_DATA[activeBranchKey];
      if (!data) return;
      currentLightboxList = data.videos.map(v => ({
        type: 'video',
        title: v.title,
        desc: v.desc,
        url: v.poster,
        src: v.src,
        duration: v.duration
      }));
      currentLightboxIndex = index;
      showLightbox();
    }

    function showLightbox() {
      const modal = document.getElementById("mediaLightbox");
      const item = currentLightboxList[currentLightboxIndex];
      if (!modal || !item) return;

      const container = document.getElementById("modalMediaContainer");
      const typeBadge = document.getElementById("modalTypeBadge");
      const branchTag = document.getElementById("modalBranchTag");
      const counter = document.getElementById("modalCounter");
      const title = document.getElementById("modalCaptionTitle");
      const desc = document.getElementById("modalCaptionDesc");

      if (typeBadge) {
        typeBadge.textContent = item.type === 'photo' ? 'PHOTO' : '4K VIDEO';
        typeBadge.className = item.type === 'photo' 
          ? 'px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#008577] text-white' 
          : 'px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-600 text-white';
      }
      if (branchTag) branchTag.textContent = \`\${BRANCHES_DATA[activeBranchKey].name} Campus (#\${BRANCHES_DATA[activeBranchKey].id})\`;
      if (counter) counter.textContent = \`\${currentLightboxIndex + 1} / \${currentLightboxList.length}\`;
      if (title) title.textContent = item.title;
      if (desc) desc.textContent = item.desc;

      if (item.type === 'photo') {
        container.innerHTML = \`
          <img src="\${item.url}" alt="\${item.title}" class="max-h-full max-w-full object-contain rounded-xl shadow-2xl" />
        \`;
      } else {
        container.innerHTML = item.src ? \`
          <div class="relative max-h-full max-w-full w-full aspect-video rounded-xl overflow-hidden bg-black flex items-center justify-center shadow-2xl border border-white/10">
            <video src="\${item.src}" poster="\${item.url}" controls autoplay playsinline class="w-full h-full object-contain bg-black"></video>
          </div>
        \` : \`
          <div class="relative max-h-full max-w-full w-full aspect-video rounded-xl overflow-hidden bg-black flex items-center justify-center shadow-2xl border border-white/10">
            <img src="\${item.url}" alt="\${item.title}" class="w-full h-full object-cover opacity-60" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none"></div>
            <div class="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div class="w-20 h-20 rounded-full bg-[#008577] text-white flex items-center justify-center shadow-lg transform hover:scale-110 active:scale-95 transition-all cursor-pointer">
                <svg class="w-9 h-9 fill-current ml-1" viewBox="0 0 24 24">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </div>
              <span class="text-xs font-mono font-bold bg-black/70 px-3 py-1 rounded-full border border-white/20">
                4K Campus Video Tour • \${item.duration}
              </span>
            </div>
          </div>
        \`;
      }

      resetZoom();
      setupZoomGestures();
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.style.overflow = "hidden"; // lock background scroll
      // Build thumbs AFTER the popup is visible so widths measure correctly (for centering).
      renderThumbs();
      requestAnimationFrame(renderThumbs);
      setTimeout(renderThumbs, 120);
    }

    function closeLightbox() {
      const modal = document.getElementById("mediaLightbox");
      if (modal) {
        const vid = modal.querySelector("video");
        if (vid) { vid.pause(); vid.removeAttribute("src"); vid.load(); }
        modal.classList.remove("flex");
        modal.classList.add("hidden");
        document.body.style.overflow = ""; // unlock scroll
      }
    }

    function onBackdropClick(e) {
      if (e.target.id === 'mediaLightbox') {
        closeLightbox();
      }
    }

    function navigateLightbox(dir) {
      if (currentLightboxList.length === 0) return;
      currentLightboxIndex = (currentLightboxIndex + dir + currentLightboxList.length) % currentLightboxList.length;
      showLightbox();
    }

    function goToLightbox(i) {
      if (i < 0 || i >= currentLightboxList.length) return;
      currentLightboxIndex = i;
      showLightbox();
    }

    function renderThumbs() {
      const wrap = document.getElementById("modalThumbs");
      if (!wrap) return;
      const items = currentLightboxList.map((it, i) => \`
        <button data-ti="\${i}" onclick="goToLightbox(\${i})" class="thumb-item shrink-0 w-[21vw] sm:w-24 aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all \${i === currentLightboxIndex ? 'border-white' : 'border-transparent opacity-55 hover:opacity-100'}">
          <img src="\${it.url}" alt="" class="w-full h-full object-cover" loading="lazy" />
        </button>
      \`).join("");
      wrap.innerHTML = items;
      // end spacers so the first/last thumb can also reach the centre
      const sample = wrap.querySelector(".thumb-item");
      const tw = sample ? sample.getBoundingClientRect().width : 80;
      const pad = Math.max(0, wrap.clientWidth / 2 - tw / 2);
      wrap.insertAdjacentHTML("afterbegin", \`<div class="shrink-0" style="width:\${pad}px"></div>\`);
      wrap.insertAdjacentHTML("beforeend", \`<div class="shrink-0" style="width:\${pad}px"></div>\`);
      centerActiveThumb(false);
    }
    function centerActiveThumb(smooth) {
      const wrap = document.getElementById("modalThumbs");
      if (!wrap) return;
      const active = wrap.querySelector(\`.thumb-item[data-ti="\${currentLightboxIndex}"]\`);
      if (!active) return;
      const target = active.offsetLeft + active.offsetWidth / 2 - wrap.clientWidth / 2;
      wrap.scrollTo({ left: Math.max(0, target), behavior: smooth ? "smooth" : "auto" });
    }

    // Keyboard support
    window.addEventListener("keydown", (e) => {
      const modal = document.getElementById("mediaLightbox");
      if (modal && !modal.classList.contains("hidden")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") navigateLightbox(-1);
        if (e.key === "ArrowRight") navigateLightbox(1);
      }
    });

    // --- Pinch / double-tap zoom for popup photos (mobile-gallery style) ---
    var zoomScale = 1, zoomTx = 0, zoomTy = 0;
    function currentZoomImg() {
      const c = document.getElementById("modalMediaContainer");
      if (!c || c.querySelector("video")) return null; // photos only
      return c.querySelector("img");
    }
    function applyZoom() {
      const img = currentZoomImg();
      if (!img) return;
      img.style.transformOrigin = "center center";
      img.style.transform = \`translate(\${zoomTx}px, \${zoomTy}px) scale(\${zoomScale})\`;
      img.style.cursor = zoomScale > 1 ? "grab" : "default";
      img.style.willChange = "transform";
    }
    function resetZoom() {
      zoomScale = 1; zoomTx = 0; zoomTy = 0;
      const img = currentZoomImg();
      if (img) { img.style.transform = ""; img.style.cursor = ""; }
    }

    // Keep the close (x) pinned to the actual rendered media's top-right corner.
    function positionClose() {
      const modal = document.getElementById("mediaLightbox");
      if (!modal || modal.classList.contains("hidden")) return;
      const card = modal.querySelector(":scope > div");
      const media = document.getElementById("modalMediaContainer");
      const btn = modal.querySelector('button[aria-label="Close"]');
      if (!card || !media || !btn) return;
      // Close button is positioned via CSS at the backdrop's top-right; nothing to do here.
    }
    window.addEventListener("resize", positionClose);
    window.addEventListener("resize", () => {
      const m = document.getElementById("mediaLightbox");
      if (m && !m.classList.contains("hidden")) renderThumbs();
    });
    function clampPan() {
      const img = currentZoomImg();
      if (!img) return;
      const maxX = (img.clientWidth * (zoomScale - 1)) / 2;
      const maxY = (img.clientHeight * (zoomScale - 1)) / 2;
      zoomTx = Math.max(-maxX, Math.min(maxX, zoomTx));
      zoomTy = Math.max(-maxY, Math.min(maxY, zoomTy));
    }
    function setupZoomGestures() {
      const c = document.getElementById("modalMediaContainer");
      if (!c || c.dataset.zoomReady === "1") return;
      c.dataset.zoomReady = "1";
      let startDist = 0, startScale = 1;
      let panning = false, panStartX = 0, panStartY = 0, panBaseTx = 0, panBaseTy = 0;
      let lastTap = 0;
      const d2 = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
      c.addEventListener("touchstart", (e) => {
        if (!currentZoomImg()) return;
        if (e.touches.length === 2) {
          startDist = d2(e.touches); startScale = zoomScale; e.preventDefault();
        } else if (e.touches.length === 1 && zoomScale > 1) {
          panning = true;
          panStartX = e.touches[0].clientX; panStartY = e.touches[0].clientY;
          panBaseTx = zoomTx; panBaseTy = zoomTy;
        }
      }, { passive: false });
      c.addEventListener("touchmove", (e) => {
        if (!currentZoomImg()) return;
        if (e.touches.length === 2 && startDist > 0) {
          zoomScale = Math.max(1, Math.min(4, startScale * d2(e.touches) / startDist));
          if (zoomScale === 1) { zoomTx = 0; zoomTy = 0; }
          clampPan(); applyZoom(); e.preventDefault();
        } else if (panning && e.touches.length === 1) {
          zoomTx = panBaseTx + (e.touches[0].clientX - panStartX);
          zoomTy = panBaseTy + (e.touches[0].clientY - panStartY);
          clampPan(); applyZoom(); e.preventDefault();
        }
      }, { passive: false });
      c.addEventListener("touchend", (e) => {
        panning = false; startDist = 0;
        if (zoomScale <= 1) { zoomTx = 0; zoomTy = 0; applyZoom(); }
        if (e.touches.length === 0 && e.changedTouches.length === 1) {
          const now = Date.now();
          if (now - lastTap < 300) {
            zoomScale = zoomScale > 1 ? 1 : 2.2;
            if (zoomScale === 1) { zoomTx = 0; zoomTy = 0; }
            applyZoom(); lastTap = 0;
          } else { lastTap = now; }
        }
      }, { passive: false });
      c.addEventListener("dblclick", () => {
        if (!currentZoomImg()) return;
        zoomScale = zoomScale > 1 ? 1 : 2.2;
        if (zoomScale === 1) { zoomTx = 0; zoomTy = 0; }
        applyZoom();
      });
      c.addEventListener("wheel", (e) => {
        if (!currentZoomImg()) return;
        e.preventDefault();
        zoomScale = Math.max(1, Math.min(4, zoomScale - e.deltaY * 0.0025));
        if (zoomScale === 1) { zoomTx = 0; zoomTy = 0; }
        clampPan(); applyZoom();
      }, { passive: false });
    }

    // Touch swipe on the carousel (disabled while an image is zoomed in).
    (function enableLightboxSwipe() {
      const modal = document.getElementById("mediaLightbox");
      if (!modal) return;
      let startX = 0, startY = 0, tracking = false;
      modal.addEventListener("touchstart", (e) => {
        if (modal.classList.contains("hidden") || e.touches.length !== 1 || zoomScale > 1) return;
        tracking = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      modal.addEventListener("touchend", (e) => {
        if (!tracking) return;
        tracking = false;
        if (zoomScale > 1) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - startX, dy = t.clientY - startY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          navigateLightbox(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    })();

    // Start on load
    window.addEventListener("DOMContentLoaded", initPage);
  `;function mp(){return Ui(pp),qe.jsx("div",{className:"w-full min-h-screen flex flex-col font-sans antialiased landing-bg-surface text-slate-800",dangerouslySetInnerHTML:{__html:fp}})}const hp=`

  <!-- Minimalist Sticky Navigation Bar -->
  <header class="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-hairline">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      
      <!-- Left: Brand -->
      <a href="/index.html" class="flex items-center group">
        <div class="bg-white px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl shadow-sm border border-hairline flex items-center">
          <img src="/thoughtflows-logo.png" alt="ThoughtFlows - No:1 Medical Coding Academy" class="h-6 sm:h-7 md:h-8 w-auto object-contain" />
        </div>
      </a>

      <!-- Right: Back to Gallery & Schedule Visit -->
      <div class="flex items-center gap-3">
        <a href="/index.html" class="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy hover:text-brand-azure px-3 py-2 rounded-lg transition-colors">
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span>Campus Deck</span>
        </a>

        <a href="/branch-tour.html" id="navTourLink" class="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal hover:text-teal-700 px-3 py-2 rounded-lg transition-colors border border-brand-teal/30 bg-teal-50/50">
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21 15 16 10 5 21"></polyline>
          </svg>
          <span>Photos & Video Tour →</span>
        </a>

        <a href="https://wa.me/919384576852?text=Hi%20ThoughtFlows,%20I%20would%20like%20directions%20and%20counselor%20support%20for%20my%20campus%20visit." 
           target="_blank" rel="noopener"
           class="inline-flex items-center gap-2 text-xs font-bold text-white bg-brand-navy hover:bg-brand-navyLight px-4 py-2.5 rounded-full transition-all shadow-subtle">
          <span>Need Help Reaching?</span>
        </a>
      </div>
    </div>
  </header>

  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
    
    <!-- Hero / Eyebrow -->
    <div class="max-w-3xl mb-8">
      <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-white text-brand-navy border border-hairline shadow-subtle mb-3">
        <span class="w-2 h-2 rounded-full bg-brand-teal"></span>
        <span>BROCHURE QR COMPANION &bull; TRANSIT &amp; DIRECTIONS</span>
      </div>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
        How to Reach ThoughtFlows Campuses
      </h1>
      <p class="mt-3 text-sm sm:text-base text-brand-slate">
        Direct driving routes, walking distances from primary bus hubs, and Google Map locations for our key healthcare edtech training facilities.
      </p>
    </div>

    <!-- Quick Campus Selector -->
    <div class="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
      <a href="#saravanampatti" class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-navy text-white shrink-0">Saravanampatti HQ</a>
      <a href="#gandhipuram" class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-brand-navy border border-hairline hover:bg-slate-100 shrink-0">Gandhipuram</a>
      <a href="#hopes" class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-brand-navy border border-hairline hover:bg-slate-100 shrink-0">Hopes (Peelamedu)</a>
      <a href="#salem" class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-brand-navy border border-hairline hover:bg-slate-100 shrink-0">Salem</a>
      <a href="#trichy" class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-brand-navy border border-hairline hover:bg-slate-100 shrink-0">Trichy</a>
      <a href="#kochi" class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-brand-navy border border-hairline hover:bg-slate-100 shrink-0">Kochi</a>
      <a href="#hyderabad" class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-brand-navy border border-hairline hover:bg-slate-100 shrink-0">Hyderabad</a>
    </div>

    <!-- Detailed Direction Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

      <!-- 1. Saravanampatti HQ -->
      <div id="saravanampatti" class="bg-white rounded-2xl p-6 sm:p-7 border border-hairline shadow-subtle scroll-mt-24">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-brand-teal"></span>
            <h2 class="text-lg font-bold text-brand-navy">Saravanampatti HQ &bull; Coimbatore</h2>
          </div>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-tealLight text-brand-tealDark font-bold">REGIONAL HQ</span>
        </div>

        <p class="text-xs text-brand-slate leading-relaxed mb-4">
          ThoughtFlows Academy Towers, Sathy Main Road, Opposite SNS Spine Road, Saravanampatti, Coimbatore, Tamil Nadu 641035.
        </p>

        <!-- Transit Points -->
        <div class="space-y-2 text-xs text-brand-slate bg-brand-bgLight p-3.5 rounded-xl border border-hairline mb-5">
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Bus Transit:</strong>
            <span>Direct buses from Gandhipuram (Route 45, 45B, 82, 100). Alight at Saravanampatti Checkpost. 2 min walk.</span>
          </div>
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Railway Stn:</strong>
            <span>Coimbatore Junction is 11 km (approx 25 mins by cab / city bus).</span>
          </div>
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Landmark:</strong>
            <span>Near CHIL SEZ IT Park entrance and KCT Tech Junction.</span>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <a href="https://maps.google.com/?q=ThoughtFlows+Medical+Coding+Academy+Saravanampatti" target="_blank" rel="noopener" class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-navy hover:bg-brand-navyLight text-white text-xs font-bold transition-all">
            <svg class="w-4 h-4 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span>Open Google Maps</span>
          </a>
          <a href="tel:+919384576852" class="px-4 py-2.5 rounded-xl border border-hairline hover:bg-slate-50 text-brand-navy text-xs font-bold">
            Call Campus
          </a>
        </div>
      </div>

      <!-- 2. Gandhipuram Campus -->
      <div id="gandhipuram" class="bg-white rounded-2xl p-6 sm:p-7 border border-hairline shadow-subtle scroll-mt-24">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-brand-azure"></span>
            <h2 class="text-lg font-bold text-brand-navy">Gandhipuram Campus &bull; Coimbatore</h2>
          </div>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-azureLight text-brand-azure font-bold">CITY HUB</span>
        </div>

        <p class="text-xs text-brand-slate leading-relaxed mb-4">
          2nd Floor, Royal Arcade, 3rd Street, Cross Cut Road, Gandhipuram, Coimbatore, Tamil Nadu 641012.
        </p>

        <div class="space-y-2 text-xs text-brand-slate bg-brand-bgLight p-3.5 rounded-xl border border-hairline mb-5">
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Bus Transit:</strong>
            <span>Just 250 meters from Gandhipuram Central Bus Terminus. Easy 3-minute walking distance.</span>
          </div>
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Railway Stn:</strong>
            <span>Coimbatore Central Railway Station is 3.5 km (approx 10 mins).</span>
          </div>
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Landmark:</strong>
            <span>Behind Lakshmi Complex, adjacent to Cross Cut Road shopping arcade.</span>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <a href="https://maps.google.com/?q=ThoughtFlows+Medical+Coding+Academy+Gandhipuram" target="_blank" rel="noopener" class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-navy hover:bg-brand-navyLight text-white text-xs font-bold transition-all">
            <svg class="w-4 h-4 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span>Open Google Maps</span>
          </a>
          <a href="tel:+919384576852" class="px-4 py-2.5 rounded-xl border border-hairline hover:bg-slate-50 text-brand-navy text-xs font-bold">
            Call Campus
          </a>
        </div>
      </div>

      <!-- 3. Hopes Peelamedu Campus -->
      <div id="hopes" class="bg-white rounded-2xl p-6 sm:p-7 border border-hairline shadow-subtle scroll-mt-24">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-brand-teal"></span>
            <h2 class="text-lg font-bold text-brand-navy">Hopes Campus (Peelamedu) &bull; Coimbatore</h2>
          </div>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold">AVINASHI RD</span>
        </div>

        <p class="text-xs text-brand-slate leading-relaxed mb-4">
          Avinashi Road, Adjacent to Peelamedu Post Office, Near PSG IMS Hospitals, Peelamedu, Coimbatore, Tamil Nadu 641004.
        </p>

        <div class="space-y-2 text-xs text-brand-slate bg-brand-bgLight p-3.5 rounded-xl border border-hairline mb-5">
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Bus Transit:</strong>
            <span>Hopes College Bus Stop (100 meters). All buses towards Airport, Tirupur, Erode stop here.</span>
          </div>
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Airport:</strong>
            <span>Coimbatore International Airport (CJB) is just 4 km (10 mins).</span>
          </div>
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Landmark:</strong>
            <span>Next to PSG Medical College campus bridge on Avinashi Main Road.</span>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <a href="https://maps.google.com/?q=ThoughtFlows+Medical+Coding+Academy+Hopes+Peelamedu" target="_blank" rel="noopener" class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-navy hover:bg-brand-navyLight text-white text-xs font-bold transition-all">
            <svg class="w-4 h-4 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span>Open Google Maps</span>
          </a>
          <a href="tel:+919384576852" class="px-4 py-2.5 rounded-xl border border-hairline hover:bg-slate-50 text-brand-navy text-xs font-bold">
            Call Campus
          </a>
        </div>
      </div>

      <!-- 4. Salem Central -->
      <div id="salem" class="bg-white rounded-2xl p-6 sm:p-7 border border-hairline shadow-subtle scroll-mt-24">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <h2 class="text-lg font-bold text-brand-navy">Salem Campus &bull; Fairlands</h2>
          </div>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-bold">SALEM</span>
        </div>

        <p class="text-xs text-brand-slate leading-relaxed mb-4">
          Fairlands Main Road, Opposite ARRS Multiplex, Meyyanur Bypass Road, Salem, Tamil Nadu 636016.
        </p>

        <div class="space-y-2 text-xs text-brand-slate bg-brand-bgLight p-3.5 rounded-xl border border-hairline mb-5">
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Bus Transit:</strong>
            <span>Salem New Bus Stand is 1 km (3 mins by auto or direct city bus).</span>
          </div>
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Railway Stn:</strong>
            <span>Salem Junction is 2.5 km (approx 8 mins).</span>
          </div>
          <div class="flex items-start gap-2">
            <strong class="text-brand-navy shrink-0 font-mono text-[11px]">Landmark:</strong>
            <span>Near Saradha College Road junction &amp; ARRS Cinemas.</span>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <a href="https://maps.google.com/?q=ThoughtFlows+Medical+Coding+Academy+Salem" target="_blank" rel="noopener" class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-navy hover:bg-brand-navyLight text-white text-xs font-bold transition-all">
            <svg class="w-4 h-4 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span>Open Google Maps</span>
          </a>
          <a href="tel:+919384576852" class="px-4 py-2.5 rounded-xl border border-hairline hover:bg-slate-50 text-brand-navy text-xs font-bold">
            Call Campus
          </a>
        </div>
      </div>

    </div>

    <!-- Bottom return banner -->
    <div class="mt-12 p-6 rounded-2xl bg-brand-navy text-white flex flex-col sm:flex-row items-center justify-between gap-4">
      <div>
        <h3 class="text-base font-bold text-white">Looking for Classroom &amp; Coding Bay Photos?</h3>
        <p class="text-xs text-slate-300 mt-1">Explore our full-screen 4K photo gallery and facility specifications.</p>
      </div>
      <a href="/index.html" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-teal hover:bg-brand-tealDark text-white text-xs font-bold transition-all shrink-0">
        <span>View Campus Photo Gallery &rarr;</span>
      </a>
    </div>

  </main>

  `,gp=`
    // Smart URL branch anchor handler
    window.addEventListener('DOMContentLoaded', () => {
      const urlParams = new URLSearchParams(window.location.search);
      const branchParam = urlParams.get('branch');
      if (branchParam) {
        const target = document.getElementById(branchParam.toLowerCase());
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          target.classList.add('ring-2', 'ring-brand-teal');
        }
      }
    });
  

    // In-page section links: scroll instead of changing the router hash.
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      a.addEventListener('click', function (e) {
        var el = document.getElementById(href.slice(1));
        if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    });
`;function vp(){return Ui(gp),qe.jsx("div",{className:"bg-brand-bgLight text-brand-slate font-sans antialiased selection:bg-brand-teal selection:text-white pb-24 md:pb-12 min-h-screen",dangerouslySetInnerHTML:{__html:hp}})}wf.createRoot(document.getElementById("root")).render(qe.jsx(up,{children:qe.jsxs(ip,{children:[qe.jsx(kr,{path:"/",element:qe.jsx(nc,{})}),qe.jsx(kr,{path:"/branch-tour",element:qe.jsx(mp,{})}),qe.jsx(kr,{path:"/directions",element:qe.jsx(vp,{})}),qe.jsx(kr,{path:"*",element:qe.jsx(nc,{})})]})}));
