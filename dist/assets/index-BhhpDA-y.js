(function(){const j=document.createElement("link").relList;if(j&&j.supports&&j.supports("modulepreload"))return;for(const v of document.querySelectorAll('link[rel="modulepreload"]'))C(v);new MutationObserver(v=>{for(const p of v)if(p.type==="childList")for(const I of p.addedNodes)I.tagName==="LINK"&&I.rel==="modulepreload"&&C(I)}).observe(document,{childList:!0,subtree:!0});function u(v){const p={};return v.integrity&&(p.integrity=v.integrity),v.referrerPolicy&&(p.referrerPolicy=v.referrerPolicy),v.crossOrigin==="use-credentials"?p.credentials="include":v.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function C(v){if(v.ep)return;v.ep=!0;const p=u(v);fetch(v.href,p)}})();function Qd(c){return c&&c.__esModule&&Object.prototype.hasOwnProperty.call(c,"default")?c.default:c}var Wl={exports:{}},Cn={},Ll={exports:{}},se={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ld;function Xu(){if(Ld)return se;Ld=1;var c=Symbol.for("react.element"),j=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),I=Symbol.for("react.context"),E=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),N=Symbol.for("react.memo"),U=Symbol.for("react.lazy"),K=Symbol.iterator;function _(g){return g===null||typeof g!="object"?null:(g=K&&g[K]||g["@@iterator"],typeof g=="function"?g:null)}var Y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,R={};function T(g,z,le){this.props=g,this.context=z,this.refs=R,this.updater=le||Y}T.prototype.isReactComponent={},T.prototype.setState=function(g,z){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,z,"setState")},T.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function w(){}w.prototype=T.prototype;function b(g,z,le){this.props=g,this.context=z,this.refs=R,this.updater=le||Y}var Q=b.prototype=new w;Q.constructor=b,S(Q,T.prototype),Q.isPureReactComponent=!0;var re=Array.isArray,Z=Object.prototype.hasOwnProperty,H={current:null},ie={key:!0,ref:!0,__self:!0,__source:!0};function xe(g,z,le){var ae,ue={},pe=null,ve=null;if(z!=null)for(ae in z.ref!==void 0&&(ve=z.ref),z.key!==void 0&&(pe=""+z.key),z)Z.call(z,ae)&&!ie.hasOwnProperty(ae)&&(ue[ae]=z[ae]);var me=arguments.length-2;if(me===1)ue.children=le;else if(1<me){for(var ke=Array(me),Ze=0;Ze<me;Ze++)ke[Ze]=arguments[Ze+2];ue.children=ke}if(g&&g.defaultProps)for(ae in me=g.defaultProps,me)ue[ae]===void 0&&(ue[ae]=me[ae]);return{$$typeof:c,type:g,key:pe,ref:ve,props:ue,_owner:H.current}}function _e(g,z){return{$$typeof:c,type:g.type,key:z,ref:g.ref,props:g.props,_owner:g._owner}}function he(g){return typeof g=="object"&&g!==null&&g.$$typeof===c}function ze(g){var z={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(le){return z[le]})}var F=/\/+/g;function oe(g,z){return typeof g=="object"&&g!==null&&g.key!=null?ze(""+g.key):z.toString(36)}function B(g,z,le,ae,ue){var pe=typeof g;(pe==="undefined"||pe==="boolean")&&(g=null);var ve=!1;if(g===null)ve=!0;else switch(pe){case"string":case"number":ve=!0;break;case"object":switch(g.$$typeof){case c:case j:ve=!0}}if(ve)return ve=g,ue=ue(ve),g=ae===""?"."+oe(ve,0):ae,re(ue)?(le="",g!=null&&(le=g.replace(F,"$&/")+"/"),B(ue,z,le,"",function(Ze){return Ze})):ue!=null&&(he(ue)&&(ue=_e(ue,le+(!ue.key||ve&&ve.key===ue.key?"":(""+ue.key).replace(F,"$&/")+"/")+g)),z.push(ue)),1;if(ve=0,ae=ae===""?".":ae+":",re(g))for(var me=0;me<g.length;me++){pe=g[me];var ke=ae+oe(pe,me);ve+=B(pe,z,le,ke,ue)}else if(ke=_(g),typeof ke=="function")for(g=ke.call(g),me=0;!(pe=g.next()).done;)pe=pe.value,ke=ae+oe(pe,me++),ve+=B(pe,z,le,ke,ue);else if(pe==="object")throw z=String(g),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.");return ve}function de(g,z,le){if(g==null)return g;var ae=[],ue=0;return B(g,ae,"","",function(pe){return z.call(le,pe,ue++)}),ae}function Ne(g){if(g._status===-1){var z=g._result;z=z(),z.then(function(le){(g._status===0||g._status===-1)&&(g._status=1,g._result=le)},function(le){(g._status===0||g._status===-1)&&(g._status=2,g._result=le)}),g._status===-1&&(g._status=0,g._result=z)}if(g._status===1)return g._result.default;throw g._result}var ye={current:null},k={transition:null},O={ReactCurrentDispatcher:ye,ReactCurrentBatchConfig:k,ReactCurrentOwner:H};function L(){throw Error("act(...) is not supported in production builds of React.")}return se.Children={map:de,forEach:function(g,z,le){de(g,function(){z.apply(this,arguments)},le)},count:function(g){var z=0;return de(g,function(){z++}),z},toArray:function(g){return de(g,function(z){return z})||[]},only:function(g){if(!he(g))throw Error("React.Children.only expected to receive a single React element child.");return g}},se.Component=T,se.Fragment=u,se.Profiler=v,se.PureComponent=b,se.StrictMode=C,se.Suspense=D,se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=O,se.act=L,se.cloneElement=function(g,z,le){if(g==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+g+".");var ae=S({},g.props),ue=g.key,pe=g.ref,ve=g._owner;if(z!=null){if(z.ref!==void 0&&(pe=z.ref,ve=H.current),z.key!==void 0&&(ue=""+z.key),g.type&&g.type.defaultProps)var me=g.type.defaultProps;for(ke in z)Z.call(z,ke)&&!ie.hasOwnProperty(ke)&&(ae[ke]=z[ke]===void 0&&me!==void 0?me[ke]:z[ke])}var ke=arguments.length-2;if(ke===1)ae.children=le;else if(1<ke){me=Array(ke);for(var Ze=0;Ze<ke;Ze++)me[Ze]=arguments[Ze+2];ae.children=me}return{$$typeof:c,type:g.type,key:ue,ref:pe,props:ae,_owner:ve}},se.createContext=function(g){return g={$$typeof:I,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},g.Provider={$$typeof:p,_context:g},g.Consumer=g},se.createElement=xe,se.createFactory=function(g){var z=xe.bind(null,g);return z.type=g,z},se.createRef=function(){return{current:null}},se.forwardRef=function(g){return{$$typeof:E,render:g}},se.isValidElement=he,se.lazy=function(g){return{$$typeof:U,_payload:{_status:-1,_result:g},_init:Ne}},se.memo=function(g,z){return{$$typeof:N,type:g,compare:z===void 0?null:z}},se.startTransition=function(g){var z=k.transition;k.transition={};try{g()}finally{k.transition=z}},se.unstable_act=L,se.useCallback=function(g,z){return ye.current.useCallback(g,z)},se.useContext=function(g){return ye.current.useContext(g)},se.useDebugValue=function(){},se.useDeferredValue=function(g){return ye.current.useDeferredValue(g)},se.useEffect=function(g,z){return ye.current.useEffect(g,z)},se.useId=function(){return ye.current.useId()},se.useImperativeHandle=function(g,z,le){return ye.current.useImperativeHandle(g,z,le)},se.useInsertionEffect=function(g,z){return ye.current.useInsertionEffect(g,z)},se.useLayoutEffect=function(g,z){return ye.current.useLayoutEffect(g,z)},se.useMemo=function(g,z){return ye.current.useMemo(g,z)},se.useReducer=function(g,z,le){return ye.current.useReducer(g,z,le)},se.useRef=function(g){return ye.current.useRef(g)},se.useState=function(g){return ye.current.useState(g)},se.useSyncExternalStore=function(g,z,le){return ye.current.useSyncExternalStore(g,z,le)},se.useTransition=function(){return ye.current.useTransition()},se.version="18.3.1",se}var Bd;function Al(){return Bd||(Bd=1,Ll.exports=Xu()),Ll.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _d;function $u(){if(_d)return Cn;_d=1;var c=Al(),j=Symbol.for("react.element"),u=Symbol.for("react.fragment"),C=Object.prototype.hasOwnProperty,v=c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function I(E,D,N){var U,K={},_=null,Y=null;N!==void 0&&(_=""+N),D.key!==void 0&&(_=""+D.key),D.ref!==void 0&&(Y=D.ref);for(U in D)C.call(D,U)&&!p.hasOwnProperty(U)&&(K[U]=D[U]);if(E&&E.defaultProps)for(U in D=E.defaultProps,D)K[U]===void 0&&(K[U]=D[U]);return{$$typeof:j,type:E,key:_,ref:Y,props:K,_owner:v.current}}return Cn.Fragment=u,Cn.jsx=I,Cn.jsxs=I,Cn}var Fd;function Ku(){return Fd||(Fd=1,Wl.exports=$u()),Wl.exports}var i=Ku(),G=Al();const qu=Qd(G);var _i={},Bl={exports:{}},Je={},_l={exports:{}},Fl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ad;function Ju(){return Ad||(Ad=1,(function(c){function j(k,O){var L=k.length;k.push(O);e:for(;0<L;){var g=L-1>>>1,z=k[g];if(0<v(z,O))k[g]=O,k[L]=z,L=g;else break e}}function u(k){return k.length===0?null:k[0]}function C(k){if(k.length===0)return null;var O=k[0],L=k.pop();if(L!==O){k[0]=L;e:for(var g=0,z=k.length,le=z>>>1;g<le;){var ae=2*(g+1)-1,ue=k[ae],pe=ae+1,ve=k[pe];if(0>v(ue,L))pe<z&&0>v(ve,ue)?(k[g]=ve,k[pe]=L,g=pe):(k[g]=ue,k[ae]=L,g=ae);else if(pe<z&&0>v(ve,L))k[g]=ve,k[pe]=L,g=pe;else break e}}return O}function v(k,O){var L=k.sortIndex-O.sortIndex;return L!==0?L:k.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;c.unstable_now=function(){return p.now()}}else{var I=Date,E=I.now();c.unstable_now=function(){return I.now()-E}}var D=[],N=[],U=1,K=null,_=3,Y=!1,S=!1,R=!1,T=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Q(k){for(var O=u(N);O!==null;){if(O.callback===null)C(N);else if(O.startTime<=k)C(N),O.sortIndex=O.expirationTime,j(D,O);else break;O=u(N)}}function re(k){if(R=!1,Q(k),!S)if(u(D)!==null)S=!0,Ne(Z);else{var O=u(N);O!==null&&ye(re,O.startTime-k)}}function Z(k,O){S=!1,R&&(R=!1,w(xe),xe=-1),Y=!0;var L=_;try{for(Q(O),K=u(D);K!==null&&(!(K.expirationTime>O)||k&&!ze());){var g=K.callback;if(typeof g=="function"){K.callback=null,_=K.priorityLevel;var z=g(K.expirationTime<=O);O=c.unstable_now(),typeof z=="function"?K.callback=z:K===u(D)&&C(D),Q(O)}else C(D);K=u(D)}if(K!==null)var le=!0;else{var ae=u(N);ae!==null&&ye(re,ae.startTime-O),le=!1}return le}finally{K=null,_=L,Y=!1}}var H=!1,ie=null,xe=-1,_e=5,he=-1;function ze(){return!(c.unstable_now()-he<_e)}function F(){if(ie!==null){var k=c.unstable_now();he=k;var O=!0;try{O=ie(!0,k)}finally{O?oe():(H=!1,ie=null)}}else H=!1}var oe;if(typeof b=="function")oe=function(){b(F)};else if(typeof MessageChannel<"u"){var B=new MessageChannel,de=B.port2;B.port1.onmessage=F,oe=function(){de.postMessage(null)}}else oe=function(){T(F,0)};function Ne(k){ie=k,H||(H=!0,oe())}function ye(k,O){xe=T(function(){k(c.unstable_now())},O)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(k){k.callback=null},c.unstable_continueExecution=function(){S||Y||(S=!0,Ne(Z))},c.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_e=0<k?Math.floor(1e3/k):5},c.unstable_getCurrentPriorityLevel=function(){return _},c.unstable_getFirstCallbackNode=function(){return u(D)},c.unstable_next=function(k){switch(_){case 1:case 2:case 3:var O=3;break;default:O=_}var L=_;_=O;try{return k()}finally{_=L}},c.unstable_pauseExecution=function(){},c.unstable_requestPaint=function(){},c.unstable_runWithPriority=function(k,O){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var L=_;_=k;try{return O()}finally{_=L}},c.unstable_scheduleCallback=function(k,O,L){var g=c.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?g+L:g):L=g,k){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=L+z,k={id:U++,callback:O,priorityLevel:k,startTime:L,expirationTime:z,sortIndex:-1},L>g?(k.sortIndex=L,j(N,k),u(D)===null&&k===u(N)&&(R?(w(xe),xe=-1):R=!0,ye(re,L-g))):(k.sortIndex=z,j(D,k),S||Y||(S=!0,Ne(Z))),k},c.unstable_shouldYield=ze,c.unstable_wrapCallback=function(k){var O=_;return function(){var L=_;_=O;try{return k.apply(this,arguments)}finally{_=L}}}})(Fl)),Fl}var Od;function Zu(){return Od||(Od=1,_l.exports=Ju()),_l.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hd;function ep(){if(Hd)return Je;Hd=1;var c=Al(),j=Zu();function u(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var C=new Set,v={};function p(e,t){I(e,t),I(e+"Capture",t)}function I(e,t){for(v[e]=t,e=0;e<t.length;e++)C.add(t[e])}var E=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),D=Object.prototype.hasOwnProperty,N=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,U={},K={};function _(e){return D.call(K,e)?!0:D.call(U,e)?!1:N.test(e)?K[e]=!0:(U[e]=!0,!1)}function Y(e,t,r,n){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function S(e,t,r,n){if(t===null||typeof t>"u"||Y(e,t,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function R(e,t,r,n,o,l,a){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=o,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=a}var T={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){T[e]=new R(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];T[t]=new R(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){T[e]=new R(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){T[e]=new R(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){T[e]=new R(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){T[e]=new R(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){T[e]=new R(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){T[e]=new R(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){T[e]=new R(e,5,!1,e.toLowerCase(),null,!1,!1)});var w=/[\-:]([a-z])/g;function b(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(w,b);T[t]=new R(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(w,b);T[t]=new R(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(w,b);T[t]=new R(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){T[e]=new R(e,1,!1,e.toLowerCase(),null,!1,!1)}),T.xlinkHref=new R("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){T[e]=new R(e,1,!1,e.toLowerCase(),null,!0,!0)});function Q(e,t,r,n){var o=T.hasOwnProperty(t)?T[t]:null;(o!==null?o.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(S(t,r,o,n)&&(r=null),n||o===null?_(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):o.mustUseProperty?e[o.propertyName]=r===null?o.type===3?!1:"":r:(t=o.attributeName,n=o.attributeNamespace,r===null?e.removeAttribute(t):(o=o.type,r=o===3||o===4&&r===!0?"":""+r,n?e.setAttributeNS(n,t,r):e.setAttribute(t,r))))}var re=c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Z=Symbol.for("react.element"),H=Symbol.for("react.portal"),ie=Symbol.for("react.fragment"),xe=Symbol.for("react.strict_mode"),_e=Symbol.for("react.profiler"),he=Symbol.for("react.provider"),ze=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),oe=Symbol.for("react.suspense"),B=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),Ne=Symbol.for("react.lazy"),ye=Symbol.for("react.offscreen"),k=Symbol.iterator;function O(e){return e===null||typeof e!="object"?null:(e=k&&e[k]||e["@@iterator"],typeof e=="function"?e:null)}var L=Object.assign,g;function z(e){if(g===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);g=t&&t[1]||""}return`
`+g+e}var le=!1;function ae(e,t){if(!e||le)return"";le=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(x){var n=x}Reflect.construct(e,[],t)}else{try{t.call()}catch(x){n=x}e.call(t.prototype)}else{try{throw Error()}catch(x){n=x}e()}}catch(x){if(x&&n&&typeof x.stack=="string"){for(var o=x.stack.split(`
`),l=n.stack.split(`
`),a=o.length-1,d=l.length-1;1<=a&&0<=d&&o[a]!==l[d];)d--;for(;1<=a&&0<=d;a--,d--)if(o[a]!==l[d]){if(a!==1||d!==1)do if(a--,d--,0>d||o[a]!==l[d]){var f=`
`+o[a].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=a&&0<=d);break}}}finally{le=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?z(e):""}function ue(e){switch(e.tag){case 5:return z(e.type);case 16:return z("Lazy");case 13:return z("Suspense");case 19:return z("SuspenseList");case 0:case 2:case 15:return e=ae(e.type,!1),e;case 11:return e=ae(e.type.render,!1),e;case 1:return e=ae(e.type,!0),e;default:return""}}function pe(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ie:return"Fragment";case H:return"Portal";case _e:return"Profiler";case xe:return"StrictMode";case oe:return"Suspense";case B:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ze:return(e.displayName||"Context")+".Consumer";case he:return(e._context.displayName||"Context")+".Provider";case F:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case de:return t=e.displayName||null,t!==null?t:pe(e.type)||"Memo";case Ne:t=e._payload,e=e._init;try{return pe(e(t))}catch{}}return null}function ve(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pe(t);case 8:return t===xe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function me(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ke(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ze(e){var t=ke(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var o=r.get,l=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(a){n=""+a,l.call(this,a)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(a){n=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Tn(e){e._valueTracker||(e._valueTracker=Ze(e))}function Hl(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=ke(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function Rn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Oi(e,t){var r=t.checked;return L({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function Ul(e,t){var r=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;r=me(t.value!=null?t.value:r),e._wrapperState={initialChecked:n,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Gl(e,t){t=t.checked,t!=null&&Q(e,"checked",t,!1)}function Hi(e,t){Gl(e,t);var r=me(t.value),n=t.type;if(r!=null)n==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ui(e,t.type,r):t.hasOwnProperty("defaultValue")&&Ui(e,t.type,me(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Vl(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Ui(e,t,r){(t!=="number"||Rn(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Fr=Array.isArray;function mr(e,t,r,n){if(e=e.options,t){t={};for(var o=0;o<r.length;o++)t["$"+r[o]]=!0;for(r=0;r<e.length;r++)o=t.hasOwnProperty("$"+e[r].value),e[r].selected!==o&&(e[r].selected=o),o&&n&&(e[r].defaultSelected=!0)}else{for(r=""+me(r),t=null,o=0;o<e.length;o++){if(e[o].value===r){e[o].selected=!0,n&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Gi(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(u(91));return L({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Yl(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(u(92));if(Fr(r)){if(1<r.length)throw Error(u(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:me(r)}}function Ql(e,t){var r=me(t.value),n=me(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),n!=null&&(e.defaultValue=""+n)}function Xl(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function $l(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vi(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?$l(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var In,Kl=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,n,o){MSApp.execUnsafeLocalFunction(function(){return e(t,r,n,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(In=In||document.createElement("div"),In.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=In.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Ar(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var Or={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Jd=["Webkit","ms","Moz","O"];Object.keys(Or).forEach(function(e){Jd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Or[t]=Or[e]})});function ql(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||Or.hasOwnProperty(e)&&Or[e]?(""+t).trim():t+"px"}function Jl(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var n=r.indexOf("--")===0,o=ql(r,t[r],n);r==="float"&&(r="cssFloat"),n?e.setProperty(r,o):e[r]=o}}var Zd=L({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Yi(e,t){if(t){if(Zd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(u(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(u(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(u(61))}if(t.style!=null&&typeof t.style!="object")throw Error(u(62))}}function Qi(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xi=null;function $i(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ki=null,gr=null,hr=null;function Zl(e){if(e=cn(e)){if(typeof Ki!="function")throw Error(u(280));var t=e.stateNode;t&&(t=Zn(t),Ki(e.stateNode,e.type,t))}}function es(e){gr?hr?hr.push(e):hr=[e]:gr=e}function ts(){if(gr){var e=gr,t=hr;if(hr=gr=null,Zl(e),t)for(e=0;e<t.length;e++)Zl(t[e])}}function rs(e,t){return e(t)}function ns(){}var qi=!1;function is(e,t,r){if(qi)return e(t,r);qi=!0;try{return rs(e,t,r)}finally{qi=!1,(gr!==null||hr!==null)&&(ns(),ts())}}function Hr(e,t){var r=e.stateNode;if(r===null)return null;var n=Zn(r);if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(u(231,t,typeof r));return r}var Ji=!1;if(E)try{var Ur={};Object.defineProperty(Ur,"passive",{get:function(){Ji=!0}}),window.addEventListener("test",Ur,Ur),window.removeEventListener("test",Ur,Ur)}catch{Ji=!1}function ec(e,t,r,n,o,l,a,d,f){var x=Array.prototype.slice.call(arguments,3);try{t.apply(r,x)}catch(P){this.onError(P)}}var Gr=!1,Mn=null,Nn=!1,Zi=null,tc={onError:function(e){Gr=!0,Mn=e}};function rc(e,t,r,n,o,l,a,d,f){Gr=!1,Mn=null,ec.apply(tc,arguments)}function nc(e,t,r,n,o,l,a,d,f){if(rc.apply(this,arguments),Gr){if(Gr){var x=Mn;Gr=!1,Mn=null}else throw Error(u(198));Nn||(Nn=!0,Zi=x)}}function er(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function os(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ls(e){if(er(e)!==e)throw Error(u(188))}function ic(e){var t=e.alternate;if(!t){if(t=er(e),t===null)throw Error(u(188));return t!==e?null:e}for(var r=e,n=t;;){var o=r.return;if(o===null)break;var l=o.alternate;if(l===null){if(n=o.return,n!==null){r=n;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===r)return ls(o),e;if(l===n)return ls(o),t;l=l.sibling}throw Error(u(188))}if(r.return!==n.return)r=o,n=l;else{for(var a=!1,d=o.child;d;){if(d===r){a=!0,r=o,n=l;break}if(d===n){a=!0,n=o,r=l;break}d=d.sibling}if(!a){for(d=l.child;d;){if(d===r){a=!0,r=l,n=o;break}if(d===n){a=!0,n=l,r=o;break}d=d.sibling}if(!a)throw Error(u(189))}}if(r.alternate!==n)throw Error(u(190))}if(r.tag!==3)throw Error(u(188));return r.stateNode.current===r?e:t}function ss(e){return e=ic(e),e!==null?as(e):null}function as(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=as(e);if(t!==null)return t;e=e.sibling}return null}var ds=j.unstable_scheduleCallback,cs=j.unstable_cancelCallback,oc=j.unstable_shouldYield,lc=j.unstable_requestPaint,Re=j.unstable_now,sc=j.unstable_getCurrentPriorityLevel,eo=j.unstable_ImmediatePriority,us=j.unstable_UserBlockingPriority,Pn=j.unstable_NormalPriority,ac=j.unstable_LowPriority,ps=j.unstable_IdlePriority,Dn=null,xt=null;function dc(e){if(xt&&typeof xt.onCommitFiberRoot=="function")try{xt.onCommitFiberRoot(Dn,e,void 0,(e.current.flags&128)===128)}catch{}}var ut=Math.clz32?Math.clz32:pc,cc=Math.log,uc=Math.LN2;function pc(e){return e>>>=0,e===0?32:31-(cc(e)/uc|0)|0}var Wn=64,Ln=4194304;function Vr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Bn(e,t){var r=e.pendingLanes;if(r===0)return 0;var n=0,o=e.suspendedLanes,l=e.pingedLanes,a=r&268435455;if(a!==0){var d=a&~o;d!==0?n=Vr(d):(l&=a,l!==0&&(n=Vr(l)))}else a=r&~o,a!==0?n=Vr(a):l!==0&&(n=Vr(l));if(n===0)return 0;if(t!==0&&t!==n&&(t&o)===0&&(o=n&-n,l=t&-t,o>=l||o===16&&(l&4194240)!==0))return t;if((n&4)!==0&&(n|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)r=31-ut(t),o=1<<r,n|=e[r],t&=~o;return n}function fc(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mc(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var a=31-ut(l),d=1<<a,f=o[a];f===-1?((d&r)===0||(d&n)!==0)&&(o[a]=fc(d,t)):f<=t&&(e.expiredLanes|=d),l&=~d}}function to(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function fs(){var e=Wn;return Wn<<=1,(Wn&4194240)===0&&(Wn=64),e}function ro(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function Yr(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ut(t),e[t]=r}function gc(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<r;){var o=31-ut(r),l=1<<o;t[o]=0,n[o]=-1,e[o]=-1,r&=~l}}function no(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-ut(r),o=1<<n;o&t|e[n]&t&&(e[n]|=t),r&=~o}}var ge=0;function ms(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var gs,io,hs,ys,xs,oo=!1,_n=[],Pt=null,Dt=null,Wt=null,Qr=new Map,Xr=new Map,Lt=[],hc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function vs(e,t){switch(e){case"focusin":case"focusout":Pt=null;break;case"dragenter":case"dragleave":Dt=null;break;case"mouseover":case"mouseout":Wt=null;break;case"pointerover":case"pointerout":Qr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xr.delete(t.pointerId)}}function $r(e,t,r,n,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:l,targetContainers:[o]},t!==null&&(t=cn(t),t!==null&&io(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function yc(e,t,r,n,o){switch(t){case"focusin":return Pt=$r(Pt,e,t,r,n,o),!0;case"dragenter":return Dt=$r(Dt,e,t,r,n,o),!0;case"mouseover":return Wt=$r(Wt,e,t,r,n,o),!0;case"pointerover":var l=o.pointerId;return Qr.set(l,$r(Qr.get(l)||null,e,t,r,n,o)),!0;case"gotpointercapture":return l=o.pointerId,Xr.set(l,$r(Xr.get(l)||null,e,t,r,n,o)),!0}return!1}function Ss(e){var t=tr(e.target);if(t!==null){var r=er(t);if(r!==null){if(t=r.tag,t===13){if(t=os(r),t!==null){e.blockedOn=t,xs(e.priority,function(){hs(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=so(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);Xi=n,r.target.dispatchEvent(n),Xi=null}else return t=cn(r),t!==null&&io(t),e.blockedOn=r,!1;t.shift()}return!0}function bs(e,t,r){Fn(e)&&r.delete(t)}function xc(){oo=!1,Pt!==null&&Fn(Pt)&&(Pt=null),Dt!==null&&Fn(Dt)&&(Dt=null),Wt!==null&&Fn(Wt)&&(Wt=null),Qr.forEach(bs),Xr.forEach(bs)}function Kr(e,t){e.blockedOn===t&&(e.blockedOn=null,oo||(oo=!0,j.unstable_scheduleCallback(j.unstable_NormalPriority,xc)))}function qr(e){function t(o){return Kr(o,e)}if(0<_n.length){Kr(_n[0],e);for(var r=1;r<_n.length;r++){var n=_n[r];n.blockedOn===e&&(n.blockedOn=null)}}for(Pt!==null&&Kr(Pt,e),Dt!==null&&Kr(Dt,e),Wt!==null&&Kr(Wt,e),Qr.forEach(t),Xr.forEach(t),r=0;r<Lt.length;r++)n=Lt[r],n.blockedOn===e&&(n.blockedOn=null);for(;0<Lt.length&&(r=Lt[0],r.blockedOn===null);)Ss(r),r.blockedOn===null&&Lt.shift()}var yr=re.ReactCurrentBatchConfig,An=!0;function vc(e,t,r,n){var o=ge,l=yr.transition;yr.transition=null;try{ge=1,lo(e,t,r,n)}finally{ge=o,yr.transition=l}}function Sc(e,t,r,n){var o=ge,l=yr.transition;yr.transition=null;try{ge=4,lo(e,t,r,n)}finally{ge=o,yr.transition=l}}function lo(e,t,r,n){if(An){var o=so(e,t,r,n);if(o===null)Co(e,t,n,On,r),vs(e,n);else if(yc(o,e,t,r,n))n.stopPropagation();else if(vs(e,n),t&4&&-1<hc.indexOf(e)){for(;o!==null;){var l=cn(o);if(l!==null&&gs(l),l=so(e,t,r,n),l===null&&Co(e,t,n,On,r),l===o)break;o=l}o!==null&&n.stopPropagation()}else Co(e,t,n,null,r)}}var On=null;function so(e,t,r,n){if(On=null,e=$i(n),e=tr(e),e!==null)if(t=er(e),t===null)e=null;else if(r=t.tag,r===13){if(e=os(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return On=e,null}function ws(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(sc()){case eo:return 1;case us:return 4;case Pn:case ac:return 16;case ps:return 536870912;default:return 16}default:return 16}}var Bt=null,ao=null,Hn=null;function ks(){if(Hn)return Hn;var e,t=ao,r=t.length,n,o="value"in Bt?Bt.value:Bt.textContent,l=o.length;for(e=0;e<r&&t[e]===o[e];e++);var a=r-e;for(n=1;n<=a&&t[r-n]===o[l-n];n++);return Hn=o.slice(e,1<n?1-n:void 0)}function Un(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Gn(){return!0}function js(){return!1}function et(e){function t(r,n,o,l,a){this._reactName=r,this._targetInst=o,this.type=n,this.nativeEvent=l,this.target=a,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(r=e[d],this[d]=r?r(l):l[d]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Gn:js,this.isPropagationStopped=js,this}return L(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Gn)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Gn)},persist:function(){},isPersistent:Gn}),t}var xr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},co=et(xr),Jr=L({},xr,{view:0,detail:0}),bc=et(Jr),uo,po,Zr,Vn=L({},Jr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Zr&&(Zr&&e.type==="mousemove"?(uo=e.screenX-Zr.screenX,po=e.screenY-Zr.screenY):po=uo=0,Zr=e),uo)},movementY:function(e){return"movementY"in e?e.movementY:po}}),Cs=et(Vn),wc=L({},Vn,{dataTransfer:0}),kc=et(wc),jc=L({},Jr,{relatedTarget:0}),fo=et(jc),Cc=L({},xr,{animationName:0,elapsedTime:0,pseudoElement:0}),Ec=et(Cc),zc=L({},xr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Tc=et(zc),Rc=L({},xr,{data:0}),Es=et(Rc),Ic={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Mc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Pc(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Nc[e])?!!t[e]:!1}function mo(){return Pc}var Dc=L({},Jr,{key:function(e){if(e.key){var t=Ic[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Un(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Mc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mo,charCode:function(e){return e.type==="keypress"?Un(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Un(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Wc=et(Dc),Lc=L({},Vn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zs=et(Lc),Bc=L({},Jr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mo}),_c=et(Bc),Fc=L({},xr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ac=et(Fc),Oc=L({},Vn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Hc=et(Oc),Uc=[9,13,27,32],go=E&&"CompositionEvent"in window,en=null;E&&"documentMode"in document&&(en=document.documentMode);var Gc=E&&"TextEvent"in window&&!en,Ts=E&&(!go||en&&8<en&&11>=en),Rs=" ",Is=!1;function Ms(e,t){switch(e){case"keyup":return Uc.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ns(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var vr=!1;function Vc(e,t){switch(e){case"compositionend":return Ns(t);case"keypress":return t.which!==32?null:(Is=!0,Rs);case"textInput":return e=t.data,e===Rs&&Is?null:e;default:return null}}function Yc(e,t){if(vr)return e==="compositionend"||!go&&Ms(e,t)?(e=ks(),Hn=ao=Bt=null,vr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ts&&t.locale!=="ko"?null:t.data;default:return null}}var Qc={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ps(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Qc[e.type]:t==="textarea"}function Ds(e,t,r,n){es(n),t=Kn(t,"onChange"),0<t.length&&(r=new co("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var tn=null,rn=null;function Xc(e){Js(e,0)}function Yn(e){var t=jr(e);if(Hl(t))return e}function $c(e,t){if(e==="change")return t}var Ws=!1;if(E){var ho;if(E){var yo="oninput"in document;if(!yo){var Ls=document.createElement("div");Ls.setAttribute("oninput","return;"),yo=typeof Ls.oninput=="function"}ho=yo}else ho=!1;Ws=ho&&(!document.documentMode||9<document.documentMode)}function Bs(){tn&&(tn.detachEvent("onpropertychange",_s),rn=tn=null)}function _s(e){if(e.propertyName==="value"&&Yn(rn)){var t=[];Ds(t,rn,e,$i(e)),is(Xc,t)}}function Kc(e,t,r){e==="focusin"?(Bs(),tn=t,rn=r,tn.attachEvent("onpropertychange",_s)):e==="focusout"&&Bs()}function qc(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yn(rn)}function Jc(e,t){if(e==="click")return Yn(t)}function Zc(e,t){if(e==="input"||e==="change")return Yn(t)}function eu(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var pt=typeof Object.is=="function"?Object.is:eu;function nn(e,t){if(pt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var o=r[n];if(!D.call(t,o)||!pt(e[o],t[o]))return!1}return!0}function Fs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function As(e,t){var r=Fs(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Fs(r)}}function Os(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Os(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Hs(){for(var e=window,t=Rn();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Rn(e.document)}return t}function xo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function tu(e){var t=Hs(),r=e.focusedElem,n=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&Os(r.ownerDocument.documentElement,r)){if(n!==null&&xo(r)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=r.textContent.length,l=Math.min(n.start,o);n=n.end===void 0?l:Math.min(n.end,o),!e.extend&&l>n&&(o=n,n=l,l=o),o=As(r,l);var a=As(r,n);o&&a&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),l>n?(e.addRange(t),e.extend(a.node,a.offset)):(t.setEnd(a.node,a.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ru=E&&"documentMode"in document&&11>=document.documentMode,Sr=null,vo=null,on=null,So=!1;function Us(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;So||Sr==null||Sr!==Rn(n)||(n=Sr,"selectionStart"in n&&xo(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),on&&nn(on,n)||(on=n,n=Kn(vo,"onSelect"),0<n.length&&(t=new co("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=Sr)))}function Qn(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var br={animationend:Qn("Animation","AnimationEnd"),animationiteration:Qn("Animation","AnimationIteration"),animationstart:Qn("Animation","AnimationStart"),transitionend:Qn("Transition","TransitionEnd")},bo={},Gs={};E&&(Gs=document.createElement("div").style,"AnimationEvent"in window||(delete br.animationend.animation,delete br.animationiteration.animation,delete br.animationstart.animation),"TransitionEvent"in window||delete br.transitionend.transition);function Xn(e){if(bo[e])return bo[e];if(!br[e])return e;var t=br[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in Gs)return bo[e]=t[r];return e}var Vs=Xn("animationend"),Ys=Xn("animationiteration"),Qs=Xn("animationstart"),Xs=Xn("transitionend"),$s=new Map,Ks="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _t(e,t){$s.set(e,t),p(t,[e])}for(var wo=0;wo<Ks.length;wo++){var ko=Ks[wo],nu=ko.toLowerCase(),iu=ko[0].toUpperCase()+ko.slice(1);_t(nu,"on"+iu)}_t(Vs,"onAnimationEnd"),_t(Ys,"onAnimationIteration"),_t(Qs,"onAnimationStart"),_t("dblclick","onDoubleClick"),_t("focusin","onFocus"),_t("focusout","onBlur"),_t(Xs,"onTransitionEnd"),I("onMouseEnter",["mouseout","mouseover"]),I("onMouseLeave",["mouseout","mouseover"]),I("onPointerEnter",["pointerout","pointerover"]),I("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ln="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ou=new Set("cancel close invalid load scroll toggle".split(" ").concat(ln));function qs(e,t,r){var n=e.type||"unknown-event";e.currentTarget=r,nc(n,t,void 0,e),e.currentTarget=null}function Js(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],o=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var a=n.length-1;0<=a;a--){var d=n[a],f=d.instance,x=d.currentTarget;if(d=d.listener,f!==l&&o.isPropagationStopped())break e;qs(o,d,x),l=f}else for(a=0;a<n.length;a++){if(d=n[a],f=d.instance,x=d.currentTarget,d=d.listener,f!==l&&o.isPropagationStopped())break e;qs(o,d,x),l=f}}}if(Nn)throw e=Zi,Nn=!1,Zi=null,e}function be(e,t){var r=t[Mo];r===void 0&&(r=t[Mo]=new Set);var n=e+"__bubble";r.has(n)||(Zs(t,e,2,!1),r.add(n))}function jo(e,t,r){var n=0;t&&(n|=4),Zs(r,e,n,t)}var $n="_reactListening"+Math.random().toString(36).slice(2);function sn(e){if(!e[$n]){e[$n]=!0,C.forEach(function(r){r!=="selectionchange"&&(ou.has(r)||jo(r,!1,e),jo(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[$n]||(t[$n]=!0,jo("selectionchange",!1,t))}}function Zs(e,t,r,n){switch(ws(t)){case 1:var o=vc;break;case 4:o=Sc;break;default:o=lo}r=o.bind(null,t,r,e),o=void 0,!Ji||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),n?o!==void 0?e.addEventListener(t,r,{capture:!0,passive:o}):e.addEventListener(t,r,!0):o!==void 0?e.addEventListener(t,r,{passive:o}):e.addEventListener(t,r,!1)}function Co(e,t,r,n,o){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var a=n.tag;if(a===3||a===4){var d=n.stateNode.containerInfo;if(d===o||d.nodeType===8&&d.parentNode===o)break;if(a===4)for(a=n.return;a!==null;){var f=a.tag;if((f===3||f===4)&&(f=a.stateNode.containerInfo,f===o||f.nodeType===8&&f.parentNode===o))return;a=a.return}for(;d!==null;){if(a=tr(d),a===null)return;if(f=a.tag,f===5||f===6){n=l=a;continue e}d=d.parentNode}}n=n.return}is(function(){var x=l,P=$i(r),W=[];e:{var M=$s.get(e);if(M!==void 0){var V=co,$=e;switch(e){case"keypress":if(Un(r)===0)break e;case"keydown":case"keyup":V=Wc;break;case"focusin":$="focus",V=fo;break;case"focusout":$="blur",V=fo;break;case"beforeblur":case"afterblur":V=fo;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":V=Cs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":V=kc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":V=_c;break;case Vs:case Ys:case Qs:V=Ec;break;case Xs:V=Ac;break;case"scroll":V=bc;break;case"wheel":V=Hc;break;case"copy":case"cut":case"paste":V=Tc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":V=zs}var q=(t&4)!==0,Ie=!q&&e==="scroll",h=q?M!==null?M+"Capture":null:M;q=[];for(var m=x,y;m!==null;){y=m;var A=y.stateNode;if(y.tag===5&&A!==null&&(y=A,h!==null&&(A=Hr(m,h),A!=null&&q.push(an(m,A,y)))),Ie)break;m=m.return}0<q.length&&(M=new V(M,$,null,r,P),W.push({event:M,listeners:q}))}}if((t&7)===0){e:{if(M=e==="mouseover"||e==="pointerover",V=e==="mouseout"||e==="pointerout",M&&r!==Xi&&($=r.relatedTarget||r.fromElement)&&(tr($)||$[jt]))break e;if((V||M)&&(M=P.window===P?P:(M=P.ownerDocument)?M.defaultView||M.parentWindow:window,V?($=r.relatedTarget||r.toElement,V=x,$=$?tr($):null,$!==null&&(Ie=er($),$!==Ie||$.tag!==5&&$.tag!==6)&&($=null)):(V=null,$=x),V!==$)){if(q=Cs,A="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(q=zs,A="onPointerLeave",h="onPointerEnter",m="pointer"),Ie=V==null?M:jr(V),y=$==null?M:jr($),M=new q(A,m+"leave",V,r,P),M.target=Ie,M.relatedTarget=y,A=null,tr(P)===x&&(q=new q(h,m+"enter",$,r,P),q.target=y,q.relatedTarget=Ie,A=q),Ie=A,V&&$)t:{for(q=V,h=$,m=0,y=q;y;y=wr(y))m++;for(y=0,A=h;A;A=wr(A))y++;for(;0<m-y;)q=wr(q),m--;for(;0<y-m;)h=wr(h),y--;for(;m--;){if(q===h||h!==null&&q===h.alternate)break t;q=wr(q),h=wr(h)}q=null}else q=null;V!==null&&ea(W,M,V,q,!1),$!==null&&Ie!==null&&ea(W,Ie,$,q,!0)}}e:{if(M=x?jr(x):window,V=M.nodeName&&M.nodeName.toLowerCase(),V==="select"||V==="input"&&M.type==="file")var J=$c;else if(Ps(M))if(Ws)J=Zc;else{J=qc;var ee=Kc}else(V=M.nodeName)&&V.toLowerCase()==="input"&&(M.type==="checkbox"||M.type==="radio")&&(J=Jc);if(J&&(J=J(e,x))){Ds(W,J,r,P);break e}ee&&ee(e,M,x),e==="focusout"&&(ee=M._wrapperState)&&ee.controlled&&M.type==="number"&&Ui(M,"number",M.value)}switch(ee=x?jr(x):window,e){case"focusin":(Ps(ee)||ee.contentEditable==="true")&&(Sr=ee,vo=x,on=null);break;case"focusout":on=vo=Sr=null;break;case"mousedown":So=!0;break;case"contextmenu":case"mouseup":case"dragend":So=!1,Us(W,r,P);break;case"selectionchange":if(ru)break;case"keydown":case"keyup":Us(W,r,P)}var te;if(go)e:{switch(e){case"compositionstart":var ne="onCompositionStart";break e;case"compositionend":ne="onCompositionEnd";break e;case"compositionupdate":ne="onCompositionUpdate";break e}ne=void 0}else vr?Ms(e,r)&&(ne="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(ne="onCompositionStart");ne&&(Ts&&r.locale!=="ko"&&(vr||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&vr&&(te=ks()):(Bt=P,ao="value"in Bt?Bt.value:Bt.textContent,vr=!0)),ee=Kn(x,ne),0<ee.length&&(ne=new Es(ne,e,null,r,P),W.push({event:ne,listeners:ee}),te?ne.data=te:(te=Ns(r),te!==null&&(ne.data=te)))),(te=Gc?Vc(e,r):Yc(e,r))&&(x=Kn(x,"onBeforeInput"),0<x.length&&(P=new Es("onBeforeInput","beforeinput",null,r,P),W.push({event:P,listeners:x}),P.data=te))}Js(W,t)})}function an(e,t,r){return{instance:e,listener:t,currentTarget:r}}function Kn(e,t){for(var r=t+"Capture",n=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=Hr(e,r),l!=null&&n.unshift(an(e,l,o)),l=Hr(e,t),l!=null&&n.push(an(e,l,o))),e=e.return}return n}function wr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ea(e,t,r,n,o){for(var l=t._reactName,a=[];r!==null&&r!==n;){var d=r,f=d.alternate,x=d.stateNode;if(f!==null&&f===n)break;d.tag===5&&x!==null&&(d=x,o?(f=Hr(r,l),f!=null&&a.unshift(an(r,f,d))):o||(f=Hr(r,l),f!=null&&a.push(an(r,f,d)))),r=r.return}a.length!==0&&e.push({event:t,listeners:a})}var lu=/\r\n?/g,su=/\u0000|\uFFFD/g;function ta(e){return(typeof e=="string"?e:""+e).replace(lu,`
`).replace(su,"")}function qn(e,t,r){if(t=ta(t),ta(e)!==t&&r)throw Error(u(425))}function Jn(){}var Eo=null,zo=null;function To(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ro=typeof setTimeout=="function"?setTimeout:void 0,au=typeof clearTimeout=="function"?clearTimeout:void 0,ra=typeof Promise=="function"?Promise:void 0,du=typeof queueMicrotask=="function"?queueMicrotask:typeof ra<"u"?function(e){return ra.resolve(null).then(e).catch(cu)}:Ro;function cu(e){setTimeout(function(){throw e})}function Io(e,t){var r=t,n=0;do{var o=r.nextSibling;if(e.removeChild(r),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(n===0){e.removeChild(o),qr(t);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=o}while(r);qr(t)}function Ft(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function na(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var kr=Math.random().toString(36).slice(2),vt="__reactFiber$"+kr,dn="__reactProps$"+kr,jt="__reactContainer$"+kr,Mo="__reactEvents$"+kr,uu="__reactListeners$"+kr,pu="__reactHandles$"+kr;function tr(e){var t=e[vt];if(t)return t;for(var r=e.parentNode;r;){if(t=r[jt]||r[vt]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=na(e);e!==null;){if(r=e[vt])return r;e=na(e)}return t}e=r,r=e.parentNode}return null}function cn(e){return e=e[vt]||e[jt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function jr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(u(33))}function Zn(e){return e[dn]||null}var No=[],Cr=-1;function At(e){return{current:e}}function we(e){0>Cr||(e.current=No[Cr],No[Cr]=null,Cr--)}function Se(e,t){Cr++,No[Cr]=e.current,e.current=t}var Ot={},Oe=At(Ot),Qe=At(!1),rr=Ot;function Er(e,t){var r=e.type.contextTypes;if(!r)return Ot;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in r)o[l]=t[l];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Xe(e){return e=e.childContextTypes,e!=null}function ei(){we(Qe),we(Oe)}function ia(e,t,r){if(Oe.current!==Ot)throw Error(u(168));Se(Oe,t),Se(Qe,r)}function oa(e,t,r){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var o in n)if(!(o in t))throw Error(u(108,ve(e)||"Unknown",o));return L({},r,n)}function ti(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ot,rr=Oe.current,Se(Oe,e),Se(Qe,Qe.current),!0}function la(e,t,r){var n=e.stateNode;if(!n)throw Error(u(169));r?(e=oa(e,t,rr),n.__reactInternalMemoizedMergedChildContext=e,we(Qe),we(Oe),Se(Oe,e)):we(Qe),Se(Qe,r)}var Ct=null,ri=!1,Po=!1;function sa(e){Ct===null?Ct=[e]:Ct.push(e)}function fu(e){ri=!0,sa(e)}function Ht(){if(!Po&&Ct!==null){Po=!0;var e=0,t=ge;try{var r=Ct;for(ge=1;e<r.length;e++){var n=r[e];do n=n(!0);while(n!==null)}Ct=null,ri=!1}catch(o){throw Ct!==null&&(Ct=Ct.slice(e+1)),ds(eo,Ht),o}finally{ge=t,Po=!1}}return null}var zr=[],Tr=0,ni=null,ii=0,it=[],ot=0,nr=null,Et=1,zt="";function ir(e,t){zr[Tr++]=ii,zr[Tr++]=ni,ni=e,ii=t}function aa(e,t,r){it[ot++]=Et,it[ot++]=zt,it[ot++]=nr,nr=e;var n=Et;e=zt;var o=32-ut(n)-1;n&=~(1<<o),r+=1;var l=32-ut(t)+o;if(30<l){var a=o-o%5;l=(n&(1<<a)-1).toString(32),n>>=a,o-=a,Et=1<<32-ut(t)+o|r<<o|n,zt=l+e}else Et=1<<l|r<<o|n,zt=e}function Do(e){e.return!==null&&(ir(e,1),aa(e,1,0))}function Wo(e){for(;e===ni;)ni=zr[--Tr],zr[Tr]=null,ii=zr[--Tr],zr[Tr]=null;for(;e===nr;)nr=it[--ot],it[ot]=null,zt=it[--ot],it[ot]=null,Et=it[--ot],it[ot]=null}var tt=null,rt=null,je=!1,ft=null;function da(e,t){var r=dt(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function ca(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,tt=e,rt=Ft(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,tt=e,rt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=nr!==null?{id:Et,overflow:zt}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=dt(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,tt=e,rt=null,!0):!1;default:return!1}}function Lo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Bo(e){if(je){var t=rt;if(t){var r=t;if(!ca(e,t)){if(Lo(e))throw Error(u(418));t=Ft(r.nextSibling);var n=tt;t&&ca(e,t)?da(n,r):(e.flags=e.flags&-4097|2,je=!1,tt=e)}}else{if(Lo(e))throw Error(u(418));e.flags=e.flags&-4097|2,je=!1,tt=e}}}function ua(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;tt=e}function oi(e){if(e!==tt)return!1;if(!je)return ua(e),je=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!To(e.type,e.memoizedProps)),t&&(t=rt)){if(Lo(e))throw pa(),Error(u(418));for(;t;)da(e,t),t=Ft(t.nextSibling)}if(ua(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){rt=Ft(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}rt=null}}else rt=tt?Ft(e.stateNode.nextSibling):null;return!0}function pa(){for(var e=rt;e;)e=Ft(e.nextSibling)}function Rr(){rt=tt=null,je=!1}function _o(e){ft===null?ft=[e]:ft.push(e)}var mu=re.ReactCurrentBatchConfig;function un(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(u(309));var n=r.stateNode}if(!n)throw Error(u(147,e));var o=n,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(a){var d=o.refs;a===null?delete d[l]:d[l]=a},t._stringRef=l,t)}if(typeof e!="string")throw Error(u(284));if(!r._owner)throw Error(u(290,e))}return e}function li(e,t){throw e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function fa(e){var t=e._init;return t(e._payload)}function ma(e){function t(h,m){if(e){var y=h.deletions;y===null?(h.deletions=[m],h.flags|=16):y.push(m)}}function r(h,m){if(!e)return null;for(;m!==null;)t(h,m),m=m.sibling;return null}function n(h,m){for(h=new Map;m!==null;)m.key!==null?h.set(m.key,m):h.set(m.index,m),m=m.sibling;return h}function o(h,m){return h=Kt(h,m),h.index=0,h.sibling=null,h}function l(h,m,y){return h.index=y,e?(y=h.alternate,y!==null?(y=y.index,y<m?(h.flags|=2,m):y):(h.flags|=2,m)):(h.flags|=1048576,m)}function a(h){return e&&h.alternate===null&&(h.flags|=2),h}function d(h,m,y,A){return m===null||m.tag!==6?(m=Rl(y,h.mode,A),m.return=h,m):(m=o(m,y),m.return=h,m)}function f(h,m,y,A){var J=y.type;return J===ie?P(h,m,y.props.children,A,y.key):m!==null&&(m.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===Ne&&fa(J)===m.type)?(A=o(m,y.props),A.ref=un(h,m,y),A.return=h,A):(A=Ii(y.type,y.key,y.props,null,h.mode,A),A.ref=un(h,m,y),A.return=h,A)}function x(h,m,y,A){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Il(y,h.mode,A),m.return=h,m):(m=o(m,y.children||[]),m.return=h,m)}function P(h,m,y,A,J){return m===null||m.tag!==7?(m=pr(y,h.mode,A,J),m.return=h,m):(m=o(m,y),m.return=h,m)}function W(h,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Rl(""+m,h.mode,y),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Z:return y=Ii(m.type,m.key,m.props,null,h.mode,y),y.ref=un(h,null,m),y.return=h,y;case H:return m=Il(m,h.mode,y),m.return=h,m;case Ne:var A=m._init;return W(h,A(m._payload),y)}if(Fr(m)||O(m))return m=pr(m,h.mode,y,null),m.return=h,m;li(h,m)}return null}function M(h,m,y,A){var J=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return J!==null?null:d(h,m,""+y,A);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Z:return y.key===J?f(h,m,y,A):null;case H:return y.key===J?x(h,m,y,A):null;case Ne:return J=y._init,M(h,m,J(y._payload),A)}if(Fr(y)||O(y))return J!==null?null:P(h,m,y,A,null);li(h,y)}return null}function V(h,m,y,A,J){if(typeof A=="string"&&A!==""||typeof A=="number")return h=h.get(y)||null,d(m,h,""+A,J);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case Z:return h=h.get(A.key===null?y:A.key)||null,f(m,h,A,J);case H:return h=h.get(A.key===null?y:A.key)||null,x(m,h,A,J);case Ne:var ee=A._init;return V(h,m,y,ee(A._payload),J)}if(Fr(A)||O(A))return h=h.get(y)||null,P(m,h,A,J,null);li(m,A)}return null}function $(h,m,y,A){for(var J=null,ee=null,te=m,ne=m=0,Be=null;te!==null&&ne<y.length;ne++){te.index>ne?(Be=te,te=null):Be=te.sibling;var fe=M(h,te,y[ne],A);if(fe===null){te===null&&(te=Be);break}e&&te&&fe.alternate===null&&t(h,te),m=l(fe,m,ne),ee===null?J=fe:ee.sibling=fe,ee=fe,te=Be}if(ne===y.length)return r(h,te),je&&ir(h,ne),J;if(te===null){for(;ne<y.length;ne++)te=W(h,y[ne],A),te!==null&&(m=l(te,m,ne),ee===null?J=te:ee.sibling=te,ee=te);return je&&ir(h,ne),J}for(te=n(h,te);ne<y.length;ne++)Be=V(te,h,ne,y[ne],A),Be!==null&&(e&&Be.alternate!==null&&te.delete(Be.key===null?ne:Be.key),m=l(Be,m,ne),ee===null?J=Be:ee.sibling=Be,ee=Be);return e&&te.forEach(function(qt){return t(h,qt)}),je&&ir(h,ne),J}function q(h,m,y,A){var J=O(y);if(typeof J!="function")throw Error(u(150));if(y=J.call(y),y==null)throw Error(u(151));for(var ee=J=null,te=m,ne=m=0,Be=null,fe=y.next();te!==null&&!fe.done;ne++,fe=y.next()){te.index>ne?(Be=te,te=null):Be=te.sibling;var qt=M(h,te,fe.value,A);if(qt===null){te===null&&(te=Be);break}e&&te&&qt.alternate===null&&t(h,te),m=l(qt,m,ne),ee===null?J=qt:ee.sibling=qt,ee=qt,te=Be}if(fe.done)return r(h,te),je&&ir(h,ne),J;if(te===null){for(;!fe.done;ne++,fe=y.next())fe=W(h,fe.value,A),fe!==null&&(m=l(fe,m,ne),ee===null?J=fe:ee.sibling=fe,ee=fe);return je&&ir(h,ne),J}for(te=n(h,te);!fe.done;ne++,fe=y.next())fe=V(te,h,ne,fe.value,A),fe!==null&&(e&&fe.alternate!==null&&te.delete(fe.key===null?ne:fe.key),m=l(fe,m,ne),ee===null?J=fe:ee.sibling=fe,ee=fe);return e&&te.forEach(function(Qu){return t(h,Qu)}),je&&ir(h,ne),J}function Ie(h,m,y,A){if(typeof y=="object"&&y!==null&&y.type===ie&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Z:e:{for(var J=y.key,ee=m;ee!==null;){if(ee.key===J){if(J=y.type,J===ie){if(ee.tag===7){r(h,ee.sibling),m=o(ee,y.props.children),m.return=h,h=m;break e}}else if(ee.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===Ne&&fa(J)===ee.type){r(h,ee.sibling),m=o(ee,y.props),m.ref=un(h,ee,y),m.return=h,h=m;break e}r(h,ee);break}else t(h,ee);ee=ee.sibling}y.type===ie?(m=pr(y.props.children,h.mode,A,y.key),m.return=h,h=m):(A=Ii(y.type,y.key,y.props,null,h.mode,A),A.ref=un(h,m,y),A.return=h,h=A)}return a(h);case H:e:{for(ee=y.key;m!==null;){if(m.key===ee)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){r(h,m.sibling),m=o(m,y.children||[]),m.return=h,h=m;break e}else{r(h,m);break}else t(h,m);m=m.sibling}m=Il(y,h.mode,A),m.return=h,h=m}return a(h);case Ne:return ee=y._init,Ie(h,m,ee(y._payload),A)}if(Fr(y))return $(h,m,y,A);if(O(y))return q(h,m,y,A);li(h,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(r(h,m.sibling),m=o(m,y),m.return=h,h=m):(r(h,m),m=Rl(y,h.mode,A),m.return=h,h=m),a(h)):r(h,m)}return Ie}var Ir=ma(!0),ga=ma(!1),si=At(null),ai=null,Mr=null,Fo=null;function Ao(){Fo=Mr=ai=null}function Oo(e){var t=si.current;we(si),e._currentValue=t}function Ho(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function Nr(e,t){ai=e,Fo=Mr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&($e=!0),e.firstContext=null)}function lt(e){var t=e._currentValue;if(Fo!==e)if(e={context:e,memoizedValue:t,next:null},Mr===null){if(ai===null)throw Error(u(308));Mr=e,ai.dependencies={lanes:0,firstContext:e}}else Mr=Mr.next=e;return t}var or=null;function Uo(e){or===null?or=[e]:or.push(e)}function ha(e,t,r,n){var o=t.interleaved;return o===null?(r.next=r,Uo(t)):(r.next=o.next,o.next=r),t.interleaved=r,Tt(e,n)}function Tt(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Ut=!1;function Go(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ya(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Rt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Gt(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(ce&2)!==0){var o=n.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),n.pending=t,Tt(e,r)}return o=n.interleaved,o===null?(t.next=t,Uo(n)):(t.next=o.next,o.next=t),n.interleaved=t,Tt(e,r)}function di(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,no(e,r)}}function xa(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var o=null,l=null;if(r=r.firstBaseUpdate,r!==null){do{var a={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};l===null?o=l=a:l=l.next=a,r=r.next}while(r!==null);l===null?o=l=t:l=l.next=t}else o=l=t;r={baseState:n.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:n.shared,effects:n.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function ci(e,t,r,n){var o=e.updateQueue;Ut=!1;var l=o.firstBaseUpdate,a=o.lastBaseUpdate,d=o.shared.pending;if(d!==null){o.shared.pending=null;var f=d,x=f.next;f.next=null,a===null?l=x:a.next=x,a=f;var P=e.alternate;P!==null&&(P=P.updateQueue,d=P.lastBaseUpdate,d!==a&&(d===null?P.firstBaseUpdate=x:d.next=x,P.lastBaseUpdate=f))}if(l!==null){var W=o.baseState;a=0,P=x=f=null,d=l;do{var M=d.lane,V=d.eventTime;if((n&M)===M){P!==null&&(P=P.next={eventTime:V,lane:0,tag:d.tag,payload:d.payload,callback:d.callback,next:null});e:{var $=e,q=d;switch(M=t,V=r,q.tag){case 1:if($=q.payload,typeof $=="function"){W=$.call(V,W,M);break e}W=$;break e;case 3:$.flags=$.flags&-65537|128;case 0:if($=q.payload,M=typeof $=="function"?$.call(V,W,M):$,M==null)break e;W=L({},W,M);break e;case 2:Ut=!0}}d.callback!==null&&d.lane!==0&&(e.flags|=64,M=o.effects,M===null?o.effects=[d]:M.push(d))}else V={eventTime:V,lane:M,tag:d.tag,payload:d.payload,callback:d.callback,next:null},P===null?(x=P=V,f=W):P=P.next=V,a|=M;if(d=d.next,d===null){if(d=o.shared.pending,d===null)break;M=d,d=M.next,M.next=null,o.lastBaseUpdate=M,o.shared.pending=null}}while(!0);if(P===null&&(f=W),o.baseState=f,o.firstBaseUpdate=x,o.lastBaseUpdate=P,t=o.shared.interleaved,t!==null){o=t;do a|=o.lane,o=o.next;while(o!==t)}else l===null&&(o.shared.lanes=0);ar|=a,e.lanes=a,e.memoizedState=W}}function va(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],o=n.callback;if(o!==null){if(n.callback=null,n=r,typeof o!="function")throw Error(u(191,o));o.call(n)}}}var pn={},St=At(pn),fn=At(pn),mn=At(pn);function lr(e){if(e===pn)throw Error(u(174));return e}function Vo(e,t){switch(Se(mn,t),Se(fn,e),Se(St,pn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Vi(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Vi(t,e)}we(St),Se(St,t)}function Pr(){we(St),we(fn),we(mn)}function Sa(e){lr(mn.current);var t=lr(St.current),r=Vi(t,e.type);t!==r&&(Se(fn,e),Se(St,r))}function Yo(e){fn.current===e&&(we(St),we(fn))}var Ce=At(0);function ui(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Qo=[];function Xo(){for(var e=0;e<Qo.length;e++)Qo[e]._workInProgressVersionPrimary=null;Qo.length=0}var pi=re.ReactCurrentDispatcher,$o=re.ReactCurrentBatchConfig,sr=0,Ee=null,Pe=null,We=null,fi=!1,gn=!1,hn=0,gu=0;function He(){throw Error(u(321))}function Ko(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!pt(e[r],t[r]))return!1;return!0}function qo(e,t,r,n,o,l){if(sr=l,Ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,pi.current=e===null||e.memoizedState===null?vu:Su,e=r(n,o),gn){l=0;do{if(gn=!1,hn=0,25<=l)throw Error(u(301));l+=1,We=Pe=null,t.updateQueue=null,pi.current=bu,e=r(n,o)}while(gn)}if(pi.current=hi,t=Pe!==null&&Pe.next!==null,sr=0,We=Pe=Ee=null,fi=!1,t)throw Error(u(300));return e}function Jo(){var e=hn!==0;return hn=0,e}function bt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return We===null?Ee.memoizedState=We=e:We=We.next=e,We}function st(){if(Pe===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=Pe.next;var t=We===null?Ee.memoizedState:We.next;if(t!==null)We=t,Pe=e;else{if(e===null)throw Error(u(310));Pe=e,e={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},We===null?Ee.memoizedState=We=e:We=We.next=e}return We}function yn(e,t){return typeof t=="function"?t(e):t}function Zo(e){var t=st(),r=t.queue;if(r===null)throw Error(u(311));r.lastRenderedReducer=e;var n=Pe,o=n.baseQueue,l=r.pending;if(l!==null){if(o!==null){var a=o.next;o.next=l.next,l.next=a}n.baseQueue=o=l,r.pending=null}if(o!==null){l=o.next,n=n.baseState;var d=a=null,f=null,x=l;do{var P=x.lane;if((sr&P)===P)f!==null&&(f=f.next={lane:0,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null}),n=x.hasEagerState?x.eagerState:e(n,x.action);else{var W={lane:P,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null};f===null?(d=f=W,a=n):f=f.next=W,Ee.lanes|=P,ar|=P}x=x.next}while(x!==null&&x!==l);f===null?a=n:f.next=d,pt(n,t.memoizedState)||($e=!0),t.memoizedState=n,t.baseState=a,t.baseQueue=f,r.lastRenderedState=n}if(e=r.interleaved,e!==null){o=e;do l=o.lane,Ee.lanes|=l,ar|=l,o=o.next;while(o!==e)}else o===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function el(e){var t=st(),r=t.queue;if(r===null)throw Error(u(311));r.lastRenderedReducer=e;var n=r.dispatch,o=r.pending,l=t.memoizedState;if(o!==null){r.pending=null;var a=o=o.next;do l=e(l,a.action),a=a.next;while(a!==o);pt(l,t.memoizedState)||($e=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),r.lastRenderedState=l}return[l,n]}function ba(){}function wa(e,t){var r=Ee,n=st(),o=t(),l=!pt(n.memoizedState,o);if(l&&(n.memoizedState=o,$e=!0),n=n.queue,tl(Ca.bind(null,r,n,e),[e]),n.getSnapshot!==t||l||We!==null&&We.memoizedState.tag&1){if(r.flags|=2048,xn(9,ja.bind(null,r,n,o,t),void 0,null),Le===null)throw Error(u(349));(sr&30)!==0||ka(r,t,o)}return o}function ka(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function ja(e,t,r,n){t.value=r,t.getSnapshot=n,Ea(t)&&za(e)}function Ca(e,t,r){return r(function(){Ea(t)&&za(e)})}function Ea(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!pt(e,r)}catch{return!0}}function za(e){var t=Tt(e,1);t!==null&&yt(t,e,1,-1)}function Ta(e){var t=bt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:yn,lastRenderedState:e},t.queue=e,e=e.dispatch=xu.bind(null,Ee,e),[t.memoizedState,e]}function xn(e,t,r,n){return e={tag:e,create:t,destroy:r,deps:n,next:null},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e)),e}function Ra(){return st().memoizedState}function mi(e,t,r,n){var o=bt();Ee.flags|=e,o.memoizedState=xn(1|t,r,void 0,n===void 0?null:n)}function gi(e,t,r,n){var o=st();n=n===void 0?null:n;var l=void 0;if(Pe!==null){var a=Pe.memoizedState;if(l=a.destroy,n!==null&&Ko(n,a.deps)){o.memoizedState=xn(t,r,l,n);return}}Ee.flags|=e,o.memoizedState=xn(1|t,r,l,n)}function Ia(e,t){return mi(8390656,8,e,t)}function tl(e,t){return gi(2048,8,e,t)}function Ma(e,t){return gi(4,2,e,t)}function Na(e,t){return gi(4,4,e,t)}function Pa(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Da(e,t,r){return r=r!=null?r.concat([e]):null,gi(4,4,Pa.bind(null,t,e),r)}function rl(){}function Wa(e,t){var r=st();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Ko(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function La(e,t){var r=st();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Ko(t,n[1])?n[0]:(e=e(),r.memoizedState=[e,t],e)}function Ba(e,t,r){return(sr&21)===0?(e.baseState&&(e.baseState=!1,$e=!0),e.memoizedState=r):(pt(r,t)||(r=fs(),Ee.lanes|=r,ar|=r,e.baseState=!0),t)}function hu(e,t){var r=ge;ge=r!==0&&4>r?r:4,e(!0);var n=$o.transition;$o.transition={};try{e(!1),t()}finally{ge=r,$o.transition=n}}function _a(){return st().memoizedState}function yu(e,t,r){var n=Xt(e);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},Fa(e))Aa(t,r);else if(r=ha(e,t,r,n),r!==null){var o=Ye();yt(r,e,n,o),Oa(r,t,n)}}function xu(e,t,r){var n=Xt(e),o={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if(Fa(e))Aa(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var a=t.lastRenderedState,d=l(a,r);if(o.hasEagerState=!0,o.eagerState=d,pt(d,a)){var f=t.interleaved;f===null?(o.next=o,Uo(t)):(o.next=f.next,f.next=o),t.interleaved=o;return}}catch{}finally{}r=ha(e,t,o,n),r!==null&&(o=Ye(),yt(r,e,n,o),Oa(r,t,n))}}function Fa(e){var t=e.alternate;return e===Ee||t!==null&&t===Ee}function Aa(e,t){gn=fi=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function Oa(e,t,r){if((r&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,no(e,r)}}var hi={readContext:lt,useCallback:He,useContext:He,useEffect:He,useImperativeHandle:He,useInsertionEffect:He,useLayoutEffect:He,useMemo:He,useReducer:He,useRef:He,useState:He,useDebugValue:He,useDeferredValue:He,useTransition:He,useMutableSource:He,useSyncExternalStore:He,useId:He,unstable_isNewReconciler:!1},vu={readContext:lt,useCallback:function(e,t){return bt().memoizedState=[e,t===void 0?null:t],e},useContext:lt,useEffect:Ia,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,mi(4194308,4,Pa.bind(null,t,e),r)},useLayoutEffect:function(e,t){return mi(4194308,4,e,t)},useInsertionEffect:function(e,t){return mi(4,2,e,t)},useMemo:function(e,t){var r=bt();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var n=bt();return t=r!==void 0?r(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=yu.bind(null,Ee,e),[n.memoizedState,e]},useRef:function(e){var t=bt();return e={current:e},t.memoizedState=e},useState:Ta,useDebugValue:rl,useDeferredValue:function(e){return bt().memoizedState=e},useTransition:function(){var e=Ta(!1),t=e[0];return e=hu.bind(null,e[1]),bt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var n=Ee,o=bt();if(je){if(r===void 0)throw Error(u(407));r=r()}else{if(r=t(),Le===null)throw Error(u(349));(sr&30)!==0||ka(n,t,r)}o.memoizedState=r;var l={value:r,getSnapshot:t};return o.queue=l,Ia(Ca.bind(null,n,l,e),[e]),n.flags|=2048,xn(9,ja.bind(null,n,l,r,t),void 0,null),r},useId:function(){var e=bt(),t=Le.identifierPrefix;if(je){var r=zt,n=Et;r=(n&~(1<<32-ut(n)-1)).toString(32)+r,t=":"+t+"R"+r,r=hn++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=gu++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Su={readContext:lt,useCallback:Wa,useContext:lt,useEffect:tl,useImperativeHandle:Da,useInsertionEffect:Ma,useLayoutEffect:Na,useMemo:La,useReducer:Zo,useRef:Ra,useState:function(){return Zo(yn)},useDebugValue:rl,useDeferredValue:function(e){var t=st();return Ba(t,Pe.memoizedState,e)},useTransition:function(){var e=Zo(yn)[0],t=st().memoizedState;return[e,t]},useMutableSource:ba,useSyncExternalStore:wa,useId:_a,unstable_isNewReconciler:!1},bu={readContext:lt,useCallback:Wa,useContext:lt,useEffect:tl,useImperativeHandle:Da,useInsertionEffect:Ma,useLayoutEffect:Na,useMemo:La,useReducer:el,useRef:Ra,useState:function(){return el(yn)},useDebugValue:rl,useDeferredValue:function(e){var t=st();return Pe===null?t.memoizedState=e:Ba(t,Pe.memoizedState,e)},useTransition:function(){var e=el(yn)[0],t=st().memoizedState;return[e,t]},useMutableSource:ba,useSyncExternalStore:wa,useId:_a,unstable_isNewReconciler:!1};function mt(e,t){if(e&&e.defaultProps){t=L({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function nl(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:L({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var yi={isMounted:function(e){return(e=e._reactInternals)?er(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var n=Ye(),o=Xt(e),l=Rt(n,o);l.payload=t,r!=null&&(l.callback=r),t=Gt(e,l,o),t!==null&&(yt(t,e,o,n),di(t,e,o))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=Ye(),o=Xt(e),l=Rt(n,o);l.tag=1,l.payload=t,r!=null&&(l.callback=r),t=Gt(e,l,o),t!==null&&(yt(t,e,o,n),di(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=Ye(),n=Xt(e),o=Rt(r,n);o.tag=2,t!=null&&(o.callback=t),t=Gt(e,o,n),t!==null&&(yt(t,e,n,r),di(t,e,n))}};function Ha(e,t,r,n,o,l,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,a):t.prototype&&t.prototype.isPureReactComponent?!nn(r,n)||!nn(o,l):!0}function Ua(e,t,r){var n=!1,o=Ot,l=t.contextType;return typeof l=="object"&&l!==null?l=lt(l):(o=Xe(t)?rr:Oe.current,n=t.contextTypes,l=(n=n!=null)?Er(e,o):Ot),t=new t(r,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=yi,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),t}function Ga(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&yi.enqueueReplaceState(t,t.state,null)}function il(e,t,r,n){var o=e.stateNode;o.props=r,o.state=e.memoizedState,o.refs={},Go(e);var l=t.contextType;typeof l=="object"&&l!==null?o.context=lt(l):(l=Xe(t)?rr:Oe.current,o.context=Er(e,l)),o.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(nl(e,t,l,r),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&yi.enqueueReplaceState(o,o.state,null),ci(e,r,o,n),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Dr(e,t){try{var r="",n=t;do r+=ue(n),n=n.return;while(n);var o=r}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:o,digest:null}}function ol(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function ll(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var wu=typeof WeakMap=="function"?WeakMap:Map;function Va(e,t,r){r=Rt(-1,r),r.tag=3,r.payload={element:null};var n=t.value;return r.callback=function(){ji||(ji=!0,bl=n),ll(e,t)},r}function Ya(e,t,r){r=Rt(-1,r),r.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var o=t.value;r.payload=function(){return n(o)},r.callback=function(){ll(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(r.callback=function(){ll(e,t),typeof n!="function"&&(Yt===null?Yt=new Set([this]):Yt.add(this));var a=t.stack;this.componentDidCatch(t.value,{componentStack:a!==null?a:""})}),r}function Qa(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new wu;var o=new Set;n.set(t,o)}else o=n.get(t),o===void 0&&(o=new Set,n.set(t,o));o.has(r)||(o.add(r),e=Lu.bind(null,e,t,r),t.then(e,e))}function Xa(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function $a(e,t,r,n,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=Rt(-1,1),t.tag=2,Gt(r,t,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var ku=re.ReactCurrentOwner,$e=!1;function Ve(e,t,r,n){t.child=e===null?ga(t,null,r,n):Ir(t,e.child,r,n)}function Ka(e,t,r,n,o){r=r.render;var l=t.ref;return Nr(t,o),n=qo(e,t,r,n,l,o),r=Jo(),e!==null&&!$e?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,It(e,t,o)):(je&&r&&Do(t),t.flags|=1,Ve(e,t,n,o),t.child)}function qa(e,t,r,n,o){if(e===null){var l=r.type;return typeof l=="function"&&!Tl(l)&&l.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=l,Ja(e,t,l,n,o)):(e=Ii(r.type,null,n,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&o)===0){var a=l.memoizedProps;if(r=r.compare,r=r!==null?r:nn,r(a,n)&&e.ref===t.ref)return It(e,t,o)}return t.flags|=1,e=Kt(l,n),e.ref=t.ref,e.return=t,t.child=e}function Ja(e,t,r,n,o){if(e!==null){var l=e.memoizedProps;if(nn(l,n)&&e.ref===t.ref)if($e=!1,t.pendingProps=n=l,(e.lanes&o)!==0)(e.flags&131072)!==0&&($e=!0);else return t.lanes=e.lanes,It(e,t,o)}return sl(e,t,r,n,o)}function Za(e,t,r){var n=t.pendingProps,o=n.children,l=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Se(Lr,nt),nt|=r;else{if((r&1073741824)===0)return e=l!==null?l.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Se(Lr,nt),nt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=l!==null?l.baseLanes:r,Se(Lr,nt),nt|=n}else l!==null?(n=l.baseLanes|r,t.memoizedState=null):n=r,Se(Lr,nt),nt|=n;return Ve(e,t,o,r),t.child}function ed(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function sl(e,t,r,n,o){var l=Xe(r)?rr:Oe.current;return l=Er(t,l),Nr(t,o),r=qo(e,t,r,n,l,o),n=Jo(),e!==null&&!$e?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,It(e,t,o)):(je&&n&&Do(t),t.flags|=1,Ve(e,t,r,o),t.child)}function td(e,t,r,n,o){if(Xe(r)){var l=!0;ti(t)}else l=!1;if(Nr(t,o),t.stateNode===null)vi(e,t),Ua(t,r,n),il(t,r,n,o),n=!0;else if(e===null){var a=t.stateNode,d=t.memoizedProps;a.props=d;var f=a.context,x=r.contextType;typeof x=="object"&&x!==null?x=lt(x):(x=Xe(r)?rr:Oe.current,x=Er(t,x));var P=r.getDerivedStateFromProps,W=typeof P=="function"||typeof a.getSnapshotBeforeUpdate=="function";W||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(d!==n||f!==x)&&Ga(t,a,n,x),Ut=!1;var M=t.memoizedState;a.state=M,ci(t,n,a,o),f=t.memoizedState,d!==n||M!==f||Qe.current||Ut?(typeof P=="function"&&(nl(t,r,P,n),f=t.memoizedState),(d=Ut||Ha(t,r,d,n,M,f,x))?(W||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=f),a.props=n,a.state=f,a.context=x,n=d):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{a=t.stateNode,ya(e,t),d=t.memoizedProps,x=t.type===t.elementType?d:mt(t.type,d),a.props=x,W=t.pendingProps,M=a.context,f=r.contextType,typeof f=="object"&&f!==null?f=lt(f):(f=Xe(r)?rr:Oe.current,f=Er(t,f));var V=r.getDerivedStateFromProps;(P=typeof V=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(d!==W||M!==f)&&Ga(t,a,n,f),Ut=!1,M=t.memoizedState,a.state=M,ci(t,n,a,o);var $=t.memoizedState;d!==W||M!==$||Qe.current||Ut?(typeof V=="function"&&(nl(t,r,V,n),$=t.memoizedState),(x=Ut||Ha(t,r,x,n,M,$,f)||!1)?(P||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(n,$,f),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(n,$,f)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=$),a.props=n,a.state=$,a.context=f,n=x):(typeof a.componentDidUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),n=!1)}return al(e,t,r,n,l,o)}function al(e,t,r,n,o,l){ed(e,t);var a=(t.flags&128)!==0;if(!n&&!a)return o&&la(t,r,!1),It(e,t,l);n=t.stateNode,ku.current=t;var d=a&&typeof r.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&a?(t.child=Ir(t,e.child,null,l),t.child=Ir(t,null,d,l)):Ve(e,t,d,l),t.memoizedState=n.state,o&&la(t,r,!0),t.child}function rd(e){var t=e.stateNode;t.pendingContext?ia(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ia(e,t.context,!1),Vo(e,t.containerInfo)}function nd(e,t,r,n,o){return Rr(),_o(o),t.flags|=256,Ve(e,t,r,n),t.child}var dl={dehydrated:null,treeContext:null,retryLane:0};function cl(e){return{baseLanes:e,cachePool:null,transitions:null}}function id(e,t,r){var n=t.pendingProps,o=Ce.current,l=!1,a=(t.flags&128)!==0,d;if((d=a)||(d=e!==null&&e.memoizedState===null?!1:(o&2)!==0),d?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),Se(Ce,o&1),e===null)return Bo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(a=n.children,e=n.fallback,l?(n=t.mode,l=t.child,a={mode:"hidden",children:a},(n&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=a):l=Mi(a,n,0,null),e=pr(e,n,r,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=cl(r),t.memoizedState=dl,e):ul(t,a));if(o=e.memoizedState,o!==null&&(d=o.dehydrated,d!==null))return ju(e,t,a,n,d,o,r);if(l){l=n.fallback,a=t.mode,o=e.child,d=o.sibling;var f={mode:"hidden",children:n.children};return(a&1)===0&&t.child!==o?(n=t.child,n.childLanes=0,n.pendingProps=f,t.deletions=null):(n=Kt(o,f),n.subtreeFlags=o.subtreeFlags&14680064),d!==null?l=Kt(d,l):(l=pr(l,a,r,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,n=l,l=t.child,a=e.child.memoizedState,a=a===null?cl(r):{baseLanes:a.baseLanes|r,cachePool:null,transitions:a.transitions},l.memoizedState=a,l.childLanes=e.childLanes&~r,t.memoizedState=dl,n}return l=e.child,e=l.sibling,n=Kt(l,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function ul(e,t){return t=Mi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function xi(e,t,r,n){return n!==null&&_o(n),Ir(t,e.child,null,r),e=ul(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ju(e,t,r,n,o,l,a){if(r)return t.flags&256?(t.flags&=-257,n=ol(Error(u(422))),xi(e,t,a,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=n.fallback,o=t.mode,n=Mi({mode:"visible",children:n.children},o,0,null),l=pr(l,o,a,null),l.flags|=2,n.return=t,l.return=t,n.sibling=l,t.child=n,(t.mode&1)!==0&&Ir(t,e.child,null,a),t.child.memoizedState=cl(a),t.memoizedState=dl,l);if((t.mode&1)===0)return xi(e,t,a,null);if(o.data==="$!"){if(n=o.nextSibling&&o.nextSibling.dataset,n)var d=n.dgst;return n=d,l=Error(u(419)),n=ol(l,n,void 0),xi(e,t,a,n)}if(d=(a&e.childLanes)!==0,$e||d){if(n=Le,n!==null){switch(a&-a){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(n.suspendedLanes|a))!==0?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,Tt(e,o),yt(n,e,o,-1))}return zl(),n=ol(Error(u(421))),xi(e,t,a,n)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Bu.bind(null,e),o._reactRetry=t,null):(e=l.treeContext,rt=Ft(o.nextSibling),tt=t,je=!0,ft=null,e!==null&&(it[ot++]=Et,it[ot++]=zt,it[ot++]=nr,Et=e.id,zt=e.overflow,nr=t),t=ul(t,n.children),t.flags|=4096,t)}function od(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Ho(e.return,t,r)}function pl(e,t,r,n,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:o}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=n,l.tail=r,l.tailMode=o)}function ld(e,t,r){var n=t.pendingProps,o=n.revealOrder,l=n.tail;if(Ve(e,t,n.children,r),n=Ce.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&od(e,r,t);else if(e.tag===19)od(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(Se(Ce,n),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(r=t.child,o=null;r!==null;)e=r.alternate,e!==null&&ui(e)===null&&(o=r),r=r.sibling;r=o,r===null?(o=t.child,t.child=null):(o=r.sibling,r.sibling=null),pl(t,!1,o,r,l);break;case"backwards":for(r=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&ui(e)===null){t.child=o;break}e=o.sibling,o.sibling=r,r=o,o=e}pl(t,!0,r,null,l);break;case"together":pl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function vi(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function It(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),ar|=t.lanes,(r&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,r=Kt(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=Kt(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function Cu(e,t,r){switch(t.tag){case 3:rd(t),Rr();break;case 5:Sa(t);break;case 1:Xe(t.type)&&ti(t);break;case 4:Vo(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,o=t.memoizedProps.value;Se(si,n._currentValue),n._currentValue=o;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(Se(Ce,Ce.current&1),t.flags|=128,null):(r&t.child.childLanes)!==0?id(e,t,r):(Se(Ce,Ce.current&1),e=It(e,t,r),e!==null?e.sibling:null);Se(Ce,Ce.current&1);break;case 19:if(n=(r&t.childLanes)!==0,(e.flags&128)!==0){if(n)return ld(e,t,r);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Se(Ce,Ce.current),n)break;return null;case 22:case 23:return t.lanes=0,Za(e,t,r)}return It(e,t,r)}var sd,fl,ad,dd;sd=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},fl=function(){},ad=function(e,t,r,n){var o=e.memoizedProps;if(o!==n){e=t.stateNode,lr(St.current);var l=null;switch(r){case"input":o=Oi(e,o),n=Oi(e,n),l=[];break;case"select":o=L({},o,{value:void 0}),n=L({},n,{value:void 0}),l=[];break;case"textarea":o=Gi(e,o),n=Gi(e,n),l=[];break;default:typeof o.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Jn)}Yi(r,n);var a;r=null;for(x in o)if(!n.hasOwnProperty(x)&&o.hasOwnProperty(x)&&o[x]!=null)if(x==="style"){var d=o[x];for(a in d)d.hasOwnProperty(a)&&(r||(r={}),r[a]="")}else x!=="dangerouslySetInnerHTML"&&x!=="children"&&x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(v.hasOwnProperty(x)?l||(l=[]):(l=l||[]).push(x,null));for(x in n){var f=n[x];if(d=o!=null?o[x]:void 0,n.hasOwnProperty(x)&&f!==d&&(f!=null||d!=null))if(x==="style")if(d){for(a in d)!d.hasOwnProperty(a)||f&&f.hasOwnProperty(a)||(r||(r={}),r[a]="");for(a in f)f.hasOwnProperty(a)&&d[a]!==f[a]&&(r||(r={}),r[a]=f[a])}else r||(l||(l=[]),l.push(x,r)),r=f;else x==="dangerouslySetInnerHTML"?(f=f?f.__html:void 0,d=d?d.__html:void 0,f!=null&&d!==f&&(l=l||[]).push(x,f)):x==="children"?typeof f!="string"&&typeof f!="number"||(l=l||[]).push(x,""+f):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&(v.hasOwnProperty(x)?(f!=null&&x==="onScroll"&&be("scroll",e),l||d===f||(l=[])):(l=l||[]).push(x,f))}r&&(l=l||[]).push("style",r);var x=l;(t.updateQueue=x)&&(t.flags|=4)}},dd=function(e,t,r,n){r!==n&&(t.flags|=4)};function vn(e,t){if(!je)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var o=e.child;o!==null;)r|=o.lanes|o.childLanes,n|=o.subtreeFlags&14680064,n|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)r|=o.lanes|o.childLanes,n|=o.subtreeFlags,n|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function Eu(e,t,r){var n=t.pendingProps;switch(Wo(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Xe(t.type)&&ei(),Ue(t),null;case 3:return n=t.stateNode,Pr(),we(Qe),we(Oe),Xo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(oi(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ft!==null&&(jl(ft),ft=null))),fl(e,t),Ue(t),null;case 5:Yo(t);var o=lr(mn.current);if(r=t.type,e!==null&&t.stateNode!=null)ad(e,t,r,n,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(u(166));return Ue(t),null}if(e=lr(St.current),oi(t)){n=t.stateNode,r=t.type;var l=t.memoizedProps;switch(n[vt]=t,n[dn]=l,e=(t.mode&1)!==0,r){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(o=0;o<ln.length;o++)be(ln[o],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":Ul(n,l),be("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!l.multiple},be("invalid",n);break;case"textarea":Yl(n,l),be("invalid",n)}Yi(r,l),o=null;for(var a in l)if(l.hasOwnProperty(a)){var d=l[a];a==="children"?typeof d=="string"?n.textContent!==d&&(l.suppressHydrationWarning!==!0&&qn(n.textContent,d,e),o=["children",d]):typeof d=="number"&&n.textContent!==""+d&&(l.suppressHydrationWarning!==!0&&qn(n.textContent,d,e),o=["children",""+d]):v.hasOwnProperty(a)&&d!=null&&a==="onScroll"&&be("scroll",n)}switch(r){case"input":Tn(n),Vl(n,l,!0);break;case"textarea":Tn(n),Xl(n);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(n.onclick=Jn)}n=o,t.updateQueue=n,n!==null&&(t.flags|=4)}else{a=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=$l(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=a.createElement(r,{is:n.is}):(e=a.createElement(r),r==="select"&&(a=e,n.multiple?a.multiple=!0:n.size&&(a.size=n.size))):e=a.createElementNS(e,r),e[vt]=t,e[dn]=n,sd(e,t,!1,!1),t.stateNode=e;e:{switch(a=Qi(r,n),r){case"dialog":be("cancel",e),be("close",e),o=n;break;case"iframe":case"object":case"embed":be("load",e),o=n;break;case"video":case"audio":for(o=0;o<ln.length;o++)be(ln[o],e);o=n;break;case"source":be("error",e),o=n;break;case"img":case"image":case"link":be("error",e),be("load",e),o=n;break;case"details":be("toggle",e),o=n;break;case"input":Ul(e,n),o=Oi(e,n),be("invalid",e);break;case"option":o=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},o=L({},n,{value:void 0}),be("invalid",e);break;case"textarea":Yl(e,n),o=Gi(e,n),be("invalid",e);break;default:o=n}Yi(r,o),d=o;for(l in d)if(d.hasOwnProperty(l)){var f=d[l];l==="style"?Jl(e,f):l==="dangerouslySetInnerHTML"?(f=f?f.__html:void 0,f!=null&&Kl(e,f)):l==="children"?typeof f=="string"?(r!=="textarea"||f!=="")&&Ar(e,f):typeof f=="number"&&Ar(e,""+f):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(v.hasOwnProperty(l)?f!=null&&l==="onScroll"&&be("scroll",e):f!=null&&Q(e,l,f,a))}switch(r){case"input":Tn(e),Vl(e,n,!1);break;case"textarea":Tn(e),Xl(e);break;case"option":n.value!=null&&e.setAttribute("value",""+me(n.value));break;case"select":e.multiple=!!n.multiple,l=n.value,l!=null?mr(e,!!n.multiple,l,!1):n.defaultValue!=null&&mr(e,!!n.multiple,n.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Jn)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ue(t),null;case 6:if(e&&t.stateNode!=null)dd(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(u(166));if(r=lr(mn.current),lr(St.current),oi(t)){if(n=t.stateNode,r=t.memoizedProps,n[vt]=t,(l=n.nodeValue!==r)&&(e=tt,e!==null))switch(e.tag){case 3:qn(n.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&qn(n.nodeValue,r,(e.mode&1)!==0)}l&&(t.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[vt]=t,t.stateNode=n}return Ue(t),null;case 13:if(we(Ce),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(je&&rt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)pa(),Rr(),t.flags|=98560,l=!1;else if(l=oi(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(u(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(u(317));l[vt]=t}else Rr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),l=!1}else ft!==null&&(jl(ft),ft=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=r,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ce.current&1)!==0?De===0&&(De=3):zl())),t.updateQueue!==null&&(t.flags|=4),Ue(t),null);case 4:return Pr(),fl(e,t),e===null&&sn(t.stateNode.containerInfo),Ue(t),null;case 10:return Oo(t.type._context),Ue(t),null;case 17:return Xe(t.type)&&ei(),Ue(t),null;case 19:if(we(Ce),l=t.memoizedState,l===null)return Ue(t),null;if(n=(t.flags&128)!==0,a=l.rendering,a===null)if(n)vn(l,!1);else{if(De!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=ui(e),a!==null){for(t.flags|=128,vn(l,!1),n=a.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=r,r=t.child;r!==null;)l=r,e=n,l.flags&=14680066,a=l.alternate,a===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=a.childLanes,l.lanes=a.lanes,l.child=a.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=a.memoizedProps,l.memoizedState=a.memoizedState,l.updateQueue=a.updateQueue,l.type=a.type,e=a.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return Se(Ce,Ce.current&1|2),t.child}e=e.sibling}l.tail!==null&&Re()>Br&&(t.flags|=128,n=!0,vn(l,!1),t.lanes=4194304)}else{if(!n)if(e=ui(a),e!==null){if(t.flags|=128,n=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),vn(l,!0),l.tail===null&&l.tailMode==="hidden"&&!a.alternate&&!je)return Ue(t),null}else 2*Re()-l.renderingStartTime>Br&&r!==1073741824&&(t.flags|=128,n=!0,vn(l,!1),t.lanes=4194304);l.isBackwards?(a.sibling=t.child,t.child=a):(r=l.last,r!==null?r.sibling=a:t.child=a,l.last=a)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Re(),t.sibling=null,r=Ce.current,Se(Ce,n?r&1|2:r&1),t):(Ue(t),null);case 22:case 23:return El(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(nt&1073741824)!==0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),null;case 24:return null;case 25:return null}throw Error(u(156,t.tag))}function zu(e,t){switch(Wo(t),t.tag){case 1:return Xe(t.type)&&ei(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Pr(),we(Qe),we(Oe),Xo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Yo(t),null;case 13:if(we(Ce),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));Rr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return we(Ce),null;case 4:return Pr(),null;case 10:return Oo(t.type._context),null;case 22:case 23:return El(),null;case 24:return null;default:return null}}var Si=!1,Ge=!1,Tu=typeof WeakSet=="function"?WeakSet:Set,X=null;function Wr(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){Te(e,t,n)}else r.current=null}function ml(e,t,r){try{r()}catch(n){Te(e,t,n)}}var cd=!1;function Ru(e,t){if(Eo=An,e=Hs(),xo(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var o=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{r.nodeType,l.nodeType}catch{r=null;break e}var a=0,d=-1,f=-1,x=0,P=0,W=e,M=null;t:for(;;){for(var V;W!==r||o!==0&&W.nodeType!==3||(d=a+o),W!==l||n!==0&&W.nodeType!==3||(f=a+n),W.nodeType===3&&(a+=W.nodeValue.length),(V=W.firstChild)!==null;)M=W,W=V;for(;;){if(W===e)break t;if(M===r&&++x===o&&(d=a),M===l&&++P===n&&(f=a),(V=W.nextSibling)!==null)break;W=M,M=W.parentNode}W=V}r=d===-1||f===-1?null:{start:d,end:f}}else r=null}r=r||{start:0,end:0}}else r=null;for(zo={focusedElem:e,selectionRange:r},An=!1,X=t;X!==null;)if(t=X,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,X=e;else for(;X!==null;){t=X;try{var $=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if($!==null){var q=$.memoizedProps,Ie=$.memoizedState,h=t.stateNode,m=h.getSnapshotBeforeUpdate(t.elementType===t.type?q:mt(t.type,q),Ie);h.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=t.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(u(163))}}catch(A){Te(t,t.return,A)}if(e=t.sibling,e!==null){e.return=t.return,X=e;break}X=t.return}return $=cd,cd=!1,$}function Sn(e,t,r){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&ml(t,r,l)}o=o.next}while(o!==n)}}function bi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var n=r.create;r.destroy=n()}r=r.next}while(r!==t)}}function gl(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function ud(e){var t=e.alternate;t!==null&&(e.alternate=null,ud(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[vt],delete t[dn],delete t[Mo],delete t[uu],delete t[pu])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function pd(e){return e.tag===5||e.tag===3||e.tag===4}function fd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||pd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function hl(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=Jn));else if(n!==4&&(e=e.child,e!==null))for(hl(e,t,r),e=e.sibling;e!==null;)hl(e,t,r),e=e.sibling}function yl(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(yl(e,t,r),e=e.sibling;e!==null;)yl(e,t,r),e=e.sibling}var Fe=null,gt=!1;function Vt(e,t,r){for(r=r.child;r!==null;)md(e,t,r),r=r.sibling}function md(e,t,r){if(xt&&typeof xt.onCommitFiberUnmount=="function")try{xt.onCommitFiberUnmount(Dn,r)}catch{}switch(r.tag){case 5:Ge||Wr(r,t);case 6:var n=Fe,o=gt;Fe=null,Vt(e,t,r),Fe=n,gt=o,Fe!==null&&(gt?(e=Fe,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Fe.removeChild(r.stateNode));break;case 18:Fe!==null&&(gt?(e=Fe,r=r.stateNode,e.nodeType===8?Io(e.parentNode,r):e.nodeType===1&&Io(e,r),qr(e)):Io(Fe,r.stateNode));break;case 4:n=Fe,o=gt,Fe=r.stateNode.containerInfo,gt=!0,Vt(e,t,r),Fe=n,gt=o;break;case 0:case 11:case 14:case 15:if(!Ge&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){o=n=n.next;do{var l=o,a=l.destroy;l=l.tag,a!==void 0&&((l&2)!==0||(l&4)!==0)&&ml(r,t,a),o=o.next}while(o!==n)}Vt(e,t,r);break;case 1:if(!Ge&&(Wr(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(d){Te(r,t,d)}Vt(e,t,r);break;case 21:Vt(e,t,r);break;case 22:r.mode&1?(Ge=(n=Ge)||r.memoizedState!==null,Vt(e,t,r),Ge=n):Vt(e,t,r);break;default:Vt(e,t,r)}}function gd(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new Tu),t.forEach(function(n){var o=_u.bind(null,e,n);r.has(n)||(r.add(n),n.then(o,o))})}}function ht(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var o=r[n];try{var l=e,a=t,d=a;e:for(;d!==null;){switch(d.tag){case 5:Fe=d.stateNode,gt=!1;break e;case 3:Fe=d.stateNode.containerInfo,gt=!0;break e;case 4:Fe=d.stateNode.containerInfo,gt=!0;break e}d=d.return}if(Fe===null)throw Error(u(160));md(l,a,o),Fe=null,gt=!1;var f=o.alternate;f!==null&&(f.return=null),o.return=null}catch(x){Te(o,t,x)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)hd(t,e),t=t.sibling}function hd(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ht(t,e),wt(e),n&4){try{Sn(3,e,e.return),bi(3,e)}catch(q){Te(e,e.return,q)}try{Sn(5,e,e.return)}catch(q){Te(e,e.return,q)}}break;case 1:ht(t,e),wt(e),n&512&&r!==null&&Wr(r,r.return);break;case 5:if(ht(t,e),wt(e),n&512&&r!==null&&Wr(r,r.return),e.flags&32){var o=e.stateNode;try{Ar(o,"")}catch(q){Te(e,e.return,q)}}if(n&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,a=r!==null?r.memoizedProps:l,d=e.type,f=e.updateQueue;if(e.updateQueue=null,f!==null)try{d==="input"&&l.type==="radio"&&l.name!=null&&Gl(o,l),Qi(d,a);var x=Qi(d,l);for(a=0;a<f.length;a+=2){var P=f[a],W=f[a+1];P==="style"?Jl(o,W):P==="dangerouslySetInnerHTML"?Kl(o,W):P==="children"?Ar(o,W):Q(o,P,W,x)}switch(d){case"input":Hi(o,l);break;case"textarea":Ql(o,l);break;case"select":var M=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var V=l.value;V!=null?mr(o,!!l.multiple,V,!1):M!==!!l.multiple&&(l.defaultValue!=null?mr(o,!!l.multiple,l.defaultValue,!0):mr(o,!!l.multiple,l.multiple?[]:"",!1))}o[dn]=l}catch(q){Te(e,e.return,q)}}break;case 6:if(ht(t,e),wt(e),n&4){if(e.stateNode===null)throw Error(u(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch(q){Te(e,e.return,q)}}break;case 3:if(ht(t,e),wt(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{qr(t.containerInfo)}catch(q){Te(e,e.return,q)}break;case 4:ht(t,e),wt(e);break;case 13:ht(t,e),wt(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(Sl=Re())),n&4&&gd(e);break;case 22:if(P=r!==null&&r.memoizedState!==null,e.mode&1?(Ge=(x=Ge)||P,ht(t,e),Ge=x):ht(t,e),wt(e),n&8192){if(x=e.memoizedState!==null,(e.stateNode.isHidden=x)&&!P&&(e.mode&1)!==0)for(X=e,P=e.child;P!==null;){for(W=X=P;X!==null;){switch(M=X,V=M.child,M.tag){case 0:case 11:case 14:case 15:Sn(4,M,M.return);break;case 1:Wr(M,M.return);var $=M.stateNode;if(typeof $.componentWillUnmount=="function"){n=M,r=M.return;try{t=n,$.props=t.memoizedProps,$.state=t.memoizedState,$.componentWillUnmount()}catch(q){Te(n,r,q)}}break;case 5:Wr(M,M.return);break;case 22:if(M.memoizedState!==null){vd(W);continue}}V!==null?(V.return=M,X=V):vd(W)}P=P.sibling}e:for(P=null,W=e;;){if(W.tag===5){if(P===null){P=W;try{o=W.stateNode,x?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(d=W.stateNode,f=W.memoizedProps.style,a=f!=null&&f.hasOwnProperty("display")?f.display:null,d.style.display=ql("display",a))}catch(q){Te(e,e.return,q)}}}else if(W.tag===6){if(P===null)try{W.stateNode.nodeValue=x?"":W.memoizedProps}catch(q){Te(e,e.return,q)}}else if((W.tag!==22&&W.tag!==23||W.memoizedState===null||W===e)&&W.child!==null){W.child.return=W,W=W.child;continue}if(W===e)break e;for(;W.sibling===null;){if(W.return===null||W.return===e)break e;P===W&&(P=null),W=W.return}P===W&&(P=null),W.sibling.return=W.return,W=W.sibling}}break;case 19:ht(t,e),wt(e),n&4&&gd(e);break;case 21:break;default:ht(t,e),wt(e)}}function wt(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(pd(r)){var n=r;break e}r=r.return}throw Error(u(160))}switch(n.tag){case 5:var o=n.stateNode;n.flags&32&&(Ar(o,""),n.flags&=-33);var l=fd(e);yl(e,l,o);break;case 3:case 4:var a=n.stateNode.containerInfo,d=fd(e);hl(e,d,a);break;default:throw Error(u(161))}}catch(f){Te(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Iu(e,t,r){X=e,yd(e)}function yd(e,t,r){for(var n=(e.mode&1)!==0;X!==null;){var o=X,l=o.child;if(o.tag===22&&n){var a=o.memoizedState!==null||Si;if(!a){var d=o.alternate,f=d!==null&&d.memoizedState!==null||Ge;d=Si;var x=Ge;if(Si=a,(Ge=f)&&!x)for(X=o;X!==null;)a=X,f=a.child,a.tag===22&&a.memoizedState!==null?Sd(o):f!==null?(f.return=a,X=f):Sd(o);for(;l!==null;)X=l,yd(l),l=l.sibling;X=o,Si=d,Ge=x}xd(e)}else(o.subtreeFlags&8772)!==0&&l!==null?(l.return=o,X=l):xd(e)}}function xd(e){for(;X!==null;){var t=X;if((t.flags&8772)!==0){var r=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ge||bi(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Ge)if(r===null)n.componentDidMount();else{var o=t.elementType===t.type?r.memoizedProps:mt(t.type,r.memoizedProps);n.componentDidUpdate(o,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&va(t,l,n);break;case 3:var a=t.updateQueue;if(a!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}va(t,a,r)}break;case 5:var d=t.stateNode;if(r===null&&t.flags&4){r=d;var f=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":f.autoFocus&&r.focus();break;case"img":f.src&&(r.src=f.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var x=t.alternate;if(x!==null){var P=x.memoizedState;if(P!==null){var W=P.dehydrated;W!==null&&qr(W)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(u(163))}Ge||t.flags&512&&gl(t)}catch(M){Te(t,t.return,M)}}if(t===e){X=null;break}if(r=t.sibling,r!==null){r.return=t.return,X=r;break}X=t.return}}function vd(e){for(;X!==null;){var t=X;if(t===e){X=null;break}var r=t.sibling;if(r!==null){r.return=t.return,X=r;break}X=t.return}}function Sd(e){for(;X!==null;){var t=X;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{bi(4,t)}catch(f){Te(t,r,f)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var o=t.return;try{n.componentDidMount()}catch(f){Te(t,o,f)}}var l=t.return;try{gl(t)}catch(f){Te(t,l,f)}break;case 5:var a=t.return;try{gl(t)}catch(f){Te(t,a,f)}}}catch(f){Te(t,t.return,f)}if(t===e){X=null;break}var d=t.sibling;if(d!==null){d.return=t.return,X=d;break}X=t.return}}var Mu=Math.ceil,wi=re.ReactCurrentDispatcher,xl=re.ReactCurrentOwner,at=re.ReactCurrentBatchConfig,ce=0,Le=null,Me=null,Ae=0,nt=0,Lr=At(0),De=0,bn=null,ar=0,ki=0,vl=0,wn=null,Ke=null,Sl=0,Br=1/0,Mt=null,ji=!1,bl=null,Yt=null,Ci=!1,Qt=null,Ei=0,kn=0,wl=null,zi=-1,Ti=0;function Ye(){return(ce&6)!==0?Re():zi!==-1?zi:zi=Re()}function Xt(e){return(e.mode&1)===0?1:(ce&2)!==0&&Ae!==0?Ae&-Ae:mu.transition!==null?(Ti===0&&(Ti=fs()),Ti):(e=ge,e!==0||(e=window.event,e=e===void 0?16:ws(e.type)),e)}function yt(e,t,r,n){if(50<kn)throw kn=0,wl=null,Error(u(185));Yr(e,r,n),((ce&2)===0||e!==Le)&&(e===Le&&((ce&2)===0&&(ki|=r),De===4&&$t(e,Ae)),qe(e,n),r===1&&ce===0&&(t.mode&1)===0&&(Br=Re()+500,ri&&Ht()))}function qe(e,t){var r=e.callbackNode;mc(e,t);var n=Bn(e,e===Le?Ae:0);if(n===0)r!==null&&cs(r),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(r!=null&&cs(r),t===1)e.tag===0?fu(wd.bind(null,e)):sa(wd.bind(null,e)),du(function(){(ce&6)===0&&Ht()}),r=null;else{switch(ms(n)){case 1:r=eo;break;case 4:r=us;break;case 16:r=Pn;break;case 536870912:r=ps;break;default:r=Pn}r=Id(r,bd.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function bd(e,t){if(zi=-1,Ti=0,(ce&6)!==0)throw Error(u(327));var r=e.callbackNode;if(_r()&&e.callbackNode!==r)return null;var n=Bn(e,e===Le?Ae:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=Ri(e,n);else{t=n;var o=ce;ce|=2;var l=jd();(Le!==e||Ae!==t)&&(Mt=null,Br=Re()+500,cr(e,t));do try{Du();break}catch(d){kd(e,d)}while(!0);Ao(),wi.current=l,ce=o,Me!==null?t=0:(Le=null,Ae=0,t=De)}if(t!==0){if(t===2&&(o=to(e),o!==0&&(n=o,t=kl(e,o))),t===1)throw r=bn,cr(e,0),$t(e,n),qe(e,Re()),r;if(t===6)$t(e,n);else{if(o=e.current.alternate,(n&30)===0&&!Nu(o)&&(t=Ri(e,n),t===2&&(l=to(e),l!==0&&(n=l,t=kl(e,l))),t===1))throw r=bn,cr(e,0),$t(e,n),qe(e,Re()),r;switch(e.finishedWork=o,e.finishedLanes=n,t){case 0:case 1:throw Error(u(345));case 2:ur(e,Ke,Mt);break;case 3:if($t(e,n),(n&130023424)===n&&(t=Sl+500-Re(),10<t)){if(Bn(e,0)!==0)break;if(o=e.suspendedLanes,(o&n)!==n){Ye(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Ro(ur.bind(null,e,Ke,Mt),t);break}ur(e,Ke,Mt);break;case 4:if($t(e,n),(n&4194240)===n)break;for(t=e.eventTimes,o=-1;0<n;){var a=31-ut(n);l=1<<a,a=t[a],a>o&&(o=a),n&=~l}if(n=o,n=Re()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*Mu(n/1960))-n,10<n){e.timeoutHandle=Ro(ur.bind(null,e,Ke,Mt),n);break}ur(e,Ke,Mt);break;case 5:ur(e,Ke,Mt);break;default:throw Error(u(329))}}}return qe(e,Re()),e.callbackNode===r?bd.bind(null,e):null}function kl(e,t){var r=wn;return e.current.memoizedState.isDehydrated&&(cr(e,t).flags|=256),e=Ri(e,t),e!==2&&(t=Ke,Ke=r,t!==null&&jl(t)),e}function jl(e){Ke===null?Ke=e:Ke.push.apply(Ke,e)}function Nu(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var o=r[n],l=o.getSnapshot;o=o.value;try{if(!pt(l(),o))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function $t(e,t){for(t&=~vl,t&=~ki,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-ut(t),n=1<<r;e[r]=-1,t&=~n}}function wd(e){if((ce&6)!==0)throw Error(u(327));_r();var t=Bn(e,0);if((t&1)===0)return qe(e,Re()),null;var r=Ri(e,t);if(e.tag!==0&&r===2){var n=to(e);n!==0&&(t=n,r=kl(e,n))}if(r===1)throw r=bn,cr(e,0),$t(e,t),qe(e,Re()),r;if(r===6)throw Error(u(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,ur(e,Ke,Mt),qe(e,Re()),null}function Cl(e,t){var r=ce;ce|=1;try{return e(t)}finally{ce=r,ce===0&&(Br=Re()+500,ri&&Ht())}}function dr(e){Qt!==null&&Qt.tag===0&&(ce&6)===0&&_r();var t=ce;ce|=1;var r=at.transition,n=ge;try{if(at.transition=null,ge=1,e)return e()}finally{ge=n,at.transition=r,ce=t,(ce&6)===0&&Ht()}}function El(){nt=Lr.current,we(Lr)}function cr(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,au(r)),Me!==null)for(r=Me.return;r!==null;){var n=r;switch(Wo(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&ei();break;case 3:Pr(),we(Qe),we(Oe),Xo();break;case 5:Yo(n);break;case 4:Pr();break;case 13:we(Ce);break;case 19:we(Ce);break;case 10:Oo(n.type._context);break;case 22:case 23:El()}r=r.return}if(Le=e,Me=e=Kt(e.current,null),Ae=nt=t,De=0,bn=null,vl=ki=ar=0,Ke=wn=null,or!==null){for(t=0;t<or.length;t++)if(r=or[t],n=r.interleaved,n!==null){r.interleaved=null;var o=n.next,l=r.pending;if(l!==null){var a=l.next;l.next=o,n.next=a}r.pending=n}or=null}return e}function kd(e,t){do{var r=Me;try{if(Ao(),pi.current=hi,fi){for(var n=Ee.memoizedState;n!==null;){var o=n.queue;o!==null&&(o.pending=null),n=n.next}fi=!1}if(sr=0,We=Pe=Ee=null,gn=!1,hn=0,xl.current=null,r===null||r.return===null){De=1,bn=t,Me=null;break}e:{var l=e,a=r.return,d=r,f=t;if(t=Ae,d.flags|=32768,f!==null&&typeof f=="object"&&typeof f.then=="function"){var x=f,P=d,W=P.tag;if((P.mode&1)===0&&(W===0||W===11||W===15)){var M=P.alternate;M?(P.updateQueue=M.updateQueue,P.memoizedState=M.memoizedState,P.lanes=M.lanes):(P.updateQueue=null,P.memoizedState=null)}var V=Xa(a);if(V!==null){V.flags&=-257,$a(V,a,d,l,t),V.mode&1&&Qa(l,x,t),t=V,f=x;var $=t.updateQueue;if($===null){var q=new Set;q.add(f),t.updateQueue=q}else $.add(f);break e}else{if((t&1)===0){Qa(l,x,t),zl();break e}f=Error(u(426))}}else if(je&&d.mode&1){var Ie=Xa(a);if(Ie!==null){(Ie.flags&65536)===0&&(Ie.flags|=256),$a(Ie,a,d,l,t),_o(Dr(f,d));break e}}l=f=Dr(f,d),De!==4&&(De=2),wn===null?wn=[l]:wn.push(l),l=a;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var h=Va(l,f,t);xa(l,h);break e;case 1:d=f;var m=l.type,y=l.stateNode;if((l.flags&128)===0&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Yt===null||!Yt.has(y)))){l.flags|=65536,t&=-t,l.lanes|=t;var A=Ya(l,d,t);xa(l,A);break e}}l=l.return}while(l!==null)}Ed(r)}catch(J){t=J,Me===r&&r!==null&&(Me=r=r.return);continue}break}while(!0)}function jd(){var e=wi.current;return wi.current=hi,e===null?hi:e}function zl(){(De===0||De===3||De===2)&&(De=4),Le===null||(ar&268435455)===0&&(ki&268435455)===0||$t(Le,Ae)}function Ri(e,t){var r=ce;ce|=2;var n=jd();(Le!==e||Ae!==t)&&(Mt=null,cr(e,t));do try{Pu();break}catch(o){kd(e,o)}while(!0);if(Ao(),ce=r,wi.current=n,Me!==null)throw Error(u(261));return Le=null,Ae=0,De}function Pu(){for(;Me!==null;)Cd(Me)}function Du(){for(;Me!==null&&!oc();)Cd(Me)}function Cd(e){var t=Rd(e.alternate,e,nt);e.memoizedProps=e.pendingProps,t===null?Ed(e):Me=t,xl.current=null}function Ed(e){var t=e;do{var r=t.alternate;if(e=t.return,(t.flags&32768)===0){if(r=Eu(r,t,nt),r!==null){Me=r;return}}else{if(r=zu(r,t),r!==null){r.flags&=32767,Me=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{De=6,Me=null;return}}if(t=t.sibling,t!==null){Me=t;return}Me=t=e}while(t!==null);De===0&&(De=5)}function ur(e,t,r){var n=ge,o=at.transition;try{at.transition=null,ge=1,Wu(e,t,r,n)}finally{at.transition=o,ge=n}return null}function Wu(e,t,r,n){do _r();while(Qt!==null);if((ce&6)!==0)throw Error(u(327));r=e.finishedWork;var o=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(u(177));e.callbackNode=null,e.callbackPriority=0;var l=r.lanes|r.childLanes;if(gc(e,l),e===Le&&(Me=Le=null,Ae=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||Ci||(Ci=!0,Id(Pn,function(){return _r(),null})),l=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||l){l=at.transition,at.transition=null;var a=ge;ge=1;var d=ce;ce|=4,xl.current=null,Ru(e,r),hd(r,e),tu(zo),An=!!Eo,zo=Eo=null,e.current=r,Iu(r),lc(),ce=d,ge=a,at.transition=l}else e.current=r;if(Ci&&(Ci=!1,Qt=e,Ei=o),l=e.pendingLanes,l===0&&(Yt=null),dc(r.stateNode),qe(e,Re()),t!==null)for(n=e.onRecoverableError,r=0;r<t.length;r++)o=t[r],n(o.value,{componentStack:o.stack,digest:o.digest});if(ji)throw ji=!1,e=bl,bl=null,e;return(Ei&1)!==0&&e.tag!==0&&_r(),l=e.pendingLanes,(l&1)!==0?e===wl?kn++:(kn=0,wl=e):kn=0,Ht(),null}function _r(){if(Qt!==null){var e=ms(Ei),t=at.transition,r=ge;try{if(at.transition=null,ge=16>e?16:e,Qt===null)var n=!1;else{if(e=Qt,Qt=null,Ei=0,(ce&6)!==0)throw Error(u(331));var o=ce;for(ce|=4,X=e.current;X!==null;){var l=X,a=l.child;if((X.flags&16)!==0){var d=l.deletions;if(d!==null){for(var f=0;f<d.length;f++){var x=d[f];for(X=x;X!==null;){var P=X;switch(P.tag){case 0:case 11:case 15:Sn(8,P,l)}var W=P.child;if(W!==null)W.return=P,X=W;else for(;X!==null;){P=X;var M=P.sibling,V=P.return;if(ud(P),P===x){X=null;break}if(M!==null){M.return=V,X=M;break}X=V}}}var $=l.alternate;if($!==null){var q=$.child;if(q!==null){$.child=null;do{var Ie=q.sibling;q.sibling=null,q=Ie}while(q!==null)}}X=l}}if((l.subtreeFlags&2064)!==0&&a!==null)a.return=l,X=a;else e:for(;X!==null;){if(l=X,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:Sn(9,l,l.return)}var h=l.sibling;if(h!==null){h.return=l.return,X=h;break e}X=l.return}}var m=e.current;for(X=m;X!==null;){a=X;var y=a.child;if((a.subtreeFlags&2064)!==0&&y!==null)y.return=a,X=y;else e:for(a=m;X!==null;){if(d=X,(d.flags&2048)!==0)try{switch(d.tag){case 0:case 11:case 15:bi(9,d)}}catch(J){Te(d,d.return,J)}if(d===a){X=null;break e}var A=d.sibling;if(A!==null){A.return=d.return,X=A;break e}X=d.return}}if(ce=o,Ht(),xt&&typeof xt.onPostCommitFiberRoot=="function")try{xt.onPostCommitFiberRoot(Dn,e)}catch{}n=!0}return n}finally{ge=r,at.transition=t}}return!1}function zd(e,t,r){t=Dr(r,t),t=Va(e,t,1),e=Gt(e,t,1),t=Ye(),e!==null&&(Yr(e,1,t),qe(e,t))}function Te(e,t,r){if(e.tag===3)zd(e,e,r);else for(;t!==null;){if(t.tag===3){zd(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Yt===null||!Yt.has(n))){e=Dr(r,e),e=Ya(t,e,1),t=Gt(t,e,1),e=Ye(),t!==null&&(Yr(t,1,e),qe(t,e));break}}t=t.return}}function Lu(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),t=Ye(),e.pingedLanes|=e.suspendedLanes&r,Le===e&&(Ae&r)===r&&(De===4||De===3&&(Ae&130023424)===Ae&&500>Re()-Sl?cr(e,0):vl|=r),qe(e,t)}function Td(e,t){t===0&&((e.mode&1)===0?t=1:(t=Ln,Ln<<=1,(Ln&130023424)===0&&(Ln=4194304)));var r=Ye();e=Tt(e,t),e!==null&&(Yr(e,t,r),qe(e,r))}function Bu(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),Td(e,r)}function _u(e,t){var r=0;switch(e.tag){case 13:var n=e.stateNode,o=e.memoizedState;o!==null&&(r=o.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(u(314))}n!==null&&n.delete(t),Td(e,r)}var Rd;Rd=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||Qe.current)$e=!0;else{if((e.lanes&r)===0&&(t.flags&128)===0)return $e=!1,Cu(e,t,r);$e=(e.flags&131072)!==0}else $e=!1,je&&(t.flags&1048576)!==0&&aa(t,ii,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;vi(e,t),e=t.pendingProps;var o=Er(t,Oe.current);Nr(t,r),o=qo(null,t,n,e,o,r);var l=Jo();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Xe(n)?(l=!0,ti(t)):l=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Go(t),o.updater=yi,t.stateNode=o,o._reactInternals=t,il(t,n,e,r),t=al(null,t,n,!0,l,r)):(t.tag=0,je&&l&&Do(t),Ve(null,t,o,r),t=t.child),t;case 16:n=t.elementType;e:{switch(vi(e,t),e=t.pendingProps,o=n._init,n=o(n._payload),t.type=n,o=t.tag=Au(n),e=mt(n,e),o){case 0:t=sl(null,t,n,e,r);break e;case 1:t=td(null,t,n,e,r);break e;case 11:t=Ka(null,t,n,e,r);break e;case 14:t=qa(null,t,n,mt(n.type,e),r);break e}throw Error(u(306,n,""))}return t;case 0:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:mt(n,o),sl(e,t,n,o,r);case 1:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:mt(n,o),td(e,t,n,o,r);case 3:e:{if(rd(t),e===null)throw Error(u(387));n=t.pendingProps,l=t.memoizedState,o=l.element,ya(e,t),ci(t,n,null,r);var a=t.memoizedState;if(n=a.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){o=Dr(Error(u(423)),t),t=nd(e,t,n,r,o);break e}else if(n!==o){o=Dr(Error(u(424)),t),t=nd(e,t,n,r,o);break e}else for(rt=Ft(t.stateNode.containerInfo.firstChild),tt=t,je=!0,ft=null,r=ga(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(Rr(),n===o){t=It(e,t,r);break e}Ve(e,t,n,r)}t=t.child}return t;case 5:return Sa(t),e===null&&Bo(t),n=t.type,o=t.pendingProps,l=e!==null?e.memoizedProps:null,a=o.children,To(n,o)?a=null:l!==null&&To(n,l)&&(t.flags|=32),ed(e,t),Ve(e,t,a,r),t.child;case 6:return e===null&&Bo(t),null;case 13:return id(e,t,r);case 4:return Vo(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Ir(t,null,n,r):Ve(e,t,n,r),t.child;case 11:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:mt(n,o),Ka(e,t,n,o,r);case 7:return Ve(e,t,t.pendingProps,r),t.child;case 8:return Ve(e,t,t.pendingProps.children,r),t.child;case 12:return Ve(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(n=t.type._context,o=t.pendingProps,l=t.memoizedProps,a=o.value,Se(si,n._currentValue),n._currentValue=a,l!==null)if(pt(l.value,a)){if(l.children===o.children&&!Qe.current){t=It(e,t,r);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var d=l.dependencies;if(d!==null){a=l.child;for(var f=d.firstContext;f!==null;){if(f.context===n){if(l.tag===1){f=Rt(-1,r&-r),f.tag=2;var x=l.updateQueue;if(x!==null){x=x.shared;var P=x.pending;P===null?f.next=f:(f.next=P.next,P.next=f),x.pending=f}}l.lanes|=r,f=l.alternate,f!==null&&(f.lanes|=r),Ho(l.return,r,t),d.lanes|=r;break}f=f.next}}else if(l.tag===10)a=l.type===t.type?null:l.child;else if(l.tag===18){if(a=l.return,a===null)throw Error(u(341));a.lanes|=r,d=a.alternate,d!==null&&(d.lanes|=r),Ho(a,r,t),a=l.sibling}else a=l.child;if(a!==null)a.return=l;else for(a=l;a!==null;){if(a===t){a=null;break}if(l=a.sibling,l!==null){l.return=a.return,a=l;break}a=a.return}l=a}Ve(e,t,o.children,r),t=t.child}return t;case 9:return o=t.type,n=t.pendingProps.children,Nr(t,r),o=lt(o),n=n(o),t.flags|=1,Ve(e,t,n,r),t.child;case 14:return n=t.type,o=mt(n,t.pendingProps),o=mt(n.type,o),qa(e,t,n,o,r);case 15:return Ja(e,t,t.type,t.pendingProps,r);case 17:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:mt(n,o),vi(e,t),t.tag=1,Xe(n)?(e=!0,ti(t)):e=!1,Nr(t,r),Ua(t,n,o),il(t,n,o,r),al(null,t,n,!0,e,r);case 19:return ld(e,t,r);case 22:return Za(e,t,r)}throw Error(u(156,t.tag))};function Id(e,t){return ds(e,t)}function Fu(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dt(e,t,r,n){return new Fu(e,t,r,n)}function Tl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Au(e){if(typeof e=="function")return Tl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===F)return 11;if(e===de)return 14}return 2}function Kt(e,t){var r=e.alternate;return r===null?(r=dt(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Ii(e,t,r,n,o,l){var a=2;if(n=e,typeof e=="function")Tl(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case ie:return pr(r.children,o,l,t);case xe:a=8,o|=8;break;case _e:return e=dt(12,r,t,o|2),e.elementType=_e,e.lanes=l,e;case oe:return e=dt(13,r,t,o),e.elementType=oe,e.lanes=l,e;case B:return e=dt(19,r,t,o),e.elementType=B,e.lanes=l,e;case ye:return Mi(r,o,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case he:a=10;break e;case ze:a=9;break e;case F:a=11;break e;case de:a=14;break e;case Ne:a=16,n=null;break e}throw Error(u(130,e==null?e:typeof e,""))}return t=dt(a,r,t,o),t.elementType=e,t.type=n,t.lanes=l,t}function pr(e,t,r,n){return e=dt(7,e,n,t),e.lanes=r,e}function Mi(e,t,r,n){return e=dt(22,e,n,t),e.elementType=ye,e.lanes=r,e.stateNode={isHidden:!1},e}function Rl(e,t,r){return e=dt(6,e,null,t),e.lanes=r,e}function Il(e,t,r){return t=dt(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Ou(e,t,r,n,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ro(0),this.expirationTimes=ro(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ro(0),this.identifierPrefix=n,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Ml(e,t,r,n,o,l,a,d,f){return e=new Ou(e,t,r,d,f),t===1?(t=1,l===!0&&(t|=8)):t=0,l=dt(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},Go(l),e}function Hu(e,t,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:H,key:n==null?null:""+n,children:e,containerInfo:t,implementation:r}}function Md(e){if(!e)return Ot;e=e._reactInternals;e:{if(er(e)!==e||e.tag!==1)throw Error(u(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Xe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(u(171))}if(e.tag===1){var r=e.type;if(Xe(r))return oa(e,r,t)}return t}function Nd(e,t,r,n,o,l,a,d,f){return e=Ml(r,n,!0,e,o,l,a,d,f),e.context=Md(null),r=e.current,n=Ye(),o=Xt(r),l=Rt(n,o),l.callback=t??null,Gt(r,l,o),e.current.lanes=o,Yr(e,o,n),qe(e,n),e}function Ni(e,t,r,n){var o=t.current,l=Ye(),a=Xt(o);return r=Md(r),t.context===null?t.context=r:t.pendingContext=r,t=Rt(l,a),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Gt(o,t,a),e!==null&&(yt(e,o,a,l),di(e,o,a)),a}function Pi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Pd(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function Nl(e,t){Pd(e,t),(e=e.alternate)&&Pd(e,t)}function Uu(){return null}var Dd=typeof reportError=="function"?reportError:function(e){console.error(e)};function Pl(e){this._internalRoot=e}Di.prototype.render=Pl.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));Ni(e,t,null,null)},Di.prototype.unmount=Pl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dr(function(){Ni(null,e,null,null)}),t[jt]=null}};function Di(e){this._internalRoot=e}Di.prototype.unstable_scheduleHydration=function(e){if(e){var t=ys();e={blockedOn:null,target:e,priority:t};for(var r=0;r<Lt.length&&t!==0&&t<Lt[r].priority;r++);Lt.splice(r,0,e),r===0&&Ss(e)}};function Dl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Wi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Wd(){}function Gu(e,t,r,n,o){if(o){if(typeof n=="function"){var l=n;n=function(){var x=Pi(a);l.call(x)}}var a=Nd(t,n,e,0,null,!1,!1,"",Wd);return e._reactRootContainer=a,e[jt]=a.current,sn(e.nodeType===8?e.parentNode:e),dr(),a}for(;o=e.lastChild;)e.removeChild(o);if(typeof n=="function"){var d=n;n=function(){var x=Pi(f);d.call(x)}}var f=Ml(e,0,!1,null,null,!1,!1,"",Wd);return e._reactRootContainer=f,e[jt]=f.current,sn(e.nodeType===8?e.parentNode:e),dr(function(){Ni(t,f,r,n)}),f}function Li(e,t,r,n,o){var l=r._reactRootContainer;if(l){var a=l;if(typeof o=="function"){var d=o;o=function(){var f=Pi(a);d.call(f)}}Ni(t,a,e,o)}else a=Gu(r,t,e,o,n);return Pi(a)}gs=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=Vr(t.pendingLanes);r!==0&&(no(t,r|1),qe(t,Re()),(ce&6)===0&&(Br=Re()+500,Ht()))}break;case 13:dr(function(){var n=Tt(e,1);if(n!==null){var o=Ye();yt(n,e,1,o)}}),Nl(e,1)}},io=function(e){if(e.tag===13){var t=Tt(e,134217728);if(t!==null){var r=Ye();yt(t,e,134217728,r)}Nl(e,134217728)}},hs=function(e){if(e.tag===13){var t=Xt(e),r=Tt(e,t);if(r!==null){var n=Ye();yt(r,e,t,n)}Nl(e,t)}},ys=function(){return ge},xs=function(e,t){var r=ge;try{return ge=e,t()}finally{ge=r}},Ki=function(e,t,r){switch(t){case"input":if(Hi(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var o=Zn(n);if(!o)throw Error(u(90));Hl(n),Hi(n,o)}}}break;case"textarea":Ql(e,r);break;case"select":t=r.value,t!=null&&mr(e,!!r.multiple,t,!1)}},rs=Cl,ns=dr;var Vu={usingClientEntryPoint:!1,Events:[cn,jr,Zn,es,ts,Cl]},jn={findFiberByHostInstance:tr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Yu={bundleType:jn.bundleType,version:jn.version,rendererPackageName:jn.rendererPackageName,rendererConfig:jn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:re.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ss(e),e===null?null:e.stateNode},findFiberByHostInstance:jn.findFiberByHostInstance||Uu,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Bi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Bi.isDisabled&&Bi.supportsFiber)try{Dn=Bi.inject(Yu),xt=Bi}catch{}}return Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vu,Je.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Dl(t))throw Error(u(200));return Hu(e,t,null,r)},Je.createRoot=function(e,t){if(!Dl(e))throw Error(u(299));var r=!1,n="",o=Dd;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Ml(e,1,!1,null,null,r,!1,n,o),e[jt]=t.current,sn(e.nodeType===8?e.parentNode:e),new Pl(t)},Je.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=ss(t),e=e===null?null:e.stateNode,e},Je.flushSync=function(e){return dr(e)},Je.hydrate=function(e,t,r){if(!Wi(t))throw Error(u(200));return Li(null,e,t,!0,r)},Je.hydrateRoot=function(e,t,r){if(!Dl(e))throw Error(u(405));var n=r!=null&&r.hydratedSources||null,o=!1,l="",a=Dd;if(r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(l=r.identifierPrefix),r.onRecoverableError!==void 0&&(a=r.onRecoverableError)),t=Nd(t,null,e,1,r??null,o,!1,l,a),e[jt]=t.current,sn(e),n)for(e=0;e<n.length;e++)r=n[e],o=r._getVersion,o=o(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,o]:t.mutableSourceEagerHydrationData.push(r,o);return new Di(t)},Je.render=function(e,t,r){if(!Wi(t))throw Error(u(200));return Li(null,e,t,!1,r)},Je.unmountComponentAtNode=function(e){if(!Wi(e))throw Error(u(40));return e._reactRootContainer?(dr(function(){Li(null,null,e,!1,function(){e._reactRootContainer=null,e[jt]=null})}),!0):!1},Je.unstable_batchedUpdates=Cl,Je.unstable_renderSubtreeIntoContainer=function(e,t,r,n){if(!Wi(r))throw Error(u(200));if(e==null||e._reactInternals===void 0)throw Error(u(38));return Li(e,t,r,!1,n)},Je.version="18.3.1-next-f1338f8080-20240426",Je}var Ud;function tp(){if(Ud)return Bl.exports;Ud=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(j){console.error(j)}}return c(),Bl.exports=ep(),Bl.exports}var Gd;function rp(){if(Gd)return _i;Gd=1;var c=tp();return _i.createRoot=c.createRoot,_i.hydrateRoot=c.hydrateRoot,_i}var np=rp();const ip=Qd(np),op=` @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap');

html {
    scroll-behavior: smooth;
}

:root {
    --bg: #050b12;
    --surface: #081420;
    --card: #0c1926;
    --card-elevated: #112030;
    --border: #14303e;
    --border-bright: #1e4050;
    --green: #5ec4d4;
    --green-dim: #3ba8c418;
    --green-glow: #3ba8c430;
    --lime: #4ecdc4;
    --text: #e8f4f8;
    --text-secondary: #b8d8e4;
    --muted: #6a9baa;
    --accent: #7ed8d0;
    --amber: #fbbf24;
    --red: #f87171;
    --blue: #5ec4d4;
    --radius-sm: 8px;
    --radius-md: 14px;
    --radius-lg: 20px;
    --radius-xl: 28px;
    --shadow-card: 0 4px 24px rgba(0,0,0,.35), 0 0 0 1px rgba(30,41,69,.5);
    --shadow-card-hover: 0 16px 56px rgba(0,0,0,.55), 0 0 0 1px rgba(59,168,196,.2);
    --shadow-glow: 0 0 40px rgba(94,196,212,.12);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
}

/* === AURORA ANIMATION BACKGROUND === */
body::after {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: -3;
    background: radial-gradient(ellipse at 50% 0%, #163040 0%, #050b12 70%);
}

.aurora-bg {
    position: fixed;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: repeating-linear-gradient(
        45deg,
        transparent 0%,
        transparent 10%,
        rgba(94, 196, 212, 0.12) 15%,
        transparent 20%,
        transparent 40%,
        rgba(78, 205, 196, 0.15) 45%,
        transparent 50%
    );
    filter: blur(50px);
    animation: auroraShift 20s linear infinite;
    mix-blend-mode: screen;
    z-index: -2;
    pointer-events: none;
}

.aurora-glow {
    position: fixed;
    inset: 0;
    background: 
        radial-gradient(ellipse at 50% -20%, rgba(78, 205, 196, 0.3) 0%, transparent 60%),
        radial-gradient(ellipse at 20% 40%, rgba(94, 196, 212, 0.2) 0%, transparent 50%),
        radial-gradient(ellipse at 80% 30%, rgba(92, 196, 184, 0.25) 0%, transparent 50%);
    animation: auroraBreathe 12s ease-in-out infinite alternate;
    z-index: -2;
    pointer-events: none;
}

.mountain-silhouette {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100vw;
    height: 35vh;
    background: url('data:image/svg+xml;utf8,<svg preserveAspectRatio="none" viewBox="0 0 1200 400" xmlns="http://www.w3.org/2000/svg"><path d="M0 400L0 250L12 254L38 238L65 241L120 180L160 215L178 200L194 220L250 280L320 160L350 178L450 100L480 144L520 120L650 300L710 240L730 258L850 150L890 200L930 188L1000 280L1080 200L1120 220L1200 120L1200 400Z" fill="%23050b12"/></svg>') no-repeat bottom center;
    background-size: 100% 100%;
    z-index: -1;
    pointer-events: none;
    opacity: 1;
}

@keyframes auroraShift {
    0% { transform: rotate(0deg) translate(0, 0); }
    50% { transform: rotate(3deg) translate(-2%, 2%); }
    100% { transform: rotate(0deg) translate(0, 0); }
}

@keyframes auroraBreathe {
    0% { opacity: 0.6; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.03); }
    100% { opacity: 0.8; transform: scale(1); }
}

body::before {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9999;
    opacity: .18;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.035'/%3E%3C/svg%3E");
}

@keyframes pulse-orb {

    0%,
    100% {
        transform: translateX(-50%) scale(1);
        opacity: .7
    }

    50% {
        transform: translateX(-50%) scale(1.15);
        opacity: 1
    }
}

@keyframes blink {

    0%,
    100% {
        opacity: 1
    }

    50% {
        opacity: .2
    }
}

@keyframes cyber-scan {
    0% {
        transform: translateX(-130%) skewX(-18deg);
        opacity: 0;
    }

    4% {
        opacity: 1;
    }

    38% {
        transform: translateX(340%) skewX(-18deg);
        opacity: .6;
    }

    39%,
    100% {
        transform: translateX(340%) skewX(-18deg);
        opacity: 0;
    }
}

@keyframes fadeSlideUp {
    from {
        opacity: 0;
        transform: translateY(20px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

@keyframes spin {
    from {
        transform: rotate(0deg)
    }

    to {
        transform: rotate(360deg)
    }
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(16px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

@keyframes toastIn {
    from {
        transform: translateY(80px);
        opacity: 0
    }

    to {
        transform: translateY(0);
        opacity: 1
    }
}

@keyframes toastOut {
    from {
        transform: translateY(0);
        opacity: 1
    }

    to {
        transform: translateY(80px);
        opacity: 0
    }
}

@keyframes tickerScroll {
    0% {
        transform: translateX(0)
    }

    100% {
        transform: translateX(-50%)
    }
}

@keyframes modalIn {
    from {
        opacity: 0;
        transform: scale(.95) translateY(12px)
    }

    to {
        opacity: 1;
        transform: scale(1) translateY(0)
    }
}

@keyframes heartPop {
    0% {
        transform: scale(1)
    }

    40% {
        transform: scale(1.4)
    }

    70% {
        transform: scale(.85)
    }

    100% {
        transform: scale(1)
    }
}

@keyframes shimmerBadge {
    0% {
        transform: translateX(-130%) skewX(-18deg);
        opacity: 0;
    }

    4% {
        opacity: 1;
    }

    38% {
        transform: translateX(340%) skewX(-18deg);
        opacity: .6;
    }

    39%,
    100% {
        transform: translateX(340%) skewX(-18deg);
        opacity: 0;
    }
}

@keyframes confettiFall {
    0% {
        transform: translateY(-20px) rotate(0deg);
        opacity: 1;
    }

    100% {
        transform: translateY(100vh) rotate(720deg);
        opacity: 0;
    }
}

@keyframes milestoneUnlock {
    0% {
        transform: scale(.85);
        opacity: 0;
    }

    60% {
        transform: scale(1.06);
        opacity: 1;
    }

    100% {
        transform: scale(1);
        opacity: 1;
    }
}

@keyframes progressFill {
    from {
        width: 0%
    }
}

@keyframes scorePop {
    0% {
        transform: scale(0.5);
        opacity: 0;
    }

    70% {
        transform: scale(1.12);
    }

    100% {
        transform: scale(1);
        opacity: 1;
    }
}

@keyframes tierGlow {

    0%,
    100% {
        box-shadow: 0 0 18px rgba(148, 163, 184, .15);
    }

    50% {
        box-shadow: 0 0 40px rgba(148, 163, 184, .45);
    }
}

@keyframes tierGlowGold {

    0%,
    100% {
        box-shadow: 0 0 18px rgba(251, 191, 36, .15);
    }

    50% {
        box-shadow: 0 0 45px rgba(251, 191, 36, .5);
    }
}

.hero-orb {
    position: absolute;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, #3ba8c411 0%, transparent 70%);
    top: 10%;
    left: 50%;
    transform: translateX(-50%);
    animation: pulse-orb 6s ease-in-out infinite;
}

.hero-badge {
    position: relative;
    overflow: hidden;
}

.hero-badge::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 40%;
    height: 100%;
    background: linear-gradient(105deg, transparent 20%, rgba(147, 197, 253, 0.45) 50%, transparent 80%);
    animation: shimmerBadge 5s ease-in-out infinite;
    pointer-events: none;
    border-radius: 100px;
}

.cert-bg::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(ellipse at center, #3ba8c408 0%, transparent 60%);
    animation: spin 20s linear infinite;
    pointer-events: none;
}

.reveal {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity .7s ease, transform .7s ease;
}

.reveal.visible {
    opacity: 1;
    transform: translateY(0);
}

.step-card:hover .step-num {
    color: var(--green-dim) !important;
}

.item-card-wrap:hover {
    border-color: #3ba8c450 !important;
    transform: translateY(-6px) scale(1.01) !important;
    box-shadow: 0 20px 60px rgba(0,0,0,.6), 0 0 0 1px rgba(59,168,196,.25), 0 0 30px rgba(94,196,212,.08) !important;
}

.sdg-goal-row:hover {
    border-color: #3ba8c444 !important;
}

.kpi-card-wrap:hover {
    border-color: #3ba8c433 !important;
}

.verify-row:hover {
    background: #101e2c !important;
}

.cert-card-wrap:hover {
    box-shadow: 0 8px 30px #3ba8c418 !important;
    transform: translateY(-2px) !important;
}

.profile-tab-btn {
    background: none;
    border: none;
    border-bottom: 2px solid transparent;
    font-family: 'DM Sans', sans-serif;
    font-size: .875rem;
    font-weight: 600;
    color: var(--muted);
    padding: .85rem 1.5rem;
    cursor: pointer;
    transition: all .2s;
}

.profile-tab-btn.active {
    color: var(--green);
    border-bottom-color: var(--green);
}

.filter-chip-btn {
    padding: .5rem 1rem;
    border-radius: 100px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--muted);
    font-size: .8rem;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all .2s;
    white-space: nowrap;
}

.filter-chip-btn.active {
    background: var(--green-dim);
    border-color: #3ba8c455;
    color: var(--green);
    font-weight: 600;
}

.filter-chip-btn:hover:not(.active) {
    border-color: #3ba8c433;
    color: var(--text);
}

.upload-zone-wrap:hover {
    border-color: var(--green) !important;
    background: var(--green-dim) !important;
}

input:focus,
select:focus,
textarea:focus {
    border-color: var(--green) !important;
    outline: none;
}

input::placeholder {
    color: var(--muted);
    opacity: .5;
}

.save-btn-anim {
    animation: heartPop .35s ease both;
}

.modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(4, 6, 14, .92);
    backdrop-filter: blur(20px) saturate(1.2);
    z-index: 200;
    display: grid;
    place-items: center;
    padding: 1rem;
    overflow-y: auto;
}

.modal-box {
    animation: modalIn .32s cubic-bezier(.34, 1.2, .64, 1) both;
    box-shadow: 0 32px 80px rgba(0,0,0,.7), 0 0 0 1px rgba(30,41,69,.6), 0 0 60px rgba(94,196,212,.06) !important;
}

.ticker-track {
    display: flex;
    white-space: nowrap;
    animation: tickerScroll 28s linear infinite;
}

.ticker-track:hover {
    animation-play-state: paused;
}

::-webkit-scrollbar {
    width: 7px;
}

::-webkit-scrollbar-track {
    background: var(--bg);
}

::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, var(--border), var(--border-bright));
    border-radius: 10px;
    border: 1px solid var(--bg);
}

::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, var(--border-bright), var(--green));
}

.sort-select {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: .48rem .85rem;
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: .82rem;
    cursor: pointer;
}

.sort-select:focus {
    border-color: var(--green);
    outline: none;
}

.range-slider {
    -webkit-appearance: none;
    width: 100%;
    height: 4px;
    border-radius: 2px;
    background: var(--border);
    outline: none;
}

.range-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--green);
    cursor: pointer;
    border: 2px solid var(--bg);
}

.star-btn {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.25rem;
    padding: .1rem;
    transition: transform .15s;
    line-height: 1;
}

.star-btn:hover {
    transform: scale(1.2);
}

/* ==========================================
     VISUAL GRAPHICS & ANIMATION LAYER
  ========================================== */

/* Particle dot grid */
@keyframes particleDrift {
    0% {
        transform: translate(0, 0) scale(1);
        opacity: .4;
    }

    33% {
        transform: translate(8px, -12px) scale(1.3);
        opacity: .8;
    }

    66% {
        transform: translate(-6px, 6px) scale(.8);
        opacity: .3;
    }

    100% {
        transform: translate(0, 0) scale(1);
        opacity: .4;
    }
}

@keyframes orbFloat {

    0%,
    100% {
        transform: translateX(-50%) translateY(0) scale(1);
        opacity: .7;
    }

    30% {
        transform: translateX(-48%) translateY(-30px) scale(1.08);
        opacity: .9;
    }

    70% {
        transform: translateX(-52%) translateY(20px) scale(.95);
        opacity: .6;
    }
}

@keyframes orbFloat2 {

    0%,
    100% {
        transform: translate(0, 0) scale(1);
        opacity: .35;
    }

    40% {
        transform: translate(-40px, 30px) scale(1.15);
        opacity: .55;
    }

    80% {
        transform: translate(30px, -20px) scale(.9);
        opacity: .25;
    }
}

@keyframes gridLineScan {
    0% {
        background-position: 0 0;
    }

    100% {
        background-position: 0 60px;
    }
}

@keyframes hexRotate {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

@keyframes hexRotateReverse {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(-360deg);
    }
}

@keyframes glowPulse {

    0%,
    100% {
        opacity: .18;
        transform: scale(1);
    }

    50% {
        opacity: .45;
        transform: scale(1.12);
    }
}

@keyframes scanLine {
    0% {
        transform: translateY(-100%);
        opacity: 0;
    }

    5% {
        opacity: .6;
    }

    95% {
        opacity: .4;
    }

    100% {
        transform: translateY(100vh);
        opacity: 0;
    }
}

@keyframes cornerBracketIn {
    from {
        opacity: 0;
        transform: scale(.85);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes neonFlicker {

    0%,
    100% {
        opacity: 1;
    }

    92% {
        opacity: 1;
    }

    93% {
        opacity: .4;
    }

    94% {
        opacity: 1;
    }

    96% {
        opacity: .6;
    }

    97% {
        opacity: 1;
    }
}

@keyframes statsGlow {

    0%,
    100% {
        box-shadow: inset 0 0 0 transparent;
    }

    50% {
        box-shadow: inset 0 -2px 20px rgba(94, 196, 212, .08);
    }
}

@keyframes cardShimmer {
    0% {
        transform: translateX(-100%) skewX(-15deg);
    }

    100% {
        transform: translateX(300%) skewX(-15deg);
    }
}

@keyframes dotGrid {

    0%,
    100% {
        opacity: .25;
    }

    50% {
        opacity: .5;
    }
}

@keyframes ringExpand {
    0% {
        transform: scale(.6);
        opacity: .8;
    }

    100% {
        transform: scale(2.5);
        opacity: 0;
    }
}

@keyframes floatGeo {

    0%,
    100% {
        transform: translateY(0) rotate(0deg);
        opacity: .12;
    }

    33% {
        transform: translateY(-18px) rotate(60deg);
        opacity: .22;
    }

    66% {
        transform: translateY(10px) rotate(120deg);
        opacity: .08;
    }
}

@keyframes typewriterBlink {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: 0;
    }
}

@keyframes lineGrow {
    from {
        width: 0;
        opacity: 0;
    }

    to {
        width: 100%;
        opacity: 1;
    }
}

@keyframes badgeSlide {
    from {
        opacity: 0;
        transform: translateY(-12px) scale(.9);
    }

    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

@keyframes heroTextReveal {
    from {
        opacity: 0;
        transform: translateY(32px) skewY(2deg);
    }

    to {
        opacity: 1;
        transform: translateY(0) skewY(0deg);
    }
}

@keyframes statsCounterGlow {

    0%,
    100% {
        text-shadow: none;
    }

    50% {
        text-shadow: 0 0 24px rgba(94, 196, 212, .5);
    }
}

/* Background dot grid pattern */
.bg-dot-grid {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    background-image: radial-gradient(circle, rgba(94, 196, 212, .18) 1px, transparent 1px);
    background-size: 40px 40px;
    animation: dotGrid 4s ease-in-out infinite;
    mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
}

/* Animated scan line overlay */
.scan-line {
    position: absolute;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(94, 196, 212, .25), rgba(78, 205, 196, .3), rgba(94, 196, 212, .25), transparent);
    animation: scanLine 8s linear infinite;
    pointer-events: none;
    z-index: 1;
}

/* Floating geometric shapes */
.geo-shape {
    position: absolute;
    pointer-events: none;
    z-index: 0;
    border: 1px solid rgba(94, 196, 212, .15);
    animation: floatGeo 8s ease-in-out infinite;
}

/* Hero specific enhancements */
.hero-orb {
    position: absolute;
    width: 640px;
    height: 640px;
    border-radius: 50%;
    background: radial-gradient(circle, #3ba8c418 0%, #4ecdc408 40%, transparent 70%);
    top: 5%;
    left: 50%;
    animation: orbFloat 8s ease-in-out infinite;
    pointer-events: none;
    z-index: 0;
}

.hero-orb-2 {
    position: absolute;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, #4ecdc414 0%, transparent 70%);
    bottom: 10%;
    right: 5%;
    animation: orbFloat2 11s ease-in-out infinite;
    pointer-events: none;
    z-index: 0;
}

/* Corner bracket decorations */
.corner-bracket {
    position: absolute;
    width: 24px;
    height: 24px;
    animation: cornerBracketIn .6s ease both;
    pointer-events: none;
}

.corner-bracket::before,
.corner-bracket::after {
    content: '';
    position: absolute;
    background: var(--green);
    opacity: .6;
}

.corner-tl::before {
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
}

.corner-tl::after {
    top: 0;
    left: 0;
    width: 2px;
    height: 100%;
}

.corner-tr::before {
    top: 0;
    right: 0;
    width: 100%;
    height: 2px;
}

.corner-tr::after {
    top: 0;
    right: 0;
    width: 2px;
    height: 100%;
}

.corner-bl::before {
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
}

.corner-bl::after {
    bottom: 0;
    left: 0;
    width: 2px;
    height: 100%;
}

.corner-br::before {
    bottom: 0;
    right: 0;
    width: 100%;
    height: 2px;
}

.corner-br::after {
    bottom: 0;
    right: 0;
    width: 2px;
    height: 100%;
}

/* Card shimmer on hover */
.shimmer-card {
    position: relative;
    overflow: hidden;
}

.shimmer-card::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(105deg, transparent 30%, rgba(255, 255, 255, .04) 50%, transparent 70%);
    transition: none;
    pointer-events: none;
}

.shimmer-card:hover::after {
    animation: cardShimmer .7s ease both;
}

/* Neon text glow */
.neon-text {
    animation: neonFlicker 6s ease-in-out infinite;
}

/* Stats bar glow */
.stats-cell-hover {
    transition: all .3s ease;
    cursor: default;
}

.stats-cell-hover:hover {
    background: rgba(94, 196, 212, .04) !important;
    animation: statsGlow .5s ease !important;
}

/* Section divider glow line */
.section-glow-divider {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(94, 196, 212, .4), rgba(78, 205, 196, .5), rgba(94, 196, 212, .4), transparent);
    animation: glowLine 3s ease-in-out infinite;
    margin: 0;
}

/* Ping ring animation for live indicators */
.ping-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid var(--green);
    animation: ringExpand 2s ease-out infinite;
}

/* Hero stats counter glow */
.stat-num-glow {
    animation: statsCounterGlow 3s ease-in-out infinite;
}

/* Section reveal with clip */
@keyframes clipReveal {
    from {
        clip-path: inset(0 100% 0 0);
        opacity: .5;
    }

    to {
        clip-path: inset(0 0% 0 0);
        opacity: 1;
    }
}

.section-tag-line::after {
    content: '';
    display: block;
    height: 1px;
    margin-top: .4rem;
    background: linear-gradient(90deg, var(--green), transparent);
    animation: lineGrow .8s ease both;
}

@keyframes navSlideDown {
    from {
        opacity: 0;
        transform: translateY(-8px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

@keyframes navLinkIn {
    from {
        opacity: 0;
        transform: translateY(-4px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

@keyframes dotPulse {

    0%,
    100% {
        transform: scale(1);
        opacity: 1
    }

    50% {
        transform: scale(1.6);
        opacity: .5
    }
}

@keyframes logoSpin {
    from {
        transform: rotate(0deg)
    }

    to {
        transform: rotate(360deg)
    }
}

@keyframes navUnderline {
    from {
        width: 0%;
        left: 50%
    }

    to {
        width: 100%;
        left: 0%
    }
}

@keyframes pageEnter {
    from {
        opacity: 0;
        transform: translateY(14px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

@keyframes cardHoverIn {
    from {
        transform: translateY(0) scale(1)
    }

    to {
        transform: translateY(-6px) scale(1.01)
    }
}

@keyframes btnPulse {

    0%,
    100% {
        box-shadow: 0 0 0 0 rgba(94, 196, 212, .4)
    }

    50% {
        box-shadow: 0 0 0 8px rgba(94, 196, 212, 0)
    }
}

@keyframes glowLine {

    0%,
    100% {
        opacity: .3
    }

    50% {
        opacity: 1
    }
}

@keyframes floatY {

    0%,
    100% {
        transform: translateY(0)
    }

    50% {
        transform: translateY(-6px)
    }
}

@keyframes navIndicator {
    from {
        transform: scaleX(0)
    }

    to {
        transform: scaleX(1)
    }
}

@keyframes ripple {
    from {
        transform: scale(0);
        opacity: .5
    }

    to {
        transform: scale(4);
        opacity: 0
    }
}

@keyframes avatarGlow {

    0%,
    100% {
        box-shadow: 0 0 0 0 rgba(94, 196, 212, .3)
    }

    50% {
        box-shadow: 0 0 0 6px rgba(94, 196, 212, .08)
    }
}

.nav-wrap {
    animation: navSlideDown .4s cubic-bezier(.34, 1.2, .64, 1) both;
}

.nav-link {
    position: relative;
    text-decoration: none;
    cursor: pointer;
    font-size: .875rem;
    font-weight: 500;
    padding: .4rem .1rem;
    transition: color .2s ease;
}

.nav-link::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0%;
    height: 2px;
    background: var(--green);
    border-radius: 100px;
    transition: width .25s cubic-bezier(.4, 0, .2, 1);
}

.nav-link:hover::after,
.nav-link.active::after {
    width: 100%;
}

.nav-link.active {
    color: var(--green) !important;
    font-weight: 600 !important;
}

.nav-link:hover {
    color: var(--text) !important;
}

.nav-logo-icon {
    transition: transform .4s cubic-bezier(.34, 1.56, .64, 1);
}

.nav-logo-icon:hover {
    transform: rotate(180deg) scale(1.1);
}

.nav-cta-btn {
    position: relative;
    overflow: hidden;
    transition: transform .2s ease, box-shadow .2s ease !important;
}

.nav-cta-btn:hover {
    transform: translateY(-1px) !important;
    box-shadow: 0 4px 20px rgba(94, 196, 212, .35) !important;
    animation: btnPulse .6s ease !important;
}

.nav-avatar {
    transition: all .2s ease;
    animation: avatarGlow 3s ease-in-out infinite;
}

.nav-avatar:hover {
    transform: scale(1.05) !important;
}

.nav-wishlist-btn {
    transition: all .2s ease !important;
}

.nav-wishlist-btn:hover {
    transform: scale(1.08) translateY(-1px) !important;
    border-color: var(--green) !important;
    color: var(--text) !important;
}

/* -- SITE-WIDE INTERACTION ANIMATIONS -- */
.page-section {
    animation: pageEnter .5s ease both;
}

.btn-primary-anim {
    transition: all .2s cubic-bezier(.34, 1.2, .64, 1) !important;
}

.btn-primary-anim:hover {
    transform: translateY(-2px) !important;
    box-shadow: 0 6px 24px rgba(94, 196, 212, .3) !important;
}

.btn-primary-anim:active {
    transform: translateY(0) scale(.97) !important;
}

.item-card-wrap {
    transition: transform .25s cubic-bezier(.34, 1.2, .64, 1), box-shadow .25s ease, border-color .25s ease !important;
}

.item-card-wrap:hover {
    transform: translateY(-6px) scale(1.015) !important;
    box-shadow: 0 16px 48px rgba(0, 0, 0, .5), 0 0 0 1px rgba(94, 196, 212, .2) !important;
    border-color: #3ba8c455 !important;
}

.cert-card-wrap {
    transition: transform .25s cubic-bezier(.34, 1.2, .64, 1), box-shadow .25s ease !important;
}

.cert-card-wrap:hover {
    transform: translateY(-4px) !important;
    box-shadow: 0 12px 40px rgba(94, 196, 212, .12) !important;
}

.step-card {
    transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease !important;
}

.step-card:hover {
    transform: translateY(-4px) !important;
    box-shadow: 0 12px 30px rgba(0, 0, 0, .4) !important;
    border-color: #3ba8c444 !important;
}

.float-card {
    animation: floatY 4s ease-in-out infinite;
}

.float-card:nth-child(2) {
    animation-delay: 1.3s;
}

.float-card:nth-child(3) {
    animation-delay: 2.6s;
}

/* Hamburger bar animation */
.hamburger-bar {
    display: block;
    width: 20px;
    height: 2px;
    border-radius: 2px;
    transition: all .3s cubic-bezier(.4, 0, .2, 1);
}

.hamburger-open .bar1 {
    transform: translateY(7px) rotate(45deg);
}

.hamburger-open .bar2 {
    opacity: 0;
    transform: scaleX(0);
}

.hamburger-open .bar3 {
    transform: translateY(-7px) rotate(-45deg);
}

/* Mobile menu */
@keyframes mobileMenuIn {
    from {
        opacity: 0;
        transform: translateY(-8px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

.mobile-menu-link {
    transition: all .15s ease;
    border-left: 2px solid transparent !important;
}

.mobile-menu-link:hover {
    padding-left: 1.5rem !important;
    border-left-color: var(--green) !important;
    color: var(--text) !important;
    background: var(--surface) !important;
}

/* Glowing bottom accent on nav */
.nav-glow-line {
    animation: glowLine 3s ease-in-out infinite;
}

/* ==========================================
     SECTION GRAPHIC ENHANCEMENTS
  ========================================== */
@keyframes stepNumPop {
    0% {
        transform: scale(.8);
        opacity: 0
    }

    70% {
        transform: scale(1.1)
    }

    100% {
        transform: scale(1);
        opacity: 1
    }
}

@keyframes sdgPing {

    0%,
    100% {
        box-shadow: 0 0 0 0 rgba(94, 196, 212, .35)
    }

    50% {
        box-shadow: 0 0 0 12px rgba(94, 196, 212, 0)
    }
}

@keyframes borderGlow {

    0%,
    100% {
        border-color: #3ba8c433
    }

    50% {
        border-color: #3ba8c488
    }
}

@keyframes certFloat {

    0%,
    100% {
        transform: translateY(0) rotate(-.4deg)
    }

    50% {
        transform: translateY(-10px) rotate(.4deg)
    }
}

@keyframes gridPulse {

    0%,
    100% {
        opacity: .04
    }

    50% {
        opacity: .10
    }
}

@keyframes shimmerMove {
    0% {
        background-position: -200% 0
    }

    100% {
        background-position: 200% 0
    }
}

@keyframes iconBounce {

    0%,
    100% {
        transform: translateY(0)
    }

    40% {
        transform: translateY(-5px)
    }

    70% {
        transform: translateY(-2px)
    }
}

.grid-bg {
    background-image:
        linear-gradient(rgba(94, 196, 212, .055) 1px, transparent 1px),
        linear-gradient(90deg, rgba(94, 196, 212, .055) 1px, transparent 1px);
    background-size: 56px 56px;
    animation: gridPulse 7s ease-in-out infinite;
}

.step-card-inner {
    position: relative;
    overflow: hidden;
}

.step-card-inner::before {
    content: '';
    position: absolute;
    top: -40px;
    right: -40px;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(94, 196, 212, .07) 0%, transparent 70%);
    transition: transform .5s ease, opacity .5s ease;
    opacity: .6;
}

.step-card:hover .step-card-inner::before {
    transform: scale(2.2);
    opacity: 1;
}

.sdg-goal-row {
    transition: all .3s cubic-bezier(.34, 1.2, .64, 1) !important;
    position: relative;
    overflow: hidden;
}

.sdg-goal-row::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg, var(--green), var(--lime));
    transform: scaleY(0);
    transform-origin: bottom;
    transition: transform .35s ease;
}

.sdg-goal-row:hover::after {
    transform: scaleY(1);
}

.sdg-goal-row:hover {
    transform: translateX(5px) !important;
    border-color: #3ba8c466 !important;
}

.sdg-icon-box {
    animation: sdgPing 4s ease-in-out infinite;
}

.cert-preview-card {
    animation: certFloat 6s ease-in-out infinite;
}

.cert-preview-card:hover {
    animation-play-state: paused;
}

.item-card-wrap {
    transition: transform .3s cubic-bezier(.34, 1.2, .64, 1), box-shadow .3s ease, border-color .3s ease !important;
    position: relative;
}

.item-card-wrap::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 14px;
    z-index: 0;
    background: linear-gradient(135deg, rgba(94, 196, 212, .04) 0%, transparent 55%);
    opacity: 0;
    transition: opacity .3s ease;
    pointer-events: none;
}

.item-card-wrap:hover::before {
    opacity: 1;
}

.cert-glow-border {
    animation: borderGlow 3s ease-in-out infinite;
}

.step-icon-bounce:hover {
    animation: iconBounce .5s ease both;
    display: inline-block;
}

.shimmer-text {
    background: linear-gradient(90deg, var(--text) 0%, var(--green) 40%, var(--text) 60%, var(--text) 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmerMove 4s linear infinite;
}

@media(max-width:900px) {
    .col-4 {
        grid-template-columns: 1fr 1fr !important
    }

    .col-3 {
        grid-template-columns: 1fr 1fr !important
    }

    .col-2-wide {
        grid-template-columns: 1fr !important
    }

    .donate-two-col {
        grid-template-columns: 1fr !important
    }

    .admin-two-col {
        grid-template-columns: 1fr !important
    }

    .profile-header {
        grid-template-columns: auto 1fr !important;
        gap: 1rem !important
    }

    .profile-stats {
        display: flex !important;
        gap: 1.5rem !important;
        flex-wrap: wrap !important;
        grid-column: 1/-1 !important
    }

    .sdg-grid {
        grid-template-columns: 1fr !important;
        gap: 2rem !important
    }

    .filter-panel {
        grid-template-columns: 1fr 1fr !important
    }
}

/* -- Nav responsive -- */
@media(max-width:820px) {
    .nav-desktop {
        display: none !important
    }

    .nav-mobile {
        display: flex !important
    }

    .nav-brand-ext {
        display: none !important
    }
}

@media(min-width:821px) and (max-width:1060px) {
    .nav-link {
        padding: .4rem .6rem !important;
        font-size: .82rem !important;
    }
}

@media(max-width:640px) {
    .col-4 {
        grid-template-columns: 1fr !important
    }

    .col-3 {
        grid-template-columns: 1fr !important
    }

    .col-2 {
        grid-template-columns: 1fr !important
    }

    .col-2-wide {
        grid-template-columns: 1fr !important
    }

    .donate-two-col {
        grid-template-columns: 1fr !important
    }

    .admin-two-col {
        grid-template-columns: 1fr !important
    }

    .sdg-grid {
        grid-template-columns: 1fr !important;
        gap: 1.5rem !important
    }

    .hide-mobile {
        display: none !important
    }

    .hero-section {
        padding: 6rem 1.25rem 3rem !important;
        min-height: auto !important
    }

    .hero-title {
        font-size: clamp(2.2rem, 10vw, 3.5rem) !important
    }

    .hero-btns {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: .75rem !important
    }

    .hero-btns button,
    .hero-btns a {
        width: 100% !important;
        justify-content: center !important
    }

    .stats-grid {
        grid-template-columns: repeat(2, 1fr) !important
    }

    .stats-grid>div {
        border-right: none !important;
        border-bottom: 1px solid var(--border) !important
    }

    .stats-grid>div:nth-child(odd) {
        border-right: 1px solid var(--border) !important
    }

    .stats-grid>div:nth-child(3),
    .stats-grid>div:nth-child(4) {
        border-bottom: none !important
    }

    .section-pad {
        padding: 3.5rem 1.25rem !important
    }

    .section-title {
        font-size: clamp(1.6rem, 7vw, 2.2rem) !important
    }

    .hiw-grid {
        grid-template-columns: 1fr 1fr !important
    }

    .cert-preview {
        padding: 1.5rem !important
    }

    .donate-form-pad {
        padding: 1.5rem !important
    }

    .filter-bar {
        flex-wrap: wrap !important;
        gap: .5rem !important
    }

    .filter-bar input {
        min-width: 100% !important;
        order: -1 !important
    }

    .filter-panel {
        grid-template-columns: 1fr !important
    }

    .profile-header {
        grid-template-columns: 1fr !important;
        text-align: center !important
    }

    .profile-avatar {
        margin: 0 auto !important
    }

    .profile-stats {
        justify-content: center !important
    }

    .profile-tabs {
        overflow-x: auto !important;
        white-space: nowrap !important
    }

    .cert-card {
        flex-direction: column !important;
        gap: .75rem !important
    }

    .milestone-row {
        grid-template-columns: 100px 1fr !important;
        gap: .5rem !important;
        font-size: .78rem !important
    }

    .milestone-header {
        display: none !important
    }

    .milestone-desktop-row {
        display: none !important
    }

    .milestone-mobile-card {
        display: flex !important
    }

    .kpi-grid {
        grid-template-columns: 1fr 1fr !important
    }

    .verify-row-inner {
        grid-template-columns: auto 1fr !important
    }

    .verify-row-btn {
        flex-direction: column !important
    }

    .form-grid {
        grid-template-columns: 1fr !important
    }

    .hub-grid {
        grid-template-columns: 1fr !important
    }

    .roles-grid {
        grid-template-columns: 1fr !important
    }

    .steps-grid {
        grid-template-columns: 1fr !important
    }

    .hiw-cta {
        flex-direction: column !important;
        align-items: stretch !important
    }

    .hiw-cta button {
        width: 100% !important;
        justify-content: center !important
    }

    footer.site-footer .footer-top {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: .75rem !important;
        padding: 1.5rem 1.25rem !important
    }

    .footer-bottom-row {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: .35rem !important;
        padding: 1rem 1.25rem !important
    }

    .footer-bottom-row>div:last-child {
        text-align: left !important
    }

    .modal-inner {
        padding: 1.5rem !important
    }

    .detail-grid {
        grid-template-columns: 1fr !important
    }
}

@media(max-width:400px) {
    .hiw-grid {
        grid-template-columns: 1fr !important
    }

    .kpi-grid {
        grid-template-columns: 1fr !important
    }
}

/* ==========================================
     PREMIUM DESIGN TOKENS
  ========================================== */

/* Glassmorphism utility */
.glass {
    background: rgba(15,23,42,.65) !important;
    backdrop-filter: blur(16px) saturate(1.3) !important;
    border: 1px solid rgba(30,41,69,.6) !important;
}

/* Enhanced focus states */
input:focus, select:focus, textarea:focus {
    border-color: var(--green) !important;
    outline: none;
    box-shadow: 0 0 0 3px rgba(94,196,212,.12), 0 0 20px rgba(94,196,212,.06) !important;
}

/* Premium gradient text */
.gradient-text {
    background: linear-gradient(135deg, #5ec4d4 0%, #4ecdc4 50%, #7ed8d0 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

/* Enhanced stat counter */
.stat-counter {
    background: linear-gradient(180deg, rgba(94,196,212,.08) 0%, transparent 100%);
    position: relative;
}

.stat-counter::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 20%;
    right: 20%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(94,196,212,.2), transparent);
}

/* Card inner glow */
.card-glow {
    position: relative;
    overflow: hidden;
}

.card-glow::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(94,196,212,.3), transparent);
    opacity: 0;
    transition: opacity .3s ease;
}

.card-glow:hover::before {
    opacity: 1;
}

/* Enhanced item card emoji area */
.item-emoji-area {
    background: linear-gradient(135deg, rgba(13,24,41,.9) 0%, rgba(6,13,26,.95) 100%) !important;
    position: relative;
    overflow: hidden;
}

.item-emoji-area::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 40%, rgba(94,196,212,.08) 0%, transparent 60%);
    pointer-events: none;
}

.item-emoji-area::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 40%;
    background: linear-gradient(180deg, transparent, rgba(15,23,41,.5));
    pointer-events: none;
}

/* Premium button glow on hover */
.btn-glow {
    position: relative;
    overflow: hidden;
}

.btn-glow::after {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: inherit;
    background: linear-gradient(135deg, rgba(94,196,212,.4), rgba(78,205,196,.4));
    z-index: -1;
    opacity: 0;
    filter: blur(12px);
    transition: opacity .3s ease;
}

.btn-glow:hover::after {
    opacity: 1;
}

/* Section separator with glow */
.section-separator {
    height: 1px;
    border: none;
    background: linear-gradient(90deg, transparent 5%, rgba(30,41,69,.8) 30%, rgba(94,196,212,.2) 50%, rgba(30,41,69,.8) 70%, transparent 95%);
}

/* Premium footer */
.premium-footer {
    background: linear-gradient(180deg, var(--surface) 0%, rgba(6,10,18,.98) 100%) !important;
    position: relative;
}

.premium-footer::before {
    content: '';
    position: absolute;
    top: 0;
    left: 10%;
    right: 10%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(94,196,212,.3), transparent);
}

/* Stats cell enhanced */
.stats-cell-hover {
    transition: all .3s ease;
    cursor: default;
    position: relative;
}

.stats-cell-hover::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(94,196,212,.04) 0%, transparent 60%);
    opacity: 0;
    transition: opacity .3s ease;
}

.stats-cell-hover:hover::before {
    opacity: 1;
}

/* Smooth scale on interactive elements */
::selection {
    background: rgba(94,196,212,.3);
    color: #e8f4f8;
}

/* ==========================================
     GLACIER THEME SPECIALS
  ========================================== */

/* Frost shimmer - subtle horizontal light sweep */
@keyframes frostShimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
}

/* Aurora gradient shift */
@keyframes auroraShift {
    0%, 100% {
        background-position: 0% 50%;
    }
    50% {
        background-position: 100% 50%;
    }
}

/* Glacier card with frosted glass border */
.glacier-card {
    background: rgba(12,25,38,.7) !important;
    backdrop-filter: blur(12px) saturate(1.2);
    border: 1px solid rgba(94,196,212,.12) !important;
    box-shadow: 0 4px 24px rgba(0,0,0,.3), inset 0 1px 0 rgba(94,196,212,.06);
}

.glacier-card:hover {
    border-color: rgba(94,196,212,.25) !important;
    box-shadow: 0 12px 48px rgba(0,0,0,.4), inset 0 1px 0 rgba(94,196,212,.1), 0 0 30px rgba(94,196,212,.05) !important;
}

/* Frosted divider */
.frost-divider {
    height: 1px;
    background: linear-gradient(90deg, transparent 5%, rgba(94,196,212,.15) 30%, rgba(78,205,196,.2) 50%, rgba(94,196,212,.15) 70%, transparent 95%);
}

/* Icy text glow */
.ice-glow {
    text-shadow: 0 0 20px rgba(94,196,212,.3), 0 0 40px rgba(78,205,196,.1);
}

/* Aurora border animation */
.aurora-border {
    border-image: linear-gradient(135deg, rgba(94,196,212,.3), rgba(78,205,196,.4), rgba(94,196,212,.3)) 1;
}

/* Glacier selection */
::selection {
    background: rgba(94,196,212,.3);
    color: #e8f4f8;
}

`,lp=[{id:1,emoji:"📚",cat:"Books",title:"Data Structures & Algorithms — Cormen CLRS",donor:"Priya Gogoi · CSE '23",dept:"CSE",cond:"Very Good",price:0,status:"Available",rating:4.8,reviews:12,tags:["algorithms","sem5","cse"],desc:"The gold-standard DSA textbook. 3rd edition, light annotations in first 3 chapters only. All pages intact. Perfect for CSE 3rd-4th year."},{id:2,emoji:"📗",cat:"Books",title:"Engineering Mathematics Vol. I & II",donor:"Ananya Das · ME '24",dept:"ME",cond:"Good",price:0,status:"Available",rating:4.5,reviews:8,tags:["maths","sem1","sem2"],desc:"Complete set of both volumes. Minor wear on cover, all content clear and readable."},{id:3,emoji:"📘",cat:"Books",title:"Signals & Systems — Oppenheim",donor:"Barasha Das · ETE '23",dept:"ETE",cond:"Good",price:0,status:"Available",rating:4.6,reviews:6,tags:["signals","ete","sem4"],desc:"Classic S&S textbook. 2nd edition. Some highlighting in chapters 3 and 5."},{id:4,emoji:"📙",cat:"Books",title:"Fluid Mechanics — R.K. Bansal",donor:"Subham Nath · ME '23",dept:"ME",cond:"Very Good",price:0,status:"Exchanged",rating:4.9,reviews:14,tags:["fluid","me","sem4"],desc:"Excellent condition. All practice problems solved in notebook (not in book)."},{id:5,emoji:"📒",cat:"Books",title:"Basic Electrical Engineering — D.C. Kulshreshtha",donor:"Dipankar Nath · EE '24",dept:"EE",cond:"Good",price:0,status:"Available",rating:4.3,reviews:5,tags:["electrical","sem2"],desc:"Solid textbook for first-year electrical fundamentals."},{id:6,emoji:"📓",cat:"Books",title:"Chemical Process Principles — Hougen & Watson",donor:"Rima Hazarika · Chemical '23",dept:"Chemical",cond:"Good",price:0,status:"Available",rating:4.4,reviews:4,tags:["chemical","sem5"],desc:"Complete with solved examples in margin. Good for exam prep."},{id:7,emoji:"📔",cat:"Books",title:"Theory of Machines — S.S. Rattan",donor:"Rajib Saikia · ME '24",dept:"ME",cond:"Very Good",price:0,status:"Available",rating:4.7,reviews:9,tags:["machines","me","sem5"],desc:"Near-mint condition. Used for one semester only."},{id:8,emoji:"📐",cat:"Drawing Instruments",title:"Drawing Instrument Box (Rotring)",donor:"Rohit Sharma · CSE '24",dept:"CSE",cond:"Good",price:80,status:"Available",rating:4.6,reviews:7,tags:["drawing","sem1"],desc:"Full Rotring set: compass, divider, ruling pen. All pieces present. Minor scuffs on case."},{id:9,emoji:"📏",cat:"Drawing Instruments",title:"Drafter + Set Square + T-Scale Bundle",donor:"Puja Roy · CE '24",dept:"CE",cond:"Good",price:120,status:"Available",rating:4.5,reviews:5,tags:["drafter","civil","sem1"],desc:"Complete drafting bundle. T-square has small crack at base (non-functional impact). Set squares and drafter in excellent shape."},{id:10,emoji:"🔺",cat:"Drawing Instruments",title:"Set Square Pair (30-60 & 45°)",donor:"Himanshu Borah · ETE '24",dept:"ETE",cond:"Excellent",price:40,status:"Available",rating:5,reviews:3,tags:["setsquare","drawing"],desc:"Essentially new. Used only for first-year drawing lab. Clear acrylic, no scratches."},{id:11,emoji:"📏",cat:"Drawing Instruments",title:"Compass & Divider Set",donor:"Mridusmita Kalita · CE '23",dept:"CE",cond:"Very Good",price:60,status:"Available",rating:4.8,reviews:6,tags:["compass","drawing"],desc:"Precision compass and divider set. Smooth action, holds setting well."},{id:12,emoji:"📏",cat:"Drawing Instruments",title:"Protractor + Scale + Drawing Clips Kit",donor:"Pronob Gogoi · ME '24",dept:"ME",cond:"Good",price:30,status:"Available",rating:4.2,reviews:4,tags:["protractor","drawing"],desc:"Basic drawing accessories bundle. All items functional."},{id:13,emoji:"🧥",cat:"Workshop Coat",title:"Workshop Coat — Size M",donor:"Sneha Kalita · CSE '23",dept:"CSE",cond:"Good",price:50,status:"Available",rating:4.4,reviews:5,tags:["workshop","coat"],desc:"Clean white workshop coat, size M. Washed twice. No stains. All buttons intact."},{id:14,emoji:"🧥",cat:"Workshop Coat",title:"Workshop Coat — Size L",donor:"Arjun Bora · ETE '24",dept:"ETE",cond:"Very Good",price:50,status:"Available",rating:4.7,reviews:4,tags:["workshop","coat"],desc:"Very good condition, size L. Barely worn — missed most workshops senior year."},{id:15,emoji:"🧥",cat:"Workshop Coat",title:"Workshop Coat — Size S",donor:"Barasha Das · Chemical '23",dept:"Chemical",cond:"Good",price:50,status:"Pending",rating:4.3,reviews:2,tags:["workshop","coat"],desc:"Pending MSSC verification."},{id:16,emoji:"🔢",cat:"Calculator",title:"Casio fx-991EX ClassWiz Scientific Calculator",donor:"Ankur Das · EE '24",dept:"EE",cond:"Excellent",price:200,status:"Available",rating:4.9,reviews:18,tags:["calculator","casio","fx991"],desc:"Top-of-line scientific calculator. Perfect working condition. All functions tested. Solar + battery powered. Original cover included."},{id:17,emoji:"🔢",cat:"Calculator",title:"Casio fx-82MS Scientific Calculator",donor:"Parishmita Bora · IPE '23",dept:"IPE",cond:"Good",price:120,status:"Available",rating:4.5,reviews:8,tags:["calculator","casio"],desc:"Reliable workhorse. Battery replaced recently. Good for all engineering exams."},{id:18,emoji:"💻",cat:"Laptops & Devices",title:"Laptop — Dell Inspiron 15 (i5, 8GB RAM)",donor:"Ratul Gogoi · CSE '22",dept:"CSE",cond:"Good",price:18e3,status:"Available",rating:4.2,reviews:3,tags:["laptop","dell","cse"],desc:"Good working condition. Battery holds ~3 hours. Windows 11 installed, clean install. Charger included."},{id:19,emoji:"📱",cat:"Laptops & Devices",title:"Android Phone — Redmi Note 11",donor:"Priya Gogoi · MCA '23",dept:"MCA",cond:"Good",price:6e3,status:"Pending",rating:4.1,reviews:2,tags:["phone","redmi"],desc:"6GB RAM, 64GB storage. Good condition, minor screen scratch."},{id:20,emoji:"📱",cat:"Laptops & Devices",title:"Tablet — Samsung Galaxy Tab A7",donor:"Himanshu Borah · ETE '24",dept:"ETE",cond:"Very Good",price:8500,status:"Available",rating:4.6,reviews:5,tags:["tablet","samsung"],desc:"Very good condition. Used mainly for reading and notes. Comes with original charger and basic case."}],sp={coordinator:{name:"Priyanuj Das",initials:"PD",dept:"CSE",year:"4th Year",roll:"21CSE042",email:"priyanuj@aec.ac.in",role:"coordinator",roleLabel:"MSSC Coordinator",donated:3,received:1,certs:4,totalExchanges:3},senior:{name:"Rohit Sharma",initials:"RS",dept:"CSE",year:"3rd Year",roll:"22CSE018",email:"rohit@aec.ac.in",role:"senior",roleLabel:"Senior Student",donated:2,received:0,certs:2,totalExchanges:2},junior:{name:"Ankur Gogoi",initials:"AG",dept:"CSE",year:"2nd Year",roll:"24CSE071",email:"ankur@aec.ac.in",role:"junior",roleLabel:"Junior Student",donated:0,received:3,certs:3,totalExchanges:3}},Xd={coordinator:[{id:"TXN-001",date:"12 Jan 2026",emoji:"📚",title:"Data Structures — Cormen CLRS",category:"Textbooks",condition:"Very Good",role:"donor",recipient:"Ankur Gogoi · CSE 2nd Year",rating:4.9},{id:"TXN-002",date:"08 Feb 2026",emoji:"🔬",title:"Digital Multimeter (UT-33C)",category:"Lab Equipment",condition:"Excellent",role:"donor",recipient:"Rima Bordoloi · ECE 1st Year",rating:4.7},{id:"TXN-003",date:"22 Nov 2025",emoji:"📐",title:"Drawing Instruments Set",category:"Tools",condition:"Good",role:"recipient",donor:"Rohit Sharma · CSE 4th Year",rating:4.8}],senior:[{id:"TXN-004",date:"15 Jan 2026",emoji:"📗",title:"Engineering Mathematics Vol I",category:"Textbooks",condition:"Good",role:"donor",recipient:"Priya Das · ME 1st Year",rating:4.5},{id:"TXN-005",date:"20 Feb 2026",emoji:"📐",title:"Compass & Divider Set",category:"Tools",condition:"Very Good",role:"donor",recipient:"Rahul Nath · CE 2nd Year",rating:4.8}],junior:[{id:"TXN-006",date:"10 Dec 2025",emoji:"📚",title:"Signals & Systems — Oppenheim",category:"Textbooks",condition:"Good",role:"recipient",donor:"Barasha Das · ETE 3rd Year",rating:4.6},{id:"TXN-007",date:"18 Jan 2026",emoji:"🔢",title:"Casio fx-82MS Calculator",category:"Calculators",condition:"Good",role:"recipient",donor:"Parishmita Bora · IPE 3rd Year",rating:4.5},{id:"TXN-008",date:"05 Feb 2026",emoji:"🧥",title:"Workshop Coat — Size M",category:"Tools",condition:"Excellent",role:"recipient",donor:"Sneha Kalita · CSE 3rd Year",rating:4.4}]},En={"Lab Equipment":25,Tools:20,Textbooks:15,Calculators:10},zn=["Excellent","Like New"],Ai=({category:c,condition:j,role:u})=>{const C=En[c]!==void 0?En[c]:15,v=u==="donor"?1.2:1,p=zn.includes(j)?5:0,I=C%3-1,E=C*v+p+I;return Math.round(E)},ap=(c,j)=>{const u=[{min:1,max:9,tier:"Standard",icon:"🌱",color:"#5ec4d4",label:"Sustainability Contributor"},{min:10,max:24,tier:"Silver",icon:"⭐",color:"#7ba3b0",label:"Sustainability Leader"},{min:25,max:1/0,tier:"Golden",icon:"🏆",color:"#fbbf24",label:"Sustainability Champion"}],C=v=>u.find(p=>v>=p.min&&v<=p.max)||u[0];return j.map((v,p)=>{const I=Ai({category:v.category,condition:v.condition,role:v.role}),E=p+1,D=C(E),N=v.role==="donor"?"SDG 12":"SDG 4",U=v.role==="donor"?"Donor":"Recipient";return{id:v.id,title:"Sustainability Impact Certificate",sub:U+" · Exchange #"+E,meta:"Issued by MSSC · AEC · "+v.date,tags:[N,U,v.category,"MSSC Verified"],score:I,tier:D.tier,icon:D.icon,color:D.color,tierLabel:D.label,breakdown:{base:En[v.category]!==void 0?En[v.category]:15,roleMultiplier:v.role==="donor"?1.2:1,conditionBonus:zn.includes(v.condition)?5:0,category:v.category,condition:v.condition,role:v.role},progress:{val:E,max:10,label:"Exchanges until Silver"},txn:v}})},Jt=[{exchanges:1,tier:"Standard",icon:"🌱",color:"#5ec4d4",label:"Sustainability Contributor"},{exchanges:10,tier:"Silver",icon:"⭐",color:"#7ba3b0",label:"Sustainability Leader"},{exchanges:25,tier:"Golden",icon:"🏆",color:"#fbbf24",label:"Sustainability Champion"}],dp=["🎓 Priya Gogoi donated CLRS to Ankur Gogoi · 2 min ago","🏆 Certificate #RC-127 issued to Rimal Bordoloi · 8 min ago","✅ Drawing Instruments Set verified by MSSC · 14 min ago","📘 Himanshu Borah requested Signals & Systems · 22 min ago","🔄 Fluid Mechanics exchanged — loop closed · 35 min ago","🌱 Rajib Saikia earned Sustainability Contributor badge · 51 min ago","📦 Samsung Tablet added to MSSC shelf · 1h ago","🎓 3 new items listed by seniors today · 2h ago"],s={bg:"#050b12",surface:"#081420",card:"#0c1926",border:"#14303e",green:"#5ec4d4",greenDim:"#3ba8c418",lime:"#4ecdc4",text:"#e8f4f8",muted:"#6a9baa",amber:"#fbbf24",red:"#f87171",blue:"#5ec4d4"},ct=({children:c,onClick:j,style:u={},disabled:C=!1})=>i.jsxs("button",{onClick:j,disabled:C,style:{display:"inline-flex",alignItems:"center",gap:".5rem",background:C?s.border:"linear-gradient(135deg,#5ec4d4,#4ecdc4)",color:C?s.muted:"#050b12",fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:".95rem",padding:".9rem 2.2rem",borderRadius:"10px",border:"none",cursor:C?"not-allowed":"pointer",transition:"all .25s cubic-bezier(.34,1.2,.64,1)",opacity:C?.6:1,boxShadow:C?"none":"0 2px 12px rgba(94,196,212,.2)",letterSpacing:".01em",...u},onMouseEnter:v=>{C||(v.currentTarget.style.background="linear-gradient(135deg,#4ecdc4,#5cc4b8)",v.currentTarget.style.transform="translateY(-3px) scale(1.02)",v.currentTarget.style.boxShadow="0 12px 40px rgba(94,196,212,.3), 0 0 0 1px rgba(78,205,196,.3)")},onMouseLeave:v=>{C||(v.currentTarget.style.background="linear-gradient(135deg,#5ec4d4,#4ecdc4)",v.currentTarget.style.transform="",v.currentTarget.style.boxShadow="0 2px 12px rgba(94,196,212,.2)")},children:[" ",c]}),Zt=({children:c,onClick:j,style:u={}})=>i.jsxs("button",{onClick:j,style:{display:"inline-flex",alignItems:"center",gap:".5rem",background:"rgba(11,17,32,.5)",color:s.text,fontFamily:"'DM Sans',sans-serif",fontWeight:500,fontSize:".95rem",padding:".9rem 2.2rem",borderRadius:"10px",border:"1px solid "+s.border,cursor:"pointer",transition:"all .25s cubic-bezier(.34,1.2,.64,1)",backdropFilter:"blur(8px)",...u},onMouseEnter:C=>{C.currentTarget.style.borderColor="rgba(94,196,212,.4)",C.currentTarget.style.background="rgba(59,168,196,.08)",C.currentTarget.style.transform="translateY(-3px)",C.currentTarget.style.boxShadow="0 8px 30px rgba(0,0,0,.3), 0 0 0 1px rgba(94,196,212,.15)"},onMouseLeave:C=>{C.currentTarget.style.borderColor=s.border,C.currentTarget.style.background="rgba(11,17,32,.5)",C.currentTarget.style.transform="",C.currentTarget.style.boxShadow=""},children:[" ",c]}),Nt=({children:c})=>i.jsxs("div",{className:"section-tag-line",style:{fontSize:".75rem",letterSpacing:".12em",textTransform:"uppercase",color:s.green,fontWeight:700,marginBottom:"1rem",display:"inline-block"},children:[" ",c]}),kt=({children:c,style:j={}})=>i.jsxs("h2",{style:{fontFamily:"'Syne',sans-serif",fontSize:"clamp(2rem,4vw,3rem)",fontWeight:800,letterSpacing:"-.03em",lineHeight:1.1,marginBottom:"1rem",...j},children:[" ",c]}),cp={coordinator:{background:"#c084fc22",border:"1px solid #c084fc44",color:"#c084fc"},senior:{background:"#3ba8c422",border:"1px solid #3ba8c444",color:s.green},junior:{background:"#5ec4d422",border:"1px solid #5ec4d444",color:s.blue}},up={coordinator:"⚡",senior:"🎓",junior:"📘"},$d=({role:c,label:j})=>i.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:".4rem",padding:".3rem .85rem",borderRadius:"100px",fontSize:".75rem",fontWeight:700,letterSpacing:".05em",textTransform:"uppercase",...cp[c]},children:[" ",up[c],j]}),pp=({rating:c,size:j=".9rem",count:u=null})=>i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".25rem"},children:[" ",[1,2,3,4,5].map(C=>i.jsx("span",{style:{fontSize:j,opacity:C<=Math.round(c)?1:.25},children:"★"},C)),u!==null&&i.jsxs("span",{style:{fontSize:".72rem",color:s.muted,marginLeft:".2rem"},children:["(",u,")"]})]});function fp({toast:c}){return c?i.jsxs("div",{style:{position:"fixed",bottom:"2rem",right:"2rem",zIndex:300,background:s.card,border:"1px solid "+s.green,borderRadius:"12px",padding:"1rem 1.5rem",display:"flex",alignItems:"center",gap:".75rem",boxShadow:"0 8px 30px #000a, 0 0 0 1px #3ba8c422",maxWidth:"340px",animation:(c.out?"toastOut":"toastIn")+" .35s cubic-bezier(.34,1.56,.64,1) both"},children:[" ",i.jsxs("span",{style:{fontSize:"1.2rem"},children:[" ",c.icon||"✅"]})," ",i.jsxs("div",{children:[i.jsxs("div",{style:{fontSize:".875rem",fontWeight:500},children:[" ",c.text]})," ",c.sub&&i.jsxs("div",{style:{fontSize:".78rem",color:s.muted,marginTop:".1rem"},children:[" ",c.sub]})]})," "]}):null}function mp({item:c,onClose:j,onRequest:u,user:C,saved:v,onToggleSave:p}){if(!c)return null;const I=v.includes(c.id),[E,D]=G.useState(""),[N,U]=G.useState(5),[K,_]=G.useState(0),[Y,S]=G.useState(!1),[R,T]=G.useState(!1),w=()=>{T(!0),setTimeout(()=>T(!1),400),p(c.id)},b=c.price===0?"Free Donation":"₹"+c.price.toLocaleString("en-IN"),Q={Available:s.green,Pending:s.amber,Exchanged:s.blue}[c.status],re={Available:"#5ec4d420",Pending:"#fbbf2420",Exchanged:"#5ec4d415"}[c.status];return i.jsxs("div",{className:"modal-overlay",onClick:Z=>{Z.target===Z.currentTarget&&j()},children:[" ",i.jsxs("div",{className:"modal-box",style:{background:s.card,border:"1px solid "+s.border,borderRadius:"20px",width:"90%",maxWidth:"780px",maxHeight:"90vh",overflow:"auto",position:"relative"},children:[" ",i.jsxs("div",{style:{position:"sticky",top:0,background:s.card,borderBottom:"1px solid "+s.border,padding:"1rem 1.5rem",display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:10},children:[" ",i.jsxs("div",{style:{fontSize:".75rem",color:s.muted,letterSpacing:".08em",textTransform:"uppercase"},children:[" ",c.cat]})," ",i.jsxs("div",{style:{display:"flex",gap:".5rem",alignItems:"center"},children:[" ",i.jsxs("button",{className:R?"save-btn-anim":"",onClick:w,style:{background:I?"#f87171":"none",border:"1px solid "+(I?"#f87171":"rgba(255,255,255,.1)"),borderRadius:"8px",padding:".4rem .75rem",cursor:"pointer",display:"flex",alignItems:"center",gap:".35rem",color:I?"#060d14":s.muted,fontSize:".8rem",fontWeight:600,transition:"all .2s",fontFamily:"'DM Sans',sans-serif"},children:[" ",I?"♥ Saved":"♡ Save"]})," ",i.jsx("button",{onClick:j,style:{background:"none",border:"1px solid "+s.border,borderRadius:"8px",padding:".4rem .8rem",color:s.muted,cursor:"pointer",fontSize:".9rem",lineHeight:1},children:"✕"})," "]})," "]})," ",i.jsxs("div",{className:"modal-inner detail-grid",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:0},children:[" ",i.jsxs("div",{style:{padding:"2rem",borderRight:"1px solid "+s.border},children:[" ",i.jsxs("div",{style:{width:"100%",aspectRatio:"4/3",background:"linear-gradient(135deg,#0a1a26,#060d1a)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"5rem",marginBottom:"1.5rem",border:"1px solid "+s.border},children:[" ",c.emoji]})," ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".5rem",marginBottom:".65rem",flexWrap:"wrap"},children:[" ",i.jsxs("span",{style:{fontSize:".75rem",fontWeight:700,padding:".25rem .7rem",borderRadius:"100px",background:re,color:Q,border:"1px solid "+Q+"40"},children:[" ",c.status]})," ",i.jsxs("span",{style:{fontSize:".72rem",color:s.green,background:s.greenDim,borderRadius:"4px",padding:".15rem .5rem",fontWeight:600},children:[" ",c.dept]})," ",i.jsxs("span",{style:{fontSize:".72rem",color:s.muted},children:["· ",c.cond]})," "]})," ",i.jsxs("h2",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1.25rem",fontWeight:800,lineHeight:1.3,marginBottom:".75rem"},children:[" ",c.title]})," ",i.jsxs("p",{style:{fontSize:".85rem",color:s.muted,lineHeight:1.7,marginTop:"1rem",marginBottom:"1rem"},children:[" ",c.desc]})," ",i.jsxs("div",{style:{display:"flex",gap:".4rem",flexWrap:"wrap",marginBottom:"1rem"},children:[" ",c.tags.map(Z=>i.jsxs("span",{style:{fontSize:".68rem",background:s.surface,border:"1px solid "+s.border,borderRadius:"4px",padding:".2rem .5rem",color:s.muted},children:["# ",Z]},Z))]})," ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".5rem",background:s.surface,border:"1px solid "+s.border,borderRadius:"8px",padding:".6rem .9rem"},children:[" ",i.jsx("span",{style:{fontSize:".68rem",fontWeight:700,letterSpacing:".1em",textTransform:"uppercase",color:s.muted},children:"Asset Tag"})," ",i.jsxs("span",{style:{fontFamily:"monospace",fontSize:".78rem",color:s.green,background:"#3b82f210",borderRadius:"4px",padding:".1rem .4rem"},children:["RC- ",String(c.id).padStart(4,"0")]})," ",i.jsx("span",{style:{marginLeft:"auto",fontSize:".72rem",color:s.muted},children:"📍 MSSC Shelf"})," "]})," "]})," ",i.jsxs("div",{style:{padding:"2rem",display:"flex",flexDirection:"column",gap:"1.5rem"},children:[" ",i.jsxs("div",{style:{background:s.surface,border:"1px solid "+s.border,borderRadius:"14px",padding:"1.5rem"},children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:"2rem",fontWeight:800,color:c.price===0?s.green:s.text,marginBottom:".25rem"},children:[" ",b]})," ",c.price>0&&i.jsx("div",{style:{fontSize:".75rem",color:s.muted,marginBottom:"1rem"},children:"Payable in-person at MSSC Centre"}),c.price===0&&i.jsx("div",{style:{fontSize:".75rem",color:s.muted,marginBottom:"1rem"},children:"This item is a free donation"}),i.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:".65rem"},children:[" ",c.status==="Available"?i.jsx("button",{onClick:()=>u(c.title),style:{padding:"1rem",background:s.green,color:"#060d14",fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:".95rem",border:"none",borderRadius:"10px",cursor:"pointer",transition:"all .2s"},onMouseEnter:Z=>{Z.currentTarget.style.background=s.lime,Z.currentTarget.style.transform="translateY(-1px)"},onMouseLeave:Z=>{Z.currentTarget.style.background=s.green,Z.currentTarget.style.transform=""},children:" Request Item ↗ "}):i.jsxs("div",{style:{padding:"1rem",background:s.surface,border:"1px solid "+s.border,borderRadius:"10px",textAlign:"center",color:s.muted,fontSize:".88rem"},children:[" ",c.status==="Exchanged"?"✓ Already Exchanged":"⏳ Pending Verification"]}),i.jsxs("button",{onClick:w,style:{padding:".75rem",background:"none",border:"1px solid "+(I?"#f8717150":s.border),borderRadius:"10px",color:I?"#f87171":s.muted,fontFamily:"'DM Sans',sans-serif",fontWeight:500,fontSize:".88rem",cursor:"pointer",transition:"all .2s"},children:[" ",I?"♥ Saved to Wishlist":"♡ Add to Wishlist"]})," "]})," "]})," ",i.jsxs("div",{style:{background:s.surface,border:"1px solid "+s.border,borderRadius:"12px",padding:"1.25rem"},children:[" ",i.jsx("div",{style:{fontSize:".72rem",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:s.muted,marginBottom:".75rem"},children:"Listed By"})," ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".75rem"},children:[" ",i.jsxs("div",{style:{width:"38px",height:"38px",borderRadius:"50%",background:s.greenDim,border:"1.5px solid "+s.green,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:".82rem",color:s.green,flexShrink:0},children:[" ",c.donor.split(" ")[0][0]+c.donor.split(" ")[1][0]]})," ",i.jsxs("div",{children:[" ",i.jsxs("div",{style:{fontWeight:600,fontSize:".88rem"},children:[" ",c.donor]})," ",i.jsxs("div",{style:{fontSize:".72rem",color:s.muted},children:[" ",c.dept,"Department"]})," "]})," ",i.jsxs("div",{style:{marginLeft:"auto",textAlign:"right"},children:[" ",i.jsx("div",{style:{fontSize:".7rem",color:s.green,fontWeight:600},children:"Verified Donor"})," ",i.jsx("div",{style:{fontSize:".68rem",color:s.muted},children:"MSSC ✓"})," "]})," "]})," "]})," ",C&&!Y&&i.jsxs("div",{style:{background:s.surface,border:"1px solid "+s.border,borderRadius:"12px",padding:"1.25rem"},children:[" ",i.jsx("div",{style:{fontSize:".72rem",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:s.muted,marginBottom:".75rem"},children:"Leave a Review"})," ",i.jsxs("div",{style:{display:"flex",gap:".2rem",marginBottom:".75rem"},children:[" ",[1,2,3,4,5].map(Z=>i.jsx("button",{className:"star-btn",onMouseEnter:()=>_(Z),onMouseLeave:()=>_(0),onClick:()=>U(Z),style:{color:Z<=(K||N)?s.amber:s.border},children:" ★ "},Z))]})," ",i.jsx("textarea",{value:E,onChange:Z=>D(Z.target.value),placeholder:"Share your experience with this item…",rows:2,style:{width:"100%",background:s.card,border:"1px solid "+s.border,borderRadius:"8px",padding:".6rem .85rem",color:s.text,fontFamily:"'DM Sans',sans-serif",fontSize:".85rem",resize:"none",marginBottom:".75rem"}})," ",i.jsx("button",{onClick:()=>S(!0),style:{background:s.greenDim,border:"1px solid "+s.green+"33",color:s.green,borderRadius:"7px",padding:".45rem 1rem",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:".8rem",cursor:"pointer"},children:"Post Review"})," "]}),Y&&i.jsx("div",{style:{background:"#3b82f210",border:"1px solid "+s.green+"33",borderRadius:"10px",padding:"1rem",fontSize:".82rem",color:s.green},children:"✓ Review posted ! Thank you for your feedback."}),i.jsxs("div",{style:{background:"#fbbf2408",border:"1px solid #fbbf2420",borderRadius:"10px",padding:"1rem 1.1rem",display:"flex",gap:".75rem",alignItems:"flex-start"},children:[" ",i.jsx("span",{style:{fontSize:"1rem",flexShrink:0},children:"📍"})," ",i.jsxs("div",{style:{fontSize:".8rem",color:s.muted,lineHeight:1.6},children:[" Collect in person at ",i.jsx("strong",{style:{color:s.text},children:"MSSC Centre, Canteen Top Floor, AEC"}),i.jsx("br",{})," Open Mon–Sat · 11am–4pm · Bring AEC ID "]})," "]})," "]})," "]})," "]})," "]})}function gp({open:c,onClose:j,onLogin:u}){const[C,v]=G.useState(""),[p,I]=G.useState(""),[E,D]=G.useState(""),[N,U]=G.useState(!1),[K,_]=G.useState(!1),Y=()=>{if(!C.trim()){D("Please enter your AEC email.");return}if(!C.endsWith("@aec.ac.in")){D("Only @aec.ac.in email addresses are permitted.");return}if(!p.trim()){D("Please enter your password.");return}D(""),u("coordinator")},S=()=>{U(!0),setTimeout(()=>{U(!1),u("coordinator")},1400)};if(!c)return null;const R=()=>i.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 48 48",style:{flexShrink:0},children:[" ",i.jsx("path",{fill:"#EA4335",d:"M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"})," ",i.jsx("path",{fill:"#4285F4",d:"M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"})," ",i.jsx("path",{fill:"#FBBC05",d:"M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"})," ",i.jsx("path",{fill:"#34A853",d:"M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.35-8.16 2.35-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"})," "]}),T=[{role:"coordinator",label:"Coordinator",icon:"⚡",bg:"#c084fc18",border:"#c084fc44",color:"#c084fc"},{role:"senior",label:"Senior",icon:"🎓",bg:"#5ec4d415",border:"#5ec4d444",color:"#7ed8d0"},{role:"junior",label:"Junior",icon:"📘",bg:"#3ba8c415",border:"#3ba8c444",color:s.blue}];return i.jsxs("div",{onClick:w=>{w.target===w.currentTarget&&j()},style:{position:"fixed",inset:0,background:"rgba(0,0,0,.85)",backdropFilter:"blur(12px)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem",overflowY:"auto"},children:[" ",i.jsxs("div",{style:{background:s.card,border:"1px solid "+s.border,borderRadius:"20px",width:"100%",maxWidth:"400px",position:"relative",boxShadow:"0 24px 80px rgba(0,0,0,.6)",animation:"modalIn .25s ease both"},children:[" ",i.jsx("button",{onClick:j,style:{position:"absolute",top:".9rem",right:"1rem",background:"none",border:"none",color:s.muted,fontSize:"1.1rem",cursor:"pointer",lineHeight:1,width:"32px",height:"32px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"6px"},onMouseEnter:w=>w.currentTarget.style.background=s.surface,onMouseLeave:w=>w.currentTarget.style.background="none",children:"✕"})," ",i.jsxs("div",{style:{padding:"2rem 1.75rem",overflowY:"auto",maxHeight:"90vh"},children:[" ",i.jsxs("div",{style:{marginBottom:"1.5rem",paddingRight:"1.5rem"},children:[" ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".6rem",marginBottom:".6rem"},children:[" ",i.jsx("div",{style:{width:"28px",height:"28px",background:"linear-gradient(135deg,#3ba8c4,#4ecdc4)",borderRadius:"7px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",fontWeight:800,color:"#060d14"},children:"♻"})," ",i.jsx("span",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1rem",color:s.green},children:"Re:Cycle"})," "]})," ",i.jsx("h2",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1.35rem",fontWeight:800,marginBottom:".35rem",lineHeight:1.2},children:"Login to Re:Cycle"})," ",i.jsx("p",{style:{color:s.muted,fontSize:".82rem",lineHeight:1.55},children:"Access the marketplace, donate items, and earn certificates using your AEC account."})," "]})," ",i.jsxs("button",{onClick:S,disabled:N,style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:".65rem",background:"#fff",border:"1.5px solid #e2e8f0",borderRadius:"10px",padding:".8rem 1rem",cursor:N?"wait":"pointer",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:".9rem",color:"#1a1a2e",transition:"all .2s",marginBottom:"1.25rem",boxShadow:"0 1px 4px rgba(0,0,0,.1)"},onMouseEnter:w=>{N||(w.currentTarget.style.boxShadow="0 3px 12px rgba(66,133,244,.25)",w.currentTarget.style.borderColor="#4285F4")},onMouseLeave:w=>{w.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,.1)",w.currentTarget.style.borderColor="#e2e8f0"},children:[" ",N?i.jsxs(i.Fragment,{children:[i.jsx("div",{style:{width:"16px",height:"16px",borderRadius:"50%",border:"2px solid #e2e8f0",borderTopColor:"#4285F4",animation:"spin .7s linear infinite",flexShrink:0}}),i.jsx("span",{children:"Connecting…"})]}):i.jsxs(i.Fragment,{children:[i.jsx(R,{}),i.jsx("span",{children:"Continue with Google AEC Account"})]})]})," ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".6rem",marginBottom:"1.25rem"},children:[" ",i.jsx("div",{style:{flex:1,height:"1px",background:s.border}})," ",i.jsx("span",{style:{fontSize:".72rem",color:s.muted,fontWeight:500,whiteSpace:"nowrap"},children:"or sign in with email"})," ",i.jsx("div",{style:{flex:1,height:"1px",background:s.border}})," "]})," ",i.jsxs("div",{style:{marginBottom:".85rem"},children:[" ",i.jsx("label",{style:{display:"block",fontSize:".72rem",fontWeight:700,color:s.muted,letterSpacing:".07em",textTransform:"uppercase",marginBottom:".35rem"},children:"AEC Email"})," ",i.jsx("input",{type:"email",value:C,onChange:w=>{v(w.target.value),D("")},placeholder:"rollno@aec.ac.in",style:{width:"100%",background:s.surface,border:"1px solid "+(E&&!C?s.red:s.border),borderRadius:"8px",padding:".7rem .9rem",color:s.text,fontFamily:"'DM Sans',sans-serif",fontSize:".9rem",outline:"none",transition:"border-color .2s"},onFocus:w=>w.target.style.borderColor=s.green,onBlur:w=>w.target.style.borderColor=E&&!C?s.red:s.border})," "]})," ",i.jsxs("div",{style:{marginBottom:"1rem",position:"relative"},children:[" ",i.jsx("label",{style:{display:"block",fontSize:".72rem",fontWeight:700,color:s.muted,letterSpacing:".07em",textTransform:"uppercase",marginBottom:".35rem"},children:"Password"})," ",i.jsxs("div",{style:{position:"relative"},children:[" ",i.jsx("input",{type:K?"text":"password",value:p,onChange:w=>I(w.target.value),placeholder:"••••••••",onKeyDown:w=>{w.key==="Enter"&&Y()},style:{width:"100%",background:s.surface,border:"1px solid "+s.border,borderRadius:"8px",padding:".7rem 2.75rem .7rem .9rem",color:s.text,fontFamily:"'DM Sans',sans-serif",fontSize:".9rem",outline:"none",transition:"border-color .2s"},onFocus:w=>w.target.style.borderColor=s.green,onBlur:w=>w.target.style.borderColor=s.border})," ",i.jsxs("button",{onClick:()=>_(w=>!w),style:{position:"absolute",right:".75rem",top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:s.muted,cursor:"pointer",fontSize:".85rem",padding:0,lineHeight:1},children:[" ",K?"🙈":"👁"]})," "]})," "]})," ",E&&i.jsxs("div",{style:{background:"#f8717112",border:"1px solid #f8717130",borderRadius:"8px",padding:".6rem .9rem",fontSize:".8rem",color:s.red,marginBottom:".9rem",display:"flex",alignItems:"center",gap:".45rem"},children:[" ",i.jsx("span",{style:{flexShrink:0},children:"⚠"})," ",E]}),i.jsx(ct,{onClick:Y,style:{width:"100%",justifyContent:"center",marginBottom:"1.25rem",borderRadius:"10px"},children:" Sign In with AEC ID → "})," ",i.jsxs("div",{style:{background:s.surface,border:"1px solid "+s.border,borderRadius:"10px",padding:".9rem 1rem",marginBottom:"1rem"},children:[" ",i.jsx("div",{style:{fontSize:".68rem",fontWeight:700,color:s.muted,letterSpacing:".09em",textTransform:"uppercase",marginBottom:".65rem"},children:" Demo Access "})," ",i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:".5rem"},children:[" ",T.map(({role:w,label:b,icon:Q,bg:re,border:Z,color:H})=>i.jsxs("button",{onClick:()=>u(w),style:{background:re,border:"1px solid "+Z,color:H,borderRadius:"8px",padding:".55rem .5rem",fontSize:".75rem",fontWeight:600,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",transition:"all .2s",display:"flex",flexDirection:"column",alignItems:"center",gap:".2rem",lineHeight:1.3},onMouseEnter:ie=>{ie.currentTarget.style.opacity=".8",ie.currentTarget.style.transform="translateY(-1px)"},onMouseLeave:ie=>{ie.currentTarget.style.opacity="1",ie.currentTarget.style.transform="translateY(0)"},children:[" ",i.jsxs("span",{style:{fontSize:"1.1rem"},children:[" ",Q]})," ",i.jsxs("span",{children:[" ",b]})," "]},w))]})," "]})," ",i.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",gap:".35rem",fontSize:".72rem",color:s.muted,opacity:.75,textAlign:"center"},children:[" ",i.jsx("span",{children:"🔒"})," ",i.jsx("span",{children:"Restricted to @aec.ac.in accounts only"})," "]})," "]})," "]})," "]})}const Kd={Available:{background:"#5ec4d420",color:s.green,border:"1px solid #5ec4d440"},Pending:{background:"#fbbf2420",color:s.amber,border:"1px solid #fbbf2440"},Exchanged:{background:"#5ec4d420",color:s.blue,border:"1px solid #5ec4d440"}};function Ol({item:c,onRequest:j,onOpenDetail:u,saved:C,onToggleSave:v}){const p=C.includes(c.id),[I,E]=G.useState(!1),D=N=>{N.stopPropagation(),E(!0),setTimeout(()=>E(!1),400),v(c.id)};return i.jsxs("div",{className:"item-card-wrap",style:{background:s.card,border:"1px solid "+s.border,borderRadius:"16px",overflow:"hidden",transition:"border-color .3s,transform .3s cubic-bezier(.34,1.2,.64,1),box-shadow .3s",display:"flex",flexDirection:"column",width:"100%",cursor:"pointer",boxShadow:"0 4px 24px rgba(0,0,0,.3), 0 0 0 1px rgba(26,41,68,.3)"},onClick:()=>u(c),children:[" ",i.jsxs("div",{style:{width:"100%",aspectRatio:"16/9",minHeight:"140px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"3.8rem",background:"linear-gradient(135deg,#0a1a26,#060e18)",borderBottom:"1px solid "+s.border,position:"relative",flexShrink:0,overflow:"hidden"},children:[" ",c.emoji,i.jsxs("span",{style:{position:"absolute",top:".65rem",right:".65rem",fontSize:".68rem",fontWeight:700,letterSpacing:".06em",textTransform:"uppercase",padding:".22rem .6rem",borderRadius:"100px",...Kd[c.status]},children:[" ",c.status]})," ",i.jsxs("button",{className:I?"save-btn-anim":"",onClick:D,style:{position:"absolute",top:".6rem",left:".6rem",background:p?"rgba(248,113,113,.9)":"rgba(13,18,32,.8)",border:"1px solid "+(p?"#f87171":"rgba(255,255,255,.12)"),borderRadius:"7px",width:"30px",height:"30px",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:p?"#060d14":"#7ba3b0",fontSize:".85rem",transition:"all .2s"},children:[" ",p?"♥":"♡"]})," "]})," ",i.jsxs("div",{style:{padding:"1rem 1.25rem",flex:1,display:"flex",flexDirection:"column",gap:".25rem"},children:[" ",i.jsxs("div",{style:{fontSize:".68rem",color:s.muted,letterSpacing:".08em",textTransform:"uppercase"},children:[" ",c.cat]})," ",i.jsxs("h3",{style:{fontFamily:"'Syne',sans-serif",fontSize:".95rem",fontWeight:700,lineHeight:1.3,color:s.text},children:[" ",c.title]})," ",i.jsxs("div",{style:{fontSize:".78rem",color:s.muted},children:["By ",c.donor]})," ",i.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:".3rem",flexWrap:"wrap",gap:".35rem"},children:[" ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".4rem"},children:[" ",i.jsxs("span",{style:{fontSize:".68rem",fontWeight:600,color:s.green,background:s.greenDim,borderRadius:"4px",padding:".12rem .45rem"},children:[" ",c.dept]})," ",i.jsxs("span",{style:{fontSize:".7rem",color:s.muted},children:["· ",c.cond]})," "]})," "]})," "]})," ",i.jsxs("div",{style:{padding:".75rem 1.25rem",borderTop:"1px solid "+s.border,display:"flex",alignItems:"center",justifyContent:"space-between",background:"rgba(13,18,32,0.6)"},children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.05rem",color:c.price===0?s.green:s.text},children:[" ",c.price===0?"Free":"₹"+c.price.toLocaleString("en-IN")]})," ",c.status==="Available"?i.jsx("button",{onClick:N=>{N.stopPropagation(),j(c.title)},style:{padding:".45rem .9rem",background:s.green,color:"#060d14",fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:".8rem",border:"none",borderRadius:"7px",cursor:"pointer",transition:"background .2s"},onMouseEnter:N=>N.currentTarget.style.background=s.lime,onMouseLeave:N=>N.currentTarget.style.background=s.green,children:" Request ↗ "}):i.jsxs("div",{style:{fontSize:".78rem",color:s.muted,fontStyle:"italic"},children:[" ",c.status]})]})," "]})}function qd({items:c,savedIds:j,onOpenDetail:u,onRequest:C,onToggleSave:v}){const p=c.filter(I=>j.includes(I.id));return p.length?i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(260px,100%),1fr))",gap:"1.25rem"},children:[" ",p.map(I=>i.jsx(Ol,{item:I,onRequest:C,onOpenDetail:u,saved:j,onToggleSave:v},I.id))]}):i.jsxs("div",{style:{textAlign:"center",padding:"3rem 2rem",color:s.muted},children:[" ",i.jsx("div",{style:{fontSize:"3rem",marginBottom:"1rem"},children:"♡"})," ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"1.1rem",marginBottom:".5rem"},children:"No saved items yet"})," ",i.jsx("div",{style:{fontSize:".875rem"},children:"Click the ♡ on any item card to save it to your wishlist."})," "]})}function hp({user:c,onLogin:j,onNav:u,currentPage:C,savedCount:v}){const[p,I]=G.useState(!1),[E,D]=G.useState(!1),[N,U]=G.useState(!1);G.useEffect(()=>{const _=()=>D(window.scrollY>12);return window.addEventListener("scroll",_,{passive:!0}),()=>window.removeEventListener("scroll",_)},[]),G.useEffect(()=>{I(!1)},[C]);const K=c?[["Marketplace","marketplace-page"],["Donate","donate-page"],["My Profile","profile"],...c.role==="coordinator"?[["Admin","admin"]]:[]]:[["Marketplace","marketplace-page"],["How It Works","how-it-works"],["Donate","donate-page"]];return i.jsxs(i.Fragment,{children:[" ",i.jsxs("nav",{className:"nav-wrap",style:{position:"fixed",top:0,left:0,right:0,zIndex:100,height:"64px",background:E?"rgba(5,11,18,.96)":"rgba(5,11,18,.82)",backdropFilter:"blur(28px) saturate(1.3)",borderBottom:"1px solid "+(E?"rgba(20,48,62,.6)":"rgba(20,48,62,.3)"),boxShadow:E?"0 4px 40px rgba(0,0,0,.5), 0 1px 0 rgba(94,196,212,.06)":"none",transition:"all .4s cubic-bezier(.4,0,.2,1)"},children:[" ",i.jsxs("div",{style:{height:"100%",display:"grid",gridTemplateColumns:"auto 1fr auto",alignItems:"center",gap:"1rem",padding:"0 1.75rem",maxWidth:"1400px",margin:"0 auto"},children:[" ",i.jsxs("div",{onClick:()=>u("home"),onMouseEnter:()=>U(!0),onMouseLeave:()=>U(!1),style:{display:"flex",alignItems:"center",gap:".55rem",cursor:"pointer",userSelect:"none",flexShrink:0},children:[" ",i.jsx("div",{className:"nav-logo-icon",style:{width:"32px",height:"32px",borderRadius:"9px",flexShrink:0,background:"linear-gradient(135deg,#3ba8c4,#4ecdc4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",fontWeight:800,color:"#060d14",boxShadow:N?"0 0 18px rgba(94,196,212,.5)":"0 0 0 transparent",transition:"box-shadow .3s ease",transform:N?"rotate(180deg) scale(1.08)":"rotate(0deg) scale(1)"},children:"♻"})," ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.15rem",letterSpacing:"-.03em",lineHeight:1},children:[" ",i.jsx("span",{style:{color:s.green,transition:"color .2s"},children:"Re"})," ",i.jsx("span",{style:{color:s.muted,fontWeight:300},children:":"})," ",i.jsx("span",{style:{color:s.green,transition:"color .2s"},children:"Cycle"})," "]})," ",i.jsx("span",{className:"nav-brand-ext",style:{fontSize:".6rem",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:s.muted,background:s.card,border:"1px solid "+s.border,borderRadius:"5px",padding:".18rem .4rem",lineHeight:1,flexShrink:0},children:"MSSC · AEC"})," "]})," ",i.jsxs("div",{className:"nav-desktop",style:{display:"flex",alignItems:"center",justifyContent:"center",gap:"0"},children:[" ",K.map(([_,Y],S)=>{const R=C===Y,T=_==="Admin";return i.jsxs("a",{onClick:()=>u(Y),className:"nav-link"+(R?" active":""),style:{color:R?s.green:s.muted,padding:".4rem 1rem",display:"flex",alignItems:"center",gap:".4rem",animation:"navLinkIn .35s "+S*.06+"s ease both"},children:[" ",T&&i.jsx("span",{style:{fontSize:".62rem",background:"#3ba8c422",color:s.green,border:"1px solid #3ba8c444",borderRadius:"100px",padding:".1rem .4rem",fontWeight:700,letterSpacing:".04em"},children:"⚡"}),_]},_)})]})," ",i.jsxs("div",{className:"nav-desktop",style:{display:"flex",alignItems:"center",gap:".65rem",flexShrink:0},children:[" ",c&&i.jsxs("button",{className:"nav-wishlist-btn",onClick:()=>u("wishlist"),style:{background:"none",border:"1px solid "+s.border,borderRadius:"9px",padding:".38rem .65rem",cursor:"pointer",color:v>0?"#f87171":s.muted,fontSize:".88rem",display:"flex",alignItems:"center",gap:".3rem",position:"relative",fontFamily:"'DM Sans',sans-serif"},children:[" ",v>0?"♥":"♡",v>0&&i.jsxs("span",{style:{position:"absolute",top:"-7px",right:"-7px",background:"#f87171",color:"#fff",borderRadius:"50%",width:"17px",height:"17px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:".55rem",fontWeight:700,animation:"scorePop .3s ease both",border:"2px solid "+s.bg},children:[" ",v]})]}),c?i.jsxs("div",{className:"nav-avatar",onClick:()=>u("profile"),style:{display:"flex",alignItems:"center",gap:".5rem",background:s.card,border:"1px solid "+s.border,borderRadius:"100px",padding:".28rem .8rem .28rem .35rem",cursor:"pointer",transition:"all .2s ease"},onMouseEnter:_=>{_.currentTarget.style.borderColor=s.green},onMouseLeave:_=>{_.currentTarget.style.borderColor=s.border},children:[" ",i.jsxs("div",{style:{width:"27px",height:"27px",borderRadius:"50%",background:"linear-gradient(135deg,"+s.greenDim+",#1e3a5f)",border:"1.5px solid "+s.green,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".68rem",fontWeight:800,color:s.green,flexShrink:0},children:[" ",c.initials]})," ",i.jsxs("div",{style:{lineHeight:1},children:[" ",i.jsxs("div",{style:{fontSize:".82rem",fontWeight:700,color:s.text},children:[" ",c.name.split(" ")[0]]})," ",i.jsxs("div",{style:{fontSize:".6rem",color:s.muted,letterSpacing:".04em",textTransform:"uppercase",marginTop:".05rem"},children:[" ",c.role==="coordinator"?"⚡ Coord.":c.role==="senior"?"🎓 Senior":"📘 Junior"]})," "]})," "]}):i.jsx("button",{onClick:j,className:"nav-cta-btn",style:{background:"linear-gradient(135deg,#3ba8c4,#4ecdc4)",color:"#fff",fontWeight:700,padding:".48rem 1.15rem",borderRadius:"8px",fontSize:".85rem",cursor:"pointer",border:"none",fontFamily:"'DM Sans',sans-serif",letterSpacing:".01em"},children:" Login with AEC ID "})]})," ",i.jsxs("button",{className:"nav-mobile"+(p?" hamburger-open":""),onClick:()=>I(_=>!_),style:{display:"none",background:"none",border:"1px solid "+(p?s.green:s.border),borderRadius:"9px",width:"38px",height:"38px",padding:"0",cursor:"pointer",flexDirection:"column",gap:"5px",alignItems:"center",justifyContent:"center",transition:"border-color .2s ease, background .2s ease",flexShrink:0,background:p?s.greenDim:"transparent"},children:[" ",i.jsx("span",{className:"hamburger-bar bar1",style:{background:p?s.green:s.text}})," ",i.jsx("span",{className:"hamburger-bar bar2",style:{background:p?s.green:s.text}})," ",i.jsx("span",{className:"hamburger-bar bar3",style:{background:p?s.green:s.text}})," "]})," "]})," ",i.jsx("div",{className:"nav-glow-line",style:{position:"absolute",bottom:0,left:"10%",right:"10%",height:"1px",background:"linear-gradient(90deg,transparent,"+s.green+"44,transparent)",opacity:E?1:0,transition:"opacity .4s ease"}})," "]})," ",p&&i.jsxs("div",{style:{position:"fixed",top:"62px",left:0,right:0,zIndex:99,background:"rgba(8,12,20,.99)",backdropFilter:"blur(24px)",borderBottom:"1px solid "+s.border,padding:"1rem 1.25rem 1.5rem",display:"flex",flexDirection:"column",gap:".25rem",animation:"mobileMenuIn .22s cubic-bezier(.34,1.2,.64,1) both"},children:[" ",K.map(([_,Y],S)=>{const R=C===Y;return i.jsxs("a",{onClick:()=>u(Y),className:"mobile-menu-link",style:{display:"flex",alignItems:"center",gap:".75rem",padding:".85rem 1rem",borderRadius:"9px",color:R?s.green:s.text,fontSize:".95rem",fontWeight:R?700:400,cursor:"pointer",textDecoration:"none",background:R?s.greenDim:"transparent",borderLeft:"2px solid "+(R?s.green:"transparent"),animation:"navLinkIn .2s "+S*.05+"s ease both"},children:[" ",i.jsxs("span",{children:[" ",_]})," ",R&&i.jsx("span",{style:{marginLeft:"auto",color:s.green,fontSize:".7rem"},children:"●"})]},_)}),c&&i.jsxs("a",{onClick:()=>u("wishlist"),className:"mobile-menu-link",style:{display:"flex",alignItems:"center",gap:".75rem",padding:".85rem 1rem",borderRadius:"9px",color:s.text,fontSize:".95rem",cursor:"pointer",textDecoration:"none",borderLeft:"2px solid transparent"},children:[" ",i.jsxs("span",{children:[" ",v>0?"♥":"♡","Wishlist"]})," ",v>0&&i.jsxs("span",{style:{background:"#f87171",color:"#fff",borderRadius:"100px",fontSize:".65rem",fontWeight:700,padding:".1rem .45rem"},children:[" ",v]})]}),i.jsxs("div",{style:{marginTop:".75rem",paddingTop:".75rem",borderTop:"1px solid "+s.border},children:[" ",c?i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".85rem",padding:".9rem 1rem",background:s.card,border:"1px solid "+s.border,borderRadius:"12px"},children:[" ",i.jsxs("div",{style:{width:"38px",height:"38px",borderRadius:"50%",flexShrink:0,background:"linear-gradient(135deg,"+s.greenDim+",#1e3a5f)",border:"1.5px solid "+s.green,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,color:s.green,fontSize:".9rem"},children:[" ",c.initials]})," ",i.jsxs("div",{children:[" ",i.jsxs("div",{style:{fontWeight:700,fontSize:".95rem"},children:[" ",c.name]})," ",i.jsxs("div",{style:{fontSize:".75rem",color:s.muted,marginTop:".1rem"},children:[" ",c.roleLabel,"· ",c.dept]})," "]})," "]}):i.jsx("button",{onClick:()=>{j(),I(!1)},style:{width:"100%",background:"linear-gradient(135deg,#3ba8c4,#4ecdc4)",color:"#fff",fontWeight:700,padding:".75rem",borderRadius:"10px",fontSize:".95rem",cursor:"pointer",border:"none",fontFamily:"'DM Sans',sans-serif"},children:"Login with AEC ID →"})]})," "]})]})}function yp({style:c={}}){const j=G.useRef(null);return G.useEffect(()=>{const u=j.current;if(!u)return;const C=u.getContext("2d");let v;const p=()=>{u.width=u.offsetWidth,u.height=u.offsetHeight};p(),window.addEventListener("resize",p);const I=["rgba(94,196,212,","rgba(78,205,196,","rgba(147,197,253,"],E=Array.from({length:55},()=>({x:Math.random()*u.width,y:Math.random()*u.height,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:Math.random()*1.8+.4,color:I[Math.floor(Math.random()*I.length)],alpha:Math.random()*.5+.15})),D=()=>{C.clearRect(0,0,u.width,u.height),E.forEach(N=>{N.x+=N.vx,N.y+=N.vy,N.x<0&&(N.x=u.width),N.x>u.width&&(N.x=0),N.y<0&&(N.y=u.height),N.y>u.height&&(N.y=0),C.beginPath(),C.arc(N.x,N.y,N.r,0,Math.PI*2),C.fillStyle=N.color+N.alpha+")",C.fill()});for(let N=0;N<E.length;N++)for(let U=N+1;U<E.length;U++){const K=E[N].x-E[U].x,_=E[N].y-E[U].y,Y=Math.sqrt(K*K+_*_);Y<110&&(C.beginPath(),C.moveTo(E[N].x,E[N].y),C.lineTo(E[U].x,E[U].y),C.strokeStyle="rgba(94,196,212,"+.06*(1-Y/110)+")",C.lineWidth=.7,C.stroke())}v=requestAnimationFrame(D)};return D(),()=>{cancelAnimationFrame(v),window.removeEventListener("resize",p)}},[]),i.jsx("canvas",{ref:j,style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:0,...c}})}const Fi=(c,j=2e3,u=!0)=>{const[C,v]=G.useState(0);return G.useEffect(()=>{if(!u)return;let p=0;const I=c/(j/16),E=setInterval(()=>{p+=I,p>=c?(v(c),clearInterval(E)):v(Math.floor(p))},16);return()=>clearInterval(E)},[u]),C};function xp({onLogin:c,onNav:j,items:u,saved:C,onToggleSave:v,onOpenDetail:p,feed:I=[]}){const E=G.useRef(),[D,N]=G.useState(!1),U=Fi(127,2e3,D),K=Fi(89,2e3,D),_=Fi(342,2e3,D),Y=Fi(48,2e3,D);G.useEffect(()=>{const T=new IntersectionObserver(w=>{w[0].isIntersecting&&N(!0)},{threshold:.1});return E.current&&T.observe(E.current),()=>T.disconnect()},[]);const S=G.useRef([]);G.useEffect(()=>{const T=new IntersectionObserver(w=>w.forEach(b=>{b.isIntersecting&&b.target.classList.add("visible")}),{threshold:.08});return S.current.forEach(w=>{w&&T.observe(w)}),()=>T.disconnect()},[]);const R=T=>w=>{S.current[T]=w};return i.jsxs("div",{children:[" ",i.jsxs("div",{style:{paddingTop:"62px"},children:[" ",i.jsxs("section",{className:"hero-section",style:{minHeight:"92vh",display:"grid",placeItems:"center",padding:"5rem 2rem 4rem",position:"relative",overflow:"hidden",maxWidth:"100%"},children:[" ",i.jsx(yp,{})," ",i.jsx("div",{className:"bg-dot-grid"})," ",i.jsx("div",{style:{position:"absolute",inset:0,background:"radial-gradient(ellipse 90% 55% at 50% 5%,rgba(94,196,212,.12) 0%,transparent 60%),radial-gradient(ellipse 50% 50% at 80% 75%,rgba(78,205,196,.08) 0%,transparent 50%),radial-gradient(ellipse 45% 40% at 15% 60%,rgba(94,196,212,.06) 0%,transparent 55%),radial-gradient(ellipse 35% 35% at 50% 45%,rgba(94,196,212,.04) 0%,transparent 50%)",pointerEvents:"none",zIndex:0}})," ",i.jsx("div",{className:"hero-orb"})," ",i.jsx("div",{className:"hero-orb-2"})," ",i.jsxs("div",{style:{position:"relative",textAlign:"center",maxWidth:"840px",zIndex:2},children:[" ",i.jsxs("div",{className:"hero-badge",style:{display:"inline-flex",alignItems:"center",gap:".55rem",background:"rgba(59,168,196,.12)",border:"1px solid rgba(94,196,212,.35)",borderRadius:"100px",padding:".35rem 1rem .35rem .75rem",fontSize:".76rem",color:s.green,letterSpacing:".07em",textTransform:"uppercase",fontWeight:700,marginBottom:"2rem",animation:"badgeSlide .7s ease both",position:"relative",overflow:"hidden",backdropFilter:"blur(8px)"},children:[" ",i.jsxs("span",{style:{position:"relative",width:"8px",height:"8px",flexShrink:0},children:[" ",i.jsx("span",{style:{display:"block",width:"8px",height:"8px",borderRadius:"50%",background:s.green}})," ",i.jsx("span",{className:"ping-ring",style:{width:"8px",height:"8px",borderRadius:"50%"}})," "]})," ",i.jsx("span",{style:{position:"relative",zIndex:1},children:"Empowering the AEC Circular Loop • MSSC"})," "]})," ",i.jsxs("h1",{className:"hero-title",style:{fontFamily:"'Syne',sans-serif",fontSize:"clamp(3rem,7vw,5.5rem)",fontWeight:800,lineHeight:1.05,letterSpacing:"-.04em",marginBottom:"1.5rem",animation:"heroTextReveal .9s .1s cubic-bezier(.34,1.2,.64,1) both",opacity:0,animationFillMode:"forwards"},children:[" Pass It Forward.",i.jsx("br",{})," ",i.jsxs("em",{className:"neon-text shimmer-text",style:{fontStyle:"normal",display:"inline-block",position:"relative"},children:[" Close the Loop. ",i.jsx("span",{style:{position:"absolute",bottom:"-4px",left:0,right:0,height:"3px",background:"linear-gradient(90deg,transparent,"+s.green+",transparent)",borderRadius:"100px",animation:"lineGrow 1s .8s ease both",opacity:0,animationFillMode:"forwards"}})," "]})," "]})," ",i.jsxs("p",{style:{fontSize:"1.15rem",color:s.muted,lineHeight:1.75,maxWidth:"560px",margin:"0 auto 2.5rem",fontWeight:300,animation:"fadeSlideUp 1s .25s ease both",opacity:0,animationFillMode:"forwards"},children:[" From 2nd year onwards, seniors donate books, drawing instruments, workshop coats, calculators & devices. Juniors receive them — ",i.jsx("span",{style:{color:s.text,fontWeight:500},children:"MSSC verified, certified, and completely free."})," "]})," ",i.jsxs("div",{className:"hero-btns",style:{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap",animation:"fadeSlideUp 1.1s .35s ease both",opacity:0,animationFillMode:"forwards"},children:[" ",i.jsx(ct,{onClick:()=>j("marketplace-page"),style:{position:"relative",overflow:"hidden"},children:"↗ Browse Items"})," ",i.jsx(Zt,{onClick:()=>j("donate-page"),children:"Donate as Senior →"})," "]})," "]})," "]})," ",i.jsx("div",{className:"section-glow-divider"})," ",i.jsxs("div",{ref:E,style:{borderBottom:"1px solid "+s.border,background:"linear-gradient(180deg,#081420 0%,#08101c 100%)",position:"relative",overflow:"hidden",borderTop:"1px solid rgba(94,196,212,.06)"},children:[" ",i.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg,transparent 0%,rgba(94,196,212,.02) 50%,transparent 100%)",pointerEvents:"none"}})," ",i.jsxs("div",{className:"stats-grid",style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",maxWidth:"1200px",margin:"0 auto"},children:[" ",[{val:U,unit:"",label:"Items Exchanged"},{val:K,unit:"",label:"Certificates Issued"},{val:_,unit:"",label:"Active Students"},{val:Y,unit:"kg",label:"Waste Diverted"}].map(({val:T,unit:w,label:b},Q)=>i.jsxs("div",{className:"stats-cell-hover",style:{textAlign:"center",padding:"1.75rem 1rem",borderRight:Q<3?"1px solid "+s.border:"none",position:"relative"},children:[" ",i.jsxs("div",{className:"stat-num-glow",style:{fontFamily:"'Syne',sans-serif",fontSize:"clamp(1.6rem,3.5vw,2.25rem)",fontWeight:800,color:s.green,letterSpacing:"-.04em",lineHeight:1.1},children:[" ",T,w&&i.jsxs("span",{style:{fontSize:"clamp(.9rem,2vw,1.2rem)",fontWeight:700},children:[" ",w]})]})," ",i.jsxs("div",{style:{fontSize:"clamp(.65rem,.85vw,.78rem)",color:s.muted,letterSpacing:".07em",textTransform:"uppercase",marginTop:".4rem",lineHeight:1.3},children:[" ",b]})," "]},Q))]})," "]})," ",i.jsx("div",{className:"section-glow-divider"})," ",i.jsxs("section",{className:"section-pad",style:{padding:"6rem 2rem 7rem",maxWidth:"1200px",margin:"0 auto",position:"relative"},children:[" ",i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:"3rem",flexWrap:"wrap",gap:"1rem"},children:[" ",i.jsxs("div",{children:[" ",i.jsx(Nt,{children:"How It Works"})," ",i.jsx(kt,{style:{marginBottom:".5rem"},children:"The Re:Cycle System"})," ",i.jsx("p",{style:{color:s.muted,fontSize:"1rem",lineHeight:1.7,maxWidth:"480px",fontWeight:300},children:"From listing to collection — every step verified and certified by MSSC."})," "]})," ",i.jsx(Zt,{onClick:()=>j("how-it-works"),style:{whiteSpace:"nowrap"},children:"Full system details →"})," "]})," ",i.jsxs("div",{ref:R(9),className:"reveal hiw-grid",style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"1px",background:s.border,border:"1px solid "+s.border,borderRadius:"16px",overflow:"hidden",boxShadow:"0 0 60px rgba(0,0,0,.4)"},children:[" ",[{n:"01",title:"Senior Lists",desc:"Upload item details via the web app. Open to 2nd year and above.",color:"#5ec4d4"},{n:"02",title:"MSSC Verifies",desc:'Coordinator inspects physically and marks it "In Stock" at the Canteen Center.',color:"#4ecdc4"},{n:"03",title:"Junior Requests",desc:"Browse the live marketplace and request any in-stock item with one click.",color:"#5ec4d4"},{n:"04",title:"Certificates",desc:"Both parties instantly receive a milestone certificate after every completed exchange.",color:"#fbbf24"}].map(({n:T,title:w,desc:b,color:Q},re)=>i.jsxs("div",{className:"step-card",style:{background:s.card,transition:"background .25s",borderRight:re<3?"1px solid "+s.border:"none",position:"relative"},onMouseEnter:Z=>{Z.currentTarget.style.background="#0c1a28",Z.currentTarget.querySelector(".step-accent-line").style.opacity="1"},onMouseLeave:Z=>{Z.currentTarget.style.background=s.card,Z.currentTarget.querySelector(".step-accent-line").style.opacity="0"},children:[" ",i.jsx("div",{className:"step-accent-line",style:{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(90deg,transparent,"+Q+"66,transparent)",opacity:0,transition:"opacity .3s"}})," ",i.jsxs("div",{className:"step-card-inner",style:{padding:"2.25rem 1.75rem 2rem"},children:[" ",i.jsxs("div",{style:{position:"absolute",top:"1rem",right:"1.25rem",fontFamily:"'Syne',sans-serif",fontSize:"3.5rem",fontWeight:800,color:Q+"0a",lineHeight:1,pointerEvents:"none",userSelect:"none"},children:[" ",T]})," ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:".62rem",fontWeight:700,letterSpacing:".12em",textTransform:"uppercase",color:Q,marginBottom:".5rem",opacity:.8},children:["Step ",T]})," ",i.jsxs("h3",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1.05rem",fontWeight:800,marginBottom:".65rem",color:s.text,lineHeight:1.2},children:[" ",w]})," ",i.jsx("div",{style:{width:"24px",height:"1.5px",background:Q+"55",borderRadius:"100px",marginBottom:".75rem"}})," ",i.jsxs("p",{style:{fontSize:".82rem",color:s.muted,lineHeight:1.7,fontWeight:300},children:[" ",b]})," "]})," "]},T))]})," "]})," ",i.jsx("div",{className:"section-glow-divider"})," ",i.jsxs("section",{style:{padding:"5rem 2rem 6rem",maxWidth:"1200px",margin:"0 auto"},children:[" ",i.jsx(Nt,{children:"Live Listings"})," ",i.jsx(kt,{children:"Available Right Now"})," ",i.jsx("p",{style:{color:s.muted,fontSize:"1.05rem",lineHeight:1.7,maxWidth:"560px",fontWeight:300,marginBottom:"3rem"},children:"Verified items from seniors, ready for a second life. Click any card to view full details."})," ",i.jsxs("div",{ref:R(1),className:"reveal",style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(280px,100%),1fr))",gap:"1.5rem"},children:[" ",u.filter(T=>T.status==="Available").slice(0,6).map(T=>i.jsx(Ol,{item:T,onRequest:c,onOpenDetail:p,saved:C,onToggleSave:v},T.id))]})," ",i.jsxs("div",{style:{textAlign:"center",marginTop:"2.5rem"},children:[" ",i.jsxs(Zt,{onClick:()=>j("marketplace-page"),children:["View All ",u.filter(T=>T.status==="Available").length,"Listings →"]})," "]})," "]})," ",i.jsxs("div",{style:{padding:"5rem 2rem",background:s.surface,borderTop:"1px solid "+s.border,borderBottom:"1px solid "+s.border,position:"relative",overflow:"hidden"},children:[" ",i.jsx("div",{className:"grid-bg",style:{position:"absolute",inset:0,pointerEvents:"none"}})," ",i.jsx("div",{style:{position:"absolute",top:"-100px",right:"-100px",width:"400px",height:"400px",borderRadius:"50%",background:"radial-gradient(circle,#4ecdc408 0%,transparent 70%)",pointerEvents:"none"}})," ",i.jsxs("div",{className:"sdg-grid",style:{maxWidth:"1200px",margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4rem",alignItems:"center",position:"relative",zIndex:1},children:[" ",i.jsxs("div",{ref:R(2),className:"reveal",children:[" ",i.jsx(Nt,{children:"UN SDGs"})," ",i.jsxs(kt,{children:["Built Around",i.jsx("br",{}),i.jsx("span",{style:{color:s.green},children:"Global Goals"})]})," ",i.jsx("p",{style:{color:s.muted,fontSize:"1.05rem",lineHeight:1.7,maxWidth:"560px",fontWeight:300,marginBottom:"2rem"},children:"Re:Cycle directly advances two United Nations Sustainable Development Goals — woven into every exchange on the platform."})," ",i.jsx(ct,{onClick:()=>j("profile"),style:{display:"inline-flex",marginTop:"1rem"},children:"See My Impact Score ↗"})," "]})," ",i.jsxs("div",{ref:R(3),className:"reveal",style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[" ",[["12","Responsible Consumption & Production","Every item exchanged is waste diverted. We track sustainability impact scores for every transaction on the platform.","#5ec4d4"],["04","Quality Education","By making textbooks and lab tools freely accessible, Re:Cycle removes cost barriers for junior students at AEC.","#4ecdc4"]].map(([T,w,b,Q])=>i.jsxs("div",{className:"sdg-goal-row",style:{display:"flex",alignItems:"center",gap:"1rem",padding:"1rem 1.25rem",background:s.card,border:"1px solid "+s.border,borderRadius:"12px",transition:"border-color .2s"},children:[" ",i.jsxs("div",{className:"sdg-icon-box",style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minWidth:"58px",height:"58px",borderRadius:"10px",background:Q+"15",border:"1.5px solid "+Q+"33",flexShrink:0},children:[" ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:".55rem",fontWeight:700,color:Q,letterSpacing:".1em",textTransform:"uppercase",lineHeight:1},children:"SDG"})," ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1.35rem",fontWeight:800,color:Q,lineHeight:1.1},children:[" ",T]})," "]})," ",i.jsxs("div",{children:[i.jsxs("h4",{style:{fontSize:".9rem",fontWeight:700,marginBottom:".2rem"},children:[" ",w]}),i.jsxs("p",{style:{fontSize:".8rem",color:s.muted,lineHeight:1.55},children:[" ",b]})]})," "]},T)),i.jsxs("div",{className:"sdg-goal-row",style:{display:"flex",alignItems:"center",gap:"1rem",padding:"1rem 1.25rem",background:"linear-gradient(135deg,#0a1a26,#060e18)",border:"1px solid #3ba8c433",borderRadius:"12px"},children:[" ",i.jsx("div",{style:{fontSize:"1.5rem",minWidth:"3rem"},children:"🎯"})," ",i.jsxs("div",{children:[i.jsx("h4",{style:{fontSize:".9rem",fontWeight:700,marginBottom:".2rem",color:s.green},children:"Target: December 2026"}),i.jsx("p",{style:{fontSize:".8rem",color:s.muted,lineHeight:1.55},children:"500+ items exchanged · 250+ certificates issued · 1 AEC transformed into a circular economy hub."})]})," "]})," "]})," "]})," "]})," ",i.jsxs("section",{className:"section-pad",style:{padding:"6rem 2rem",maxWidth:"1200px",margin:"0 auto"},children:[" ",i.jsxs("div",{ref:R(4),className:"reveal donate-two-col",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4rem",alignItems:"start"},children:[" ",i.jsxs("div",{children:[" ",i.jsx(Nt,{children:"Seniors"})," ",i.jsx(kt,{children:"Donate an Item"})," ",i.jsx("p",{style:{color:s.muted,fontSize:"1.05rem",fontWeight:300,marginBottom:"2rem"},children:"You've finished using it. A junior needs it. Close the loop."}),i.jsxs("div",{style:{background:s.card,border:"1px solid "+s.border,borderRadius:"16px",padding:"2.5rem"},children:[" ",[["Item Name","text","e.g. Cormen CLRS"],["Category","select",""]].map(([T,w,b],Q)=>i.jsxs("div",{style:{marginBottom:"1rem"},children:[" ",i.jsxs("label",{style:{display:"block",fontSize:".78rem",fontWeight:600,color:s.muted,letterSpacing:".06em",textTransform:"uppercase",marginBottom:".4rem"},children:[" ",T]})," ",w==="select"?i.jsxs("select",{onClick:c,style:{width:"100%",background:s.surface,border:"1px solid "+s.border,borderRadius:"8px",padding:".65rem .9rem",color:s.text,fontFamily:"'DM Sans',sans-serif",fontSize:".9rem"},children:[" ",i.jsx("option",{children:"Books"}),i.jsx("option",{children:"Drawing Instruments"}),i.jsx("option",{children:"Workshop Coat"}),i.jsx("option",{children:"Calculator"}),i.jsx("option",{children:"Laptops & Devices"})," "]}):i.jsx("input",{onClick:c,type:w,placeholder:b,style:{width:"100%",background:s.surface,border:"1px solid "+s.border,borderRadius:"8px",padding:".65rem .9rem",color:s.text,fontFamily:"'DM Sans',sans-serif",fontSize:".9rem"}})]},Q)),i.jsxs("div",{onClick:c,style:{border:"2px dashed "+s.border,borderRadius:"10px",padding:"2rem",textAlign:"center",cursor:"pointer",marginBottom:"1.25rem",transition:"all .2s"},onMouseEnter:T=>{T.currentTarget.style.borderColor=s.green,T.currentTarget.style.background=s.greenDim},onMouseLeave:T=>{T.currentTarget.style.borderColor=s.border,T.currentTarget.style.background="transparent"},children:[" ",i.jsx("div",{style:{fontSize:"2rem",marginBottom:".5rem"},children:"📷"})," ",i.jsxs("div",{style:{fontSize:".85rem",color:s.muted},children:["Click to upload photo of item",i.jsx("br",{}),i.jsx("span",{style:{fontSize:".75rem",opacity:.5},children:"JPG, PNG up to 5MB"})]})," "]})," ",i.jsx(ct,{onClick:c,style:{width:"100%",justifyContent:"center"},children:"Submit for Verification →"})," "]})," "]})," ",i.jsxs("div",{children:[" ",i.jsx(Nt,{children:"Certification"})," ",i.jsx(kt,{children:"Earn Your Certificate"})," ",i.jsx("p",{style:{color:s.muted,fontSize:"1.05rem",fontWeight:300,marginBottom:"2rem"},children:"Both donor and recipient receive a verifiable PDF certificate after every successful exchange."})," ",i.jsxs("div",{className:"cert-preview-card cert-glow-border cert-bg",style:{background:"linear-gradient(135deg,#0a1a26 0%,#060e18 100%)",border:"1px solid #3ba8c444",borderRadius:"16px",padding:"2.5rem",position:"relative",overflow:"hidden",boxShadow:"0 0 80px #5ec4d410"},children:[" ",i.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,height:"3px",background:"linear-gradient(90deg,transparent,#5ec4d4,#4ecdc4,transparent)"}})," ",i.jsxs("div",{style:{position:"relative",textAlign:"center"},children:[" ",i.jsxs("div",{style:{display:"flex",justifyContent:"center",gap:".75rem",marginBottom:"1.5rem"},children:[" ",[["🌱","Standard","#5ec4d4"],["⭐","Silver","#7ba3b0"],["🏆","Golden","#fbbf24"]].map(([T,w,b])=>i.jsxs("div",{style:{textAlign:"center",background:b+"12",border:"1px solid "+b+"35",borderRadius:"12px",padding:".85rem .7rem",minWidth:"80px"},children:[" ",i.jsxs("div",{style:{fontSize:"1.5rem",marginBottom:".3rem"},children:[" ",T]})," ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:".75rem",color:b,letterSpacing:".04em"},children:[" ",w]})," ",i.jsxs("div",{style:{fontSize:".62rem",color:s.muted,marginTop:".2rem"},children:[" ",w==="Standard"?"1st":w==="Silver"?"10th":"25th","exchange"]})," "]},w))]})," ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1rem",letterSpacing:".1em",textTransform:"uppercase",color:s.muted,marginBottom:".35rem"},children:"Certificate of"})," ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.5rem",color:s.text,marginBottom:".5rem"},children:"Sustainability Impact"})," ",i.jsx("p",{style:{fontSize:".85rem",color:s.muted,lineHeight:1.6,marginBottom:"1.5rem"},children:"Issued by MSSC, Assam Engineering College. Verified on the Re:Cycle ledger. SDG 12 aligned."})," ",i.jsxs("div",{style:{display:"flex",gap:".6rem",justifyContent:"center",flexWrap:"wrap",marginBottom:"1.5rem"},children:[" ",["SDG 12 Aligned","MSSC Verified","AEC Endorsed"].map(T=>i.jsxs("span",{style:{background:s.greenDim,border:"1px solid #3ba8c444",borderRadius:"6px",padding:".35rem .75rem",fontSize:".72rem",fontWeight:600,color:s.green},children:[" ",T]},T))]})," ",i.jsx(ct,{onClick:c,style:{justifyContent:"center"},children:"View My Certificates ↗"})," "]})," ",i.jsx("div",{style:{position:"absolute",bottom:0,left:0,right:0,height:"2px",background:"linear-gradient(90deg,transparent,#5ec4d430,transparent)"}})," "]})," "]})," "]})," "]})," ",i.jsxs("div",{className:"reveal",ref:R(5),style:{borderTop:"1px solid "+s.border},children:[" ",i.jsxs("div",{style:{maxWidth:"1200px",margin:"0 auto",padding:"3rem 2rem 2.5rem"},children:[" ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"},children:[" ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".55rem"},children:[" ",i.jsxs("span",{style:{position:"relative",width:"8px",height:"8px",display:"inline-block",flexShrink:0},children:[" ",i.jsx("span",{style:{display:"block",width:"8px",height:"8px",borderRadius:"50%",background:s.green}})," ",i.jsx("span",{className:"ping-ring"})," "]})," ",i.jsx("span",{style:{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:".8rem",letterSpacing:".1em",textTransform:"uppercase",color:s.green},children:"Live Activity"})," "]})," ",i.jsx("div",{style:{flex:1,height:"1px",background:"linear-gradient(90deg,"+s.border+",transparent)"}})," ",i.jsx("span",{style:{fontSize:".7rem",color:s.muted,opacity:.6},children:"Re:Cycle · MSSC Centre"})," "]})," ",i.jsxs("div",{style:{overflow:"hidden",position:"relative",borderRadius:"10px",border:"1px solid "+s.border,background:s.surface},children:[" ",i.jsx("div",{style:{position:"absolute",left:0,top:0,bottom:0,width:"80px",background:"linear-gradient(90deg,"+s.surface+",transparent)",zIndex:2,pointerEvents:"none"}})," ",i.jsx("div",{style:{position:"absolute",right:0,top:0,bottom:0,width:"80px",background:"linear-gradient(-90deg,"+s.surface+",transparent)",zIndex:2,pointerEvents:"none"}})," ",i.jsxs("div",{className:"ticker-track",style:{gap:"0",padding:".85rem 0"},children:[" ",[...I,...I].map((T,w)=>i.jsxs("span",{style:{display:"inline-flex",alignItems:"center",fontSize:".8rem",color:s.muted,flexShrink:0,padding:"0 2.5rem",borderRight:"1px solid "+s.border,whiteSpace:"nowrap"},children:[" ",T]},w))]})," "]})," "]})," "]})," ",i.jsxs("footer",{className:"premium-footer",style:{borderTop:"1px solid "+s.border,background:"linear-gradient(180deg,"+s.surface+",#050b12)"},children:[" ",i.jsxs("div",{style:{padding:"1.5rem 2rem",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:".75rem",borderBottom:"1px solid "+s.border},children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1.1rem",fontWeight:800,color:s.green},children:[" Re",i.jsx("span",{style:{color:s.muted,fontWeight:400},children:":"}),"Cycle ",i.jsx("span",{style:{fontSize:".62rem",marginLeft:".3rem",color:s.muted,fontWeight:500,background:s.card,border:"1px solid "+s.border,borderRadius:"4px",padding:".1rem .3rem",verticalAlign:"middle"},children:"AEC"})," "]})," ",i.jsxs("div",{style:{display:"flex",gap:".4rem",flexWrap:"wrap"},children:[" ",["SDG 12","SDG 4","♻ Circular Economy","Millennium Fellowship 2026"].map(T=>i.jsxs("span",{style:{fontSize:".68rem",fontWeight:600,padding:".2rem .55rem",borderRadius:"100px",background:s.greenDim,border:"1px solid "+s.green+"33",color:s.green,whiteSpace:"nowrap"},children:[" ",T]},T))]})," "]})," ",i.jsxs("div",{className:"footer-bottom-row",style:{padding:"1rem 2rem",display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:".4rem"},children:[" ",i.jsxs("div",{style:{fontSize:".76rem",color:s.muted,lineHeight:1.6},children:[" Built by ",i.jsx("a",{href:"#",style:{color:s.green,textDecoration:"none",fontWeight:600},children:"Priyanuj Das"})," · CSE Coordinator, MSSC · Millennium Fellowship 2026 "]})," ",i.jsx("div",{style:{fontSize:".72rem",color:s.muted,opacity:.7,textAlign:"right"},children:" MSSC Centre · Canteen Top Floor, AEC · Jalukbari, Guwahati "})," "]})," "]})," "]})," "]})}function vp({items:c,onRequest:j,onNav:u,saved:C,onToggleSave:v,onOpenDetail:p}){const[I,E]=G.useState("All"),[D,N]=G.useState(!1),[U,K]=G.useState(""),[_,Y]=G.useState("newest"),[S,R]=G.useState(2e4),[T,w]=G.useState("All"),[b,Q]=G.useState("All"),[re,Z]=G.useState(!1),[H,ie]=G.useState("grid"),xe=["All","Books","Drawing Instruments","Workshop Coat","Calculator","Laptops & Devices"],_e=["All","CSE","ETE","EE","ME","CE","Chemical","IPE","MCA"],he=["All","Excellent","Very Good","Good"],ze={Books:"📚","Drawing Instruments":"📐","Workshop Coat":"🧥",Calculator:"🔢","Laptops & Devices":"💻"},F=c.filter(B=>{const de=I==="All"||B.cat===I,Ne=!D||B.status==="Available",ye=T==="All"||B.dept===T,k=b==="All"||B.cond===b,O=B.price<=S,L=U.toLowerCase(),g=!L||B.title.toLowerCase().includes(L)||B.donor.toLowerCase().includes(L)||B.tags.some(z=>z.includes(L));return de&&Ne&&ye&&k&&O&&g}).sort((B,de)=>_==="price-asc"?B.price-de.price:_==="price-desc"?de.price-B.price:_==="rating"?de.rating-B.rating:_==="free"?B.price-de.price:de.id-B.id),oe=[I!=="All",T!=="All",b!=="All",D,S<2e4].filter(Boolean).length;return i.jsxs("div",{style:{paddingTop:"62px"},children:[" ",i.jsxs("section",{style:{padding:"2rem 2rem 6rem",maxWidth:"1200px",margin:"0 auto"},children:[" ",i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:"1.5rem",flexWrap:"wrap",gap:"1rem"},children:[" ",i.jsxs("div",{children:[" ",i.jsx(Nt,{children:"Marketplace"})," ",i.jsx(kt,{style:{marginBottom:".25rem"},children:"All Listings"})," ",i.jsxs("div",{style:{fontSize:".82rem",color:s.muted},children:[" ",F.length,"of ",c.length,"items"]})," "]})," ",i.jsx(ct,{onClick:()=>u("donate-page"),style:{padding:".5rem 1.1rem",fontSize:".82rem",borderRadius:"6px"},children:"+ Donate Item"})," "]})," ",i.jsxs("div",{className:"filter-bar",style:{display:"flex",gap:".75rem",marginBottom:"1rem",alignItems:"center",flexWrap:"wrap"},children:[" ",i.jsxs("div",{style:{position:"relative",flex:1,minWidth:"220px"},children:[" ",i.jsx("span",{style:{position:"absolute",left:".85rem",top:"50%",transform:"translateY(-50%)",color:s.muted,fontSize:".9rem",pointerEvents:"none"},children:"🔍"})," ",i.jsx("input",{value:U,onChange:B=>K(B.target.value),placeholder:"Search items, donors, tags…",style:{width:"100%",background:s.surface,border:"1px solid "+s.border,borderRadius:"8px",padding:".6rem 1rem .6rem 2.4rem",color:s.text,fontFamily:"'DM Sans',sans-serif",fontSize:".88rem"}})," "]})," ",i.jsxs("select",{className:"sort-select",value:_,onChange:B=>Y(B.target.value),children:[" ",i.jsx("option",{value:"newest",children:"Newest First"})," ",i.jsx("option",{value:"rating",children:"Highest Rated"})," ",i.jsx("option",{value:"price-asc",children:"Price: Low → High"})," ",i.jsx("option",{value:"price-desc",children:"Price: High → Low"})," ",i.jsx("option",{value:"free",children:"Free Items First"})," "]})," ",i.jsxs("button",{onClick:()=>Z(B=>!B),style:{background:re?s.greenDim:"transparent",border:"1px solid "+(re?s.green:s.border),borderRadius:"8px",padding:".5rem .9rem",color:re?s.green:s.muted,fontFamily:"'DM Sans',sans-serif",fontSize:".82rem",fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:".4rem",transition:"all .2s",whiteSpace:"nowrap"},children:[" ⚙ Filters ",oe>0&&i.jsxs("span",{style:{background:s.green,color:"#060d14",borderRadius:"50%",width:"16px",height:"16px",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:".62rem",fontWeight:700},children:[" ",oe]})]})," ",i.jsxs("div",{style:{display:"flex",background:s.surface,border:"1px solid "+s.border,borderRadius:"8px",overflow:"hidden"},children:[" ",[["grid","⊞"],["list","☰"]].map(([B,de])=>i.jsxs("button",{onClick:()=>ie(B),style:{padding:".45rem .7rem",background:H===B?s.greenDim:"transparent",border:"none",color:H===B?s.green:s.muted,cursor:"pointer",fontSize:".9rem",transition:"all .2s"},children:[" ",de]},B))]})," "]})," ",re&&i.jsxs("div",{className:"filter-panel",style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"1rem",background:s.card,border:"1px solid "+s.border,borderRadius:"12px",padding:"1.25rem 1.5rem",marginBottom:"1rem",animation:"slideIn .25s ease both"},children:[" ",i.jsxs("div",{children:[" ",i.jsx("div",{style:{fontSize:".7rem",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:s.muted,marginBottom:".6rem"},children:"Department"})," ",i.jsxs("select",{className:"sort-select",value:T,onChange:B=>w(B.target.value),style:{width:"100%"},children:[" ",_e.map(B=>i.jsxs("option",{children:[" ",B]},B))]})," "]})," ",i.jsxs("div",{children:[" ",i.jsx("div",{style:{fontSize:".7rem",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:s.muted,marginBottom:".6rem"},children:"Condition"})," ",i.jsxs("select",{className:"sort-select",value:b,onChange:B=>Q(B.target.value),style:{width:"100%"},children:[" ",he.map(B=>i.jsxs("option",{children:[" ",B]},B))]})," "]})," ",i.jsxs("div",{children:[" ",i.jsxs("div",{style:{fontSize:".7rem",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:s.muted,marginBottom:".6rem"},children:["Max Price: ",S>=2e4?"Any":"₹"+S.toLocaleString("en-IN")]})," ",i.jsx("input",{type:"range",className:"range-slider",min:0,max:2e4,step:500,value:S,onChange:B=>R(Number(B.target.value))})," "]})," ",i.jsxs("div",{children:[" ",i.jsx("div",{style:{fontSize:".7rem",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:s.muted,marginBottom:".6rem"},children:"Availability"})," ",i.jsxs("label",{style:{display:"flex",alignItems:"center",gap:".6rem",cursor:"pointer"},children:[" ",i.jsxs("div",{onClick:()=>N(B=>!B),style:{width:"36px",height:"20px",borderRadius:"100px",background:D?s.green:s.border,position:"relative",transition:"background .2s",cursor:"pointer",flexShrink:0},children:[" ",i.jsx("div",{style:{position:"absolute",top:"2px",left:D?"18px":"2px",width:"16px",height:"16px",borderRadius:"50%",background:"white",transition:"left .2s"}})," "]})," ",i.jsx("span",{style:{fontSize:".82rem",color:s.muted},children:"Available only"})," "]})," "]})," ",oe>0&&i.jsxs("div",{style:{gridColumn:"1/-1",display:"flex",justifyContent:"flex-end"},children:[" ",i.jsx("button",{onClick:()=>{E("All"),w("All"),Q("All"),N(!1),R(2e4)},style:{background:"none",border:"1px solid "+s.border,borderRadius:"6px",padding:".3rem .75rem",color:s.muted,fontSize:".78rem",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"},children:"Clear all filters"})," "]})]}),i.jsxs("div",{style:{marginBottom:"1.5rem"},children:[" ",i.jsx("div",{style:{fontSize:".68rem",fontWeight:700,letterSpacing:".1em",textTransform:"uppercase",color:s.muted,marginBottom:".6rem"},children:"Category"})," ",i.jsxs("div",{style:{display:"flex",gap:".5rem",flexWrap:"wrap"},children:[" ",xe.map(B=>{const de=I===B;return i.jsxs("button",{onClick:()=>E(B),style:{display:"inline-flex",alignItems:"center",gap:".35rem",padding:".4rem .9rem",borderRadius:"100px",border:"1px solid "+(de?s.green:s.border),background:de?s.greenDim:s.surface,color:de?s.green:s.muted,fontFamily:"'DM Sans',sans-serif",fontSize:".82rem",fontWeight:de?600:400,cursor:"pointer",transition:"all .18s ease",whiteSpace:"nowrap"},children:[" ",ze[B]&&i.jsxs("span",{style:{fontSize:".9rem"},children:[" ",ze[B]]}),B]},B)})]})," "]})," ",F.length===0?i.jsxs("div",{style:{textAlign:"center",padding:"4rem 2rem",color:s.muted},children:[" ",i.jsx("div",{style:{fontSize:"3rem",marginBottom:"1rem"},children:"🔍"})," ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"1.1rem",marginBottom:".5rem"},children:"No items found"})," ",i.jsx("div",{style:{fontSize:".875rem",marginBottom:"1.5rem"},children:"Try adjusting your filters or search term."})," ",i.jsx("button",{onClick:()=>{E("All"),w("All"),Q("All"),N(!1),R(2e4),K("")},style:{background:s.greenDim,border:"1px solid "+s.green+"33",color:s.green,borderRadius:"8px",padding:".5rem 1.25rem",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:".88rem",cursor:"pointer"},children:"Clear filters"})," "]}):H==="grid"?i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(270px,100%),1fr))",gap:"1.5rem"},children:[" ",F.map(B=>i.jsx(Ol,{item:B,onRequest:j,onOpenDetail:p,saved:C,onToggleSave:v},B.id))]}):i.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:".75rem"},children:[" ",F.map(B=>i.jsxs("div",{className:"item-card-wrap",style:{background:s.card,border:"1px solid "+s.border,borderRadius:"12px",display:"flex",alignItems:"center",gap:"1.25rem",padding:"1rem 1.25rem",cursor:"pointer",transition:"all .2s"},onClick:()=>p(B),children:[" ",i.jsxs("div",{style:{width:"52px",height:"52px",borderRadius:"10px",background:"#0a1a26",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.75rem",flexShrink:0},children:[" ",B.emoji]})," ",i.jsxs("div",{style:{flex:1,minWidth:0},children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:".92rem",marginBottom:".2rem",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:[" ",B.title]})," ",i.jsxs("div",{style:{fontSize:".78rem",color:s.muted},children:[" ",B.donor,"· ",B.dept,"· ",B.cond]})," "]})," ",i.jsxs("div",{style:{textAlign:"right",flexShrink:0},children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.05rem",color:B.price===0?s.green:s.text},children:[" ",B.price===0?"Free":"₹"+B.price.toLocaleString("en-IN")]})," ",i.jsxs("span",{style:{fontSize:".7rem",padding:".18rem .55rem",borderRadius:"100px",...Kd[B.status]},children:[" ",B.status]})," "]})," ",i.jsxs("button",{onClick:de=>{de.stopPropagation(),v(B.id)},style:{background:"none",border:"1px solid "+(C.includes(B.id)?"#f87171":s.border),borderRadius:"7px",width:"32px",height:"32px",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:C.includes(B.id)?"#f87171":s.muted,flexShrink:0,fontSize:".9rem",transition:"all .2s"},children:[" ",C.includes(B.id)?"♥":"♡"]})," "]},B.id))]})]})," "]})}const Vd=[{label:"Books / Textbooks",engine:"Textbooks",emoji:"📚",hint:"Semester textbooks, reference books, manuals"},{label:"Drawing Instruments",engine:"Tools",emoji:"📐",hint:"Compass, drafter, set square, T-scale"},{label:"Workshop / Lab Coat",engine:"Tools",emoji:"🧥",hint:"Apron, safety gear, protective clothing"},{label:"Calculator",engine:"Calculators",emoji:"🔢",hint:"Scientific calculators, graphing calculators"},{label:"Lab Equipment",engine:"Lab Equipment",emoji:"🔬",hint:"Multimeter, oscilloscope accessories, breadboard"},{label:"Laptops & Devices",engine:"Lab Equipment",emoji:"💻",hint:"Laptops, tablets, peripherals"},{label:"Notes / Printed Materials",engine:"Textbooks",emoji:"📝",hint:"Hand-written notes, printed slides, study material"},{label:"Workshop Tools",engine:"Tools",emoji:"🔧",hint:"Soldering iron, hand tools, workshop equipment"}],Sp={"Lab Equipment":"#5ec4d4",Tools:"#4ecdc4",Textbooks:"#34d399",Calculators:"#fbbf24"};function bp({onToast:c,onNav:j,user:u,onDonateSubmit:C}){const[v,p]=G.useState(1),[I,E]=G.useState(!1),[D,N]=G.useState(!1),[U,K]=G.useState(!1),[_,Y]=G.useState(!1),[S,R]=G.useState({name:"",category:"",subject:"",condition:"",desc:"",dept:u&&u.dept||"CSE",year:u&&u.year||"3rd Year",price:"0",donationType:"donate"}),T=(F,oe)=>R(B=>({...B,[F]:oe})),w=Vd.find(F=>F.label===S.category),b=w&&w.engine||null,Q=b&&S.condition?Ai({category:b,condition:S.condition,role:"donor"}):null,re=b?Sp[b]:s.green,Z=S.name.trim()&&S.category&&S.condition,H=F=>{if(F===2&&!Z){c("⚠ Missing fields","Please fill all required fields.","⚠");return}if(F===3&&!I){c("📷 Photo required","Please upload a photo of your item first.","📷");return}p(F),window.scrollTo({top:0,behavior:"smooth"})},ie=()=>{N(!0),setTimeout(()=>{N(!1),E(!0)},1200)},xe=()=>{K(!0),setTimeout(()=>{const F={id:"RC-"+String(Date.now()).slice(-4),assetTag:"RC-"+String(Math.floor(1e3+Math.random()*9e3)),title:S.name,category:w&&w.engine||"Textbooks",emoji:w&&w.emoji||"📦",dept:S.dept,year:S.year,condition:S.condition,price:S.donationType==="donate"?0:parseInt(S.price)||0,status:"Pending",donor:u?u.name+" · "+u.dept:"Anonymous",desc:S.desc||S.subject?S.subject+" · ":""+S.condition+" condition.",subject:S.subject,rating:null,reviews:0,tags:[S.dept,S.condition,b||"General"],submittedAt:new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}),score:Q},oe={id:F.assetTag,date:F.submittedAt,emoji:F.emoji,title:S.name,category:w&&w.engine||"Textbooks",condition:S.condition,role:"donor",status:"Pending",recipient:"Awaiting junior assignment",rating:null};C(F,oe,S.donationType),K(!1),c("✅ Item submitted!",'"'+S.name+'" is pending MSSC verification. Score: +'+Q+" pts once confirmed."),p(1),R({name:"",category:"",subject:"",condition:"",desc:"",dept:u&&u.dept||"CSE",year:u&&u.year||"3rd Year",price:"0",donationType:"donate"}),E(!1),j("profile")},900)},_e=F=>{const oe=v>F,B=v===F;return i.jsxs("div",{style:{width:"30px",height:"30px",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:".75rem",fontWeight:700,border:"2px solid "+(oe||B?s.green:s.border),color:oe?"#060d14":B?s.green:s.muted,background:oe?s.green:B?s.greenDim:"transparent",transition:"all .3s",flexShrink:0},children:[" ",oe?"✓":F]})},he={width:"100%",background:s.surface,border:"1px solid "+s.border,borderRadius:"8px",padding:".65rem .9rem",color:s.text,fontFamily:"'DM Sans',sans-serif",fontSize:".9rem",outline:"none"},ze={display:"block",fontSize:".75rem",fontWeight:600,color:s.muted,letterSpacing:".06em",textTransform:"uppercase",marginBottom:".4rem"};return i.jsxs("div",{style:{paddingTop:"76px"},children:[" ",i.jsxs("section",{style:{padding:"2rem 2rem 6rem",maxWidth:"720px",margin:"0 auto"},children:[" ",i.jsx(Nt,{children:"Seniors · Step-by-Step"})," ",i.jsx(kt,{children:"Donate an Item"})," ",i.jsxs("p",{style:{color:s.muted,fontSize:"1rem",fontWeight:300,marginBottom:"2.5rem",lineHeight:1.7},children:[" Complete the three steps below. Your item goes live after MSSC Coordinator verification at ",i.jsx("span",{style:{color:s.green,fontWeight:500},children:" Canteen Top Floor, AEC"}),". "]})," ",i.jsxs("div",{style:{display:"flex",alignItems:"center",marginBottom:"2.5rem"},children:[" ",[1,2,3].map((F,oe)=>i.jsxs("div",{style:{display:"flex",alignItems:"center",flex:oe<2?1:"auto"},children:[" ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".55rem"},children:[" ",_e(F),i.jsxs("span",{style:{fontSize:".78rem",fontWeight:v===F?600:400,color:v===F?s.text:v>F?s.green:s.muted,transition:"color .3s"},children:[" ",["Item Details","Photo Upload","Review & Submit"][oe]]})," "]})," ",oe<2&&i.jsx("div",{style:{flex:1,height:"2px",background:v>F?s.green:s.border,margin:"0 .75rem",transition:"background .5s"}})]},F))]})," ",v===1&&i.jsxs("div",{style:{background:s.card,border:"1px solid "+s.border,borderRadius:"16px",padding:"2.25rem",animation:"slideIn .35s ease both"},children:[" ",i.jsxs("div",{style:{marginBottom:"1.5rem"},children:[" ",i.jsx("label",{style:ze,children:"Listing Type"})," ",i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",background:s.surface,border:"1px solid "+s.border,borderRadius:"10px",overflow:"hidden"},children:[" ",[["donate","🎁","Donate Free","No cost to the recipient"],["sell","💰","Sell at Price","Fair price, MSSC-reviewed"]].map(([F,oe,B,de])=>i.jsxs("button",{onClick:()=>T("donationType",F),style:{padding:".75rem 1rem",background:S.donationType===F?s.greenDim:"transparent",border:"none",color:S.donationType===F?s.green:s.muted,fontFamily:"'DM Sans',sans-serif",cursor:"pointer",transition:"all .2s",textAlign:"left"},children:[" ",i.jsxs("div",{style:{fontWeight:700,fontSize:".9rem",marginBottom:".15rem"},children:[" ",oe,B]})," ",i.jsxs("div",{style:{fontSize:".72rem",opacity:.75},children:[" ",de]})," "]},F))]})," "]})," ",i.jsxs("div",{className:"form-grid",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[" ",i.jsxs("div",{children:[" ",i.jsx("label",{style:ze,children:"Item Name *"})," ",i.jsx("input",{value:S.name,onChange:F=>T("name",F.target.value),placeholder:"e.g. Cormen CLRS 4th Ed.",style:{...he,borderColor:(!S.name&&v>0,s.border)}})," "]})," ",i.jsxs("div",{children:[" ",i.jsx("label",{style:ze,children:"Category *"})," ",i.jsxs("select",{value:S.category,onChange:F=>T("category",F.target.value),style:he,children:[" ",i.jsx("option",{value:"",children:"Select category…"})," ",Vd.map(F=>i.jsxs("option",{value:F.label,children:[" ",F.emoji,F.label]},F.label))]})," ",w&&i.jsxs("div",{style:{fontSize:".7rem",color:s.muted,marginTop:".3rem"},children:["💡 ",w.hint]})]})," "]})," ",i.jsxs("div",{className:"form-grid",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[" ",i.jsxs("div",{children:[" ",i.jsx("label",{style:ze,children:"Subject / Use"})," ",i.jsx("input",{value:S.subject,onChange:F=>T("subject",F.target.value),placeholder:"e.g. Algorithms, Circuit Lab",style:he})," "]})," ",i.jsxs("div",{children:[" ",i.jsx("label",{style:ze,children:"Condition *"})," ",i.jsxs("select",{value:S.condition,onChange:F=>T("condition",F.target.value),style:he,children:[" ",i.jsx("option",{value:"",children:"Select condition…"})," ",[["Excellent","✨ Excellent — Like new, no marks"],["Like New","🌟 Like New — Minimal use"],["Very Good","👍 Very Good — Minor wear only"],["Good","✅ Good — Normal use, fully functional"],["Fair","⚠ Fair — Visible wear, still usable"]].map(([F,oe])=>i.jsxs("option",{value:F,children:[" ",oe]},F))]})," ",zn.includes(S.condition)&&i.jsx("div",{style:{fontSize:".7rem",color:"#fbbf24",marginTop:".3rem"},children:"⭐ +5 MSSC Quality Bonus eligible"})]})," "]})," ",S.donationType==="sell"&&i.jsxs("div",{style:{marginBottom:"1rem"},children:[" ",i.jsx("label",{style:ze,children:"Asking Price (₹)"})," ",i.jsxs("div",{style:{position:"relative"},children:[" ",i.jsx("span",{style:{position:"absolute",left:".9rem",top:"50%",transform:"translateY(-50%)",color:s.muted,fontWeight:600},children:"₹"})," ",i.jsx("input",{type:"number",min:"0",value:S.price,onChange:F=>T("price",F.target.value),placeholder:"500",style:{...he,paddingLeft:"2rem"}})," "]})," ",i.jsx("div",{style:{fontSize:".72rem",color:s.muted,marginTop:".3rem"},children:" 💡 Recommended: ≤50% of original price. MSSC Coordinator will review for fairness. "})," "]}),i.jsxs("div",{style:{marginBottom:"1rem"},children:[" ",i.jsx("label",{style:ze,children:"Description"})," ",i.jsx("textarea",{value:S.desc,onChange:F=>T("desc",F.target.value),rows:3,placeholder:"Describe the item's condition, edition, what's included, any damage…",style:{...he,resize:"vertical",lineHeight:1.6}})," "]})," ",i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1.75rem"},children:[" ",i.jsxs("div",{children:[" ",i.jsx("label",{style:ze,children:"Your Department"})," ",i.jsxs("select",{value:S.dept,onChange:F=>T("dept",F.target.value),style:he,children:[" ",["CSE","ETE","EE","ME","CE","Chemical","IPE","IE","MCA","MTech"].map(F=>i.jsxs("option",{children:[" ",F]},F))]})," "]})," ",i.jsxs("div",{children:[" ",i.jsx("label",{style:ze,children:"Your Year"})," ",i.jsxs("select",{value:S.year,onChange:F=>T("year",F.target.value),style:he,children:[" ",["2nd Year","3rd Year","4th Year","MCA","MTech","Alumni"].map(F=>i.jsxs("option",{children:[" ",F]},F))]})," "]})," "]})," ",Q!==null&&i.jsxs("div",{style:{background:re+"12",border:"1px solid "+re+"33",borderRadius:"12px",padding:"1.1rem 1.4rem",marginBottom:"1.5rem",display:"flex",alignItems:"center",gap:"1.25rem",animation:"slideIn .3s ease both"},children:[" ",i.jsxs("div",{style:{textAlign:"center",minWidth:"56px"},children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:"2rem",fontWeight:800,color:re,lineHeight:1},children:[" + ",Q]})," ",i.jsx("div",{style:{fontSize:".6rem",color:s.muted,textTransform:"uppercase",letterSpacing:".06em"},children:"pts"})," "]})," ",i.jsxs("div",{children:[" ",i.jsx("div",{style:{fontWeight:700,fontSize:".88rem",color:re,marginBottom:".25rem"},children:" Estimated Impact Score "})," ",i.jsxs("div",{style:{fontSize:".75rem",color:s.muted,lineHeight:1.6},children:[" ",b,"(",En[b],"base) × Donor ×1.2 ",zn.includes(S.condition)?" + 5 quality bonus":""," ","=",i.jsxs("strong",{style:{color:re},children:[" ",Q,"pts"]})," toward your impact score "]})," "]})," ",i.jsx("div",{style:{marginLeft:"auto",fontSize:"1.5rem"},children:"🌱"})," "]}),i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[" ",i.jsxs("div",{style:{fontSize:".75rem",color:s.muted},children:[" ",Z?i.jsx("span",{style:{color:s.green},children:"✓ All required fields filled"}):"* Required fields must be filled"]})," ",i.jsx(ct,{onClick:()=>H(2),style:{opacity:Z?1:.6},children:"Continue →"})," "]})," "]}),v===2&&i.jsxs("div",{style:{background:s.card,border:"1px solid "+s.border,borderRadius:"16px",padding:"2.25rem",animation:"slideIn .35s ease both"},children:[" ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"1.05rem",marginBottom:"1.25rem"},children:" 📷 Upload Item Photo "})," ",I?i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem",background:"#0a1a26",border:"1px solid "+s.green+"44",borderRadius:"12px",padding:"1.1rem 1.4rem",marginBottom:"1.25rem"},children:[" ",i.jsxs("span",{style:{fontSize:"2.5rem"},children:[" ",w&&w.emoji||"📦"]})," ",i.jsxs("div",{style:{flex:1},children:[" ",i.jsxs("div",{style:{fontSize:".9rem",fontWeight:600,marginBottom:".2rem"},children:[" ",(S.name||"item").replace(/\s+/g,"_").toLowerCase(),".jpg "]})," ",i.jsx("div",{style:{fontSize:".78rem",color:s.muted},children:"Photo uploaded · Ready for MSSC verification"})," "]})," ",i.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:".3rem"},children:[" ",i.jsx("span",{style:{color:s.green,fontSize:"1.4rem"},children:"✓"})," ",i.jsx("button",{onClick:()=>E(!1),style:{fontSize:".65rem",color:s.muted,background:"none",border:"1px solid "+s.border,borderRadius:"4px",padding:".15rem .4rem",cursor:"pointer"},children:" Replace "})," "]})," "]}):i.jsxs("div",{onClick:ie,onDragOver:F=>{F.preventDefault(),Y(!0)},onDragLeave:()=>Y(!1),onDrop:F=>{F.preventDefault(),Y(!1),ie()},style:{border:"2px dashed "+(_?s.green:s.border),borderRadius:"12px",padding:"3rem 2rem",textAlign:"center",cursor:"pointer",background:_?s.greenDim:"transparent",transition:"all .2s",marginBottom:"1.25rem"},children:[" ",i.jsxs("div",{style:{fontSize:"3rem",marginBottom:".75rem"},children:[" ",D?"⏳":"📷"]})," ",D?i.jsxs(i.Fragment,{children:[i.jsx("div",{style:{fontSize:".9rem",fontWeight:600,marginBottom:".3rem"},children:"Uploading…"})," ",i.jsxs("div",{style:{height:"4px",background:s.border,borderRadius:"100px",overflow:"hidden",maxWidth:"200px",margin:"0 auto"},children:[" ",i.jsx("div",{style:{height:"100%",background:s.green,borderRadius:"100px",animation:"progressFill 1.2s ease both"}})," "]})]}):i.jsxs(i.Fragment,{children:[i.jsx("div",{style:{fontSize:".9rem",fontWeight:500,color:s.muted,marginBottom:".3rem"},children:" Click or drag & drop a photo "})," ",i.jsx("div",{style:{fontSize:".75rem",color:s.muted,opacity:.65},children:"JPG, PNG · Max 5MB · Required for MSSC verification"})]})]}),i.jsx("p",{style:{fontSize:".82rem",color:s.muted,lineHeight:1.7,marginBottom:"1.5rem",background:s.surface,border:"1px solid "+s.border,borderRadius:"8px",padding:".85rem 1rem"},children:" 📸 A clear, well-lit photo helps MSSC Coordinators verify faster and helps juniors understand the item's real condition. Tip: photograph against a plain white surface. "})," ",i.jsxs("div",{style:{display:"flex",gap:".75rem"},children:[" ",i.jsx(Zt,{onClick:()=>p(1),style:{padding:".5rem 1.1rem",fontSize:".85rem",borderRadius:"8px"},children:"← Back"})," ",i.jsxs(ct,{onClick:()=>H(3),style:{opacity:I?1:.6},children:[" ",I?"Continue →":"Upload photo first"]})," "]})," "]}),v===3&&i.jsxs("div",{style:{background:s.card,border:"1px solid "+s.border,borderRadius:"16px",padding:"2.25rem",animation:"slideIn .35s ease both"},children:[" ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"1.05rem",marginBottom:"1.25rem"},children:" 📋 Review & Confirm "})," ",i.jsxs("div",{style:{background:s.surface,border:"1px solid "+s.border,borderRadius:"12px",padding:"1.5rem",marginBottom:"1.25rem"},children:[" ",i.jsx("div",{style:{fontSize:".72rem",textTransform:"uppercase",letterSpacing:".09em",color:s.muted,marginBottom:"1.25rem",fontWeight:700},children:"Submission Summary"})," ",i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[" ",[["Item Name",S.name],["Category",S.category?(w&&w.emoji||"")+" "+S.category:"—"],["Condition",S.condition],["Listing",S.donationType==="donate"?"🎁 Free Donation":"💰 For Sale · ₹"+S.price],["Department",S.dept+" · "+S.year],["Subject",S.subject||"—"]].map(([F,oe])=>i.jsxs("div",{children:[" ",i.jsxs("div",{style:{fontSize:".68rem",color:s.muted,textTransform:"uppercase",letterSpacing:".06em",marginBottom:".2rem"},children:[" ",F]})," ",i.jsxs("div",{style:{fontWeight:600,fontSize:".88rem",color:s.text},children:[" ",oe]})," "]},F))]})," ",S.desc&&i.jsxs("div",{style:{borderTop:"1px solid "+s.border,paddingTop:"1rem",marginTop:".25rem"},children:[" ",i.jsx("div",{style:{fontSize:".68rem",color:s.muted,textTransform:"uppercase",letterSpacing:".06em",marginBottom:".3rem"},children:"Description"})," ",i.jsxs("div",{style:{fontSize:".85rem",color:s.text,lineHeight:1.6},children:[" ",S.desc]})," "]})]})," ",Q!==null&&i.jsxs("div",{style:{background:re+"12",border:"1px solid "+re+"33",borderRadius:"10px",padding:"1rem 1.25rem",marginBottom:"1.25rem",display:"flex",alignItems:"center",gap:"1rem"},children:[" ",i.jsx("span",{style:{fontSize:"1.5rem"},children:"🌱"})," ",i.jsxs("div",{children:[" ",i.jsxs("div",{style:{fontSize:".82rem",fontWeight:700,color:re},children:[" + ",Q,"Impact Points will be credited to your profile "]})," ",i.jsx("div",{style:{fontSize:".72rem",color:s.muted,marginTop:".15rem"},children:" Once MSSC Coordinator confirms physical inspection · Certificate issued automatically "})," "]})," ",i.jsxs("div",{style:{marginLeft:"auto",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.8rem",color:re},children:[" + ",Q]})," "]}),i.jsxs("div",{style:{background:"#fbbf2410",border:"1px solid #fbbf2430",borderRadius:"10px",padding:"1rem 1.25rem",marginBottom:"1.75rem",lineHeight:1.7},children:[" ",i.jsxs("div",{style:{fontSize:".82rem",color:s.amber},children:[" ⚠ ",i.jsx("strong",{children:"Next step after submission:"})," An MSSC Coordinator will review your listing and contact you to bring the item to ",i.jsx("strong",{children:" MSSC Centre, Canteen Top Floor, AEC"})," for physical verification. "]})," ",i.jsx("div",{style:{fontSize:".75rem",color:s.muted,marginTop:".4rem"},children:" Mon – Sat · 11:00 am – 4:00 pm · Bring your AEC ID card "})," "]})," ",i.jsxs("div",{style:{display:"flex",gap:".75rem"},children:[" ",i.jsx(Zt,{onClick:()=>p(2),style:{padding:".5rem 1.1rem",fontSize:".85rem",borderRadius:"8px"},children:"← Back"})," ",i.jsxs(ct,{onClick:xe,style:{display:"flex",alignItems:"center",gap:".5rem",opacity:U?.7:1},children:[" ",U?i.jsxs(i.Fragment,{children:[i.jsx("div",{style:{width:"14px",height:"14px",borderRadius:"50%",border:"2px solid rgba(255,255,255,.3)",borderTopColor:"#fff",animation:"spin .6s linear infinite"}}),"Submitting…"]}):"✅ Submit for Verification"]})," "]})," "]})]})," "]})}const fr=({label:c,val:j,max:u,color:C=s.green})=>i.jsxs("div",{style:{marginBottom:"1.25rem"},children:[" ",i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".5rem"},children:[" ",i.jsxs("span",{style:{fontSize:".82rem",fontWeight:600},children:[" ",c]})," ",i.jsxs("span",{style:{fontSize:".82rem",color:s.muted},children:[" ",j,"/ ",u]})," "]})," ",i.jsxs("div",{style:{height:"6px",background:s.border,borderRadius:"100px",overflow:"hidden"},children:[" ",i.jsx("div",{style:{height:"100%",borderRadius:"100px",background:C,width:Math.min(100,j/u*100)+"%",transition:"width 1.2s ease"}})," "]})," "]}),wp=(c,j)=>{const v=document.createElement("canvas");v.width=1122,v.height=794;const p=v.getContext("2d"),I=p.createLinearGradient(0,0,1122,794);I.addColorStop(0,"#060d14"),I.addColorStop(1,"#0a1a26"),p.fillStyle=I,p.fillRect(0,0,1122,794),p.strokeStyle="rgba(30,45,69,0.6)",p.lineWidth=1;for(let b=0;b<1122;b+=60)p.beginPath(),p.moveTo(b,0),p.lineTo(b,794),p.stroke();for(let b=0;b<794;b+=60)p.beginPath(),p.moveTo(0,b),p.lineTo(1122,b),p.stroke();const E=c.color===s.green?"#5ec4d4":c.color==="#7ba3b0"?"#7ba3b0":"#fbbf24",D=p.createLinearGradient(0,0,1122,0);D.addColorStop(0,"transparent"),D.addColorStop(.3,E),D.addColorStop(.7,E),D.addColorStop(1,"transparent"),p.fillStyle=D,p.fillRect(0,0,1122,5),p.fillRect(0,789,1122,5),p.strokeStyle=E+"55",p.lineWidth=2,p.strokeRect(24,24,1074,746),[[30,30],[1092,30],[30,764],[1092,764]].forEach(([b,Q])=>{p.fillStyle=E,p.beginPath(),p.arc(b,Q,4,0,Math.PI*2),p.fill()});const N=p.createRadialGradient(1122/2,794/2,0,1122/2,794/2,320);N.addColorStop(0,E+"08"),N.addColorStop(1,"transparent"),p.fillStyle=N,p.fillRect(0,0,1122,794),p.font="64px serif",p.textAlign="center",p.fillText(c.icon,1122/2,160),p.fillStyle="rgba(148,163,184,0.8)",p.font="bold 13px sans-serif",p.letterSpacing="8px",p.fillText("CERTIFICATE OF",1122/2,210),p.fillStyle="#e8f4f8",p.font="bold 42px sans-serif",p.letterSpacing="2px",p.fillText("SUSTAINABILITY IMPACT",1122/2,268),p.strokeStyle=E+"66",p.lineWidth=1,p.beginPath(),p.moveTo(1122/2-200,290),p.lineTo(1122/2+200,290),p.stroke(),p.fillStyle="rgba(148,163,184,0.7)",p.font="16px sans-serif",p.letterSpacing="0px",p.fillText("This certifies that",1122/2,330),p.fillStyle=E,p.font="bold 34px sans-serif",p.fillText(j.name,1122/2,378),p.fillStyle="rgba(148,163,184,0.75)",p.font="15px sans-serif",p.fillText(j.dept+" Department · Roll No. "+j.roll+" · Assam Engineering College",1122/2,412),p.fillStyle="#e8f4f8",p.font="17px sans-serif",p.fillText("has successfully completed: "+c.sub,1122/2,452);const U=c.tags,K=130,_=28,Y=14;let R=(1122-(U.length*K+(U.length-1)*Y))/2;U.forEach(b=>{p.fillStyle=E+"22",p.strokeStyle=E+"55",p.lineWidth=1,kp(p,R,475,K,_,6),p.fillStyle=E,p.font="bold 11px sans-serif",p.fillText(b,R+K/2,494),R+=K+Y}),p.strokeStyle="rgba(30,45,69,0.8)",p.lineWidth=1,p.beginPath(),p.moveTo(60,560),p.lineTo(1062,560),p.stroke(),p.fillStyle="rgba(148,163,184,0.6)",p.font="12px sans-serif",p.textAlign="left",p.fillText("Issued by",80,590),p.fillStyle="#e8f4f8",p.font="bold 14px sans-serif",p.fillText("MSSC · Assam Engineering College",80,610),p.fillStyle="rgba(148,163,184,0.5)",p.font="12px sans-serif",p.fillText(c.meta.split("·").slice(-1)[0].trim(),80,628),p.textAlign="center",p.fillStyle=E,p.font="bold 13px sans-serif",p.fillText("UN SDG 12 · Responsible Consumption",1122/2,595),p.fillStyle="rgba(148,163,184,0.55)",p.font="11px sans-serif",p.fillText("Millennium Fellowship 2026 · Re:Cycle Platform",1122/2,615),p.textAlign="right",p.fillStyle="rgba(148,163,184,0.6)",p.font="12px sans-serif",p.fillText("Impact Score",1042,590),p.fillStyle=E,p.font="bold 28px sans-serif",p.fillText(String(c.score),1042,622);const T=v.toDataURL("image/png"),w=document.createElement("a");w.href=T,w.download="ReCycle_Certificate_"+j.name.replace(/\s+/g,"_")+"_"+c.tier+".png",w.click()},kp=(c,j,u,C,v,p)=>{c.beginPath(),c.moveTo(j+p,u),c.lineTo(j+C-p,u),c.quadraticCurveTo(j+C,u,j+C,u+p),c.lineTo(j+C,u+v-p),c.quadraticCurveTo(j+C,u+v,j+C-p,u+v),c.lineTo(j+p,u+v),c.quadraticCurveTo(j,u+v,j,u+v-p),c.lineTo(j,u+p),c.quadraticCurveTo(j,u,j+p,u),c.closePath(),c.fill(),c.stroke()},jp=async(c,j,u)=>{const C="🏆 "+j.name+' earned the "'+c.sub+'" certificate on Re:Cycle — the circular economy platform of MSSC, Assam Engineering College. Impact Score: '+c.score+" · "+c.tags.filter(p=>p.startsWith("SDG")).join(", ")+" #SDG12 #AEC #Sustainability",v=window.location.href;if(navigator.share)try{await navigator.share({title:"Re:Cycle Sustainability Certificate",text:C,url:v})}catch(p){p.name!=="AbortError"&&Yd(C+`
`+v,u)}else Yd(C+`
`+v,u)},Yd=(c,j)=>{navigator.clipboard.writeText(c).then(()=>{j("🔗 Copied to clipboard!","Share link + message ready to paste.")}).catch(()=>{j("🔗 Share text ready",c.slice(0,80)+"…")})};function Cp({certs:c,user:j,expandBreakdown:u,setExpand:C}){const[v,p]=G.useState(null),[I,E]=G.useState(null),[D,N]=G.useState(null),U=G.useRef(),K=(S,R)=>{clearTimeout(U.current),N({text:S,sub:R}),U.current=setTimeout(()=>N(null),3e3)},_=(S,R)=>{p(R),setTimeout(()=>{wp(S,j),p(null)},600)},Y=async(S,R)=>{E(R),await jp(S,j,K),E(null)};return i.jsxs("div",{style:{animation:"slideIn .3s ease both"},children:[" ",c.map((S,R)=>{const T=u===S.id,w=S.breakdown;return i.jsxs("div",{className:"cert-card-wrap cert-card",style:{background:"linear-gradient(135deg,#0a1a26,#0a1620)",border:"1px solid "+S.color+"44",borderRadius:"14px",padding:"1.75rem 2rem",position:"relative",overflow:"hidden",marginBottom:"1rem",transition:"all .2s",animation:"milestoneUnlock .4s "+R*.08+"s ease both"},children:[" ",i.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,height:"3px",background:"linear-gradient(90deg,transparent,"+S.color+",transparent)"}})," ",i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"1rem"},children:[" ",i.jsxs("div",{style:{flex:1,minWidth:0},children:[" ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".6rem",marginBottom:".4rem"},children:[" ",i.jsxs("span",{style:{fontSize:"1.25rem"},children:[" ",S.icon]})," ",i.jsxs("span",{style:{fontSize:".68rem",fontWeight:700,letterSpacing:".09em",textTransform:"uppercase",color:S.color,padding:".2rem .6rem",background:S.color+"18",border:"1px solid "+S.color+"44",borderRadius:"100px"},children:[" ",S.tier,"· ",S.tierLabel]})," "]})," ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1rem",fontWeight:700,marginBottom:".2rem"},children:[" ",S.title]})," ",i.jsxs("div",{style:{fontSize:".82rem",color:S.color,fontWeight:600,marginBottom:".2rem"},children:[" ",S.sub]})," ",i.jsxs("div",{style:{fontSize:".78rem",color:s.muted,marginBottom:".75rem"},children:[" ",S.meta]})," ",i.jsxs("div",{style:{display:"flex",gap:".4rem",flexWrap:"wrap",marginBottom:".9rem"},children:[" ",S.tags.map(b=>i.jsxs("span",{style:{fontSize:".66rem",fontWeight:600,padding:".18rem .52rem",borderRadius:"4px",background:b.startsWith("SDG")?"#3ba8c420":s.greenDim,color:b.startsWith("SDG")?"#7ed8d0":s.green,border:"1px solid "+b.startsWith("SDG")?"#3ba8c433":"#5ec4d422"},children:[" ",b]},b))]})," ",i.jsxs("button",{onClick:()=>C(T?null:S.id),style:{display:"inline-flex",alignItems:"center",gap:".4rem",fontSize:".74rem",color:s.muted,background:"none",border:"1px solid "+s.border,borderRadius:"6px",padding:".3rem .75rem",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",marginBottom:".85rem",transition:"all .2s"},onMouseEnter:b=>{b.currentTarget.style.borderColor=S.color,b.currentTarget.style.color=S.color},onMouseLeave:b=>{b.currentTarget.style.borderColor=s.border,b.currentTarget.style.color=s.muted},children:[" ",T?"▲ Hide score formula":"▼ How this score was calculated"]})," ",T&&i.jsxs("div",{style:{background:s.bg,border:"1px solid "+s.border,borderRadius:"10px",padding:"1rem 1.25rem",marginBottom:".9rem",animation:"slideIn .2s ease both"},children:[" ",i.jsx("div",{style:{fontSize:".72rem",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:s.muted,marginBottom:".75rem"},children:"Score Formula · calculateImpactScore()"})," ",[{label:"Base points — "+w.category,val:w.base,color:s.text,suffix:"pts",op:""},{label:"Role multiplier — "+w.role=="donor"?"Donor ×1.2 (circular supply bonus)":"Recipient ×1.0",val:w.role==="donor"?"+"+Math.round(w.base*.2):"—",color:w.role==="donor"?"#34d399":s.muted,suffix:w.role==="donor"?"pts":"",op:""},{label:"MSSC quality bonus — "+w.condition+zn.includes(w.condition)?" ✓":"",val:w.conditionBonus>0?"+"+w.conditionBonus:"—",color:w.conditionBonus>0?"#fbbf24":s.muted,suffix:w.conditionBonus>0?"pts":"",op:""}].map((b,Q)=>i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr auto",padding:".45rem 0",borderBottom:Q<2?"1px solid "+s.border:"none",gap:".5rem",alignItems:"center"},children:[" ",i.jsxs("span",{style:{fontSize:".78rem",color:s.muted},children:[" ",b.label]})," ",i.jsxs("span",{style:{fontSize:".82rem",fontWeight:700,color:b.color,textAlign:"right",whiteSpace:"nowrap"},children:[" ",b.val,b.suffix?" "+b.suffix:""]})," "]},Q)),i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr auto",marginTop:".6rem",padding:".5rem .75rem",background:S.color+"12",borderRadius:"8px",border:"1px solid "+S.color+"33",gap:".5rem",alignItems:"center"},children:[" ",i.jsx("span",{style:{fontSize:".8rem",fontWeight:700},children:"Total Impact Score"})," ",i.jsxs("span",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1.1rem",fontWeight:800,color:S.color},children:[" ",S.score,"pts "]})," "]})," ",i.jsxs("div",{style:{marginTop:".75rem",fontSize:".68rem",color:s.muted,fontFamily:"monospace",background:s.surface,border:"1px solid "+s.border,borderRadius:"6px",padding:".5rem .75rem",lineHeight:1.7},children:[" ",i.jsx("span",{style:{color:"#4ecdc4"},children:"calculateImpactScore"}),"(","{",i.jsx("br",{}),"     category: ",i.jsxs("span",{style:{color:"#fbbf24"},children:['"',w.category,'" ']}),", ",i.jsx("br",{}),"     condition: ",i.jsxs("span",{style:{color:"#fbbf24"},children:['"',w.condition,'" ']}),", ",i.jsx("br",{}),"     role: ",i.jsxs("span",{style:{color:"#fbbf24"},children:['"',w.role,'" ']}),i.jsx("br",{})," ","}",") → ",i.jsxs("span",{style:{color:"#34d399"},children:[" ",S.score]})," "]})," "]}),i.jsxs("div",{style:{display:"flex",gap:".6rem",flexWrap:"wrap"},children:[" ",i.jsxs("button",{onClick:()=>_(S,R),disabled:v===R,style:{display:"inline-flex",alignItems:"center",gap:".4rem",fontSize:".78rem",color:v===R?s.muted:"#060d14",background:v===R?s.border:S.color,border:"none",borderRadius:"6px",padding:".4rem .95rem",cursor:v===R?"wait":"pointer",fontFamily:"'DM Sans',sans-serif",fontWeight:700,transition:"all .2s"},onMouseEnter:b=>{v!==R&&(b.currentTarget.style.opacity=".85",b.currentTarget.style.transform="translateY(-1px)")},onMouseLeave:b=>{b.currentTarget.style.opacity="1",b.currentTarget.style.transform=""},children:[" ",v===R?i.jsxs(i.Fragment,{children:[i.jsx("div",{style:{width:"12px",height:"12px",borderRadius:"50%",border:"2px solid rgba(255,255,255,.3)",borderTopColor:"#fff",animation:"spin .6s linear infinite"}}),"Generating…"]}):i.jsx(i.Fragment,{children:"⬇ Download Certificate"})]})," ",i.jsxs("button",{onClick:()=>Y(S,R),disabled:I===R,style:{display:"inline-flex",alignItems:"center",gap:".4rem",fontSize:".78rem",color:I===R?s.muted:s.text,background:"none",border:"1px solid "+I===R?s.border:"rgba(255,255,255,.15)",borderRadius:"6px",padding:".4rem .95rem",cursor:I===R?"wait":"pointer",fontFamily:"'DM Sans',sans-serif",fontWeight:500,transition:"all .2s"},onMouseEnter:b=>{I!==R&&(b.currentTarget.style.borderColor=s.green,b.currentTarget.style.color=s.green)},onMouseLeave:b=>{b.currentTarget.style.borderColor="rgba(255,255,255,.15)",b.currentTarget.style.color=s.text},children:[" ",I===R?"🔗 Sharing…":"🔗 Share Certificate"]})," "]})," "]})," ",i.jsxs("div",{style:{textAlign:"right",flexShrink:0,minWidth:"110px"},children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:"3rem",fontWeight:800,color:S.color,lineHeight:1,animation:"scorePop .5s ease both",textShadow:"0 0 24px "+S.color+"66"},children:[" ",S.score]})," ",i.jsx("div",{style:{fontSize:".65rem",color:s.muted,textTransform:"uppercase",letterSpacing:".07em",marginBottom:"1rem"},children:" Impact Score "})," ",i.jsxs("div",{style:{minWidth:"110px"},children:[" ",i.jsxs("div",{style:{fontSize:".62rem",color:s.muted,marginBottom:".3rem",textAlign:"right"},children:[" ",S.progress.label]})," ",i.jsxs("div",{style:{height:"4px",background:s.border,borderRadius:"100px",overflow:"hidden"},children:[" ",i.jsx("div",{style:{height:"100%",background:"linear-gradient(90deg,"+S.color+"99,"+S.color+")",width:S.progress.val/S.progress.max*100+"%",borderRadius:"100px",transition:"width 1.2s cubic-bezier(.4,0,.2,1)"}})," "]})," ",i.jsxs("div",{style:{fontSize:".6rem",color:s.muted,marginTop:".2rem",textAlign:"right"},children:[" ",S.progress.val,"/ ",S.progress.max]})," "]})," "]})," "]})," "]},S.id)}),D&&i.jsxs("div",{style:{position:"fixed",bottom:"2rem",left:"50%",transform:"translateX(-50%)",zIndex:400,background:s.card,border:"1px solid "+s.green,borderRadius:"12px",padding:".85rem 1.5rem",display:"flex",alignItems:"center",gap:".75rem",boxShadow:"0 8px 30px #000a",animation:"toastIn .3s ease both",whiteSpace:"nowrap"},children:[" ",i.jsx("span",{style:{fontSize:"1rem"},children:"✅"})," ",i.jsxs("div",{children:[" ",i.jsxs("div",{style:{fontSize:".875rem",fontWeight:600},children:[" ",D.text]})," ",D.sub&&i.jsxs("div",{style:{fontSize:".75rem",color:s.muted},children:[" ",D.sub]})]})," "]})]})}function Ep({active:c}){const j=Array.from({length:60},(u,C)=>({id:C,left:Math.random()*100,delay:Math.random()*2,dur:2.5+Math.random()*2,color:["#5ec4d4","#fbbf24","#f87171","#4ecdc4","#34d399","#f472b6"][C%6],size:6+Math.random()*8,shape:C%3===0?"circle":"rect"}));return c?i.jsxs("div",{style:{position:"fixed",inset:0,pointerEvents:"none",zIndex:9998,overflow:"hidden"},children:[" ",j.map(u=>i.jsx("div",{style:{position:"absolute",top:"-20px",left:u.left+"%",width:u.size+"px",height:u.size+"px",background:u.color,borderRadius:u.shape==="circle"?"50%":"2px",animation:"confettiFall "+u.dur+"s "+u.delay+"s ease-in forwards",opacity:0}},u.id))]}):null}function zp({totalExchanges:c,onUnlock:j}){const[u,C]=G.useState(!1),[v,p]=G.useState(null),I=G.useRef(),E=Jt.find(R=>c<R.exchanges)||Jt[Jt.length-1],D=Jt.slice().reverse().find(R=>c>=R.exchanges)||Jt[0],N=c>=25,U=E.exchanges,_=Math.min(c,U)/U*100,Y=D.color;G.useEffect(()=>{const R=setTimeout(()=>C(!0),100);return()=>clearTimeout(R)},[]),G.useEffect(()=>{const R=Jt.find(T=>c===T.exchanges);R&&(p(R),j&&j())},[c]);const S=N?0:E.exchanges-c;return i.jsxs("div",{style:{background:s.card,border:"1px solid "+s.border,borderRadius:"14px",padding:"1.5rem 1.75rem",marginBottom:"1.5rem",position:"relative",overflow:"hidden"},children:[" ",i.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(90deg,transparent,"+Y+",transparent)"}})," ",v&&i.jsxs("div",{style:{background:v.color+"18",border:"1px solid "+v.color+"55",borderRadius:"10px",padding:".75rem 1.1rem",marginBottom:"1.25rem",display:"flex",alignItems:"center",gap:".75rem",animation:"milestoneUnlock .5s ease both"},children:[" ",i.jsxs("span",{style:{fontSize:"1.5rem"},children:[" ",v.icon]})," ",i.jsxs("div",{children:[" ",i.jsxs("div",{style:{fontWeight:700,fontSize:".9rem",color:v.color},children:[" ",v.tier,"Tier Unlocked !"]})," ",i.jsxs("div",{style:{fontSize:".78rem",color:s.muted},children:[" ",v.label,"— Certificate auto-generated ✓"]})," "]})," "]}),i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"1rem",flexWrap:"wrap",gap:".5rem"},children:[" ",i.jsxs("div",{children:[" ",i.jsx("div",{style:{fontSize:".72rem",fontWeight:700,letterSpacing:".09em",textTransform:"uppercase",color:s.muted,marginBottom:".3rem"},children:"Milestone Progress"})," ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1rem",display:"flex",alignItems:"center",gap:".5rem"},children:[" ",i.jsxs("span",{style:{color:D.color},children:[" ",D.icon]})," ",i.jsxs("span",{children:[" ",D.label]})," ",!N&&i.jsxs(i.Fragment,{children:[" ",i.jsx("span",{style:{color:s.muted,fontWeight:400,fontSize:".85rem"},children:"→"})," ",i.jsxs("span",{style:{color:E.color,opacity:.7},children:[" ",E.icon,E.tier]})," "]})]})," "]})," ",i.jsxs("div",{style:{textAlign:"right"},children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1.6rem",fontWeight:800,color:Y,lineHeight:1,animation:u?"scorePop .5s .1s ease both":"none"},children:[" ",c]})," ",i.jsxs("div",{style:{fontSize:".68rem",color:s.muted,textTransform:"uppercase",letterSpacing:".06em"},children:[" ",N?"max tier":"total exchanges"]})," "]})," "]})," ",i.jsxs("div",{style:{height:"10px",background:s.border,borderRadius:"100px",overflow:"hidden",marginBottom:".65rem",position:"relative"},children:[" ",i.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(90deg,transparent,"+Y+"22)",borderRadius:"100px"}})," ",i.jsxs("div",{ref:I,style:{height:"100%",borderRadius:"100px",background:"linear-gradient(90deg,"+Y+"cc,"+Y+")",width:u?_+"%":"0%",transition:"width 1.4s cubic-bezier(.4,0,.2,1)",boxShadow:"0 0 12px "+Y+"66",position:"relative"},children:[" ",u&&_>2&&i.jsx("div",{style:{position:"absolute",right:"-4px",top:"50%",transform:"translateY(-50%)",width:"14px",height:"14px",borderRadius:"50%",background:Y,border:"2px solid "+s.card,boxShadow:"0 0 8px "+Y}})]})," "]})," ",i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:".68rem",color:s.muted,marginBottom:".5rem"},children:[" ",i.jsxs("span",{children:[" ",c,"/ ",U,"exchanges"]})," ",!N&&i.jsxs("span",{style:{color:Y},children:[" ",S,"more to ",E.tier]}),N&&i.jsx("span",{style:{color:"#fbbf24"},children:"🏆 Maximum tier achieved !"})]})," ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:0,marginTop:".75rem",position:"relative"},children:[" ",i.jsx("div",{style:{position:"absolute",top:"9px",left:0,right:0,height:"1px",background:s.border}})," ",Jt.map((R,T)=>{const w=c>=R.exchanges;return i.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:".4rem",position:"relative",zIndex:1,flex:T<Jt.length-1?1:"auto"},children:[" ",i.jsxs("div",{style:{width:"20px",height:"20px",borderRadius:"50%",background:w?R.color:s.border,border:"2px solid "+(w?R.color:s.border),display:"flex",alignItems:"center",justifyContent:"center",fontSize:".65rem",transition:"all .4s",boxShadow:w?"0 0 10px "+R.color+"88":"none"},children:[" ",w?"✓":""]})," ",i.jsxs("div",{style:{fontSize:".62rem",fontWeight:600,color:w?R.color:s.muted,whiteSpace:"nowrap"},children:[" ",R.exchanges,"×"]})," "]},T)})]})," "]})}function Tp({user:c,saved:j,items:u,onToggleSave:C,onOpenDetail:v,onRequest:p,liveHistory:I}){const[E,D]=G.useState("certs"),[N,U]=G.useState(!1),[K,_]=G.useState(null);if(!c)return null;const Y=c.role==="coordinator"?"coordinator":c.role==="senior"?"senior":"junior",S=I&&I[Y]||Xd[Y],R=ap(c.role,S),T=c.totalExchanges,w=R.reduce((H,ie)=>H+ie.score,0),b=R.filter(H=>H.breakdown.role==="donor").reduce((H,ie)=>H+ie.score,0),Q=R.filter(H=>H.breakdown.role==="recipient").reduce((H,ie)=>H+ie.score,0),re={title:"Engineering Mathematics Vol I & II",sub:"Category: Textbooks · Condition: Good · 28 Feb 2026"},Z=()=>{U(!0),setTimeout(()=>U(!1),4500)};return i.jsxs("div",{style:{paddingTop:"76px"},children:[" ",i.jsx(Ep,{active:N})," ",i.jsxs("div",{style:{maxWidth:"1200px",margin:"0 auto",padding:"2rem 2rem 6rem"},children:[" ",i.jsxs("div",{className:"profile-header",style:{display:"grid",gridTemplateColumns:"auto 1fr auto",gap:"2rem",alignItems:"center",background:s.card,border:"1px solid "+s.border,borderRadius:"16px",padding:"2rem 2.5rem",marginBottom:"1.5rem"},children:[" ",i.jsxs("div",{className:"profile-avatar",style:{width:"72px",height:"72px",borderRadius:"50%",background:s.greenDim,border:"2px solid "+s.green,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",fontSize:"1.8rem",fontWeight:800,color:s.green},children:[" ",c.initials]})," ",i.jsxs("div",{children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1.5rem",fontWeight:800,marginBottom:".25rem"},children:[" ",c.name]})," ",i.jsxs("div",{style:{fontSize:".85rem",color:s.muted,marginBottom:".6rem"},children:[" ",c.dept,"· ",c.year,"· Roll: ",c.roll,"· ",c.email]})," ",i.jsx($d,{role:c.role,label:c.roleLabel})," "]})," ",i.jsxs("div",{className:"profile-stats",style:{display:"flex",gap:"1.5rem",flexWrap:"wrap"},children:[" ",[["Donated",c.donated,s.green],["Received",c.received,s.green],["Certs",R.length,s.green],["Impact",w,s.lime]].map(([H,ie,xe])=>i.jsxs("div",{style:{textAlign:"center"},children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1.5rem",fontWeight:800,color:xe,animation:"scorePop .5s ease both"},children:[" ",ie]})," ",i.jsxs("div",{style:{fontSize:".72rem",color:s.muted,textTransform:"uppercase",letterSpacing:".06em"},children:[" ",H]})," "]},H))]})," "]})," ",i.jsx(zp,{totalExchanges:T,onUnlock:Z})," ",i.jsxs("div",{className:"profile-tabs",style:{display:"flex",gap:0,borderBottom:"1px solid "+s.border,marginBottom:"2rem",overflowX:"auto",scrollbarWidth:"none"},children:[" ",[{id:"certs",emoji:"🏅",label:"Certificates"},{id:"activity",emoji:"🔄",label:"History"},{id:"donations",emoji:"📦",label:"Donations"},{id:"wishlist",emoji:"♡",label:"Wishlist",badge:j.length>0?j.length:null}].map(({id:H,emoji:ie,label:xe,badge:_e})=>{const he=E===H;return i.jsxs("button",{onClick:()=>D(H),style:{display:"inline-flex",alignItems:"center",gap:".4rem",background:"none",border:"none",borderBottom:"2px solid "+(he?s.green:"transparent"),fontFamily:"'DM Sans',sans-serif",fontSize:".875rem",fontWeight:he?700:500,color:he?s.green:s.muted,padding:".85rem 1.4rem",cursor:"pointer",transition:"all .2s",whiteSpace:"nowrap",flexShrink:0},children:[" ",i.jsxs("span",{style:{fontSize:"1rem"},children:[" ",ie]})," ",xe,_e&&i.jsxs("span",{style:{background:he?s.green:s.border,color:he?"#060d14":s.muted,fontSize:".62rem",fontWeight:700,borderRadius:"100px",padding:".1rem .45rem",lineHeight:1,transition:"all .2s"},children:[" ",_e]})]},H)})]})," ",E==="certs"&&i.jsxs("div",{style:{animation:"slideIn .3s ease both"},children:[" ",i.jsx(Cp,{certs:R,user:c,expandBreakdown:K,setExpand:_})," ",i.jsxs("div",{style:{marginTop:"1.75rem",background:s.card,border:"1px solid "+s.border,borderRadius:"14px",padding:"1.5rem 1.75rem"},children:[" ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:".95rem",fontWeight:700,marginBottom:"1.25rem"},children:"♻ My SDG Impact Summary"})," ",i.jsx(fr,{label:"SDG 12 — Responsible Consumption ("+R.filter(H=>H.breakdown.role==="donor").length+" donations)",val:Math.min(b,100),max:100})," ",i.jsx(fr,{label:"SDG 4 — Quality Education ("+R.filter(H=>H.breakdown.role==="recipient").length+" receipts)",val:Math.min(Q,100),max:100,color:s.blue})," ",i.jsx(fr,{label:"Overall Impact Score · "+w+" pts",val:Math.min(w,200),max:200,color:s.amber})," ",i.jsxs("div",{style:{marginTop:".5rem",fontSize:".75rem",color:s.muted,lineHeight:1.6},children:[" Score formula: ",i.jsx("code",{style:{background:s.surface,padding:".1rem .4rem",borderRadius:"4px",color:s.green},children:" (BasePts × RoleMultiplier) + ConditionBonus "})," "]})," "]})," "]}),E==="activity"&&i.jsxs("div",{style:{animation:"slideIn .3s ease both",display:"flex",flexDirection:"column",gap:".75rem"},children:[" ",S.map((H,ie)=>{const xe=Ai({category:H.category,condition:H.condition,role:H.role});return i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.25rem",background:s.card,border:"1px solid "+s.border,borderRadius:"10px",padding:"1rem 1.25rem"},children:[" ",i.jsxs("div",{style:{fontSize:"1.75rem",width:"44px",textAlign:"center",flexShrink:0},children:[" ",H.emoji]})," ",i.jsxs("div",{style:{flex:1,minWidth:0},children:[" ",i.jsxs("div",{style:{fontSize:".9rem",fontWeight:600,marginBottom:".15rem",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[" ",H.role==="donor"?"Donated:":"Received:",H.title]})," ",i.jsxs("div",{style:{fontSize:".78rem",color:s.muted},children:[" ",H.role==="donor"?"Recipient: "+H.recipient:"From: "+H.donor,"· ",H.date]})," ",i.jsxs("div",{style:{display:"flex",gap:".4rem",marginTop:".3rem",alignItems:"center",flexWrap:"wrap"},children:[" ",i.jsxs("span",{style:{fontSize:".68rem",background:s.greenDim,color:s.green,borderRadius:"4px",padding:".1rem .45rem",fontWeight:600},children:[" ",H.category]})," ",i.jsxs("span",{style:{fontSize:".68rem",color:s.muted},children:["· ",H.condition]})," "]})," "]})," ",i.jsxs("div",{style:{textAlign:"right",flexShrink:0,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:".3rem"},children:[" ",i.jsx("span",{style:{fontSize:".72rem",fontWeight:700,letterSpacing:".05em",textTransform:"uppercase",padding:".2rem .6rem",borderRadius:"100px",background:"#5ec4d420",color:s.green,border:"1px solid #5ec4d440"},children:"Exchanged"})," ",i.jsx(pp,{rating:H.rating,size:".72rem"})," ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:".95rem",color:s.lime},children:["+ ",xe,"pts"]})," "]})," "]},ie)}),i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.25rem",background:s.card,border:"1px solid "+s.border,borderRadius:"10px",padding:"1rem 1.25rem",opacity:.7},children:[" ",i.jsx("div",{style:{fontSize:"1.75rem",width:"44px",textAlign:"center",flexShrink:0},children:"📖"})," ",i.jsxs("div",{style:{flex:1},children:[" ",i.jsxs("div",{style:{fontSize:".9rem",fontWeight:600,marginBottom:".15rem"},children:["Donated: ",re.title]})," ",i.jsxs("div",{style:{fontSize:".78rem",color:s.muted},children:[" ",re.sub]})," "]})," ",i.jsx("span",{style:{fontSize:".72rem",fontWeight:700,textTransform:"uppercase",padding:".2rem .6rem",borderRadius:"100px",background:s.amber+"20",color:s.amber,border:"1px solid "+s.amber+"40",flexShrink:0},children:"Pending"})," "]})," "]}),E==="donations"&&i.jsxs("div",{style:{animation:"slideIn .3s ease both",display:"flex",flexDirection:"column",gap:".75rem"},children:[" ",S.filter(H=>H.role==="donor").map((H,ie)=>{const xe=Ai({category:H.category,condition:H.condition,role:"donor"});return i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.25rem",background:s.card,border:"1px solid "+s.border,borderRadius:"10px",padding:"1rem 1.25rem"},children:[" ",i.jsxs("div",{style:{fontSize:"1.75rem",width:"44px",textAlign:"center",flexShrink:0},children:[" ",H.emoji]})," ",i.jsxs("div",{style:{flex:1,minWidth:0},children:[" ",i.jsxs("div",{style:{fontSize:".9rem",fontWeight:600,marginBottom:".15rem"},children:[" ",H.title]})," ",i.jsxs("div",{style:{fontSize:".78rem",color:s.muted},children:["Category: ",H.category,"· Condition: ",H.condition,"· ",H.date]})," "]})," ",i.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:".3rem",flexShrink:0},children:[" ",i.jsx("span",{style:{fontSize:".72rem",fontWeight:700,textTransform:"uppercase",padding:".2rem .6rem",borderRadius:"100px",background:"#5ec4d420",color:s.green,border:"1px solid #5ec4d440"},children:"✓ Exchanged"})," ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:".9rem",color:s.lime},children:["+ ",xe,"pts"]})," "]})," "]},ie)}),i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.25rem",background:s.card,border:"1px solid "+s.border,borderRadius:"10px",padding:"1rem 1.25rem",opacity:.7},children:[" ",i.jsx("div",{style:{fontSize:"1.75rem",width:"44px",textAlign:"center",flexShrink:0},children:"📖"})," ",i.jsxs("div",{style:{flex:1},children:[i.jsxs("div",{style:{fontSize:".9rem",fontWeight:600,marginBottom:".15rem"},children:[" ",re.title]}),i.jsxs("div",{style:{fontSize:".78rem",color:s.muted},children:[" ",re.sub]})]})," ",i.jsx("span",{style:{fontSize:".72rem",fontWeight:700,textTransform:"uppercase",padding:".2rem .6rem",borderRadius:"100px",background:s.amber+"20",color:s.amber,border:"1px solid "+s.amber+"40",flexShrink:0},children:"Pending"})," "]})," "]}),E==="wishlist"&&i.jsxs("div",{style:{animation:"slideIn .3s ease both"},children:[" ",i.jsx(qd,{items:u,savedIds:j,onOpenDetail:v,onRequest:p,onToggleSave:C})," "]})]})," "]})}function Rp({onToast:c,onNav:j,liveItems:u=[],onApprove:C,onReject:v,onConfirmExchange:p}){const[I,E]=G.useState([{id:1,emoji:"📐",title:"Drafter + Set Square + T-Scale Bundle",donor:"Puja Roy · CE 4th Year",submitted:"3 Mar 2026",cond:"Good",dept:"CE"},{id:2,emoji:"🧥",title:"Workshop Coat — Size L",donor:"Arjun Bora · ETE 4th Year",submitted:"2 Mar 2026",cond:"Very Good",dept:"ETE"},{id:3,emoji:"📗",title:"Engineering Mathematics Vol I & II",donor:"Priyanuj Das · CSE 4th Year",submitted:"1 Mar 2026",cond:"Good",dept:"CSE"},{id:4,emoji:"🔢",title:"Casio fx-991EX ClassWiz Calculator",donor:"Ankur Das · EE 3rd Year",submitted:"28 Feb 2026",cond:"Excellent",dept:"EE"}]),[D,N]=G.useState(null),[U,K]=G.useState(""),[_,Y]=G.useState([{color:s.green,text:i.jsxs(i.Fragment,{children:[i.jsx("strong",{children:"Ankur Gogoi"})," confirmed receipt of Drawing Instruments Set"]}),time:"2h ago"},{color:s.amber,text:i.jsxs(i.Fragment,{children:[i.jsx("strong",{children:"Ananya Das"})," submitted a new item for verification"]}),time:"4h ago"},{color:s.blue,text:i.jsxs(i.Fragment,{children:["Certificate #RC-089 issued to ",i.jsx("strong",{children:"Rima Bordoloi"})]}),time:"6h ago"},{color:s.green,text:i.jsxs(i.Fragment,{children:[i.jsx("strong",{children:"Himanshu Borah"})," listed Arduino Uno R3 + Sensor Kit"]}),time:"1d ago"}]),S=b=>{E(Q=>Q.filter(re=>re.id!==b.id)),Y(Q=>[{color:s.green,text:i.jsxs(i.Fragment,{children:["Approved: ",i.jsxs("strong",{children:[" ",b.title]})," — now live on marketplace"]}),time:"just now"},...Q]),C&&C(b),c("✅ Item Approved",'"'+b.title+'" is now live on the marketplace.')},R=b=>{E(Q=>Q.filter(re=>re.id!==b.id)),Y(Q=>[{color:s.red,text:i.jsxs(i.Fragment,{children:["Rejected: ",i.jsxs("strong",{children:[" ",b.title]})," — donor notified"]}),time:"just now"},...Q]),v&&v(b),c("Item rejected","The donor will be notified.","⚠")},T=()=>{if(!U.trim()){c("Enter verification code","Ask the junior for their 6-digit code.","⚠");return}Y(b=>[{color:s.lime,text:i.jsx(i.Fragment,{children:"Exchange confirmed · Certificate auto-issued to junior"}),time:"just now"},...b]),p&&D&&p(D,U),c("🏆 Exchange confirmed!","Certificate issued to both parties. Loop closed!"),N(null),K("")},w=[{label:"Total Items Exchanged",val:"127",color:s.green,change:"↑ +18 this month · Target: 500"},{label:"Pending Verification",val:String(u.filter(b=>b.status==="Pending").length||I.length),color:s.amber,change:"Requires physical inspection"},{label:"Certificates Issued",val:"89",color:s.blue,change:"↑ +12 this month · Target: 250"},{label:"Active Students",val:"342",color:s.green,change:"Across 6 departments"},{label:"Waste Diverted",val:"48kg",color:s.green,change:"SDG 12 impact estimate"},{label:"SDG 12 Progress",val:"25%",color:s.amber,change:"127 of 500 item target"}];return i.jsxs("div",{style:{paddingTop:"76px"},children:[" ",i.jsxs("div",{style:{maxWidth:"1200px",margin:"0 auto",padding:"2rem 2rem 6rem"},children:[" ",i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"2rem",flexWrap:"wrap",gap:"1rem"},children:[" ",i.jsxs("div",{children:[" ",i.jsx("div",{style:{display:"flex",alignItems:"center",gap:".75rem",marginBottom:".5rem"},children:i.jsx($d,{role:"coordinator",label:"MSSC Coordinator Dashboard"})})," ",i.jsx(kt,{style:{marginBottom:0},children:"Admin Panel"})," ",i.jsx("div",{style:{fontSize:".85rem",color:s.muted,marginTop:".25rem"},children:"Assam Engineering College · Re:Cycle Platform · March 2026"})," "]})," ",i.jsxs("div",{style:{display:"flex",gap:".75rem"},children:[" ",i.jsx(Zt,{onClick:()=>j("marketplace-page"),style:{padding:".5rem 1.1rem",fontSize:".82rem",borderRadius:"6px"},children:"View Marketplace"})," ",i.jsx(ct,{onClick:()=>c("Report generated!","SDG Impact Report for Q1 2026 ready."),style:{padding:".5rem 1.1rem",fontSize:".82rem",borderRadius:"6px"},children:"Export SDG Report"})," "]})," "]})," ",i.jsxs("div",{className:"kpi-grid",style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:"1rem",marginBottom:"2rem"},children:[" ",w.map(b=>i.jsxs("div",{className:"kpi-card-wrap",style:{background:s.card,border:"1px solid "+s.border,borderRadius:"12px",padding:"1.5rem 1.75rem",transition:"border-color .2s"},children:[" ",i.jsxs("div",{style:{fontSize:".75rem",color:s.muted,textTransform:"uppercase",letterSpacing:".08em",marginBottom:".5rem"},children:[" ",b.label]})," ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:"2rem",fontWeight:800,color:b.color,lineHeight:1,marginBottom:".25rem"},children:[" ",b.val]})," ",i.jsxs("div",{style:{fontSize:".78rem",color:s.muted},children:[" ",b.change]})," "]},b.label))]})," ",D&&i.jsxs("div",{className:"modal-overlay",onClick:b=>{b.target===b.currentTarget&&N(null)},children:[" ",i.jsxs("div",{className:"modal-box",style:{background:s.card,border:"1px solid "+s.border,borderRadius:"16px",padding:"2rem",width:"90%",maxWidth:"420px"},children:[" ",i.jsx("h3",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.2rem",marginBottom:".5rem"},children:"Confirm Exchange"})," ",i.jsx("p",{style:{fontSize:".85rem",color:s.muted,marginBottom:"1.25rem",lineHeight:1.6},children:"Ask the junior for their 6-digit verification code and enter it below to close the loop and trigger certificate issuance."})," ",i.jsxs("div",{style:{background:s.surface,border:"1px solid "+s.border,borderRadius:"8px",padding:".85rem 1rem",marginBottom:"1.25rem",fontSize:".85rem"},children:[" ",i.jsx("strong",{children:"Item:"})," ",D.title]})," ",i.jsx("label",{style:{display:"block",fontSize:".75rem",fontWeight:600,color:s.muted,letterSpacing:".08em",textTransform:"uppercase",marginBottom:".4rem"},children:"Junior's Verification Code"}),i.jsx("input",{value:U,onChange:b=>K(b.target.value),placeholder:"e.g. RC-4829",style:{width:"100%",background:s.surface,border:"1px solid "+s.border,borderRadius:"8px",padding:".7rem 1rem",color:s.text,fontFamily:"monospace",fontSize:"1.1rem",letterSpacing:".1em",marginBottom:"1.25rem",textAlign:"center"}})," ",i.jsxs("div",{style:{display:"flex",gap:".75rem"},children:[" ",i.jsx(Zt,{onClick:()=>N(null),style:{padding:".55rem 1rem",fontSize:".82rem",flex:1,justifyContent:"center"},children:"Cancel"})," ",i.jsx(ct,{onClick:T,style:{flex:2,justifyContent:"center",padding:".55rem 1rem",fontSize:".82rem"},children:"🏆 Confirm & Issue Cert"})," "]})," "]})," "]}),i.jsxs("div",{className:"admin-two-col",style:{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:"1.5rem",marginBottom:"1.5rem"},children:[" ",i.jsxs("div",{style:{background:s.card,border:"1px solid "+s.border,borderRadius:"14px",overflow:"hidden"},children:[" ",i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"1.25rem 1.5rem",borderBottom:"1px solid "+s.border},children:[" ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:".95rem",fontWeight:700},children:"🔍 Items Awaiting Verification"})," ",i.jsxs("span",{style:{fontSize:".72rem",fontWeight:700,padding:".2rem .6rem",borderRadius:"100px",background:s.amber+"20",color:s.amber,border:"1px solid "+s.amber+"40"},children:[" ",I.length,"Pending"]})," "]})," ",I.length===0?i.jsx("div",{style:{padding:"2rem",textAlign:"center",color:s.muted,fontSize:".88rem"},children:"✅ All items verified ! Great work."}):I.map(b=>i.jsxs("div",{className:"verify-row",style:{padding:"1.25rem 1.5rem",borderBottom:"1px solid "+s.border,transition:"background .2s"},children:[" ",i.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center",marginBottom:".75rem"},children:[" ",i.jsxs("div",{style:{width:"48px",height:"48px",borderRadius:"8px",background:"#101e2c",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.5rem",border:"1px solid "+s.border,flexShrink:0},children:[" ",b.emoji]})," ",i.jsxs("div",{style:{flex:1,minWidth:0},children:[" ",i.jsxs("div",{style:{fontSize:".88rem",fontWeight:600,marginBottom:".15rem",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:[" ",b.title]})," ",i.jsxs("div",{style:{fontSize:".75rem",color:s.muted},children:["By: ",b.donor,"· ",b.submitted,"· ",b.cond]})," ",i.jsxs("span",{style:{display:"inline-block",fontSize:".68rem",fontWeight:600,color:s.green,background:s.greenDim,borderRadius:"3px",padding:".1rem .4rem",marginTop:".2rem"},children:[" ",b.dept]})," "]})," "]})," ",i.jsxs("div",{className:"verify-row-btn",style:{display:"flex",gap:".5rem",flexWrap:"wrap"},children:[" ",i.jsx("button",{onClick:()=>S(b),style:{flex:1,minWidth:"80px",background:"#3ba8c422",color:s.green,border:"1px solid #3ba8c444",borderRadius:"6px",padding:".45rem .85rem",fontSize:".75rem",fontWeight:700,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"},children:"✓ Approve"})," ",i.jsx("button",{onClick:()=>N(b),style:{flex:1,minWidth:"100px",background:"#4ecdc420",color:s.lime,border:"1px solid #4ecdc444",borderRadius:"6px",padding:".45rem .85rem",fontSize:".75rem",fontWeight:700,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"},children:"🔄 Confirm Exchange"})," ",i.jsx("button",{onClick:()=>R(b),style:{background:"transparent",color:s.red,border:"1px solid "+s.red+"33",borderRadius:"6px",padding:".45rem .75rem",fontSize:".75rem",fontWeight:700,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"},children:"✕"})," "]})," "]},b.id))]})," ",i.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.5rem"},children:[" ",i.jsxs("div",{style:{background:s.card,border:"1px solid "+s.border,borderRadius:"14px",overflow:"hidden"},children:[" ",i.jsxs("div",{style:{padding:"1.25rem 1.5rem",borderBottom:"1px solid "+s.border},children:[" ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:".95rem",fontWeight:700},children:"📊 SDG Progress (2026 Targets)"})," "]})," ",i.jsxs("div",{style:{padding:"1.5rem"},children:[" ",i.jsx(fr,{label:"Items Exchanged",val:127,max:500})," ",i.jsx(fr,{label:"Certificates Issued",val:89,max:250,color:s.blue})," ",i.jsx(fr,{label:"Active Students",val:342,max:500,color:s.amber})," ",i.jsx(fr,{label:"Dept. Coverage",val:6,max:6})," "]})," "]})," ",i.jsxs("div",{style:{background:s.card,border:"1px solid "+s.border,borderRadius:"14px",overflow:"hidden",flex:1},children:[" ",i.jsxs("div",{style:{padding:"1.25rem 1.5rem",borderBottom:"1px solid "+s.border},children:[" ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:".95rem",fontWeight:700},children:"⚡ Recent Activity"})," "]})," ",_.slice(0,5).map((b,Q)=>i.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:"1rem",padding:"1rem 1.5rem",borderBottom:"1px solid "+s.border,animation:Q===0?"slideIn .4s ease both":"none"},children:[" ",i.jsx("div",{style:{width:"8px",height:"8px",borderRadius:"50%",background:b.color,marginTop:".3rem",flexShrink:0}})," ",i.jsxs("div",{style:{fontSize:".82rem",color:s.muted,lineHeight:1.5,flex:1},children:[" ",b.text]})," ",i.jsxs("div",{style:{fontSize:".72rem",color:s.muted,opacity:.6,whiteSpace:"nowrap"},children:[" ",b.time]})," "]},Q))]})," "]})," "]})," ",i.jsxs("div",{style:{background:s.card,border:"1px solid "+s.border,borderRadius:"14px",overflow:"hidden"},children:[" ",i.jsxs("div",{style:{padding:"1.25rem 1.5rem",borderBottom:"1px solid "+s.border},children:[" ",i.jsx("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:".95rem",fontWeight:700},children:"🏫 Exchange Activity by Department"})," "]})," ",i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(6,1fr)",borderTop:"1px solid "+s.border},children:[" ",[["CSE",41],["ETE",26],["ME",22],["EE",15],["CE",10],["Chemical",8]].map(([b,Q],re)=>i.jsxs("div",{style:{padding:"1.25rem 1.5rem",borderRight:re<5?"1px solid "+s.border:"none",textAlign:"center"},children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1.5rem",fontWeight:800,color:s.green},children:[" ",Q]})," ",i.jsxs("div",{style:{fontSize:".75rem",color:s.muted,textTransform:"uppercase",letterSpacing:".06em",marginTop:".25rem"},children:[" ",b]})," "]},b))]})," "]})," "]})," "]})}function Ip({onNav:c,onLogin:j}){const u=G.useRef([]);G.useEffect(()=>{const p=new IntersectionObserver(I=>I.forEach(E=>{E.isIntersecting&&E.target.classList.add("visible")}),{threshold:.07});return u.current.forEach(I=>{I&&p.observe(I)}),()=>p.disconnect()},[]);const C=p=>I=>{u.current[p]=I},v=({n:p,label:I})=>i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.75rem"},children:[" ",i.jsxs("span",{style:{fontFamily:"'Syne',sans-serif",fontSize:".7rem",fontWeight:700,letterSpacing:".12em",textTransform:"uppercase",color:s.green,whiteSpace:"nowrap"},children:[" ",p,"· ",I]})," ",i.jsx("div",{style:{flex:1,height:"1px",background:s.border}})," "]});return i.jsxs("div",{style:{paddingTop:"64px"},children:[" ",i.jsxs("div",{style:{padding:"5rem 2.5rem 4rem",maxWidth:"1200px",margin:"0 auto",borderBottom:"1px solid "+s.border},children:[" ",i.jsx(Nt,{children:"System Logic"})," ",i.jsxs(kt,{style:{marginBottom:"1rem"},children:["Re:Cycle — P2P",i.jsx("br",{}),i.jsx("span",{style:{color:s.green},children:"Circular Economy Hub"})]})," ",i.jsxs("p",{style:{color:s.muted,fontSize:"1.05rem",lineHeight:1.75,maxWidth:"600px",fontWeight:300},children:[" A complete peer-to-peer exchange platform governed by MSSC Coordinators, physically anchored at the ",i.jsx("strong",{style:{color:s.text,fontWeight:500},children:"Top Floor, AEC Canteen, Jalukbari"})," — with gamified certificates, QR-coded inventory, and full SDG 12 alignment. "]})," "]})," ",i.jsxs("div",{style:{maxWidth:"1200px",margin:"0 auto",padding:"4rem 2.5rem 6rem"},children:[" ",i.jsxs("div",{ref:C(0),className:"reveal",style:{marginBottom:"4rem"},children:[" ",i.jsx(v,{n:"01",label:"User Roles & Permissions"})," ",i.jsxs("div",{className:"roles-grid",style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"1px",background:s.border,border:"1px solid "+s.border,borderRadius:"14px",overflow:"hidden"},children:[" ",[{icon:"🎓",title:"Senior",sub:"Donor",color:s.green,points:["List items — donate free or set a fair price","Track cumulative Sustainability Score","Eligible from 2nd year and above","Receive payment via Coordinator after exchange"]},{icon:"📘",title:"Junior",sub:"Recipient",color:s.blue,points:["Browse verified, in-stock items on the web app","Request items and get notified for collection","Pay the Coordinator at the MSSC Center","Track Resource Steward milestone progress"]},{icon:"⚡",title:"MSSC Coordinator",sub:"Admin",color:"#c084fc",points:["Approve or reject digital listings with reason","Physically verify & intake items at the Center","Manage shelf inventory with QR code labels","Handle payments and trigger certificates"]}].map(({icon:p,title:I,sub:E,color:D,points:N})=>i.jsxs("div",{style:{background:s.card,padding:"2rem 1.75rem",transition:"background .2s"},onMouseEnter:U=>U.currentTarget.style.background="#101e2c",onMouseLeave:U=>U.currentTarget.style.background=s.card,children:[" ",i.jsxs("div",{style:{fontSize:"2rem",marginBottom:".85rem"},children:[" ",p]})," ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.05rem",color:D,marginBottom:".15rem"},children:[" ",I]})," ",i.jsxs("div",{style:{fontSize:".72rem",fontWeight:600,letterSpacing:".08em",textTransform:"uppercase",color:s.muted,marginBottom:"1.25rem"},children:[" ",E]})," ",i.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:".55rem"},children:[" ",N.map(U=>i.jsxs("div",{style:{display:"flex",gap:".5rem",alignItems:"flex-start"},children:[" ",i.jsx("span",{style:{color:D,fontSize:".7rem",marginTop:".2rem",flexShrink:0},children:"▸"})," ",i.jsxs("span",{style:{fontSize:".82rem",color:s.muted,lineHeight:1.55},children:[" ",U]})," "]},U))]})," "]},I))]})," "]})," ",i.jsxs("div",{ref:C(1),className:"reveal",style:{marginBottom:"4rem"},children:[" ",i.jsx(v,{n:"02",label:"Operational Workflow — End to End"})," ",i.jsxs("div",{style:{border:"1px solid "+s.border,borderRadius:"14px",overflow:"hidden"},children:[" ",[{n:"01",icon:"📤",title:"Digital Listing",desc:'Senior logs in with @aec.ac.in email and uploads item details — title, category, condition, price (or marks "Donate Free") — and photos via the web app.',note:null},{n:"02",icon:"🔍",title:"Admin Moderation",desc:"MSSC Coordinator reviews the listing on the dashboard.",note:{type:"split",left:{label:"If Rejected",color:"#f87171",bg:"rgba(248,113,113,0.06)",border:"rgba(248,113,113,0.2)",text:"Senior is notified immediately with a specific reason."},right:{label:"If Approved",color:s.green,bg:s.greenDim,border:s.green+"33",text:"Senior is instructed to physically bring the item to the MSSC Center."}}},{n:"03",icon:"📦",title:"Physical In-Take",desc:'Item arrives at the MSSC Center. Coordinator inspects, assigns a QR asset tag (RC-XXXX), and updates status to "In Stock."',note:null},{n:"04",icon:"🖱️",title:"Junior Request",desc:'Junior browses the live marketplace, finds an in-stock item, and clicks "Request." The system generates a 6-digit verification code for the junior.',note:null},{n:"05",icon:"🤝",title:"The Exchange",desc:"Junior visits MSSC Centre with their verification code, pays the listed fee, and collects the physical item. Coordinator enters the code to confirm.",note:null},{n:"06",icon:"🏆",title:"Closure & Certificates",desc:"Loop is closed. Payment passed to Senior. Both parties instantly receive digital milestone certificates. Impact scores updated.",note:null}].map(({n:p,icon:I,title:E,desc:D,note:N},U,K)=>i.jsxs("div",{style:{borderBottom:U<K.length-1?"1px solid "+s.border:"none",transition:"background .2s"},onMouseEnter:_=>_.currentTarget.style.background="#101e2c",onMouseLeave:_=>_.currentTarget.style.background="transparent",children:[" ",i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"56px 1fr"},children:[" ",i.jsxs("div",{style:{padding:"1.25rem .75rem",borderRight:"1px solid "+s.border,display:"flex",flexDirection:"column",alignItems:"center",gap:".4rem",paddingTop:"1.6rem"},children:[" ",i.jsxs("span",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:".68rem",color:s.green,background:s.greenDim,border:"1px solid "+s.green+"33",borderRadius:"5px",padding:".12rem .35rem"},children:[" ",p]})," ",i.jsxs("span",{style:{fontSize:"1.2rem"},children:[" ",I]})," "]})," ",i.jsxs("div",{style:{padding:"1.5rem 1.75rem"},children:[" ",i.jsxs("h3",{style:{fontFamily:"'Syne',sans-serif",fontSize:"1rem",fontWeight:700,marginBottom:".4rem"},children:[" ",E]})," ",i.jsxs("p",{style:{fontSize:".85rem",color:s.muted,lineHeight:1.7},children:[" ",D]})," ",N&&N.type==="split"&&i.jsxs("div",{style:{display:"flex",gap:".75rem",marginTop:"1rem",flexWrap:"wrap"},children:[" ",[N.left,N.right].map(_=>i.jsxs("div",{style:{flex:"1 1 200px",background:_.bg,border:"1px solid "+_.border,borderRadius:"8px",padding:".85rem 1rem"},children:[" ",i.jsxs("div",{style:{fontWeight:700,fontSize:".75rem",color:_.color,marginBottom:".35rem",letterSpacing:".04em"},children:[" ",_.label]})," ",i.jsxs("div",{style:{fontSize:".8rem",color:s.muted,lineHeight:1.55},children:[" ",_.text]})," "]},_.label))]})]})," "]})," "]},p))]})," "]})," ",i.jsxs("div",{ref:C(2),className:"reveal",style:{marginBottom:"4rem"},children:[" ",i.jsx(v,{n:"03",label:"Gamification & Certificate Milestones"})," ",i.jsxs("div",{style:{border:"1px solid "+s.border,borderRadius:"14px",overflow:"hidden",marginBottom:"1rem"},children:[" ",i.jsxs("div",{className:"milestone-header",style:{display:"grid",gridTemplateColumns:"120px 1fr 1fr 1fr",background:s.surface,borderBottom:"1px solid "+s.border,padding:".7rem 1.5rem",gap:"1rem"},children:[" ",["Milestone","Senior (Donor) Tier","Junior (Recipient) Tier","Certificate Type"].map(p=>i.jsxs("div",{style:{fontSize:".68rem",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:s.muted},children:[" ",p]},p))]})," ",[{n:"1st Exchange",sc:"🌱 Sustainability Contributor",jc:"📗 Resource Steward",cert:"Standard PDF",dot:s.green,accent:s.green},{n:"10 Exchanges",sc:"⭐ Sustainability Leader",jc:"🥈 Silver Steward",cert:"Silver PDF + Badge",dot:"#7ba3b0",accent:"#7ba3b0"},{n:"25 Exchanges",sc:"🏆 Sustainability Champion",jc:"🥇 Golden Steward",cert:"Golden PDF + Badge",dot:s.amber,accent:s.amber}].map(({n:p,sc:I,jc:E,cert:D,dot:N,accent:U},K,_)=>i.jsxs("div",{style:{borderBottom:K<_.length-1?"1px solid "+s.border:"none",transition:"background .2s"},onMouseEnter:Y=>Y.currentTarget.style.background="#101e2c",onMouseLeave:Y=>Y.currentTarget.style.background="transparent",children:[" ",i.jsxs("div",{className:"milestone-desktop-row",style:{display:"grid",gridTemplateColumns:"120px 1fr 1fr 1fr",padding:"1.1rem 1.5rem",gap:"1rem",alignItems:"center"},children:[" ",i.jsxs("div",{style:{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:".88rem",color:U},children:[" ",p]})," ",i.jsxs("div",{style:{fontSize:".84rem"},children:[" ",I]})," ",i.jsxs("div",{style:{fontSize:".84rem"},children:[" ",E]})," ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".45rem"},children:[" ",i.jsx("span",{style:{width:"6px",height:"6px",borderRadius:"50%",background:N,flexShrink:0}})," ",i.jsxs("span",{style:{fontSize:".8rem",color:s.muted},children:[" ",D]})," "]})," "]})," ",i.jsxs("div",{className:"milestone-mobile-card",style:{display:"none",padding:"1rem 1.25rem",gap:".5rem",flexDirection:"column"},children:[" ",i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:".35rem"},children:[" ",i.jsxs("span",{style:{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:".9rem",color:U},children:[" ",p]})," ",i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".35rem"},children:[i.jsx("span",{style:{width:"6px",height:"6px",borderRadius:"50%",background:N}}),i.jsxs("span",{style:{fontSize:".75rem",color:s.muted},children:[" ",D]})]})," "]})," ",i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".5rem"},children:[" ",i.jsxs("div",{style:{background:s.surface,borderRadius:"8px",padding:".6rem .75rem",border:"1px solid "+s.border},children:[" ",i.jsx("div",{style:{fontSize:".6rem",fontWeight:700,textTransform:"uppercase",color:s.muted,marginBottom:".25rem"},children:"Senior"})," ",i.jsxs("div",{style:{fontSize:".78rem",lineHeight:1.4},children:[" ",I]})," "]})," ",i.jsxs("div",{style:{background:s.surface,borderRadius:"8px",padding:".6rem .75rem",border:"1px solid "+s.border},children:[" ",i.jsx("div",{style:{fontSize:".6rem",fontWeight:700,textTransform:"uppercase",color:s.muted,marginBottom:".25rem"},children:"Junior"})," ",i.jsxs("div",{style:{fontSize:".78rem",lineHeight:1.4},children:[" ",E]})," "]})," "]})," "]})," "]},p))]})," "]})," ",i.jsxs("div",{ref:C(3),className:"reveal",children:[" ",i.jsx(v,{n:"04",label:"Physical Hub"})," ",i.jsxs("div",{className:"hub-grid",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1px",background:s.border,border:"1px solid "+s.border,borderRadius:"14px",overflow:"hidden"},children:[" ",[{icon:"📍",title:"MSSC Center Location",body:i.jsxs(i.Fragment,{children:["Top Floor, AEC Canteen",i.jsx("br",{}),"Jalukbari, Guwahati, Assam",i.jsx("br",{}),i.jsx("br",{}),"All physical drop-offs, pickups, and cash payments are handled here in person by the MSSC Coordinator. Open Monday–Saturday, 11am–4pm."]})},{icon:"🏷️",title:"QR Code & Asset Tag System",body:i.jsx(i.Fragment,{children:'Once a listing is verified and marked "In Stock," the app generates a unique RC-XXXX asset tag and QR code. The Coordinator prints and attaches it to the physical item on the shelf for easy identification. Juniors scan the QR at collection to confirm receipt.'})}].map(({icon:p,title:I,body:E})=>i.jsxs("div",{style:{background:s.card,padding:"2rem 1.75rem",display:"flex",gap:"1.25rem",alignItems:"flex-start",flexWrap:"wrap"},children:[" ",i.jsxs("div",{style:{fontSize:"2rem",flexShrink:0,lineHeight:1},children:[" ",p]})," ",i.jsxs("div",{style:{flex:1,minWidth:"180px"},children:[" ",i.jsxs("h3",{style:{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:".95rem",marginBottom:".6rem"},children:[" ",I]})," ",i.jsxs("p",{style:{fontSize:".83rem",color:s.muted,lineHeight:1.75},children:[" ",E]})," "]})," "]},I))]})," ",i.jsxs("div",{className:"hiw-cta",style:{marginTop:"3rem",display:"flex",gap:"1rem",justifyContent:"center"},children:[" ",i.jsx(ct,{onClick:()=>c("marketplace-page"),children:"Browse the Marketplace →"})," ",i.jsx(Zt,{onClick:()=>c("donate-page"),children:"Donate an Item"})," "]})," "]})," "]})," "]})}function Mp(){const[c,j]=G.useState("home"),[u,C]=G.useState(null),[v,p]=G.useState(!1),[I,E]=G.useState(null),[D,N]=G.useState([]),[U,K]=G.useState(null),[_,Y]=G.useState(lp),[S,R]=G.useState(Xd),[T,w]=G.useState(sp),[b,Q]=G.useState(dp),re=G.useRef();G.useEffect(()=>{if(!document.querySelector('meta[name="viewport"]')){const O=document.createElement("meta");O.name="viewport",O.content="width=device-width, initial-scale=1.0",document.head.appendChild(O)}const k=document.createElement("style");return k.textContent=op,document.head.appendChild(k),()=>document.head.removeChild(k)},[]);const Z=(k,O="",L="✅")=>{clearTimeout(re.current),E({text:k,sub:O,icon:L,out:!1}),re.current=setTimeout(()=>E(g=>g?{...g,out:!0}:null),3200),setTimeout(()=>E(null),3700)},H=k=>{Q(O=>[k,...O].slice(0,15))},ie=k=>{const O=T[k];C(O),p(!1),Z("Welcome back, "+O.name.split(" ")[0]+"! 👋","Logged in as "+O.roleLabel),j("marketplace-page")},xe=(k,O)=>{if(Y(L=>[k,...L]),u){const L=u.role;R(z=>({...z,[L]:[O,...z[L]||[]]}));const g={...u,donated:(u.donated||0)+1,totalExchanges:(u.totalExchanges||0)+1};C(g),w(z=>({...z,[L]:g}))}H("🎓 "+(u?u.name:"A student")+" submitted "+k.title+" for verification · just now")},_e=k=>{Y(O=>O.map(L=>L.id===k.id?{...L,status:"Available"}:L)),H("✅ "+k.title+" verified by MSSC — now live! · just now"),Z("Item Approved!",'"'+k.title+'" is now visible to juniors.',"✅")},he=k=>{Y(O=>O.filter(L=>L.id!==k.id)),H("⚠ "+k.title+" removed by MSSC Coordinator · just now"),Z("Item rejected","The donor has been notified.","⚠")},ze=(k,O)=>{Y(g=>g.map(z=>z.id===k.id?{...z,status:"Exchanged"}:z));const L={id:"TXN-"+Date.now(),date:new Date().toLocaleDateString("en-IN"),emoji:k.emoji,title:k.title,category:k.cat,condition:k.cond,role:"recipient",donor:k.donor};R(g=>({...g,junior:[L,...g.junior||[]]})),w(g=>({...g,junior:{...g.junior,received:(g.junior.received||0)+1,totalExchanges:(g.junior.totalExchanges||0)+1}})),H("🏆 Exchange confirmed for "+k.title+" — loop closed! · just now"),Z("Exchange confirmed!","Certificates issued to both parties.","🏆")},F=k=>{if(k==="profile"&&!u){p(!0);return}j(k),window.scrollTo({top:0,behavior:"smooth"})},oe=()=>{u?F("marketplace-page"):p(!0)},B=k=>{if(!u){p(!0);return}const O=typeof k=="string"?k:k.title,L="RC-"+Math.floor(1e5+Math.random()*9e5);H("🖱️ "+u.name+" requested "+O+" · just now"),Z("Request sent!",O+" — collect code: "+L,"🔑"),K(null)},de=k=>{N(O=>{const L=!O.includes(k);return Z(L?"♥ Saved to Wishlist":"Removed from Wishlist",L?"Find it in My Profile → Wishlist":"",L?"♥":""),L?[...O,k]:O.filter(g=>g!==k)})},Ne=k=>K(k),ye={saved:D,onToggleSave:de,onOpenDetail:Ne};return i.jsxs("div",{style:{minHeight:"100vh",background:"transparent",color:s.text},children:[i.jsx("div",{className:"aurora-bg"}),i.jsx("div",{className:"aurora-glow"}),i.jsx("div",{className:"mountain-silhouette"}),i.jsx(hp,{user:u,onLogin:()=>p(!0),onNav:F,currentPage:c,savedCount:D.length})," ",c==="home"&&i.jsx(xp,{onLogin:oe,onNav:F,items:_,feed:b,...ye}),c==="how-it-works"&&i.jsx(Ip,{onNav:F,onLogin:oe}),c==="marketplace-page"&&i.jsx(vp,{items:_.filter(k=>k.status==="Available"),onRequest:B,onNav:F,...ye}),c==="donate-page"&&i.jsx(bp,{onToast:Z,onNav:F,user:u,onDonateSubmit:xe}),c==="profile"&&i.jsx(Tp,{user:u,items:_,onRequest:B,liveHistory:S,...ye}),c==="admin"&&i.jsx(Rp,{onToast:Z,onNav:F,liveItems:_,onApprove:_e,onReject:he,onConfirmExchange:ze}),c==="wishlist"&&i.jsxs("div",{style:{paddingTop:"76px"},children:[" ",i.jsxs("section",{style:{padding:"2rem 2rem 6rem",maxWidth:"1200px",margin:"0 auto"},children:[" ",i.jsx(Nt,{children:"My Collection"})," ",i.jsx(kt,{children:"Wishlist"})," ",i.jsx("p",{style:{color:s.muted,marginBottom:"2rem",fontSize:".95rem"},children:"Items you've saved. Sign in to request any available item."}),i.jsx(qd,{items:_,savedIds:D,onOpenDetail:Ne,onRequest:B,onToggleSave:de})," "]})," "]}),i.jsx(gp,{open:v,onClose:()=>p(!1),onLogin:ie})," ",i.jsx(mp,{item:U,onClose:()=>K(null),onRequest:B,user:u,saved:D,onToggleSave:de})," ",i.jsx(fp,{toast:I})," "]})}ip.createRoot(document.getElementById("root")).render(i.jsx(qu.StrictMode,{children:i.jsx(Mp,{})}));
