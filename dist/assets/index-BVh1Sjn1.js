var x1=Object.defineProperty;var S1=(o,e,i)=>e in o?x1(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var ct=(o,e,i)=>S1(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Dd={exports:{}},Cl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var P_;function M1(){if(P_)return Cl;P_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:c}}return Cl.Fragment=e,Cl.jsx=i,Cl.jsxs=i,Cl}var F_;function E1(){return F_||(F_=1,Dd.exports=M1()),Dd.exports}var q=E1(),Ud={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I_;function T1(){if(I_)return ce;I_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(O){return O===null||typeof O!="object"?null:(O=S&&O[S]||O["@@iterator"],typeof O=="function"?O:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function D(O,K,vt){this.props=O,this.context=K,this.refs=x,this.updater=vt||T}D.prototype.isReactComponent={},D.prototype.setState=function(O,K){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,K,"setState")},D.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function L(){}L.prototype=D.prototype;function C(O,K,vt){this.props=O,this.context=K,this.refs=x,this.updater=vt||T}var H=C.prototype=new L;H.constructor=C,M(H,D.prototype),H.isPureReactComponent=!0;var I=Array.isArray;function U(){}var z={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function w(O,K,vt){var ft=vt.ref;return{$$typeof:o,type:O,key:K,ref:ft!==void 0?ft:null,props:vt}}function B(O,K){return w(O.type,K,O.props)}function et(O){return typeof O=="object"&&O!==null&&O.$$typeof===o}function it(O){var K={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(vt){return K[vt]})}var mt=/\/+/g;function ht(O,K){return typeof O=="object"&&O!==null&&O.key!=null?it(""+O.key):K.toString(36)}function Y(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(U,U):(O.status="pending",O.then(function(K){O.status==="pending"&&(O.status="fulfilled",O.value=K)},function(K){O.status==="pending"&&(O.status="rejected",O.reason=K)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function ot(O,K,vt,ft,Ct){var Ot=typeof O;(Ot==="undefined"||Ot==="boolean")&&(O=null);var Vt=!1;if(O===null)Vt=!0;else switch(Ot){case"bigint":case"string":case"number":Vt=!0;break;case"object":switch(O.$$typeof){case o:case e:Vt=!0;break;case v:return Vt=O._init,ot(Vt(O._payload),K,vt,ft,Ct)}}if(Vt)return Ct=Ct(O),Vt=ft===""?"."+ht(O,0):ft,I(Ct)?(vt="",Vt!=null&&(vt=Vt.replace(mt,"$&/")+"/"),ot(Ct,K,vt,"",function(Be){return Be})):Ct!=null&&(et(Ct)&&(Ct=B(Ct,vt+(Ct.key==null||O&&O.key===Ct.key?"":(""+Ct.key).replace(mt,"$&/")+"/")+Vt)),K.push(Ct)),1;Vt=0;var At=ft===""?".":ft+":";if(I(O))for(var Dt=0;Dt<O.length;Dt++)ft=O[Dt],Ot=At+ht(ft,Dt),Vt+=ot(ft,K,vt,Ot,Ct);else if(Dt=E(O),typeof Dt=="function")for(O=Dt.call(O),Dt=0;!(ft=O.next()).done;)ft=ft.value,Ot=At+ht(ft,Dt++),Vt+=ot(ft,K,vt,Ot,Ct);else if(Ot==="object"){if(typeof O.then=="function")return ot(Y(O),K,vt,ft,Ct);throw K=String(O),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return Vt}function $(O,K,vt){if(O==null)return O;var ft=[],Ct=0;return ot(O,ft,"","",function(Ot){return K.call(vt,Ot,Ct++)}),ft}function Mt(O){if(O._status===-1){var K=O._result,vt=K();vt.then(function(ft){(O._status===0||O._status===-1)&&(O._status=1,O._result=ft,vt.status===void 0&&(vt.status="fulfilled",vt.value=ft))},function(ft){(O._status===0||O._status===-1)&&(O._status=2,O._result=ft,vt.status===void 0&&(vt.status="rejected",vt.reason=ft))}),O._status===-1&&(O._status=0,O._result=vt)}if(O._status===1)return O._result.default;throw O._result}var Et=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function Xt(O){var K=z.T,vt={};vt.types=K!==null?K.types:null,z.T=vt;try{var ft=O(),Ct=z.S;Ct!==null&&Ct(vt,ft),typeof ft=="object"&&ft!==null&&typeof ft.then=="function"&&ft.then(U,Et)}catch(Ot){Et(Ot)}finally{K!==null&&vt.types!==null&&(K.types=vt.types),z.T=K}}function re(O){var K=z.T;if(K!==null){var vt=K.types;vt===null?K.types=[O]:vt.indexOf(O)===-1&&vt.push(O)}else Xt(re.bind(null,O))}var Ne={map:$,forEach:function(O,K,vt){$(O,function(){K.apply(this,arguments)},vt)},count:function(O){var K=0;return $(O,function(){K++}),K},toArray:function(O){return $(O,function(K){return K})||[]},only:function(O){if(!et(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return ce.Activity=g,ce.Children=Ne,ce.Component=D,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=C,ce.StrictMode=s,ce.Suspense=p,ce.ViewTransition=_,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,ce.__COMPILER_RUNTIME={__proto__:null,c:function(O){return z.H.useMemoCache(O)}},ce.addTransitionType=re,ce.cache=function(O){return function(){return O.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(O,K,vt){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var ft=M({},O.props),Ct=O.key;if(K!=null)for(Ot in K.key!==void 0&&(Ct=""+K.key),K)!N.call(K,Ot)||Ot==="key"||Ot==="__self"||Ot==="__source"||Ot==="ref"&&K.ref===void 0||(ft[Ot]=K[Ot]);var Ot=arguments.length-2;if(Ot===1)ft.children=vt;else if(1<Ot){for(var Vt=Array(Ot),At=0;At<Ot;At++)Vt[At]=arguments[At+2];ft.children=Vt}return w(O.type,Ct,ft)},ce.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:c,_context:O},O},ce.createElement=function(O,K,vt){var ft,Ct={},Ot=null;if(K!=null)for(ft in K.key!==void 0&&(Ot=""+K.key),K)N.call(K,ft)&&ft!=="key"&&ft!=="__self"&&ft!=="__source"&&(Ct[ft]=K[ft]);var Vt=arguments.length-2;if(Vt===1)Ct.children=vt;else if(1<Vt){for(var At=Array(Vt),Dt=0;Dt<Vt;Dt++)At[Dt]=arguments[Dt+2];Ct.children=At}if(O&&O.defaultProps)for(ft in Vt=O.defaultProps,Vt)Ct[ft]===void 0&&(Ct[ft]=Vt[ft]);return w(O,Ot,Ct)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(O){return{$$typeof:h,render:O}},ce.isValidElement=et,ce.lazy=function(O){return{$$typeof:v,_payload:{_status:-1,_result:O},_init:Mt}},ce.memo=function(O,K){return{$$typeof:m,type:O,compare:K===void 0?null:K}},ce.startTransition=Xt,ce.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},ce.use=function(O){return z.H.use(O)},ce.useActionState=function(O,K,vt){return z.H.useActionState(O,K,vt)},ce.useCallback=function(O,K){return z.H.useCallback(O,K)},ce.useContext=function(O){return z.H.useContext(O)},ce.useDebugValue=function(){},ce.useDeferredValue=function(O,K){return z.H.useDeferredValue(O,K)},ce.useEffect=function(O,K){return z.H.useEffect(O,K)},ce.useEffectEvent=function(O){return z.H.useEffectEvent(O)},ce.useId=function(){return z.H.useId()},ce.useImperativeHandle=function(O,K,vt){return z.H.useImperativeHandle(O,K,vt)},ce.useInsertionEffect=function(O,K){return z.H.useInsertionEffect(O,K)},ce.useLayoutEffect=function(O,K){return z.H.useLayoutEffect(O,K)},ce.useMemo=function(O,K){return z.H.useMemo(O,K)},ce.useOptimistic=function(O,K){return z.H.useOptimistic(O,K)},ce.useReducer=function(O,K,vt){return z.H.useReducer(O,K,vt)},ce.useRef=function(O){return z.H.useRef(O)},ce.useState=function(O){return z.H.useState(O)},ce.useSyncExternalStore=function(O,K,vt){return z.H.useSyncExternalStore(O,K,vt)},ce.useTransition=function(){return z.H.useTransition()},ce.version="19.3.1",ce}var z_;function cm(){return z_||(z_=1,Ud.exports=T1()),Ud.exports}var on=cm(),Nd={exports:{}},Rl={},Ld={exports:{}},Od={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B_;function b1(){return B_||(B_=1,(function(o){function e(Y,ot){var $=Y.length;Y.push(ot);t:for(;0<$;){var Mt=$-1>>>1,Et=Y[Mt];if(0<l(Et,ot))Y[Mt]=ot,Y[$]=Et,$=Mt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var ot=Y[0],$=Y.pop();if($!==ot){Y[0]=$;t:for(var Mt=0,Et=Y.length,Xt=Et>>>1;Mt<Xt;){var re=2*(Mt+1)-1,Ne=Y[re],O=re+1,K=Y[O];if(0>l(Ne,$))O<Et&&0>l(K,Ne)?(Y[Mt]=K,Y[O]=$,Mt=O):(Y[Mt]=Ne,Y[re]=$,Mt=re);else if(O<Et&&0>l(K,$))Y[Mt]=K,Y[O]=$,Mt=O;else break t}}return ot}function l(Y,ot){var $=Y.sortIndex-ot.sortIndex;return $!==0?$:Y.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],m=[],v=1,g=null,_=3,S=!1,E=!1,T=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function C(Y){for(var ot=i(m);ot!==null;){if(ot.callback===null)s(m);else if(ot.startTime<=Y)s(m),ot.sortIndex=ot.expirationTime,e(p,ot);else break;ot=i(m)}}function H(Y){if(T=!1,C(Y),!E)if(i(p)!==null)E=!0,I||(I=!0,et());else{var ot=i(m);ot!==null&&ht(H,ot.startTime-Y)}}var I=!1,U=-1,z=5,N=-1;function w(){return M?!0:!(o.unstable_now()-N<z)}function B(){if(M=!1,I){var Y=o.unstable_now();N=Y;var ot=!0;try{t:{E=!1,T&&(T=!1,D(U),U=-1),S=!0;var $=_;try{e:{for(C(Y),g=i(p);g!==null&&!(g.expirationTime>Y&&w());){var Mt=g.callback;if(typeof Mt=="function"){g.callback=null,_=g.priorityLevel;var Et=Mt(g.expirationTime<=Y);if(Y=o.unstable_now(),typeof Et=="function"){g.callback=Et,C(Y),ot=!0;break e}g===i(p)&&s(p),C(Y)}else s(p);g=i(p)}if(g!==null)ot=!0;else{var Xt=i(m);Xt!==null&&ht(H,Xt.startTime-Y),ot=!1}}break t}finally{g=null,_=$,S=!1}ot=void 0}}finally{ot?et():I=!1}}}var et;if(typeof L=="function")et=function(){L(B)};else if(typeof MessageChannel<"u"){var it=new MessageChannel,mt=it.port2;it.port1.onmessage=B,et=function(){mt.postMessage(null)}}else et=function(){x(B,0)};function ht(Y,ot){U=x(function(){Y(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(Y){switch(_){case 1:case 2:case 3:var ot=3;break;default:ot=_}var $=_;_=ot;try{return Y()}finally{_=$}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(Y,ot){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var $=_;_=Y;try{return ot()}finally{_=$}},o.unstable_scheduleCallback=function(Y,ot,$){var Mt=o.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?Mt+$:Mt):$=Mt,Y){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=$+Et,Y={id:v++,callback:ot,priorityLevel:Y,startTime:$,expirationTime:Et,sortIndex:-1},$>Mt?(Y.sortIndex=$,e(m,Y),i(p)===null&&Y===i(m)&&(T?(D(U),U=-1):T=!0,ht(H,$-Mt))):(Y.sortIndex=Et,e(p,Y),E||S||(E=!0,I||(I=!0,et()))),Y},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(Y){var ot=_;return function(){var $=_;_=ot;try{return Y.apply(this,arguments)}finally{_=$}}}})(Od)),Od}var H_;function A1(){return H_||(H_=1,Ld.exports=b1()),Ld.exports}var Pd={exports:{}},jn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var V_;function w1(){if(V_)return jn;V_=1;var o=cm();function e(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)g+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,g,_){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===d?d:""+S,children:v,containerInfo:g,implementation:_}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return jn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,jn.browser=function(v){return{$$typeof:c,_reason:v}},jn.createPortal=function(v,g){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return h(v,g,null,_)},jn.flushSync=function(v){var g=p.T,_=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=g,s.p=_,s.d.f()}},jn.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},jn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},jn.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var _=g.as,S=m(_,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,T=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;_==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:T}):_==="script"&&s.d.X(v,{crossOrigin:S,integrity:E,fetchPriority:T,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},jn.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var _=m(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},jn.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var _=g.as,S=m(_,g.crossOrigin);s.d.L(v,_,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},jn.preloadModule=function(v,g){if(typeof v=="string")if(g){var _=m(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},jn.requestFormReset=function(v){s.d.r(v)},jn.unstable_batchedUpdates=function(v,g){return v(g)},jn.useFormState=function(v,g,_){return p.H.useFormState(v,g,_)},jn.useFormStatus=function(){return p.H.useHostTransitionStatus()},jn.version="19.3.1",jn}var G_;function C1(){if(G_)return Pd.exports;G_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Pd.exports=w1(),Pd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k_;function R1(){if(k_)return Rl;k_=1;var o=A1(),e=cm(),i=C1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var y=!1,b=u.child;b;){if(b===a){y=!0,a=u,r=f;break}if(b===r){y=!0,r=u,a=f;break}b=b.sibling}if(!y){for(b=f.child;b;){if(b===a){y=!0,a=f,r=u;break}if(b===r){y=!0,r=f,a=u;break}b=b.sibling}if(!y)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=_(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,D=null;function L(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function C(t,n,a){return t===a?(D=t,!1):t===n?(D!==null&&(x=t),!0):!1}function H(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var U=Object.assign,z=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),it=Symbol.for("react.profiler"),mt=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Xt=Symbol.for("react.activity"),re=Symbol.for("react.legacy_hidden"),Ne=Symbol.for("react.memo_cache_sentinel"),O=Symbol.for("react.view_transition"),K=Symbol.for("react.recoverable"),vt=Symbol.iterator;function ft(t){return t===null||typeof t!="object"?null:(t=vt&&t[vt]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Symbol.for("react.client.reference");function Ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ct?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case B:return"Fragment";case it:return"Profiler";case et:return"StrictMode";case ot:return"Suspense";case $:return"SuspenseList";case Xt:return"Activity";case O:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case ht:return t.displayName||"Context";case mt:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return n=t.displayName||null,n!==null?n:Ot(t.type)||"Memo";case Et:n=t._payload,t=t._init;try{return Ot(t(n))}catch{}}return null}var Vt=Array.isArray,At=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Dt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Be={pending:!1,data:null,method:null,action:null},k=[],Cn=-1;function ue(t){return{current:t}}function te(t){0>Cn||(t.current=k[Cn],k[Cn]=null,Cn--)}function Ut(t,n){Cn++,k[Cn]=t.current,t.current=n}var Ae=ue(null),jt=ue(null),P=ue(null),A=ue(null);function at(t,n){switch(Ut(P,n),Ut(jt,t),Ut(Ae,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Xv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Xv(n),t=qv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}te(Ae),Ut(Ae,t)}function _t(){te(Ae),te(jt),te(P)}function St(t){var n=t.memoizedState;n!==null&&($r._currentValue=n.memoizedState,Ut(A,t)),n=Ae.current;var a=qv(n,t.type);n!==a&&(Ut(jt,t),Ut(Ae,a))}function gt(t){jt.current===t&&(te(Ae),te(jt)),A.current===t&&(te(A),$r._currentValue=Be)}var Zt,Ft;function Bt(t){if(Zt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Zt=n&&n[1]||"",Ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zt+t+Ft}var xe=!1;function bt(t,n){if(!t||xe)return"";xe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Nt){var W=Nt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Nt){W=Nt}pt=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(Nt){W=Nt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Nt){if(Nt&&W&&typeof Nt.stack=="string")return[Nt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),y=f[0],b=f[1];if(y&&b){var F=y.split(`
`),Z=b.split(`
`);for(u=r=0;r<F.length&&!F[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Z.length&&!Z[u].includes("DetermineComponentFrameRoot");)u++;if(r===F.length||u===Z.length)for(r=F.length-1,u=Z.length-1;1<=r&&0<=u&&F[r]!==Z[u];)u--;for(;1<=r&&0<=u;r--,u--)if(F[r]!==Z[u]){if(r!==1||u!==1)do if(r--,u--,0>u||F[r]!==Z[u]){var st=`
`+F[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=u);break}}}finally{xe=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Bt(a):""}function qt(t,n){switch(t.tag){case 26:case 27:case 5:return Bt(t.type);case 16:return Bt("Lazy");case 13:return t.child!==n&&n!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function ee(t){try{var n="",a=null;do n+=qt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ae=Object.prototype.hasOwnProperty,kt=o.unstable_scheduleCallback,ye=o.unstable_cancelCallback,he=o.unstable_shouldYield,We=o.unstable_requestPaint,X=o.unstable_now,It=o.unstable_getCurrentPriorityLevel,ut=o.unstable_ImmediatePriority,yt=o.unstable_UserBlockingPriority,zt=o.unstable_NormalPriority,Ht=o.unstable_LowPriority,fe=o.unstable_IdlePriority,cn=o.log,Ln=o.unstable_setDisableYieldValue,Le=null,sn=null;function On(t){if(typeof cn=="function"&&Ln(t),sn&&typeof sn.setStrictMode=="function")try{sn.setStrictMode(Le,t)}catch{}}var Qn=Math.clz32?Math.clz32:Io,Xl=Math.log,ma=Math.LN2;function Io(t){return t>>>=0,t===0?32:31-(Xl(t)/ma|0)|0}var Us=256,Ns=262144,ga=4194304;function $i(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function va(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,y=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~f,r!==0?u=$i(r):(y&=b,y!==0?u=$i(y):a||(a=b&~t,a!==0&&(u=$i(a))))):(b=r&~f,b!==0?u=$i(b):y!==0?u=$i(y):a||(a=r&~t,a!==0&&(u=$i(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function qa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function zo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Qn(a),u=1<<r;n|=t[r],a&=~u}return n}function af(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ql(){var t=ga;return ga<<=1,(ga&62914560)===0&&(ga=4194304),t}function Bo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ls(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function sf(t,n,a,r,u,f){var y=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,F=t.expirationTimes,Z=t.hiddenUpdates;for(a=y&~a;0<a;){var st=31-Qn(a),pt=1<<st;b[st]=0,F[st]=-1;var W=Z[st];if(W!==null)for(Z[st]=null,st=0;st<W.length;st++){var nt=W[st];nt!==null&&(nt.lane&=-536870913)}a&=~pt}r!==0&&Wl(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(y&~n))}function Wl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Qn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function R(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Qn(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function Q(t,n){var a=n&-n;return a=(a&42)!==0?1:rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function J(){var t=Dt.p;return t!==0?t:(t=window.event,t===void 0?32:C_(t.type))}function Tt(t,n){var a=Dt.p;try{return Dt.p=t,n()}finally{Dt.p=a}}var Rt=Math.random().toString(36).slice(2),wt="__reactFiber$"+Rt,Lt="__reactProps$"+Rt,ne="__reactContainer$"+Rt,oe="__reactEvents$"+Rt,$t="__reactListeners$"+Rt,Oe="__reactHandles$"+Rt,Fe="__reactResources$"+Rt,en="__reactMarker$"+Rt,Je="__reactLoad$"+Rt;function Se(t){delete t[wt],delete t[Lt],delete t[$t],delete t[Oe]}function Qt(t){var n;if(n=t[wt])return n;for(var a=t.parentNode;a;){if(n=a[ne]||a[wt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=l_(t);t!==null;){if(a=t[wt])return a;t=l_(t)}return n}t=a,a=t.parentNode}return null}function un(t){if(t=t[wt]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function we(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Pn(t){var n=t[Fe];return n||(n=t[Fe]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function rn(t){t[en]=!0}function Kn(t){t[Je]=void 0}var Wa=new Set,$e={};function Sn(t,n){Rn(t,n),Rn(t+"Capture",n)}function Rn(t,n){for($e[t]=n,t=0;t<n.length;t++)Wa.add(n[t])}var Vn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Gn={},gr={};function _a(t){return ae.call(gr,t)?!0:ae.call(Gn,t)?!1:Vn.test(t)?gr[t]=!0:(Gn[t]=!0,!1)}var Ie=!1;function Dm(){var t=Ie;return Ie=!1,t}function Yl(t,n,a){if(_a(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function jl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ya(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function pi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Um(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Hx(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(y){a=""+y,f.call(this,y)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(y){a=""+y},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function rf(t){if(!t._valueTracker){var n=Um(t)?"checked":"value";t._valueTracker=Hx(t,n,""+t[n])}}function Nm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Um(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Vx=/[\n"\\]/g;function Ai(t){return t.replace(Vx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function of(t,n,a,r,u,f,y,b){t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),n!=null?y==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+pi(n)):t.value!==""+pi(n)&&(t.value=""+pi(n)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),n!=null?y==="number"&&t.value==n?lf(t,pi(t.value)):lf(t,pi(n)):a!=null?lf(t,pi(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+pi(b):t.removeAttribute("name")}function Lm(t,n,a,r,u,f,y,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){rf(t);return}a=a!=null?""+pi(a):"",n=n!=null?""+pi(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y),rf(t)}function lf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function vr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+pi(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Om(t,n,a){if(n!=null&&(n=""+pi(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+pi(a):""}function Pm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Vt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=pi(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),rf(t)}function _r(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Gx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Gx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Im(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ie=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Fm(t,u,r),Ie=!0)}else for(var f in n)n.hasOwnProperty(f)&&Fm(t,f,n[f])}function cf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Xx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zl(t){return Xx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ta(){}var uf=null;function ff(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var yr=null,xr=null;function zm(t){var n=un(t);if(n&&(t=n.stateNode)){var a=t[Lt]||null;t:switch(t=n.stateNode,n.type){case"input":if(of(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ai(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Lt]||null;if(!u)throw Error(s(90));of(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Nm(r)}break t;case"textarea":Om(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&vr(t,!!a.multiple,n,!1)}}}var hf=!1;function Bm(t,n,a){if(hf)return t(n,a);hf=!0;try{var r=t(n);return r}finally{if(hf=!1,(yr!==null||xr!==null)&&(Zc(),yr&&(n=yr,t=xr,xr=yr=null,zm(n),t)))for(n=0;n<t.length;n++)zm(t[n])}}function Ho(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Lt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var xa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),df=!1;if(xa)try{var Vo={};Object.defineProperty(Vo,"passive",{get:function(){df=!0}}),window.addEventListener("test",Vo,Vo),window.removeEventListener("test",Vo,Vo)}catch{df=!1}var Ya=null,pf=null,Ql=null;function Hm(){if(Ql)return Ql;var t,n=pf,a=n.length,r,u="value"in Ya?Ya.value:Ya.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var y=a-t;for(r=1;r<=y&&n[a-r]===u[f-r];r++);return Ql=u.slice(t,1<r?1-r:void 0)}function Kl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Jl(){return!0}function Vm(){return!1}function ei(t){function n(a,r,u,f,y){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=y,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Jl:Vm,this.isPropagationStopped=Vm,this}return U(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Jl)},persist:function(){},isPersistent:Jl}),n}var ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$l=ei(ja),Go=U({},ja,{view:0,detail:0}),qx=ei(Go),mf,gf,ko,tc=U({},Go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_f,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ko&&(ko&&t.type==="mousemove"?(mf=t.screenX-ko.screenX,gf=t.screenY-ko.screenY):gf=mf=0,ko=t),mf)},movementY:function(t){return"movementY"in t?t.movementY:gf}}),Gm=ei(tc),Wx=U({},tc,{dataTransfer:0}),Yx=ei(Wx),jx=U({},Go,{relatedTarget:0}),vf=ei(jx),Zx=U({},ja,{animationName:0,elapsedTime:0,pseudoElement:0}),Qx=ei(Zx),Kx=U({},ja,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Jx=ei(Kx),$x=U({},ja,{data:0}),km=ei($x),tS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},eS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},nS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function iS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=nS[t])?!!n[t]:!1}function _f(){return iS}var aS=U({},Go,{key:function(t){if(t.key){var n=tS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?eS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_f,charCode:function(t){return t.type==="keypress"?Kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),sS=ei(aS),rS=U({},tc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xm=ei(rS),oS=U({},ja,{submitter:0}),lS=ei(oS),cS=U({},Go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_f}),uS=ei(cS),fS=U({},ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),hS=ei(fS),dS=U({},tc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),pS=ei(dS),mS=U({},ja,{newState:0,oldState:0,source:0}),gS=ei(mS),vS=[9,13,27,32],yf=xa&&"CompositionEvent"in window,Xo=null;xa&&"documentMode"in document&&(Xo=document.documentMode);var _S=xa&&"TextEvent"in window&&!Xo,qm=xa&&(!yf||Xo&&8<Xo&&11>=Xo),Wm=" ",Ym=!1;function jm(t,n){switch(t){case"keyup":return vS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Sr=!1;function yS(t,n){switch(t){case"compositionend":return Zm(n);case"keypress":return n.which!==32?null:(Ym=!0,Wm);case"textInput":return t=n.data,t===Wm&&Ym?null:t;default:return null}}function xS(t,n){if(Sr)return t==="compositionend"||!yf&&jm(t,n)?(t=Hm(),Ql=pf=Ya=null,Sr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return qm&&n.locale!=="ko"?null:n.data;default:return null}}var SS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!SS[t.type]:n==="textarea"}function Km(t,n,a,r){yr?xr?xr.push(r):xr=[r]:yr=r,n=eu(n,"onChange"),0<n.length&&(a=new $l("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var qo=null,Wo=null;function MS(t){zv(t,0)}function ec(t){var n=we(t);if(Nm(n))return t}function Jm(t,n){if(t==="change")return n}var $m=!1;if(xa){var xf;if(xa){var Sf="oninput"in document;if(!Sf){var t0=document.createElement("div");t0.setAttribute("oninput","return;"),Sf=typeof t0.oninput=="function"}xf=Sf}else xf=!1;$m=xf&&(!document.documentMode||9<document.documentMode)}function e0(){qo&&(qo.detachEvent("onpropertychange",n0),Wo=qo=null)}function n0(t){if(t.propertyName==="value"&&ec(Wo)){var n=[];Km(n,Wo,t,ff(t)),Bm(MS,n)}}function ES(t,n,a){t==="focusin"?(e0(),qo=n,Wo=a,qo.attachEvent("onpropertychange",n0)):t==="focusout"&&e0()}function TS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ec(Wo)}function bS(t,n){if(t==="click")return ec(n)}function AS(t,n){if(t==="input"||t==="change")return ec(n)}function wS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var mi=typeof Object.is=="function"?Object.is:wS;function Yo(t,n){if(mi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!ae.call(n,u)||!mi(t[u],n[u]))return!1}return!0}function Mf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function i0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function a0(t,n){var a=i0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=i0(a)}}function s0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?s0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function r0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Mf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Mf(t.document)}return n}function Ef(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var CS=xa&&"documentMode"in document&&11>=document.documentMode,Mr=null,Tf=null,jo=null,bf=!1;function o0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bf||Mr==null||Mr!==Mf(r)||(r=Mr,"selectionStart"in r&&Ef(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),jo&&Yo(jo,r)||(jo=r,r=eu(Tf,"onSelect"),0<r.length&&(n=new $l("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=Mr)))}function Os(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Er={animationend:Os("Animation","AnimationEnd"),animationiteration:Os("Animation","AnimationIteration"),animationstart:Os("Animation","AnimationStart"),transitionrun:Os("Transition","TransitionRun"),transitionstart:Os("Transition","TransitionStart"),transitioncancel:Os("Transition","TransitionCancel"),transitionend:Os("Transition","TransitionEnd")},Af={},l0={};xa&&(l0=document.createElement("div").style,"AnimationEvent"in window||(delete Er.animationend.animation,delete Er.animationiteration.animation,delete Er.animationstart.animation),"TransitionEvent"in window||delete Er.transitionend.transition);function Ps(t){if(Af[t])return Af[t];if(!Er[t])return t;var n=Er[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in l0)return Af[t]=n[a];return t}var c0=Ps("animationend"),u0=Ps("animationiteration"),f0=Ps("animationstart"),RS=Ps("transitionrun"),DS=Ps("transitionstart"),US=Ps("transitioncancel"),h0=Ps("transitionend"),d0=new Map,wf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wf.push("scrollEnd");function zi(t,n){d0.set(t,n),Sn(n,[t])}var NS=0;function Sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Gi.identifierPrefix;var a=NS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function p0(t){if(t==null||typeof t=="string")return t;var n=null,a=kr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function Ma(t,n){return t=p0(t),n=p0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var nc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},wi=[],Tr=0,Cf=0;function ic(){for(var t=Tr,n=Cf=Tr=0;n<t;){var a=wi[n];wi[n++]=null;var r=wi[n];wi[n++]=null;var u=wi[n];wi[n++]=null;var f=wi[n];if(wi[n++]=null,r!==null&&u!==null){var y=r.pending;y===null?u.next=u:(u.next=y.next,y.next=u),r.pending=u}f!==0&&m0(a,u,f)}}function ac(t,n,a,r){wi[Tr++]=t,wi[Tr++]=n,wi[Tr++]=a,wi[Tr++]=r,Cf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Rf(t,n,a,r){return ac(t,n,a,r),sc(t)}function Fs(t,n){return ac(t,null,null,n),sc(t)}function m0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Qn(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function sc(t){if(50<gl)throw gl=0,jc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var br={};function LS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(t,n,a,r){return new LS(t,n,a,r)}function Df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ea(t,n){var a=t.alternate;return a===null?(a=ci(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function g0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function rc(t,n,a,r,u,f){var y=0;if(r=t,typeof r=="function")Df(r)&&(y=1);else if(typeof r=="string")y=o1(t,a,Ae.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Xt:return t=ci(31,a,n,u),t.elementType=Xt,t.lanes=f,t;case B:return Is(a.children,u,f,n);case et:y=8,u|=24;break;case it:return t=ci(12,a,n,u|2),t.elementType=it,t.lanes=f,t;case ot:return t=ci(13,a,n,u),t.elementType=ot,t.lanes=f,t;case $:return t=ci(19,a,n,u),t.elementType=$,t.lanes=f,t;case re:case O:return t=u|32,t=ci(30,a,n,t),t.elementType=O,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ht:y=10;break t;case mt:y=9;break t;case Y:y=11;break t;case Mt:y=14;break t;case Et:y=16,r=null;break t}y=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=ci(y,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Is(t,n,a,r){return t=ci(7,t,r,n),t.lanes=a,t}function Uf(t,n,a){return t=ci(6,t,null,n),t.lanes=a,t}function v0(t){var n=ci(18,null,null,0);return n.stateNode=t,n}function Nf(t,n,a){return n=ci(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var _0=new WeakMap;function Ci(t,n){if(typeof t=="object"&&t!==null){var a=_0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ee(n)},_0.set(t,n),n)}return{value:t,source:n,stack:ee(n)}}var Ar=[],wr=0,oc=null,Zo=0,Ri=[],Di=0,Za=null,ea=1,na="";function Ta(t,n){Ar[wr++]=Zo,Ar[wr++]=oc,oc=t,Zo=n}function y0(t,n,a){Ri[Di++]=ea,Ri[Di++]=na,Ri[Di++]=Za,Za=t;var r=ea;t=na;var u=32-Qn(r)-1;r&=~(1<<u),a+=1;var f=32-Qn(n)+u;if(30<f){var y=u-u%5;f=(r&(1<<y)-1).toString(32),r>>=y,u-=y,ea=1<<32-Qn(n)+u|a<<u|r,na=f+t}else ea=1<<f|a<<u|r,na=t}function lc(t){t.return!==null&&(Ta(t,1),y0(t,1,0))}function Lf(t){for(;t===oc;)oc=Ar[--wr],Ar[wr]=null,Zo=Ar[--wr],Ar[wr]=null;for(;t===Za;)Za=Ri[--Di],Ri[Di]=null,na=Ri[--Di],Ri[Di]=null,ea=Ri[--Di],Ri[Di]=null}function x0(t,n){Ri[Di++]=ea,Ri[Di++]=na,Ri[Di++]=Za,ea=n.id,na=n.overflow,Za=t}var Fn=null,nn=null,_e=!1,Qa=null,Ui=!1,Of=Error(s(519));function Ka(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Qo(Ci(n,t)),Of}function S0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[wt]=t,n[Lt]=r,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<_l.length;a++)Ee(_l[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),Lm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),Pm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Gv(n.textContent,a)?(r.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),r.onScroll!=null&&Ee("scroll",n),r.onScrollEnd!=null&&Ee("scrollend",n),r.onClick!=null&&(n.onclick=ta),n=!0):n=!1,n||Ka(t,!0)}function cc(t){for(Fn=t.return;Fn;)switch(Fn.tag){case 5:case 31:case 13:Ui=!1;return;case 27:case 3:Ui=!0;return;default:Fn=Fn.return}}function Cr(t){if(t!==Fn)return!1;if(!_e)return cc(t),_e=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||ud(t.type,t.memoizedProps)),a=!a),a&&nn&&Ka(t),cc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));nn=o_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));nn=o_(t)}else n===27?(n=nn,ds(t.type)?(t=yd,yd=null,nn=t):nn=n):nn=Fn?Li(t.stateNode.nextSibling):null;return!0}function zs(){nn=Fn=null,_e=!1}function Pf(){var t=Qa;return t!==null&&(hi===null?hi=t:hi.push.apply(hi,t),Qa=null),t}function Qo(t){Qa===null?Qa=[t]:Qa.push(t)}var Ff=ue(null),Bs=null,ba=null;function Ja(t,n,a){Ut(Ff,n._currentValue),n._currentValue=a}function Aa(t){t._currentValue=Ff.current,te(Ff)}function uc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function If(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var y=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var F=0;F<n.length;F++)if(b.context===n[F]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),uc(f.return,a,t),r||(y=null);break t}f=b.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(s(341));y.lanes|=a,f=y.alternate,f!==null&&(f.lanes|=a),uc(y,a,t),y=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,y=u.alternate,y!==null&&(y.lanes|=a),uc(u.return,a,t),y=u.child,y=y!==null?y.sibling:null):y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===t){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function Hs(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var b=u.type;mi(u.pendingProps.value,y.value)||(t!==null?t.push(b):t=[b])}}else if(u===A.current){if(y=u.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push($r):t=[$r])}u=u.return}return t!==null&&If(n,t,a,r),n.flags|=262144,t!==null}function fc(t){for(t=t.firstContext;t!==null;){if(!mi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Vs(t){Bs=t,ba=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function kn(t){return M0(Bs,t)}function hc(t,n){return Bs===null&&Vs(t),M0(t,n)}function M0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ba===null){if(t===null)throw Error(s(308));ba=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ba=ba.next=n;return a}var OS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},PS=o.unstable_scheduleCallback,FS=o.unstable_NormalPriority,Mn={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function zf(){return{controller:new OS,data:new Map,refCount:0}}function Ko(t){t.refCount--,t.refCount===0&&PS(FS,function(){t.controller.abort()})}function E0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Jo=null;function IS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var $o=null,Bf=0,Gs=0,Rr=null;function zS(t,n){if($o===null){var a=$o=[];Bf=0,Gs=ed(),Rr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Bf++,n.then(T0,T0),n}function T0(){if(--Bf===0&&(Jo=null,$o!==null)){Rr!==null&&(Rr.status="fulfilled");var t=$o;$o=null,Gs=0,Rr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function BS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var b0=At.S;At.S=function(t,n){if(vv=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&zS(t,n),Jo!==null)for(var a=Yr;a!==null;)E0(a,Jo),a=a.next;if(a=t.types,a!==null){for(var r=Yr;r!==null;)E0(r,a),r=r.next;if(Gs!==0){r=Jo,r===null&&(r=Jo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}b0!==null&&b0(t,n)};var ks=ue(null);function Hf(){var t=ks.current;return t!==null?t:tn.pooledCache}function dc(t,n){n===null?Ut(ks,ks.current):Ut(ks,n.pool)}function A0(){var t=Hf();return t===null?null:{parent:Mn._currentValue,pool:t}}var Dr=Error(s(460)),Vf=Error(s(474)),pc=Error(s(542)),mc={then:function(){}};function w0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function C0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ta,ta),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,D0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(ta,ta);else{if(t=tn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,D0(t),t}throw qs=n,Dr}}function Xs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(qs=a,Dr):a}}var qs=null;function R0(){if(qs===null)throw Error(s(459));var t=qs;return qs=null,t}function D0(t){if(t===Dr||t===pc)throw Error(s(483))}var Ur=null,tl=0;function gc(t){var n=tl;return tl+=1,Ur===null&&(Ur=[]),C0(Ur,t,n)}function $a(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function vc(t,n){throw n.$$typeof===z?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function U0(t){function n(j,V){if(t){var tt=j.deletions;tt===null?(j.deletions=[V],j.flags|=16):tt.push(V)}}function a(j,V){if(!t)return null;for(;V!==null;)n(j,V),V=V.sibling;return null}function r(j){for(var V=new Map;j!==null;)j.key===null?V.set(j.index,j):V.set(j.key,j),j=j.sibling;return V}function u(j,V){return j=Ea(j,V),j.index=0,j.sibling=null,j}function f(j,V,tt){return j.index=tt,t?(tt=j.alternate,tt!==null?(tt=tt.index,tt<V?(j.flags|=2,V):tt):(j.flags|=134217730,V)):(j.flags|=1048576,V)}function y(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function b(j,V,tt,dt){return V===null||V.tag!==6?(V=Uf(tt,j.mode,dt),V.return=j,V):(V=u(V,tt),V.return=j,V)}function F(j,V,tt,dt){var Gt=tt.type;return Gt===B?(j=st(j,V,tt.props.children,dt,tt.key),$a(j,tt),j):V!==null&&(V.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===Et&&Xs(Gt)===V.type)?(V=u(V,tt.props),$a(V,tt),V.return=j,V):(V=rc(tt.type,tt.key,tt.props,null,j.mode,dt),$a(V,tt),V.return=j,V)}function Z(j,V,tt,dt){return V===null||V.tag!==4||V.stateNode.containerInfo!==tt.containerInfo||V.stateNode.implementation!==tt.implementation?(V=Nf(tt,j.mode,dt),V.return=j,V):(V=u(V,tt.children||[]),V.return=j,V)}function st(j,V,tt,dt,Gt){return V===null||V.tag!==7?(V=Is(tt,j.mode,dt,Gt),V.return=j,V):(V=u(V,tt),V.return=j,V)}function pt(j,V,tt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Uf(""+V,j.mode,tt),V.return=j,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case N:return tt=rc(V.type,V.key,V.props,null,j.mode,tt),$a(tt,V),tt.return=j,tt;case w:return V=Nf(V,j.mode,tt),V.return=j,V;case Et:return V=Xs(V),pt(j,V,tt)}if(Vt(V)||ft(V))return V=Is(V,j.mode,tt,null),V.return=j,V;if(typeof V.then=="function")return pt(j,gc(V),tt);if(V.$$typeof===ht)return pt(j,hc(j,V),tt);vc(j,V)}return null}function W(j,V,tt,dt){var Gt=V!==null?V.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Gt!==null?null:b(j,V,""+tt,dt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case N:return tt.key===Gt?F(j,V,tt,dt):null;case w:return tt.key===Gt?Z(j,V,tt,dt):null;case Et:return tt=Xs(tt),W(j,V,tt,dt)}if(Vt(tt)||ft(tt))return Gt!==null?null:st(j,V,tt,dt,null);if(typeof tt.then=="function")return W(j,V,gc(tt),dt);if(tt.$$typeof===ht)return W(j,V,hc(j,tt),dt);vc(j,tt)}return null}function nt(j,V,tt,dt,Gt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return j=j.get(tt)||null,b(V,j,""+dt,Gt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case N:return j=j.get(dt.key===null?tt:dt.key)||null,F(V,j,dt,Gt);case w:return j=j.get(dt.key===null?tt:dt.key)||null,Z(V,j,dt,Gt);case Et:return dt=Xs(dt),nt(j,V,tt,dt,Gt)}if(Vt(dt)||ft(dt))return j=j.get(tt)||null,st(V,j,dt,Gt,null);if(typeof dt.then=="function")return nt(j,V,tt,gc(dt),Gt);if(dt.$$typeof===ht)return nt(j,V,tt,hc(V,dt),Gt);vc(V,dt)}return null}function Nt(j,V,tt,dt){for(var Gt=null,Re=null,Kt=V,ie=V=0,bn=null;Kt!==null&&ie<tt.length;ie++){Kt.index>ie?(bn=Kt,Kt=null):bn=Kt.sibling;var Pe=W(j,Kt,tt[ie],dt);if(Pe===null){Kt===null&&(Kt=bn);break}t&&Kt&&Pe.alternate===null&&n(j,Kt),V=f(Pe,V,ie),Re===null?Gt=Pe:Re.sibling=Pe,Re=Pe,Kt=bn}if(ie===tt.length)return a(j,Kt),_e&&Ta(j,ie),Gt;if(Kt===null){for(;ie<tt.length;ie++)Kt=pt(j,tt[ie],dt),Kt!==null&&(V=f(Kt,V,ie),Re===null?Gt=Kt:Re.sibling=Kt,Re=Kt);return _e&&Ta(j,ie),Gt}for(Kt=r(Kt);ie<tt.length;ie++)bn=nt(Kt,j,ie,tt[ie],dt),bn!==null&&(t&&(Pe=bn.alternate,Pe!==null&&Kt.delete(Pe.key===null?ie:Pe.key)),V=f(bn,V,ie),Re===null?Gt=bn:Re.sibling=bn,Re=bn);return t&&Kt.forEach(function(_s){return n(j,_s)}),_e&&Ta(j,ie),Gt}function Wt(j,V,tt,dt){if(tt==null)throw Error(s(151));for(var Gt=null,Re=null,Kt=V,ie=V=0,bn=null,Pe=tt.next();Kt!==null&&!Pe.done;ie++,Pe=tt.next()){Kt.index>ie?(bn=Kt,Kt=null):bn=Kt.sibling;var _s=W(j,Kt,Pe.value,dt);if(_s===null){Kt===null&&(Kt=bn);break}t&&Kt&&_s.alternate===null&&n(j,Kt),V=f(_s,V,ie),Re===null?Gt=_s:Re.sibling=_s,Re=_s,Kt=bn}if(Pe.done)return a(j,Kt),_e&&Ta(j,ie),Gt;if(Kt===null){for(;!Pe.done;ie++,Pe=tt.next())Pe=pt(j,Pe.value,dt),Pe!==null&&(V=f(Pe,V,ie),Re===null?Gt=Pe:Re.sibling=Pe,Re=Pe);return _e&&Ta(j,ie),Gt}for(Kt=r(Kt);!Pe.done;ie++,Pe=tt.next())Pe=nt(Kt,j,ie,Pe.value,dt),Pe!==null&&(t&&(bn=Pe.alternate,bn!==null&&Kt.delete(bn.key===null?ie:bn.key)),V=f(Pe,V,ie),Re===null?Gt=Pe:Re.sibling=Pe,Re=Pe);return t&&Kt.forEach(function(y1){return n(j,y1)}),_e&&Ta(j,ie),Gt}function pe(j,V,tt,dt){if(typeof tt=="object"&&tt!==null&&tt.type===B&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case N:t:{for(var Gt=tt.key;V!==null;){if(V.key===Gt){if(Gt=tt.type,Gt===B){if(V.tag===7){a(j,V.sibling),dt=u(V,tt.props.children),$a(dt,tt),dt.return=j,j=dt;break t}}else if(V.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===Et&&Xs(Gt)===V.type){a(j,V.sibling),dt=u(V,tt.props),$a(dt,tt),dt.return=j,j=dt;break t}a(j,V);break}else n(j,V);V=V.sibling}tt.type===B?(dt=Is(tt.props.children,j.mode,dt,tt.key),$a(dt,tt),dt.return=j,j=dt):(dt=rc(tt.type,tt.key,tt.props,null,j.mode,dt),$a(dt,tt),dt.return=j,j=dt)}return y(j);case w:t:{for(Gt=tt.key;V!==null;){if(V.key===Gt)if(V.tag===4&&V.stateNode.containerInfo===tt.containerInfo&&V.stateNode.implementation===tt.implementation){a(j,V.sibling),dt=u(V,tt.children||[]),dt.return=j,j=dt;break t}else{a(j,V);break}else n(j,V);V=V.sibling}dt=Nf(tt,j.mode,dt),dt.return=j,j=dt}return y(j);case Et:return tt=Xs(tt),pe(j,V,tt,dt)}if(Vt(tt))return Nt(j,V,tt,dt);if(ft(tt)){if(Gt=ft(tt),typeof Gt!="function")throw Error(s(150));return tt=Gt.call(tt),Wt(j,V,tt,dt)}if(typeof tt.then=="function")return pe(j,V,gc(tt),dt);if(tt.$$typeof===ht)return pe(j,V,hc(j,tt),dt);vc(j,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,V!==null&&V.tag===6?(a(j,V.sibling),dt=u(V,tt),dt.return=j,j=dt):(a(j,V),dt=Uf(tt,j.mode,dt),dt.return=j,j=dt),y(j)):a(j,V)}return function(j,V,tt,dt){try{tl=0;var Gt=pe(j,V,tt,dt);return Ur=null,Gt}catch(Kt){if(Kt===Dr||Kt===pc)throw Kt;var Re=ci(29,Kt,null,j.mode);return Re.lanes=dt,Re.return=j,Re}finally{}}}var Ws=U0(!0),N0=U0(!1),ts=!1;function Gf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function kf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function es(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ns(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(He&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=sc(t),m0(t,null,a),n}return ac(t,r,n,a),sc(t)}function el(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,R(t,a)}}function Xf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var y={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=y:f=f.next=y,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var qf=!1;function nl(){if(qf){var t=Rr;if(t!==null)throw t}}function il(t,n,a,r){qf=!1;var u=t.updateQueue;ts=!1;var f=u.firstBaseUpdate,y=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var F=b,Z=F.next;F.next=null,y===null?f=Z:y.next=Z,y=F;var st=t.alternate;st!==null&&(st=st.updateQueue,b=st.lastBaseUpdate,b!==y&&(b===null?st.firstBaseUpdate=Z:b.next=Z,st.lastBaseUpdate=F))}if(f!==null){var pt=u.baseState;y=0,st=Z=F=null,b=f;do{var W=b.lane&-536870913,nt=W!==b.lane;if(nt?(Ce&W)===W:(r&W)===W){W!==0&&W===Gs&&(qf=!0),st!==null&&(st=st.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Nt=t,Wt=b;W=n;var pe=a;switch(Wt.tag){case 1:if(Nt=Wt.payload,typeof Nt=="function"){pt=Nt.call(pe,pt,W);break t}pt=Nt;break t;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=Wt.payload,W=typeof Nt=="function"?Nt.call(pe,pt,W):Nt,W==null)break t;pt=U({},pt,W);break t;case 2:ts=!0}}W=b.callback,W!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=u.callbacks,nt===null?u.callbacks=[W]:nt.push(W))}else nt={lane:W,tag:b.tag,payload:b.payload,callback:b.callback,next:null},st===null?(Z=st=nt,F=pt):st=st.next=nt,y|=W;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;nt=b,b=nt.next,nt.next=null,u.lastBaseUpdate=nt,u.shared.pending=null}}while(!0);st===null&&(F=pt),u.baseState=F,u.firstBaseUpdate=Z,u.lastBaseUpdate=st,f===null&&(u.shared.lanes=0),cs|=y,t.lanes=y,t.memoizedState=pt}}function L0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function O0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)L0(a[t],n)}var is=ue(null),_c=ue(0);function P0(t,n){t=Ua,Ut(_c,t),Ut(is,n),Ua=t|n.baseLanes}function Wf(){Ut(_c,Ua),Ut(is,is.current)}function Yf(){Ua=_c.current,te(is),te(_c)}var Xn=ue(null),Jn=null;function as(t){var n=t.alternate;Ut(qn,qn.current&1),Ut(Xn,t),Jn===null&&(n===null||is.current!==null||n.memoizedState!==null)&&(Jn=t)}function jf(t){Ut(qn,qn.current),Ut(Xn,t),Jn===null&&(Jn=t)}function F0(t){t.tag===22?(Ut(qn,qn.current),Ut(Xn,t),Jn===null&&(Jn=t)):ss()}function ss(){Ut(qn,qn.current),Ut(Xn,Xn.current)}function gi(t){te(Xn),Jn===t&&(Jn=null),te(qn)}var qn=ue(0);function al(t,n){Ut(Xn,Xn.current),Ut(qn,n)}function Zf(t){te(qn),te(Xn),Jn===t&&(Jn=null)}function yc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||vd(a)||_d(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var wa=0,de=null,Ye=null,En=null,xc=!1,Nr=!1,Ys=!1,Sc=0,sl=0,Lr=null,HS=0;function gn(){throw Error(s(321))}function Qf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!mi(t[a],n[a]))return!1;return!0}function Kf(t,n,a,r,u,f){return wa=f,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,At.H=t===null||t.memoizedState===null?yg:xg,Ys=!1,f=a(r,u),Ys=!1,Nr&&(f=z0(n,a,r,u)),I0(t),f}function I0(t){At.H=Cc;var n=Ye!==null&&Ye.next!==null;if(wa=0,En=Ye=de=null,xc=!1,sl=0,Lr=null,n)throw Error(s(300));t===null||Tn||(t=t.dependencies,t!==null&&fc(t)&&(Tn=!0))}function z0(t,n,a,r){de=t;var u=0;do{if(Nr&&(Lr=null),sl=0,Nr=!1,25<=u)throw Error(s(301));if(u+=1,En=Ye=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}At.H=jS,f=n(a,r)}while(Nr);return f}function VS(){var t=At.H,n=t.useState()[0];return n=typeof n.then=="function"?rl(n):n,t=t.useState()[0],(Ye!==null?Ye.memoizedState:null)!==t&&(de.flags|=1024),n}function Jf(){var t=Sc!==0;return Sc=0,t}function $f(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function th(t){if(xc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}xc=!1}wa=0,En=Ye=de=null,Nr=!1,sl=Sc=0,Lr=null}function ni(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?de.memoizedState=En=t:En=En.next=t,En}function yn(){if(Ye===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=Ye.next;var n=En===null?de.memoizedState:En.next;if(n!==null)En=n,Ye=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));Ye=t,t={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},En===null?de.memoizedState=En=t:En=En.next=t}return En}function Mc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function rl(t){var n=sl;return sl+=1,Lr===null&&(Lr=[]),t=C0(Lr,t,n),n=de,(En===null?n.memoizedState:En.next)===null&&(n=n.alternate,At.H=n===null||n.memoizedState===null?yg:xg),t}function Ec(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return rl(t);if(t.$$typeof===K)return;if(t.$$typeof===ht)return kn(t)}throw Error(s(438,String(t)))}function eh(t){var n=null,a=de.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Mc(),de.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Ne;return n.index++,a}function Ca(t,n){return typeof n=="function"?n(t):n}function Tc(t){var n=yn();return nh(n,Ye,t)}function nh(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var y=u.next;u.next=f.next,f.next=y}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var b=y=null,F=null,Z=n,st=!1;do{var pt=Z.lane&-536870913;if(pt!==Z.lane?(Ce&pt)===pt:(wa&pt)===pt){var W=Z.revertLane;if(W===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),pt===Gs&&(st=!0);else if((wa&W)===W){Z=Z.next,W===Gs&&(st=!0);continue}else pt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},F===null?(b=F=pt,y=f):F=F.next=pt,de.lanes|=W,cs|=W;pt=Z.action,Ys&&a(f,pt),f=Z.hasEagerState?Z.eagerState:a(f,pt)}else W={lane:pt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},F===null?(b=F=W,y=f):F=F.next=W,de.lanes|=pt,cs|=pt;Z=Z.next}while(Z!==null&&Z!==n);if(F===null?y=f:F.next=b,!mi(f,t.memoizedState)&&(Tn=!0,st&&(a=Rr,a!==null)))throw a;t.memoizedState=f,t.baseState=y,t.baseQueue=F,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function ih(t){var n=yn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var y=u=u.next;do f=t(f,y.action),y=y.next;while(y!==u);mi(f,n.memoizedState)||(Tn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function B0(t,n,a){var r=de,u=yn(),f=_e;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var y=!mi((Ye||u).memoizedState,a);if(y&&(u.memoizedState=a,Tn=!0),u=u.queue,rh(G0.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||y||En!==null&&(En.memoizedState.tag&1)!==0,Or(t?9:8,{destroy:void 0},V0.bind(null,r,u,a,n),null),t){if(r.flags|=2048,tn===null)throw Error(s(349));f||(wa&127)!==0||H0(r,n,a)}return a}function H0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=de.updateQueue,n===null?(n=Mc(),de.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function V0(t,n,a,r){n.value=a,n.getSnapshot=r,k0(n)&&X0(t)}function G0(t,n,a){return a(function(){k0(n)&&X0(t)})}function k0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!mi(t,a)}catch{return!0}}function X0(t){var n=Fs(t,2);n!==null&&di(n,t,2)}function ah(t){var n=ni();if(typeof t=="function"){var a=t;if(t=a(),Ys){On(!0);try{a()}finally{On(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:t},n}function q0(t,n,a,r){return t.baseState=a,nh(t,Ye,typeof r=="function"?r:Ca)}function GS(t,n,a,r,u){if(wc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){f.listeners.push(y)}};At.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,W0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function W0(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=At.T,y={};y.types=f!==null?f.types:null,At.T=y;try{var b=a(u,r),F=At.S;F!==null&&F(y,b),Y0(t,n,b)}catch(Z){sh(t,n,Z)}finally{f!==null&&y.types!==null&&(f.types=y.types),At.T=f}}else try{f=a(u,r),Y0(t,n,f)}catch(Z){sh(t,n,Z)}}function Y0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){j0(t,n,r)},function(r){return sh(t,n,r)}):j0(t,n,a)}function j0(t,n,a){n.status="fulfilled",n.value=a,Z0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,W0(t,a)))}function sh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Z0(n),n=n.next;while(n!==r)}t.action=null}function Z0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Q0(t,n){return n}function K0(t,n){if(_e){var a=tn.formState;if(a!==null){t:{var r=de;if(_e){if(nn){e:{for(var u=nn,f=Ui;u.nodeType!==8;){if(!f){u=null;break e}if(u=Li(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){nn=Li(u.nextSibling),r=u.data==="F!";break t}}Ka(r)}r=!1}r&&(n=a[0])}}return a=ni(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Q0,lastRenderedState:n},a.queue=r,a=gg.bind(null,de,r),r.dispatch=a,r=ah(!1),f=fh.bind(null,de,!1,r.queue),r=ni(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=GS.bind(null,de,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function J0(t){var n=yn();return $0(n,Ye,t)}function $0(t,n,a){if(n=nh(t,n,Q0)[0],t=Tc(Ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=rl(n)}catch(y){throw y===Dr?pc:y}else r=n;n=yn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(de.flags|=2048,Or(9,{destroy:void 0},kS.bind(null,u,a),null)),[r,f,t]}function kS(t,n){t.action=n}function tg(t){var n=yn(),a=Ye;if(a!==null)return $0(n,a,t);yn(),n=n.memoizedState,a=yn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Or(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=de.updateQueue,n===null&&(n=Mc(),de.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function eg(){return yn().memoizedState}function bc(t,n,a,r){var u=ni();de.flags|=t,u.memoizedState=Or(1|n,{destroy:void 0},a,r===void 0?null:r)}function Ac(t,n,a,r){var u=yn();r=r===void 0?null:r;var f=u.memoizedState.inst;Ye!==null&&r!==null&&Qf(r,Ye.memoizedState.deps)?u.memoizedState=Or(n,f,a,r):(de.flags|=t,u.memoizedState=Or(1|n,f,a,r))}function ng(t,n){bc(8390656,8,t,n)}function rh(t,n){Ac(2048,8,t,n)}function XS(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=Mc(),de.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function ig(t){var n=yn().memoizedState;return XS({ref:n,nextImpl:t}),function(){if((He&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function ag(t,n){return Ac(4,2,t,n)}function sg(t,n){return Ac(4,4,t,n)}function rg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function og(t,n,a){a=a!=null?a.concat([t]):null,Ac(4,4,rg.bind(null,n,t),a)}function oh(){}function lg(t,n){var a=yn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Qf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function cg(t,n){var a=yn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Qf(n,r[1]))return r[0];if(r=t(),Ys){On(!0);try{t()}finally{On(!1)}}return a.memoizedState=[r,n],r}function lh(t,n,a){return a===void 0||(wa&1073741824)!==0&&(Ce&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=yv(),de.lanes|=t,cs|=t,a)}function ug(t,n,a,r){return mi(a,n)?a:is.current!==null?(t=lh(t,a,r),mi(t,n)||(Tn=!0),t):(wa&106)===0||(wa&1073741824)!==0&&(Ce&261930)===0?(Tn=!0,t.memoizedState=a):(t=yv(),de.lanes|=t,cs|=t,n)}function fg(t,n,a,r,u){var f=Dt.p;Dt.p=f!==0&&8>f?f:8;var y=At.T,b={};b.types=y!==null?y.types:null,At.T=b,fh(t,!1,n,a);try{var F=u(),Z=At.S;if(Z!==null&&Z(b,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var st=BS(F,r);ol(t,n,st,xi(t))}else ol(t,n,r,xi(t))}catch(pt){ol(t,n,{then:function(){},status:"rejected",reason:pt},xi())}finally{Dt.p=f,y!==null&&b.types!==null&&(y.types=b.types),At.T=y}}function qS(){}function ch(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=hg(t).queue;fg(t,u,n,Be,a===null?qS:function(){return dg(t),a(r)})}function hg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Be,baseState:Be,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:Be},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function dg(t){var n=hg(t);n.next===null&&(n=t.alternate.memoizedState),ol(t,n.next.queue,{},xi())}function uh(){return kn($r)}function pg(){return yn().memoizedState}function mg(){return yn().memoizedState}function WS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=xi();t=es(a);var r=ns(n,t,a);r!==null&&(di(r,n,a),el(r,n,a)),n={cache:zf()},t.payload=n;return}n=n.return}}function YS(t,n,a){var r=xi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},wc(t)?vg(n,a):(a=Rf(t,n,a,r),a!==null&&(di(a,t,r),_g(a,n,r)))}function gg(t,n,a){var r=xi();ol(t,n,a,r)}function ol(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(wc(t))vg(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var y=n.lastRenderedState,b=f(y,a);if(u.hasEagerState=!0,u.eagerState=b,mi(b,y))return ac(t,n,u,0),tn===null&&ic(),!1}catch{}finally{}if(a=Rf(t,n,u,r),a!==null)return di(a,t,r),_g(a,n,r),!0}return!1}function fh(t,n,a,r){if(r={lane:2,revertLane:ed(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},wc(t)){if(n)throw Error(s(479))}else n=Rf(t,a,r,2),n!==null&&di(n,t,2)}function wc(t){var n=t.alternate;return t===de||n!==null&&n===de}function vg(t,n){Nr=xc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function _g(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,R(t,a)}}var Cc={readContext:kn,use:Ec,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useLayoutEffect:gn,useInsertionEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useSyncExternalStore:gn,useId:gn,useHostTransitionStatus:gn,useFormState:gn,useActionState:gn,useOptimistic:gn,useMemoCache:gn,useCacheRefresh:gn,useEffectEvent:gn},yg={readContext:kn,use:Ec,useCallback:function(t,n){return ni().memoizedState=[t,n===void 0?null:n],t},useContext:kn,useEffect:ng,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,bc(4194308,4,rg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return bc(4194308,4,t,n)},useInsertionEffect:function(t,n){bc(4,2,t,n)},useMemo:function(t,n){var a=ni();n=n===void 0?null:n;var r=t();if(Ys){On(!0);try{t()}finally{On(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=ni();if(a!==void 0){var u=a(n);if(Ys){On(!0);try{a(n)}finally{On(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=YS.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var n=ni();return t={current:t},n.memoizedState=t},useState:function(t){t=ah(t);var n=t.queue,a=gg.bind(null,de,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:oh,useDeferredValue:function(t,n){var a=ni();return lh(a,t,n)},useTransition:function(){var t=ah(!1);return t=fg.bind(null,de,t.queue,!0,!1),ni().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=de,u=ni();if(_e){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),tn===null)throw Error(s(349));(Ce&127)!==0||H0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,ng(G0.bind(null,r,f,t),[t]),r.flags|=2048,Or(9,{destroy:void 0},V0.bind(null,r,f,a,n),null),a},useId:function(){var t=ni(),n=tn.identifierPrefix;if(_e){var a=na,r=ea;a=(r&~(1<<32-Qn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Sc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=HS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:uh,useFormState:K0,useActionState:K0,useOptimistic:function(t){var n=ni();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=fh.bind(null,de,!0,a),a.dispatch=n,[t,n]},useMemoCache:eh,useCacheRefresh:function(){return ni().memoizedState=WS.bind(null,de)},useEffectEvent:function(t){var n=ni(),a={impl:t};return n.memoizedState=a,function(){if((He&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},xg={readContext:kn,use:Ec,useCallback:lg,useContext:kn,useEffect:rh,useImperativeHandle:og,useInsertionEffect:ag,useLayoutEffect:sg,useMemo:cg,useReducer:Tc,useRef:eg,useState:function(){return Tc(Ca)},useDebugValue:oh,useDeferredValue:function(t,n){var a=yn();return ug(a,Ye.memoizedState,t,n)},useTransition:function(){var t=Tc(Ca)[0],n=yn().memoizedState;return[typeof t=="boolean"?t:rl(t),n]},useSyncExternalStore:B0,useId:pg,useHostTransitionStatus:uh,useFormState:J0,useActionState:J0,useOptimistic:function(t,n){var a=yn();return q0(a,Ye,t,n)},useMemoCache:eh,useCacheRefresh:mg,useEffectEvent:ig},jS={readContext:kn,use:Ec,useCallback:lg,useContext:kn,useEffect:rh,useImperativeHandle:og,useInsertionEffect:ag,useLayoutEffect:sg,useMemo:cg,useReducer:ih,useRef:eg,useState:function(){return ih(Ca)},useDebugValue:oh,useDeferredValue:function(t,n){var a=yn();return Ye===null?lh(a,t,n):ug(a,Ye.memoizedState,t,n)},useTransition:function(){var t=ih(Ca)[0],n=yn().memoizedState;return[typeof t=="boolean"?t:rl(t),n]},useSyncExternalStore:B0,useId:pg,useHostTransitionStatus:uh,useFormState:tg,useActionState:tg,useOptimistic:function(t,n){var a=yn();return Ye!==null?q0(a,Ye,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:eh,useCacheRefresh:mg,useEffectEvent:ig};function hh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:U({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var dh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=xi(),u=es(r);u.payload=n,a!=null&&(u.callback=a),n=ns(t,u,r),n!==null&&(di(n,t,r),el(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=xi(),u=es(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ns(t,u,r),n!==null&&(di(n,t,r),el(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=xi(),r=es(a);r.tag=2,n!=null&&(r.callback=n),n=ns(t,r,a),n!==null&&(di(n,t,a),el(n,t,a))}};function Sg(t,n,a,r,u,f,y){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,y):n.prototype&&n.prototype.isPureReactComponent?!Yo(a,r)||!Yo(u,f):!0}function Mg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&dh.enqueueReplaceState(n,n.state,null)}function js(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=U({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Eg(t){nc(t)}function Tg(t){console.error(t)}function bg(t){nc(t)}function Rc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Ag(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function ph(t,n,a){return a=es(a),a.tag=3,a.payload={element:null},a.callback=function(){Rc(t,n)},a}function wg(t){return t=es(t),t.tag=3,t}function Cg(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){Ag(n,a,r)}}var y=a.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function(){Ag(n,a,r),typeof u!="function"&&(us===null?us=new Set([this]):us.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function ZS(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Hs(n,a,u,!0),a=Xn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Jn===null?Qc():a.alternate===null&&vn===0&&(vn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===mc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Jh(t,r,u)),!1;case 22:return a.flags|=65536,r===mc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Jh(t,r,u)),!1}throw Error(s(435,a.tag))}return Jh(t,r,u),Qc(),!1}if(_e)return n=Xn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Of&&(t=Error(s(422),{cause:r}),Qo(Ci(t,a)))):(r!==Of&&(n=Error(s(423),{cause:r}),Qo(Ci(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=Ci(r,a),u=ph(t.stateNode,r,u),Xf(t,u),vn!==4&&(vn=2)),!1;var f=Error(s(520),{cause:r});if(f=Ci(f,a),ml===null?ml=[f]:ml.push(f),vn!==4&&(vn=2),n===null)return!0;r=Ci(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=ph(a.stateNode,r,t),Xf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(us===null||!us.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=wg(u),Cg(u,t,a,r),Xf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var mh=Error(s(461)),Tn=!1;function Dn(t,n,a,r){n.child=t===null?N0(n,null,a,r):Ws(n,t.child,a,r)}function Rg(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var y={};for(var b in r)b!=="ref"&&(y[b]=r[b])}else y=r;return Vs(n),r=Kf(t,n,a,y,f,u),b=Jf(),t!==null&&!Tn?($f(t,n,u),Ra(t,n,u)):(_e&&b&&lc(n),n.flags|=1,Dn(t,n,r,u),n.child)}function Dg(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!Df(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Ug(t,n,f,r,u)):(t=rc(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Eh(t,u)){var y=f.memoizedProps;if(a=a.compare,a=a!==null?a:Yo,a(y,r)&&t.ref===n.ref)return Ra(t,n,u)}return n.flags|=1,t=Ea(f,r),t.ref=n.ref,t.return=n,n.child=t}function Ug(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(Yo(f,r)&&t.ref===n.ref)if(Tn=!1,n.pendingProps=r=f,Eh(t,u))(t.flags&131072)!==0&&(Tn=!0);else return n.lanes=t.lanes,Ra(t,n,u)}return gh(t,n,a,r,u)}function Ng(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Lg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&dc(n,f!==null?f.cachePool:null),f!==null?P0(n,f):Wf(),F0(n);else return r=n.lanes=536870912,Lg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(dc(n,f.cachePool),P0(n,f),ss(),n.memoizedState=null):(t!==null&&dc(n,null),Wf(),ss());return Dn(t,n,u,a),n.child}function ll(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Lg(t,n,a,r,u){var f=Hf();return f=f===null?null:{parent:Mn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&dc(n,null),Wf(),F0(n),t!==null&&Hs(t,n,r,!0),n.childLanes=u,null}function Dc(t,n){return n=Uc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Og(t,n,a){return Ws(n,t.child,null,a),t=Dc(n,n.pendingProps),t.flags|=2,gi(n),n.memoizedState=null,t}function QS(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(_e){if(r.mode==="hidden")return t=Dc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ll(null,t);if(jf(n),(t=nn)?(t=r_(t,Ui),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ea,overflow:na}:null,retryLane:536870912,hydrationErrors:null},a=v0(t),a.return=n,n.child=a,Fn=n,nn=null)):t=null,t===null)throw Ka(n);return n.lanes=536870912,null}return Dc(n,r)}var f=t.memoizedState;if(f!==null){var y=f.dehydrated;if(jf(n),u)if(n.flags&256)n.flags&=-257,n=Og(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Tn||Hs(t,n,a,!1),u=(a&t.childLanes)!==0,Tn||u){if(is.current===null){if(r=tn,r!==null&&(y=Q(r,a),y!==0&&y!==f.retryLane))throw f.retryLane=y,Fs(t,y),di(r,t,y),mh;Qc()}n=Og(t,n,a)}else t=f.treeContext,nn=Li(y.nextSibling),Fn=n,_e=!0,Qa=null,Ui=!1,t!==null&&x0(n,t),n=Dc(n,r),n.flags|=134221824;return n}return t=Ea(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Pr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function gh(t,n,a,r,u){return Vs(n),a=Kf(t,n,a,r,void 0,u),r=Jf(),t!==null&&!Tn?($f(t,n,u),Ra(t,n,u)):(_e&&r&&lc(n),n.flags|=1,Dn(t,n,a,u),n.child)}function Pg(t,n,a,r,u,f){return Vs(n),n.updateQueue=null,a=z0(n,r,a,u),I0(t),r=Jf(),t!==null&&!Tn?($f(t,n,f),Ra(t,n,f)):(_e&&r&&lc(n),n.flags|=1,Dn(t,n,a,f),n.child)}function Fg(t,n,a,r,u){if(Vs(n),n.stateNode===null){var f=br,y=a.contextType;typeof y=="object"&&y!==null&&(f=kn(y)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=dh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Gf(n),y=a.contextType,f.context=typeof y=="object"&&y!==null?kn(y):br,f.state=n.memoizedState,y=a.getDerivedStateFromProps,typeof y=="function"&&(hh(n,a,y,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(y=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),y!==f.state&&dh.enqueueReplaceState(f,f.state,null),il(n,r,f,u),nl(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,F=js(a,b);f.props=F;var Z=f.context,st=a.contextType;y=br,typeof st=="object"&&st!==null&&(y=kn(st));var pt=a.getDerivedStateFromProps;st=typeof pt=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,st||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||Z!==y)&&Mg(n,f,r,y),ts=!1;var W=n.memoizedState;f.state=W,il(n,r,f,u),nl(),Z=n.memoizedState,b||W!==Z||ts?(typeof pt=="function"&&(hh(n,a,pt,r),Z=n.memoizedState),(F=ts||Sg(n,a,F,r,W,Z,y))?(st||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Z),f.props=r,f.state=Z,f.context=y,r=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,kf(t,n),y=n.memoizedProps,st=js(a,y),f.props=st,pt=n.pendingProps,W=f.context,Z=a.contextType,F=br,typeof Z=="object"&&Z!==null&&(F=kn(Z)),b=a.getDerivedStateFromProps,(Z=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(y!==pt||W!==F)&&Mg(n,f,r,F),ts=!1,W=n.memoizedState,f.state=W,il(n,r,f,u),nl();var nt=n.memoizedState;y!==pt||W!==nt||ts||t!==null&&t.dependencies!==null&&fc(t.dependencies)?(typeof b=="function"&&(hh(n,a,b,r),nt=n.memoizedState),(st=ts||Sg(n,a,st,r,W,nt,F)||t!==null&&t.dependencies!==null&&fc(t.dependencies))?(Z||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,nt,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,nt,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=nt),f.props=r,f.state=nt,f.context=F,r=st):(typeof f.componentDidUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Pr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Ws(n,t.child,null,u),n.child=Ws(n,null,a,u)):Dn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=Ra(t,n,u),t}function Ig(t,n,a,r){return zs(),n.flags|=256,Dn(t,n,a,r),n.child}var vh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _h(t){return{baseLanes:t,cachePool:A0()}}function yh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=yi),t}function zg(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,y;if((y=f)||(y=t!==null&&t.memoizedState===null?!1:(qn.current&2)!==0),y&&(u=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,t===null){if(_e){if(u?as(n):ss(),(t=nn)?(t=r_(t,Ui),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ea,overflow:na}:null,retryLane:536870912,hydrationErrors:null},a=v0(t),a.return=n,n.child=a,Fn=n,nn=null)):t=null,t===null)throw Ka(n);return _d(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(ss(),u=n.mode,f=Uc({mode:"hidden",children:f},u),r=Is(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=_h(a),r.childLanes=yh(t,y,a),n.memoizedState=vh,ll(null,r)):(as(n),xh(n,f))}var b=t.memoizedState;if(b!==null){var F=b.dehydrated;if(F!==null)return KS(t,n,f,y,r,F,b,a)}return u?(ss(),u=r.fallback,f=n.mode,b=t.child,F=b.sibling,r=Ea(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,F!==null?u=Ea(F,u):(u=Is(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,ll(null,r),r=n.child,u=t.child.memoizedState,u===null?u=_h(a):(f=u.cachePool,f!==null?(b=Mn._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=A0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=yh(t,y,a),n.memoizedState=vh,ll(t.child,r)):(as(n),a=t.child,t=a.sibling,a=Ea(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(y=n.deletions,y===null?(n.deletions=[t],n.flags|=16):y.push(t)),n.child=a,n.memoizedState=null,a)}function xh(t,n){return n=Uc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Uc(t,n){return t=ci(22,t,null,n),t.lanes=0,t}function Nc(t,n,a){return Ws(n,t.child,null,a),t=xh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function KS(t,n,a,r,u,f,y,b){if(a)return n.flags&256?(as(n),n.flags&=-257,Nc(t,n,b)):n.memoizedState!==null?(ss(),n.child=t.child,n.flags|=128,null):(ss(),f=u.fallback,y=n.mode,u=Uc({mode:"visible",children:u.children},y),f=Is(f,y,b,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Ws(n,t.child,null,b),u=n.child,u.memoizedState=_h(b),u.childLanes=yh(t,r,b),n.memoizedState=vh,ll(null,u));if(as(n),_d(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var F=r.dgst;return r=F,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Qo({value:u,source:null,stack:null})),Nc(t,n,b)}if(Tn||Hs(t,n,b,!1),r=(b&t.childLanes)!==0,Tn||r){if(is.current!==null)return Nc(t,n,b);if(r=tn,r!==null&&(u=Q(r,b),u!==0&&u!==y.retryLane))throw y.retryLane=u,Fs(t,u),di(r,t,u),mh;return vd(f)||Qc(),Nc(t,n,b)}return vd(f)?(n.flags|=192,n.child=t.child,null):(t=y.treeContext,nn=Li(f.nextSibling),Fn=n,_e=!0,Qa=null,Ui=!1,t!==null&&x0(n,t),n=xh(n,u.children),n.flags|=134221824,n)}function Bg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),uc(t.return,n,a)}function Hg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&yc(a)===null&&(n=t),t=t.sibling}return n}function Lc(t,n,a,r,u,f){var y=t.memoizedState;y===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=r,y.tail=a,y.tailMode=u,y.treeForkCount=f)}function Sh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Mh(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var y=qn.current;if(n.flags&128)return al(n,y),null;var b=(y&2)!==0;if(b?(y=y&1|2,n.flags|=128):y&=1,al(n,y),u==="backwards"&&t!==null?(Sh(t),Dn(t,n,r,a),Sh(t)):Dn(t,n,r,a),r=_e?Zo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bg(t,a,n);else if(t.tag===19)Bg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=Hg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Sh(n)),Lc(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&yc(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Lc(n,!0,a,null,f,r);break;case"together":Lc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Hg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Lc(n,!1,u,a,f,r)}return n.child}function Vg(t,n,a){var r=n.pendingProps;return Ja(n,n.type,r.value),Dn(t,n,r.children,a),n.child}function Ra(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),cs|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Hs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Ea(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ea(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Eh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&fc(t)))}function JS(t,n,a){switch(n.tag){case 3:at(n,n.stateNode.containerInfo),Ja(n,Mn,t.memoizedState.cache),zs();break;case 27:case 5:St(n);break;case 4:at(n,n.stateNode.containerInfo);break;case 10:Ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,jf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return as(n),n.flags|=128,null;r=Hs(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?zg(t,n,a):(as(n),t=Ra(t,n,a),t!==null?t.sibling:null)}as(n);break;case 19:if(n.flags&128)return Mh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Hs(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Mh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),al(n,qn.current),r)break;return null;case 22:return n.lanes=0,Ng(t,n,a,n.pendingProps);case 24:Ja(n,Mn,t.memoizedState.cache)}return Ra(t,n,a)}function Gg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Tn=!0;else{if(!Eh(t,a)&&(n.flags&128)===0)return Tn=!1,JS(t,n,a);Tn=(t.flags&131072)!==0}else Tn=!1,_e&&(n.flags&1048576)!==0&&y0(n,Zo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Xs(n.elementType),n.type=t,typeof t=="function")Df(t)?(r=js(t,r),n.tag=1,n=Fg(null,n,t,r,a)):(n.tag=0,n=gh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===Y){n.tag=11,n=Rg(null,n,t,r,a);break t}else if(u===Mt){n.tag=14,n=Dg(null,n,t,r,a);break t}else if(u===ht){n.tag=10,n.type=t,n=Vg(null,n,a);break t}}throw n=Ot(t)||t,Error(s(306,n,""))}}return n;case 0:return gh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=js(r,n.pendingProps),Fg(t,n,r,u,a);case 3:t:{if(at(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,kf(t,n),il(n,r,null,a);var y=n.memoizedState;if(r=y.cache,Ja(n,Mn,r),r!==f.cache&&If(n,[Mn],a,!0),nl(),r=y.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Ig(t,n,r,a);break t}else if(r!==u){u=Ci(Error(s(424)),n),Qo(u),n=Ig(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(nn=Li(t.firstChild),Fn=n,_e=!0,Qa=null,Ui=!0,a=N0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(zs(),r===u){n=Ra(t,n,a);break t}Dn(t,n,r,a)}n=n.child}return n;case 26:return Pr(t,n),t===null?(a=d_(n.type,null,n.pendingProps,null))?n.memoizedState=a:_e||(n.stateNode=Wv(n.type,n.pendingProps,P.current,n)):n.memoizedState=d_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return St(n),t===null&&_e&&(r=n.stateNode=c_(n.type,n.pendingProps,P.current),Fn=n,Ui=!0,u=nn,ds(n.type)?(yd=u,nn=Li(r.firstChild)):nn=u),Dn(t,n,n.pendingProps.children,a),Pr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&_e&&((u=r=nn)&&(r=WM(r,n.type,n.pendingProps,Ui),r!==null?(n.stateNode=r,Fn=n,nn=Li(r.firstChild),Ui=!1,u=!0):u=!1),u||Ka(n)),St(n),u=n.type,f=n.pendingProps,y=t!==null?t.memoizedProps:null,r=f.children,ud(u,f)?r=null:y!==null&&ud(u,y)&&(n.flags|=32),n.memoizedState!==null&&(u=Kf(t,n,VS,null,null,a),$r._currentValue=u),Pr(t,n),Dn(t,n,r,a),n.child;case 6:return t===null&&_e&&((t=a=nn)&&(a=YM(a,n.pendingProps,Ui),a!==null?(n.stateNode=a,Fn=n,nn=null,t=!0):t=!1),t||Ka(n)),null;case 13:return zg(t,n,a);case 4:return at(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ws(n,null,r,a):Dn(t,n,r,a),n.child;case 11:return Rg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Pr(t,n),Dn(t,n,r,a),n.child;case 8:return Dn(t,n,n.pendingProps.children,a),n.child;case 12:return Dn(t,n,n.pendingProps.children,a),n.child;case 10:return Vg(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Vs(n),u=kn(u),r=r(u),n.flags|=1,Dn(t,n,r,a),n.child;case 14:return Dg(t,n,n.type,n.pendingProps,a);case 15:return Ug(t,n,n.type,n.pendingProps,a);case 19:return Mh(t,n,a);case 31:return QS(t,n,a);case 22:return Ng(t,n,a,n.pendingProps);case 24:return Vs(n),r=kn(Mn),t===null?(u=Hf(),u===null&&(u=tn,f=zf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Gf(n),Ja(n,Mn,u)):((t.lanes&a)!==0&&(kf(t,n),il(n,null,null,a),nl()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ja(n,Mn,r)):(r=f.cache,Ja(n,Mn,r),r!==u.cache&&If(n,[Mn],a,!0))),Dn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:_e&&lc(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Pr(t,n),Dn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Da(t){t.flags|=4}function Th(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?v_(n,r):v_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(Ev())t.flags|=8192;else throw qs=mc,Vf}else t.flags&=-16777217}function kg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!__(n))if(Ev())t.flags|=8192;else throw qs=mc,Vf}function Oc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?ql():536870912,t.lanes|=n,Hr|=n)}function cl(t,n){if(!_e)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function an(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function $S(t,n,a){var r=n.pendingProps;switch(Lf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(n),null;case 1:return an(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Aa(Mn),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Cr(n)?Da(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Pf())),an(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Da(n),f!==null?(an(n),kg(n,f)):(an(n),Th(n,u,null,r,a))):f?f!==t.memoizedState?(Da(n),an(n),kg(n,f)):(an(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Da(n),an(n),Th(n,u,t,r,a)),null;case 27:if(gt(n),a=P.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return an(n),n.subtreeFlags&=-33554433,null}t=Ae.current,Cr(n)?S0(n):(t=c_(u,r,a),n.stateNode=t,Da(n))}return an(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return an(n),n.subtreeFlags&=-33554433,null}if(f=Ae.current,Cr(n))S0(n);else{var y=xl(P.current);switch(f){case 1:f=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=y.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?y.createElement("select",{is:r.is}):y.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?y.createElement(u,{is:r.is}):y.createElement(u)}}f[wt]=n,f[Lt]=r;t:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)f.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break t;for(;y.sibling===null;){if(y.return===null||y.return===n)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=f;t:switch(Yn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Da(n)}}return an(n),n.subtreeFlags&=-33554433,Th(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Da(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=P.current,Cr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=Fn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[wt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Gv(t.nodeValue,a)),t||Ka(n,!0)}else t=xl(t).createTextNode(r),t[wt]=n,n.stateNode=t}return an(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Cr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[wt]=n}else zs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;an(n),t=!1}else a=Pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(gi(n),n):(gi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return an(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Cr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[wt]=n}else zs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;an(n),u=!1}else u=Pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(gi(n),n):(gi(n),null)}return gi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Oc(n,n.updateQueue),an(n),null);case 4:return _t(),t===null&&sd(n.stateNode.containerInfo),n.flags|=67108864,an(n),null;case 10:return Aa(n.type),an(n),null;case 19:if(Zf(n),r=n.memoizedState,r===null)return an(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)cl(r,!1);else{if(vn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=yc(t),f!==null){for(n.flags|=128,cl(r,!1),t=f.updateQueue,n.updateQueue=t,Oc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)g0(a,t),a=a.sibling;return al(n,qn.current&1|2),_e&&Ta(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&X()>Wc&&(n.flags|=128,u=!0,cl(r,!1),n.lanes=4194304)}else{if(!u)if(t=yc(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Oc(n,t),cl(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!_e)return an(n),null}else 2*X()-r.renderingStartTime>Wc&&a!==536870912&&(n.flags|=128,u=!0,cl(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=X(),t.sibling=null,f=qn.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||_e?al(n,f):(a=f,Ut(Xn,n),Ut(qn,a),Jn===null&&(Jn=n)),_e&&Ta(n,r.treeForkCount),t}return an(n),null;case 22:case 23:return gi(n),Yf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(an(n),n.subtreeFlags&6&&(n.flags|=8192)):an(n),a=n.updateQueue,a!==null&&Oc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&te(ks),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Aa(Mn),an(n),null;case 25:return null;case 30:return n.flags|=33554432,an(n),null}throw Error(s(156,n.tag))}function tM(t,n){switch(Lf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Aa(Mn),_t(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(gi(n),n.alternate===null)throw Error(s(340));zs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(gi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));zs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Zf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return Aa(n.type),null;case 22:case 23:return gi(n),Yf(),t!==null&&te(ks),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Aa(Mn),null;case 25:return null;default:return null}}function Xg(t,n){switch(Lf(n),n.tag){case 3:Aa(Mn),_t();break;case 26:case 27:case 5:gt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&gi(n);break;case 13:gi(n);break;case 19:Zf(n);break;case 10:Aa(n.type);break;case 22:case 23:gi(n),Yf(),t!==null&&te(ks);break;case 24:Aa(Mn)}}function ul(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,y=a.inst;r=f(),y.destroy=r}a=a.next}while(a!==u)}}catch(b){ke(n,n.return,b)}}function rs(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var y=r.inst,b=y.destroy;if(b!==void 0){y.destroy=void 0,u=n;var F=a,Z=b;try{Z()}catch(st){ke(u,F,st)}}}r=r.next}while(r!==f)}}catch(st){ke(n,n.return,st)}}function qg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{O0(n,a)}catch(r){ke(t,t.return,r)}}}function Wg(t,n,a){a.props=js(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){ke(t,n,r)}}function ia(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=Sa(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=$v(f)),r=u.ref;break;case 7:if(t.stateNode===null){var y=new Si(t);g(t.child,!1,XM,y,void 0,void 0),t.stateNode=y}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){ke(t,n,b)}}function Wn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){ke(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ke(t,n,u)}else a.current=null}function Pc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)s_(t.stateNode,n[a])}function Yg(t){for(var n=t.return;n!==null&&(Ah(n)&&s_(t.stateNode,n.stateNode),!bh(n));)n=n.return}function fl(t){for(var n=t.return;n!==null&&(Ah(n)&&qM(t.stateNode,n.stateNode),!bh(n));)n=n.return}function bh(t){return t.tag===5||t.tag===3||t.tag===27}function Ah(t){return t&&t.tag===7&&t.stateNode!==null}function wh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){ke(t,t.return,u)}}function Ch(t,n,a){try{var r=t.stateNode;AM(r,t.type,a,n),r[Lt]=n}catch(u){ke(t,t.return,u)}}function jg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ds(t.type)||t.tag===4}function Rh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||jg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ds(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Dh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ta)),Pc(t,r),Ie=!0;else if(u!==4&&(u===27&&(Pc(t,r),r=null,ds(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Dh(t,n,a,r),t=t.sibling;t!==null;)Dh(t,n,a,r),t=t.sibling}function Fc(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Pc(t,r),Ie=!0;else if(u!==4&&(u===27&&(Pc(t,r),r=null,ds(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Fc(t,n,a,r),t=t.sibling;t!==null;)Fc(t,n,a,r),t=t.sibling}function Zg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Yn(n,r,a),n[wt]=t,n[Lt]=a}catch(f){ke(t,t.return,f)}}var Ic=!1,vi=null;function Qg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ic=!0)}var aa=null;function Kg(){var t=aa;return aa=null,t}var ui=0;function Fr(t,n,a,r,u){return ui=0,Jg(t.child,n,a,r,u)}function Jg(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var y=t.stateNode;if(r!==null){var b=dd(y);r.push(b),b.view&&(f=!0)}else f||dd(y).view&&(f=!0);Ic=!0,Kv(y,ui===0?n:n+"_"+ui,a),ui++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||Jg(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function sa(t,n){for(;t!==null;)t.tag===5?Jv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||sa(t.child,n)),t=t.sibling}function zc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(zc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ma(n.default,n.share),n!=="none"&&(Fr(t,a,n,null,!1)||sa(t.child,!1))}t=t.sibling}}function Uh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=Sa(r,a),f=Ma(r.default,a.paired?r.share:r.enter);f!=="none"?Fr(t,u,f,null,!1)?(zc(t),a.paired||n||Xr(t,r.onEnter)):sa(t.child,!1):zc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Uh(t,n),t=t.sibling;else zc(t)}function Nh(t){if(vi!==null&&vi.size!==0){var n=vi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=Ma(a.default,a.share);if(f!=="none"&&(Fr(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Xr(t,a.onShare)):sa(t.child,!1)),n.delete(r),n.size===0)break}}}Nh(t)}t=t.sibling}}}function Lh(t){if(t.tag===30){var n=t.memoizedProps,a=Sa(n,t.stateNode),r=vi!==null?vi.get(a):void 0,u=Ma(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Fr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,vi.delete(a),Xr(t,n.onShare)):Xr(t,n.onExit):sa(t.child,!1)),vi!==null&&Nh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Lh(t),t=t.sibling;else vi!==null&&Nh(t)}function $g(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Sa(n,t.stateNode);n=Ma(n.default,n.update),t.flags&=-5,n!=="none"&&Fr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&$g(t);t=t.sibling}}function Oh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,sa(t.child,!1))}Oh(t)}t=t.sibling}}function Bc(t){if(t.tag===30)t.stateNode.paired=null,sa(t.child,!1),Oh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Bc(t),t=t.sibling;else Oh(t)}function tv(t){for(t=t.child;t!==null;)t.tag===30?sa(t.child,!1):(t.subtreeFlags&33554432)!==0&&tv(t),t=t.sibling}function Ph(t,n,a,r,u,f,y){for(var b=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(f!==null&&ui<f.length){var Z=f[ui],st=dd(F);(Z.view||st.view)&&(b=!0);var pt;if(pt=(t.flags&4)===0)if(st.clip)pt=!0;else{pt=Z.rect;var W=st.rect;pt=pt.y!==W.y||pt.x!==W.x||pt.height!==W.height||pt.width!==W.width}pt&&(t.flags|=4),st.abs?st=!Z.abs:(Z=Z.rect,st=st.rect,st=Z.height!==st.height||Z.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Kv(F,ui===0?a:a+"_"+ui,u),b&&(t.flags&4)!==0||(aa===null&&(aa=[]),aa.push(F,ui===0?r:r+"_"+ui,n.memoizedProps)),ui++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&y?t.flags|=n.flags&32:Ph(t,n.child,a,r,u,f,y)&&(b=!0));n=n.sibling}return b}function ev(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=Sa(a,r),f=Ma(a.default,a.update),y;y=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;ui=0,u=Ph(r,b,u,u,f,y,!1),(t.flags&4)!==0&&u&&Xr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&ev(t);t=t.sibling}}var In=!1,Ve=!1,ra=!1,Fh=!1,nv=typeof WeakSet=="function"?WeakSet:Set,zn=null,oa=!1,hl=!1,Hc=!1,Ih=!1;function eM(t,n,a){if(t=t.containerInfo,ld=to,t=r0(t),Ef(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,y=u.focusNode;u=u.focusOffset;try{r.nodeType,y.nodeType}catch{r=null;break t}var b=0,F=-1,Z=-1,st=0,pt=0,W=t,nt=null;e:for(;;){for(var Nt;W!==r||f!==0&&W.nodeType!==3||(F=b+f),W!==y||u!==0&&W.nodeType!==3||(Z=b+u),W.nodeType===3&&(b+=W.nodeValue.length),(Nt=W.firstChild)!==null;)nt=W,W=Nt;for(;;){if(W===t)break e;if(nt===r&&++st===f&&(F=b),nt===y&&++pt===u&&(Z=b),(Nt=W.nextSibling)!==null)break;W=nt,nt=W.parentNode}W=Nt}r=F===-1||Z===-1?null:{start:F,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(cd={focusedElem:t,selectionRange:r},to=!1,a=(a&335544064)===a,zn=n,n=a?9270:1024;zn!==null;){if(t=zn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Lh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Qg(t),Vc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Lh(r),Vc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Qg(t),Vc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,zn=r):(a&&$g(t),Vc(a))}}vi=null}function Vc(t){for(;zn!==null;){var n=zn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var y=js(n.type,u);a=f.getSnapshotBeforeUpdate(y,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){ke(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)gd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":gd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=Sa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=Ma(u.default,u.update),u!=="none"&&Fr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,zn=r;break}zn=n.return}}function iv(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:la(t,a),r&4&&ul(5,a);break;case 1:if(la(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(y){ke(a,a.return,y)}else{var u=js(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(y){ke(a,a.return,y)}}r&64&&qg(a),r&512&&ia(a,a.return);break;case 3:if(la(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{O0(t,n)}catch(y){ke(a,a.return,y)}}break;case 27:n===null&&r&4&&Zg(a);case 26:case 5:la(t,a),n===null&&r&4&&wh(a),r&512&&ia(a,a.return);break;case 12:la(t,a);break;case 31:la(t,a),r&4&&ov(t,a);break;case 13:la(t,a),r&4&&lv(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=dM.bind(null,a),jM(t,a))));break;case 22:if(r=a.memoizedState!==null||In,!r){var f=n!==null&&n.memoizedState!==null||Ve;n=In,u=Ve,In=r,(Ve=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Vi(t,a,r)):la(t,a),In=n,Ve=u}break;case 30:la(t,a),r&512&&ia(a,a.return);break;case 7:r&512&&ia(a,a.return);default:la(t,a)}}function zh(t,n){for(t=t.child;t!==null;)av(t,n),t=t.sibling}function av(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,y=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(F){ke(t,t.return,F)}Bh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ie=!0}catch(F){ke(t,t.return,F)}break;case 18:try{var b=t.stateNode;n?Qv(b,!0):Qv(t.stateNode,!1)}catch(F){ke(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&zh(t,n);break;default:zh(t,n)}}function Bh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:av(a,r);break t;case 22:a.memoizedState===null&&Bh(a,r);break t;default:Bh(a,r)}}t=t.sibling}}function sv(t){var n=t.alternate;n!==null&&(t.alternate=null,sv(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Se(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var fn=null,fi=!1;function Bi(t,n,a){for(a=a.child;a!==null;)rv(t,n,a),a=a.sibling}function rv(t,n,a){if(sn&&typeof sn.onCommitFiberUnmount=="function")try{sn.onCommitFiberUnmount(Le,a)}catch{}switch(a.tag){case 26:Ve||Wn(a,n),Bi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ve&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ve||Wn(a,n),fl(a);var r=fn,u=fi;ds(a.type)&&(fn=a.stateNode,fi=!1),Bi(t,n,a),u_(a.stateNode,a.type,a.memoizedProps),fn=r,fi=u;break;case 5:Ve||Wn(a,n),fl(a);case 6:if(a.tag===6&&fl(a),r=fn,u=fi,fn=null,Bi(t,n,a),fn=r,fi=u,fn!==null)if(fi)try{(fn.nodeType===9?fn.body:fn.nodeName==="HTML"?fn.ownerDocument.body:fn).removeChild(a.stateNode),Ie=!0}catch(f){ke(a,n,f)}else try{fn.removeChild(a.stateNode),Ie=!0}catch(f){ke(a,n,f)}break;case 18:fn!==null&&(fi?(t=fn,Zv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),eo(t)):Zv(fn,a.stateNode));break;case 4:r=fn,u=fi,fn=a.stateNode.containerInfo,fi=!0,Bi(t,n,a),fn=r,fi=u;break;case 0:case 11:case 14:case 15:rs(2,a,n),Ve||rs(4,a,n),Bi(t,n,a);break;case 1:Ve||(Wn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Wg(a,n,r)),Bi(t,n,a);break;case 21:Bi(t,n,a);break;case 22:Ve=(r=Ve)||a.memoizedState!==null,Bi(t,n,a),Ve=r;break;case 30:Wn(a,n),Bi(t,n,a);break;case 7:Ve||Wn(a,n),Bi(t,n,a);break;default:Bi(t,n,a)}}function ov(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{eo(t)}catch(a){ke(n,n.return,a)}}}function lv(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{eo(t)}catch(a){ke(n,n.return,a)}}function nM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new nv),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new nv),n;default:throw Error(s(435,t.tag))}}function Gc(t,n){var a=nM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=pM.bind(null,t,r);r.then(u,u)}})}function ii(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],y=t,b=n,F=b;t:for(;F!==null;){switch(F.tag){case 27:if(ds(F.type)){fn=F.stateNode,fi=!1;break t}break;case 5:fn=F.stateNode,fi=!1;break t;case 3:case 4:fn=F.stateNode.containerInfo,fi=!0;break t}F=F.return}if(fn===null)throw Error(s(160));rv(y,b,f),fn=null,fi=!1,y=f.alternate,y!==null&&(y.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)cv(n,t,a),n=n.sibling}var Hi=null;function cv(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var y=r[f];y.ref.impl=y.nextImpl}ii(n,t,a),ai(t),u&4&&(rs(3,t,t.return),ul(3,t),rs(5,t,t.return));break;case 1:ii(n,t,a),ai(t),u&512&&(Ve||r===null||Wn(r,r.return)),u&64&&In&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Hi,ii(n,t,a),ai(t),u&512&&(Ve||r===null||Wn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(In)t.stateNode=Wv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[en]||r[wt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Yn(r,n,a),r[wt]=t,rn(r),n=r;break t;case"link":if(f=g_("link","href",u).get(n+(a.href||""))){for(y=0;y<f.length;y++)if(r=f[y],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(y,1);break e}}r=u.createElement(n),Yn(r,n,a),u.head.appendChild(r);break;case"meta":if(f=g_("meta","content",u).get(n+(a.content||""))){for(y=0;y<f.length;y++)if(r=f[y],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(y,1);break e}}r=u.createElement(n),Yn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[wt]=t,rn(r),n=r}t.stateNode=n}else In||Ed(f,t.type,t.stateNode);else t.stateNode=m_(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Ve||n.parentNode.removeChild(n)):u.count--,a===null?In||Ed(f,t.type,t.stateNode):m_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Ch(t,t.memoizedProps,r.memoizedProps);break;case 27:ii(n,t,a),ai(t),u&512&&(Ve||r===null||Wn(r,r.return)),r!==null&&u&4&&Ch(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ra,ra=!1,ii(n,t,a),ra=f,ai(t),u&512&&(Ve||r===null||Wn(r,r.return)),t.flags&32){n=t.stateNode;try{_r(n,""),Ie=!0}catch(st){ke(t,t.return,st)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Ch(t,n,r!==null?r.memoizedProps:n)),u&1024&&(Fh=!0);break;case 6:if(ii(n,t,a),ai(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ie=!0}catch(st){ke(t,t.return,st)}}break;case 3:if(Ie=!1,iu=null,f=Hi,Hi=Sl(n.containerInfo),ii(n,t,a),Hi=f,ai(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{eo(n.containerInfo)}catch(st){ke(t,t.return,st)}Fh&&(Fh=!1,uv(t)),Ie=!1;break;case 4:u=ra,ra=In,r=Dm(),f=Hi,Hi=Sl(t.stateNode.containerInfo),ii(n,t,a),ai(t),Hi=f,Ie&&hl&&(Hc=!0),Ie=r,ra=u;break;case 12:ii(n,t,a),ai(t);break;case 31:ii(n,t,a),ai(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 13:ii(n,t,a),ai(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(qc=X()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 22:f=t.memoizedState!==null,y=r!==null&&r.memoizedState!==null;var b=In,F=Ve,Z=ra;In=b||f,ra=Z||f,Ve=F||y,ii(n,t,a),Ve=F,ra=Z,In=b,ai(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||y||In||Ve||(n=y||Ve,a=In,r=Ve,In=f||In,Ve=n,os(t,2),In=a,Ve=r),!f&&ra||zh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Gc(t,a))));break;case 19:ii(n,t,a),ai(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 30:u&512&&(Ve||r===null||Wn(r,r.return)),u=Dm(),f=hl,y=(a&335544064)===a,b=t.memoizedProps,hl=y&&Ma(b.default,b.update)!=="none",ii(n,t,a),ai(t),y&&r!==null&&Ie&&(t.flags|=4),hl=f,Ie=u;break;case 21:break;case 7:u&512&&(Ve||r===null||Wn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:ii(n,t,a),ai(t)}}function ai(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(jg(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(Ah(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(bh(u))break;u=u.return}var y=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,F=Rh(t);Fc(t,F,b,y);break;case 5:var Z=a.stateNode;a.flags&32&&(_r(Z,""),a.flags&=-33);var st=Rh(t);Fc(t,st,Z,y);break;case 3:case 4:var pt=a.stateNode.containerInfo,W=Rh(t);Dh(t,W,pt,y);break;default:throw Error(s(161))}}catch(nt){ke(t,t.return,nt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function uv(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;uv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,to=!0,n.reset(),to=!1),t=t.sibling}}function Ir(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)fv(n,t),n=n.sibling;else ev(n)}function fv(t,n){var a=t.alternate;if(a===null)Uh(t,!1);else switch(t.tag){case 3:if(Ih=oa=!1,Kg(),Ir(n,t),!oa&&!Hc){if(t=aa,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];Jv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ih=!0}aa=null;break;case 5:Ir(n,t);break;case 4:r=oa,oa=!1,Ir(n,t),oa&&(Hc=!0),oa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Uh(t,!1):Ir(n,t));break;case 30:r=oa,u=Kg(),oa=!1,Ir(n,t),oa&&(t.flags|=4);var f=t.memoizedProps,y=t.stateNode;n=Sa(f,y),y=Sa(a.memoizedProps,y);var b=Ma(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ui=0,n=Ph(t,a,n,y,b,f,!0),ui!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Xr(t,t.memoizedProps.onUpdate),aa=u):u!==null&&(u.push.apply(u,aa),aa=u),oa=(t.flags&32)!==0?!0:r;break;default:Ir(n,t)}}function la(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)iv(t,n.alternate,n),n=n.sibling}function os(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:rs(4,a,a.return),os(a,r);break;case 1:Wn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Wg(a,a.return,u),os(a,r);break;case 27:(r&2)!==0&&u_(a.stateNode,a.type,a.memoizedProps);case 5:Wn(a,a.return),a.tag!==5&&a.tag!==27||fl(a),os(a,r);break;case 6:fl(a);break;case 26:Wn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ve||u.parentNode.removeChild(u),os(a,r);break;case 22:a.memoizedState===null&&os(a,r);break;case 30:Wn(a,a.return),os(a,r);break;case 7:Wn(a,a.return);default:os(a,r)}t=t.sibling}}function Vi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,y=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Vi(u,f,a),ul(4,f);break;case 1:if(Vi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(st){ke(r,r.return,st)}if(r=f,u=r.updateQueue,u!==null){var F=r.stateNode;try{var Z=u.shared.hiddenCallbacks;if(Z!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Z.length;u++)L0(Z[u],F)}catch(st){ke(r,r.return,st)}}b&&y&64&&qg(f),ia(f,f.return);break;case 27:(a&2)!==0&&Zg(f);case 5:f.tag!==5&&f.tag!==27||Yg(f),Vi(u,f,a),b&&r===null&&y&4&&wh(f),ia(f,f.return);break;case 6:Yg(f);break;case 26:F=f.stateNode,f.memoizedState!==null||F===null||In||Ed(Sl(F.ownerDocument),f.type,F),Vi(u,f,a),b&&r===null&&y&4&&wh(f),ia(f,f.return);break;case 12:Vi(u,f,a);break;case 31:Vi(u,f,a),b&&y&4&&ov(u,f);break;case 13:Vi(u,f,a),b&&y&4&&lv(u,f);break;case 22:f.memoizedState===null&&Vi(u,f,a),ia(f,f.return);break;case 30:Vi(u,f,a),ia(f,f.return);break;case 7:ia(f,f.return);default:Vi(u,f,a)}n=n.sibling}}function Hh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ko(a))}function Vh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ko(t))}function Ni(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)hv(t,n,a,r),n=n.sibling;else u&&tv(n)}function hv(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Bc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ni(t,n,a,r),f&2048&&ul(9,n);break;case 1:Ni(t,n,a,r);break;case 3:Ni(t,n,a,r),u&&Ih&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Ko(f)));break;case 12:if(f&2048){Ni(t,n,a,r),f=n.stateNode;try{var y=n.memoizedProps,b=y.id,F=y.onPostCommit;typeof F=="function"&&F(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Z){ke(n,n.return,Z)}}else Ni(t,n,a,r);break;case 31:Ni(t,n,a,r);break;case 13:Ni(t,n,a,r);break;case 23:break;case 22:y=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&Bc(b),y._visibility&2?Ni(t,n,a,r):dl(t,n)):(u&&b!==null&&b.memoizedState!==null&&Bc(n),y._visibility&2?Ni(t,n,a,r):(y._visibility|=2,zr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Hh(b,n);break;case 24:Ni(t,n,a,r),f&2048&&Vh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(sa(f.child,!0),sa(n.child,!0))),Ni(t,n,a,r);break;default:Ni(t,n,a,r)}}function zr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,y=n,b=a,F=r,Z=y.flags;switch(y.tag){case 0:case 11:case 15:zr(f,y,b,F,u),ul(8,y);break;case 23:break;case 22:var st=y.stateNode;y.memoizedState!==null?st._visibility&2?zr(f,y,b,F,u):dl(f,y):(st._visibility|=2,zr(f,y,b,F,u)),u&&Z&2048&&Hh(y.alternate,y);break;case 24:zr(f,y,b,F,u),u&&Z&2048&&Vh(y.alternate,y);break;default:zr(f,y,b,F,u)}n=n.sibling}}function dl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:dl(a,r),u&2048&&Hh(r.alternate,r);break;case 24:dl(a,r),u&2048&&Vh(r.alternate,r);break;default:dl(a,r)}n=n.sibling}}var Zs=8192;function Qs(t,n,a){if(t.subtreeFlags&Zs)for(t=t.child;t!==null;)dv(t,n,a),t=t.sibling}function dv(t,n,a){switch(t.tag){case 26:Qs(t,n,a),t.flags&Zs&&(t.memoizedState!==null?l1(a,Hi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&x_(a,t)));break;case 5:Qs(t,n,a),t.flags&Zs&&(t=t.stateNode,(n&335544128)===n&&x_(a,t));break;case 3:case 4:var r=Hi;Hi=Sl(t.stateNode.containerInfo),Qs(t,n,a),Hi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Zs,Zs=16777216,Qs(t,n,a),Zs=r):Qs(t,n,a));break;case 30:if((t.flags&Zs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,vi===null&&(vi=new Map),vi.set(r,u)}Qs(t,n,a);break;default:Qs(t,n,a)}}function pv(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function pl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];zn=r,gv(r,t)}pv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)mv(t),t=t.sibling}function mv(t){switch(t.tag){case 0:case 11:case 15:pl(t),t.flags&2048&&rs(9,t,t.return);break;case 3:pl(t);break;case 12:pl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,kc(t)):pl(t);break;default:pl(t)}}function kc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];zn=r,gv(r,t)}pv(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:rs(8,n,n.return),kc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,kc(n));break;default:kc(n)}t=t.sibling}}function gv(t,n){for(;zn!==null;){var a=zn;switch(a.tag){case 0:case 11:case 15:rs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ko(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,zn=r;else t:for(a=t;zn!==null;){r=zn;var u=r.sibling,f=r.return;if(sv(r),r===a){zn=null;break t}if(u!==null){u.return=f,zn=u;break t}zn=f}}}var iM={getCacheForType:function(t){var n=kn(Mn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return kn(Mn).controller.signal}},aM=typeof WeakMap=="function"?WeakMap:Map,He=0,tn=null,Me=null,Ce=0,Ge=0,_i=null,ls=!1,Br=!1,Gh=!1,Ua=0,vn=0,cs=0,Ks=0,Xc=0,yi=0,Hr=0,ml=null,hi=null,kh=!1,qc=0,vv=0,Wc=1/0,Yc=null,us=null,dn=0,Gi=null,Js=null,ca=0,Xh=0,qh=null,_v=null,Vr=null,Gr=null,kr=null,gl=0,jc=null;function xi(){return(He&2)!==0&&Ce!==0?Ce&-Ce:At.T!==null?ed():J()}function yv(){if(yi===0)if((Ce&536870912)===0||_e){var t=Ns;Ns<<=1,(Ns&3932160)===0&&(Ns=262144),yi=t}else yi=536870912;return t=Xn.current,t!==null&&(t.flags|=32),yi}function Xr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=$v(Sa(t.memoizedProps,a))),Gr===null&&(Gr=[]),Gr.push(n.bind(null,r))}}function di(t,n,a){(t===tn&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(qr(t,0),fs(t,Ce,yi,!1)),Ls(t,a),((He&2)===0||t!==tn)&&(t===tn&&((He&2)===0&&(Ks|=a),vn===4&&fs(t,Ce,yi,!1)),ua(t))}function xv(t,n,a){if((He&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||qa(t,n),u=r?oM(t,n):Yh(t,n,!0),f=r;do{if(u===0){Br&&!r&&fs(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!sM(a)){u=Yh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var y=0;else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;t:{var b=t;u=ml;var F=b.current.memoizedState.isDehydrated;if(F&&(qr(b,y).flags|=256),y=Yh(b,y,!1),y!==2&&y!==6){if(Gh&&!F){b.errorRecoveryDisabledLanes|=f,Ks|=f,u=4;break t}f=hi,hi=u,f!==null&&(hi===null?hi=f:hi.push.apply(hi,f))}u=y}if(f=!1,u!==2)continue}}if(u===1){qr(t,0),fs(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:fs(r,n,yi,!ls);break t;case 2:hi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=qc+300-X(),10<u)){if(fs(r,n,yi,!ls),va(r,0,!0)!==0)break t;ca=n,r.timeoutHandle=hd(Sv.bind(null,r,a,hi,Yc,kh,n,yi,Ks,Hr,ls,f,"Throttled",-0,0),u);break t}Sv(r,a,hi,Yc,kh,n,yi,Ks,Hr,ls,f,null,-0,0)}}break}while(!0);ua(t)}function Sv(t,n,a,r,u,f,y,b,F,Z,st,pt,W,nt){t.timeoutHandle=-1;var Nt=n.subtreeFlags,Wt=(f&335544064)===f;if(pt=null,(Wt||Nt&8192||(Nt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ta},vi=null,dv(n,f,pt),Wt&&(Nt=pt,Wt=t.containerInfo,Wt=(Wt.nodeType===9?Wt:Wt.ownerDocument).__reactViewTransition,Wt!=null&&(Nt.count++,Nt.waitingForViewTransition=!0,Nt=Tl.bind(Nt),Wt.finished.then(Nt,Nt))),Nt=(f&62914560)===f?qc-X():(f&4194048)===f?vv-X():0,Nt=c1(pt,Nt),Nt!==null)){ca=f,t.cancelPendingCommit=Nt(Rv.bind(null,t,n,f,a,r,u,y,b,F,Z,st,pt,null,W,nt)),fs(t,f,y,!Z);return}Rv(t,n,f,a,r,u,y,b,F,Z,st,pt)}function sM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!mi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function fs(t,n,a,r){n=zo(t,n),n&=~Xc,n&=~Ks,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-Qn(u),y=1<<f;r[f]=-1,u&=~y}a!==0&&Wl(t,a,n)}function Zc(){return(He&6)===0?(vl(0),!1):!0}function Wh(){if(Me!==null){if(Ge===0)var t=Me.return;else t=Me,ba=Bs=null,th(t),Ur=null,tl=0,t=Me;for(;t!==null;)Xg(t.alternate,t),t=t.return;Me=null}}function qr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,RM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ca=0,Wh(),tn=t,Me=a=Ea(t.current,null),Ce=n,Ge=0,_i=null,ls=!1,Br=qa(t,n),Gh=!1,Hr=yi=Xc=Ks=cs=vn=0,hi=ml=null,kh=!1,Ua=zo(t,n),ic(),a}function Mv(t,n){de=null,At.H=Cc,n===Dr||n===pc?(n=R0(),Ge=3):n===Vf?(n=R0(),Ge=4):Ge=n===mh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,_i=n,Me===null&&(vn=1,Rc(t,Ci(n,t.current)))}function Ev(){var t=Xn.current;return t===null?!0:(Ce&4194048)===Ce?Jn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?t===Jn:!1}function Tv(){var t=At.H;return At.H=Cc,t===null?Cc:t}function bv(){var t=At.A;return At.A=iM,t}function Qc(){vn=4,ls||(Ce&4194048)!==Ce&&Xn.current!==null||(Br=!0),(cs&134217727)===0&&(Ks&134217727)===0||tn===null||fs(tn,Ce,yi,!1)}function Yh(t,n,a){var r=He;He|=2;var u=Tv(),f=bv();(tn!==t||Ce!==n)&&(Yc=null,qr(t,n)),n=!1;var y=vn;t:do try{if(Ge!==0&&Me!==null){var b=Me,F=_i;switch(Ge){case 8:Wh(),y=6;break t;case 3:case 2:case 9:case 6:Xn.current===null&&(n=!0);var Z=Ge;if(Ge=0,_i=null,Wr(t,b,F,Z),a&&Br){y=0;break t}break;default:Z=Ge,Ge=0,_i=null,Wr(t,b,F,Z)}}rM(),y=vn;break}catch(st){Mv(t,st)}while(!0);return n&&t.shellSuspendCounter++,ba=Bs=null,He=r,At.H=u,At.A=f,Me===null&&(tn=null,Ce=0,ic()),y}function rM(){for(;Me!==null;)Av(Me)}function oM(t,n){var a=He;He|=2;var r=Tv(),u=bv();tn!==t||Ce!==n?(Yc=null,Wc=X()+500,qr(t,n)):Br=qa(t,n);t:do try{if(Ge!==0&&Me!==null){n=Me;var f=_i;e:switch(Ge){case 1:Ge=0,_i=null,Wr(t,n,f,1);break;case 2:case 9:if(w0(f)){Ge=0,_i=null,wv(n);break}n=function(){Ge!==2&&Ge!==9||tn!==t||(Ge=7),ua(t)},f.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:w0(f)?(Ge=0,_i=null,wv(n)):(Ge=0,_i=null,Wr(t,n,f,7));break;case 5:var y=null;switch(Me.tag){case 26:y=Me.memoizedState;case 5:case 27:var b=Me;if(y?__(y):b.stateNode.complete){Ge=0,_i=null;var F=b.sibling;if(F!==null)Me=F;else{var Z=b.return;Z!==null?(Me=Z,Kc(Z)):Me=null}break e}}Ge=0,_i=null,Wr(t,n,f,5);break;case 6:Ge=0,_i=null,Wr(t,n,f,6);break;case 8:Wh(),vn=6;break t;default:throw Error(s(462))}}lM();break}catch(st){Mv(t,st)}while(!0);return ba=Bs=null,At.H=r,At.A=u,He=a,Me!==null?0:(tn=null,Ce=0,ic(),vn)}function lM(){for(;Me!==null&&!he();)Av(Me)}function Av(t){var n=Gg(t.alternate,t,Ua);t.memoizedProps=t.pendingProps,n===null?Kc(t):Me=n}function wv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Pg(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=Pg(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:th(n);var r=n;r===Fn&&(_e?(cc(r),r.tag===5&&r.stateNode!=null&&(nn=r.stateNode)):(cc(r),_e=!0));default:Xg(a,n),n=Me=g0(n,Ua),n=Gg(a,n,Ua)}t.memoizedProps=t.pendingProps,n===null?Kc(t):Me=n}function Wr(t,n,a,r){ba=Bs=null,th(n),Ur=null,tl=0;var u=n.return;try{if(ZS(t,u,n,a,Ce)){vn=1,Rc(t,Ci(a,t.current)),Me=null;return}}catch(f){if(u!==null)throw Me=u,f;vn=1,Rc(t,Ci(a,t.current)),Me=null;return}n.flags&32768?(_e||r===1?t=!0:Br||(Ce&536870912)!==0?t=!1:(ls=t=!0,(r===2||r===9||r===3||r===6)&&(r=Xn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Cv(n,t)):Kc(n)}function Kc(t){var n=t;do{if((n.flags&32768)!==0){Cv(n,ls);return}t=n.return;var a=$S(n.alternate,n,Ua);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);vn===0&&(vn=5)}function Cv(t,n){do{var a=tM(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);vn=6,Me=null}function Rv(t,n,a,r,u,f,y,b,F,Z,st,pt){t.cancelPendingCommit=null;do Jc();while(dn!==0);if((He&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===tn&&(Me=tn=null,Ce=0),Js=n,Gi=t,ca=a,qh=u,_v=r,cM(t,n,a,y,b,F,pt)}}function cM(t,n,a,r,u,f,y){var b=n.lanes|n.childLanes;if(Xh=b,b|=Cf,sf(t,a,b,r,u,f),Gr=null,(a&335544064)===a?(kr=IS(t),r=10262):(kr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,mM(zt,function(){return Kh(),null})):(t.callbackNode=null,t.callbackPriority=0),Ic=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=At.T,At.T=null,u=Dt.p,Dt.p=2,f=He,He|=4;try{eM(t,n,a)}finally{He=f,Dt.p=u,At.T=r}}dn=1,Ic?Vr=PM(y,t.containerInfo,kr,jh,Zh,fM,Qh,Kh,uM):(jh(),Zh(),Qh())}function uM(t){if(dn!==0){var n=Gi.onRecoverableError;n(t,{componentStack:null})}}function fM(){dn===3&&(dn=0,fv(Js,Gi),dn=4)}function jh(){if(dn===1){dn=0;var t=Gi,n=Js,a=ca,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=At.T,At.T=null;var u=Dt.p;Dt.p=2;var f=He;He|=4;try{hl=Hc=!1,cv(n,t,a),a=cd;var y=r0(t.containerInfo),b=a.focusedElem,F=a.selectionRange;if(y!==b&&b&&b.ownerDocument&&s0(b.ownerDocument.documentElement,b)){if(F!==null&&Ef(b)){var Z=F.start,st=F.end;if(st===void 0&&(st=Z),"selectionStart"in b)b.selectionStart=Z,b.selectionEnd=Math.min(st,b.value.length);else{var pt=b.ownerDocument||document,W=pt&&pt.defaultView||window;if(W.getSelection){var nt=W.getSelection(),Nt=b.textContent.length,Wt=Math.min(F.start,Nt),pe=F.end===void 0?Wt:Math.min(F.end,Nt);!nt.extend&&Wt>pe&&(y=pe,pe=Wt,Wt=y);var j=a0(b,Wt),V=a0(b,pe);if(j&&V&&(nt.rangeCount!==1||nt.anchorNode!==j.node||nt.anchorOffset!==j.offset||nt.focusNode!==V.node||nt.focusOffset!==V.offset)){var tt=pt.createRange();tt.setStart(j.node,j.offset),nt.removeAllRanges(),Wt>pe?(nt.addRange(tt),nt.extend(V.node,V.offset)):(tt.setEnd(V.node,V.offset),nt.addRange(tt))}}}}for(pt=[],nt=b;nt=nt.parentNode;)nt.nodeType===1&&pt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<pt.length;b++){var dt=pt[b];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}to=!!ld,cd=ld=null}finally{He=f,Dt.p=u,At.T=r}}t.current=n,dn=2}}function Zh(){if(dn===2){dn=0;var t=Gi,n=Js,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=At.T,At.T=null;var r=Dt.p;Dt.p=2;var u=He;He|=4;try{iv(t,n.alternate,n)}finally{He=u,Dt.p=r,At.T=a}}dn=3}}function Qh(){if(dn===4||dn===3){dn=0;var t=Vr;Vr=null,We();var n=Gi,a=Js,r=ca,u=_v,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?dn=5:(dn=0,Js=Gi=null,Dv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(us=null),lt(r),a=a.stateNode,sn&&typeof sn.onCommitFiberRoot=="function")try{sn.onCommitFiberRoot(Le,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=At.T,f=Dt.p,Dt.p=2,At.T=null;try{for(var y=n.onRecoverableError,b=0;b<u.length;b++){var F=u[b];y(F.value,{componentStack:F.stack})}}finally{At.T=a,Dt.p=f}}if(u=Gr,y=kr,kr=null,u!==null&&(Gr=null,y===null&&(y=[]),t!==null))for(F=0;F<u.length;F++)a=(0,u[F])(y),a!==void 0&&t.finished.finally(a);(ca&3)!==0&&Jc(),ua(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===jc?gl++:(gl=0,jc=n):(gl=0,jc=null),vl(0)}}function Dv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ko(n)))}function Jc(){return Vr!==null&&(Vr.skipTransition(),Vr=null),jh(),Zh(),Qh(),Kh()}function Kh(){if(dn!==5)return!1;var t=Gi,n=Xh;Xh=0;var a=lt(ca),r=At.T,u=Dt.p;try{Dt.p=32>a?32:a,At.T=null,a=qh,qh=null;var f=Gi,y=ca;if(dn=0,Js=Gi=null,ca=0,(He&6)!==0)throw Error(s(331));var b=He;if(He|=4,mv(f.current),hv(f,f.current,y,a),He=b,vl(0,!1),sn&&typeof sn.onPostCommitFiberRoot=="function")try{sn.onPostCommitFiberRoot(Le,f)}catch{}return!0}finally{Dt.p=u,At.T=r,Dv(t,n)}}function Uv(t,n,a){n=Ci(a,n),n=ph(t.stateNode,n,2),t=ns(t,n,2),t!==null&&(Ls(t,2),ua(t))}function ke(t,n,a){if(t.tag===3)Uv(t,t,a);else for(;n!==null;){if(n.tag===3){Uv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(us===null||!us.has(r))){t=Ci(a,t),a=wg(2),r=ns(n,a,2),r!==null&&(Cg(a,r,n,t),Ls(r,2),ua(r));break}}n=n.return}}function Jh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new aM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Gh=!0,u.add(a),t=hM.bind(null,t,n,a),n.then(t,t))}function hM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,tn===t&&(Ce&a)===a&&((vn===4||vn===3&&(Ce&62914560)===Ce&&300>X()-qc)&&(He&2)===0?qr(t,0):Xc|=a,Hr===Ce&&(Hr=0)),ua(t)}function Nv(t,n){n===0&&(n=ql()),t=Fs(t,n),t!==null&&(Ls(t,n),ua(t))}function dM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Nv(t,a)}function pM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Nv(t,a)}function mM(t,n){return kt(t,n)}var Yr=null,jr=null,$h=!1,$c=!1,td=!1,hs=0;function ua(t){t!==jr&&t.next===null&&(jr===null?Yr=jr=t:jr=jr.next=t),$c=!0,$h||($h=!0,vM())}function vl(t,n){if(!td&&$c){td=!0;do for(var a=!1,r=Yr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var y=r.suspendedLanes,b=r.pingedLanes;f=(1<<31-Qn(42|t)+1)-1,f&=u&~(y&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Fv(r,f))}else f=Ce,f=va(r,r===tn?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||qa(r,f)||(a=!0,Fv(r,f));r=r.next}while(a);td=!1}}function gM(){Lv()}function Lv(){$c=$h=!1;var t=0;hs!==0&&CM()&&(t=hs);for(var n=X(),a=null,r=Yr;r!==null;){var u=r.next,f=Ov(r,n);f===0?(r.next=null,a===null?Yr=u:a.next=u,u===null&&(jr=a)):(a=r,(t!==0||(f&3)!==0)&&($c=!0)),r=u}dn!==0&&dn!==5||vl(t),hs!==0&&(hs=0)}function Ov(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var y=31-Qn(f),b=1<<y,F=u[y];F===-1?((b&a)===0||(b&r)!==0)&&(u[y]=af(b,n)):F<=n&&(t.expiredLanes|=b),f&=~b}if(n=tn,a=Ce,a=va(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ye(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||qa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ye(r),lt(a)){case 2:case 8:a=yt;break;case 32:a=zt;break;case 268435456:a=fe;break;default:a=zt}return r=Pv.bind(null,t),a=kt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ye(r),t.callbackPriority=2,t.callbackNode=null,2}function Pv(t,n){if(dn!==0&&dn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Jc()&&t.callbackNode!==a)return null;var r=Ce;return r=va(t,t===tn?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(xv(t,r,n),Ov(t,X()),t.callbackNode!=null&&t.callbackNode===a?Pv.bind(null,t):null)}function Fv(t,n){if(Jc())return null;xv(t,n,!0)}function vM(){DM(function(){(He&6)!==0?kt(ut,gM):Lv()})}function ed(){if(hs===0){var t=Gs;t===0&&(t=Us,Us<<=1,(Us&261888)===0&&(Us=256)),hs=t}return hs}function Iv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Zl(t)}function _M(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=Iv((u[Lt]||null).action),y=r.submitter;y&&(n=(n=y[Lt]||null)?Iv(n.formAction):y.getAttribute("formAction"),n!==null&&(f=n,y=null));var b=new $l("action","action",null,r,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(hs!==0){var F=new FormData(u,y);ch(a,{pending:!0,data:F,method:u.method,action:f},null,F)}}else typeof f=="function"&&(b.preventDefault(),F=new FormData(u,y),ch(a,{pending:!0,data:F,method:u.method,action:f},f,F))},currentTarget:u}]})}}for(var nd=0;nd<wf.length;nd++){var id=wf[nd],yM=id.toLowerCase(),xM=id[0].toUpperCase()+id.slice(1);zi(yM,"on"+xM)}zi(c0,"onAnimationEnd"),zi(u0,"onAnimationIteration"),zi(f0,"onAnimationStart"),zi("dblclick","onDoubleClick"),zi("focusin","onFocus"),zi("focusout","onBlur"),zi(RS,"onTransitionRun"),zi(DS,"onTransitionStart"),zi(US,"onTransitionCancel"),zi(h0,"onTransitionEnd"),Rn("onMouseEnter",["mouseout","mouseover"]),Rn("onMouseLeave",["mouseout","mouseover"]),Rn("onPointerEnter",["pointerout","pointerover"]),Rn("onPointerLeave",["pointerout","pointerover"]),Sn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Sn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Sn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Sn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Sn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Sn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _l="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),SM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_l));function zv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var y=r.length-1;0<=y;y--){var b=r[y],F=b.instance,Z=b.currentTarget;if(b=b.listener,F!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=Z;try{f(u)}catch(st){nc(st)}u.currentTarget=null,f=F}else for(y=0;y<r.length;y++){if(b=r[y],F=b.instance,Z=b.currentTarget,b=b.listener,F!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=Z;try{f(u)}catch(st){nc(st)}u.currentTarget=null,f=F}}}}function Ee(t,n){var a=n[oe];a===void 0&&(a=n[oe]=new Set);var r=t+"__bubble";a.has(r)||(Bv(n,t,2,!1),a.add(r))}function ad(t,n,a){var r=0;n&&(r|=4),Bv(a,t,r,n)}var tu="_reactListening"+Math.random().toString(36).slice(2);function sd(t){if(!t[tu]){t[tu]=!0,Wa.forEach(function(a){a!=="selectionchange"&&(SM.has(a)||ad(a,!1,t),ad(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[tu]||(n[tu]=!0,ad("selectionchange",!1,n))}}function Bv(t,n,a,r){switch(C_(n)){case 2:var u=d1;break;case 8:u=p1;break;default:u=bd}a=u.bind(null,n,a,t),u=void 0,!df||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function rd(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var y=r.tag;if(y===3||y===4){var b=r.stateNode.containerInfo;if(b===u)break;if(y===4)for(y=r.return;y!==null;){var F=y.tag;if((F===3||F===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;b!==null;){if(y=Qt(b),y===null)return;if(F=y.tag,F===5||F===6||F===26||F===27){r=f=y;continue t}b=b.parentNode}}r=r.return}Bm(function(){var Z=f,st=ff(a),pt=[];t:{var W=d0.get(t);if(W!==void 0){var nt=$l,Nt=t;switch(t){case"keypress":if(Kl(a)===0)break t;case"keydown":case"keyup":nt=sS;break;case"focusin":Nt="focus",nt=vf;break;case"focusout":Nt="blur",nt=vf;break;case"beforeblur":case"afterblur":nt=vf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=Gm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=Yx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=uS;break;case c0:case u0:case f0:nt=Qx;break;case h0:nt=hS;break;case"scroll":case"scrollend":nt=qx;break;case"wheel":nt=pS;break;case"copy":case"cut":case"paste":nt=Jx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=Xm;break;case"submit":nt=lS;break;case"toggle":case"beforetoggle":nt=gS}var Wt=(n&4)!==0,pe=!Wt&&(t==="scroll"||t==="scrollend"),j=Wt?W!==null?W+"Capture":null:W;Wt=[];for(var V=Z,tt;V!==null;){var dt=V;if(tt=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||tt===null||j===null||(dt=Ho(V,j),dt!=null&&Wt.push(yl(V,dt,tt))),pe)break;V=V.return}0<Wt.length&&(W=new nt(W,Nt,null,a,st),pt.push({event:W,listeners:Wt}))}}if((n&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",nt&&a!==uf&&(Nt=a.relatedTarget||a.fromElement)&&(Qt(Nt)||Nt[ne]))break t;(W||nt)&&(Nt=st.window===st?st:(nt=st.ownerDocument)?nt.defaultView||nt.parentWindow:window,W?(nt=a.relatedTarget||a.toElement,W=Z,nt=nt?Qt(nt):null,nt!==null&&(pe=c(nt),Wt=nt.tag,nt!==pe||Wt!==5&&Wt!==27&&Wt!==6)&&(nt=null)):(W=null,nt=Z),W!==nt&&(Wt=Gm,dt="onMouseLeave",j="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Wt=Xm,dt="onPointerLeave",j="onPointerEnter",V="pointer"),pe=W==null?Nt:we(W),tt=nt==null?Nt:we(nt),Nt=new Wt(dt,V+"leave",W,a,st),Nt.target=pe,Nt.relatedTarget=tt,dt=null,Qt(st)===Z&&(Wt=new Wt(j,V+"enter",nt,a,st),Wt.target=tt,Wt.relatedTarget=pe,dt=Wt),pe=dt,Wt=W&&nt?I(W,nt,MM):null,W!==null&&Hv(pt,Nt,W,Wt,!1),nt!==null&&pe!==null&&Hv(pt,pe,nt,Wt,!0)))}t:{if(W=Z?we(Z):window,nt=W.nodeName&&W.nodeName.toLowerCase(),nt==="select"||nt==="input"&&W.type==="file")var Gt=Jm;else if(Qm(W))if($m)Gt=AS;else{Gt=TS;var Re=ES}else nt=W.nodeName,!nt||nt.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Z&&cf(Z.elementType)&&(Gt=Jm):Gt=bS;if(Gt&&(Gt=Gt(t,Z))){Km(pt,Gt,a,st);break t}Re&&Re(t,W,Z)}switch(Re=Z?we(Z):window,t){case"focusin":(Qm(Re)||Re.contentEditable==="true")&&(Mr=Re,Tf=Z,jo=null);break;case"focusout":jo=Tf=Mr=null;break;case"mousedown":bf=!0;break;case"contextmenu":case"mouseup":case"dragend":bf=!1,o0(pt,a,st);break;case"selectionchange":if(CS)break;case"keydown":case"keyup":o0(pt,a,st)}var Kt;if(yf)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else Sr?jm(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(qm&&a.locale!=="ko"&&(Sr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&Sr&&(Kt=Hm()):(Ya=st,pf="value"in Ya?Ya.value:Ya.textContent,Sr=!0)),Re=eu(Z,ie),0<Re.length&&(ie=new km(ie,t,null,a,st),pt.push({event:ie,listeners:Re}),Kt?ie.data=Kt:(Kt=Zm(a),Kt!==null&&(ie.data=Kt)))),(Kt=_S?yS(t,a):xS(t,a))&&(ie=eu(Z,"onBeforeInput"),0<ie.length&&(Re=new km("onBeforeInput","beforeinput",null,a,st),pt.push({event:Re,listeners:ie}),Re.data=Kt)),_M(pt,t,Z,a,st)}zv(pt,n)})}function yl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function eu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Ho(t,a),u!=null&&r.unshift(yl(t,u,f)),u=Ho(t,n),u!=null&&r.push(yl(t,u,f))),t.tag===3)return r;t=t.return}return[]}function MM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Hv(t,n,a,r,u){for(var f=n._reactName,y=[];a!==null&&a!==r;){var b=a,F=b.alternate,Z=b.stateNode;if(b=b.tag,F!==null&&F===r)break;b!==5&&b!==26&&b!==27||Z===null||(F=Z,u?(Z=Ho(a,f),Z!=null&&y.unshift(yl(a,Z,F))):u||(Z=Ho(a,f),Z!=null&&y.push(yl(a,Z,F)))),a=a.return}y.length!==0&&t.push({event:n,listeners:y})}var EM=/\r\n?/g,TM=/\u0000|\uFFFD/g;function Vv(t){return(typeof t=="string"?t:""+t).replace(EM,`
`).replace(TM,"")}function Gv(t,n){return n=Vv(n),Vv(t)===n}function Xe(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||_r(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&_r(t,""+r);else return;break;case"className":jl(t,"class",r);break;case"tabIndex":jl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":jl(t,a,r);break;case"style":Im(t,r,f);return;case"data":if(n!=="object"){jl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Zl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Xe(t,n,"name",u.name,u,null),Xe(t,n,"formEncType",u.formEncType,u,null),Xe(t,n,"formMethod",u.formMethod,u,null),Xe(t,n,"formTarget",u.formTarget,u,null)):(Xe(t,n,"encType",u.encType,u,null),Xe(t,n,"method",u.method,u,null),Xe(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Zl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=ta);return;case"onScroll":r!=null&&Ee("scroll",t);return;case"onScrollEnd":r!=null&&Ee("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Zl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ee("beforetoggle",t),Ee("toggle",t),Yl(t,"popover",r);break;case"xlinkActuate":ya(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ya(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ya(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ya(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ya(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ya(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ya(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ya(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ya(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Yl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=kx.get(a)||a,Yl(t,a,r);else return}Ie=!0}function od(t,n,a,r,u,f){switch(a){case"style":Im(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")_r(t,r);else if(typeof r=="number"||typeof r=="bigint")_r(t,""+r);else return;break;case"onScroll":r!=null&&Ee("scroll",t);return;case"onScrollEnd":r!=null&&Ee("scrollend",t);return;case"onClick":r!=null&&(t.onclick=ta);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!$e.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Lt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}Ie=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Yl(t,a,r)}return}Ie=!0}function Yn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",t),Ee("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var y=a[f];if(y!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Xe(t,n,f,y,a,null)}}u&&Xe(t,n,"srcSet",a.srcSet,a,null),r&&Xe(t,n,"src",a.src,a,null);return;case"input":Ee("invalid",t);var b=f=y=u=null,F=null,Z=null;for(r in a)if(a.hasOwnProperty(r)){var st=a[r];if(st!=null)switch(r){case"name":u=st;break;case"type":y=st;break;case"checked":F=st;break;case"defaultChecked":Z=st;break;case"value":f=st;break;case"defaultValue":b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:Xe(t,n,r,st,a,null)}}Lm(t,f,b,F,Z,y,u,!1);return;case"select":Ee("invalid",t),r=y=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":y=b;break;case"multiple":r=b;default:Xe(t,n,u,b,a,null)}n=f,a=y,t.multiple=!!r,n!=null?vr(t,!!r,n,!1):a!=null&&vr(t,!!r,a,!0);return;case"textarea":Ee("invalid",t),f=u=r=null;for(y in a)if(a.hasOwnProperty(y)&&(b=a[y],b!=null))switch(y){case"value":r=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Xe(t,n,y,b,a,null)}Pm(t,r,u,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(r=a[F],r!=null))switch(F){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Xe(t,n,F,r,a,null)}return;case"dialog":Ee("beforetoggle",t),Ee("toggle",t),Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":Ee("load",t);break;case"video":case"audio":for(r=0;r<_l.length;r++)Ee(_l[r],t);break;case"image":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"embed":case"source":case"link":Ee("error",t),Ee("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(r=a[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Xe(t,n,Z,r,a,null)}return;default:if(cf(n)){for(st in a)a.hasOwnProperty(st)&&(r=a[st],r!==void 0&&od(t,n,st,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Xe(t,n,b,r,a,null))}var bM={};function AM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,y=null,b=null,F=null,Z=null,st=null;for(nt in a){var pt=a[nt];if(a.hasOwnProperty(nt)&&pt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":F=pt;default:r.hasOwnProperty(nt)||Xe(t,n,nt,null,r,pt)}}for(var W in r){var nt=r[W];if(pt=a[W],r.hasOwnProperty(W)&&(nt!=null||pt!=null))switch(W){case"type":nt!==pt&&(Ie=!0),f=nt;break;case"name":nt!==pt&&(Ie=!0),u=nt;break;case"checked":nt!==pt&&(Ie=!0),Z=nt;break;case"defaultChecked":nt!==pt&&(Ie=!0),st=nt;break;case"value":nt!==pt&&(Ie=!0),y=nt;break;case"defaultValue":nt!==pt&&(Ie=!0),b=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,n));break;default:nt!==pt&&Xe(t,n,W,nt,r,pt)}}of(t,y,b,F,Z,st,f,u);return;case"select":nt=y=b=W=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":nt=F;default:r.hasOwnProperty(f)||Xe(t,n,f,null,r,F)}for(u in r)if(f=r[u],F=a[u],r.hasOwnProperty(u)&&(f!=null||F!=null))switch(u){case"value":f!==F&&(Ie=!0),W=f;break;case"defaultValue":f!==F&&(Ie=!0),b=f;break;case"multiple":f!==F&&(Ie=!0),y=f;default:f!==F&&Xe(t,n,u,f,r,F)}n=b,a=y,r=nt,W!=null?vr(t,!!a,W,!1):!!r!=!!a&&(n!=null?vr(t,!!a,n,!0):vr(t,!!a,a?[]:"",!1));return;case"textarea":nt=W=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Xe(t,n,b,null,r,u)}for(y in r)if(u=r[y],f=a[y],r.hasOwnProperty(y)&&(u!=null||f!=null))switch(y){case"value":u!==f&&(Ie=!0),W=u;break;case"defaultValue":u!==f&&(Ie=!0),nt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Xe(t,n,y,u,r,f)}Om(t,W,nt);return;case"option":for(var Nt in a)if(W=a[Nt],a.hasOwnProperty(Nt)&&W!=null&&!r.hasOwnProperty(Nt))switch(Nt){case"selected":t.selected=!1;break;default:Xe(t,n,Nt,null,r,W)}for(F in r)if(W=r[F],nt=a[F],r.hasOwnProperty(F)&&W!==nt&&(W!=null||nt!=null))switch(F){case"selected":W!==nt&&(Ie=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:Xe(t,n,F,W,r,nt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Wt in a)W=a[Wt],a.hasOwnProperty(Wt)&&W!=null&&!r.hasOwnProperty(Wt)&&Xe(t,n,Wt,null,r,W);for(Z in r)if(W=r[Z],nt=a[Z],r.hasOwnProperty(Z)&&W!==nt&&(W!=null||nt!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:Xe(t,n,Z,W,r,nt)}return;default:if(cf(n)){for(var pe in a)W=a[pe],a.hasOwnProperty(pe)&&W!==void 0&&!r.hasOwnProperty(pe)&&od(t,n,pe,void 0,r,W);for(st in r)W=r[st],nt=a[st],!r.hasOwnProperty(st)||W===nt||W===void 0&&nt===void 0||od(t,n,st,W,r,nt);return}}for(var j in a)W=a[j],a.hasOwnProperty(j)&&W!=null&&!r.hasOwnProperty(j)&&Xe(t,n,j,null,r,W);for(pt in r)W=r[pt],nt=a[pt],!r.hasOwnProperty(pt)||W===nt||W==null&&nt==null||Xe(t,n,pt,W,r,nt)}function kv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function wM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,y=u.initiatorType,b=u.duration;if(f&&b&&kv(y)){for(y=0,b=u.responseEnd,r+=1;r<a.length;r++){var F=a[r],Z=F.startTime;if(Z>b)break;var st=F.transferSize,pt=F.initiatorType;st&&kv(pt)&&(F=F.responseEnd,y+=st*(F<b?1:(b-Z)/(F-Z)))}if(--r,n+=8*(f+y)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ld=null,cd=null;function xl(t){return t.nodeType===9?t:t.ownerDocument}function Xv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function qv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Wv(t,n,a,r){return a=xl(a).createElement(t),a[wt]=r,a[Lt]=n,Yn(a,t,n),rn(a),a}function ud(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var fd=null;function CM(){var t=window.event;return t&&t.type==="popstate"?t===fd?!1:(fd=t,!0):(fd=null,!1)}var hd=typeof setTimeout=="function"?setTimeout:void 0,RM=typeof clearTimeout=="function"?clearTimeout:void 0,Yv=typeof Promise=="function"?Promise:void 0,jv=typeof requestAnimationFrame=="function"?requestAnimationFrame:hd,DM=typeof queueMicrotask=="function"?queueMicrotask:typeof Yv<"u"?function(t){return Yv.resolve(null).then(t).catch(UM)}:hd;function UM(t){setTimeout(function(){throw t})}function ds(t){return t==="head"}function Zv(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),eo(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")xd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,xd(a);for(var f=a.firstChild;f;){var y=f.nextSibling,b=f.nodeName;f[en]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=y}}else a==="body"&&xd(t.ownerDocument.body);a=u}while(a);eo(n)}function Qv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Kv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Jv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function NM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function dd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return NM(n,a,t)}function LM(t){return t.documentElement.clientHeight}function OM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function PM(t,n,a,r,u,f,y,b,F){var Z=n.nodeType===9?n:n.ownerDocument;try{var st=Z.startViewTransition({update:function(){var W=Z.defaultView,nt=W.navigation&&W.navigation.transition,Nt=Z.fonts.status;r();var Wt=[];if(Nt==="loaded"&&(LM(Z),Z.fonts.status==="loading"&&Wt.push(Z.fonts.ready)),Nt=Wt.length,t!==null)for(var pe=t.suspenseyImages,j=0,V=0;V<pe.length;V++){var tt=pe[V];if(!tt.complete){var dt=tt.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<W.innerHeight&&dt.left<W.innerWidth){if(j+=y_(tt),j>au){Wt.length=Nt;break}tt=new Promise(OM.bind(tt)),Wt.push(tt)}}}if(0<Wt.length)return W=Promise.race([Promise.all(Wt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(u,u),(nt?Promise.allSettled([nt.finished,W]):W).then(f,f);if(u(),nt)return nt.finished.then(f,f);f()},types:a});Z.__reactViewTransition=st;var pt=[];return st.ready.then(function(){for(var W=Z.documentElement.getAnimations({subtree:!0}),nt=0;nt<W.length;nt++){var Nt=W[nt],Wt=Nt.effect,pe=Wt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){pt.push(Nt),Nt=Wt.getKeyframes();for(var j=pe=void 0,V=!0,tt=0;tt<Nt.length;tt++){var dt=Nt[tt],Gt=dt.width;if(pe===void 0)pe=Gt;else if(pe!==Gt){V=!1;break}if(Gt=dt.height,j===void 0)j=Gt;else if(j!==Gt){V=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}V&&pe!==void 0&&j!==void 0&&(Wt.setKeyframes(Nt),V=getComputedStyle(Wt.target,Wt.pseudoElement),V.width!==pe||V.height!==j)&&(V=Nt[0],V.width=pe,V.height=j,V=Nt[Nt.length-1],V.width=pe,V.height=j,Wt.setKeyframes(Nt))}}y()},function(W){Z.__reactViewTransition===st&&(Z.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&F(W)}finally{r(),u(),y()}}),st.finished.finally(function(){for(var W=0;W<pt.length;W++)pt[W].cancel();Z.__reactViewTransition===st&&(Z.__reactViewTransition=null),b()}),st}catch{return r(),u(),y(),null}}function $s(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}$s.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:U({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},$s.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},$s.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function $v(t){return{name:t,group:new $s("group",t),imagePair:new $s("image-pair",t),old:new $s("old",t),new:new $s("new",t)}}function Si(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Si.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(e_(f,t,n,a)===-1){var y=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(F){y.removeEventListener(t,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),r!==null&&(u=y.removeEventListener.bind(y,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Zr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),g(this._fragmentFiber.child,!1,FM,t,b,r)}this._eventListeners=f}};function FM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}Si.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=e_(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Zr(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,IM,t,a,u),r.splice(n,1),f!==null&&f()}};function IM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function t_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function e_(t,n,a,r){if(t.length===0)return-1;r=t_(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&t_(f.optionsOrUseCapture)===r)return u}return-1}Si.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Zr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Zr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},Si.prototype.focus=function(t){g(this._fragmentFiber.child,!0,n_,t,void 0,void 0)};function n_(t,n){return t.tag===6?!1:(t=M(t),ZM(t,n))}Si.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,pd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!n_(n[a],t);a--);};function pd(t,n){return n.push(t),!1}Si.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=M(t),t=xl(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,zM,t,void 0,void 0))};function zM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Si.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,BM,t,void 0,void 0)};function BM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}Si.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,HM,t,void 0,void 0);for(var a=n=0;a<ki.length;a++){var r=ki[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):ki[n++]=r}ki.length=n}};function HM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var ki=[],md=!1;function VM(t,n,a){ki.push({fragmentInstance:t,observer:n,instance:a}),md||(md=!0,QM(function(){md=!1;var r=ki;ki=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}Si.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,GM,t,void 0,void 0),t};function GM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}Si.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},Si.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,pd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),F=y&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&f&&y&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||F||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||kM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function kM(t,n,a,r,u){var f=Qt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=I(a,f,H),n===null?n=!1:(g(n,!0,L,f,a),f=x,x=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=I(r,f,H),n===null?n=!1:(g(n,!0,C,f,r),f=x,D=x=null,n=f!==null)),n):!1}function i_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Si.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,pd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),i_(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),i_(u,a)):M(u).scrollIntoView(t),r+=a?-1:1}};function XM(t,n){return t=M(t),a_(t,n),!1}function a_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function s_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Zr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var y=0,b=0;b<ki.length;b++){var F=ki[b];(F.fragmentInstance!==n||F.observer!==f||F.instance!==t)&&(ki[y++]=F)}ki.length=y,f.observe(t)}),a_(t,n))}function qM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Zr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?VM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function gd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":gd(a),Se(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function WM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[en])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Li(t.nextSibling),t===null)break}return null}function YM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Li(t.nextSibling),t===null))return null;return t}function r_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Li(t.nextSibling),t===null))return null;return t}function vd(t){return t.data==="$?"||t.data==="$~"}function _d(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function jM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Li(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var yd=null;function o_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Li(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function l_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function ZM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function QM(t){jv(function(){jv(function(n){return t(n)})})}function c_(t,n,a){switch(n=xl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function u_(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Xe(t,n,r,null,bM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ta&&(t.onclick=null),Se(t)}function xd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Se(t)}var Oi=new Map,f_=new Set;function Sl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Na=Dt.d;Dt.d={f:KM,r:JM,D:$M,C:t1,L:e1,m:n1,X:a1,S:i1,M:s1};function KM(){var t=Na.f(),n=Zc();return t||n}function JM(t){var n=un(t);n!==null&&n.tag===5&&n.type==="form"?dg(n):Na.r(t)}var Qr=typeof document>"u"?null:document;function h_(t,n,a){var r=Qr;if(r&&typeof n=="string"&&n){var u=Ai(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),f_.has(u)||(f_.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Yn(n,"link",t),rn(n),r.head.appendChild(n)))}}function $M(t){Na.D(t),h_("dns-prefetch",t,null)}function t1(t,n){Na.C(t,n),h_("preconnect",t,n)}function e1(t,n,a){Na.L(t,n,a);var r=Qr;if(r&&t&&n){var u='link[rel="preload"][as="'+Ai(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Ai(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Ai(a.imageSizes)+'"]')):u+='[href="'+Ai(t)+'"]';var f=u;switch(n){case"style":f=Kr(t);break;case"script":f=Jr(t)}if(!(Oi.has(f)||(t=U({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Oi.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(Ml(f))||n==="script"&&r.querySelector(El(f))))){var y=r.createElement("link");Yn(y,"link",t),n==="style"&&(y[Je]=!0,y.onload=y.onerror=function(){Kn(y)}),rn(y),r.head.appendChild(y)}}}function n1(t,n){Na.m(t,n);var a=Qr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Ai(r)+'"][href="'+Ai(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Jr(t)}if(!Oi.has(f)&&(t=U({rel:"modulepreload",href:t},n),Oi.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(El(f)))return}r=a.createElement("link"),Yn(r,"link",t),rn(r),a.head.appendChild(r)}}}function i1(t,n,a){Na.S(t,n,a);var r=Qr;if(r&&t){var u=Pn(r).hoistableStyles,f=Kr(t);n=n||"default";var y=u.get(f);if(!y){var b={loading:0,preload:null};if(y=r.querySelector(Ml(f)))b.loading=5;else{t=U({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Oi.get(f))&&Sd(t,a);var F=y=r.createElement("link");rn(F),Yn(F,"link",t),F._p=new Promise(function(Z,st){F.onload=Z,F.onerror=st}),F.addEventListener("load",function(){b.loading|=1}),F.addEventListener("error",function(){b.loading|=2}),b.loading|=4,nu(y,n,r)}y={type:"stylesheet",instance:y,count:1,state:b},u.set(f,y)}}}function a1(t,n){Na.X(t,n);var a=Qr;if(a&&t){var r=Pn(a).hoistableScripts,u=Jr(t),f=r.get(u);f||(f=a.querySelector(El(u)),f||(t=U({src:t,async:!0},n),(n=Oi.get(u))&&Md(t,n),f=a.createElement("script"),rn(f),Yn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function s1(t,n){Na.M(t,n);var a=Qr;if(a&&t){var r=Pn(a).hoistableScripts,u=Jr(t),f=r.get(u);f||(f=a.querySelector(El(u)),f||(t=U({src:t,async:!0,type:"module"},n),(n=Oi.get(u))&&Md(t,n),f=a.createElement("script"),rn(f),Yn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function d_(t,n,a,r){var u=(u=P.current)?Sl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Kr(a.href),n=Pn(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Kr(a.href);var f=Pn(u).hoistableStyles,y=f.get(t);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,y),(f=u.querySelector(Ml(t)))?f._p||(y.instance=f,y.state.loading=5):(f=Oi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Oi.set(t,f)),r1(u,t,f,y.state))),n&&r===null)throw Error(s(528,""));return y}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Jr(a),n=Pn(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Kr(t){return'href="'+Ai(t)+'"'}function Ml(t){return'link[rel="stylesheet"]['+t+"]"}function p_(t){return U({},t,{"data-precedence":t.precedence,precedence:null})}function r1(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Je]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Je]=!0,n.onload=n.onerror=Kn.bind(null,n),Yn(n,"link",a),rn(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Jr(t){return'[src="'+Ai(t)+'"]'}function El(t){return"script[async]"+t}function m_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Ai(a.href)+'"]');if(r)return n.instance=r,rn(r),r;var u=U({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),rn(r),Yn(r,"style",u),nu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Kr(a.href);var f=t.querySelector(Ml(u));if(f)return n.state.loading|=4,n.instance=f,rn(f),f;r=p_(a),(u=Oi.get(u))&&Sd(r,u),f=(t.ownerDocument||t).createElement("link"),rn(f);var y=f;return y._p=new Promise(function(b,F){y.onload=b,y.onerror=F}),Yn(f,"link",r),n.state.loading|=4,nu(f,a.precedence,t),n.instance=f;case"script":return f=Jr(a.src),(u=t.querySelector(El(f)))?(n.instance=u,rn(u),u):(r=a,(u=Oi.get(f))&&(r=U({},a),Md(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),rn(u),Yn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,nu(r,a.precedence,t));return n.instance}function nu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,y=0;y<r.length;y++){var b=r[y];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Md(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var iu=null;function g_(t,n,a){if(iu===null){var r=new Map,u=iu=new Map;u.set(a,r)}else u=iu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[en]||f[wt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var y=f.getAttribute(n)||"";y=t+y;var b=r.get(y);b?b.push(f):r.set(y,[f])}}return r}function Ed(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function o1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function v_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function __(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function y_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function x_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=y_(n),t.suspenseyImages.push(n)),t=u1.bind(t),n.decode().then(t,t))}function l1(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Kr(r.href),f=n.querySelector(Ml(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Tl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,rn(f);return}f=n.ownerDocument||n,r=p_(r),(u=Oi.get(u))&&Sd(r,u),f=f.createElement("link"),rn(f);var y=f;y._p=new Promise(function(b,F){y.onload=b,y.onerror=F}),Yn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Tl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var au=0;function c1(t,n){return t.stylesheets&&t.count===0&&ru(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&ru(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&au===0&&(au=62500*wM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ru(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>au?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function S_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ru(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Tl(){this.count--,S_(this)}function u1(){this.imgCount--,S_(this)}var su=null;function ru(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,su=new Map,n.forEach(f1,t),su=null,Tl.call(t))}function f1(t,n){if(!(n.state.loading&4)){var a=su.get(t);if(a)var r=a.get(null);else{a=new Map,su.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var y=u[f];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(a.set(y.dataset.precedence,y),r=y)}r&&a.set(null,r)}u=n.instance,y=u.getAttribute("data-precedence"),f=a.get(y)||r,f===r&&a.set(null,u),a.set(y,u),this.count++,r=Tl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var $r={$$typeof:ht,Provider:null,Consumer:null,_currentValue:Be,_currentValue2:Be,_threadCount:0};function h1(t,n,a,r,u,f,y,b,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Bo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bo(0),this.hiddenUpdates=Bo(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function M_(t,n,a,r,u,f,y,b,F,Z,st,pt){return t=new h1(t,n,a,y,F,Z,st,pt,b),n=1,f===!0&&(n|=24),f=ci(3,null,null,n),t.current=f,f.stateNode=t,n=zf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Gf(f),t}function E_(t){return t?(t=br,t):br}function T_(t,n,a,r,u,f){u=E_(u),r.context===null?r.context=u:r.pendingContext=u,r=es(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=ns(t,r,n),a!==null&&(di(a,t,n),el(a,t,n))}function b_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Td(t,n){b_(t,n),(t=t.alternate)&&b_(t,n)}function A_(t){if(t.tag===13||t.tag===31){var n=Fs(t,67108864);n!==null&&di(n,t,67108864),Td(t,67108864)}}function w_(t){if(t.tag===13||t.tag===31){var n=xi();n=rt(n);var a=Fs(t,n);a!==null&&di(a,t,n),Td(t,n)}}var to=!0;function d1(t,n,a,r){var u=At.T;At.T=null;var f=Dt.p;try{Dt.p=2,bd(t,n,a,r)}finally{Dt.p=f,At.T=u}}function p1(t,n,a,r){var u=At.T;At.T=null;var f=Dt.p;try{Dt.p=8,bd(t,n,a,r)}finally{Dt.p=f,At.T=u}}function bd(t,n,a,r){if(to){var u=Ad(r);if(u===null)rd(t,n,r,ou,a),R_(t,r);else if(g1(u,t,n,a,r))r.stopPropagation();else if(R_(t,r),n&4&&-1<m1.indexOf(t)){for(;u!==null;){var f=un(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var y=$i(f.pendingLanes);if(y!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;y;){var F=1<<31-Qn(y);b.entanglements[1]|=F,y&=~F}ua(f),(He&6)===0&&(Wc=X()+500,vl(0))}}break;case 31:case 13:b=Fs(f,2),b!==null&&di(b,f,2),Zc(),Td(f,2)}if(f=Ad(r),f===null&&rd(t,n,r,ou,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else rd(t,n,r,null,a)}}function Ad(t){return t=ff(t),wd(t)}var ou=null;function wd(t){if(ou=null,t=Qt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ou=t,null}function C_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(It()){case ut:return 2;case yt:return 8;case zt:case Ht:return 32;case fe:return 268435456;default:return 32}default:return 32}}var Cd=!1,ps=null,ms=null,gs=null,bl=new Map,Al=new Map,vs=[],m1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function R_(t,n){switch(t){case"focusin":case"focusout":ps=null;break;case"dragenter":case"dragleave":ms=null;break;case"mouseover":case"mouseout":gs=null;break;case"pointerover":case"pointerout":bl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Al.delete(n.pointerId)}}function wl(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=un(n),n!==null&&A_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function g1(t,n,a,r,u){switch(n){case"focusin":return ps=wl(ps,t,n,a,r,u),!0;case"dragenter":return ms=wl(ms,t,n,a,r,u),!0;case"mouseover":return gs=wl(gs,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return bl.set(f,wl(bl.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,Al.set(f,wl(Al.get(f)||null,t,n,a,r,u)),!0}return!1}function D_(t){var n=Qt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Tt(t.priority,function(){w_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Tt(t.priority,function(){w_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function lu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Ad(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);uf=r,a.target.dispatchEvent(r),uf=null}else return n=un(a),n!==null&&A_(n),t.blockedOn=a,!1;n.shift()}return!0}function U_(t,n,a){lu(t)&&a.delete(n)}function v1(){Cd=!1,ps!==null&&lu(ps)&&(ps=null),ms!==null&&lu(ms)&&(ms=null),gs!==null&&lu(gs)&&(gs=null),bl.forEach(U_),Al.forEach(U_)}function cu(t,n){t.blockedOn===n&&(t.blockedOn=null,Cd||(Cd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,v1)))}var uu=null;function N_(t){uu!==t&&(uu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){uu===t&&(uu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(wd(r||a)===null)continue;break}var f=un(a);f!==null&&(t.splice(n,3),n-=3,ch(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function eo(t){function n(F){return cu(F,t)}ps!==null&&cu(ps,t),ms!==null&&cu(ms,t),gs!==null&&cu(gs,t),bl.forEach(n),Al.forEach(n);for(var a=0;a<vs.length;a++){var r=vs[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<vs.length&&(a=vs[0],a.blockedOn===null);)D_(a),a.blockedOn===null&&vs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],y=u[Lt]||null;if(typeof f=="function")y||N_(a);else if(y){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,y=f[Lt]||null)b=y.formAction;else if(wd(u)!==null)continue}else b=y.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),N_(a)}}}function L_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Rd(t){this._internalRoot=t}fu.prototype.render=Rd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=xi();T_(a,r,t,n,null,null)},fu.prototype.unmount=Rd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;T_(t.current,2,null,t,null,null),Zc(),n[ne]=null}};function fu(t){this._internalRoot=t}fu.prototype.unstable_scheduleHydration=function(t){if(t){var n=J();t={blockedOn:null,target:t,priority:n};for(var a=0;a<vs.length&&n!==0&&n<vs[a].priority;a++);vs.splice(a,0,t),a===0&&D_(t)}};var O_=e.version;if(O_!=="19.3.1")throw Error(s(527,O_,"19.3.1"));Dt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var _1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:At,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var hu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!hu.isDisabled&&hu.supportsFiber)try{Le=hu.inject(_1),sn=hu}catch{}}return Rl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=Eg,f=Tg,y=bg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=M_(t,1,!1,null,null,a,r,null,u,f,y,L_),t[ne]=n.current,sd(t),new Rd(n)},Rl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=Eg,y=Tg,b=bg,F=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(y=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=M_(t,1,!0,n,a??null,r,u,F,f,y,b,L_),n.context=E_(null),a=n.current,r=xi(),r=rt(r),u=es(r),u.callback=null,ns(a,u,r),a=r,n.current.lanes=a,Ls(n,a),ua(n),t[ne]=n.current,sd(t),new fu(n)},Rl.version="19.3.1",Rl}var X_;function D1(){if(X_)return Nd.exports;X_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Nd.exports=R1(),Nd.exports}var U1=D1();const Fd=[[261.63,329.63,392,493.88,587.33],[174.61,220,261.63,329.63,392],[220,261.63,329.63,392,493.88],[196,246.94,293.66,392,440]],q_=[523.25,659.25,783.99,987.77,880,659.25,587.33,493.88];function N1(o,e){const i=o.createGain();i.gain.value=.34,i.connect(e);let s=1,l=0,c=0,d=0;const h=o.createOscillator(),p=o.createGain();h.type="sine",h.frequency.value=.65,p.gain.value=8,h.connect(p),h.start();const m=[];for(let _=0;_<4;_++){const S=o.createOscillator();S.type=_%2===0?"triangle":"sine";const E=Fd[0][_];S.frequency.value=E,p.connect(S.detune);const T=o.createGain();T.gain.value=.14,S.connect(T),T.connect(i),S.start(),m.push({osc:S,baseFreq:E,gain:T})}const v=window.setInterval(()=>{c=(c+1)%Fd.length;const _=Fd[c],S=o.currentTime;m.forEach((E,T)=>{E.baseFreq=_[T];const M=l>.45&&T===2?.985:1;E.osc.frequency.setTargetAtTime(E.baseFreq*s*M,S,.8)})},4800),g=window.setInterval(()=>{const _=o.currentTime,S=q_[d%q_.length]*s;d++;const E=o.createOscillator(),T=o.createGain();E.type="sine",E.frequency.setValueAtTime(S,_),E.frequency.exponentialRampToValueAtTime(S*(1-.008-l*.02),_+.7),T.gain.setValueAtTime(1e-4,_),T.gain.linearRampToValueAtTime(.11,_+.015),T.gain.exponentialRampToValueAtTime(1e-4,_+1.15),E.connect(T),T.connect(i),E.start(_),E.stop(_+1.2)},680);return{setSlowedFactor(_){s=_;const S=o.currentTime;m.forEach(E=>{E.osc.frequency.setTargetAtTime(E.baseFreq*s,S,.18)})},setAnomaly(_){l=_,p.gain.setTargetAtTime(8+_*26,o.currentTime,.2)},dispose(){window.clearInterval(v),window.clearInterval(g),h.stop(),m.forEach(_=>_.osc.stop()),i.disconnect()}}}function L1(o,e){const i=o.createGain();i.gain.value=.36,i.connect(e);let s=1;const l=[110,164.81,220,293.66],c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=420,c.Q.value=1.6,c.connect(i);const d=o.createOscillator(),h=o.createGain();d.frequency.value=.12,h.gain.value=190,d.connect(h),h.connect(c.frequency),d.start();const p=l.map((S,E)=>{const T=o.createOscillator();T.type=E%2===0?"sine":"triangle",T.frequency.value=S;const M=o.createGain();return M.gain.value=.16,T.connect(M),M.connect(c),T.start(),{osc:T,baseFreq:S}}),m=o.createOscillator(),v=o.createOscillator(),g=o.createGain();m.frequency.value=60,v.frequency.value=120,g.gain.value=.032,m.connect(g),v.connect(g),g.connect(i),m.start(),v.start();const _=window.setInterval(()=>{if(Math.random()<.35)return;const S=o.currentTime,E=(520+Math.random()*680)*s,T=o.createOscillator(),M=o.createGain();T.type="sine",T.frequency.setValueAtTime(E,S),T.frequency.exponentialRampToValueAtTime(E*1.45,S+.09),M.gain.setValueAtTime(1e-4,S),M.gain.linearRampToValueAtTime(.085,S+.01),M.gain.exponentialRampToValueAtTime(1e-4,S+.25),T.connect(M),M.connect(i),T.start(S),T.stop(S+.28)},1150);return{setSlowedFactor(S){s=S;const E=o.currentTime;p.forEach(T=>{T.osc.frequency.setTargetAtTime(T.baseFreq*s,E,.2)})},setAnomaly(S){g.gain.setTargetAtTime(.032+S*.045,o.currentTime,.2)},dispose(){window.clearInterval(_),d.stop(),m.stop(),v.stop(),p.forEach(S=>S.osc.stop()),i.disconnect()}}}function O1(o,e){const i=o.createGain();i.gain.value=.32,i.connect(e);let s=1;const l=o.sampleRate*3,c=o.createBuffer(1,l,o.sampleRate),d=c.getChannelData(0);let h=0;for(let x=0;x<l;x++){const D=Math.random()*2-1;h=(h+.04*D)/1.04,d[x]=h*2.4}const p=o.createBufferSource();p.buffer=c,p.loop=!0;const m=o.createBiquadFilter();m.type="bandpass",m.frequency.value=640,m.Q.value=.9;const v=o.createGain();v.gain.value=.22,p.connect(m),m.connect(v),v.connect(i),p.start();const g=o.createOscillator(),_=o.createGain();g.type="sawtooth",g.frequency.value=42;const S=o.createBiquadFilter();S.type="lowpass",S.frequency.value=110,_.gain.value=.19,g.connect(S),S.connect(_),_.connect(i),g.start();const E=o.createOscillator(),T=o.createGain();E.type="sine",E.frequency.value=9800,T.gain.value=.008,E.connect(T),T.connect(i),E.start();const M=window.setInterval(()=>{if(Math.random()<.4)return;const x=o.currentTime,D=(310+Math.random()*280)*s,L=o.createOscillator(),C=o.createGain();L.type="triangle",L.frequency.setValueAtTime(D,x),L.frequency.linearRampToValueAtTime(D*.94,x+1.6),C.gain.setValueAtTime(1e-4,x),C.gain.linearRampToValueAtTime(.075,x+.08),C.gain.exponentialRampToValueAtTime(1e-4,x+1.9),L.connect(C),C.connect(i),L.start(x),L.stop(x+2)},1900);return{setSlowedFactor(x){s=x;const D=o.currentTime;p.playbackRate.setTargetAtTime(x,D,.2),g.frequency.setTargetAtTime(42*x,D,.2)},setAnomaly(x){v.gain.setTargetAtTime(.18+x*.16,o.currentTime,.2),T.gain.setTargetAtTime(.006+x*.012,o.currentTime,.2)},dispose(){window.clearInterval(M),p.stop(),g.stop(),E.stop(),i.disconnect()}}}function P1(o,e){const i=o.createGain();i.gain.value=.34,i.connect(e);let s=1,l=0;const c=[110,110,146.83,130.81,98,98,130.81,123.47],d=[440,523.25,659.25,783.99,659.25,523.25,587.33,493.88],h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=1800,h.connect(i);const p=o.createOscillator(),m=o.createOscillator(),v=o.createGain();p.type="sawtooth",m.type="triangle",p.frequency.value=220,m.frequency.value=220*1.008,v.gain.value=.11,p.connect(v),m.connect(v),v.connect(h),p.start(),m.start();const g=window.setInterval(()=>{const _=o.currentTime,S=l%c.length;l++;const E=o.createOscillator(),T=o.createGain();E.type="sawtooth",E.frequency.setValueAtTime(c[S]*s,_);const M=o.createBiquadFilter();M.type="lowpass",M.frequency.setValueAtTime(900,_),M.frequency.exponentialRampToValueAtTime(220,_+.32),T.gain.setValueAtTime(.001,_),T.gain.linearRampToValueAtTime(.14,_+.02),T.gain.exponentialRampToValueAtTime(.001,_+.36),E.connect(M),M.connect(T),T.connect(i),E.start(_),E.stop(_+.38);const x=o.createOscillator(),D=o.createGain();x.type="square";const L=d[(l+2)%d.length]*s;x.frequency.setValueAtTime(L,_),l%5===0&&x.frequency.setValueAtTime(L*1.25,_+.08),D.gain.setValueAtTime(.001,_),D.gain.linearRampToValueAtTime(.055,_+.015),D.gain.exponentialRampToValueAtTime(.001,_+.24),x.connect(D),D.connect(h),x.start(_),x.stop(_+.26)},340);return{setSlowedFactor(_){s=_;const S=o.currentTime;p.frequency.setTargetAtTime(220*_,S,.16),m.frequency.setTargetAtTime(220*1.008*_,S,.16)},setAnomaly(_){h.frequency.setTargetAtTime(1900-_*950,o.currentTime,.2)},dispose(){window.clearInterval(g),p.stop(),m.stop(),i.disconnect()}}}function F1(o,e,i){switch(o){case"pradera1999":return N1(e,i);case"poolrooms":return L1(e,i);case"estatica314":return O1(e,i);case"arcade1998":return P1(e,i)}}class I1{constructor(){ct(this,"ctx",null);ct(this,"masterGain",null);ct(this,"soundscapeBus",null);ct(this,"sfxBus",null);ct(this,"tapeLowPass",null);ct(this,"dryGain",null);ct(this,"wetGain",null);ct(this,"convolver",null);ct(this,"activeSoundscape",null);ct(this,"currentId","pradera1999");ct(this,"slowedReverb",.22);ct(this,"muted",!1);ct(this,"unlocked",!1)}unlock(e,i){if(this.currentId=e,this.slowedReverb=i,!this.ctx){const s=window.AudioContext||window.webkitAudioContext;this.ctx=new s,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.85;const l=this.ctx.createDynamicsCompressor();l.threshold.value=-14,l.ratio.value=4,this.tapeLowPass=this.ctx.createBiquadFilter(),this.tapeLowPass.type="lowpass",this.tapeLowPass.frequency.value=12e3,this.dryGain=this.ctx.createGain(),this.wetGain=this.ctx.createGain(),this.convolver=this.ctx.createConvolver(),this.convolver.buffer=this.createImpulseResponse(this.ctx,3.6,2.4),this.soundscapeBus=this.ctx.createGain(),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=.85,this.soundscapeBus.connect(this.tapeLowPass),this.tapeLowPass.connect(this.dryGain),this.tapeLowPass.connect(this.convolver),this.convolver.connect(this.wetGain),this.dryGain.connect(l),this.wetGain.connect(l),this.sfxBus.connect(l),l.connect(this.masterGain),this.masterGain.connect(this.ctx.destination)}this.ctx.state==="suspended"&&this.ctx.resume(),this.unlocked=!0,this.applySlowedReverb(this.slowedReverb),this.startSoundscape(this.currentId)}createImpulseResponse(e,i,s){const l=Math.floor(e.sampleRate*i),c=e.createBuffer(2,l,e.sampleRate);for(let d=0;d<2;d++){const h=c.getChannelData(d);for(let p=0;p<l;p++){const m=l-p;h[p]=(Math.random()*2-1)*Math.pow(m/l,s)}}return c}startSoundscape(e){!this.ctx||!this.soundscapeBus||(this.activeSoundscape&&(this.activeSoundscape.dispose(),this.activeSoundscape=null),this.activeSoundscape=F1(e,this.ctx,this.soundscapeBus),this.applySlowedReverb(this.slowedReverb))}setSoundscape(e){this.currentId===e&&this.activeSoundscape||(this.currentId=e,this.unlocked&&this.startSoundscape(e))}setSlowedReverb(e){this.slowedReverb=Math.max(0,Math.min(1,e)),this.applySlowedReverb(this.slowedReverb)}applySlowedReverb(e){var c;if(!this.ctx||!this.tapeLowPass||!this.dryGain||!this.wetGain)return;const i=this.ctx.currentTime,s=1-e*.32,l=14e3-e*11400;this.tapeLowPass.frequency.setTargetAtTime(l,i,.12),this.dryGain.gain.setTargetAtTime(.88-e*.45,i,.12),this.wetGain.gain.setTargetAtTime(.28+e*.85,i,.12),(c=this.activeSoundscape)==null||c.setSlowedFactor(s)}setAnomalyFactor(e){var i;(i=this.activeSoundscape)==null||i.setAnomaly(e)}setMuted(e){this.muted=e,this.ctx&&this.masterGain&&this.masterGain.gain.setTargetAtTime(e?0:.85,this.ctx.currentTime,.08)}getContext(){return this.unlocked?this.ctx:null}getSfxBus(){return this.unlocked?this.sfxBus:null}}const Ue=new I1;function ji(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime,s=o.createOscillator(),l=o.createGain();s.type="square",s.frequency.setValueAtTime(160,i),s.frequency.exponentialRampToValueAtTime(55,i+.045),l.gain.setValueAtTime(.18,i),l.gain.exponentialRampToValueAtTime(.001,i+.05),s.connect(l),l.connect(e),s.start(i),s.stop(i+.06)}function vp(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime,s=o.createOscillator(),l=o.createGain();s.type="sine",s.frequency.setValueAtTime(180,i),s.frequency.exponentialRampToValueAtTime(720,i+.35),l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(.18,i+.06),l.gain.exponentialRampToValueAtTime(.001,i+.55),s.connect(l),l.connect(e),s.start(i),s.stop(i+.58)}function z1(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime;[880,1174.66,1567.98].forEach((l,c)=>{const d=o.createOscillator(),h=o.createGain();d.type="sine",d.frequency.setValueAtTime(l,i+c*.04),d.frequency.exponentialRampToValueAtTime(l*1.4,i+c*.04+.35),h.gain.setValueAtTime(.001,i+c*.04),h.gain.linearRampToValueAtTime(.11,i+c*.04+.02),h.gain.exponentialRampToValueAtTime(.001,i+c*.04+.45),d.connect(h),h.connect(e),d.start(i+c*.04),d.stop(i+c*.04+.48)})}function W_(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime,s=o.createOscillator(),l=o.createGain();s.type="sawtooth",s.frequency.setValueAtTime(72,i),s.frequency.linearRampToValueAtTime(98,i+.45);const c=o.createBiquadFilter();c.type="lowpass",c.frequency.value=340,l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(.14,i+.08),l.gain.exponentialRampToValueAtTime(.001,i+.65),s.connect(c),c.connect(l),l.connect(e),s.start(i),s.stop(i+.7)}function B1(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime,s=o.createOscillator(),l=o.createGain();s.type="sawtooth",s.frequency.setValueAtTime(620,i),s.frequency.exponentialRampToValueAtTime(65,i+.32),l.gain.setValueAtTime(.22,i),l.gain.exponentialRampToValueAtTime(.001,i+.36),s.connect(l),l.connect(e),s.start(i),s.stop(i+.38)}function H1(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime,s=Math.floor(o.sampleRate*.06),l=o.createBuffer(1,s,o.sampleRate),c=l.getChannelData(0);for(let m=0;m<s;m++)c[m]=(Math.random()*2-1)*(1-m/s);const d=o.createBufferSource();d.buffer=l;const h=o.createBiquadFilter();h.type="highpass",h.frequency.value=1400;const p=o.createGain();p.gain.value=.28,d.connect(h),h.connect(p),p.connect(e),d.start(i)}function V1(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime,s=o.createOscillator(),l=o.createGain();s.type="square",s.frequency.setValueAtTime(110,i),s.frequency.setValueAtTime(390,i+.08),s.frequency.setValueAtTime(84,i+.16),l.gain.setValueAtTime(.16,i),l.gain.exponentialRampToValueAtTime(.001,i+.42),s.connect(l),l.connect(e),s.start(i),s.stop(i+.45)}function G1(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime;[523.25,659.25,783.99,987.77,1174.66].forEach((l,c)=>{const d=o.createOscillator(),h=o.createGain();d.type="sine",d.frequency.setValueAtTime(l,i+c*.08),h.gain.setValueAtTime(.001,i+c*.08),h.gain.linearRampToValueAtTime(.11,i+c*.08+.02),h.gain.exponentialRampToValueAtTime(.001,i+c*.08+.75),d.connect(h),h.connect(e),d.start(i+c*.08),d.stop(i+c*.08+.8)})}function k1(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime;[220,277.18,329.63,440,554.37,659.25].forEach((l,c)=>{const d=o.createOscillator(),h=o.createGain();d.type=c%2===0?"triangle":"sine",d.frequency.setValueAtTime(l,i),d.detune.setValueAtTime((c-2.5)*9,i),h.gain.setValueAtTime(.001,i),h.gain.linearRampToValueAtTime(.075,i+.85),h.gain.exponentialRampToValueAtTime(.001,i+3.6),d.connect(h),h.connect(e),d.start(i),d.stop(i+3.7)})}function X1(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime,s=o.createOscillator(),l=o.createGain();s.type="sine",s.frequency.setValueAtTime(1e3,i),l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(.09,i+.02),l.gain.exponentialRampToValueAtTime(.001,i+.48),s.connect(l),l.connect(e),s.start(i),s.stop(i+.5)}function q1(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime,s=o.createOscillator(),l=o.createGain();s.type="sine",s.frequency.setValueAtTime(135,i),s.frequency.exponentialRampToValueAtTime(34,i+.28),l.gain.setValueAtTime(.35,i),l.gain.exponentialRampToValueAtTime(.001,i+.42),s.connect(l),l.connect(e),s.start(i),s.stop(i+.45)}function W1(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime,s=Math.floor(o.sampleRate*1.4),l=o.createBuffer(1,s,o.sampleRate),c=l.getChannelData(0);for(let m=0;m<s;m++)c[m]=Math.random()*2-1;const d=o.createBufferSource();d.buffer=l;const h=o.createBiquadFilter();h.type="bandpass",h.Q.value=4.2,h.frequency.setValueAtTime(750,i),h.frequency.linearRampToValueAtTime(1650,i+.65),h.frequency.linearRampToValueAtTime(520,i+1.35);const p=o.createGain();p.gain.setValueAtTime(.001,i),p.gain.linearRampToValueAtTime(.14,i+.25),p.gain.exponentialRampToValueAtTime(.001,i+1.38),d.connect(h),h.connect(p),p.connect(e),d.start(i)}function um(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime;[392,493.88,587.33,783.99].forEach((l,c)=>{const d=o.createOscillator(),h=o.createGain();d.type="triangle",d.frequency.setValueAtTime(l,i+c*.09),h.gain.setValueAtTime(.001,i+c*.09),h.gain.linearRampToValueAtTime(.1,i+c*.09+.02),h.gain.exponentialRampToValueAtTime(.001,i+c*.09+.65),d.connect(h),h.connect(e),d.start(i+c*.09),d.stop(i+c*.09+.7)})}function Y1(){const o=Ue.getContext(),e=Ue.getSfxBus();if(!o||!e)return;const i=o.currentTime,s=o.createOscillator(),l=o.createGain();s.type="sawtooth",s.frequency.setValueAtTime(118,i),s.frequency.setValueAtTime(59,i+.12),l.gain.setValueAtTime(.16,i),l.gain.exponentialRampToValueAtTime(.001,i+.45),s.connect(l),l.connect(e),s.start(i),s.stop(i+.48)}const j1=[{id:"observer",code:"ENT-001",name:"El Observador",classification:"VIGILANTE OCULAR / HUMANOIDE RETRO",requiredLucidity:15,summary:"Silueta humanoide desaturada cuya cabeza ha sido reemplazada por un globo ocular hipertrofiado de iris cian.",behavior:"Sigue el cursor con inercia orgánica y parpadea de forma asimétrica. Mantener la mirada fija sobre su pupila provoca dilatación agresiva y distorsión espacial.",classifiedNote:"Registro 03:14 — La retina del Observador refleja habitaciones que no existen en el archivo actual. No sostener contacto visual por más de 2.5 segundos."},{id:"crt_head",code:"ENT-002",name:"Cabeza de TV (CRT)",classification:"RECEPTOR DE ESTÁTICA / EMISOR MNEMÓNICO",requiredLucidity:22,summary:"Entidad con monitor de tubo de rayos catódicos sintonizado perpetuamente en un canal inexistente de 1999.",behavior:"Emite ruido blanco procedural constante e intercepta pensamientos del sujeto mediante frases crípticas superpuestas sobre la estática.",classifiedNote:"Las transmisiones ocurren exactamente a las 03:14 AM aunque el reloj del sistema esté desconectado. Hacer clic altera la frecuencia portadora."},{id:"winged_eyes",code:"ENT-003",name:"Los Ojos Alados",classification:"SERAFINES LIMINALES / ENJAMBRE",requiredLucidity:30,summary:"Globo ocular flotante flanqueado por alas de grabado surrealista en tinta, suspendido en las capas superiores de cada escenario.",behavior:"Orbitan en silencio los horizontes imposibles. Al ser tocados se disuelven en partículas luminosas, elevando la lucidez del soñador.",classifiedNote:"Son fragmentos de memoria lúcida. Disolverlos permite recordar dónde estaban las puertas antes de que el pasillo cambiara."},{id:"shadow_smiler",code:"ENT-004",name:"El Smiler de las Sombras",classification:"DEPREDADOR DE INACTIVIDAD / UMBRAL",requiredLucidity:40,summary:"Manifestación fosforescente compuesta únicamente por ojos vacíos y una sonrisa dentada que emerge desde los bordes oscuros.",behavior:"Permanece latente mientras el sujeto se mueve. Si el cursor permanece inmóvil más de 10 segundos, avanza desde la periferia y huye violentamente al menor movimiento.",classifiedNote:"No tolera la presencia consciente. Si logras verlo completo antes de moverte, tu huella queda guardada en localStorage."},{id:"seraph",code:"ENT-005",name:"El Serafín del Obelisco",classification:"ANOMALÍA CELESTIAL / OPHANIM",requiredLucidity:45,summary:"Ojo central colosal rodeado de anillos contrarrotatorios de alas grabadas y múltiples ojos secundarios parpadeantes.",behavior:"Desciende únicamente cuando el soñador insiste sobre el obelisco blanco o los hongos vigilantes, tiñendo el firmamento de magenta.",classifiedNote:"Be not afraid / No tengas miedo. Su coro armónico resuena en la memoria incluso tras cambiar de nivel."}],Xu=["Ya estuviste aquí en 1999, pero la puerta no tenía sombra.","El agua del Nivel 37 recuerda el sonido de tu respiración.","03:14 — alguien dejó encendido el cielo después de cerrar.","Si despiertas, no mires el reflejo del azulejo húmedo.","Las escaleras suben hacia un verano que nunca ocurrió.","No cambies de pestaña; el pasillo cuenta los segundos que te vas.","Todos los televisores apagados siguen transmitiendo tu nombre.","Esta habitación solo existe mientras alguien la está grabando.","¿Recuerdas cómo llegar a casa desde aquí?","Las puertas cambiaron de número mientras parpadeabas.","No te quedes quieto demasiado tiempo en la oscuridad.","El casete terminó hace horas, pero la cinta sigue girando.","La luz fluorescente tararea una canción de tu infancia.","Tus pasos suenan detrás de ti con un segundo de retraso.","Nadie construyó estas columnas; simplemente crecieron bajo el agua.","Hay un ojo detrás del cristal esperando que vuelvas."],du=["¿Recuerdas cómo llegar a casa?","No mires atrás","SEÑAL 03:14 PERDIDA","NO DESPIERTES","TE ESTÁ MIRANDO","NIVEL 37 SIN SALIDA","CINTA DAÑADA 1999"],_p=[{id:"dream_within_dream",code:"ARG-01",title:"Sueño Dentro del Sueño",hint:"La cama solitaria sobre el césped de 1999 parece demasiado cómoda.",unlockedDesc:"Te acostaste en la pradera y despertaste bajo la luz negra del Salón Arcade UV (1998)."},{id:"be_not_afraid",code:"ARG-02",title:"No Tengas Miedo",hint:"El obelisco blanco o los hongos con ojos responden a quien insiste tres veces.",unlockedDesc:"El cielo se tiñó de magenta y El Serafín del Obelisco descendió sobre el horizonte."},{id:"cursed_zapping",code:"ARG-03",title:"Zapping Maldito",hint:"Cambia todos los canales directamente en la pantalla de Cabeza de TV.",unlockedDesc:"Sintonizaste las 4 frecuencias de 1999 y descubriste el código portador 0314."},{id:"dont_look_inside",code:"ARG-04",title:"No Mires Adentro",hint:"En el Pasillo de Ojos, alguien espía por una puerta lateral entreabierta.",unlockedDesc:"Al tocar el ojo oculto, los muros cerraron sus párpados y la electricidad colapsó."},{id:"webcore_98",code:"ARG-05",title:"Colapso Webcore 98",hint:"Teclea el código de cuatro cifras revelado por la televisión, o busca el CD en el Arcade.",unlockedDesc:"Sobreviviste a la cascada de ventanas del sistema 98 y estabilizaste la realidad."},{id:"wake_attempt",code:"ARG-06",title:"Intento de Despertar",hint:"Escribe en el teclado el verbo imperativo para intentar salir del sueño.",unlockedDesc:"ERROR 03:14 — Confirmaste que no existe salida fuera de la cinta."}],Z1=Object.fromEntries(_p.map(o=>[o.id,o])),ys={skyTop:"#F7C6D9",skyBottom:"#B8B8FF",poolroom:"#7DF9FF",fluorescent:"#FFFCE8",glitch:"#FF4D6D",contrast:"#2D1E3E"},xs={bgTop:"#090617",bgBottom:"#240B36",neonCRT:"#00F0FF",eyeWhite:"#E8F1F2",alertRed:"#FF003C",absoluteBlack:"#000000"};function qu(o){const e=o.replace("#",""),i=parseInt(e,16);return[i>>16&255,i>>8&255,i&255]}function Q1(o,e,i){const s=l=>Math.max(0,Math.min(255,Math.round(l))).toString(16).padStart(2,"0");return`#${s(o)}${s(e)}${s(i)}`}function or(o,e,i){const s=Math.max(0,Math.min(1,i)),[l,c,d]=qu(o),[h,p,m]=qu(e);return Q1(l+(h-l)*s,c+(p-c)*s,d+(m-d)*s)}function Id(o,e,i,s){const l=Math.max(0,Math.min(1,i)),[c,d,h]=qu(o),[p,m,v]=qu(e),g=Math.round(c+(p-c)*l),_=Math.round(d+(m-d)*l),S=Math.round(h+(v-h)*l);return`rgba(${g}, ${_}, ${S}, ${s.toFixed(3)})`}function yp(o){if(typeof document>"u")return;const e=document.documentElement.style,i=Math.max(0,Math.min(1,o));e.setProperty("--dream-bg-top",or(ys.skyTop,xs.bgTop,i)),e.setProperty("--dream-bg-bottom",or(ys.skyBottom,xs.bgBottom,i)),e.setProperty("--dream-accent",or(ys.poolroom,xs.neonCRT,i)),e.setProperty("--dream-text",or(ys.fluorescent,xs.eyeWhite,i)),e.setProperty("--dream-danger",or(ys.glitch,xs.alertRed,i)),e.setProperty("--dream-contrast",or(ys.contrast,xs.absoluteBlack,i)),e.setProperty("--dream-panel-bg",Id("#2D1E3E","#090617",i,.72+i*.14)),e.setProperty("--dream-border",Id(ys.poolroom,xs.alertRed,i*.55,.42+i*.2)),e.setProperty("--dream-glow",Id(ys.skyTop,xs.neonCRT,i,.55))}const nx="lucid_0314_memory",fm={meadow:"LA PRADERA DE 1999",poolrooms:"NIVEL 37 — POOLROOMS",hallway:"EL PASILLO SIN SALIDA",arcade:"SALÓN ARCADE UV (1998)"};function zd(){return{observer:0,crt_head:0,winged_eyes:0,shadow_smiler:0,seraph:0}}function K1(){try{const o=localStorage.getItem(nx);if(!o)return{visitCount:1,lucidity:12,discoveredEntities:zd(),unlockedSecrets:[]};const e=JSON.parse(o);return{visitCount:typeof e.visitCount=="number"?e.visitCount+1:1,lucidity:typeof e.lucidity=="number"?Math.max(12,e.lucidity):12,discoveredEntities:{...zd(),...e.discoveredEntities??{}},unlockedSecrets:Array.isArray(e.unlockedSecrets)?e.unlockedSecrets:[]}}catch{return{visitCount:1,lucidity:12,discoveredEntities:zd(),unlockedSecrets:[]}}}function xp(o){try{const e={visitCount:o.visitCount,lucidity:o.lucidity,discoveredEntities:o.discoveredEntities,unlockedSecrets:o.unlockedSecrets};localStorage.setItem(nx,JSON.stringify(e))}catch{}}function J1(){const o=new Date,e=String(o.getMinutes()).padStart(2,"0"),i=String(o.getSeconds()).padStart(2,"0");return`03:${e}:${i}`}const tr=K1();let Te={entered:!1,currentScene:"meadow",isAnomalyMode:!1,anomalyFactor:tr.visitCount>=2?.16:.04,vhsManualIntensity:.34,lucidity:tr.lucidity,visitCount:tr.visitCount,hallwayVisitCount:0,sessionSeconds:0,discoveredEntities:tr.discoveredEntities,anomalyLogs:[{id:"init-0",timestamp:"03:14:00",message:tr.visitCount>=2?`Memoria persistente activa: visita #${tr.visitCount} registrada.`:"Cinta iniciada. Señal estable en La Pradera de 1999."}],bestiaryOpen:!1,controlsOpen:!1,cinemaMode:!1,activeSoundscape:"pradera1999",audioMuted:!1,slowedReverb:.22,smilerIntensity:0,watchingEyeFlash:!1,exportAspect:"4:5",currentSubtitle:"Ya estuviste aquí en 1999, pero la puerta no tenía sombra.",portalHint:null,unlockedSecrets:tr.unlockedSecrets,secretToast:null,bedPromptOpen:!1,seraphActive:!1,webcore98Active:!1,bsodActive:!1,lucidSkyTint:"default"};const Jt={anomalyFactor:Te.anomalyFactor,vhsManualIntensity:Te.vhsManualIntensity,cameraShake:0,pointerNdcX:0,pointerNdcY:0,isAnomalyMode:Te.isAnomalyMode,smilerIntensity:0,glitchBurst:0,seraphSky:0,bedTilt:0,hallwayBlackout:0,lucidSkyTint:Te.lucidSkyTint},Sp=new Set;let Y_;function Bd(){for(const o of Sp)o()}const Yt={getState(){return Te},subscribe(o){return Sp.add(o),()=>{Sp.delete(o)}},setState(o){Te={...Te,...o},o.isAnomalyMode!==void 0&&(Jt.isAnomalyMode=o.isAnomalyMode),o.vhsManualIntensity!==void 0&&(Jt.vhsManualIntensity=o.vhsManualIntensity),o.anomalyFactor!==void 0&&(Jt.anomalyFactor=o.anomalyFactor,yp(o.anomalyFactor)),o.smilerIntensity!==void 0&&(Jt.smilerIntensity=o.smilerIntensity),o.lucidSkyTint!==void 0&&(Jt.lucidSkyTint=o.lucidSkyTint),Bd()},enterDream(){Te.entered||(this.setState({entered:!0}),this.pushLog("Sujeto ha cerrado los ojos. Grabación Handycam iniciada."))},switchScene(o){const e=o==="hallway"?Te.hallwayVisitCount+1:Te.hallwayVisitCount,i=o==="meadow"?"pradera1999":o==="poolrooms"?"poolrooms":o==="arcade"?"arcade1998":"estatica314";this.setState({currentScene:o,hallwayVisitCount:e,activeSoundscape:i,portalHint:null,bedPromptOpen:!1}),Jt.glitchBurst=Math.max(Jt.glitchBurst,.72),this.pushLog(`Transición dimensional hacia ${fm[o]}.`)},toggleAnomalyMode(){const o=!Te.isAnomalyMode;this.setState({isAnomalyMode:o}),Jt.glitchBurst=Math.max(Jt.glitchBurst,.58),this.pushLog(o?"Fase Anomalía 3:14 AM activada manualmente.":"Fase Sueño (Día Pastel) restaurada.")},setVhsManualIntensity(o){const e=Math.max(0,Math.min(1,o));this.setState({vhsManualIntensity:e})},toggleControls(o){this.setState({controlsOpen:o??!Te.controlsOpen})},toggleCinemaMode(o){const e=o??!Te.cinemaMode;this.setState({cinemaMode:e,controlsOpen:e?!1:Te.controlsOpen})},pushLog(o,e){const s=[{id:`${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:J1(),entityId:e,message:o},...Te.anomalyLogs].slice(0,36);this.setState({anomalyLogs:s})},recordEntityEncounter(o,e,i=3){const s=Te.discoveredEntities[o]??0,l={...Te.discoveredEntities,[o]:s+1},c=Math.min(100,Te.lucidity+i);this.setState({discoveredEntities:l,lucidity:c}),xp(Te),this.pushLog(e,o)},unlockSecret(o){const e=Z1[o],i=Te.unlockedSecrets.includes(o),s=i?Te.unlockedSecrets:[...Te.unlockedSecrets,o];if(!i){G1();const l=Math.min(100,Te.lucidity+10);this.setState({unlockedSecrets:s,lucidity:l,secretToast:{id:o,title:e.title,count:s.length}}),xp(Te),this.pushLog(`[SECRETO ${s.length}/6] ${e.title}: ${e.unlockedDesc}`),window.clearTimeout(Y_),Y_=window.setTimeout(()=>{this.setState({secretToast:null})},4500)}},setBedPromptOpen(o){this.setState({bedPromptOpen:o})},summonSeraph(){this.setState({seraphActive:!0}),Jt.seraphSky=1,this.recordEntityEncounter("seraph",'El Serafín del Obelisco descendió: "Be not afraid / No tengas miedo".',8),this.unlockSecret("be_not_afraid")},triggerWebcore98(o){this.setState({webcore98Active:o}),o&&(Jt.glitchBurst=.95,this.pushLog("Evento Webcore 98 iniciado: colapso de ventanas en memoria."))},triggerWakeBSOD(){Te.bsodActive||(this.setState({bsodActive:!0}),Jt.glitchBurst=1,this.unlockSecret("wake_attempt"),window.setTimeout(()=>{this.setState({bsodActive:!1,isAnomalyMode:!0})},3200))},setLucidSkyTint(o){this.setState({lucidSkyTint:o}),this.pushLog(`Clima lúcido ajustado a espectro: ${o.toUpperCase()}.`)},setSoundscape(o){this.setState({activeSoundscape:o})},setSlowedReverb(o){this.setState({slowedReverb:Math.max(0,Math.min(1,o))})},toggleMute(){this.setState({audioMuted:!Te.audioMuted})},toggleBestiary(o){this.setState({bestiaryOpen:o??!Te.bestiaryOpen})},setSmilerIntensity(o){const e=Math.max(0,Math.min(1,o));Math.abs(e-Te.smilerIntensity)>.015||e===0?this.setState({smilerIntensity:e}):Jt.smilerIntensity=e},triggerWatchingEyeFlash(){this.setState({watchingEyeFlash:!0}),Jt.glitchBurst=1,this.pushLog("Anomalía de pestaña detectada: ojo observador en retorno."),window.setTimeout(()=>{this.setState({watchingEyeFlash:!1})},1150)},setExportAspect(o){this.setState({exportAspect:o})},setCurrentSubtitle(o){this.setState({currentSubtitle:o})},setPortalHint(o){Te.portalHint!==o&&this.setState({portalHint:o})},tickSessionSecond(){const o=Te.sessionSeconds+1;Te={...Te,sessionSeconds:o},o===90&&this.pushLog("Umbral temporal de 90s superado. Corrupción ambiental en aumento."),Bd()},syncAnomalyFactorFromLoop(o){const e=Math.max(0,Math.min(1,o));Jt.anomalyFactor=e,yp(e),Math.abs(e-Te.anomalyFactor)>.025&&(Te={...Te,anomalyFactor:e},Bd())}};xp(Te);yp(Te.anomalyFactor);function be(o){return on.useSyncExternalStore(e=>Yt.subscribe(e),()=>o(Yt.getState()))}function $1({entityId:o,unlocked:e}){const i=on.useRef(null);return on.useEffect(()=>{const s=i.current;if(!s)return;const l=s.getContext("2d");if(!l)return;let c=0;const d=s.width,h=s.height,p=m=>{c=requestAnimationFrame(p);const v=m*.001;if(l.fillStyle="#090617",l.fillRect(0,0,d,h),o==="observer"){const g=Math.sin(v*1.4)*14,_=Math.cos(v*.9)*7;l.fillStyle="#1d1230",l.beginPath(),l.ellipse(d/2,h+6,42,34,0,Math.PI,0),l.fill(),l.fillStyle="#E8F1F2",l.beginPath(),l.arc(d/2,h*.44,26,0,Math.PI*2),l.fill(),l.fillStyle="#00F0FF",l.beginPath(),l.arc(d/2+g*.45,h*.44+_*.45,11,0,Math.PI*2),l.fill(),l.fillStyle="#090617",l.beginPath(),l.arc(d/2+g*.55,h*.44+_*.55,5+Math.sin(v*3)*1.5,0,Math.PI*2),l.fill()}else if(o==="crt_head"){l.fillStyle="#1b112c",l.fillRect(d/2-22,h*.72,44,34),l.fillStyle="#2d1e3e",l.fillRect(d/2-36,16,72,54);for(let g=0;g<140;g++){const _=d/2-30+Math.random()*60,S=22+Math.random()*42;l.fillStyle=Math.random()>.5?"#00F0FF":"#E8F1F2",l.fillRect(_,S,2,2)}l.fillStyle="#FF003C",l.font='bold 9px "Courier New", monospace',l.textAlign="center",l.fillText(Math.sin(v*2)>0?"03:14":"NO MIRES",d/2,46)}else if(o==="winged_eyes"){const g=h*.5+Math.sin(v*2.4)*6,_=Math.sin(v*6.5)*12;l.strokeStyle="#FFFCE8",l.fillStyle="rgba(255, 252, 232, 0.85)",l.lineWidth=1.4;for(const S of[-1,1])l.beginPath(),l.moveTo(d/2+S*12,g),l.quadraticCurveTo(d/2+S*42,g-22+_,d/2+S*64,g-6+_),l.quadraticCurveTo(d/2+S*40,g+12,d/2+S*12,g+5),l.closePath(),l.fill(),l.stroke();l.fillStyle="#E8F1F2",l.beginPath(),l.arc(d/2,g,13,0,Math.PI*2),l.fill(),l.fillStyle="#7DF9FF",l.beginPath(),l.arc(d/2,g,6,0,Math.PI*2),l.fill(),l.fillStyle="#090617",l.beginPath(),l.arc(d/2,g,2.5,0,Math.PI*2),l.fill()}else if(o==="seraph"){const g=d/2,_=h/2;l.save(),l.translate(g,_);for(let S=0;S<6;S++){const E=v*.6+S/6*Math.PI*2;l.save(),l.rotate(E),l.fillStyle="rgba(255, 252, 232, 0.8)",l.strokeStyle="#ff2df0",l.lineWidth=1.1,l.beginPath(),l.ellipse(28,0,18,6,0,0,Math.PI*2),l.fill(),l.stroke(),l.restore()}l.strokeStyle="#7DF9FF",l.lineWidth=1.6,l.beginPath(),l.arc(0,0,20,0,Math.PI*2),l.stroke(),l.fillStyle="#E8F1F2",l.beginPath(),l.arc(0,0,11,0,Math.PI*2),l.fill(),l.fillStyle="#ff2df0",l.beginPath(),l.arc(0,0,5.5,0,Math.PI*2),l.fill(),l.fillStyle="#090617",l.beginPath(),l.arc(0,0,2.5,0,Math.PI*2),l.fill(),l.restore()}else{const g=.65+Math.sin(v*2.5)*.35;l.save(),l.globalAlpha=g,l.shadowColor="#00F0FF",l.shadowBlur=12,l.fillStyle="#E8F1F2",l.beginPath(),l.ellipse(d/2-18,h*.38,6,9,0,0,Math.PI*2),l.ellipse(d/2+18,h*.38,6,9,0,0,Math.PI*2),l.fill(),l.strokeStyle="#E8F1F2",l.lineWidth=3,l.beginPath(),l.arc(d/2,h*.52,26,.15*Math.PI,.85*Math.PI),l.stroke(),l.restore()}l.fillStyle="rgba(0, 0, 0, 0.25)";for(let g=0;g<h;g+=3)l.fillRect(0,g,d,1);e||(l.fillStyle="rgba(9, 6, 23, 0.52)",l.fillRect(0,0,d,h))};return c=requestAnimationFrame(p),()=>cancelAnimationFrame(c)},[o,e]),q.jsx("canvas",{ref:i,width:152,height:104,className:"bestiary-preview"})}const Hd=["default","magenta","cyan","golden"];function tE({engineRef:o}){const e=be(m=>m.bestiaryOpen),i=be(m=>m.lucidity),s=be(m=>m.discoveredEntities),l=be(m=>m.unlockedSecrets),c=be(m=>m.lucidSkyTint),d=be(m=>m.anomalyLogs);if(!e)return null;const h=l.length>=_p.length,p=()=>{ji();const m=Hd.indexOf(c),v=Hd[(m+1)%Hd.length];Yt.setLucidSkyTint(v)};return q.jsxs("aside",{className:"bestiary-drawer hud-panel","aria-label":"Bestiario Corrupto",children:[q.jsxs("div",{className:"bestiary-header",children:[q.jsxs("div",{children:[q.jsx("div",{className:"font-vcr",style:{fontSize:11,color:"var(--dream-accent)"},children:"ARCHIVO_CLASIFICADO // 03:14"}),q.jsx("h2",{className:"font-dream",style:{fontSize:24,margin:"2px 0 0 0"},children:"Bestiario Corrupto"})]}),q.jsx("button",{type:"button",onClick:()=>Yt.toggleBestiary(!1),className:"vcr-btn danger",children:"[CERRAR]"})]}),q.jsxs("div",{className:"bestiary-body liminal-scroll",children:[q.jsxs("div",{className:"font-vcr",style:{fontSize:10.5,display:"flex",justifyContent:"space-between",padding:"8px 12px",background:"rgba(0,0,0,0.45)",border:"1px solid var(--dream-border)",gap:8,flexWrap:"wrap"},children:[q.jsxs("span",{children:["LUCIDEZ: ",i,"%"]}),q.jsxs("span",{style:{color:"var(--dream-accent)"},children:["ENTIDADES: ",Object.values(s).filter(m=>m>0).length,"/5"]}),q.jsxs("span",{style:{color:"#F7C6D9"},children:["SECRETOS: ",l.length,"/6"]})]}),h&&q.jsxs("section",{style:{padding:12,background:"linear-gradient(135deg, rgba(255,45,240,0.16), rgba(0,240,255,0.14))",border:"1px solid #00F0FF",display:"flex",flexDirection:"column",gap:8},children:[q.jsx("div",{className:"font-vcr",style:{fontSize:11,color:"#00F0FF",fontWeight:700},children:"MODO SUEÑO LÚCIDO TOTAL DESBLOQUEADO"}),q.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[q.jsx("button",{type:"button",className:"vcr-btn active",onClick:()=>{var m;return(m=o.current)==null?void 0:m.summonSeraphNow()},children:"INVOCAR SERAFÍN"}),q.jsx("button",{type:"button",className:"vcr-btn",onClick:()=>{um(),Yt.triggerWebcore98(!0),Yt.toggleBestiary(!1)},children:"CASCADA WIN98"}),q.jsxs("button",{type:"button",className:"vcr-btn",onClick:p,children:["CLIMA: ",c.toUpperCase()]})]})]}),q.jsxs("section",{style:{padding:10,background:"rgba(0,0,0,0.45)",border:"1px solid var(--dream-border)"},children:[q.jsxs("div",{className:"font-vcr",style:{fontSize:11,color:"#00F0FF",marginBottom:8},children:["SECRETOS DESCUBIERTOS: ",l.length," / 6"]}),q.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:_p.map(m=>{const v=l.includes(m.id);return q.jsxs("div",{style:{padding:"6px 8px",background:"rgba(9,6,23,0.72)",borderLeft:`2px solid ${v?"#8EE4AF":"#FF4D6D"}`,fontSize:11},children:[q.jsxs("div",{className:"font-vcr",style:{fontSize:10,color:v?"#8EE4AF":"#F7C6D9"},children:[m.code," // ",v?m.title:"[BLOQUEADO]"]}),q.jsx("div",{style:{fontSize:11,opacity:.8,marginTop:2},children:v?m.unlockedDesc:`Pista: ${m.hint}`})]},m.id)})})]}),j1.map(m=>{const v=s[m.id]??0,g=i>=m.requiredLucidity;return q.jsxs("article",{className:"bestiary-card",children:[q.jsxs("div",{className:"bestiary-card-top",children:[q.jsx($1,{entityId:m.id,unlocked:g}),q.jsxs("div",{style:{flex:1,minWidth:0},children:[q.jsxs("div",{className:"font-vcr",style:{display:"flex",justifyContent:"space-between",fontSize:10,gap:6},children:[q.jsx("span",{style:{color:"var(--dream-accent)"},children:m.code}),q.jsxs("span",{style:{color:"var(--dream-danger)"},children:["AVISTAMIENTOS: ",v]})]}),q.jsx("h3",{className:"font-dream",style:{fontSize:19,margin:"4px 0 2px 0"},children:m.name}),q.jsx("p",{className:"font-vcr",style:{fontSize:10,opacity:.72,margin:0},children:m.classification}),q.jsx("div",{className:"font-vcr",style:{fontSize:10,marginTop:8},children:g?q.jsx("span",{style:{color:"#8EE4AF"},children:"EXPEDIENTE DESCLASIFICADO"}):q.jsxs("span",{style:{color:"#F7C6D9"},children:["REQUIERE LUCIDEZ ",m.requiredLucidity,"%"]})})]})]}),q.jsx("p",{style:{fontSize:12,lineHeight:1.5,margin:0,opacity:.92},children:m.summary}),q.jsx("p",{style:{fontSize:11,lineHeight:1.45,margin:0,opacity:.78,borderLeft:"2px solid var(--dream-accent)",paddingLeft:10},children:m.behavior}),q.jsx("div",{className:"font-vcr",style:{padding:"8px 10px",fontSize:10.5,lineHeight:1.45,background:"rgba(0,0,0,0.62)",border:"1px dashed var(--dream-danger)"},children:g?q.jsx("span",{children:m.classifiedNote}):q.jsxs("span",{style:{color:"var(--dream-danger)"},children:["[DATOS CORRUPTOS // DISUELVE OJOS ALADOS PARA ELEVAR LUCIDEZ A"," ",m.requiredLucidity,"%]"]})})]},m.id)}),q.jsxs("section",{style:{paddingTop:10,borderTop:"1px solid var(--dream-border)"},children:[q.jsx("h3",{className:"font-vcr",style:{fontSize:11,color:"var(--dream-accent)",margin:"0 0 8px 0"},children:"BITÁCORA DE ANOMALÍAS EN VIVO"}),q.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:d.map(m=>q.jsxs("div",{className:"font-vcr",style:{fontSize:10,lineHeight:1.4,padding:"6px 8px",background:"rgba(0,0,0,0.55)",borderLeft:"2px solid var(--dream-danger)"},children:[q.jsxs("span",{style:{color:"var(--dream-accent)",marginRight:6},children:["[",m.timestamp,"]"]}),q.jsx("span",{children:m.message})]},m.id))})]})]})]})}function eE(){return be(e=>e.bsodActive)?q.jsxs("div",{className:"bsod-overlay",role:"alert",children:[q.jsx("div",{style:{background:"#e8f1f2",color:"#041484",padding:"4px 16px",fontWeight:700,fontSize:14,marginBottom:24},children:"LUCID_OS // EXCEPCIÓN CRÍTICA"}),q.jsx("p",{style:{maxWidth:640,fontSize:18,lineHeight:1.7,margin:0},children:"ERROR 03:14 — NO SE ENCONTRÓ LA SALIDA. SIGUES AQUÍ."}),q.jsxs("p",{style:{maxWidth:640,fontSize:13,opacity:.85,marginTop:18,lineHeight:1.6},children:["Se intentó abortar el sueño desde memoria volátil. El archivo liminal ha bloqueado el retorno.",q.jsx("br",{}),"Restaurando grabación VHS..."]})]}):null}function nE(){const o=be(c=>c.entered),e=be(c=>c.visitCount),[i,s]=on.useState(!1);if(o&&!i)return null;const l=()=>{const c=Yt.getState();Ue.unlock(c.activeSoundscape,c.slowedReverb),s(!0),Yt.enterDream(),window.setTimeout(()=>s(!1),820)};return q.jsxs("div",{className:"entry-veil",style:{opacity:i?0:1,pointerEvents:i?"none":"auto"},children:[q.jsxs("svg",{width:"136",height:"84",viewBox:"0 0 136 84",style:{filter:"drop-shadow(0 0 18px rgba(125, 249, 255, 0.55))"},children:[q.jsx("path",{d:"M8 42 Q68 -10 128 42 Q68 94 8 42 Z",fill:"rgba(9, 6, 23, 0.85)",stroke:"#7DF9FF",strokeWidth:"2.2"}),q.jsx("circle",{cx:"68",cy:"42",r:"19",fill:"#B8B8FF",stroke:"#F7C6D9",strokeWidth:"2"}),q.jsx("circle",{cx:"68",cy:"42",r:"8",fill:"#090617"}),q.jsx("circle",{cx:"63",cy:"37",r:"3",fill:"#FFFCE8"})]}),q.jsx("p",{className:"font-vcr",style:{fontSize:11,color:"#7DF9FF",marginTop:18},children:"ARCHIVO_LIMINAL // CINTA 03:14:99"}),q.jsx("h1",{className:"font-dream",style:{fontSize:"clamp(28px, 4.5vw, 48px)",margin:"8px 0"},children:"LUCID_03:14 // ARCHIVO LIMINAL"}),q.jsx("p",{className:"font-dream",style:{maxWidth:520,fontSize:17,lineHeight:1.55,opacity:.88,margin:"8px 0 0 0"},children:e>=2?`Memoria detectada: regresaste por ${e}ª vez. Las habitaciones aún recuerdan tu sombra.`:"Arrastra para mirar alrededor. Atraviesa las puertas flotantes y escucha la cinta magnética de 1999."}),q.jsx("button",{type:"button",className:"entry-veil-btn",onClick:l,children:"CERRAR LOS OJOS / ENTRAR"}),q.jsx("p",{className:"font-vcr",style:{fontSize:10,opacity:.55,marginTop:18},children:"AUDIO GENERATIVO WEB AUDIO API // CERO ACTIVOS EXTERNOS"})]})}function iE(o,e,i,s){o.save(),o.globalAlpha=Math.min(.95,s);const l=e*.84,c=i*.62,d=Math.min(e,i)*.0022;o.shadowColor="#00F0FF",o.shadowBlur=24,o.fillStyle="#E8F1F2";for(const h of[-38,38])o.beginPath(),o.ellipse(l+h*d,c-28*d,12*d,18*d,0,0,Math.PI*2),o.fill();o.strokeStyle="#E8F1F2",o.lineWidth=6*d,o.beginPath(),o.arc(l,c+12*d,56*d,.15*Math.PI,.85*Math.PI),o.stroke(),o.restore()}function aE(o,e){const i=Yt.getState(),s=o.captureFrame(),l=e==="4:5"?1080:1920,c=e==="4:5"?1350:1080,d=document.createElement("canvas");d.width=l,d.height=c;const h=d.getContext("2d");if(!h)return;const p=s.width/Math.max(1,s.height),m=l/c;let v=0,g=0,_=s.width,S=s.height;p>m?(_=s.height*m,v=(s.width-_)*.5):(S=s.width/m,g=(s.height-S)*.5),h.drawImage(s,v,g,_,S,0,0,l,c),i.smilerIntensity>.1&&iE(h,l,c,i.smilerIntensity),h.fillStyle="rgba(0, 0, 0, 0.14)";for(let B=0;B<c;B+=4)h.fillRect(0,B,l,1);const E=h.createLinearGradient(0,c*.65,0,c);E.addColorStop(0,"rgba(9, 6, 23, 0)"),E.addColorStop(1,"rgba(9, 6, 23, 0.78)"),h.fillStyle=E,h.fillRect(0,c*.65,l,c*.35);const T=Math.round(l*.045),M=Math.round(l*.035);h.strokeStyle="rgba(232, 241, 242, 0.72)",h.lineWidth=3;const x=[[T,T,1,1],[l-T,T,-1,1],[T,c-T,1,-1],[l-T,c-T,-1,-1]];for(const[B,et,it,mt]of x)h.beginPath(),h.moveTo(B+M*it,et),h.lineTo(B,et),h.lineTo(B,et+M*mt),h.stroke();const D=Math.round(l*.024);h.font=`bold ${D}px "Courier New", monospace`,h.fillStyle="#E8F1F2",h.textAlign="left",h.shadowColor="rgba(0, 240, 255, 0.75)",h.shadowBlur=8,h.fillText("PLAY > 03:14:99",T+16,T+D+12),h.font=`${Math.round(D*.78)}px "Courier New", monospace`,h.fillStyle="#7DF9FF",h.fillText(`${fm[i.currentScene]}  //  LUCIDEZ ${i.lucidity}%`,T+16,T+D*2.1+12),h.textAlign="right",h.fillStyle=i.anomalyFactor>.5?"#FF003C":"#FFFCE8",h.fillText(`REC ●  ANOMALÍA ${Math.round(i.anomalyFactor*100)}%`,l-T-16,T+D+12);const L=i.currentSubtitle||Xu[Math.floor(Math.random()*Xu.length)];h.textAlign="center";const C=Math.round(l*.036);h.font=`italic ${C}px "Times New Roman", Georgia, serif`,h.shadowColor=i.anomalyFactor>.5?"#FF003C":"#F7C6D9",h.shadowBlur=22,h.fillStyle="#FFFCE8";const H=l*.82,I=L.split(" "),U=[];let z="";for(const B of I){const et=z?`${z} ${B}`:B;h.measureText(et).width>H?(U.push(z),z=B):z=et}z&&U.push(z);const N=C*1.28,w=c-T-36-(U.length-1)*N;U.forEach((B,et)=>{h.fillText(B,l/2,w+et*N)}),H1(),d.toBlob(B=>{if(!B)return;const et=URL.createObjectURL(B),it=document.createElement("a");it.href=et,it.download=`LUCID_0314_${i.currentScene}_${e.replace(":","x")}.png`,document.body.appendChild(it),it.click(),it.remove(),window.setTimeout(()=>URL.revokeObjectURL(et),1500),Yt.pushLog(`Captura Dreamcore exportada (${e}).`)},"image/png")}const sE=[{id:"pradera1999",label:"PRADERA 1999"},{id:"poolrooms",label:"ECO POOLROOMS"},{id:"estatica314",label:"ESTÁTICA 3:14"},{id:"arcade1998",label:"ARCADE UV 1998"}];function rE(){const o=be(h=>h.activeSoundscape),e=be(h=>h.slowedReverb),i=be(h=>h.audioMuted),s=h=>{ji(),Yt.setSoundscape(h),Ue.setSoundscape(h)},l=h=>{Yt.setSlowedReverb(h),Ue.setSlowedReverb(h)},c=()=>{ji();const h=!i;Yt.toggleMute(),Ue.setMuted(h)},d=`${(3.2+e*3.8).toFixed(2)}s`;return q.jsxs("div",{className:"hud-panel hud-interactive",style:{padding:"9px 12px",display:"flex",flexDirection:"column",gap:7,minWidth:278},children:[q.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10},children:[q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[q.jsxs("svg",{width:"42",height:"20",viewBox:"0 0 42 20","aria-hidden":"true",children:[q.jsx("rect",{x:"1",y:"1",width:"40",height:"18",rx:"2",fill:"rgba(9,6,23,0.85)",stroke:"var(--dream-border)"}),q.jsxs("g",{className:"reel-spin",style:{animationDuration:d,animationPlayState:i?"paused":"running",transformOrigin:"12px 10px"},children:[q.jsx("circle",{cx:"12",cy:"10",r:"5",fill:"none",stroke:"var(--dream-accent)",strokeWidth:"1.4"}),q.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"15",stroke:"var(--dream-accent)",strokeWidth:"1"}),q.jsx("line",{x1:"7",y1:"10",x2:"17",y2:"10",stroke:"var(--dream-accent)",strokeWidth:"1"})]}),q.jsxs("g",{className:"reel-spin",style:{animationDuration:d,animationPlayState:i?"paused":"running",transformOrigin:"30px 10px"},children:[q.jsx("circle",{cx:"30",cy:"10",r:"5",fill:"none",stroke:"var(--dream-accent)",strokeWidth:"1.4"}),q.jsx("line",{x1:"30",y1:"5",x2:"30",y2:"15",stroke:"var(--dream-accent)",strokeWidth:"1"}),q.jsx("line",{x1:"25",y1:"10",x2:"35",y2:"10",stroke:"var(--dream-accent)",strokeWidth:"1"})]})]}),q.jsx("span",{className:"font-vcr",style:{fontSize:10,color:"var(--dream-accent)"},children:"CASETE_DECK"})]}),q.jsxs("button",{type:"button",className:`vcr-btn ${i?"danger":""}`,style:{padding:"3px 7px",fontSize:10},onClick:c,"aria-label":i?"Activar audio":"Silenciar audio",children:[q.jsxs("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[q.jsx("path",{d:"M2 6H5L9 2.5V13.5L5 10H2V6Z",fill:"currentColor"}),i?q.jsx("path",{d:"M11 5L15 11M15 5L11 11",stroke:"currentColor",strokeWidth:"1.6"}):q.jsx("path",{d:"M11.5 4.8C12.8 6 12.8 10 11.5 11.2M13.5 3C15.5 5.2 15.5 10.8 13.5 13",stroke:"currentColor",strokeWidth:"1.4"})]}),i?"MUTE":"ON"]})]}),q.jsx("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:sE.map(h=>q.jsx("button",{type:"button",className:`vcr-btn ${o===h.id?"active":""}`,style:{padding:"4px 7px",fontSize:9.5},onClick:()=>s(h.id),children:h.label},h.id))}),q.jsxs("label",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[q.jsxs("span",{className:"font-vcr",style:{fontSize:9.5,opacity:.85,whiteSpace:"nowrap"},children:["SLOWED + REVERB (",Math.round(e*100),"%)"]}),q.jsx("input",{type:"range",min:0,max:1,step:.01,value:e,onChange:h=>l(parseFloat(h.target.value)),className:"vcr-slider",style:{width:108}})]})]})}const oE=[{id:"meadow",short:"PRADERA 1999"},{id:"poolrooms",short:"NIVEL 37"},{id:"hallway",short:"PASILLO"},{id:"arcade",short:"ARCADE UV"}];function lE({engineRef:o}){const e=be(U=>U.entered),i=be(U=>U.currentScene),s=be(U=>U.isAnomalyMode),l=be(U=>U.anomalyFactor),c=be(U=>U.vhsManualIntensity),d=be(U=>U.lucidity),h=be(U=>U.visitCount),p=be(U=>U.hallwayVisitCount),m=be(U=>U.discoveredEntities),v=be(U=>U.unlockedSecrets),g=be(U=>U.controlsOpen),_=be(U=>U.cinemaMode),S=be(U=>U.bedPromptOpen),E=be(U=>U.exportAspect),T=be(U=>U.portalHint),[M,x]=on.useState(99);if(on.useEffect(()=>{const U=window.setInterval(()=>{x(z=>(z+1)%100)},180);return()=>window.clearInterval(U)},[]),!e)return null;const D=Math.max(12,Math.round(92-l*64)),L=Object.values(m).filter(U=>U>0).length,C=l>.72&&M%7===0?"??":String(M).padStart(2,"0"),H=U=>{var z;U!==i&&(vp(),Yt.switchScene(U),(z=o.current)==null||z.syncScene(U))},I=()=>{o.current&&aE(o.current,E)};return q.jsxs(q.Fragment,{children:[q.jsx("div",{className:"hud-corner-bracket hud-corner-tl"}),q.jsx("div",{className:"hud-corner-bracket hud-corner-tr"}),q.jsx("div",{className:"hud-corner-bracket hud-corner-bl"}),q.jsx("div",{className:"hud-corner-bracket hud-corner-br"}),!_&&T&&q.jsx("div",{className:"portal-hint",children:T}),S&&q.jsxs("div",{className:"hud-panel hud-interactive bed-prompt",children:[q.jsx("p",{className:"font-dream",style:{fontSize:22,margin:"0 0 14px 0"},children:"¿Acostarse un momento?"}),q.jsxs("div",{style:{display:"flex",gap:10,justifyContent:"center"},children:[q.jsx("button",{type:"button",className:"vcr-btn active",onClick:()=>{var U;return(U=o.current)==null?void 0:U.triggerBedSleepSequence()},children:"SÍ, CERRAR LOS OJOS"}),q.jsx("button",{type:"button",className:"vcr-btn",onClick:()=>Yt.setBedPromptOpen(!1),children:"AÚN NO"})]})]}),q.jsxs("div",{className:"hud-overlay",children:[q.jsxs("div",{className:"hud-top-row",children:[q.jsxs("div",{children:[q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[q.jsxs("span",{className:"vcr-floating-text",style:{fontSize:16,fontWeight:700,color:"#FFFCE8"},children:["PLAY ► 03:14:",C]}),q.jsxs("span",{className:"vcr-floating-text vcr-blink",style:{fontSize:11.5,color:"#ff4d6d",display:"inline-flex",alignItems:"center",gap:5},children:[q.jsx("svg",{width:"8",height:"8",viewBox:"0 0 8 8","aria-hidden":"true",children:q.jsx("circle",{cx:"4",cy:"4",r:"4",fill:"currentColor"})}),"REC"]})]}),!_&&q.jsxs("div",{className:"vcr-floating-text",style:{fontSize:11,color:"#7DF9FF",marginTop:3},children:[fm[i]," // VISITA #",h,i==="hallway"?` (CICLO ${p})`:""]})]}),q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[!_&&q.jsxs(q.Fragment,{children:[q.jsxs("span",{className:"vcr-floating-text",style:{fontSize:11.5,color:"#FFFCE8"},children:["LUCIDEZ ",d,"%"]}),q.jsxs("span",{className:"vcr-floating-text",style:{fontSize:11.5,color:l>.5?"#ff6b8b":"#FFFCE8"},children:["ANOMALÍA ",Math.round(l*100),"%"]}),q.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[q.jsxs("svg",{width:"26",height:"13",viewBox:"0 0 28 14","aria-label":`Batería ${D}%`,children:[q.jsx("rect",{x:"1",y:"1",width:"23",height:"12",rx:"1.5",fill:"none",stroke:"#FFFCE8",strokeWidth:"1.4"}),q.jsx("rect",{x:"24",y:"4",width:"3",height:"6",fill:"#FFFCE8"}),q.jsx("rect",{x:"3",y:"3",width:Math.max(2,19*D/100),height:"8",fill:D<35?"#FF003C":"#7DF9FF"})]}),q.jsxs("span",{className:"vcr-floating-text",style:{fontSize:10.5},children:[D,"%"]})]})]}),q.jsx("button",{type:"button",className:"vcr-btn hud-interactive",style:{padding:"4px 7px",background:"rgba(9, 6, 23, 0.42)",borderColor:_?"#00F0FF":"rgba(255, 252, 232, 0.35)"},onClick:()=>Yt.toggleCinemaMode(),title:"Modo Cine (Tecla H)","aria-label":"Alternar Modo Cine",children:q.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[q.jsx("path",{d:"M1 8C3 4.5 5.5 3 8 3C10.5 3 13 4.5 15 8C13 11.5 10.5 13 8 13C5.5 13 3 11.5 1 8Z",stroke:"currentColor",strokeWidth:"1.3"}),q.jsx("circle",{cx:"8",cy:"8",r:"2.2",fill:"currentColor"})]})})]})]}),!_&&q.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[g&&q.jsxs("div",{className:"hud-panel hud-interactive",style:{alignSelf:"flex-start",padding:"12px",display:"flex",flexDirection:"column",gap:10,maxWidth:340},children:[q.jsx(rE,{}),q.jsx("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:oE.map(U=>q.jsx("button",{type:"button",className:`vcr-btn ${i===U.id?"active":""}`,style:{padding:"4px 8px",fontSize:10},onClick:()=>H(U.id),children:U.short},U.id))}),q.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10},children:[q.jsx("button",{type:"button",className:`vcr-btn ${s?"danger":"active"}`,style:{padding:"4px 8px",fontSize:10},onClick:()=>{ji(),Yt.toggleAnomalyMode()},children:s?"MODO: 3:14 AM":"MODO: DÍA PASTEL"}),q.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6},children:[q.jsxs("span",{className:"font-vcr",style:{fontSize:9.5,opacity:.85},children:["VHS ",Math.round(c*100),"%"]}),q.jsx("input",{type:"range",min:0,max:1,step:.01,value:c,onChange:U=>Yt.setVhsManualIntensity(parseFloat(U.target.value)),className:"vcr-slider",style:{width:80}})]})]})]}),q.jsxs("div",{className:"hud-bottom-row",children:[q.jsx("div",{className:"hud-interactive",style:{display:"flex",gap:8},children:q.jsx("button",{type:"button",className:`vcr-btn ${g?"active":""}`,onClick:()=>{ji(),Yt.toggleControls()},children:"[ CONTROLES ]"})}),q.jsxs("div",{className:"hud-interactive",style:{display:"flex",gap:8,alignItems:"center"},children:[q.jsxs("button",{type:"button",className:"vcr-btn",onClick:()=>{ji(),Yt.toggleBestiary(!0)},children:["[ BESTIARIO ",L,"/5 · ",v.length,"/6 ]"]}),q.jsx("button",{type:"button",className:"vcr-btn",style:{padding:"6px 8px",fontSize:10},onClick:()=>{ji(),Yt.setExportAspect(E==="4:5"?"16:9":"4:5")},title:"Cambiar relación de aspecto",children:E}),q.jsxs("button",{type:"button",className:"vcr-btn active",onClick:I,children:[q.jsxs("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[q.jsx("rect",{x:"1.5",y:"3.5",width:"13",height:"10",stroke:"currentColor",strokeWidth:"1.4"}),q.jsx("circle",{cx:"8",cy:"8.5",r:"2.6",stroke:"currentColor",strokeWidth:"1.4"}),q.jsx("rect",{x:"5",y:"1.5",width:"6",height:"2",fill:"currentColor"})]}),"[ CAPTURAR PNG ]"]})]})]})]})]})]})}function cE(){const o=be(e=>e.secretToast);return o?q.jsxs("div",{className:"secret-toast",role:"status",children:[q.jsxs("div",{className:"font-vcr",style:{fontSize:10.5,color:"#00F0FF"},children:["[ SECRETO DESBLOQUEADO // ",o.count,"/6 ]"]}),q.jsx("div",{className:"font-dream",style:{fontSize:18,color:"#FFFCE8",marginTop:2},children:o.title})]}):null}function uE(){const o=on.useRef(null),e=be(d=>d.smilerIntensity),i=on.useRef(e),s=on.useRef(0),l=on.useRef(0),c=on.useRef("mid-right");return on.useEffect(()=>{if(l.current>.08&&e===0&&(s.current=1),l.current===0&&e>0){const d=["mid-left","mid-right","top-left","top-right"];c.current=d[Math.floor(Math.random()*d.length)]}l.current=e,i.current=e},[e]),on.useEffect(()=>{const d=o.current;if(!d)return;const h=d.getContext("2d");if(!h)return;let p=0;const m=()=>{d.width=window.innerWidth,d.height=window.innerHeight};m(),window.addEventListener("resize",m);const v=g=>{p=requestAnimationFrame(v);const _=d.width,S=d.height;h.clearRect(0,0,_,S);const E=i.current;if(s.current>.01?s.current*=.84:s.current=0,E<=.01&&s.current<=.01)return;const T=g*.001,M=Math.max(E,s.current),x=c.current;let D=_*.92,L=S*.48;x==="mid-left"?(D=_*(-.02+E*.1),L=S*.48):x==="mid-right"?(D=_*(1.02-E*.1),L=S*.48):x==="top-left"?(D=_*(.04+E*.08),L=S*.24):(D=_*(.96-E*.08),L=S*.24),s.current>.05&&(D+=(Math.random()-.5)*90*s.current,L+=(Math.random()-.5)*60*s.current);const C=h.createRadialGradient(D,L,15,D,L,220);C.addColorStop(0,`rgba(0, 0, 0, ${.92*M})`),C.addColorStop(.55,`rgba(9, 6, 23, ${.58*M})`),C.addColorStop(1,"rgba(0, 0, 0, 0)"),h.fillStyle=C,h.fillRect(0,0,_,S),h.save(),h.translate(D,L),h.scale(.86,.86),h.globalAlpha=Math.min(1,M*1.15),h.shadowColor=s.current>.1?"#FF003C":"#00F0FF",h.shadowBlur=22;const H=Math.sin(T*24)*1.6,I=Math.cos(T*19)*1.2;for(const U of[-40,40])h.fillStyle="#E8F1F2",h.beginPath(),h.ellipse(U+H,-30+I,13,19,0,0,Math.PI*2),h.fill(),h.fillStyle="#090617",h.beginPath(),h.arc(U+H*1.5,-30+I*1.5,3,0,Math.PI*2),h.fill();h.strokeStyle="#E8F1F2",h.lineWidth=5,h.beginPath(),h.arc(0,8,60,.12*Math.PI,.88*Math.PI),h.stroke(),h.fillStyle="#E8F1F2";for(let U=-4;U<=4;U++){const z=Math.PI*.5+U*.18,N=Math.cos(z)*60,w=8+Math.sin(z)*60;h.fillRect(N-2.5,w-6,5,12)}h.restore()};return p=requestAnimationFrame(v),()=>{cancelAnimationFrame(p),window.removeEventListener("resize",m)}},[]),q.jsx("canvas",{ref:o,className:"smiler-canvas","aria-hidden":"true"})}function fE(){const o=be(h=>h.entered),e=be(h=>h.bestiaryOpen),i=be(h=>h.cinemaMode),s=be(h=>h.currentScene),l=be(h=>h.currentSubtitle),[c,d]=on.useState(!1);return on.useEffect(()=>{if(!o)return;let h;const p=()=>{const g=Xu[Math.floor(Math.random()*Xu.length)];Yt.setCurrentSubtitle(g),d(!0),window.clearTimeout(h),h=window.setTimeout(()=>{d(!1)},6400)},m=window.setTimeout(p,1600),v=window.setInterval(p,13e3);return()=>{window.clearTimeout(m),window.clearTimeout(h),window.clearInterval(v)}},[o,s]),!o||e||i?null:q.jsx("div",{className:"surreal-subtitles",style:{opacity:c?1:0},"aria-live":"polite",children:q.jsxs("p",{className:"font-dream",style:{fontSize:"clamp(17px, 2.2vw, 24px)",margin:0,lineHeight:1.4},children:["“",l,"”"]})})}function hE(){return be(e=>e.watchingEyeFlash)?q.jsxs("div",{className:"watching-eye-flash","aria-hidden":"true",children:[q.jsxs("svg",{width:"320",height:"190",viewBox:"0 0 320 190",style:{filter:"drop-shadow(0 0 28px rgba(255, 0, 60, 0.85))"},children:[q.jsx("path",{d:"M16 95 Q160 -20 304 95 Q160 210 16 95 Z",fill:"#E8F1F2",stroke:"#FF003C",strokeWidth:"4"}),q.jsx("circle",{cx:"160",cy:"95",r:"46",fill:"#00F0FF",stroke:"#090617",strokeWidth:"6"}),q.jsx("circle",{cx:"160",cy:"95",r:"21",fill:"#000000"}),q.jsx("ellipse",{cx:"144",cy:"80",rx:"9",ry:"5",fill:"#FFFFFF",opacity:"0.9"})]}),q.jsx("p",{className:"font-dream",style:{fontSize:28,color:"#FF003C",marginTop:18},children:"¿Por qué me dejaste solo?"})]}):null}const j_=[{id:"w1",title:"LUCID_98 // Sistema",message:"Attention: ¿Realmente estás despierto?",x:90,y:95,kind:"alert"},{id:"w2",title:"memoria_volatil.dll",message:"I feel sick. La habitación de 1999 no tiene puerta trasera.",x:210,y:165,kind:"error"},{id:"w3",title:"Archivo_0314.exe",message:"El ojo en el pasillo recuerda el color de tu habitación.",x:340,y:115,kind:"alert"},{id:"w4",title:"Inicio — Windows 98",message:"Programas > Sueños > No_Mires_Atrás.lnk",x:140,y:265,kind:"start"},{id:"w5",title:"Advertencia CRT",message:"Cierra todas las ventanas para estabilizar la realidad.",x:420,y:225,kind:"error"}];function dE({color:o}){return q.jsxs("svg",{width:"26",height:"26",viewBox:"0 0 28 28","aria-hidden":"true",children:[q.jsx("circle",{cx:"14",cy:"14",r:"12",fill:"none",stroke:o,strokeWidth:"2.2"}),q.jsx("circle",{cx:"9.5",cy:"10.5",r:"1.8",fill:o}),q.jsx("circle",{cx:"18.5",cy:"10.5",r:"1.8",fill:o}),q.jsx("path",{d:"M8.5 16.5 Q14 21.5 19.5 16.5",fill:"none",stroke:o,strokeWidth:"2"})]})}function pE(){const o=be(c=>c.webcore98Active),[e,i]=on.useState(j_),s=on.useRef(null);if(on.useEffect(()=>{if(o){const c=Math.max(640,window.innerWidth),d=Math.max(480,window.innerHeight);i(j_.map((h,p)=>({...h,x:Math.min(c-320,60+p*72),y:Math.min(d-180,75+p%3*68)})))}},[o]),on.useEffect(()=>{if(!o)return;const c=h=>{if(!s.current)return;const{id:p,offsetX:m,offsetY:v}=s.current;i(g=>g.map(_=>_.id===p?{..._,x:Math.max(8,Math.min(window.innerWidth-260,h.clientX-m)),y:Math.max(8,Math.min(window.innerHeight-120,h.clientY-v))}:_))},d=()=>{s.current=null};return window.addEventListener("pointermove",c),window.addEventListener("pointerup",d),()=>{window.removeEventListener("pointermove",c),window.removeEventListener("pointerup",d)}},[o]),!o)return null;const l=c=>{ji();const d=e.filter(h=>h.id!==c);i(d),d.length===0&&(Yt.triggerWebcore98(!1),Yt.unlockSecret("webcore_98"))};return q.jsx("div",{style:{position:"fixed",inset:0,zIndex:52,pointerEvents:"none"},children:e.map((c,d)=>q.jsxs("div",{className:"win98-window",style:{left:c.x,top:c.y,zIndex:52+d,pointerEvents:"auto"},children:[q.jsxs("div",{className:"win98-titlebar",onPointerDown:h=>{s.current={id:c.id,offsetX:h.clientX-c.x,offsetY:h.clientY-c.y}},children:[q.jsx("span",{children:c.title}),q.jsx("button",{type:"button",className:"win98-close-btn",onClick:()=>l(c.id),"aria-label":"Cerrar ventana",children:"X"})]}),q.jsxs("div",{className:"win98-body",children:[q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[c.kind==="start"?q.jsxs("svg",{width:"26",height:"26",viewBox:"0 0 24 24","aria-hidden":"true",children:[q.jsx("rect",{x:"2",y:"2",width:"9",height:"9",fill:"#ff003c"}),q.jsx("rect",{x:"13",y:"2",width:"9",height:"9",fill:"#39ff14"}),q.jsx("rect",{x:"2",y:"13",width:"9",height:"9",fill:"#00d4ff"}),q.jsx("rect",{x:"13",y:"13",width:"9",height:"9",fill:"#ffe600"})]}):q.jsx(dE,{color:c.kind==="error"?"#ff003c":"#000080"}),q.jsx("span",{children:c.message})]}),q.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:10},children:q.jsx("button",{type:"button",className:"win98-btn",onClick:()=>l(c.id),children:"ACEPTAR"})})]})]},c.id))})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hm="172",mE=0,Z_=1,gE=2,ix=1,vE=2,za=3,Rs=0,oi=1,xn=2,Va=0,xo=1,Wu=2,Q_=3,K_=4,_E=5,ur=100,yE=101,xE=102,SE=103,ME=104,EE=200,TE=201,bE=202,AE=203,Mp=204,Ep=205,wE=206,CE=207,RE=208,DE=209,UE=210,NE=211,LE=212,OE=213,PE=214,Tp=0,bp=1,Ap=2,Eo=3,wp=4,Cp=5,Rp=6,Dp=7,ax=0,FE=1,IE=2,Cs=0,zE=1,BE=2,HE=3,sx=4,VE=5,GE=6,kE=7,rx=300,To=301,bo=302,Up=303,Np=304,$u=306,Ii=1e3,hr=1001,Lp=1002,Fi=1003,XE=1004,pu=1005,ha=1006,Vd=1007,dr=1008,Xa=1009,ox=1010,lx=1011,zl=1012,dm=1013,mr=1014,Ba=1015,Ga=1016,pm=1017,mm=1018,Ao=1020,cx=35902,ux=1021,fx=1022,Zi=1023,hx=1024,dx=1025,So=1026,wo=1027,px=1028,gm=1029,mx=1030,vm=1031,_m=1033,Iu=33776,zu=33777,Bu=33778,Hu=33779,Op=35840,Pp=35841,Fp=35842,Ip=35843,zp=36196,Bp=37492,Hp=37496,Vp=37808,Gp=37809,kp=37810,Xp=37811,qp=37812,Wp=37813,Yp=37814,jp=37815,Zp=37816,Qp=37817,Kp=37818,Jp=37819,$p=37820,tm=37821,Vu=36492,em=36494,nm=36495,gx=36283,im=36284,am=36285,sm=36286,qE=3200,WE=3201,vx=0,YE=1,ws="",pn="srgb",Co="srgb-linear",Yu="linear",je="srgb",no=7680,J_=519,jE=512,ZE=513,QE=514,_x=515,KE=516,JE=517,$E=518,tT=519,$_=35044,ty="300 es",Ha=2e3,ju=2001;class Lo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const $n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ey=1234567;const Fl=Math.PI/180,Bl=180/Math.PI;function Oo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return($n[o&255]+$n[o>>8&255]+$n[o>>16&255]+$n[o>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[i&63|128]+$n[i>>8&255]+"-"+$n[i>>16&255]+$n[i>>24&255]+$n[s&255]+$n[s>>8&255]+$n[s>>16&255]+$n[s>>24&255]).toLowerCase()}function De(o,e,i){return Math.max(e,Math.min(i,o))}function ym(o,e){return(o%e+e)%e}function eT(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function nT(o,e,i){return o!==e?(i-o)/(e-o):0}function Il(o,e,i){return(1-i)*o+i*e}function iT(o,e,i,s){return Il(o,e,1-Math.exp(-i*s))}function aT(o,e=1){return e-Math.abs(ym(o,e*2)-e)}function sT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function rT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function oT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function lT(o,e){return o+Math.random()*(e-o)}function cT(o){return o*(.5-Math.random())}function uT(o){o!==void 0&&(ey=o);let e=ey+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fT(o){return o*Fl}function hT(o){return o*Bl}function dT(o){return(o&o-1)===0&&o!==0}function pT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function mT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function gT(o,e,i,s,l){const c=Math.cos,d=Math.sin,h=c(i/2),p=d(i/2),m=c((e+s)/2),v=d((e+s)/2),g=c((e-s)/2),_=d((e-s)/2),S=c((s-e)/2),E=d((s-e)/2);switch(l){case"XYX":o.set(h*v,p*g,p*_,h*m);break;case"YZY":o.set(p*_,h*v,p*g,h*m);break;case"ZXZ":o.set(p*g,p*_,h*v,h*m);break;case"XZX":o.set(h*v,p*E,p*S,h*m);break;case"YXY":o.set(p*S,h*v,p*E,h*m);break;case"ZYZ":o.set(p*E,p*S,h*v,h*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function vo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function si(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const pr={DEG2RAD:Fl,RAD2DEG:Bl,generateUUID:Oo,clamp:De,euclideanModulo:ym,mapLinear:eT,inverseLerp:nT,lerp:Il,damp:iT,pingpong:aT,smoothstep:sT,smootherstep:rT,randInt:oT,randFloat:lT,randFloatSpread:cT,seededRandom:uT,degToRad:fT,radToDeg:hT,isPowerOfTwo:dT,ceilPowerOfTwo:pT,floorPowerOfTwo:mT,setQuaternionFromProperEuler:gT,normalize:si,denormalize:vo};class se{constructor(e=0,i=0){se.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(De(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(De(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,d=this.y-e.y;return this.x=c*s-d*l+e.x,this.y=c*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(e,i,s,l,c,d,h,p,m){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,p,m)}set(e,i,s,l,c,d,h,p,m){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[3],p=s[6],m=s[1],v=s[4],g=s[7],_=s[2],S=s[5],E=s[8],T=l[0],M=l[3],x=l[6],D=l[1],L=l[4],C=l[7],H=l[2],I=l[5],U=l[8];return c[0]=d*T+h*D+p*H,c[3]=d*M+h*L+p*I,c[6]=d*x+h*C+p*U,c[1]=m*T+v*D+g*H,c[4]=m*M+v*L+g*I,c[7]=m*x+v*C+g*U,c[2]=_*T+S*D+E*H,c[5]=_*M+S*L+E*I,c[8]=_*x+S*C+E*U,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],v=e[8];return i*d*v-i*h*m-s*c*v+s*h*p+l*c*m-l*d*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],v=e[8],g=v*d-h*m,_=h*p-v*c,S=m*c-d*p,E=i*g+s*_+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=g*T,e[1]=(l*m-v*s)*T,e[2]=(h*s-l*d)*T,e[3]=_*T,e[4]=(v*i-l*p)*T,e[5]=(l*c-h*i)*T,e[6]=S*T,e[7]=(s*p-m*i)*T,e[8]=(d*i-s*c)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,d,h){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*d+m*h)+d+e,-l*m,l*p,-l*(-m*d+p*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Gd.makeScale(e,i)),this}rotate(e){return this.premultiply(Gd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Gd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gd=new me;function yx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Zu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function vT(){const o=Zu("canvas");return o.style.display="block",o}const ny={};function _o(o){o in ny||(ny[o]=!0,console.warn(o))}function _T(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function yT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const iy=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ay=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ST(){const o={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===je&&(l.r=ka(l.r),l.g=ka(l.g),l.b=ka(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===je&&(l.r=Mo(l.r),l.g=Mo(l.g),l.b=Mo(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ws?Yu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Co]:{primaries:e,whitePoint:s,transfer:Yu,toXYZ:iy,fromXYZ:ay,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:s,transfer:je,toXYZ:iy,fromXYZ:ay,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),o}const ze=ST();function ka(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let io;class MT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{io===void 0&&(io=Zu("canvas")),io.width=e.width,io.height=e.height;const s=io.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=io}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Zu("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=ka(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ka(i[s]/255)*255):i[s]=ka(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ET=0;class xx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ET++}),this.uuid=Oo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(kd(l[d].image)):c.push(kd(l[d]))}else c=kd(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function kd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?MT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let TT=0;class li extends Lo{constructor(e=li.DEFAULT_IMAGE,i=li.DEFAULT_MAPPING,s=hr,l=hr,c=ha,d=dr,h=Zi,p=Xa,m=li.DEFAULT_ANISOTROPY,v=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:TT++}),this.uuid=Oo(),this.name="",this.source=new xx(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case Lp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case Lp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=rx;li.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,i=0,s=0,l=1){Qe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,m=p[0],v=p[4],g=p[8],_=p[1],S=p[5],E=p[9],T=p[2],M=p[6],x=p[10];if(Math.abs(v-_)<.01&&Math.abs(g-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+_)<.1&&Math.abs(g+T)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,C=(S+1)/2,H=(x+1)/2,I=(v+_)/4,U=(g+T)/4,z=(E+M)/4;return L>C&&L>H?L<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(L),l=I/s,c=U/s):C>H?C<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(C),s=I/l,c=z/l):H<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(H),s=U/c,l=z/c),this.set(s,l,c,i),this}let D=Math.sqrt((M-E)*(M-E)+(g-T)*(g-T)+(_-v)*(_-v));return Math.abs(D)<.001&&(D=1),this.x=(M-E)/D,this.y=(g-T)/D,this.z=(_-v)/D,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this.z=De(this.z,e.z,i.z),this.w=De(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this.z=De(this.z,e,i),this.w=De(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(De(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bT extends Lo{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Qe(0,0,e,i),this.scissorTest=!1,this.viewport=new Qe(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ha,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new li(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const i=Object.assign({},e.texture.image);return this.texture.source=new xx(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends bT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Sx extends li{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class AT extends li{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,d,h){let p=s[l+0],m=s[l+1],v=s[l+2],g=s[l+3];const _=c[d+0],S=c[d+1],E=c[d+2],T=c[d+3];if(h===0){e[i+0]=p,e[i+1]=m,e[i+2]=v,e[i+3]=g;return}if(h===1){e[i+0]=_,e[i+1]=S,e[i+2]=E,e[i+3]=T;return}if(g!==T||p!==_||m!==S||v!==E){let M=1-h;const x=p*_+m*S+v*E+g*T,D=x>=0?1:-1,L=1-x*x;if(L>Number.EPSILON){const H=Math.sqrt(L),I=Math.atan2(H,x*D);M=Math.sin(M*I)/H,h=Math.sin(h*I)/H}const C=h*D;if(p=p*M+_*C,m=m*M+S*C,v=v*M+E*C,g=g*M+T*C,M===1-h){const H=1/Math.sqrt(p*p+m*m+v*v+g*g);p*=H,m*=H,v*=H,g*=H}}e[i]=p,e[i+1]=m,e[i+2]=v,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,c,d){const h=s[l],p=s[l+1],m=s[l+2],v=s[l+3],g=c[d],_=c[d+1],S=c[d+2],E=c[d+3];return e[i]=h*E+v*g+p*S-m*_,e[i+1]=p*E+v*_+m*g-h*S,e[i+2]=m*E+v*S+h*_-p*g,e[i+3]=v*E-h*g-p*_-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,d=e._order,h=Math.cos,p=Math.sin,m=h(s/2),v=h(l/2),g=h(c/2),_=p(s/2),S=p(l/2),E=p(c/2);switch(d){case"XYZ":this._x=_*v*g+m*S*E,this._y=m*S*g-_*v*E,this._z=m*v*E+_*S*g,this._w=m*v*g-_*S*E;break;case"YXZ":this._x=_*v*g+m*S*E,this._y=m*S*g-_*v*E,this._z=m*v*E-_*S*g,this._w=m*v*g+_*S*E;break;case"ZXY":this._x=_*v*g-m*S*E,this._y=m*S*g+_*v*E,this._z=m*v*E+_*S*g,this._w=m*v*g-_*S*E;break;case"ZYX":this._x=_*v*g-m*S*E,this._y=m*S*g+_*v*E,this._z=m*v*E-_*S*g,this._w=m*v*g+_*S*E;break;case"YZX":this._x=_*v*g+m*S*E,this._y=m*S*g+_*v*E,this._z=m*v*E-_*S*g,this._w=m*v*g-_*S*E;break;case"XZY":this._x=_*v*g-m*S*E,this._y=m*S*g-_*v*E,this._z=m*v*E+_*S*g,this._w=m*v*g+_*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],d=i[1],h=i[5],p=i[9],m=i[2],v=i[6],g=i[10],_=s+h+g;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(v-p)*S,this._y=(c-m)*S,this._z=(d-l)*S}else if(s>h&&s>g){const S=2*Math.sqrt(1+s-h-g);this._w=(v-p)/S,this._x=.25*S,this._y=(l+d)/S,this._z=(c+m)/S}else if(h>g){const S=2*Math.sqrt(1+h-s-g);this._w=(c-m)/S,this._x=(l+d)/S,this._y=.25*S,this._z=(p+v)/S}else{const S=2*Math.sqrt(1+g-s-h);this._w=(d-l)/S,this._x=(c+m)/S,this._y=(p+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(De(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,d=e._w,h=i._x,p=i._y,m=i._z,v=i._w;return this._x=s*v+d*h+l*m-c*p,this._y=l*v+d*p+c*h-s*m,this._z=c*v+d*m+s*p-l*h,this._w=d*v-s*h-l*p-c*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const S=1-i;return this._w=S*d+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,h),g=Math.sin((1-i)*v)/m,_=Math.sin(i*v)/m;return this._w=d*g+this._w*_,this._x=s*g+this._x*_,this._y=l*g+this._y*_,this._z=c*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,i=0,s=0){G.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(sy.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(sy.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,d=e.y,h=e.z,p=e.w,m=2*(d*l-h*s),v=2*(h*i-c*l),g=2*(c*s-d*i);return this.x=i+p*m+d*g-h*v,this.y=s+p*v+h*m-c*g,this.z=l+p*g+c*v-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this.z=De(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this.z=De(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(De(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*d-s*p,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Xd.copy(this).projectOnVector(e),this.sub(Xd)}reflect(e){return this.sub(Xd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(De(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xd=new G,sy=new Hl;class Vl{constructor(e=new G(1/0,1/0,1/0),i=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Xi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Xi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Xi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Xi):Xi.fromBufferAttribute(c,d),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),mu.copy(s.boundingBox)),mu.applyMatrix4(e.matrixWorld),this.union(mu)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dl),gu.subVectors(this.max,Dl),ao.subVectors(e.a,Dl),so.subVectors(e.b,Dl),ro.subVectors(e.c,Dl),Ss.subVectors(so,ao),Ms.subVectors(ro,so),er.subVectors(ao,ro);let i=[0,-Ss.z,Ss.y,0,-Ms.z,Ms.y,0,-er.z,er.y,Ss.z,0,-Ss.x,Ms.z,0,-Ms.x,er.z,0,-er.x,-Ss.y,Ss.x,0,-Ms.y,Ms.x,0,-er.y,er.x,0];return!qd(i,ao,so,ro,gu)||(i=[1,0,0,0,1,0,0,0,1],!qd(i,ao,so,ro,gu))?!1:(vu.crossVectors(Ss,Ms),i=[vu.x,vu.y,vu.z],qd(i,ao,so,ro,gu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(La[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),La[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),La[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),La[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),La[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),La[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),La[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),La[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(La),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const La=[new G,new G,new G,new G,new G,new G,new G,new G],Xi=new G,mu=new Vl,ao=new G,so=new G,ro=new G,Ss=new G,Ms=new G,er=new G,Dl=new G,gu=new G,vu=new G,nr=new G;function qd(o,e,i,s,l){for(let c=0,d=o.length-3;c<=d;c+=3){nr.fromArray(o,c);const h=l.x*Math.abs(nr.x)+l.y*Math.abs(nr.y)+l.z*Math.abs(nr.z),p=e.dot(nr),m=i.dot(nr),v=s.dot(nr);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>h)return!1}return!0}const wT=new Vl,Ul=new G,Wd=new G;class tf{constructor(e=new G,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):wT.setFromPoints(e).getCenter(s);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ul.subVectors(e,this.center);const i=Ul.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ul,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ul.copy(e.center).add(Wd)),this.expandByPoint(Ul.copy(e.center).sub(Wd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oa=new G,Yd=new G,_u=new G,Es=new G,jd=new G,yu=new G,Zd=new G;class xm{constructor(e=new G,i=new G(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Oa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Oa.copy(this.origin).addScaledVector(this.direction,i),Oa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Yd.copy(e).add(i).multiplyScalar(.5),_u.copy(i).sub(e).normalize(),Es.copy(this.origin).sub(Yd);const c=e.distanceTo(i)*.5,d=-this.direction.dot(_u),h=Es.dot(this.direction),p=-Es.dot(_u),m=Es.lengthSq(),v=Math.abs(1-d*d);let g,_,S,E;if(v>0)if(g=d*p-h,_=d*h-p,E=c*v,g>=0)if(_>=-E)if(_<=E){const T=1/v;g*=T,_*=T,S=g*(g+d*_+2*h)+_*(d*g+_+2*p)+m}else _=c,g=Math.max(0,-(d*_+h)),S=-g*g+_*(_+2*p)+m;else _=-c,g=Math.max(0,-(d*_+h)),S=-g*g+_*(_+2*p)+m;else _<=-E?(g=Math.max(0,-(-d*c+h)),_=g>0?-c:Math.min(Math.max(-c,-p),c),S=-g*g+_*(_+2*p)+m):_<=E?(g=0,_=Math.min(Math.max(-c,-p),c),S=_*(_+2*p)+m):(g=Math.max(0,-(d*c+h)),_=g>0?c:Math.min(Math.max(-c,-p),c),S=-g*g+_*(_+2*p)+m);else _=d>0?-c:c,g=Math.max(0,-(d*_+h)),S=-g*g+_*(_+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Yd).addScaledVector(_u,_),S}intersectSphere(e,i){Oa.subVectors(e.center,this.origin);const s=Oa.dot(this.direction),l=Oa.dot(Oa)-s*s,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,d,h,p;const m=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,_=this.origin;return m>=0?(s=(e.min.x-_.x)*m,l=(e.max.x-_.x)*m):(s=(e.max.x-_.x)*m,l=(e.min.x-_.x)*m),v>=0?(c=(e.min.y-_.y)*v,d=(e.max.y-_.y)*v):(c=(e.max.y-_.y)*v,d=(e.min.y-_.y)*v),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),g>=0?(h=(e.min.z-_.z)*g,p=(e.max.z-_.z)*g):(h=(e.max.z-_.z)*g,p=(e.min.z-_.z)*g),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Oa)!==null}intersectTriangle(e,i,s,l,c){jd.subVectors(i,e),yu.subVectors(s,e),Zd.crossVectors(jd,yu);let d=this.direction.dot(Zd),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Es.subVectors(this.origin,e);const p=h*this.direction.dot(yu.crossVectors(Es,yu));if(p<0)return null;const m=h*this.direction.dot(jd.cross(Es));if(m<0||p+m>d)return null;const v=-h*Es.dot(Zd);return v<0?null:this.at(v/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ln{constructor(e,i,s,l,c,d,h,p,m,v,g,_,S,E,T,M){ln.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,p,m,v,g,_,S,E,T,M)}set(e,i,s,l,c,d,h,p,m,v,g,_,S,E,T,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=c,x[5]=d,x[9]=h,x[13]=p,x[2]=m,x[6]=v,x[10]=g,x[14]=_,x[3]=S,x[7]=E,x[11]=T,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ln().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/oo.setFromMatrixColumn(e,0).length(),c=1/oo.setFromMatrixColumn(e,1).length(),d=1/oo.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),v=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const _=d*v,S=d*g,E=h*v,T=h*g;i[0]=p*v,i[4]=-p*g,i[8]=m,i[1]=S+E*m,i[5]=_-T*m,i[9]=-h*p,i[2]=T-_*m,i[6]=E+S*m,i[10]=d*p}else if(e.order==="YXZ"){const _=p*v,S=p*g,E=m*v,T=m*g;i[0]=_+T*h,i[4]=E*h-S,i[8]=d*m,i[1]=d*g,i[5]=d*v,i[9]=-h,i[2]=S*h-E,i[6]=T+_*h,i[10]=d*p}else if(e.order==="ZXY"){const _=p*v,S=p*g,E=m*v,T=m*g;i[0]=_-T*h,i[4]=-d*g,i[8]=E+S*h,i[1]=S+E*h,i[5]=d*v,i[9]=T-_*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const _=d*v,S=d*g,E=h*v,T=h*g;i[0]=p*v,i[4]=E*m-S,i[8]=_*m+T,i[1]=p*g,i[5]=T*m+_,i[9]=S*m-E,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const _=d*p,S=d*m,E=h*p,T=h*m;i[0]=p*v,i[4]=T-_*g,i[8]=E*g+S,i[1]=g,i[5]=d*v,i[9]=-h*v,i[2]=-m*v,i[6]=S*g+E,i[10]=_-T*g}else if(e.order==="XZY"){const _=d*p,S=d*m,E=h*p,T=h*m;i[0]=p*v,i[4]=-g,i[8]=m*v,i[1]=_*g+T,i[5]=d*v,i[9]=S*g-E,i[2]=E*g-S,i[6]=h*v,i[10]=T*g+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(CT,e,RT)}lookAt(e,i,s){const l=this.elements;return Mi.subVectors(e,i),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Ts.crossVectors(s,Mi),Ts.lengthSq()===0&&(Math.abs(s.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Ts.crossVectors(s,Mi)),Ts.normalize(),xu.crossVectors(Mi,Ts),l[0]=Ts.x,l[4]=xu.x,l[8]=Mi.x,l[1]=Ts.y,l[5]=xu.y,l[9]=Mi.y,l[2]=Ts.z,l[6]=xu.z,l[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[4],p=s[8],m=s[12],v=s[1],g=s[5],_=s[9],S=s[13],E=s[2],T=s[6],M=s[10],x=s[14],D=s[3],L=s[7],C=s[11],H=s[15],I=l[0],U=l[4],z=l[8],N=l[12],w=l[1],B=l[5],et=l[9],it=l[13],mt=l[2],ht=l[6],Y=l[10],ot=l[14],$=l[3],Mt=l[7],Et=l[11],Xt=l[15];return c[0]=d*I+h*w+p*mt+m*$,c[4]=d*U+h*B+p*ht+m*Mt,c[8]=d*z+h*et+p*Y+m*Et,c[12]=d*N+h*it+p*ot+m*Xt,c[1]=v*I+g*w+_*mt+S*$,c[5]=v*U+g*B+_*ht+S*Mt,c[9]=v*z+g*et+_*Y+S*Et,c[13]=v*N+g*it+_*ot+S*Xt,c[2]=E*I+T*w+M*mt+x*$,c[6]=E*U+T*B+M*ht+x*Mt,c[10]=E*z+T*et+M*Y+x*Et,c[14]=E*N+T*it+M*ot+x*Xt,c[3]=D*I+L*w+C*mt+H*$,c[7]=D*U+L*B+C*ht+H*Mt,c[11]=D*z+L*et+C*Y+H*Et,c[15]=D*N+L*it+C*ot+H*Xt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],d=e[1],h=e[5],p=e[9],m=e[13],v=e[2],g=e[6],_=e[10],S=e[14],E=e[3],T=e[7],M=e[11],x=e[15];return E*(+c*p*g-l*m*g-c*h*_+s*m*_+l*h*S-s*p*S)+T*(+i*p*S-i*m*_+c*d*_-l*d*S+l*m*v-c*p*v)+M*(+i*m*g-i*h*S-c*d*g+s*d*S+c*h*v-s*m*v)+x*(-l*h*v-i*p*g+i*h*_+l*d*g-s*d*_+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],v=e[8],g=e[9],_=e[10],S=e[11],E=e[12],T=e[13],M=e[14],x=e[15],D=g*M*m-T*_*m+T*p*S-h*M*S-g*p*x+h*_*x,L=E*_*m-v*M*m-E*p*S+d*M*S+v*p*x-d*_*x,C=v*T*m-E*g*m+E*h*S-d*T*S-v*h*x+d*g*x,H=E*g*p-v*T*p-E*h*_+d*T*_+v*h*M-d*g*M,I=i*D+s*L+l*C+c*H;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/I;return e[0]=D*U,e[1]=(T*_*c-g*M*c-T*l*S+s*M*S+g*l*x-s*_*x)*U,e[2]=(h*M*c-T*p*c+T*l*m-s*M*m-h*l*x+s*p*x)*U,e[3]=(g*p*c-h*_*c-g*l*m+s*_*m+h*l*S-s*p*S)*U,e[4]=L*U,e[5]=(v*M*c-E*_*c+E*l*S-i*M*S-v*l*x+i*_*x)*U,e[6]=(E*p*c-d*M*c-E*l*m+i*M*m+d*l*x-i*p*x)*U,e[7]=(d*_*c-v*p*c+v*l*m-i*_*m-d*l*S+i*p*S)*U,e[8]=C*U,e[9]=(E*g*c-v*T*c-E*s*S+i*T*S+v*s*x-i*g*x)*U,e[10]=(d*T*c-E*h*c+E*s*m-i*T*m-d*s*x+i*h*x)*U,e[11]=(v*h*c-d*g*c-v*s*m+i*g*m+d*s*S-i*h*S)*U,e[12]=H*U,e[13]=(v*T*l-E*g*l+E*s*_-i*T*_-v*s*M+i*g*M)*U,e[14]=(E*h*l-d*T*l-E*s*p+i*T*p+d*s*M-i*h*M)*U,e[15]=(d*g*l-v*h*l+v*s*p-i*g*p-d*s*_+i*h*_)*U,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=e.x,h=e.y,p=e.z,m=c*d,v=c*h;return this.set(m*d+s,m*h-l*p,m*p+l*h,0,m*h+l*p,v*h+s,v*p-l*d,0,m*p-l*h,v*p+l*d,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,d){return this.set(1,s,c,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,d=i._y,h=i._z,p=i._w,m=c+c,v=d+d,g=h+h,_=c*m,S=c*v,E=c*g,T=d*v,M=d*g,x=h*g,D=p*m,L=p*v,C=p*g,H=s.x,I=s.y,U=s.z;return l[0]=(1-(T+x))*H,l[1]=(S+C)*H,l[2]=(E-L)*H,l[3]=0,l[4]=(S-C)*I,l[5]=(1-(_+x))*I,l[6]=(M+D)*I,l[7]=0,l[8]=(E+L)*U,l[9]=(M-D)*U,l[10]=(1-(_+T))*U,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=oo.set(l[0],l[1],l[2]).length();const d=oo.set(l[4],l[5],l[6]).length(),h=oo.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],qi.copy(this);const m=1/c,v=1/d,g=1/h;return qi.elements[0]*=m,qi.elements[1]*=m,qi.elements[2]*=m,qi.elements[4]*=v,qi.elements[5]*=v,qi.elements[6]*=v,qi.elements[8]*=g,qi.elements[9]*=g,qi.elements[10]*=g,i.setFromRotationMatrix(qi),s.x=c,s.y=d,s.z=h,this}makePerspective(e,i,s,l,c,d,h=Ha){const p=this.elements,m=2*c/(i-e),v=2*c/(s-l),g=(i+e)/(i-e),_=(s+l)/(s-l);let S,E;if(h===Ha)S=-(d+c)/(d-c),E=-2*d*c/(d-c);else if(h===ju)S=-d/(d-c),E=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=_,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,d,h=Ha){const p=this.elements,m=1/(i-e),v=1/(s-l),g=1/(d-c),_=(i+e)*m,S=(s+l)*v;let E,T;if(h===Ha)E=(d+c)*g,T=-2*g;else if(h===ju)E=c*g,T=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-_,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const oo=new G,qi=new ln,CT=new G(0,0,0),RT=new G(1,1,1),Ts=new G,xu=new G,Mi=new G,ry=new ln,oy=new Hl;class da{constructor(e=0,i=0,s=0,l=da.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],v=l[9],g=l[2],_=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(De(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-De(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(De(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-De(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(De(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return ry.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ry,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return oy.setFromEuler(this),this.setFromQuaternion(oy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}da.DEFAULT_ORDER="XYZ";class Sm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let DT=0;const ly=new G,lo=new Hl,Pa=new ln,Su=new G,Nl=new G,UT=new G,NT=new Hl,cy=new G(1,0,0),uy=new G(0,1,0),fy=new G(0,0,1),hy={type:"added"},LT={type:"removed"},co={type:"childadded",child:null},Qd={type:"childremoved",child:null};class Hn extends Lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:DT++}),this.uuid=Oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const e=new G,i=new da,s=new Hl,l=new G(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ln},normalMatrix:{value:new me}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=Hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return lo.setFromAxisAngle(e,i),this.quaternion.multiply(lo),this}rotateOnWorldAxis(e,i){return lo.setFromAxisAngle(e,i),this.quaternion.premultiply(lo),this}rotateX(e){return this.rotateOnAxis(cy,e)}rotateY(e){return this.rotateOnAxis(uy,e)}rotateZ(e){return this.rotateOnAxis(fy,e)}translateOnAxis(e,i){return ly.copy(e).applyQuaternion(this.quaternion),this.position.add(ly.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(cy,e)}translateY(e){return this.translateOnAxis(uy,e)}translateZ(e){return this.translateOnAxis(fy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Su.copy(e):Su.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Nl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pa.lookAt(Nl,Su,this.up):Pa.lookAt(Su,Nl,this.up),this.quaternion.setFromRotationMatrix(Pa),l&&(Pa.extractRotation(l.matrixWorld),lo.setFromRotationMatrix(Pa),this.quaternion.premultiply(lo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hy),co.child=e,this.dispatchEvent(co),co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(LT),Qd.child=e,this.dispatchEvent(Qd),Qd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hy),co.child=e,this.dispatchEvent(co),co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,e,UT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,NT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const g=p[m];c(e.shapes,g)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(e.materials,this.material[p]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),m=d(e.textures),v=d(e.images),g=d(e.shapes),_=d(e.skeletons),S=d(e.animations),E=d(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),_.length>0&&(s.skeletons=_),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function d(h){const p=[];for(const m in h){const v=h[m];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Hn.DEFAULT_UP=new G(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wi=new G,Fa=new G,Kd=new G,Ia=new G,uo=new G,fo=new G,dy=new G,Jd=new G,$d=new G,tp=new G,ep=new Qe,np=new Qe,ip=new Qe;class Yi{constructor(e=new G,i=new G,s=new G){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Wi.subVectors(e,i),l.cross(Wi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Wi.subVectors(l,i),Fa.subVectors(s,i),Kd.subVectors(e,i);const d=Wi.dot(Wi),h=Wi.dot(Fa),p=Wi.dot(Kd),m=Fa.dot(Fa),v=Fa.dot(Kd),g=d*m-h*h;if(g===0)return c.set(0,0,0),null;const _=1/g,S=(m*p-h*v)*_,E=(d*v-h*p)*_;return c.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ia)===null?!1:Ia.x>=0&&Ia.y>=0&&Ia.x+Ia.y<=1}static getInterpolation(e,i,s,l,c,d,h,p){return this.getBarycoord(e,i,s,l,Ia)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Ia.x),p.addScaledVector(d,Ia.y),p.addScaledVector(h,Ia.z),p)}static getInterpolatedAttribute(e,i,s,l,c,d){return ep.setScalar(0),np.setScalar(0),ip.setScalar(0),ep.fromBufferAttribute(e,i),np.fromBufferAttribute(e,s),ip.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(ep,c.x),d.addScaledVector(np,c.y),d.addScaledVector(ip,c.z),d}static isFrontFacing(e,i,s,l){return Wi.subVectors(s,i),Fa.subVectors(e,i),Wi.cross(Fa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Fa.subVectors(this.a,this.b),Wi.cross(Fa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Yi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Yi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let d,h;uo.subVectors(l,s),fo.subVectors(c,s),Jd.subVectors(e,s);const p=uo.dot(Jd),m=fo.dot(Jd);if(p<=0&&m<=0)return i.copy(s);$d.subVectors(e,l);const v=uo.dot($d),g=fo.dot($d);if(v>=0&&g<=v)return i.copy(l);const _=p*g-v*m;if(_<=0&&p>=0&&v<=0)return d=p/(p-v),i.copy(s).addScaledVector(uo,d);tp.subVectors(e,c);const S=uo.dot(tp),E=fo.dot(tp);if(E>=0&&S<=E)return i.copy(c);const T=S*m-p*E;if(T<=0&&m>=0&&E<=0)return h=m/(m-E),i.copy(s).addScaledVector(fo,h);const M=v*E-S*g;if(M<=0&&g-v>=0&&S-E>=0)return dy.subVectors(c,l),h=(g-v)/(g-v+(S-E)),i.copy(l).addScaledVector(dy,h);const x=1/(M+T+_);return d=T*x,h=_*x,i.copy(s).addScaledVector(uo,d).addScaledVector(fo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Mu={h:0,s:0,l:0};function ap(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class le{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=ze.workingColorSpace){return this.r=e,this.g=i,this.b=s,ze.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=ze.workingColorSpace){if(e=ym(e,1),i=De(i,0,1),s=De(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=ap(d,c,e+1/3),this.g=ap(d,c,e),this.b=ap(d,c,e-1/3)}return ze.toWorkingColorSpace(this,l),this}setStyle(e,i=pn){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=pn){const s=Mx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return ze.fromWorkingColorSpace(ti.copy(this),e),Math.round(De(ti.r*255,0,255))*65536+Math.round(De(ti.g*255,0,255))*256+Math.round(De(ti.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=ze.workingColorSpace){ze.fromWorkingColorSpace(ti.copy(this),i);const s=ti.r,l=ti.g,c=ti.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let p,m;const v=(h+d)/2;if(h===d)p=0,m=0;else{const g=d-h;switch(m=v<=.5?g/(d+h):g/(2-d-h),d){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=v,e}getRGB(e,i=ze.workingColorSpace){return ze.fromWorkingColorSpace(ti.copy(this),i),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=pn){ze.fromWorkingColorSpace(ti.copy(this),e);const i=ti.r,s=ti.g,l=ti.b;return e!==pn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+i,bs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(bs),e.getHSL(Mu);const s=Il(bs.h,Mu.h,i),l=Il(bs.s,Mu.s,i),c=Il(bs.l,Mu.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ti=new le;le.NAMES=Mx;let OT=0;class Po extends Lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:OT++}),this.uuid=Oo(),this.name="",this.type="Material",this.blending=xo,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mp,this.blendDst=Ep,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=J_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==xo&&(s.blending=this.blending),this.side!==Rs&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Mp&&(s.blendSrc=this.blendSrc),this.blendDst!==Ep&&(s.blendDst=this.blendDst),this.blendEquation!==ur&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Eo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==J_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==no&&(s.stencilFail=this.stencilFail),this.stencilZFail!==no&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==no&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(i){const c=l(e.textures),d=l(e.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class mn extends Po{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new da,this.combine=ax,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const An=new G,Eu=new se;class bi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=$_,this.updateRanges=[],this.gpuType=Ba,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Eu.fromBufferAttribute(this,i),Eu.applyMatrix3(e),this.setXY(i,Eu.x,Eu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)An.fromBufferAttribute(this,i),An.applyMatrix3(e),this.setXYZ(i,An.x,An.y,An.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)An.fromBufferAttribute(this,i),An.applyMatrix4(e),this.setXYZ(i,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)An.fromBufferAttribute(this,i),An.applyNormalMatrix(e),this.setXYZ(i,An.x,An.y,An.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)An.fromBufferAttribute(this,i),An.transformDirection(e),this.setXYZ(i,An.x,An.y,An.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=vo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=si(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=vo(i,this.array)),i}setX(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=vo(i,this.array)),i}setY(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=vo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=vo(i,this.array)),i}setW(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),s=si(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),s=si(s,this.array),l=si(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),s=si(s,this.array),l=si(l,this.array),c=si(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$_&&(e.usage=this.usage),e}}class Ex extends bi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Tx extends bi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class hn extends bi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let PT=0;const Pi=new ln,sp=new Hn,ho=new G,Ei=new Vl,Ll=new Vl,Bn=new G;class Zn extends Lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PT++}),this.uuid=Oo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yx(e)?Tx:Ex)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new me().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,i,s){return Pi.makeTranslation(e,i,s),this.applyMatrix4(Pi),this}scale(e,i,s){return Pi.makeScale(e,i,s),this.applyMatrix4(Pi),this}lookAt(e){return sp.lookAt(e),sp.updateMatrix(),this.applyMatrix4(sp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new hn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Ei.setFromBufferAttribute(c),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tf);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const s=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];Ll.setFromBufferAttribute(h),this.morphTargetsRelative?(Bn.addVectors(Ei.min,Ll.min),Ei.expandByPoint(Bn),Bn.addVectors(Ei.max,Ll.max),Ei.expandByPoint(Bn)):(Ei.expandByPoint(Ll.min),Ei.expandByPoint(Ll.max))}Ei.getCenter(s);let l=0;for(let c=0,d=e.count;c<d;c++)Bn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Bn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],p=this.morphTargetsRelative;for(let m=0,v=h.count;m<v;m++)Bn.fromBufferAttribute(h,m),p&&(ho.fromBufferAttribute(e,m),Bn.add(ho)),l=Math.max(l,s.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let z=0;z<s.count;z++)h[z]=new G,p[z]=new G;const m=new G,v=new G,g=new G,_=new se,S=new se,E=new se,T=new G,M=new G;function x(z,N,w){m.fromBufferAttribute(s,z),v.fromBufferAttribute(s,N),g.fromBufferAttribute(s,w),_.fromBufferAttribute(c,z),S.fromBufferAttribute(c,N),E.fromBufferAttribute(c,w),v.sub(m),g.sub(m),S.sub(_),E.sub(_);const B=1/(S.x*E.y-E.x*S.y);isFinite(B)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(g,-S.y).multiplyScalar(B),M.copy(g).multiplyScalar(S.x).addScaledVector(v,-E.x).multiplyScalar(B),h[z].add(T),h[N].add(T),h[w].add(T),p[z].add(M),p[N].add(M),p[w].add(M))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let z=0,N=D.length;z<N;++z){const w=D[z],B=w.start,et=w.count;for(let it=B,mt=B+et;it<mt;it+=3)x(e.getX(it+0),e.getX(it+1),e.getX(it+2))}const L=new G,C=new G,H=new G,I=new G;function U(z){H.fromBufferAttribute(l,z),I.copy(H);const N=h[z];L.copy(N),L.sub(H.multiplyScalar(H.dot(N))).normalize(),C.crossVectors(I,N);const B=C.dot(p[z])<0?-1:1;d.setXYZW(z,L.x,L.y,L.z,B)}for(let z=0,N=D.length;z<N;++z){const w=D[z],B=w.start,et=w.count;for(let it=B,mt=B+et;it<mt;it+=3)U(e.getX(it+0)),U(e.getX(it+1)),U(e.getX(it+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new bi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,S=s.count;_<S;_++)s.setXYZ(_,0,0,0);const l=new G,c=new G,d=new G,h=new G,p=new G,m=new G,v=new G,g=new G;if(e)for(let _=0,S=e.count;_<S;_+=3){const E=e.getX(_+0),T=e.getX(_+1),M=e.getX(_+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,T),d.fromBufferAttribute(i,M),v.subVectors(d,c),g.subVectors(l,c),v.cross(g),h.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,M),h.add(v),p.add(v),m.add(v),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let _=0,S=i.count;_<S;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),v.subVectors(d,c),g.subVectors(l,c),v.cross(g),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Bn.fromBufferAttribute(e,i),Bn.normalize(),e.setXYZ(i,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(h,p){const m=h.array,v=h.itemSize,g=h.normalized,_=new m.constructor(p.length*v);let S=0,E=0;for(let T=0,M=p.length;T<M;T++){h.isInterleavedBufferAttribute?S=p[T]*h.data.stride+h.offset:S=p[T]*v;for(let x=0;x<v;x++)_[E++]=m[S++]}return new bi(_,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Zn,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=e(p,s);i.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let v=0,g=m.length;v<g;v++){const _=m[v],S=e(_,s);p.push(S)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let g=0,_=m.length;g<_;g++){const S=m[g];v.push(S.toJSON(e.data))}v.length>0&&(l[p]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=e.morphAttributes;for(const m in c){const v=[],g=c[m];for(let _=0,S=g.length;_<S;_++)v.push(g[_].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,v=d.length;m<v;m++){const g=d[m];this.addGroup(g.start,g.count,g.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const py=new ln,ir=new xm,Tu=new tf,my=new G,bu=new G,Au=new G,wu=new G,rp=new G,Cu=new G,gy=new G,Ru=new G;class xt extends Hn{constructor(e=new Zn,i=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){Cu.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const v=h[p],g=c[p];v!==0&&(rp.fromBufferAttribute(g,e),d?Cu.addScaledVector(rp,v):Cu.addScaledVector(rp.sub(i),v))}i.add(Cu)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Tu.copy(s.boundingSphere),Tu.applyMatrix4(c),ir.copy(e.ray).recast(e.near),!(Tu.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Tu,my)===null||ir.origin.distanceToSquared(my)>(e.far-e.near)**2))&&(py.copy(c).invert(),ir.copy(e.ray).applyMatrix4(py),!(s.boundingBox!==null&&ir.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,ir)))}_computeIntersections(e,i,s){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,g=c.attributes.normal,_=c.groups,S=c.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,T=_.length;E<T;E++){const M=_[E],x=d[M.materialIndex],D=Math.max(M.start,S.start),L=Math.min(h.count,Math.min(M.start+M.count,S.start+S.count));for(let C=D,H=L;C<H;C+=3){const I=h.getX(C),U=h.getX(C+1),z=h.getX(C+2);l=Du(this,x,e,s,m,v,g,I,U,z),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),T=Math.min(h.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const D=h.getX(M),L=h.getX(M+1),C=h.getX(M+2);l=Du(this,d,e,s,m,v,g,D,L,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let E=0,T=_.length;E<T;E++){const M=_[E],x=d[M.materialIndex],D=Math.max(M.start,S.start),L=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let C=D,H=L;C<H;C+=3){const I=C,U=C+1,z=C+2;l=Du(this,x,e,s,m,v,g,I,U,z),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),T=Math.min(p.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const D=M,L=M+1,C=M+2;l=Du(this,d,e,s,m,v,g,D,L,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function FT(o,e,i,s,l,c,d,h){let p;if(e.side===oi?p=s.intersectTriangle(d,c,l,!0,h):p=s.intersectTriangle(l,c,d,e.side===Rs,h),p===null)return null;Ru.copy(h),Ru.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Ru);return m<i.near||m>i.far?null:{distance:m,point:Ru.clone(),object:o}}function Du(o,e,i,s,l,c,d,h,p,m){o.getVertexPosition(h,bu),o.getVertexPosition(p,Au),o.getVertexPosition(m,wu);const v=FT(o,e,i,s,bu,Au,wu,gy);if(v){const g=new G;Yi.getBarycoord(gy,bu,Au,wu,g),l&&(v.uv=Yi.getInterpolatedAttribute(l,h,p,m,g,new se)),c&&(v.uv1=Yi.getInterpolatedAttribute(c,h,p,m,g,new se)),d&&(v.normal=Yi.getInterpolatedAttribute(d,h,p,m,g,new G),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:h,b:p,c:m,normal:new G,materialIndex:0};Yi.getNormal(bu,Au,wu,_.normal),v.face=_,v.barycoord=g}return v}class Ze extends Zn{constructor(e=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],m=[],v=[],g=[];let _=0,S=0;E("z","y","x",-1,-1,s,i,e,d,c,0),E("z","y","x",1,-1,s,i,-e,d,c,1),E("x","z","y",1,1,e,s,i,l,d,2),E("x","z","y",1,-1,e,s,-i,l,d,3),E("x","y","z",1,-1,e,i,s,l,c,4),E("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new hn(m,3)),this.setAttribute("normal",new hn(v,3)),this.setAttribute("uv",new hn(g,2));function E(T,M,x,D,L,C,H,I,U,z,N){const w=C/U,B=H/z,et=C/2,it=H/2,mt=I/2,ht=U+1,Y=z+1;let ot=0,$=0;const Mt=new G;for(let Et=0;Et<Y;Et++){const Xt=Et*B-it;for(let re=0;re<ht;re++){const Ne=re*w-et;Mt[T]=Ne*D,Mt[M]=Xt*L,Mt[x]=mt,m.push(Mt.x,Mt.y,Mt.z),Mt[T]=0,Mt[M]=0,Mt[x]=I>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),g.push(re/U),g.push(1-Et/z),ot+=1}}for(let Et=0;Et<z;Et++)for(let Xt=0;Xt<U;Xt++){const re=_+Xt+ht*Et,Ne=_+Xt+ht*(Et+1),O=_+(Xt+1)+ht*(Et+1),K=_+(Xt+1)+ht*Et;p.push(re,Ne,K),p.push(Ne,O,K),$+=6}h.addGroup(S,$,N),S+=$,_+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ro(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function ri(o){const e={};for(let i=0;i<o.length;i++){const s=Ro(o[i]);for(const l in s)e[l]=s[l]}return e}function IT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function bx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}const Qu={clone:Ro,merge:ri};var zT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wn extends Po{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zT,this.fragmentShader=BT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=IT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Ax extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=Ha}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const As=new G,vy=new se,_y=new se;class Ti extends Ax{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Bl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(Fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,i){return this.getViewBounds(e,vy,_y),i.subVectors(_y,vy)}setViewOffset(e,i,s,l,c,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Fl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/p,i-=d.offsetY*s/m,l*=d.width/p,s*=d.height/m}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const po=-90,mo=1;class HT extends Hn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ti(po,mo,e,i);l.layers=this.layers,this.add(l);const c=new Ti(po,mo,e,i);c.layers=this.layers,this.add(c);const d=new Ti(po,mo,e,i);d.layers=this.layers,this.add(d);const h=new Ti(po,mo,e,i);h.layers=this.layers,this.add(h);const p=new Ti(po,mo,e,i);p.layers=this.layers,this.add(p);const m=new Ti(po,mo,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,h,p]=i;for(const m of i)this.remove(m);if(e===Ha)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===ju)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,m,v]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(g,_,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class wx extends li{constructor(e,i,s,l,c,d,h,p,m,v){e=e!==void 0?e:[],i=i!==void 0?i:To,super(e,i,s,l,c,d,h,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class VT extends Qi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new wx(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ha}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ze(5,5,5),c=new wn({name:"CubemapFromEquirect",uniforms:Ro(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:oi,blending:Va});c.uniforms.tEquirect.value=i;const d=new xt(l,c),h=i.minFilter;return i.minFilter===dr&&(i.minFilter=ha),new HT(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i,s,l){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(c)}}class Mm{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new le(e),this.density=i}clone(){return new Mm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class GT extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new da,this.environmentIntensity=1,this.environmentRotation=new da,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const op=new G,kT=new G,XT=new me;class lr{constructor(e=new G(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=op.subVectors(s,i).cross(kT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(op),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||XT.getNormalMatrix(e),l=this.coplanarPoint(op).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ar=new tf,Uu=new G;class Em{constructor(e=new lr,i=new lr,s=new lr,l=new lr,c=new lr,d=new lr){this.planes=[e,i,s,l,c,d]}set(e,i,s,l,c,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ha){const s=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],p=l[3],m=l[4],v=l[5],g=l[6],_=l[7],S=l[8],E=l[9],T=l[10],M=l[11],x=l[12],D=l[13],L=l[14],C=l[15];if(s[0].setComponents(p-c,_-m,M-S,C-x).normalize(),s[1].setComponents(p+c,_+m,M+S,C+x).normalize(),s[2].setComponents(p+d,_+v,M+E,C+D).normalize(),s[3].setComponents(p-d,_-v,M-E,C-D).normalize(),s[4].setComponents(p-h,_-g,M-T,C-L).normalize(),i===Ha)s[5].setComponents(p+h,_+g,M+T,C+L).normalize();else if(i===ju)s[5].setComponents(h,g,T,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){return ar.center.set(0,0,0),ar.radius=.7071067811865476,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Uu.x=l.normal.x>0?e.max.x:e.min.x,Uu.y=l.normal.y>0?e.max.y:e.min.y,Uu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Uu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ku extends Po{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const yy=new ln,rm=new xm,Nu=new tf,Lu=new G;class Gu extends Hn{constructor(e=new Zn,i=new Ku){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Nu.copy(s.boundingSphere),Nu.applyMatrix4(l),Nu.radius+=c,e.ray.intersectsSphere(Nu)===!1)return;yy.copy(l).invert(),rm.copy(e.ray).applyMatrix4(yy);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=s.index,g=s.attributes.position;if(m!==null){const _=Math.max(0,d.start),S=Math.min(m.count,d.start+d.count);for(let E=_,T=S;E<T;E++){const M=m.getX(E);Lu.fromBufferAttribute(g,M),xy(Lu,M,p,l,e,i,this)}}else{const _=Math.max(0,d.start),S=Math.min(g.count,d.start+d.count);for(let E=_,T=S;E<T;E++)Lu.fromBufferAttribute(g,E),xy(Lu,E,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function xy(o,e,i,s,l,c,d){const h=rm.distanceSqToPoint(o);if(h<i){const p=new G;rm.closestPointToPoint(o,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(h),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}class Ke extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ji extends li{constructor(e,i,s,l,c,d,h,p,m){super(e,i,s,l,c,d,h,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cx extends li{constructor(e,i,s,l,c,d,h,p,m,v=So){if(v!==So&&v!==wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===So&&(s=mr),s===void 0&&v===wo&&(s=Ao),super(null,l,c,d,h,p,v,s,m),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=h!==void 0?h:Fi,this.minFilter=p!==void 0?p:Fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Tm extends Zn{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const c=[],d=[],h=[],p=[],m=new G,v=new se;d.push(0,0,0),h.push(0,0,1),p.push(.5,.5);for(let g=0,_=3;g<=i;g++,_+=3){const S=s+g/i*l;m.x=e*Math.cos(S),m.y=e*Math.sin(S),d.push(m.x,m.y,m.z),h.push(0,0,1),v.x=(d[_]/e+1)/2,v.y=(d[_+1]/e+1)/2,p.push(v.x,v.y)}for(let g=1;g<=i;g++)c.push(g,g+1,0);this.setIndex(c),this.setAttribute("position",new hn(d,3)),this.setAttribute("normal",new hn(h,3)),this.setAttribute("uv",new hn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ki extends Zn{constructor(e=1,i=1,s=1,l=32,c=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:d,thetaStart:h,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const v=[],g=[],_=[],S=[];let E=0;const T=[],M=s/2;let x=0;D(),d===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(_,3)),this.setAttribute("uv",new hn(S,2));function D(){const C=new G,H=new G;let I=0;const U=(i-e)/s;for(let z=0;z<=c;z++){const N=[],w=z/c,B=w*(i-e)+e;for(let et=0;et<=l;et++){const it=et/l,mt=it*p+h,ht=Math.sin(mt),Y=Math.cos(mt);H.x=B*ht,H.y=-w*s+M,H.z=B*Y,g.push(H.x,H.y,H.z),C.set(ht,U,Y).normalize(),_.push(C.x,C.y,C.z),S.push(it,1-w),N.push(E++)}T.push(N)}for(let z=0;z<l;z++)for(let N=0;N<c;N++){const w=T[N][z],B=T[N+1][z],et=T[N+1][z+1],it=T[N][z+1];(e>0||N!==0)&&(v.push(w,B,it),I+=3),(i>0||N!==c-1)&&(v.push(B,et,it),I+=3)}m.addGroup(x,I,0),x+=I}function L(C){const H=E,I=new se,U=new G;let z=0;const N=C===!0?e:i,w=C===!0?1:-1;for(let et=1;et<=l;et++)g.push(0,M*w,0),_.push(0,w,0),S.push(.5,.5),E++;const B=E;for(let et=0;et<=l;et++){const mt=et/l*p+h,ht=Math.cos(mt),Y=Math.sin(mt);U.x=N*Y,U.y=M*w,U.z=N*ht,g.push(U.x,U.y,U.z),_.push(0,w,0),I.x=ht*.5+.5,I.y=Y*.5*w+.5,S.push(I.x,I.y),E++}for(let et=0;et<l;et++){const it=H+et,mt=B+et;C===!0?v.push(mt,mt+1,it):v.push(mt+1,mt,it),z+=3}m.addGroup(x,z,C===!0?1:2),x+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ju extends Ki{constructor(e=1,i=1,s=32,l=1,c=!1,d=0,h=Math.PI*2){super(0,e,i,s,l,c,d,h),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:h}}static fromJSON(e){return new Ju(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bm extends Zn{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const c=[],d=[];h(l),m(s),v(),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(c.slice(),3)),this.setAttribute("uv",new hn(d,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function h(D){const L=new G,C=new G,H=new G;for(let I=0;I<i.length;I+=3)S(i[I+0],L),S(i[I+1],C),S(i[I+2],H),p(L,C,H,D)}function p(D,L,C,H){const I=H+1,U=[];for(let z=0;z<=I;z++){U[z]=[];const N=D.clone().lerp(C,z/I),w=L.clone().lerp(C,z/I),B=I-z;for(let et=0;et<=B;et++)et===0&&z===I?U[z][et]=N:U[z][et]=N.clone().lerp(w,et/B)}for(let z=0;z<I;z++)for(let N=0;N<2*(I-z)-1;N++){const w=Math.floor(N/2);N%2===0?(_(U[z][w+1]),_(U[z+1][w]),_(U[z][w])):(_(U[z][w+1]),_(U[z+1][w+1]),_(U[z+1][w]))}}function m(D){const L=new G;for(let C=0;C<c.length;C+=3)L.x=c[C+0],L.y=c[C+1],L.z=c[C+2],L.normalize().multiplyScalar(D),c[C+0]=L.x,c[C+1]=L.y,c[C+2]=L.z}function v(){const D=new G;for(let L=0;L<c.length;L+=3){D.x=c[L+0],D.y=c[L+1],D.z=c[L+2];const C=M(D)/2/Math.PI+.5,H=x(D)/Math.PI+.5;d.push(C,1-H)}E(),g()}function g(){for(let D=0;D<d.length;D+=6){const L=d[D+0],C=d[D+2],H=d[D+4],I=Math.max(L,C,H),U=Math.min(L,C,H);I>.9&&U<.1&&(L<.2&&(d[D+0]+=1),C<.2&&(d[D+2]+=1),H<.2&&(d[D+4]+=1))}}function _(D){c.push(D.x,D.y,D.z)}function S(D,L){const C=D*3;L.x=e[C+0],L.y=e[C+1],L.z=e[C+2]}function E(){const D=new G,L=new G,C=new G,H=new G,I=new se,U=new se,z=new se;for(let N=0,w=0;N<c.length;N+=9,w+=6){D.set(c[N+0],c[N+1],c[N+2]),L.set(c[N+3],c[N+4],c[N+5]),C.set(c[N+6],c[N+7],c[N+8]),I.set(d[w+0],d[w+1]),U.set(d[w+2],d[w+3]),z.set(d[w+4],d[w+5]),H.copy(D).add(L).add(C).divideScalar(3);const B=M(H);T(I,w+0,D,B),T(U,w+2,L,B),T(z,w+4,C,B)}}function T(D,L,C,H){H<0&&D.x===1&&(d[L]=D.x-1),C.x===0&&C.z===0&&(d[L]=H/2/Math.PI+.5)}function M(D){return Math.atan2(D.z,-D.x)}function x(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bm(e.vertices,e.indices,e.radius,e.details)}}class Am extends bm{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,l=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,c,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Am(e.radius,e.detail)}}class qe extends Zn{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,d=i/2,h=Math.floor(s),p=Math.floor(l),m=h+1,v=p+1,g=e/h,_=i/p,S=[],E=[],T=[],M=[];for(let x=0;x<v;x++){const D=x*_-d;for(let L=0;L<m;L++){const C=L*g-c;E.push(C,-D,0),T.push(0,0,1),M.push(L/h),M.push(1-x/p)}}for(let x=0;x<p;x++)for(let D=0;D<h;D++){const L=D+m*x,C=D+m*(x+1),H=D+1+m*(x+1),I=D+1+m*x;S.push(L,C,I),S.push(C,H,I)}this.setIndex(S),this.setAttribute("position",new hn(E,3)),this.setAttribute("normal",new hn(T,3)),this.setAttribute("uv",new hn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qe(e.width,e.height,e.widthSegments,e.heightSegments)}}class _n extends Zn{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(d+h,Math.PI);let m=0;const v=[],g=new G,_=new G,S=[],E=[],T=[],M=[];for(let x=0;x<=s;x++){const D=[],L=x/s;let C=0;x===0&&d===0?C=.5/i:x===s&&p===Math.PI&&(C=-.5/i);for(let H=0;H<=i;H++){const I=H/i;g.x=-e*Math.cos(l+I*c)*Math.sin(d+L*h),g.y=e*Math.cos(d+L*h),g.z=e*Math.sin(l+I*c)*Math.sin(d+L*h),E.push(g.x,g.y,g.z),_.copy(g).normalize(),T.push(_.x,_.y,_.z),M.push(I+C,1-L),D.push(m++)}v.push(D)}for(let x=0;x<s;x++)for(let D=0;D<i;D++){const L=v[x][D+1],C=v[x][D],H=v[x+1][D],I=v[x+1][D+1];(x!==0||d>0)&&S.push(L,C,I),(x!==s-1||p<Math.PI)&&S.push(C,H,I)}this.setIndex(S),this.setAttribute("position",new hn(E,3)),this.setAttribute("normal",new hn(T,3)),this.setAttribute("uv",new hn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Do extends Zn{constructor(e=1,i=.4,s=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:c},s=Math.floor(s),l=Math.floor(l);const d=[],h=[],p=[],m=[],v=new G,g=new G,_=new G;for(let S=0;S<=s;S++)for(let E=0;E<=l;E++){const T=E/l*c,M=S/s*Math.PI*2;g.x=(e+i*Math.cos(M))*Math.cos(T),g.y=(e+i*Math.cos(M))*Math.sin(T),g.z=i*Math.sin(M),h.push(g.x,g.y,g.z),v.x=e*Math.cos(T),v.y=e*Math.sin(T),_.subVectors(g,v).normalize(),p.push(_.x,_.y,_.z),m.push(E/l),m.push(S/s)}for(let S=1;S<=s;S++)for(let E=1;E<=l;E++){const T=(l+1)*S+E-1,M=(l+1)*(S-1)+E-1,x=(l+1)*(S-1)+E,D=(l+1)*S+E;d.push(T,M,D),d.push(M,x,D)}this.setIndex(d),this.setAttribute("position",new hn(h,3)),this.setAttribute("normal",new hn(p,3)),this.setAttribute("uv",new hn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ge extends Po{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vx,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new da,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qT extends Po{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class WT extends Po{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ef extends Hn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new le(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class YT extends ef{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const lp=new ln,Sy=new G,My=new G;class Rx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Em,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;Sy.setFromMatrixPosition(e.matrixWorld),i.position.copy(Sy),My.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(My),i.updateMatrixWorld(),lp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lp),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(lp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ey=new ln,Ol=new G,cp=new G;class jT extends Rx{constructor(){super(new Ti(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,c=e.distance||s.far;c!==s.far&&(s.far=c,s.updateProjectionMatrix()),Ol.setFromMatrixPosition(e.matrixWorld),s.position.copy(Ol),cp.copy(s.position),cp.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(cp),s.updateMatrixWorld(),l.makeTranslation(-Ol.x,-Ol.y,-Ol.z),Ey.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ey)}}class Gl extends ef{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new jT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class wm extends Ax{constructor(e=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,d=s+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,h-=v*this.view.offsetY,p=h-v*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class ZT extends Rx{constructor(){super(new wm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class QT extends ef{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new ZT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Cm extends ef{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class KT extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Dx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ty(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=Ty();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function Ty(){return performance.now()}const by=new ln;class JT{constructor(e,i,s=0,l=1/0){this.ray=new xm(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Sm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return by.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(by),this}intersectObject(e,i=!0,s=[]){return om(e,this,s,i),s.sort(Ay),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)om(e[l],this,s,i);return s.sort(Ay),s}}function Ay(o,e){return o.distance-e.distance}function om(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let d=0,h=c.length;d<h;d++)om(c[d],e,i,!0)}}function wy(o,e,i,s){const l=$T(s);switch(i){case ux:return o*e;case hx:return o*e;case dx:return o*e*2;case px:return o*e/l.components*l.byteLength;case gm:return o*e/l.components*l.byteLength;case mx:return o*e*2/l.components*l.byteLength;case vm:return o*e*2/l.components*l.byteLength;case fx:return o*e*3/l.components*l.byteLength;case Zi:return o*e*4/l.components*l.byteLength;case _m:return o*e*4/l.components*l.byteLength;case Iu:case zu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Bu:case Hu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Pp:case Ip:return Math.max(o,16)*Math.max(e,8)/4;case Op:case Fp:return Math.max(o,8)*Math.max(e,8)/2;case zp:case Bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Gp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case kp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case qp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case jp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case $p:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case tm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Vu:case em:case nm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case gx:case im:return Math.ceil(o/4)*Math.ceil(e/4)*8;case am:case sm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function $T(o){switch(o){case Xa:case ox:return{byteLength:1,components:1};case zl:case lx:case Ga:return{byteLength:2,components:1};case pm:case mm:return{byteLength:2,components:4};case mr:case dm:case Ba:return{byteLength:4,components:1};case cx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hm);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ux(){let o=null,e=!1,i=null,s=null;function l(c,d){i(c,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function tb(o){const e=new WeakMap;function i(h,p){const m=h.array,v=h.usage,g=m.byteLength,_=o.createBuffer();o.bindBuffer(p,_),o.bufferData(p,m,v),h.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:g}}function s(h,p,m){const v=p.array,g=p.updateRanges;if(o.bindBuffer(m,h),g.length===0)o.bufferSubData(m,0,v);else{g.sort((S,E)=>S.start-E.start);let _=0;for(let S=1;S<g.length;S++){const E=g[_],T=g[S];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,g[_]=T)}g.length=_+1;for(let S=0,E=g.length;S<E;S++){const T=g[S];o.bufferSubData(m,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:d}}var eb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nb=`#ifdef USE_ALPHAHASH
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
#endif`,ib=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ab=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ob=`#ifdef USE_AOMAP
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
#endif`,lb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cb=`#ifdef USE_BATCHING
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
#endif`,ub=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,db=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pb=`#ifdef USE_IRIDESCENCE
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
#endif`,mb=`#ifdef USE_BUMPMAP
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
#endif`,gb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_b=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Eb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tb=`#define PI 3.141592653589793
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
} // validated`,bb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ab=`vec3 transformedNormal = objectNormal;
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
#endif`,wb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Db=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ub="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lb=`#ifdef USE_ENVMAP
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
#endif`,Ob=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pb=`#ifdef USE_ENVMAP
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
#endif`,Fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ib=`#ifdef USE_ENVMAP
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
#endif`,zb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gb=`#ifdef USE_GRADIENTMAP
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
}`,kb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wb=`uniform bool receiveShadow;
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
#endif`,Yb=`#ifdef USE_ENVMAP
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
#endif`,jb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jb=`PhysicalMaterial material;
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
#endif`,$b=`struct PhysicalMaterial {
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
}`,t2=`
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
#endif`,e2=`#if defined( RE_IndirectDiffuse )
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
#endif`,n2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u2=`#if defined( USE_POINTS_UV )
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
#endif`,f2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g2=`#ifdef USE_MORPHTARGETS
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
#endif`,v2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E2=`#ifdef USE_NORMALMAP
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
#endif`,T2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B2=`float getShadowMask() {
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
}`,H2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V2=`#ifdef USE_SKINNING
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
#endif`,G2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k2=`#ifdef USE_SKINNING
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
#endif`,X2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j2=`#ifdef USE_TRANSMISSION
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
#endif`,Z2=`#ifdef USE_TRANSMISSION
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
#endif`,Q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eA=`uniform sampler2D t2D;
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
}`,nA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,aA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rA=`#include <common>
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
}`,oA=`#if DEPTH_PACKING == 3200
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
}`,lA=`#define DISTANCE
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
}`,cA=`#define DISTANCE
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
}`,uA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hA=`uniform float scale;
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
}`,dA=`uniform vec3 diffuse;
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
}`,pA=`#include <common>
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
}`,mA=`uniform vec3 diffuse;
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
}`,gA=`#define LAMBERT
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
}`,vA=`#define LAMBERT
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
}`,_A=`#define MATCAP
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
}`,yA=`#define MATCAP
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
}`,xA=`#define NORMAL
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
}`,SA=`#define NORMAL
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
}`,MA=`#define PHONG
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
}`,EA=`#define PHONG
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
}`,TA=`#define STANDARD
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
}`,bA=`#define STANDARD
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
}`,AA=`#define TOON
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
}`,wA=`#define TOON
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
}`,CA=`uniform float size;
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
}`,RA=`uniform vec3 diffuse;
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
}`,DA=`#include <common>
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
}`,UA=`uniform vec3 color;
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
}`,NA=`uniform float rotation;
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
}`,LA=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:eb,alphahash_pars_fragment:nb,alphamap_fragment:ib,alphamap_pars_fragment:ab,alphatest_fragment:sb,alphatest_pars_fragment:rb,aomap_fragment:ob,aomap_pars_fragment:lb,batching_pars_vertex:cb,batching_vertex:ub,begin_vertex:fb,beginnormal_vertex:hb,bsdfs:db,iridescence_fragment:pb,bumpmap_pars_fragment:mb,clipping_planes_fragment:gb,clipping_planes_pars_fragment:vb,clipping_planes_pars_vertex:_b,clipping_planes_vertex:yb,color_fragment:xb,color_pars_fragment:Sb,color_pars_vertex:Mb,color_vertex:Eb,common:Tb,cube_uv_reflection_fragment:bb,defaultnormal_vertex:Ab,displacementmap_pars_vertex:wb,displacementmap_vertex:Cb,emissivemap_fragment:Rb,emissivemap_pars_fragment:Db,colorspace_fragment:Ub,colorspace_pars_fragment:Nb,envmap_fragment:Lb,envmap_common_pars_fragment:Ob,envmap_pars_fragment:Pb,envmap_pars_vertex:Fb,envmap_physical_pars_fragment:Yb,envmap_vertex:Ib,fog_vertex:zb,fog_pars_vertex:Bb,fog_fragment:Hb,fog_pars_fragment:Vb,gradientmap_pars_fragment:Gb,lightmap_pars_fragment:kb,lights_lambert_fragment:Xb,lights_lambert_pars_fragment:qb,lights_pars_begin:Wb,lights_toon_fragment:jb,lights_toon_pars_fragment:Zb,lights_phong_fragment:Qb,lights_phong_pars_fragment:Kb,lights_physical_fragment:Jb,lights_physical_pars_fragment:$b,lights_fragment_begin:t2,lights_fragment_maps:e2,lights_fragment_end:n2,logdepthbuf_fragment:i2,logdepthbuf_pars_fragment:a2,logdepthbuf_pars_vertex:s2,logdepthbuf_vertex:r2,map_fragment:o2,map_pars_fragment:l2,map_particle_fragment:c2,map_particle_pars_fragment:u2,metalnessmap_fragment:f2,metalnessmap_pars_fragment:h2,morphinstance_vertex:d2,morphcolor_vertex:p2,morphnormal_vertex:m2,morphtarget_pars_vertex:g2,morphtarget_vertex:v2,normal_fragment_begin:_2,normal_fragment_maps:y2,normal_pars_fragment:x2,normal_pars_vertex:S2,normal_vertex:M2,normalmap_pars_fragment:E2,clearcoat_normal_fragment_begin:T2,clearcoat_normal_fragment_maps:b2,clearcoat_pars_fragment:A2,iridescence_pars_fragment:w2,opaque_fragment:C2,packing:R2,premultiplied_alpha_fragment:D2,project_vertex:U2,dithering_fragment:N2,dithering_pars_fragment:L2,roughnessmap_fragment:O2,roughnessmap_pars_fragment:P2,shadowmap_pars_fragment:F2,shadowmap_pars_vertex:I2,shadowmap_vertex:z2,shadowmask_pars_fragment:B2,skinbase_vertex:H2,skinning_pars_vertex:V2,skinning_vertex:G2,skinnormal_vertex:k2,specularmap_fragment:X2,specularmap_pars_fragment:q2,tonemapping_fragment:W2,tonemapping_pars_fragment:Y2,transmission_fragment:j2,transmission_pars_fragment:Z2,uv_pars_fragment:Q2,uv_pars_vertex:K2,uv_vertex:J2,worldpos_vertex:$2,background_vert:tA,background_frag:eA,backgroundCube_vert:nA,backgroundCube_frag:iA,cube_vert:aA,cube_frag:sA,depth_vert:rA,depth_frag:oA,distanceRGBA_vert:lA,distanceRGBA_frag:cA,equirect_vert:uA,equirect_frag:fA,linedashed_vert:hA,linedashed_frag:dA,meshbasic_vert:pA,meshbasic_frag:mA,meshlambert_vert:gA,meshlambert_frag:vA,meshmatcap_vert:_A,meshmatcap_frag:yA,meshnormal_vert:xA,meshnormal_frag:SA,meshphong_vert:MA,meshphong_frag:EA,meshphysical_vert:TA,meshphysical_frag:bA,meshtoon_vert:AA,meshtoon_frag:wA,points_vert:CA,points_frag:RA,shadow_vert:DA,shadow_frag:UA,sprite_vert:NA,sprite_frag:LA},Pt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},fa={basic:{uniforms:ri([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:ri([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new le(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:ri([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:ri([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:ri([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new le(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:ri([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:ri([Pt.points,Pt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:ri([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:ri([Pt.common,Pt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:ri([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:ri([Pt.sprite,Pt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:ri([Pt.common,Pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:ri([Pt.lights,Pt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};fa.physical={uniforms:ri([fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Ou={r:0,b:0,g:0},sr=new da,OA=new ln;function PA(o,e,i,s,l,c,d){const h=new le(0);let p=c===!0?0:1,m,v,g=null,_=0,S=null;function E(L){let C=L.isScene===!0?L.background:null;return C&&C.isTexture&&(C=(L.backgroundBlurriness>0?i:e).get(C)),C}function T(L){let C=!1;const H=E(L);H===null?x(h,p):H&&H.isColor&&(x(H,1),C=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,d):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||C)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(L,C){const H=E(C);H&&(H.isCubeTexture||H.mapping===$u)?(v===void 0&&(v=new xt(new Ze(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Ro(fa.backgroundCube.uniforms),vertexShader:fa.backgroundCube.vertexShader,fragmentShader:fa.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,U,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),sr.copy(C.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),v.material.uniforms.envMap.value=H,v.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(OA.makeRotationFromEuler(sr)),v.material.toneMapped=ze.getTransfer(H.colorSpace)!==je,(g!==H||_!==H.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,g=H,_=H.version,S=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):H&&H.isTexture&&(m===void 0&&(m=new xt(new qe(2,2),new wn({name:"BackgroundMaterial",uniforms:Ro(fa.background.uniforms),vertexShader:fa.background.vertexShader,fragmentShader:fa.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=H,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.toneMapped=ze.getTransfer(H.colorSpace)!==je,H.matrixAutoUpdate===!0&&H.updateMatrix(),m.material.uniforms.uvTransform.value.copy(H.matrix),(g!==H||_!==H.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,g=H,_=H.version,S=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function x(L,C){L.getRGB(Ou,bx(o)),s.buffers.color.setClear(Ou.r,Ou.g,Ou.b,C,d)}function D(){v!==void 0&&(v.geometry.dispose(),v.material.dispose()),m!==void 0&&(m.geometry.dispose(),m.material.dispose())}return{getClearColor:function(){return h},setClearColor:function(L,C=1){h.set(L),p=C,x(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,x(h,p)},render:T,addToRenderList:M,dispose:D}}function FA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,d=!1;function h(w,B,et,it,mt){let ht=!1;const Y=g(it,et,B);c!==Y&&(c=Y,m(c.object)),ht=S(w,it,et,mt),ht&&E(w,it,et,mt),mt!==null&&e.update(mt,o.ELEMENT_ARRAY_BUFFER),(ht||d)&&(d=!1,C(w,B,et,it),mt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(mt).buffer))}function p(){return o.createVertexArray()}function m(w){return o.bindVertexArray(w)}function v(w){return o.deleteVertexArray(w)}function g(w,B,et){const it=et.wireframe===!0;let mt=s[w.id];mt===void 0&&(mt={},s[w.id]=mt);let ht=mt[B.id];ht===void 0&&(ht={},mt[B.id]=ht);let Y=ht[it];return Y===void 0&&(Y=_(p()),ht[it]=Y),Y}function _(w){const B=[],et=[],it=[];for(let mt=0;mt<i;mt++)B[mt]=0,et[mt]=0,it[mt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:et,attributeDivisors:it,object:w,attributes:{},index:null}}function S(w,B,et,it){const mt=c.attributes,ht=B.attributes;let Y=0;const ot=et.getAttributes();for(const $ in ot)if(ot[$].location>=0){const Et=mt[$];let Xt=ht[$];if(Xt===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Xt=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Xt=w.instanceColor)),Et===void 0||Et.attribute!==Xt||Xt&&Et.data!==Xt.data)return!0;Y++}return c.attributesNum!==Y||c.index!==it}function E(w,B,et,it){const mt={},ht=B.attributes;let Y=0;const ot=et.getAttributes();for(const $ in ot)if(ot[$].location>=0){let Et=ht[$];Et===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Et=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Et=w.instanceColor));const Xt={};Xt.attribute=Et,Et&&Et.data&&(Xt.data=Et.data),mt[$]=Xt,Y++}c.attributes=mt,c.attributesNum=Y,c.index=it}function T(){const w=c.newAttributes;for(let B=0,et=w.length;B<et;B++)w[B]=0}function M(w){x(w,0)}function x(w,B){const et=c.newAttributes,it=c.enabledAttributes,mt=c.attributeDivisors;et[w]=1,it[w]===0&&(o.enableVertexAttribArray(w),it[w]=1),mt[w]!==B&&(o.vertexAttribDivisor(w,B),mt[w]=B)}function D(){const w=c.newAttributes,B=c.enabledAttributes;for(let et=0,it=B.length;et<it;et++)B[et]!==w[et]&&(o.disableVertexAttribArray(et),B[et]=0)}function L(w,B,et,it,mt,ht,Y){Y===!0?o.vertexAttribIPointer(w,B,et,mt,ht):o.vertexAttribPointer(w,B,et,it,mt,ht)}function C(w,B,et,it){T();const mt=it.attributes,ht=et.getAttributes(),Y=B.defaultAttributeValues;for(const ot in ht){const $=ht[ot];if($.location>=0){let Mt=mt[ot];if(Mt===void 0&&(ot==="instanceMatrix"&&w.instanceMatrix&&(Mt=w.instanceMatrix),ot==="instanceColor"&&w.instanceColor&&(Mt=w.instanceColor)),Mt!==void 0){const Et=Mt.normalized,Xt=Mt.itemSize,re=e.get(Mt);if(re===void 0)continue;const Ne=re.buffer,O=re.type,K=re.bytesPerElement,vt=O===o.INT||O===o.UNSIGNED_INT||Mt.gpuType===dm;if(Mt.isInterleavedBufferAttribute){const ft=Mt.data,Ct=ft.stride,Ot=Mt.offset;if(ft.isInstancedInterleavedBuffer){for(let Vt=0;Vt<$.locationSize;Vt++)x($.location+Vt,ft.meshPerAttribute);w.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Vt=0;Vt<$.locationSize;Vt++)M($.location+Vt);o.bindBuffer(o.ARRAY_BUFFER,Ne);for(let Vt=0;Vt<$.locationSize;Vt++)L($.location+Vt,Xt/$.locationSize,O,Et,Ct*K,(Ot+Xt/$.locationSize*Vt)*K,vt)}else{if(Mt.isInstancedBufferAttribute){for(let ft=0;ft<$.locationSize;ft++)x($.location+ft,Mt.meshPerAttribute);w.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let ft=0;ft<$.locationSize;ft++)M($.location+ft);o.bindBuffer(o.ARRAY_BUFFER,Ne);for(let ft=0;ft<$.locationSize;ft++)L($.location+ft,Xt/$.locationSize,O,Et,Xt*K,Xt/$.locationSize*ft*K,vt)}}else if(Y!==void 0){const Et=Y[ot];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv($.location,Et);break;case 3:o.vertexAttrib3fv($.location,Et);break;case 4:o.vertexAttrib4fv($.location,Et);break;default:o.vertexAttrib1fv($.location,Et)}}}}D()}function H(){z();for(const w in s){const B=s[w];for(const et in B){const it=B[et];for(const mt in it)v(it[mt].object),delete it[mt];delete B[et]}delete s[w]}}function I(w){if(s[w.id]===void 0)return;const B=s[w.id];for(const et in B){const it=B[et];for(const mt in it)v(it[mt].object),delete it[mt];delete B[et]}delete s[w.id]}function U(w){for(const B in s){const et=s[B];if(et[w.id]===void 0)continue;const it=et[w.id];for(const mt in it)v(it[mt].object),delete it[mt];delete et[w.id]}}function z(){N(),d=!0,c!==l&&(c=l,m(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:z,resetDefaultState:N,dispose:H,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:T,enableAttribute:M,disableUnusedAttributes:D}}function IA(o,e,i){let s;function l(m){s=m}function c(m,v){o.drawArrays(s,m,v),i.update(v,s,1)}function d(m,v,g){g!==0&&(o.drawArraysInstanced(s,m,v,g),i.update(v,s,g))}function h(m,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,g);let S=0;for(let E=0;E<g;E++)S+=v[E];i.update(S,s,1)}function p(m,v,g,_){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)d(m[E],v[E],_[E]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,v,0,_,0,g);let E=0;for(let T=0;T<g;T++)E+=v[T]*_[T];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function zA(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(U){return!(U!==Zi&&s.convert(U)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(U){const z=U===Ga&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Xa&&s.convert(U)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Ba&&!z)}function p(U){if(U==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const g=i.logarithmicDepthBuffer===!0,_=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=E>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:S,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:D,maxVaryings:L,maxFragmentUniforms:C,vertexTextures:H,maxSamples:I}}function BA(o){const e=this;let i=null,s=0,l=!1,c=!1;const d=new lr,h=new me,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const S=g.length!==0||_||s!==0||l;return l=_,s=g.length,S},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,_){i=v(g,_,0)},this.setState=function(g,_,S){const E=g.clippingPlanes,T=g.clipIntersection,M=g.clipShadows,x=o.get(g);if(!l||E===null||E.length===0||c&&!M)c?v(null):m();else{const D=c?0:s,L=D*4;let C=x.clippingState||null;p.value=C,C=v(E,_,L,S);for(let H=0;H!==L;++H)C[H]=i[H];x.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=D}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(g,_,S,E){const T=g!==null?g.length:0;let M=null;if(T!==0){if(M=p.value,E!==!0||M===null){const x=S+T*4,D=_.matrixWorldInverse;h.getNormalMatrix(D),(M===null||M.length<x)&&(M=new Float32Array(x));for(let L=0,C=S;L!==T;++L,C+=4)d.copy(g[L]).applyMatrix4(D,h),d.normal.toArray(M,C),M[C+3]=d.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function HA(o){let e=new WeakMap;function i(d,h){return h===Up?d.mapping=To:h===Np&&(d.mapping=bo),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Up||h===Np)if(e.has(d)){const p=e.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new VT(p.height);return m.fromEquirectangularTexture(o,d),e.set(d,m),d.addEventListener("dispose",l),i(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const yo=4,Cy=[.125,.215,.35,.446,.526,.582],fr=20,up=new wm,Ry=new le;let fp=null,hp=0,dp=0,pp=!1;const cr=(1+Math.sqrt(5))/2,go=1/cr,Dy=[new G(-cr,go,0),new G(cr,go,0),new G(-go,0,cr),new G(go,0,cr),new G(0,cr,-go),new G(0,cr,go),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class Uy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){fp=this._renderer.getRenderTarget(),hp=this._renderer.getActiveCubeFace(),dp=this._renderer.getActiveMipmapLevel(),pp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ly(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fp,hp,dp),this._renderer.xr.enabled=pp,e.scissorTest=!1,Pu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===To||e.mapping===bo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fp=this._renderer.getRenderTarget(),hp=this._renderer.getActiveCubeFace(),dp=this._renderer.getActiveMipmapLevel(),pp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ha,minFilter:ha,generateMipmaps:!1,type:Ga,format:Zi,colorSpace:Co,depthBuffer:!1},l=Ny(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ny(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=VA(c)),this._blurMaterial=GA(c,e,i)}return l}_compileMaterial(e){const i=new xt(this._lodPlanes[0],e);this._renderer.compile(i,up)}_sceneToCubeUV(e,i,s,l){const h=new Ti(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,_=v.toneMapping;v.getClearColor(Ry),v.toneMapping=Cs,v.autoClear=!1;const S=new mn({name:"PMREM.Background",side:oi,depthWrite:!1,depthTest:!1}),E=new xt(new Ze,S);let T=!1;const M=e.background;M?M.isColor&&(S.color.copy(M),e.background=null,T=!0):(S.color.copy(Ry),T=!0);for(let x=0;x<6;x++){const D=x%3;D===0?(h.up.set(0,p[x],0),h.lookAt(m[x],0,0)):D===1?(h.up.set(0,0,p[x]),h.lookAt(0,m[x],0)):(h.up.set(0,p[x],0),h.lookAt(0,0,m[x]));const L=this._cubeSize;Pu(l,D*L,x>2?L:0,L,L),v.setRenderTarget(l),T&&v.render(E,h),v.render(e,h)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=_,v.autoClear=g,e.background=M}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===To||e.mapping===bo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ly());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new xt(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;Pu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(d,up)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=Dy[(l-c-1)%Dy.length];this._blur(e,c-1,c,d,h)}i.autoClear=s}_blur(e,i,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",c),this._halfBlur(d,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,d,h){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new xt(this._lodPlanes[l],m),_=m.uniforms,S=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*fr-1),T=c/E,M=isFinite(c)?1+Math.floor(v*T):fr;M>fr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${fr}`);const x=[];let D=0;for(let U=0;U<fr;++U){const z=U/T,N=Math.exp(-z*z/2);x.push(N),U===0?D+=N:U<M&&(D+=2*N)}for(let U=0;U<x.length;U++)x[U]=x[U]/D;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=x,_.latitudinal.value=d==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:L}=this;_.dTheta.value=E,_.mipInt.value=L-s;const C=this._sizeLods[l],H=3*C*(l>L-yo?l-L+yo:0),I=4*(this._cubeSize-C);Pu(i,H,I,3*C,2*C),p.setRenderTarget(i),p.render(g,up)}}function VA(o){const e=[],i=[],s=[];let l=o;const c=o-yo+1+Cy.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let p=1/h;d>o-yo?p=Cy[d-o+yo-1]:d===0&&(p=0),s.push(p);const m=1/(h-2),v=-m,g=1+m,_=[v,v,g,v,g,g,v,v,g,g,v,g],S=6,E=6,T=3,M=2,x=1,D=new Float32Array(T*E*S),L=new Float32Array(M*E*S),C=new Float32Array(x*E*S);for(let I=0;I<S;I++){const U=I%3*2/3-1,z=I>2?0:-1,N=[U,z,0,U+2/3,z,0,U+2/3,z+1,0,U,z,0,U+2/3,z+1,0,U,z+1,0];D.set(N,T*E*I),L.set(_,M*E*I);const w=[I,I,I,I,I,I];C.set(w,x*E*I)}const H=new Zn;H.setAttribute("position",new bi(D,T)),H.setAttribute("uv",new bi(L,M)),H.setAttribute("faceIndex",new bi(C,x)),e.push(H),l>yo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Ny(o,e,i){const s=new Qi(o,e,i);return s.texture.mapping=$u,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Pu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function GA(o,e,i){const s=new Float32Array(fr),l=new G(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Rm(),fragmentShader:`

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
		`,blending:Va,depthTest:!1,depthWrite:!1})}function Ly(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rm(),fragmentShader:`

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
		`,blending:Va,depthTest:!1,depthWrite:!1})}function Oy(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Va,depthTest:!1,depthWrite:!1})}function Rm(){return`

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
	`}function kA(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const p=h.mapping,m=p===Up||p===Np,v=p===To||p===bo;if(m||v){let g=e.get(h);const _=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return i===null&&(i=new Uy(o)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{const S=h.image;return m&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new Uy(o)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",c),g.texture):null}}}return h}function l(h){let p=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function XA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&_o("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function qA(o,e,i,s){const l={},c=new WeakMap;function d(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",d),delete l[_.id];const S=c.get(_);S&&(e.remove(S),c.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(g,_){return l[_.id]===!0||(_.addEventListener("dispose",d),l[_.id]=!0,i.memory.geometries++),_}function p(g){const _=g.attributes;for(const S in _)e.update(_[S],o.ARRAY_BUFFER)}function m(g){const _=[],S=g.index,E=g.attributes.position;let T=0;if(S!==null){const D=S.array;T=S.version;for(let L=0,C=D.length;L<C;L+=3){const H=D[L+0],I=D[L+1],U=D[L+2];_.push(H,I,I,U,U,H)}}else if(E!==void 0){const D=E.array;T=E.version;for(let L=0,C=D.length/3-1;L<C;L+=3){const H=L+0,I=L+1,U=L+2;_.push(H,I,I,U,U,H)}}else return;const M=new(yx(_)?Tx:Ex)(_,1);M.version=T;const x=c.get(g);x&&e.remove(x),c.set(g,M)}function v(g){const _=c.get(g);if(_){const S=g.index;S!==null&&_.version<S.version&&m(g)}else m(g);return c.get(g)}return{get:h,update:p,getWireframeAttribute:v}}function WA(o,e,i){let s;function l(_){s=_}let c,d;function h(_){c=_.type,d=_.bytesPerElement}function p(_,S){o.drawElements(s,S,c,_*d),i.update(S,s,1)}function m(_,S,E){E!==0&&(o.drawElementsInstanced(s,S,c,_*d,E),i.update(S,s,E))}function v(_,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,c,_,0,E);let M=0;for(let x=0;x<E;x++)M+=S[x];i.update(M,s,1)}function g(_,S,E,T){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<_.length;x++)m(_[x]/d,S[x],T[x]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,c,_,0,T,0,E);let x=0;for(let D=0;D<E;D++)x+=S[D]*T[D];i.update(x,s,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function YA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(c/3);break;case o.LINES:i.lines+=h*(c/2);break;case o.LINE_STRIP:i.lines+=h*(c-1);break;case o.LINE_LOOP:i.lines+=h*c;break;case o.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function jA(o,e,i){const s=new WeakMap,l=new Qe;function c(d,h,p){const m=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=v!==void 0?v.length:0;let _=s.get(h);if(_===void 0||_.count!==g){let w=function(){z.dispose(),s.delete(h),h.removeEventListener("dispose",w)};var S=w;_!==void 0&&_.texture.dispose();const E=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let C=0;E===!0&&(C=1),T===!0&&(C=2),M===!0&&(C=3);let H=h.attributes.position.count*C,I=1;H>e.maxTextureSize&&(I=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const U=new Float32Array(H*I*4*g),z=new Sx(U,H,I,g);z.type=Ba,z.needsUpdate=!0;const N=C*4;for(let B=0;B<g;B++){const et=x[B],it=D[B],mt=L[B],ht=H*I*4*B;for(let Y=0;Y<et.count;Y++){const ot=Y*N;E===!0&&(l.fromBufferAttribute(et,Y),U[ht+ot+0]=l.x,U[ht+ot+1]=l.y,U[ht+ot+2]=l.z,U[ht+ot+3]=0),T===!0&&(l.fromBufferAttribute(it,Y),U[ht+ot+4]=l.x,U[ht+ot+5]=l.y,U[ht+ot+6]=l.z,U[ht+ot+7]=0),M===!0&&(l.fromBufferAttribute(mt,Y),U[ht+ot+8]=l.x,U[ht+ot+9]=l.y,U[ht+ot+10]=l.z,U[ht+ot+11]=mt.itemSize===4?l.w:1)}}_={count:g,texture:z,size:new se(H,I)},s.set(h,_),h.addEventListener("dispose",w)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const T=h.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:c}}function ZA(o,e,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,v=p.geometry,g=e.get(p,v);if(l.get(g)!==m&&(e.update(g),l.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const _=p.skeleton;l.get(_)!==m&&(_.update(),l.set(_,m))}return g}function d(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:d}}const Nx=new li,Py=new Cx(1,1),Lx=new Sx,Ox=new AT,Px=new wx,Fy=[],Iy=[],zy=new Float32Array(16),By=new Float32Array(9),Hy=new Float32Array(4);function Fo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=Fy[l];if(c===void 0&&(c=new Float32Array(l),Fy[l]=c),e!==0){s.toArray(c,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(c,h)}return c}function Un(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Nn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function nf(o,e){let i=Iy[e];i===void 0&&(i=new Int32Array(e),Iy[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function QA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function KA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Un(i,e))return;o.uniform2fv(this.addr,e),Nn(i,e)}}function JA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Un(i,e))return;o.uniform3fv(this.addr,e),Nn(i,e)}}function $A(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Un(i,e))return;o.uniform4fv(this.addr,e),Nn(i,e)}}function tw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Un(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Nn(i,e)}else{if(Un(i,s))return;Hy.set(s),o.uniformMatrix2fv(this.addr,!1,Hy),Nn(i,s)}}function ew(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Un(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Nn(i,e)}else{if(Un(i,s))return;By.set(s),o.uniformMatrix3fv(this.addr,!1,By),Nn(i,s)}}function nw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Un(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Nn(i,e)}else{if(Un(i,s))return;zy.set(s),o.uniformMatrix4fv(this.addr,!1,zy),Nn(i,s)}}function iw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function aw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Un(i,e))return;o.uniform2iv(this.addr,e),Nn(i,e)}}function sw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Un(i,e))return;o.uniform3iv(this.addr,e),Nn(i,e)}}function rw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Un(i,e))return;o.uniform4iv(this.addr,e),Nn(i,e)}}function ow(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function lw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Un(i,e))return;o.uniform2uiv(this.addr,e),Nn(i,e)}}function cw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Un(i,e))return;o.uniform3uiv(this.addr,e),Nn(i,e)}}function uw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Un(i,e))return;o.uniform4uiv(this.addr,e),Nn(i,e)}}function fw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Py.compareFunction=_x,c=Py):c=Nx,i.setTexture2D(e||c,l)}function hw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Ox,l)}function dw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Px,l)}function pw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Lx,l)}function mw(o){switch(o){case 5126:return QA;case 35664:return KA;case 35665:return JA;case 35666:return $A;case 35674:return tw;case 35675:return ew;case 35676:return nw;case 5124:case 35670:return iw;case 35667:case 35671:return aw;case 35668:case 35672:return sw;case 35669:case 35673:return rw;case 5125:return ow;case 36294:return lw;case 36295:return cw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return fw;case 35679:case 36299:case 36307:return hw;case 35680:case 36300:case 36308:case 36293:return dw;case 36289:case 36303:case 36311:case 36292:return pw}}function gw(o,e){o.uniform1fv(this.addr,e)}function vw(o,e){const i=Fo(e,this.size,2);o.uniform2fv(this.addr,i)}function _w(o,e){const i=Fo(e,this.size,3);o.uniform3fv(this.addr,i)}function yw(o,e){const i=Fo(e,this.size,4);o.uniform4fv(this.addr,i)}function xw(o,e){const i=Fo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function Sw(o,e){const i=Fo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Mw(o,e){const i=Fo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Ew(o,e){o.uniform1iv(this.addr,e)}function Tw(o,e){o.uniform2iv(this.addr,e)}function bw(o,e){o.uniform3iv(this.addr,e)}function Aw(o,e){o.uniform4iv(this.addr,e)}function ww(o,e){o.uniform1uiv(this.addr,e)}function Cw(o,e){o.uniform2uiv(this.addr,e)}function Rw(o,e){o.uniform3uiv(this.addr,e)}function Dw(o,e){o.uniform4uiv(this.addr,e)}function Uw(o,e,i){const s=this.cache,l=e.length,c=nf(i,l);Un(s,c)||(o.uniform1iv(this.addr,c),Nn(s,c));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||Nx,c[d])}function Nw(o,e,i){const s=this.cache,l=e.length,c=nf(i,l);Un(s,c)||(o.uniform1iv(this.addr,c),Nn(s,c));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||Ox,c[d])}function Lw(o,e,i){const s=this.cache,l=e.length,c=nf(i,l);Un(s,c)||(o.uniform1iv(this.addr,c),Nn(s,c));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||Px,c[d])}function Ow(o,e,i){const s=this.cache,l=e.length,c=nf(i,l);Un(s,c)||(o.uniform1iv(this.addr,c),Nn(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||Lx,c[d])}function Pw(o){switch(o){case 5126:return gw;case 35664:return vw;case 35665:return _w;case 35666:return yw;case 35674:return xw;case 35675:return Sw;case 35676:return Mw;case 5124:case 35670:return Ew;case 35667:case 35671:return Tw;case 35668:case 35672:return bw;case 35669:case 35673:return Aw;case 5125:return ww;case 36294:return Cw;case 36295:return Rw;case 36296:return Dw;case 35678:case 36198:case 36298:case 36306:case 35682:return Uw;case 35679:case 36299:case 36307:return Nw;case 35680:case 36300:case 36308:case 36293:return Lw;case 36289:case 36303:case 36311:case 36292:return Ow}}class Fw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=mw(i.type)}}class Iw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Pw(i.type)}}class zw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(e,i[h.id],s)}}}const mp=/(\w+)(\])?(\[|\.)?/g;function Vy(o,e){o.seq.push(e),o.map[e.id]=e}function Bw(o,e,i){const s=o.name,l=s.length;for(mp.lastIndex=0;;){const c=mp.exec(s),d=mp.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){Vy(i,m===void 0?new Fw(h,o,e):new Iw(h,o,e));break}else{let g=i.map[h];g===void 0&&(g=new zw(h),Vy(i,g)),i=g}}}class ku{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),d=e.getUniformLocation(i,c.name);Bw(c,d,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function Gy(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const Hw=37297;let Vw=0;function Gw(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const ky=new me;function kw(o){ze._getMatrix(ky,ze.workingColorSpace,o);const e=`mat3( ${ky.elements.map(i=>i.toFixed(4))} )`;switch(ze.getTransfer(o)){case Yu:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Xy(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+Gw(o.getShaderSource(e),d)}else return l}function Xw(o,e){const i=kw(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function qw(o,e){let i;switch(e){case zE:i="Linear";break;case BE:i="Reinhard";break;case HE:i="Cineon";break;case sx:i="ACESFilmic";break;case GE:i="AgX";break;case kE:i="Neutral";break;case VE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Fu=new G;function Ww(){ze.getLuminanceCoefficients(Fu);const o=Fu.x.toFixed(4),e=Fu.y.toFixed(4),i=Fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yw(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pl).join(`
`)}function jw(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function Zw(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),d=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function Pl(o){return o!==""}function qy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qw=/^[ \t]*#include +<([\w\d./]+)>/gm;function lm(o){return o.replace(Qw,Jw)}const Kw=new Map;function Jw(o,e){let i=ve[e];if(i===void 0){const s=Kw.get(e);if(s!==void 0)i=ve[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return lm(i)}const $w=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yy(o){return o.replace($w,tC)}function tC(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function jy(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function eC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ix?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===vE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===za&&(e="SHADOWMAP_TYPE_VSM"),e}function nC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case To:case bo:e="ENVMAP_TYPE_CUBE";break;case $u:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case bo:e="ENVMAP_MODE_REFRACTION";break}return e}function aC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case ax:e="ENVMAP_BLENDING_MULTIPLY";break;case FE:e="ENVMAP_BLENDING_MIX";break;case IE:e="ENVMAP_BLENDING_ADD";break}return e}function sC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function rC(o,e,i,s){const l=o.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=eC(i),m=nC(i),v=iC(i),g=aC(i),_=sC(i),S=Yw(i),E=jw(c),T=l.createProgram();let M,x,D=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Pl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Pl).join(`
`),x.length>0&&(x+=`
`)):(M=[jy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pl).join(`
`),x=[jy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Cs?"#define TONE_MAPPING":"",i.toneMapping!==Cs?ve.tonemapping_pars_fragment:"",i.toneMapping!==Cs?qw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,Xw("linearToOutputTexel",i.outputColorSpace),Ww(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Pl).join(`
`)),d=lm(d),d=qy(d,i),d=Wy(d,i),h=lm(h),h=qy(h,i),h=Wy(h,i),d=Yy(d),h=Yy(h),i.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===ty?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ty?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=D+M+d,C=D+x+h,H=Gy(l,l.VERTEX_SHADER,L),I=Gy(l,l.FRAGMENT_SHADER,C);l.attachShader(T,H),l.attachShader(T,I),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function U(B){if(o.debug.checkShaderErrors){const et=l.getProgramInfoLog(T).trim(),it=l.getShaderInfoLog(H).trim(),mt=l.getShaderInfoLog(I).trim();let ht=!0,Y=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(ht=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,H,I);else{const ot=Xy(l,H,"vertex"),$=Xy(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+et+`
`+ot+`
`+$)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(it===""||mt==="")&&(Y=!1);Y&&(B.diagnostics={runnable:ht,programLog:et,vertexShader:{log:it,prefix:M},fragmentShader:{log:mt,prefix:x}})}l.deleteShader(H),l.deleteShader(I),z=new ku(l,T),N=Zw(l,T)}let z;this.getUniforms=function(){return z===void 0&&U(this),z};let N;this.getAttributes=function(){return N===void 0&&U(this),N};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(T,Hw)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Vw++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=H,this.fragmentShader=I,this}let oC=0;class lC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new cC(e),i.set(e,s)),s}}class cC{constructor(e){this.id=oC++,this.code=e,this.usedTimes=0}}function uC(o,e,i,s,l,c,d){const h=new Sm,p=new lC,m=new Set,v=[],g=l.logarithmicDepthBuffer,_=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(N){return m.add(N),N===0?"uv":`uv${N}`}function M(N,w,B,et,it){const mt=et.fog,ht=it.geometry,Y=N.isMeshStandardMaterial?et.environment:null,ot=(N.isMeshStandardMaterial?i:e).get(N.envMap||Y),$=ot&&ot.mapping===$u?ot.image.height:null,Mt=E[N.type];N.precision!==null&&(S=l.getMaxPrecision(N.precision),S!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",S,"instead."));const Et=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Xt=Et!==void 0?Et.length:0;let re=0;ht.morphAttributes.position!==void 0&&(re=1),ht.morphAttributes.normal!==void 0&&(re=2),ht.morphAttributes.color!==void 0&&(re=3);let Ne,O,K,vt;if(Mt){const Le=fa[Mt];Ne=Le.vertexShader,O=Le.fragmentShader}else Ne=N.vertexShader,O=N.fragmentShader,p.update(N),K=p.getVertexShaderID(N),vt=p.getFragmentShaderID(N);const ft=o.getRenderTarget(),Ct=o.state.buffers.depth.getReversed(),Ot=it.isInstancedMesh===!0,Vt=it.isBatchedMesh===!0,At=!!N.map,Dt=!!N.matcap,Be=!!ot,k=!!N.aoMap,Cn=!!N.lightMap,ue=!!N.bumpMap,te=!!N.normalMap,Ut=!!N.displacementMap,Ae=!!N.emissiveMap,jt=!!N.metalnessMap,P=!!N.roughnessMap,A=N.anisotropy>0,at=N.clearcoat>0,_t=N.dispersion>0,St=N.iridescence>0,gt=N.sheen>0,Zt=N.transmission>0,Ft=A&&!!N.anisotropyMap,Bt=at&&!!N.clearcoatMap,xe=at&&!!N.clearcoatNormalMap,bt=at&&!!N.clearcoatRoughnessMap,qt=St&&!!N.iridescenceMap,ee=St&&!!N.iridescenceThicknessMap,ae=gt&&!!N.sheenColorMap,kt=gt&&!!N.sheenRoughnessMap,ye=!!N.specularMap,he=!!N.specularColorMap,We=!!N.specularIntensityMap,X=Zt&&!!N.transmissionMap,It=Zt&&!!N.thicknessMap,ut=!!N.gradientMap,yt=!!N.alphaMap,zt=N.alphaTest>0,Ht=!!N.alphaHash,fe=!!N.extensions;let cn=Cs;N.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(cn=o.toneMapping);const Ln={shaderID:Mt,shaderType:N.type,shaderName:N.name,vertexShader:Ne,fragmentShader:O,defines:N.defines,customVertexShaderID:K,customFragmentShaderID:vt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:S,batching:Vt,batchingColor:Vt&&it._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&it.instanceColor!==null,instancingMorph:Ot&&it.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ft===null?o.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Co,alphaToCoverage:!!N.alphaToCoverage,map:At,matcap:Dt,envMap:Be,envMapMode:Be&&ot.mapping,envMapCubeUVHeight:$,aoMap:k,lightMap:Cn,bumpMap:ue,normalMap:te,displacementMap:_&&Ut,emissiveMap:Ae,normalMapObjectSpace:te&&N.normalMapType===YE,normalMapTangentSpace:te&&N.normalMapType===vx,metalnessMap:jt,roughnessMap:P,anisotropy:A,anisotropyMap:Ft,clearcoat:at,clearcoatMap:Bt,clearcoatNormalMap:xe,clearcoatRoughnessMap:bt,dispersion:_t,iridescence:St,iridescenceMap:qt,iridescenceThicknessMap:ee,sheen:gt,sheenColorMap:ae,sheenRoughnessMap:kt,specularMap:ye,specularColorMap:he,specularIntensityMap:We,transmission:Zt,transmissionMap:X,thicknessMap:It,gradientMap:ut,opaque:N.transparent===!1&&N.blending===xo&&N.alphaToCoverage===!1,alphaMap:yt,alphaTest:zt,alphaHash:Ht,combine:N.combine,mapUv:At&&T(N.map.channel),aoMapUv:k&&T(N.aoMap.channel),lightMapUv:Cn&&T(N.lightMap.channel),bumpMapUv:ue&&T(N.bumpMap.channel),normalMapUv:te&&T(N.normalMap.channel),displacementMapUv:Ut&&T(N.displacementMap.channel),emissiveMapUv:Ae&&T(N.emissiveMap.channel),metalnessMapUv:jt&&T(N.metalnessMap.channel),roughnessMapUv:P&&T(N.roughnessMap.channel),anisotropyMapUv:Ft&&T(N.anisotropyMap.channel),clearcoatMapUv:Bt&&T(N.clearcoatMap.channel),clearcoatNormalMapUv:xe&&T(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&T(N.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&T(N.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&T(N.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&T(N.sheenColorMap.channel),sheenRoughnessMapUv:kt&&T(N.sheenRoughnessMap.channel),specularMapUv:ye&&T(N.specularMap.channel),specularColorMapUv:he&&T(N.specularColorMap.channel),specularIntensityMapUv:We&&T(N.specularIntensityMap.channel),transmissionMapUv:X&&T(N.transmissionMap.channel),thicknessMapUv:It&&T(N.thicknessMap.channel),alphaMapUv:yt&&T(N.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(te||A),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:it.isPoints===!0&&!!ht.attributes.uv&&(At||yt),fog:!!mt,useFog:N.fog===!0,fogExp2:!!mt&&mt.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Ct,skinning:it.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Xt,morphTextureStride:re,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:cn,decodeVideoTexture:At&&N.map.isVideoTexture===!0&&ze.getTransfer(N.map.colorSpace)===je,decodeVideoTextureEmissive:Ae&&N.emissiveMap.isVideoTexture===!0&&ze.getTransfer(N.emissiveMap.colorSpace)===je,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===xn,flipSided:N.side===oi,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:fe&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&N.extensions.multiDraw===!0||Vt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Ln.vertexUv1s=m.has(1),Ln.vertexUv2s=m.has(2),Ln.vertexUv3s=m.has(3),m.clear(),Ln}function x(N){const w=[];if(N.shaderID?w.push(N.shaderID):(w.push(N.customVertexShaderID),w.push(N.customFragmentShaderID)),N.defines!==void 0)for(const B in N.defines)w.push(B),w.push(N.defines[B]);return N.isRawShaderMaterial===!1&&(D(w,N),L(w,N),w.push(o.outputColorSpace)),w.push(N.customProgramCacheKey),w.join()}function D(N,w){N.push(w.precision),N.push(w.outputColorSpace),N.push(w.envMapMode),N.push(w.envMapCubeUVHeight),N.push(w.mapUv),N.push(w.alphaMapUv),N.push(w.lightMapUv),N.push(w.aoMapUv),N.push(w.bumpMapUv),N.push(w.normalMapUv),N.push(w.displacementMapUv),N.push(w.emissiveMapUv),N.push(w.metalnessMapUv),N.push(w.roughnessMapUv),N.push(w.anisotropyMapUv),N.push(w.clearcoatMapUv),N.push(w.clearcoatNormalMapUv),N.push(w.clearcoatRoughnessMapUv),N.push(w.iridescenceMapUv),N.push(w.iridescenceThicknessMapUv),N.push(w.sheenColorMapUv),N.push(w.sheenRoughnessMapUv),N.push(w.specularMapUv),N.push(w.specularColorMapUv),N.push(w.specularIntensityMapUv),N.push(w.transmissionMapUv),N.push(w.thicknessMapUv),N.push(w.combine),N.push(w.fogExp2),N.push(w.sizeAttenuation),N.push(w.morphTargetsCount),N.push(w.morphAttributeCount),N.push(w.numDirLights),N.push(w.numPointLights),N.push(w.numSpotLights),N.push(w.numSpotLightMaps),N.push(w.numHemiLights),N.push(w.numRectAreaLights),N.push(w.numDirLightShadows),N.push(w.numPointLightShadows),N.push(w.numSpotLightShadows),N.push(w.numSpotLightShadowsWithMaps),N.push(w.numLightProbes),N.push(w.shadowMapType),N.push(w.toneMapping),N.push(w.numClippingPlanes),N.push(w.numClipIntersection),N.push(w.depthPacking)}function L(N,w){h.disableAll(),w.supportsVertexTextures&&h.enable(0),w.instancing&&h.enable(1),w.instancingColor&&h.enable(2),w.instancingMorph&&h.enable(3),w.matcap&&h.enable(4),w.envMap&&h.enable(5),w.normalMapObjectSpace&&h.enable(6),w.normalMapTangentSpace&&h.enable(7),w.clearcoat&&h.enable(8),w.iridescence&&h.enable(9),w.alphaTest&&h.enable(10),w.vertexColors&&h.enable(11),w.vertexAlphas&&h.enable(12),w.vertexUv1s&&h.enable(13),w.vertexUv2s&&h.enable(14),w.vertexUv3s&&h.enable(15),w.vertexTangents&&h.enable(16),w.anisotropy&&h.enable(17),w.alphaHash&&h.enable(18),w.batching&&h.enable(19),w.dispersion&&h.enable(20),w.batchingColor&&h.enable(21),N.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reverseDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),N.push(h.mask)}function C(N){const w=E[N.type];let B;if(w){const et=fa[w];B=Qu.clone(et.uniforms)}else B=N.uniforms;return B}function H(N,w){let B;for(let et=0,it=v.length;et<it;et++){const mt=v[et];if(mt.cacheKey===w){B=mt,++B.usedTimes;break}}return B===void 0&&(B=new rC(o,w,N,c),v.push(B)),B}function I(N){if(--N.usedTimes===0){const w=v.indexOf(N);v[w]=v[v.length-1],v.pop(),N.destroy()}}function U(N){p.remove(N)}function z(){p.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:C,acquireProgram:H,releaseProgram:I,releaseShaderCache:U,programs:v,dispose:z}}function fC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function hC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Zy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Qy(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function d(g,_,S,E,T,M){let x=o[e];return x===void 0?(x={id:g.id,object:g,geometry:_,material:S,groupOrder:E,renderOrder:g.renderOrder,z:T,group:M},o[e]=x):(x.id=g.id,x.object=g,x.geometry=_,x.material=S,x.groupOrder=E,x.renderOrder=g.renderOrder,x.z=T,x.group=M),e++,x}function h(g,_,S,E,T,M){const x=d(g,_,S,E,T,M);S.transmission>0?s.push(x):S.transparent===!0?l.push(x):i.push(x)}function p(g,_,S,E,T,M){const x=d(g,_,S,E,T,M);S.transmission>0?s.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function m(g,_){i.length>1&&i.sort(g||hC),s.length>1&&s.sort(_||Zy),l.length>1&&l.sort(_||Zy)}function v(){for(let g=e,_=o.length;g<_;g++){const S=o[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:h,unshift:p,finish:v,sort:m}}function dC(){let o=new WeakMap;function e(s,l){const c=o.get(s);let d;return c===void 0?(d=new Qy,o.set(s,[d])):l>=c.length?(d=new Qy,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function pC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new G,color:new le};break;case"SpotLight":i={position:new G,direction:new G,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new G,color:new le,distance:0,decay:0};break;case"HemisphereLight":i={direction:new G,skyColor:new le,groundColor:new le};break;case"RectAreaLight":i={color:new le,position:new G,halfWidth:new G,halfHeight:new G};break}return o[e.id]=i,i}}}function mC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let gC=0;function vC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function _C(o){const e=new pC,i=mC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new G);const l=new G,c=new ln,d=new ln;function h(m){let v=0,g=0,_=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let S=0,E=0,T=0,M=0,x=0,D=0,L=0,C=0,H=0,I=0,U=0;m.sort(vC);for(let N=0,w=m.length;N<w;N++){const B=m[N],et=B.color,it=B.intensity,mt=B.distance,ht=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)v+=et.r*it,g+=et.g*it,_+=et.b*it;else if(B.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(B.sh.coefficients[Y],it);U++}else if(B.isDirectionalLight){const Y=e.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ot=B.shadow,$=i.get(B);$.shadowIntensity=ot.intensity,$.shadowBias=ot.bias,$.shadowNormalBias=ot.normalBias,$.shadowRadius=ot.radius,$.shadowMapSize=ot.mapSize,s.directionalShadow[S]=$,s.directionalShadowMap[S]=ht,s.directionalShadowMatrix[S]=B.shadow.matrix,D++}s.directional[S]=Y,S++}else if(B.isSpotLight){const Y=e.get(B);Y.position.setFromMatrixPosition(B.matrixWorld),Y.color.copy(et).multiplyScalar(it),Y.distance=mt,Y.coneCos=Math.cos(B.angle),Y.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Y.decay=B.decay,s.spot[T]=Y;const ot=B.shadow;if(B.map&&(s.spotLightMap[H]=B.map,H++,ot.updateMatrices(B),B.castShadow&&I++),s.spotLightMatrix[T]=ot.matrix,B.castShadow){const $=i.get(B);$.shadowIntensity=ot.intensity,$.shadowBias=ot.bias,$.shadowNormalBias=ot.normalBias,$.shadowRadius=ot.radius,$.shadowMapSize=ot.mapSize,s.spotShadow[T]=$,s.spotShadowMap[T]=ht,C++}T++}else if(B.isRectAreaLight){const Y=e.get(B);Y.color.copy(et).multiplyScalar(it),Y.halfWidth.set(B.width*.5,0,0),Y.halfHeight.set(0,B.height*.5,0),s.rectArea[M]=Y,M++}else if(B.isPointLight){const Y=e.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),Y.distance=B.distance,Y.decay=B.decay,B.castShadow){const ot=B.shadow,$=i.get(B);$.shadowIntensity=ot.intensity,$.shadowBias=ot.bias,$.shadowNormalBias=ot.normalBias,$.shadowRadius=ot.radius,$.shadowMapSize=ot.mapSize,$.shadowCameraNear=ot.camera.near,$.shadowCameraFar=ot.camera.far,s.pointShadow[E]=$,s.pointShadowMap[E]=ht,s.pointShadowMatrix[E]=B.shadow.matrix,L++}s.point[E]=Y,E++}else if(B.isHemisphereLight){const Y=e.get(B);Y.skyColor.copy(B.color).multiplyScalar(it),Y.groundColor.copy(B.groundColor).multiplyScalar(it),s.hemi[x]=Y,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_FLOAT_1,s.rectAreaLTC2=Pt.LTC_FLOAT_2):(s.rectAreaLTC1=Pt.LTC_HALF_1,s.rectAreaLTC2=Pt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=_;const z=s.hash;(z.directionalLength!==S||z.pointLength!==E||z.spotLength!==T||z.rectAreaLength!==M||z.hemiLength!==x||z.numDirectionalShadows!==D||z.numPointShadows!==L||z.numSpotShadows!==C||z.numSpotMaps!==H||z.numLightProbes!==U)&&(s.directional.length=S,s.spot.length=T,s.rectArea.length=M,s.point.length=E,s.hemi.length=x,s.directionalShadow.length=D,s.directionalShadowMap.length=D,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=D,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=C+H-I,s.spotLightMap.length=H,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=U,z.directionalLength=S,z.pointLength=E,z.spotLength=T,z.rectAreaLength=M,z.hemiLength=x,z.numDirectionalShadows=D,z.numPointShadows=L,z.numSpotShadows=C,z.numSpotMaps=H,z.numLightProbes=U,s.version=gC++)}function p(m,v){let g=0,_=0,S=0,E=0,T=0;const M=v.matrixWorldInverse;for(let x=0,D=m.length;x<D;x++){const L=m[x];if(L.isDirectionalLight){const C=s.directional[g];C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),g++}else if(L.isSpotLight){const C=s.spot[S];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),S++}else if(L.isRectAreaLight){const C=s.rectArea[E];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),d.identity(),c.copy(L.matrixWorld),c.premultiply(M),d.extractRotation(c),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(d),C.halfHeight.applyMatrix4(d),E++}else if(L.isPointLight){const C=s.point[_];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),_++}else if(L.isHemisphereLight){const C=s.hemi[T];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(M),T++}}}return{setup:h,setupView:p,state:s}}function Ky(o){const e=new _C(o),i=[],s=[];function l(v){m.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function d(v){s.push(v)}function h(){e.setup(i)}function p(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:d}}function yC(o){let e=new WeakMap;function i(l,c=0){const d=e.get(l);let h;return d===void 0?(h=new Ky(o),e.set(l,[h])):c>=d.length?(h=new Ky(o),d.push(h)):h=d[c],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const xC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SC=`uniform sampler2D shadow_pass;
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
}`;function MC(o,e,i){let s=new Em;const l=new se,c=new se,d=new Qe,h=new qT({depthPacking:WE}),p=new WT,m={},v=i.maxTextureSize,g={[Rs]:oi,[oi]:Rs,[xn]:xn},_=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:xC,fragmentShader:SC}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const E=new Zn;E.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new xt(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ix;let x=this.type;this.render=function(I,U,z){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;const N=o.getRenderTarget(),w=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),et=o.state;et.setBlending(Va),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const it=x!==za&&this.type===za,mt=x===za&&this.type!==za;for(let ht=0,Y=I.length;ht<Y;ht++){const ot=I[ht],$=ot.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;l.copy($.mapSize);const Mt=$.getFrameExtents();if(l.multiply(Mt),c.copy($.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/Mt.x),l.x=c.x*Mt.x,$.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/Mt.y),l.y=c.y*Mt.y,$.mapSize.y=c.y)),$.map===null||it===!0||mt===!0){const Xt=this.type!==za?{minFilter:Fi,magFilter:Fi}:{};$.map!==null&&$.map.dispose(),$.map=new Qi(l.x,l.y,Xt),$.map.texture.name=ot.name+".shadowMap",$.camera.updateProjectionMatrix()}o.setRenderTarget($.map),o.clear();const Et=$.getViewportCount();for(let Xt=0;Xt<Et;Xt++){const re=$.getViewport(Xt);d.set(c.x*re.x,c.y*re.y,c.x*re.z,c.y*re.w),et.viewport(d),$.updateMatrices(ot,Xt),s=$.getFrustum(),C(U,z,$.camera,ot,this.type)}$.isPointLightShadow!==!0&&this.type===za&&D($,z),$.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(N,w,B)};function D(I,U){const z=e.update(T);_.defines.VSM_SAMPLES!==I.blurSamples&&(_.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Qi(l.x,l.y)),_.uniforms.shadow_pass.value=I.map.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(U,null,z,_,T,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(U,null,z,S,T,null)}function L(I,U,z,N){let w=null;const B=z.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(B!==void 0)w=B;else if(w=z.isPointLight===!0?p:h,o.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const et=w.uuid,it=U.uuid;let mt=m[et];mt===void 0&&(mt={},m[et]=mt);let ht=mt[it];ht===void 0&&(ht=w.clone(),mt[it]=ht,U.addEventListener("dispose",H)),w=ht}if(w.visible=U.visible,w.wireframe=U.wireframe,N===za?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:g[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const et=o.properties.get(w);et.light=z}return w}function C(I,U,z,N,w){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&w===za)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,I.matrixWorld);const it=e.update(I),mt=I.material;if(Array.isArray(mt)){const ht=it.groups;for(let Y=0,ot=ht.length;Y<ot;Y++){const $=ht[Y],Mt=mt[$.materialIndex];if(Mt&&Mt.visible){const Et=L(I,Mt,N,w);I.onBeforeShadow(o,I,U,z,it,Et,$),o.renderBufferDirect(z,null,it,Et,I,$),I.onAfterShadow(o,I,U,z,it,Et,$)}}}else if(mt.visible){const ht=L(I,mt,N,w);I.onBeforeShadow(o,I,U,z,it,ht,null),o.renderBufferDirect(z,null,it,ht,I,null),I.onAfterShadow(o,I,U,z,it,ht,null)}}const et=I.children;for(let it=0,mt=et.length;it<mt;it++)C(et[it],U,z,N,w)}function H(I){I.target.removeEventListener("dispose",H);for(const z in m){const N=m[z],w=I.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}const EC={[Tp]:bp,[Ap]:Rp,[wp]:Dp,[Eo]:Cp,[bp]:Tp,[Rp]:Ap,[Dp]:wp,[Cp]:Eo};function TC(o,e){function i(){let X=!1;const It=new Qe;let ut=null;const yt=new Qe(0,0,0,0);return{setMask:function(zt){ut!==zt&&!X&&(o.colorMask(zt,zt,zt,zt),ut=zt)},setLocked:function(zt){X=zt},setClear:function(zt,Ht,fe,cn,Ln){Ln===!0&&(zt*=cn,Ht*=cn,fe*=cn),It.set(zt,Ht,fe,cn),yt.equals(It)===!1&&(o.clearColor(zt,Ht,fe,cn),yt.copy(It))},reset:function(){X=!1,ut=null,yt.set(-1,0,0,0)}}}function s(){let X=!1,It=!1,ut=null,yt=null,zt=null;return{setReversed:function(Ht){if(It!==Ht){const fe=e.get("EXT_clip_control");It?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT);const cn=zt;zt=null,this.setClear(cn)}It=Ht},getReversed:function(){return It},setTest:function(Ht){Ht?ft(o.DEPTH_TEST):Ct(o.DEPTH_TEST)},setMask:function(Ht){ut!==Ht&&!X&&(o.depthMask(Ht),ut=Ht)},setFunc:function(Ht){if(It&&(Ht=EC[Ht]),yt!==Ht){switch(Ht){case Tp:o.depthFunc(o.NEVER);break;case bp:o.depthFunc(o.ALWAYS);break;case Ap:o.depthFunc(o.LESS);break;case Eo:o.depthFunc(o.LEQUAL);break;case wp:o.depthFunc(o.EQUAL);break;case Cp:o.depthFunc(o.GEQUAL);break;case Rp:o.depthFunc(o.GREATER);break;case Dp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}yt=Ht}},setLocked:function(Ht){X=Ht},setClear:function(Ht){zt!==Ht&&(It&&(Ht=1-Ht),o.clearDepth(Ht),zt=Ht)},reset:function(){X=!1,ut=null,yt=null,zt=null,It=!1}}}function l(){let X=!1,It=null,ut=null,yt=null,zt=null,Ht=null,fe=null,cn=null,Ln=null;return{setTest:function(Le){X||(Le?ft(o.STENCIL_TEST):Ct(o.STENCIL_TEST))},setMask:function(Le){It!==Le&&!X&&(o.stencilMask(Le),It=Le)},setFunc:function(Le,sn,On){(ut!==Le||yt!==sn||zt!==On)&&(o.stencilFunc(Le,sn,On),ut=Le,yt=sn,zt=On)},setOp:function(Le,sn,On){(Ht!==Le||fe!==sn||cn!==On)&&(o.stencilOp(Le,sn,On),Ht=Le,fe=sn,cn=On)},setLocked:function(Le){X=Le},setClear:function(Le){Ln!==Le&&(o.clearStencil(Le),Ln=Le)},reset:function(){X=!1,It=null,ut=null,yt=null,zt=null,Ht=null,fe=null,cn=null,Ln=null}}}const c=new i,d=new s,h=new l,p=new WeakMap,m=new WeakMap;let v={},g={},_=new WeakMap,S=[],E=null,T=!1,M=null,x=null,D=null,L=null,C=null,H=null,I=null,U=new le(0,0,0),z=0,N=!1,w=null,B=null,et=null,it=null,mt=null;const ht=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ot=0;const $=o.getParameter(o.VERSION);$.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=ot>=1):$.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=ot>=2);let Mt=null,Et={};const Xt=o.getParameter(o.SCISSOR_BOX),re=o.getParameter(o.VIEWPORT),Ne=new Qe().fromArray(Xt),O=new Qe().fromArray(re);function K(X,It,ut,yt){const zt=new Uint8Array(4),Ht=o.createTexture();o.bindTexture(X,Ht),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let fe=0;fe<ut;fe++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(It,0,o.RGBA,1,1,yt,0,o.RGBA,o.UNSIGNED_BYTE,zt):o.texImage2D(It+fe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,zt);return Ht}const vt={};vt[o.TEXTURE_2D]=K(o.TEXTURE_2D,o.TEXTURE_2D,1),vt[o.TEXTURE_CUBE_MAP]=K(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[o.TEXTURE_2D_ARRAY]=K(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),vt[o.TEXTURE_3D]=K(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),ft(o.DEPTH_TEST),d.setFunc(Eo),ue(!1),te(Z_),ft(o.CULL_FACE),k(Va);function ft(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function Ct(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function Ot(X,It){return g[X]!==It?(o.bindFramebuffer(X,It),g[X]=It,X===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=It),X===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=It),!0):!1}function Vt(X,It){let ut=S,yt=!1;if(X){ut=_.get(It),ut===void 0&&(ut=[],_.set(It,ut));const zt=X.textures;if(ut.length!==zt.length||ut[0]!==o.COLOR_ATTACHMENT0){for(let Ht=0,fe=zt.length;Ht<fe;Ht++)ut[Ht]=o.COLOR_ATTACHMENT0+Ht;ut.length=zt.length,yt=!0}}else ut[0]!==o.BACK&&(ut[0]=o.BACK,yt=!0);yt&&o.drawBuffers(ut)}function At(X){return E!==X?(o.useProgram(X),E=X,!0):!1}const Dt={[ur]:o.FUNC_ADD,[yE]:o.FUNC_SUBTRACT,[xE]:o.FUNC_REVERSE_SUBTRACT};Dt[SE]=o.MIN,Dt[ME]=o.MAX;const Be={[EE]:o.ZERO,[TE]:o.ONE,[bE]:o.SRC_COLOR,[Mp]:o.SRC_ALPHA,[UE]:o.SRC_ALPHA_SATURATE,[RE]:o.DST_COLOR,[wE]:o.DST_ALPHA,[AE]:o.ONE_MINUS_SRC_COLOR,[Ep]:o.ONE_MINUS_SRC_ALPHA,[DE]:o.ONE_MINUS_DST_COLOR,[CE]:o.ONE_MINUS_DST_ALPHA,[NE]:o.CONSTANT_COLOR,[LE]:o.ONE_MINUS_CONSTANT_COLOR,[OE]:o.CONSTANT_ALPHA,[PE]:o.ONE_MINUS_CONSTANT_ALPHA};function k(X,It,ut,yt,zt,Ht,fe,cn,Ln,Le){if(X===Va){T===!0&&(Ct(o.BLEND),T=!1);return}if(T===!1&&(ft(o.BLEND),T=!0),X!==_E){if(X!==M||Le!==N){if((x!==ur||C!==ur)&&(o.blendEquation(o.FUNC_ADD),x=ur,C=ur),Le)switch(X){case xo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wu:o.blendFunc(o.ONE,o.ONE);break;case Q_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case K_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case xo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wu:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Q_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case K_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}D=null,L=null,H=null,I=null,U.set(0,0,0),z=0,M=X,N=Le}return}zt=zt||It,Ht=Ht||ut,fe=fe||yt,(It!==x||zt!==C)&&(o.blendEquationSeparate(Dt[It],Dt[zt]),x=It,C=zt),(ut!==D||yt!==L||Ht!==H||fe!==I)&&(o.blendFuncSeparate(Be[ut],Be[yt],Be[Ht],Be[fe]),D=ut,L=yt,H=Ht,I=fe),(cn.equals(U)===!1||Ln!==z)&&(o.blendColor(cn.r,cn.g,cn.b,Ln),U.copy(cn),z=Ln),M=X,N=!1}function Cn(X,It){X.side===xn?Ct(o.CULL_FACE):ft(o.CULL_FACE);let ut=X.side===oi;It&&(ut=!ut),ue(ut),X.blending===xo&&X.transparent===!1?k(Va):k(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),c.setMask(X.colorWrite);const yt=X.stencilWrite;h.setTest(yt),yt&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ae(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ft(o.SAMPLE_ALPHA_TO_COVERAGE):Ct(o.SAMPLE_ALPHA_TO_COVERAGE)}function ue(X){w!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),w=X)}function te(X){X!==mE?(ft(o.CULL_FACE),X!==B&&(X===Z_?o.cullFace(o.BACK):X===gE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ct(o.CULL_FACE),B=X}function Ut(X){X!==et&&(Y&&o.lineWidth(X),et=X)}function Ae(X,It,ut){X?(ft(o.POLYGON_OFFSET_FILL),(it!==It||mt!==ut)&&(o.polygonOffset(It,ut),it=It,mt=ut)):Ct(o.POLYGON_OFFSET_FILL)}function jt(X){X?ft(o.SCISSOR_TEST):Ct(o.SCISSOR_TEST)}function P(X){X===void 0&&(X=o.TEXTURE0+ht-1),Mt!==X&&(o.activeTexture(X),Mt=X)}function A(X,It,ut){ut===void 0&&(Mt===null?ut=o.TEXTURE0+ht-1:ut=Mt);let yt=Et[ut];yt===void 0&&(yt={type:void 0,texture:void 0},Et[ut]=yt),(yt.type!==X||yt.texture!==It)&&(Mt!==ut&&(o.activeTexture(ut),Mt=ut),o.bindTexture(X,It||vt[X]),yt.type=X,yt.texture=It)}function at(){const X=Et[Mt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function _t(){try{o.compressedTexImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{o.compressedTexImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{o.texSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(){try{o.texSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ft(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Bt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xe(){try{o.texStorage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{o.texStorage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function qt(){try{o.texImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{o.texImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(X){Ne.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),Ne.copy(X))}function kt(X){O.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),O.copy(X))}function ye(X,It){let ut=m.get(It);ut===void 0&&(ut=new WeakMap,m.set(It,ut));let yt=ut.get(X);yt===void 0&&(yt=o.getUniformBlockIndex(It,X.name),ut.set(X,yt))}function he(X,It){const yt=m.get(It).get(X);p.get(It)!==yt&&(o.uniformBlockBinding(It,yt,X.__bindingPointIndex),p.set(It,yt))}function We(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},Mt=null,Et={},g={},_=new WeakMap,S=[],E=null,T=!1,M=null,x=null,D=null,L=null,C=null,H=null,I=null,U=new le(0,0,0),z=0,N=!1,w=null,B=null,et=null,it=null,mt=null,Ne.set(0,0,o.canvas.width,o.canvas.height),O.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:ft,disable:Ct,bindFramebuffer:Ot,drawBuffers:Vt,useProgram:At,setBlending:k,setMaterial:Cn,setFlipSided:ue,setCullFace:te,setLineWidth:Ut,setPolygonOffset:Ae,setScissorTest:jt,activeTexture:P,bindTexture:A,unbindTexture:at,compressedTexImage2D:_t,compressedTexImage3D:St,texImage2D:qt,texImage3D:ee,updateUBOMapping:ye,uniformBlockBinding:he,texStorage2D:xe,texStorage3D:bt,texSubImage2D:gt,texSubImage3D:Zt,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Bt,scissor:ae,viewport:kt,reset:We}}function bC(o,e,i,s,l,c,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new se,v=new WeakMap;let g;const _=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,A){return S?new OffscreenCanvas(P,A):Zu("canvas")}function T(P,A,at){let _t=1;const St=jt(P);if((St.width>at||St.height>at)&&(_t=at/Math.max(St.width,St.height)),_t<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const gt=Math.floor(_t*St.width),Zt=Math.floor(_t*St.height);g===void 0&&(g=E(gt,Zt));const Ft=A?E(gt,Zt):g;return Ft.width=gt,Ft.height=Zt,Ft.getContext("2d").drawImage(P,0,0,gt,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+gt+"x"+Zt+")."),Ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),P;return P}function M(P){return P.generateMipmaps}function x(P){o.generateMipmap(P)}function D(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(P,A,at,_t,St=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let gt=A;if(A===o.RED&&(at===o.FLOAT&&(gt=o.R32F),at===o.HALF_FLOAT&&(gt=o.R16F),at===o.UNSIGNED_BYTE&&(gt=o.R8)),A===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.R8UI),at===o.UNSIGNED_SHORT&&(gt=o.R16UI),at===o.UNSIGNED_INT&&(gt=o.R32UI),at===o.BYTE&&(gt=o.R8I),at===o.SHORT&&(gt=o.R16I),at===o.INT&&(gt=o.R32I)),A===o.RG&&(at===o.FLOAT&&(gt=o.RG32F),at===o.HALF_FLOAT&&(gt=o.RG16F),at===o.UNSIGNED_BYTE&&(gt=o.RG8)),A===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RG8UI),at===o.UNSIGNED_SHORT&&(gt=o.RG16UI),at===o.UNSIGNED_INT&&(gt=o.RG32UI),at===o.BYTE&&(gt=o.RG8I),at===o.SHORT&&(gt=o.RG16I),at===o.INT&&(gt=o.RG32I)),A===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),at===o.UNSIGNED_INT&&(gt=o.RGB32UI),at===o.BYTE&&(gt=o.RGB8I),at===o.SHORT&&(gt=o.RGB16I),at===o.INT&&(gt=o.RGB32I)),A===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),at===o.UNSIGNED_INT&&(gt=o.RGBA32UI),at===o.BYTE&&(gt=o.RGBA8I),at===o.SHORT&&(gt=o.RGBA16I),at===o.INT&&(gt=o.RGBA32I)),A===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),A===o.RGBA){const Zt=St?Yu:ze.getTransfer(_t);at===o.FLOAT&&(gt=o.RGBA32F),at===o.HALF_FLOAT&&(gt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(gt=Zt===je?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function C(P,A){let at;return P?A===null||A===mr||A===Ao?at=o.DEPTH24_STENCIL8:A===Ba?at=o.DEPTH32F_STENCIL8:A===zl&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===mr||A===Ao?at=o.DEPTH_COMPONENT24:A===Ba?at=o.DEPTH_COMPONENT32F:A===zl&&(at=o.DEPTH_COMPONENT16),at}function H(P,A){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Fi&&P.minFilter!==ha?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function I(P){const A=P.target;A.removeEventListener("dispose",I),z(A),A.isVideoTexture&&v.delete(A)}function U(P){const A=P.target;A.removeEventListener("dispose",U),w(A)}function z(P){const A=s.get(P);if(A.__webglInit===void 0)return;const at=P.source,_t=_.get(at);if(_t){const St=_t[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&N(P),Object.keys(_t).length===0&&_.delete(at)}s.remove(P)}function N(P){const A=s.get(P);o.deleteTexture(A.__webglTexture);const at=P.source,_t=_.get(at);delete _t[A.__cacheKey],d.memory.textures--}function w(P){const A=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(A.__webglFramebuffer[_t]))for(let St=0;St<A.__webglFramebuffer[_t].length;St++)o.deleteFramebuffer(A.__webglFramebuffer[_t][St]);else o.deleteFramebuffer(A.__webglFramebuffer[_t]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[_t])}else{if(Array.isArray(A.__webglFramebuffer))for(let _t=0;_t<A.__webglFramebuffer.length;_t++)o.deleteFramebuffer(A.__webglFramebuffer[_t]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let _t=0;_t<A.__webglColorRenderbuffer.length;_t++)A.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[_t]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const at=P.textures;for(let _t=0,St=at.length;_t<St;_t++){const gt=s.get(at[_t]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),d.memory.textures--),s.remove(at[_t])}s.remove(P)}let B=0;function et(){B=0}function it(){const P=B;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),B+=1,P}function mt(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ht(P,A){const at=s.get(P);if(P.isVideoTexture&&Ut(P),P.isRenderTargetTexture===!1&&P.version>0&&at.__version!==P.version){const _t=P.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(at,P,A);return}}i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+A)}function Y(P,A){const at=s.get(P);if(P.version>0&&at.__version!==P.version){O(at,P,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+A)}function ot(P,A){const at=s.get(P);if(P.version>0&&at.__version!==P.version){O(at,P,A);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+A)}function $(P,A){const at=s.get(P);if(P.version>0&&at.__version!==P.version){K(at,P,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+A)}const Mt={[Ii]:o.REPEAT,[hr]:o.CLAMP_TO_EDGE,[Lp]:o.MIRRORED_REPEAT},Et={[Fi]:o.NEAREST,[XE]:o.NEAREST_MIPMAP_NEAREST,[pu]:o.NEAREST_MIPMAP_LINEAR,[ha]:o.LINEAR,[Vd]:o.LINEAR_MIPMAP_NEAREST,[dr]:o.LINEAR_MIPMAP_LINEAR},Xt={[jE]:o.NEVER,[tT]:o.ALWAYS,[ZE]:o.LESS,[_x]:o.LEQUAL,[QE]:o.EQUAL,[$E]:o.GEQUAL,[KE]:o.GREATER,[JE]:o.NOTEQUAL};function re(P,A){if(A.type===Ba&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ha||A.magFilter===Vd||A.magFilter===pu||A.magFilter===dr||A.minFilter===ha||A.minFilter===Vd||A.minFilter===pu||A.minFilter===dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,Mt[A.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,Mt[A.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,Mt[A.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,Et[A.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,Et[A.minFilter]),A.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Xt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Fi||A.minFilter!==pu&&A.minFilter!==dr||A.type===Ba&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function Ne(P,A){let at=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",I));const _t=A.source;let St=_.get(_t);St===void 0&&(St={},_.set(_t,St));const gt=mt(A);if(gt!==P.__cacheKey){St[gt]===void 0&&(St[gt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,at=!0),St[gt].usedTimes++;const Zt=St[P.__cacheKey];Zt!==void 0&&(St[P.__cacheKey].usedTimes--,Zt.usedTimes===0&&N(A)),P.__cacheKey=gt,P.__webglTexture=St[gt].texture}return at}function O(P,A,at){let _t=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_t=o.TEXTURE_3D);const St=Ne(P,A),gt=A.source;i.bindTexture(_t,P.__webglTexture,o.TEXTURE0+at);const Zt=s.get(gt);if(gt.version!==Zt.__version||St===!0){i.activeTexture(o.TEXTURE0+at);const Ft=ze.getPrimaries(ze.workingColorSpace),Bt=A.colorSpace===ws?null:ze.getPrimaries(A.colorSpace),xe=A.colorSpace===ws||Ft===Bt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let bt=T(A.image,!1,l.maxTextureSize);bt=Ae(A,bt);const qt=c.convert(A.format,A.colorSpace),ee=c.convert(A.type);let ae=L(A.internalFormat,qt,ee,A.colorSpace,A.isVideoTexture);re(_t,A);let kt;const ye=A.mipmaps,he=A.isVideoTexture!==!0,We=Zt.__version===void 0||St===!0,X=gt.dataReady,It=H(A,bt);if(A.isDepthTexture)ae=C(A.format===wo,A.type),We&&(he?i.texStorage2D(o.TEXTURE_2D,1,ae,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,ae,bt.width,bt.height,0,qt,ee,null));else if(A.isDataTexture)if(ye.length>0){he&&We&&i.texStorage2D(o.TEXTURE_2D,It,ae,ye[0].width,ye[0].height);for(let ut=0,yt=ye.length;ut<yt;ut++)kt=ye[ut],he?X&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,kt.width,kt.height,qt,ee,kt.data):i.texImage2D(o.TEXTURE_2D,ut,ae,kt.width,kt.height,0,qt,ee,kt.data);A.generateMipmaps=!1}else he?(We&&i.texStorage2D(o.TEXTURE_2D,It,ae,bt.width,bt.height),X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,qt,ee,bt.data)):i.texImage2D(o.TEXTURE_2D,0,ae,bt.width,bt.height,0,qt,ee,bt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){he&&We&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ae,ye[0].width,ye[0].height,bt.depth);for(let ut=0,yt=ye.length;ut<yt;ut++)if(kt=ye[ut],A.format!==Zi)if(qt!==null)if(he){if(X)if(A.layerUpdates.size>0){const zt=wy(kt.width,kt.height,A.format,A.type);for(const Ht of A.layerUpdates){const fe=kt.data.subarray(Ht*zt/kt.data.BYTES_PER_ELEMENT,(Ht+1)*zt/kt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,Ht,kt.width,kt.height,1,qt,fe)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,kt.width,kt.height,bt.depth,qt,kt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ut,ae,kt.width,kt.height,bt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?X&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,kt.width,kt.height,bt.depth,qt,ee,kt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ut,ae,kt.width,kt.height,bt.depth,0,qt,ee,kt.data)}else{he&&We&&i.texStorage2D(o.TEXTURE_2D,It,ae,ye[0].width,ye[0].height);for(let ut=0,yt=ye.length;ut<yt;ut++)kt=ye[ut],A.format!==Zi?qt!==null?he?X&&i.compressedTexSubImage2D(o.TEXTURE_2D,ut,0,0,kt.width,kt.height,qt,kt.data):i.compressedTexImage2D(o.TEXTURE_2D,ut,ae,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?X&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,kt.width,kt.height,qt,ee,kt.data):i.texImage2D(o.TEXTURE_2D,ut,ae,kt.width,kt.height,0,qt,ee,kt.data)}else if(A.isDataArrayTexture)if(he){if(We&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ae,bt.width,bt.height,bt.depth),X)if(A.layerUpdates.size>0){const ut=wy(bt.width,bt.height,A.format,A.type);for(const yt of A.layerUpdates){const zt=bt.data.subarray(yt*ut/bt.data.BYTES_PER_ELEMENT,(yt+1)*ut/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,bt.width,bt.height,1,qt,ee,zt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,qt,ee,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ae,bt.width,bt.height,bt.depth,0,qt,ee,bt.data);else if(A.isData3DTexture)he?(We&&i.texStorage3D(o.TEXTURE_3D,It,ae,bt.width,bt.height,bt.depth),X&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,qt,ee,bt.data)):i.texImage3D(o.TEXTURE_3D,0,ae,bt.width,bt.height,bt.depth,0,qt,ee,bt.data);else if(A.isFramebufferTexture){if(We)if(he)i.texStorage2D(o.TEXTURE_2D,It,ae,bt.width,bt.height);else{let ut=bt.width,yt=bt.height;for(let zt=0;zt<It;zt++)i.texImage2D(o.TEXTURE_2D,zt,ae,ut,yt,0,qt,ee,null),ut>>=1,yt>>=1}}else if(ye.length>0){if(he&&We){const ut=jt(ye[0]);i.texStorage2D(o.TEXTURE_2D,It,ae,ut.width,ut.height)}for(let ut=0,yt=ye.length;ut<yt;ut++)kt=ye[ut],he?X&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,qt,ee,kt):i.texImage2D(o.TEXTURE_2D,ut,ae,qt,ee,kt);A.generateMipmaps=!1}else if(he){if(We){const ut=jt(bt);i.texStorage2D(o.TEXTURE_2D,It,ae,ut.width,ut.height)}X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,qt,ee,bt)}else i.texImage2D(o.TEXTURE_2D,0,ae,qt,ee,bt);M(A)&&x(_t),Zt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function K(P,A,at){if(A.image.length!==6)return;const _t=Ne(P,A),St=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+at);const gt=s.get(St);if(St.version!==gt.__version||_t===!0){i.activeTexture(o.TEXTURE0+at);const Zt=ze.getPrimaries(ze.workingColorSpace),Ft=A.colorSpace===ws?null:ze.getPrimaries(A.colorSpace),Bt=A.colorSpace===ws||Zt===Ft?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const xe=A.isCompressedTexture||A.image[0].isCompressedTexture,bt=A.image[0]&&A.image[0].isDataTexture,qt=[];for(let yt=0;yt<6;yt++)!xe&&!bt?qt[yt]=T(A.image[yt],!0,l.maxCubemapSize):qt[yt]=bt?A.image[yt].image:A.image[yt],qt[yt]=Ae(A,qt[yt]);const ee=qt[0],ae=c.convert(A.format,A.colorSpace),kt=c.convert(A.type),ye=L(A.internalFormat,ae,kt,A.colorSpace),he=A.isVideoTexture!==!0,We=gt.__version===void 0||_t===!0,X=St.dataReady;let It=H(A,ee);re(o.TEXTURE_CUBE_MAP,A);let ut;if(xe){he&&We&&i.texStorage2D(o.TEXTURE_CUBE_MAP,It,ye,ee.width,ee.height);for(let yt=0;yt<6;yt++){ut=qt[yt].mipmaps;for(let zt=0;zt<ut.length;zt++){const Ht=ut[zt];A.format!==Zi?ae!==null?he?X&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,0,0,Ht.width,Ht.height,ae,Ht.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,ye,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,0,0,Ht.width,Ht.height,ae,kt,Ht.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,ye,Ht.width,Ht.height,0,ae,kt,Ht.data)}}}else{if(ut=A.mipmaps,he&&We){ut.length>0&&It++;const yt=jt(qt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,It,ye,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(bt){he?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,qt[yt].width,qt[yt].height,ae,kt,qt[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ye,qt[yt].width,qt[yt].height,0,ae,kt,qt[yt].data);for(let zt=0;zt<ut.length;zt++){const fe=ut[zt].image[yt].image;he?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,0,0,fe.width,fe.height,ae,kt,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,ye,fe.width,fe.height,0,ae,kt,fe.data)}}else{he?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ae,kt,qt[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ye,ae,kt,qt[yt]);for(let zt=0;zt<ut.length;zt++){const Ht=ut[zt];he?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,0,0,ae,kt,Ht.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,ye,ae,kt,Ht.image[yt])}}}M(A)&&x(o.TEXTURE_CUBE_MAP),gt.__version=St.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function vt(P,A,at,_t,St,gt){const Zt=c.convert(at.format,at.colorSpace),Ft=c.convert(at.type),Bt=L(at.internalFormat,Zt,Ft,at.colorSpace),xe=s.get(A),bt=s.get(at);if(bt.__renderTarget=A,!xe.__hasExternalTextures){const qt=Math.max(1,A.width>>gt),ee=Math.max(1,A.height>>gt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,gt,Bt,qt,ee,A.depth,0,Zt,Ft,null):i.texImage2D(St,gt,Bt,qt,ee,0,Zt,Ft,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),te(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,St,bt.__webglTexture,0,ue(A)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,St,bt.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(P,A,at){if(o.bindRenderbuffer(o.RENDERBUFFER,P),A.depthBuffer){const _t=A.depthTexture,St=_t&&_t.isDepthTexture?_t.type:null,gt=C(A.stencilBuffer,St),Zt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ft=ue(A);te(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ft,gt,A.width,A.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ft,gt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,gt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Zt,o.RENDERBUFFER,P)}else{const _t=A.textures;for(let St=0;St<_t.length;St++){const gt=_t[St],Zt=c.convert(gt.format,gt.colorSpace),Ft=c.convert(gt.type),Bt=L(gt.internalFormat,Zt,Ft,gt.colorSpace),xe=ue(A);at&&te(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,xe,Bt,A.width,A.height):te(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,xe,Bt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Bt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=s.get(A.depthTexture);_t.__renderTarget=A,(!_t.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ht(A.depthTexture,0);const St=_t.__webglTexture,gt=ue(A);if(A.depthTexture.format===So)te(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(A.depthTexture.format===wo)te(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Ot(P){const A=s.get(P),at=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const _t=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_t){const St=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_t.removeEventListener("dispose",St)};_t.addEventListener("dispose",St),A.__depthDisposeCallback=St}A.__boundDepthTexture=_t}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");Ct(A.__webglFramebuffer,P)}else if(at){A.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[_t]),A.__webglDepthbuffer[_t]===void 0)A.__webglDepthbuffer[_t]=o.createRenderbuffer(),ft(A.__webglDepthbuffer[_t],P,!1);else{const St=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ft(A.__webglDepthbuffer,P,!1);else{const _t=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,St),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,St)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Vt(P,A,at){const _t=s.get(P);A!==void 0&&vt(_t.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&Ot(P)}function At(P){const A=P.texture,at=s.get(P),_t=s.get(A);P.addEventListener("dispose",U);const St=P.textures,gt=P.isWebGLCubeRenderTarget===!0,Zt=St.length>1;if(Zt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=A.version,d.memory.textures++),gt){at.__webglFramebuffer=[];for(let Ft=0;Ft<6;Ft++)if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer[Ft]=[];for(let Bt=0;Bt<A.mipmaps.length;Bt++)at.__webglFramebuffer[Ft][Bt]=o.createFramebuffer()}else at.__webglFramebuffer[Ft]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ft=0;Ft<A.mipmaps.length;Ft++)at.__webglFramebuffer[Ft]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(Zt)for(let Ft=0,Bt=St.length;Ft<Bt;Ft++){const xe=s.get(St[Ft]);xe.__webglTexture===void 0&&(xe.__webglTexture=o.createTexture(),d.memory.textures++)}if(P.samples>0&&te(P)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ft=0;Ft<St.length;Ft++){const Bt=St[Ft];at.__webglColorRenderbuffer[Ft]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Ft]);const xe=c.convert(Bt.format,Bt.colorSpace),bt=c.convert(Bt.type),qt=L(Bt.internalFormat,xe,bt,Bt.colorSpace,P.isXRRenderTarget===!0),ee=ue(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,qt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,at.__webglColorRenderbuffer[Ft])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),ft(at.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),re(o.TEXTURE_CUBE_MAP,A);for(let Ft=0;Ft<6;Ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let Bt=0;Bt<A.mipmaps.length;Bt++)vt(at.__webglFramebuffer[Ft][Bt],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Bt);else vt(at.__webglFramebuffer[Ft],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0);M(A)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Zt){for(let Ft=0,Bt=St.length;Ft<Bt;Ft++){const xe=St[Ft],bt=s.get(xe);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),re(o.TEXTURE_2D,xe),vt(at.__webglFramebuffer,P,xe,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,0),M(xe)&&x(o.TEXTURE_2D)}i.unbindTexture()}else{let Ft=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ft=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ft,_t.__webglTexture),re(Ft,A),A.mipmaps&&A.mipmaps.length>0)for(let Bt=0;Bt<A.mipmaps.length;Bt++)vt(at.__webglFramebuffer[Bt],P,A,o.COLOR_ATTACHMENT0,Ft,Bt);else vt(at.__webglFramebuffer,P,A,o.COLOR_ATTACHMENT0,Ft,0);M(A)&&x(Ft),i.unbindTexture()}P.depthBuffer&&Ot(P)}function Dt(P){const A=P.textures;for(let at=0,_t=A.length;at<_t;at++){const St=A[at];if(M(St)){const gt=D(P),Zt=s.get(St).__webglTexture;i.bindTexture(gt,Zt),x(gt),i.unbindTexture()}}}const Be=[],k=[];function Cn(P){if(P.samples>0){if(te(P)===!1){const A=P.textures,at=P.width,_t=P.height;let St=o.COLOR_BUFFER_BIT;const gt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Zt=s.get(P),Ft=A.length>1;if(Ft)for(let Bt=0;Bt<A.length;Bt++)i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Bt=0;Bt<A.length;Bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Ft){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Bt]);const xe=s.get(A[Bt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,xe,0)}o.blitFramebuffer(0,0,at,_t,0,0,at,_t,St,o.NEAREST),p===!0&&(Be.length=0,k.length=0,Be.push(o.COLOR_ATTACHMENT0+Bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Be.push(gt),k.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,k)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Be))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ft)for(let Bt=0;Bt<A.length;Bt++){i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Bt]);const xe=s.get(A[Bt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.TEXTURE_2D,xe,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const A=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ue(P){return Math.min(l.maxSamples,P.samples)}function te(P){const A=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ut(P){const A=d.render.frame;v.get(P)!==A&&(v.set(P,A),P.update())}function Ae(P,A){const at=P.colorSpace,_t=P.format,St=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||at!==Co&&at!==ws&&(ze.getTransfer(at)===je?(_t!==Zi||St!==Xa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),A}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(m.width=P.naturalWidth||P.width,m.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(m.width=P.displayWidth,m.height=P.displayHeight):(m.width=P.width,m.height=P.height),m}this.allocateTextureUnit=it,this.resetTextureUnits=et,this.setTexture2D=ht,this.setTexture2DArray=Y,this.setTexture3D=ot,this.setTextureCube=$,this.rebindTextures=Vt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Cn,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=te}function AC(o,e){function i(s,l=ws){let c;const d=ze.getTransfer(l);if(s===Xa)return o.UNSIGNED_BYTE;if(s===pm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===mm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===cx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===ox)return o.BYTE;if(s===lx)return o.SHORT;if(s===zl)return o.UNSIGNED_SHORT;if(s===dm)return o.INT;if(s===mr)return o.UNSIGNED_INT;if(s===Ba)return o.FLOAT;if(s===Ga)return o.HALF_FLOAT;if(s===ux)return o.ALPHA;if(s===fx)return o.RGB;if(s===Zi)return o.RGBA;if(s===hx)return o.LUMINANCE;if(s===dx)return o.LUMINANCE_ALPHA;if(s===So)return o.DEPTH_COMPONENT;if(s===wo)return o.DEPTH_STENCIL;if(s===px)return o.RED;if(s===gm)return o.RED_INTEGER;if(s===mx)return o.RG;if(s===vm)return o.RG_INTEGER;if(s===_m)return o.RGBA_INTEGER;if(s===Iu||s===zu||s===Bu||s===Hu)if(d===je)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Iu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===zu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Bu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Hu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Iu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===zu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Bu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Hu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Op||s===Pp||s===Fp||s===Ip)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Op)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Pp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Fp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ip)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===zp||s===Bp||s===Hp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===zp||s===Bp)return d===je?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Hp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Vp||s===Gp||s===kp||s===Xp||s===qp||s===Wp||s===Yp||s===jp||s===Zp||s===Qp||s===Kp||s===Jp||s===$p||s===tm)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Vp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Gp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===kp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Xp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===qp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Wp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Yp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===jp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Zp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Qp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Kp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Jp)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===$p)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===tm)return d===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Vu||s===em||s===nm)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Vu)return d===je?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===em)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===nm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===gx||s===im||s===am||s===sm)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Vu)return c.COMPRESSED_RED_RGTC1_EXT;if(s===im)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===am)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===sm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ao?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const wC={type:"move"};class gp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const T of e.hand.values()){const M=i.getJointPose(T,s),x=this._getHandJoint(m,T);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],_=v.position.distanceTo(g.position),S=.02,E=.005;m.inputState.pinching&&_>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&_<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(wC)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ke;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const CC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RC=`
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

}`;class DC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new li,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new wn({vertexShader:CC,fragmentShader:RC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new xt(new qe(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class UC extends Lo{constructor(e,i){super();const s=this;let l=null,c=1,d=null,h="local-floor",p=1,m=null,v=null,g=null,_=null,S=null,E=null;const T=new DC,M=i.getContextAttributes();let x=null,D=null;const L=[],C=[],H=new se;let I=null;const U=new Ti;U.viewport=new Qe;const z=new Ti;z.viewport=new Qe;const N=[U,z],w=new KT;let B=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let K=L[O];return K===void 0&&(K=new gp,L[O]=K),K.getTargetRaySpace()},this.getControllerGrip=function(O){let K=L[O];return K===void 0&&(K=new gp,L[O]=K),K.getGripSpace()},this.getHand=function(O){let K=L[O];return K===void 0&&(K=new gp,L[O]=K),K.getHandSpace()};function it(O){const K=C.indexOf(O.inputSource);if(K===-1)return;const vt=L[K];vt!==void 0&&(vt.update(O.inputSource,O.frame,m||d),vt.dispatchEvent({type:O.type,data:O.inputSource}))}function mt(){l.removeEventListener("select",it),l.removeEventListener("selectstart",it),l.removeEventListener("selectend",it),l.removeEventListener("squeeze",it),l.removeEventListener("squeezestart",it),l.removeEventListener("squeezeend",it),l.removeEventListener("end",mt),l.removeEventListener("inputsourceschange",ht);for(let O=0;O<L.length;O++){const K=C[O];K!==null&&(C[O]=null,L[O].disconnect(K))}B=null,et=null,T.reset(),e.setRenderTarget(x),S=null,_=null,g=null,l=null,D=null,Ne.stop(),s.isPresenting=!1,e.setPixelRatio(I),e.setSize(H.width,H.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){c=O,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){h=O,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(O){m=O},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(O){if(l=O,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",it),l.addEventListener("selectstart",it),l.addEventListener("selectend",it),l.addEventListener("squeeze",it),l.addEventListener("squeezestart",it),l.addEventListener("squeezeend",it),l.addEventListener("end",mt),l.addEventListener("inputsourceschange",ht),M.xrCompatible!==!0&&await i.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(H),l.enabledFeatures!==void 0&&l.enabledFeatures.includes("layers")){let vt=null,ft=null,Ct=null;M.depth&&(Ct=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,vt=M.stencil?wo:So,ft=M.stencil?Ao:mr);const Ot={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:c};g=new XRWebGLBinding(l,i),_=g.createProjectionLayer(Ot),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),D=new Qi(_.textureWidth,_.textureHeight,{format:Zi,type:Xa,depthTexture:new Cx(_.textureWidth,_.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}else{const vt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,vt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),D=new Qi(S.framebufferWidth,S.framebufferHeight,{format:Zi,type:Xa,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}D.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),Ne.setContext(l),Ne.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ht(O){for(let K=0;K<O.removed.length;K++){const vt=O.removed[K],ft=C.indexOf(vt);ft>=0&&(C[ft]=null,L[ft].disconnect(vt))}for(let K=0;K<O.added.length;K++){const vt=O.added[K];let ft=C.indexOf(vt);if(ft===-1){for(let Ot=0;Ot<L.length;Ot++)if(Ot>=C.length){C.push(vt),ft=Ot;break}else if(C[Ot]===null){C[Ot]=vt,ft=Ot;break}if(ft===-1)break}const Ct=L[ft];Ct&&Ct.connect(vt)}}const Y=new G,ot=new G;function $(O,K,vt){Y.setFromMatrixPosition(K.matrixWorld),ot.setFromMatrixPosition(vt.matrixWorld);const ft=Y.distanceTo(ot),Ct=K.projectionMatrix.elements,Ot=vt.projectionMatrix.elements,Vt=Ct[14]/(Ct[10]-1),At=Ct[14]/(Ct[10]+1),Dt=(Ct[9]+1)/Ct[5],Be=(Ct[9]-1)/Ct[5],k=(Ct[8]-1)/Ct[0],Cn=(Ot[8]+1)/Ot[0],ue=Vt*k,te=Vt*Cn,Ut=ft/(-k+Cn),Ae=Ut*-k;if(K.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Ae),O.translateZ(Ut),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),Ct[10]===-1)O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const jt=Vt+Ut,P=At+Ut,A=ue-Ae,at=te+(ft-Ae),_t=Dt*At/P*jt,St=Be*At/P*jt;O.projectionMatrix.makePerspective(A,at,_t,St,jt,P),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function Mt(O,K){K===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(K.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(l===null)return;let K=O.near,vt=O.far;T.texture!==null&&(T.depthNear>0&&(K=T.depthNear),T.depthFar>0&&(vt=T.depthFar)),w.near=z.near=U.near=K,w.far=z.far=U.far=vt,(B!==w.near||et!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),B=w.near,et=w.far),U.layers.mask=O.layers.mask|2,z.layers.mask=O.layers.mask|4,w.layers.mask=U.layers.mask|z.layers.mask;const ft=O.parent,Ct=w.cameras;Mt(w,ft);for(let Ot=0;Ot<Ct.length;Ot++)Mt(Ct[Ot],ft);Ct.length===2?$(w,U,z):w.projectionMatrix.copy(U.projectionMatrix),Et(O,w,ft)};function Et(O,K,vt){vt===null?O.matrix.copy(K.matrixWorld):(O.matrix.copy(vt.matrixWorld),O.matrix.invert(),O.matrix.multiply(K.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Bl*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(_===null&&S===null))return p},this.setFoveation=function(O){p=O,_!==null&&(_.fixedFoveation=O),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=O)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(w)};let Xt=null;function re(O,K){if(v=K.getViewerPose(m||d),E=K,v!==null){const vt=v.views;S!==null&&(e.setRenderTargetFramebuffer(D,S.framebuffer),e.setRenderTarget(D));let ft=!1;vt.length!==w.cameras.length&&(w.cameras.length=0,ft=!0);for(let Ot=0;Ot<vt.length;Ot++){const Vt=vt[Ot];let At=null;if(S!==null)At=S.getViewport(Vt);else{const Be=g.getViewSubImage(_,Vt);At=Be.viewport,Ot===0&&(e.setRenderTargetTextures(D,Be.colorTexture,_.ignoreDepthValues?void 0:Be.depthStencilTexture),e.setRenderTarget(D))}let Dt=N[Ot];Dt===void 0&&(Dt=new Ti,Dt.layers.enable(Ot),Dt.viewport=new Qe,N[Ot]=Dt),Dt.matrix.fromArray(Vt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Vt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(At.x,At.y,At.width,At.height),Ot===0&&(w.matrix.copy(Dt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ft===!0&&w.cameras.push(Dt)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Ot=g.getDepthInformation(vt[0]);Ot&&Ot.isValid&&Ot.texture&&T.init(e,Ot,l.renderState)}}for(let vt=0;vt<L.length;vt++){const ft=C[vt],Ct=L[vt];ft!==null&&Ct!==void 0&&Ct.update(ft,K,m||d)}Xt&&Xt(O,K),K.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:K}),E=null}const Ne=new Ux;Ne.setAnimationLoop(re),this.setAnimationLoop=function(O){Xt=O},this.dispose=function(){}}}const rr=new da,NC=new ln;function LC(o,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,bx(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,D,L,C){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),g(M,x)):x.isMeshPhongMaterial?(c(M,x),v(M,x)):x.isMeshStandardMaterial?(c(M,x),_(M,x),x.isMeshPhysicalMaterial&&S(M,x,C)):x.isMeshMatcapMaterial?(c(M,x),E(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),T(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(d(M,x),x.isLineDashedMaterial&&h(M,x)):x.isPointsMaterial?p(M,x,D,L):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===oi&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===oi&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const D=e.get(x),L=D.envMap,C=D.envMapRotation;L&&(M.envMap.value=L,rr.copy(C),rr.x*=-1,rr.y*=-1,rr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),M.envMapRotation.value.setFromMatrix4(NC.makeRotationFromEuler(rr)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function d(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function h(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function p(M,x,D,L){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*D,M.scale.value=L*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function g(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function _(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,D){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===oi&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=D.texture,M.transmissionSamplerSize.value.set(D.width,D.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function T(M,x){const D=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(D.matrixWorld),M.nearDistance.value=D.shadow.camera.near,M.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function OC(o,e,i,s){let l={},c={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(D,L){const C=L.program;s.uniformBlockBinding(D,C)}function m(D,L){let C=l[D.id];C===void 0&&(E(D),C=v(D),l[D.id]=C,D.addEventListener("dispose",M));const H=L.program;s.updateUBOMapping(D,H);const I=e.render.frame;c[D.id]!==I&&(_(D),c[D.id]=I)}function v(D){const L=g();D.__bindingPointIndex=L;const C=o.createBuffer(),H=D.__size,I=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,H,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,C),C}function g(){for(let D=0;D<h;D++)if(d.indexOf(D)===-1)return d.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(D){const L=l[D.id],C=D.uniforms,H=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let I=0,U=C.length;I<U;I++){const z=Array.isArray(C[I])?C[I]:[C[I]];for(let N=0,w=z.length;N<w;N++){const B=z[N];if(S(B,I,N,H)===!0){const et=B.__offset,it=Array.isArray(B.value)?B.value:[B.value];let mt=0;for(let ht=0;ht<it.length;ht++){const Y=it[ht],ot=T(Y);typeof Y=="number"||typeof Y=="boolean"?(B.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,et+mt,B.__data)):Y.isMatrix3?(B.__data[0]=Y.elements[0],B.__data[1]=Y.elements[1],B.__data[2]=Y.elements[2],B.__data[3]=0,B.__data[4]=Y.elements[3],B.__data[5]=Y.elements[4],B.__data[6]=Y.elements[5],B.__data[7]=0,B.__data[8]=Y.elements[6],B.__data[9]=Y.elements[7],B.__data[10]=Y.elements[8],B.__data[11]=0):(Y.toArray(B.__data,mt),mt+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(D,L,C,H){const I=D.value,U=L+"_"+C;if(H[U]===void 0)return typeof I=="number"||typeof I=="boolean"?H[U]=I:H[U]=I.clone(),!0;{const z=H[U];if(typeof I=="number"||typeof I=="boolean"){if(z!==I)return H[U]=I,!0}else if(z.equals(I)===!1)return z.copy(I),!0}return!1}function E(D){const L=D.uniforms;let C=0;const H=16;for(let U=0,z=L.length;U<z;U++){const N=Array.isArray(L[U])?L[U]:[L[U]];for(let w=0,B=N.length;w<B;w++){const et=N[w],it=Array.isArray(et.value)?et.value:[et.value];for(let mt=0,ht=it.length;mt<ht;mt++){const Y=it[mt],ot=T(Y),$=C%H,Mt=$%ot.boundary,Et=$+Mt;C+=Mt,Et!==0&&H-Et<ot.storage&&(C+=H-Et),et.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=C,C+=ot.storage}}}const I=C%H;return I>0&&(C+=H-I),D.__size=C,D.__cache={},this}function T(D){const L={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(L.boundary=4,L.storage=4):D.isVector2?(L.boundary=8,L.storage=8):D.isVector3||D.isColor?(L.boundary=16,L.storage=12):D.isVector4?(L.boundary=16,L.storage=16):D.isMatrix3?(L.boundary=48,L.storage=48):D.isMatrix4?(L.boundary=64,L.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),L}function M(D){const L=D.target;L.removeEventListener("dispose",M);const C=d.indexOf(L.__bindingPointIndex);d.splice(C,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function x(){for(const D in l)o.deleteBuffer(l[D]);d=[],l={},c={}}return{bind:p,update:m,dispose:x}}class PC{constructor(e={}){const{canvas:i=vT(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=d;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,x=null;const D=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this.toneMapping=Cs,this.toneMappingExposure=1;const C=this;let H=!1,I=0,U=0,z=null,N=-1,w=null;const B=new Qe,et=new Qe;let it=null;const mt=new le(0);let ht=0,Y=i.width,ot=i.height,$=1,Mt=null,Et=null;const Xt=new Qe(0,0,Y,ot),re=new Qe(0,0,Y,ot);let Ne=!1;const O=new Em;let K=!1,vt=!1;this.transmissionResolutionScale=1;const ft=new ln,Ct=new ln,Ot=new G,Vt=new Qe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function Be(){return z===null?$:1}let k=s;function Cn(R,Q){return i.getContext(R,Q)}try{const R={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${hm}`),i.addEventListener("webglcontextlost",yt,!1),i.addEventListener("webglcontextrestored",zt,!1),i.addEventListener("webglcontextcreationerror",Ht,!1),k===null){const Q="webgl2";if(k=Cn(Q,R),k===null)throw Cn(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ue,te,Ut,Ae,jt,P,A,at,_t,St,gt,Zt,Ft,Bt,xe,bt,qt,ee,ae,kt,ye,he,We,X;function It(){ue=new XA(k),ue.init(),he=new AC(k,ue),te=new zA(k,ue,e,he),Ut=new TC(k,ue),te.reverseDepthBuffer&&_&&Ut.buffers.depth.setReversed(!0),Ae=new YA(k),jt=new fC,P=new bC(k,ue,Ut,jt,te,he,Ae),A=new HA(C),at=new kA(C),_t=new tb(k),We=new FA(k,_t),St=new qA(k,_t,Ae,We),gt=new ZA(k,St,_t,Ae),ae=new jA(k,te,P),bt=new BA(jt),Zt=new uC(C,A,at,ue,te,We,bt),Ft=new LC(C,jt),Bt=new dC,xe=new yC(ue),ee=new PA(C,A,at,Ut,gt,S,p),qt=new MC(C,gt,te),X=new OC(k,Ae,te,Ut),kt=new IA(k,ue,Ae),ye=new WA(k,ue,Ae),Ae.programs=Zt.programs,C.capabilities=te,C.extensions=ue,C.properties=jt,C.renderLists=Bt,C.shadowMap=qt,C.state=Ut,C.info=Ae}It();const ut=new UC(C,k);this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(Y,ot,!1))},this.getSize=function(R){return R.set(Y,ot)},this.setSize=function(R,Q,rt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,ot=Q,i.width=Math.floor(R*$),i.height=Math.floor(Q*$),rt===!0&&(i.style.width=R+"px",i.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(Y*$,ot*$).floor()},this.setDrawingBufferSize=function(R,Q,rt){Y=R,ot=Q,$=rt,i.width=Math.floor(R*rt),i.height=Math.floor(Q*rt),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(Xt)},this.setViewport=function(R,Q,rt,lt){R.isVector4?Xt.set(R.x,R.y,R.z,R.w):Xt.set(R,Q,rt,lt),Ut.viewport(B.copy(Xt).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(re)},this.setScissor=function(R,Q,rt,lt){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,Q,rt,lt),Ut.scissor(et.copy(re).multiplyScalar($).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(R){Ut.setScissorTest(Ne=R)},this.setOpaqueSort=function(R){Mt=R},this.setTransparentSort=function(R){Et=R},this.getClearColor=function(R){return R.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(R=!0,Q=!0,rt=!0){let lt=0;if(R){let J=!1;if(z!==null){const Tt=z.texture.format;J=Tt===_m||Tt===vm||Tt===gm}if(J){const Tt=z.texture.type,Rt=Tt===Xa||Tt===mr||Tt===zl||Tt===Ao||Tt===pm||Tt===mm,wt=ee.getClearColor(),Lt=ee.getClearAlpha(),ne=wt.r,oe=wt.g,$t=wt.b;Rt?(E[0]=ne,E[1]=oe,E[2]=$t,E[3]=Lt,k.clearBufferuiv(k.COLOR,0,E)):(T[0]=ne,T[1]=oe,T[2]=$t,T[3]=Lt,k.clearBufferiv(k.COLOR,0,T))}else lt|=k.COLOR_BUFFER_BIT}Q&&(lt|=k.DEPTH_BUFFER_BIT),rt&&(lt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",yt,!1),i.removeEventListener("webglcontextrestored",zt,!1),i.removeEventListener("webglcontextcreationerror",Ht,!1),ee.dispose(),Bt.dispose(),xe.dispose(),jt.dispose(),A.dispose(),at.dispose(),gt.dispose(),We.dispose(),X.dispose(),Zt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Qn),ut.removeEventListener("sessionend",Xl),ma.stop()};function yt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const R=Ae.autoReset,Q=qt.enabled,rt=qt.autoUpdate,lt=qt.needsUpdate,J=qt.type;It(),Ae.autoReset=R,qt.enabled=Q,qt.autoUpdate=rt,qt.needsUpdate=lt,qt.type=J}function Ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function fe(R){const Q=R.target;Q.removeEventListener("dispose",fe),cn(Q)}function cn(R){Ln(R),jt.remove(R)}function Ln(R){const Q=jt.get(R).programs;Q!==void 0&&(Q.forEach(function(rt){Zt.releaseProgram(rt)}),R.isShaderMaterial&&Zt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,rt,lt,J,Tt){Q===null&&(Q=At);const Rt=J.isMesh&&J.matrixWorld.determinant()<0,wt=af(R,Q,rt,lt,J);Ut.setMaterial(lt,Rt);let Lt=rt.index,ne=1;if(lt.wireframe===!0){if(Lt=St.getWireframeAttribute(rt),Lt===void 0)return;ne=2}const oe=rt.drawRange,$t=rt.attributes.position;let Oe=oe.start*ne,Fe=(oe.start+oe.count)*ne;Tt!==null&&(Oe=Math.max(Oe,Tt.start*ne),Fe=Math.min(Fe,(Tt.start+Tt.count)*ne)),Lt!==null?(Oe=Math.max(Oe,0),Fe=Math.min(Fe,Lt.count)):$t!=null&&(Oe=Math.max(Oe,0),Fe=Math.min(Fe,$t.count));const en=Fe-Oe;if(en<0||en===1/0)return;We.setup(J,lt,wt,rt,Lt);let Je,Se=kt;if(Lt!==null&&(Je=_t.get(Lt),Se=ye,Se.setIndex(Je)),J.isMesh)lt.wireframe===!0?(Ut.setLineWidth(lt.wireframeLinewidth*Be()),Se.setMode(k.LINES)):Se.setMode(k.TRIANGLES);else if(J.isLine){let Qt=lt.linewidth;Qt===void 0&&(Qt=1),Ut.setLineWidth(Qt*Be()),J.isLineSegments?Se.setMode(k.LINES):J.isLineLoop?Se.setMode(k.LINE_LOOP):Se.setMode(k.LINE_STRIP)}else J.isPoints?Se.setMode(k.POINTS):J.isSprite&&Se.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Se.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))Se.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Qt=J._multiDrawStarts,un=J._multiDrawCounts,we=J._multiDrawCount,Pn=Lt?_t.get(Lt).bytesPerElement:1,rn=jt.get(lt).currentProgram.getUniforms();for(let Kn=0;Kn<we;Kn++)rn.setValue(k,"_gl_DrawID",Kn),Se.render(Qt[Kn]/Pn,un[Kn])}else if(J.isInstancedMesh)Se.renderInstances(Oe,en,J.count);else if(rt.isInstancedBufferGeometry){const Qt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,un=Math.min(rt.instanceCount,Qt);Se.renderInstances(Oe,en,un)}else Se.render(Oe,en)};function Le(R,Q,rt){R.transparent===!0&&R.side===xn&&R.forceSinglePass===!1?(R.side=oi,R.needsUpdate=!0,va(R,Q,rt),R.side=Rs,R.needsUpdate=!0,va(R,Q,rt),R.side=xn):va(R,Q,rt)}this.compile=function(R,Q,rt=null){rt===null&&(rt=R),x=xe.get(rt),x.init(Q),L.push(x),rt.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),R!==rt&&R.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights();const lt=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Tt=J.material;if(Tt)if(Array.isArray(Tt))for(let Rt=0;Rt<Tt.length;Rt++){const wt=Tt[Rt];Le(wt,rt,J),lt.add(wt)}else Le(Tt,rt,J),lt.add(Tt)}),L.pop(),x=null,lt},this.compileAsync=function(R,Q,rt=null){const lt=this.compile(R,Q,rt);return new Promise(J=>{function Tt(){if(lt.forEach(function(Rt){jt.get(Rt).currentProgram.isReady()&&lt.delete(Rt)}),lt.size===0){J(R);return}setTimeout(Tt,10)}ue.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let sn=null;function On(R){sn&&sn(R)}function Qn(){ma.stop()}function Xl(){ma.start()}const ma=new Ux;ma.setAnimationLoop(On),typeof self<"u"&&ma.setContext(self),this.setAnimationLoop=function(R){sn=R,ut.setAnimationLoop(R),R===null?ma.stop():ma.start()},ut.addEventListener("sessionstart",Qn),ut.addEventListener("sessionend",Xl),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Q),Q=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,Q,z),x=xe.get(R,L.length),x.init(Q),L.push(x),Ct.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),O.setFromProjectionMatrix(Ct),vt=this.localClippingEnabled,K=bt.init(this.clippingPlanes,vt),M=Bt.get(R,D.length),M.init(),D.push(M),ut.enabled===!0&&ut.isPresenting===!0){const Tt=C.xr.getDepthSensingMesh();Tt!==null&&Io(Tt,Q,-1/0,C.sortObjects)}Io(R,Q,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(Mt,Et),Dt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Dt&&ee.addToRenderList(M,R),this.info.render.frame++,K===!0&&bt.beginShadows();const rt=x.state.shadowsArray;qt.render(rt,R,Q),K===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=M.opaque,J=M.transmissive;if(x.setupLights(),Q.isArrayCamera){const Tt=Q.cameras;if(J.length>0)for(let Rt=0,wt=Tt.length;Rt<wt;Rt++){const Lt=Tt[Rt];Ns(lt,J,R,Lt)}Dt&&ee.render(R);for(let Rt=0,wt=Tt.length;Rt<wt;Rt++){const Lt=Tt[Rt];Us(M,R,Lt,Lt.viewport)}}else J.length>0&&Ns(lt,J,R,Q),Dt&&ee.render(R),Us(M,R,Q);z!==null&&U===0&&(P.updateMultisampleRenderTarget(z),P.updateRenderTargetMipmap(z)),R.isScene===!0&&R.onAfterRender(C,R,Q),We.resetDefaultState(),N=-1,w=null,L.pop(),L.length>0?(x=L[L.length-1],K===!0&&bt.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,D.pop(),D.length>0?M=D[D.length-1]:M=null};function Io(R,Q,rt,lt){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||O.intersectsSprite(R)){lt&&Vt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ct);const Rt=gt.update(R),wt=R.material;wt.visible&&M.push(R,Rt,wt,rt,Vt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||O.intersectsObject(R))){const Rt=gt.update(R),wt=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Vt.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Vt.copy(Rt.boundingSphere.center)),Vt.applyMatrix4(R.matrixWorld).applyMatrix4(Ct)),Array.isArray(wt)){const Lt=Rt.groups;for(let ne=0,oe=Lt.length;ne<oe;ne++){const $t=Lt[ne],Oe=wt[$t.materialIndex];Oe&&Oe.visible&&M.push(R,Rt,Oe,rt,Vt.z,$t)}}else wt.visible&&M.push(R,Rt,wt,rt,Vt.z,null)}}const Tt=R.children;for(let Rt=0,wt=Tt.length;Rt<wt;Rt++)Io(Tt[Rt],Q,rt,lt)}function Us(R,Q,rt,lt){const J=R.opaque,Tt=R.transmissive,Rt=R.transparent;x.setupLightsView(rt),K===!0&&bt.setGlobalState(C.clippingPlanes,rt),lt&&Ut.viewport(B.copy(lt)),J.length>0&&ga(J,Q,rt),Tt.length>0&&ga(Tt,Q,rt),Rt.length>0&&ga(Rt,Q,rt),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Ns(R,Q,rt,lt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[lt.id]===void 0&&(x.state.transmissionRenderTarget[lt.id]=new Qi(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Ga:Xa,minFilter:dr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const Tt=x.state.transmissionRenderTarget[lt.id],Rt=lt.viewport||B;Tt.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);const wt=C.getRenderTarget();C.setRenderTarget(Tt),C.getClearColor(mt),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),Dt&&ee.render(rt);const Lt=C.toneMapping;C.toneMapping=Cs;const ne=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),x.setupLightsView(lt),K===!0&&bt.setGlobalState(C.clippingPlanes,lt),ga(R,rt,lt),P.updateMultisampleRenderTarget(Tt),P.updateRenderTargetMipmap(Tt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let $t=0,Oe=Q.length;$t<Oe;$t++){const Fe=Q[$t],en=Fe.object,Je=Fe.geometry,Se=Fe.material,Qt=Fe.group;if(Se.side===xn&&en.layers.test(lt.layers)){const un=Se.side;Se.side=oi,Se.needsUpdate=!0,$i(en,rt,lt,Je,Se,Qt),Se.side=un,Se.needsUpdate=!0,oe=!0}}oe===!0&&(P.updateMultisampleRenderTarget(Tt),P.updateRenderTargetMipmap(Tt))}C.setRenderTarget(wt),C.setClearColor(mt,ht),ne!==void 0&&(lt.viewport=ne),C.toneMapping=Lt}function ga(R,Q,rt){const lt=Q.isScene===!0?Q.overrideMaterial:null;for(let J=0,Tt=R.length;J<Tt;J++){const Rt=R[J],wt=Rt.object,Lt=Rt.geometry,ne=lt===null?Rt.material:lt,oe=Rt.group;wt.layers.test(rt.layers)&&$i(wt,Q,rt,Lt,ne,oe)}}function $i(R,Q,rt,lt,J,Tt){R.onBeforeRender(C,Q,rt,lt,J,Tt),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(C,Q,rt,lt,R,Tt),J.transparent===!0&&J.side===xn&&J.forceSinglePass===!1?(J.side=oi,J.needsUpdate=!0,C.renderBufferDirect(rt,Q,lt,J,R,Tt),J.side=Rs,J.needsUpdate=!0,C.renderBufferDirect(rt,Q,lt,J,R,Tt),J.side=xn):C.renderBufferDirect(rt,Q,lt,J,R,Tt),R.onAfterRender(C,Q,rt,lt,J,Tt)}function va(R,Q,rt){Q.isScene!==!0&&(Q=At);const lt=jt.get(R),J=x.state.lights,Tt=x.state.shadowsArray,Rt=J.state.version,wt=Zt.getParameters(R,J.state,Tt,Q,rt),Lt=Zt.getProgramCacheKey(wt);let ne=lt.programs;lt.environment=R.isMeshStandardMaterial?Q.environment:null,lt.fog=Q.fog,lt.envMap=(R.isMeshStandardMaterial?at:A).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,ne===void 0&&(R.addEventListener("dispose",fe),ne=new Map,lt.programs=ne);let oe=ne.get(Lt);if(oe!==void 0){if(lt.currentProgram===oe&&lt.lightsStateVersion===Rt)return zo(R,wt),oe}else wt.uniforms=Zt.getUniforms(R),R.onBeforeCompile(wt,C),oe=Zt.acquireProgram(wt,Lt),ne.set(Lt,oe),lt.uniforms=wt.uniforms;const $t=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=bt.uniform),zo(R,wt),lt.needsLights=Bo(R),lt.lightsStateVersion=Rt,lt.needsLights&&($t.ambientLightColor.value=J.state.ambient,$t.lightProbe.value=J.state.probe,$t.directionalLights.value=J.state.directional,$t.directionalLightShadows.value=J.state.directionalShadow,$t.spotLights.value=J.state.spot,$t.spotLightShadows.value=J.state.spotShadow,$t.rectAreaLights.value=J.state.rectArea,$t.ltc_1.value=J.state.rectAreaLTC1,$t.ltc_2.value=J.state.rectAreaLTC2,$t.pointLights.value=J.state.point,$t.pointLightShadows.value=J.state.pointShadow,$t.hemisphereLights.value=J.state.hemi,$t.directionalShadowMap.value=J.state.directionalShadowMap,$t.directionalShadowMatrix.value=J.state.directionalShadowMatrix,$t.spotShadowMap.value=J.state.spotShadowMap,$t.spotLightMatrix.value=J.state.spotLightMatrix,$t.spotLightMap.value=J.state.spotLightMap,$t.pointShadowMap.value=J.state.pointShadowMap,$t.pointShadowMatrix.value=J.state.pointShadowMatrix),lt.currentProgram=oe,lt.uniformsList=null,oe}function qa(R){if(R.uniformsList===null){const Q=R.currentProgram.getUniforms();R.uniformsList=ku.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function zo(R,Q){const rt=jt.get(R);rt.outputColorSpace=Q.outputColorSpace,rt.batching=Q.batching,rt.batchingColor=Q.batchingColor,rt.instancing=Q.instancing,rt.instancingColor=Q.instancingColor,rt.instancingMorph=Q.instancingMorph,rt.skinning=Q.skinning,rt.morphTargets=Q.morphTargets,rt.morphNormals=Q.morphNormals,rt.morphColors=Q.morphColors,rt.morphTargetsCount=Q.morphTargetsCount,rt.numClippingPlanes=Q.numClippingPlanes,rt.numIntersection=Q.numClipIntersection,rt.vertexAlphas=Q.vertexAlphas,rt.vertexTangents=Q.vertexTangents,rt.toneMapping=Q.toneMapping}function af(R,Q,rt,lt,J){Q.isScene!==!0&&(Q=At),P.resetTextureUnits();const Tt=Q.fog,Rt=lt.isMeshStandardMaterial?Q.environment:null,wt=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Co,Lt=(lt.isMeshStandardMaterial?at:A).get(lt.envMap||Rt),ne=lt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,oe=!!rt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),$t=!!rt.morphAttributes.position,Oe=!!rt.morphAttributes.normal,Fe=!!rt.morphAttributes.color;let en=Cs;lt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(en=C.toneMapping);const Je=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Se=Je!==void 0?Je.length:0,Qt=jt.get(lt),un=x.state.lights;if(K===!0&&(vt===!0||R!==w)){const Vn=R===w&&lt.id===N;bt.setState(lt,R,Vn)}let we=!1;lt.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==un.state.version||Qt.outputColorSpace!==wt||J.isBatchedMesh&&Qt.batching===!1||!J.isBatchedMesh&&Qt.batching===!0||J.isBatchedMesh&&Qt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Qt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Qt.instancing===!1||!J.isInstancedMesh&&Qt.instancing===!0||J.isSkinnedMesh&&Qt.skinning===!1||!J.isSkinnedMesh&&Qt.skinning===!0||J.isInstancedMesh&&Qt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Qt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Qt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Qt.instancingMorph===!1&&J.morphTexture!==null||Qt.envMap!==Lt||lt.fog===!0&&Qt.fog!==Tt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==bt.numPlanes||Qt.numIntersection!==bt.numIntersection)||Qt.vertexAlphas!==ne||Qt.vertexTangents!==oe||Qt.morphTargets!==$t||Qt.morphNormals!==Oe||Qt.morphColors!==Fe||Qt.toneMapping!==en||Qt.morphTargetsCount!==Se)&&(we=!0):(we=!0,Qt.__version=lt.version);let Pn=Qt.currentProgram;we===!0&&(Pn=va(lt,Q,J));let rn=!1,Kn=!1,Wa=!1;const $e=Pn.getUniforms(),Sn=Qt.uniforms;if(Ut.useProgram(Pn.program)&&(rn=!0,Kn=!0,Wa=!0),lt.id!==N&&(N=lt.id,Kn=!0),rn||w!==R){Ut.buffers.depth.getReversed()?(ft.copy(R.projectionMatrix),yT(ft),xT(ft),$e.setValue(k,"projectionMatrix",ft)):$e.setValue(k,"projectionMatrix",R.projectionMatrix),$e.setValue(k,"viewMatrix",R.matrixWorldInverse);const Gn=$e.map.cameraPosition;Gn!==void 0&&Gn.setValue(k,Ot.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&$e.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&$e.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Kn=!0,Wa=!0)}if(J.isSkinnedMesh){$e.setOptional(k,J,"bindMatrix"),$e.setOptional(k,J,"bindMatrixInverse");const Vn=J.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),$e.setValue(k,"boneTexture",Vn.boneTexture,P))}J.isBatchedMesh&&($e.setOptional(k,J,"batchingTexture"),$e.setValue(k,"batchingTexture",J._matricesTexture,P),$e.setOptional(k,J,"batchingIdTexture"),$e.setValue(k,"batchingIdTexture",J._indirectTexture,P),$e.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&$e.setValue(k,"batchingColorTexture",J._colorsTexture,P));const Rn=rt.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&ae.update(J,rt,Pn),(Kn||Qt.receiveShadow!==J.receiveShadow)&&(Qt.receiveShadow=J.receiveShadow,$e.setValue(k,"receiveShadow",J.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Sn.envMap.value=Lt,Sn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Q.environment!==null&&(Sn.envMapIntensity.value=Q.environmentIntensity),Kn&&($e.setValue(k,"toneMappingExposure",C.toneMappingExposure),Qt.needsLights&&ql(Sn,Wa),Tt&&lt.fog===!0&&Ft.refreshFogUniforms(Sn,Tt),Ft.refreshMaterialUniforms(Sn,lt,$,ot,x.state.transmissionRenderTarget[R.id]),ku.upload(k,qa(Qt),Sn,P)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ku.upload(k,qa(Qt),Sn,P),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&$e.setValue(k,"center",J.center),$e.setValue(k,"modelViewMatrix",J.modelViewMatrix),$e.setValue(k,"normalMatrix",J.normalMatrix),$e.setValue(k,"modelMatrix",J.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Vn=lt.uniformsGroups;for(let Gn=0,gr=Vn.length;Gn<gr;Gn++){const _a=Vn[Gn];X.update(_a,Pn),X.bind(_a,Pn)}}return Pn}function ql(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function Bo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,Q,rt){jt.get(R.texture).__webglTexture=Q,jt.get(R.depthTexture).__webglTexture=rt;const lt=jt.get(R);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=rt===void 0,lt.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Q){const rt=jt.get(R);rt.__webglFramebuffer=Q,rt.__useDefaultFramebuffer=Q===void 0};const Ls=k.createFramebuffer();this.setRenderTarget=function(R,Q=0,rt=0){z=R,I=Q,U=rt;let lt=!0,J=null,Tt=!1,Rt=!1;if(R){const Lt=jt.get(R);if(Lt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(k.FRAMEBUFFER,null),lt=!1;else if(Lt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Lt.__hasExternalTextures)P.rebindTextures(R,jt.get(R.texture).__webglTexture,jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const $t=R.depthTexture;if(Lt.__boundDepthTexture!==$t){if($t!==null&&jt.has($t)&&(R.width!==$t.image.width||R.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const ne=R.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Rt=!0);const oe=jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(oe[Q])?J=oe[Q][rt]:J=oe[Q],Tt=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?J=jt.get(R).__webglMultisampledFramebuffer:Array.isArray(oe)?J=oe[rt]:J=oe,B.copy(R.viewport),et.copy(R.scissor),it=R.scissorTest}else B.copy(Xt).multiplyScalar($).floor(),et.copy(re).multiplyScalar($).floor(),it=Ne;if(rt!==0&&(J=Ls),Ut.bindFramebuffer(k.FRAMEBUFFER,J)&&lt&&Ut.drawBuffers(R,J),Ut.viewport(B),Ut.scissor(et),Ut.setScissorTest(it),Tt){const Lt=jt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Lt.__webglTexture,rt)}else if(Rt){const Lt=jt.get(R.texture),ne=Q;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.__webglTexture,rt,ne)}else if(R!==null&&rt!==0){const Lt=jt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Lt.__webglTexture,rt)}N=-1},this.readRenderTargetPixels=function(R,Q,rt,lt,J,Tt,Rt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt]),wt){Ut.bindFramebuffer(k.FRAMEBUFFER,wt);try{const Lt=R.texture,ne=Lt.format,oe=Lt.type;if(!te.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-lt&&rt>=0&&rt<=R.height-J&&k.readPixels(Q,rt,lt,J,he.convert(ne),he.convert(oe),Tt)}finally{const Lt=z!==null?jt.get(z).__webglFramebuffer:null;Ut.bindFramebuffer(k.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(R,Q,rt,lt,J,Tt,Rt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt]),wt){const Lt=R.texture,ne=Lt.format,oe=Lt.type;if(!te.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=R.width-lt&&rt>=0&&rt<=R.height-J){Ut.bindFramebuffer(k.FRAMEBUFFER,wt);const $t=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,$t),k.bufferData(k.PIXEL_PACK_BUFFER,Tt.byteLength,k.STREAM_READ),k.readPixels(Q,rt,lt,J,he.convert(ne),he.convert(oe),0);const Oe=z!==null?jt.get(z).__webglFramebuffer:null;Ut.bindFramebuffer(k.FRAMEBUFFER,Oe);const Fe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _T(k,Fe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,$t),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Tt),k.deleteBuffer($t),k.deleteSync(Fe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Q=null,rt=0){R.isTexture!==!0&&(_o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1]);const lt=Math.pow(2,-rt),J=Math.floor(R.image.width*lt),Tt=Math.floor(R.image.height*lt),Rt=Q!==null?Q.x:0,wt=Q!==null?Q.y:0;P.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,rt,0,0,Rt,wt,J,Tt),Ut.unbindTexture()};const sf=k.createFramebuffer(),Wl=k.createFramebuffer();this.copyTextureToTexture=function(R,Q,rt=null,lt=null,J=0,Tt=null){R.isTexture!==!0&&(_o("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,R=arguments[1],Q=arguments[2],Tt=arguments[3]||0,rt=null),Tt===null&&(J!==0?(_o("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=J,J=0):Tt=0);let Rt,wt,Lt,ne,oe,$t,Oe,Fe,en;const Je=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if(rt!==null)Rt=rt.max.x-rt.min.x,wt=rt.max.y-rt.min.y,Lt=rt.isBox3?rt.max.z-rt.min.z:1,ne=rt.min.x,oe=rt.min.y,$t=rt.isBox3?rt.min.z:0;else{const Rn=Math.pow(2,-J);Rt=Math.floor(Je.width*Rn),wt=Math.floor(Je.height*Rn),R.isDataArrayTexture?Lt=Je.depth:R.isData3DTexture?Lt=Math.floor(Je.depth*Rn):Lt=1,ne=0,oe=0,$t=0}lt!==null?(Oe=lt.x,Fe=lt.y,en=lt.z):(Oe=0,Fe=0,en=0);const Se=he.convert(Q.format),Qt=he.convert(Q.type);let un;Q.isData3DTexture?(P.setTexture3D(Q,0),un=k.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(P.setTexture2DArray(Q,0),un=k.TEXTURE_2D_ARRAY):(P.setTexture2D(Q,0),un=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Q.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Q.unpackAlignment);const we=k.getParameter(k.UNPACK_ROW_LENGTH),Pn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),rn=k.getParameter(k.UNPACK_SKIP_PIXELS),Kn=k.getParameter(k.UNPACK_SKIP_ROWS),Wa=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Je.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Je.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ne),k.pixelStorei(k.UNPACK_SKIP_ROWS,oe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,$t);const $e=R.isDataArrayTexture||R.isData3DTexture,Sn=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){const Rn=jt.get(R),Vn=jt.get(Q),Gn=jt.get(Rn.__renderTarget),gr=jt.get(Vn.__renderTarget);Ut.bindFramebuffer(k.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,gr.__webglFramebuffer);for(let _a=0;_a<Lt;_a++)$e&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.get(R).__webglTexture,J,$t+_a),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.get(Q).__webglTexture,Tt,en+_a)),k.blitFramebuffer(ne,oe,Rt,wt,Oe,Fe,Rt,wt,k.DEPTH_BUFFER_BIT,k.NEAREST);Ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||jt.has(R)){const Rn=jt.get(R),Vn=jt.get(Q);Ut.bindFramebuffer(k.READ_FRAMEBUFFER,sf),Ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,Wl);for(let Gn=0;Gn<Lt;Gn++)$e?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rn.__webglTexture,J,$t+Gn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rn.__webglTexture,J),Sn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vn.__webglTexture,Tt,en+Gn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Vn.__webglTexture,Tt),J!==0?k.blitFramebuffer(ne,oe,Rt,wt,Oe,Fe,Rt,wt,k.COLOR_BUFFER_BIT,k.NEAREST):Sn?k.copyTexSubImage3D(un,Tt,Oe,Fe,en+Gn,ne,oe,Rt,wt):k.copyTexSubImage2D(un,Tt,Oe,Fe,ne,oe,Rt,wt);Ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Sn?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(un,Tt,Oe,Fe,en,Rt,wt,Lt,Se,Qt,Je.data):Q.isCompressedArrayTexture?k.compressedTexSubImage3D(un,Tt,Oe,Fe,en,Rt,wt,Lt,Se,Je.data):k.texSubImage3D(un,Tt,Oe,Fe,en,Rt,wt,Lt,Se,Qt,Je):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Tt,Oe,Fe,Rt,wt,Se,Qt,Je.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Tt,Oe,Fe,Je.width,Je.height,Se,Je.data):k.texSubImage2D(k.TEXTURE_2D,Tt,Oe,Fe,Rt,wt,Se,Qt,Je);k.pixelStorei(k.UNPACK_ROW_LENGTH,we),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,rn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Kn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Wa),Tt===0&&Q.generateMipmaps&&k.generateMipmap(un),Ut.unbindTexture()},this.copyTextureToTexture3D=function(R,Q,rt=null,lt=null,J=0){return R.isTexture!==!0&&(_o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,lt=arguments[1]||null,R=arguments[2],Q=arguments[3],J=arguments[4]||0),_o('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Q,rt,lt,J)},this.initRenderTarget=function(R){jt.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),Ut.unbindTexture()},this.resetState=function(){I=0,U=0,z=null,Ut.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=ze._getDrawingBufferColorSpace(e),i.unpackColorSpace=ze._getUnpackColorSpace()}}class FC{constructor(){ct(this,"group",new Ke);ct(this,"hitbox");ct(this,"canvas");ct(this,"ctx");ct(this,"screenTex");ct(this,"phraseIndex",0);ct(this,"phraseTimer",0);ct(this,"staticTimer",0);ct(this,"currentChannel",0);ct(this,"seenChannels",new Set([0]));ct(this,"basePos",new G);ct(this,"bodyMat");this.canvas=document.createElement("canvas"),this.canvas.width=256,this.canvas.height=192,this.ctx=this.canvas.getContext("2d"),this.screenTex=new Ji(this.canvas),this.screenTex.colorSpace=pn,this.screenTex.magFilter=Fi,this.bodyMat=new ge({color:"#1b1130",emissive:"#7DF9FF",emissiveIntensity:.24,roughness:.65});const e=new Gl("#7DF9FF",3.5,4.8,1.5);e.position.set(-.7,1.1,1.2),this.group.add(e);const i=new xt(new Ki(.32,.48,1.9,12),this.bodyMat);i.position.y=-1.2;const s=new xt(new Ze(1.15,.34,.45),this.bodyMat);s.position.y=-.35,this.group.add(i,s);const l=new ge({color:"#34294a",emissive:"#F7C6D9",emissiveIntensity:.1,roughness:.48,metalness:.28}),c=new xt(new Ze(1.42,1.12,1.05),l);c.position.y=.48,this.group.add(c);const d=new ge({color:"#c8d4e0",metalness:.8});for(const p of[-1,1]){const m=new xt(new Ki(.015,.02,.95,8),d);m.position.set(p*.28,1.38,-.1),m.rotation.z=p*-.45,this.group.add(m)}const h=new xt(new qe(1.18,.88),new mn({map:this.screenTex}));h.position.set(0,.48,.535),this.group.add(h),this.hitbox=new xt(new Ze(1.5,1.25,1.2),new mn({visible:!1})),this.hitbox.position.y=.48,this.hitbox.userData={interactiveType:"crt_head",label:"CABEZA DE TV — CLIC PARA ZAPPING"},this.group.add(this.hitbox),this.renderCRTFrame(0)}setAnchor(e){this.basePos.copy(e),this.group.position.copy(e)}renderChannelStatic(e){const{width:i,height:s}=this.canvas,l=this.ctx.createImageData(i,s),c=l.data;for(let h=0;h<c.length;h+=4){const p=Math.floor(Math.random()*215);c[h]=e>.55&&Math.random()>.92?255:p*.72,c[h+1]=p*.95,c[h+2]=Math.min(255,p+35),c[h+3]=255}this.ctx.putImageData(l,0,0);const d=Date.now()*.08%s;if(this.ctx.fillStyle="rgba(9, 6, 23, 0.48)",this.ctx.fillRect(0,d,i,22),this.phraseTimer<3){const h=du[this.phraseIndex%du.length];this.ctx.fillStyle="rgba(9, 6, 23, 0.78)",this.ctx.fillRect(10,s/2-26,i-20,52);const p=(Math.random()-.5)*(2+e*5);this.ctx.font='bold 14px "Courier New", monospace',this.ctx.textAlign="center",this.ctx.textBaseline="middle",this.ctx.fillStyle=e>.5?"#FF003C":"#00F0FF",this.ctx.fillText(h,i/2+p,s/2-1),this.ctx.fillStyle="#E8F1F2",this.ctx.fillText(h,i/2,s/2)}}renderChannelSMPTE(){const{width:e,height:i}=this.canvas,s=["#c0c0c0","#c0c000","#00c0c0","#00c000","#c000c0","#c00000","#0000c0"],l=e/s.length;s.forEach((d,h)=>{this.ctx.fillStyle=d,this.ctx.fillRect(h*l,0,Math.ceil(l),i*.68)}),["#0000c0","#131313","#c000c0","#131313","#00c0c0","#131313","#c0c0c0"].forEach((d,h)=>{this.ctx.fillStyle=d,this.ctx.fillRect(h*l,i*.68,Math.ceil(l),i*.12)}),this.ctx.fillStyle="#09091a",this.ctx.fillRect(0,i*.8,e,i*.2),this.ctx.fillStyle="#ffffff",this.ctx.fillRect(e*.22,i*.8,e*.18,i*.2),this.ctx.fillStyle="rgba(0, 0, 0, 0.72)",this.ctx.fillRect(e/2-72,16,144,24),this.ctx.fillStyle="#FFFCE8",this.ctx.font='bold 13px "Courier New", monospace',this.ctx.textAlign="center",this.ctx.fillText("CH-02 // 1999",e/2,32)}renderChannelEye(){const{width:e,height:i}=this.canvas;this.ctx.fillStyle="#090617",this.ctx.fillRect(0,0,e,i);const s=Date.now()*.002,l=Math.sin(s*2.1)*8,c=Math.cos(s*1.6)*4;this.ctx.fillStyle="#E8F1F2",this.ctx.beginPath(),this.ctx.ellipse(e/2,i/2,108,62,0,0,Math.PI*2),this.ctx.fill(),this.ctx.fillStyle="#00F0FF",this.ctx.beginPath(),this.ctx.arc(e/2+l,i/2+c,38,0,Math.PI*2),this.ctx.fill(),this.ctx.fillStyle="#05010d",this.ctx.beginPath(),this.ctx.arc(e/2+l*1.2,i/2+c*1.2,18,0,Math.PI*2),this.ctx.fill(),this.ctx.fillStyle="#FF003C",this.ctx.font='bold 12px "Courier New", monospace',this.ctx.textAlign="center",this.ctx.fillText("CH-03 // TE RECONOZCO",e/2,i-16)}renderChannelCode0314(){const{width:e,height:i}=this.canvas;this.ctx.fillStyle="#05020c",this.ctx.fillRect(0,0,e,i);for(let s=0;s<16;s++)this.ctx.fillStyle=s%2===0?"rgba(255, 0, 60, 0.22)":"rgba(0, 240, 255, 0.22)",this.ctx.fillRect(0,Math.random()*i,e,4+Math.random()*8);this.ctx.textAlign="center",this.ctx.fillStyle="#00F0FF",this.ctx.font='bold 13px "Courier New", monospace',this.ctx.fillText("CH-04 // TRANSMISIÓN OCULTA",e/2,46),this.ctx.fillStyle="#FF003C",this.ctx.font='bold 44px "Courier New", monospace',this.ctx.fillText("0314",e/2+(Math.random()-.5)*3,108),this.ctx.fillStyle="#FFFCE8",this.ctx.font='bold 12px "Courier New", monospace',this.ctx.fillText("TECLEA EL CÓDIGO",e/2,152)}renderCRTFrame(e){this.currentChannel===0?this.renderChannelStatic(e):this.currentChannel===1?this.renderChannelSMPTE():this.currentChannel===2?this.renderChannelEye():this.renderChannelCode0314(),this.screenTex.needsUpdate=!0}update(e,i,s){this.group.position.y=this.basePos.y+Math.sin(i*.85+1.2)*.07,this.group.rotation.y=Math.sin(i*.45)*.18+.15,this.bodyMat.emissive.set(s>.5?"#FF003C":"#7DF9FF"),this.phraseTimer+=e,this.phraseTimer>4.4&&(this.phraseTimer=0,this.phraseIndex=(this.phraseIndex+1)%du.length),this.staticTimer+=e,this.staticTimer>=.055&&(this.staticTimer=0,this.renderCRTFrame(s))}onClick(){this.currentChannel=(this.currentChannel+1)%4,this.seenChannels.add(this.currentChannel),this.phraseTimer=0,this.phraseIndex=(this.phraseIndex+1)%du.length,ji(),this.currentChannel===1&&X1();const e=["ESTÁTICA","BARRAS SMPTE 1999","OJO EN PRIMER PLANO","CÓDIGO 0314"];Yt.recordEntityEncounter("crt_head",`Cabeza de TV sintonizó Canal ${this.currentChannel+1}: ${e[this.currentChannel]}.`,4),this.seenChannels.size>=4&&Yt.unlockSecret("cursed_zapping")}}function pa(o,e){const i=document.createElement("canvas");i.width=o,i.height=e;const s=i.getContext("2d");return[i,s]}function IC(){const[e,i]=pa(512,512),s=8,l=512/s;i.fillStyle="#e7f8fa",i.fillRect(0,0,512,512);for(let d=0;d<s;d++)for(let h=0;h<s;h++){const p=232+Math.floor(Math.sin(h*1.7+d*2.3)*10),m=248+Math.floor(Math.cos(h*2.1-d)*6);i.fillStyle=`rgb(${p-10}, ${p+4}, ${Math.min(255,m)})`,i.fillRect(h*l+2,d*l+2,l-4,l-4);const v=i.createLinearGradient(h*l,d*l,(h+1)*l,(d+1)*l);v.addColorStop(0,"rgba(255, 255, 255, 0.35)"),v.addColorStop(.5,"rgba(125, 249, 255, 0.08)"),v.addColorStop(1,"rgba(40, 120, 140, 0.12)"),i.fillStyle=v,i.fillRect(h*l+2,d*l+2,l-4,l-4)}i.strokeStyle="rgba(120, 155, 165, 0.72)",i.lineWidth=3;for(let d=0;d<=s;d++){const h=d*l;i.beginPath(),i.moveTo(h,0),i.lineTo(h,512),i.stroke(),i.beginPath(),i.moveTo(0,h),i.lineTo(512,h),i.stroke()}for(let d=0;d<18;d++){const h=(Math.sin(d*45.1)*.5+.5)*512,p=(Math.cos(d*23.7)*.5+.5)*512,m=18+d%5*10,v=i.createRadialGradient(h,p,2,h,p,m);v.addColorStop(0,"rgba(125, 249, 255, 0.14)"),v.addColorStop(1,"rgba(125, 249, 255, 0)"),i.fillStyle=v,i.beginPath(),i.arc(h,p,m,0,Math.PI*2),i.fill()}const c=new Ji(e);return c.wrapS=Ii,c.wrapT=Ii,c.colorSpace=pn,c}function zC(){const[e,i]=pa(512,512);i.fillStyle="#8EE4AF",i.fillRect(0,0,512,512);for(let l=0;l<900;l++){const c=Math.sin(l*12.9898)*43758.5453%1,d=Math.sin(l*78.233)*19341.123%1,h=Math.abs(c)*512,p=Math.abs(d)*512,m=l%3===0?"#A9F5C2":l%3===1?"#64D493":"#76E09F";i.fillStyle=m,i.globalAlpha=.28,i.fillRect(h,p,6+l%8,3+l%5)}i.globalAlpha=1;for(let l=0;l<2400;l++){const c=Math.abs(Math.sin(l*91.7)*9817.3%1)*512,d=Math.abs(Math.cos(l*37.2)*5129.7%1)*512;i.strokeStyle=l%2===0?"rgba(42, 140, 88, 0.35)":"rgba(218, 255, 226, 0.25)",i.lineWidth=1,i.beginPath(),i.moveTo(c,d),i.lineTo(c+(l%3-1)*2,d-5-l%4),i.stroke()}const s=new Ji(e);return s.wrapS=Ii,s.wrapT=Ii,s.repeat.set(14,14),s.colorSpace=pn,s}function Uo(){const[e,i]=pa(512,512),s=512/2,l=512/2;i.fillStyle="#E8F1F2",i.fillRect(0,0,512,512);const c=i.createRadialGradient(s,l,40,s,l,512*.5);c.addColorStop(0,"#FFFFFF"),c.addColorStop(.65,"#E2ECEF"),c.addColorStop(1,"#9BA5B4"),i.fillStyle=c,i.fillRect(0,0,512,512),i.strokeStyle="rgba(255, 0, 60, 0.28)",i.lineWidth=1.2;for(let m=0;m<28;m++){const v=m/28*Math.PI*2+m%3*.08,g=128+m%4*10,_=225;i.beginPath(),i.moveTo(s+Math.cos(v)*g,l+Math.sin(v)*g);const S=v+Math.sin(m*4.2)*.12;i.quadraticCurveTo(s+Math.cos(S)*((g+_)*.5),l+Math.sin(S)*((g+_)*.5),s+Math.cos(v+.05)*_,l+Math.sin(v+.05)*_),i.stroke()}const d=112,h=i.createRadialGradient(s,l,24,s,l,d);h.addColorStop(0,"#090617"),h.addColorStop(.32,"#00F0FF"),h.addColorStop(.68,"#3B1E7A"),h.addColorStop(.92,"#1A0B2E"),h.addColorStop(1,"#090617"),i.beginPath(),i.arc(s,l,d,0,Math.PI*2),i.fillStyle=h,i.fill();for(let m=0;m<220;m++){const v=m/220*Math.PI*2,g=36+m%5*4,_=d-6-m%7*3;i.strokeStyle=m%3===0?"rgba(125, 249, 255, 0.45)":m%3===1?"rgba(247, 198, 217, 0.25)":"rgba(14, 8, 30, 0.42)",i.lineWidth=1.2,i.beginPath(),i.moveTo(s+Math.cos(v)*g,l+Math.sin(v)*g),i.lineTo(s+Math.cos(v+.015)*_,l+Math.sin(v+.015)*_),i.stroke()}i.fillStyle="rgba(255, 252, 232, 0.9)",i.beginPath(),i.ellipse(s-28,l-30,14,9,-.5,0,Math.PI*2),i.fill();const p=new Ji(e);return p.colorSpace=pn,p}function Fx(){const[i,s]=pa(512,256);s.clearRect(0,0,512,256),s.save();for(let c=0;c<16;c++){const d=c/15,h=-.35+d*.95,p=215-d*95,m=24+d*32,v=128+d*28,g=m+Math.cos(h)*p,_=v+Math.sin(h)*p*.55-(1-d)*58;s.fillStyle=c%2===0?"rgba(255, 252, 232, 0.92)":"rgba(218, 240, 255, 0.85)",s.strokeStyle="#1b112c",s.lineWidth=2,s.beginPath(),s.moveTo(m,v),s.quadraticCurveTo((m+g)*.52,Math.min(v,_)-22,g,_),s.quadraticCurveTo((m+g)*.48,Math.max(v,_)+12,m,v+10),s.closePath(),s.fill(),s.stroke(),s.strokeStyle="rgba(45, 30, 62, 0.55)",s.lineWidth=1;for(let S=1;S<=7;S++){const E=S/8,T=m+(g-m)*E,M=v+(_-v)*E;s.beginPath(),s.moveTo(T,M-4),s.lineTo(T+7,M+5),s.stroke()}}s.restore();const l=new Ji(i);return l.colorSpace=pn,l}function Jy(o){const[e,i]=pa(256,128);i.fillStyle="#140c21",i.fillRect(0,0,256,128),i.strokeStyle="#7DF9FF",i.lineWidth=5,i.strokeRect(8,8,240,112),i.fillStyle="#FFFCE8",i.font='bold 58px "Courier New", monospace',i.textAlign="center",i.textBaseline="middle",i.fillText(o,128,66);const s=new Ji(e);return s.colorSpace=pn,s}function BC(o){const[e,i]=pa(512,128);i.clearRect(0,0,512,128),i.fillStyle="rgba(9, 6, 23, 0.72)",i.fillRect(16,22,480,84),i.strokeStyle="rgba(125, 249, 255, 0.85)",i.lineWidth=3,i.strokeRect(16,22,480,84),i.fillStyle="#FFFCE8",i.font='italic 30px "Times New Roman", Georgia, serif',i.textAlign="center",i.textBaseline="middle",i.shadowColor="#7DF9FF",i.shadowBlur=12,i.fillText(o,256,65);const s=new Ji(e);return s.colorSpace=pn,s}function HC(){const[e,i]=pa(512,512);i.fillStyle="#dfb5c5",i.fillRect(0,0,512,512);for(let l=0;l<65;l++){const c=Math.abs(Math.sin(l*19.7)*8191.3%1)*512,d=Math.abs(Math.cos(l*43.1)*5217.9%1)*512,h=26+l%6*18,p=18+l%5*14;i.fillStyle=l%2===0?"rgba(176, 128, 148, 0.42)":"rgba(247, 224, 232, 0.38)",i.fillRect(c,d,h,p),i.strokeStyle="rgba(110, 72, 92, 0.28)",i.lineWidth=1.5,i.strokeRect(c,d,h,p)}for(let l=0;l<40;l++){const c=l/40*512+l%3*5,d=i.createLinearGradient(c,0,c,512);d.addColorStop(0,"rgba(65, 38, 58, 0.22)"),d.addColorStop(.5,"rgba(65, 38, 58, 0.04)"),d.addColorStop(1,"rgba(40, 22, 42, 0.28)"),i.fillStyle=d,i.fillRect(c,0,6,512)}const s=new Ji(e);return s.wrapS=Ii,s.wrapT=Ii,s.repeat.set(8,2),s.colorSpace=pn,s}function VC(){const[e,i]=pa(512,512);i.fillStyle="#07050d",i.fillRect(0,0,512,512);const s=["#ff2df0","#00f0ff","#39ff14","#ffe600","#ff4d6d"];for(let c=0;c<110;c++){const d=Math.abs(Math.sin(c*17.3)*4911.7%1)*512,h=Math.abs(Math.cos(c*29.9)*7321.1%1)*512,p=s[c%s.length];i.strokeStyle=p,i.fillStyle=p,i.lineWidth=3;const m=c%4;m===0?(i.beginPath(),i.moveTo(d,h),i.lineTo(d+12,h-10),i.lineTo(d+24,h+6),i.lineTo(d+36,h-6),i.stroke()):m===1?(i.beginPath(),i.moveTo(d,h-12),i.lineTo(d+12,h+10),i.lineTo(d-12,h+10),i.closePath(),i.stroke()):m===2?(i.beginPath(),i.moveTo(d,h-11),i.lineTo(d+3,h-3),i.lineTo(d+11,h),i.lineTo(d+3,h+3),i.lineTo(d,h+11),i.lineTo(d-3,h+3),i.lineTo(d-11,h),i.lineTo(d-3,h-3),i.closePath(),i.fill()):(i.beginPath(),i.arc(d,h,9,.2,Math.PI*1.4),i.stroke())}const l=new Ji(e);return l.wrapS=Ii,l.wrapT=Ii,l.repeat.set(6,6),l.colorSpace=pn,l}function GC(){const[i,s]=pa(1024,512),l=s.createLinearGradient(0,0,0,512);l.addColorStop(0,"#070312"),l.addColorStop(.7,"#110626"),l.addColorStop(1,"#091f17"),s.fillStyle=l,s.fillRect(0,0,1024,512),s.fillStyle="#0c3322",s.strokeStyle="#39ff14",s.lineWidth=3,s.beginPath(),s.moveTo(0,512),s.lineTo(0,512*.72),s.quadraticCurveTo(1024*.25,512*.56,1024*.52,512*.74),s.quadraticCurveTo(1024*.78,512*.9,1024,512*.66),s.lineTo(1024,512),s.closePath(),s.fill(),s.stroke();const c=["#ff2df0","#00d4ff","#39ff14"];for(let h=0;h<16;h++){const p=60+h*137%904,m=45+h*73%(512*.55),v=c[h%c.length];s.save(),s.strokeStyle=v,s.fillStyle=v,s.shadowColor=v,s.shadowBlur=14,s.lineWidth=3,s.beginPath(),s.moveTo(p,m),s.lineTo(p-68,m+28),s.stroke(),s.beginPath(),s.arc(p,m,6,0,Math.PI*2),s.fill(),s.restore()}s.save(),s.strokeStyle="#ff2df0",s.fillStyle="#1b093a",s.shadowColor="#ff2df0",s.shadowBlur=16,s.lineWidth=3,s.beginPath(),s.arc(1024*.72,512*.28,42,0,Math.PI*2),s.fill(),s.stroke(),s.strokeStyle="#00d4ff",s.beginPath(),s.ellipse(1024*.72,512*.28,76,18,-.25,0,Math.PI*2),s.stroke(),s.restore();const d=new Ji(i);return d.wrapS=Ii,d.colorSpace=pn,d}function kC(){const[o,e]=pa(768,128);e.clearRect(0,0,768,128),e.fillStyle="rgba(18, 4, 34, 0.76)",e.fillRect(16,18,736,92),e.strokeStyle="#F7C6D9",e.lineWidth=3,e.strokeRect(16,18,736,92),e.fillStyle="#FFFCE8",e.font='italic 34px "Times New Roman", Georgia, serif',e.textAlign="center",e.textBaseline="middle",e.shadowColor="#ff2df0",e.shadowBlur=16,e.fillText("Be not afraid  //  No tengas miedo",384,65);const i=new Ji(o);return i.colorSpace=pn,i}class XC{constructor(){ct(this,"group",new Ke);ct(this,"hitbox");ct(this,"eyePivot",new Ke);ct(this,"pupilMesh");ct(this,"upperLid");ct(this,"lowerLid");ct(this,"rimMat");ct(this,"currentYaw",0);ct(this,"currentPitch",0);ct(this,"blinkTimer",3.2);ct(this,"blinkProgress",0);ct(this,"isBlinking",!1);ct(this,"hoverDuration",0);ct(this,"dilation",0);ct(this,"tensionPlayed",!1);ct(this,"basePos",new G);this.rimMat=new ge({color:"#19102c",emissive:"#B8B8FF",emissiveIntensity:.34,roughness:.65});const e=new Gl("#F7C6D9",4.5,5.5,1.5);e.position.set(.8,1.4,1.4),this.group.add(e);const i=new xt(new Ki(.42,.58,2.3,14),this.rimMat);i.position.y=-1.35;const s=new xt(new Ze(1.48,.42,.56),this.rimMat);s.position.y=-.32;const l=new xt(new Ki(.18,.24,.42,12),this.rimMat);l.position.y=.02,this.group.add(i,s,l),this.eyePivot.position.y=.82,this.group.add(this.eyePivot);const c=Uo(),d=new xt(new _n(.68,32,32),new ge({map:c,roughness:.2,metalness:.05,emissive:"#ffffff",emissiveIntensity:.14}));d.rotation.y=-Math.PI/2,this.eyePivot.add(d),this.pupilMesh=new xt(new Tm(.115,28),new mn({color:"#030108"})),this.pupilMesh.position.z=.682,this.eyePivot.add(this.pupilMesh);const h=new ge({color:"#1b112c",roughness:.7,side:xn});this.upperLid=new xt(new _n(.705,24,16,0,Math.PI*2,0,Math.PI*.5),h),this.upperLid.rotation.x=-Math.PI*.48,this.lowerLid=new xt(new _n(.705,24,16,0,Math.PI*2,Math.PI*.5,Math.PI*.5),h),this.lowerLid.rotation.x=Math.PI*.48,this.eyePivot.add(this.upperLid,this.lowerLid),this.hitbox=new xt(new _n(.9,14,14),new mn({visible:!1})),this.hitbox.position.y=.82,this.hitbox.userData={interactiveType:"observer",label:"EL OBSERVADOR"},this.group.add(this.hitbox)}setAnchor(e){this.basePos.copy(e),this.group.position.copy(e)}update(e,i,s,l,c,d){this.group.position.y=this.basePos.y+Math.sin(i*1.1)*.09;const h=pr.clamp(s*.65,-.7,.7),p=pr.clamp(-l*.45,-.45,.45),m=1-Math.exp(-e*5.2);this.currentYaw+=(h-this.currentYaw)*m,this.currentPitch+=(p-this.currentPitch)*m,this.eyePivot.rotation.y=this.currentYaw,this.eyePivot.rotation.x=this.currentPitch,this.blinkTimer-=e,this.blinkTimer<=0&&!this.isBlinking&&(this.isBlinking=!0,this.blinkProgress=0,this.blinkTimer=2.6+Math.random()*4.5);let v=0;this.isBlinking&&(this.blinkProgress+=e*7.5,this.blinkProgress>=Math.PI?(this.isBlinking=!1,v=0):v=Math.sin(this.blinkProgress)),this.upperLid.rotation.x=-Math.PI*.48+v*.78,this.lowerLid.rotation.x=Math.PI*.48-v*.78,c?this.hoverDuration+=e:(this.hoverDuration=Math.max(0,this.hoverDuration-e*1.8),this.hoverDuration<.2&&(this.tensionPlayed=!1));const g=pr.clamp((this.hoverDuration-1.1)/1.4,0,1);this.dilation+=(g-this.dilation)*(1-Math.exp(-e*4));const _=1+this.dilation*1.55+Math.sin(i*14)*this.dilation*.12;this.pupilMesh.scale.setScalar(_),this.dilation>.55&&!this.tensionPlayed&&(this.tensionPlayed=!0,W_(),Yt.recordEntityEncounter("observer","El Observador dilató su pupila al sostenerle la mirada.",4)),this.rimMat.emissive.set(d>.5||this.dilation>.3?"#FF003C":"#B8B8FF"),this.rimMat.emissiveIntensity=.34+this.dilation*.9;const S=this.dilation>.35?(this.dilation-.35)*.14:0;return{proximityBoost:c?.32+this.dilation*.55:0,shake:S}}onClick(){this.hoverDuration=2.6,W_(),Yt.recordEntityEncounter("observer","Contacto directo con El Observador. Señal ocular registrada.",5)}}class qC{constructor(){ct(this,"group",new Ke);ct(this,"innerRing",new Ke);ct(this,"outerRing",new Ke);ct(this,"haloEyes",[]);ct(this,"active",!1);ct(this,"targetY",5.4);this.group.visible=!1,this.group.position.set(0,17,-14.5);const e=Uo(),i=Fx(),s=new xt(new _n(1.15,28,28),new ge({map:e,emissive:"#FFFCE8",emissiveIntensity:.3,roughness:.15}));s.rotation.y=-Math.PI/2,this.group.add(s);const l=new xt(new Do(2.15,.08,12,48),new ge({color:"#FFFCE8",emissive:"#ff2df0",emissiveIntensity:.75}));this.group.add(l);const c=new ge({map:e,emissive:"#7DF9FF",emissiveIntensity:.25}),d=new ge({color:"#240B36",side:xn});for(let g=0;g<8;g++){const _=g/8*Math.PI*2,S=new Ke;S.position.set(Math.cos(_)*2.15,Math.sin(_)*2.15,.08);const E=new xt(new _n(.24,14,14),c);E.rotation.y=-Math.PI/2;const T=new xt(new _n(.255,12,10,0,Math.PI*2,0,Math.PI*.5),d);T.rotation.x=-Math.PI*.5,S.add(E,T),this.group.add(S),this.haloEyes.push({mesh:E,lid:T,angle:_})}const h=new qe(2.5,1.3);h.translate(1.25,0,0);const p=new mn({map:i,transparent:!0,alphaTest:.08,side:xn});for(let g=0;g<6;g++){const _=new xt(h,p);_.rotation.z=g/6*Math.PI*2,this.innerRing.add(_)}this.innerRing.position.z=-.3,this.group.add(this.innerRing);for(let g=0;g<8;g++){const _=new xt(h,p);_.scale.setScalar(1.25),_.rotation.z=g/8*Math.PI*2+.2,this.outerRing.add(_)}this.outerRing.position.z=-.7,this.group.add(this.outerRing);const m=kC(),v=new xt(new qe(4.8,.8),new mn({map:m,transparent:!0,side:xn}));v.position.set(0,-2.95,.2),this.group.add(v)}summon(){this.active=!0,this.group.visible=!0,this.group.position.y=16.5}update(e,i){if(!this.active)return;const s=this.targetY+Math.sin(i*1.1)*.28;this.group.position.y+=(s-this.group.position.y)*(1-Math.exp(-e*2.2)),this.innerRing.rotation.z+=e*.35,this.outerRing.rotation.z-=e*.22;for(const l of this.haloEyes){const c=Math.sin(i*2.8-l.angle*2),d=c>.78?(c-.78)/.22:0;l.lid.rotation.x=-Math.PI*.5+d*1.45}}}class WC{constructor(){ct(this,"group",new Ke);ct(this,"eyes",[]);ct(this,"bursts",[]);ct(this,"orbitCenter",new G(0,5,-12));const e=Uo(),i=Fx(),s=new _n(.42,22,22),l=new qe(1.35,.72);l.translate(.68,0,0);const c=new mn({map:i,transparent:!0,alphaTest:.08,side:xn}),d=new ge({map:e,emissive:"#FFFCE8",emissiveIntensity:.24,roughness:.2}),h=4;for(let p=0;p<h;p++){const m=new Ke,v=new xt(s,d);v.rotation.y=-Math.PI/2,m.add(v);const g=new xt(l,c);g.scale.x=-1,g.position.set(-.34,.05,0);const _=new xt(l,c);_.position.set(.34,.05,0),m.add(g,_);const S=new xt(new _n(.85,10,10),new mn({visible:!1}));S.userData={interactiveType:"winged_eye",eyeIndex:p,label:"OJO ALADO (CLIC PARA DISOLVER)"},m.add(S),this.group.add(m),this.eyes.push({group:m,hitbox:S,leftWing:g,rightWing:_,eyeBall:v,orbitAngle:p/h*Math.PI*2,orbitRadius:4.5+p*1.4,orbitSpeed:.22+p*.045,orbitHeight:(p%2===0?.8:-.6)+p*.35,alive:!0,respawnTimer:0})}}setOrbitCenter(e){this.orbitCenter.copy(e)}getInteractiveObjects(){return this.eyes.filter(e=>e.alive).map(e=>e.hitbox)}dissolveEye(e,i){const s=this.eyes[e];!s||!s.alive||(s.alive=!1,s.group.visible=!1,s.respawnTimer=8.5,this.spawnBurst(s.group.position.clone(),i),z1(),Yt.recordEntityEncounter("winged_eyes","Ojo Alado disuelto en partículas luminosas (+8 Lucidez).",8))}spawnBurst(e,i){const l=new Float32Array(270),c=new Float32Array(270);for(let m=0;m<90;m++){l[m*3]=e.x,l[m*3+1]=e.y,l[m*3+2]=e.z;const v=Math.random()*Math.PI*2,g=Math.acos(2*Math.random()-1),_=1.6+Math.random()*3.8;c[m*3]=Math.sin(g)*Math.cos(v)*_,c[m*3+1]=Math.cos(g)*_+.8,c[m*3+2]=Math.sin(g)*Math.sin(v)*_}const d=new Zn;d.setAttribute("position",new bi(l,3));const h=new Ku({color:i>.5?"#00F0FF":"#FFFCE8",size:.16,transparent:!0,opacity:1,blending:Wu,depthWrite:!1}),p=new Gu(d,h);this.group.add(p),this.bursts.push({points:p,velocities:c,age:0,maxAge:1.5})}update(e,i,s){for(const l of this.eyes){if(!l.alive){l.respawnTimer-=e,l.respawnTimer<=0&&(l.alive=!0,l.group.visible=!0);continue}l.orbitAngle+=e*l.orbitSpeed;const c=this.orbitCenter.x+Math.cos(l.orbitAngle)*l.orbitRadius,d=this.orbitCenter.z+Math.sin(l.orbitAngle)*(l.orbitRadius*.55),h=this.orbitCenter.y+l.orbitHeight+Math.sin(i*1.9+l.orbitAngle)*.55;l.group.position.set(c,h,d),l.group.lookAt(s);const p=Math.sin(i*5.8+l.orbitAngle*2)*.52;l.leftWing.rotation.y=-p,l.rightWing.rotation.y=p}for(let l=this.bursts.length-1;l>=0;l--){const c=this.bursts[l];c.age+=e;const d=c.age/c.maxAge;if(d>=1){this.group.remove(c.points),c.points.geometry.dispose(),c.points.material.dispose(),this.bursts.splice(l,1);continue}const h=c.points.geometry.attributes.position;for(let p=0;p<h.count;p++)h.setXYZ(p,h.getX(p)+c.velocities[p*3]*e,h.getY(p)+c.velocities[p*3+1]*e,h.getZ(p)+c.velocities[p*3+2]*e),c.velocities[p*3+1]-=e*1.4;h.needsUpdate=!0,c.points.material.opacity=1-d}}}class YC{constructor(){ct(this,"group",new Ke);ct(this,"observer",new XC);ct(this,"crtHead",new FC);ct(this,"wingedEyes",new WC);ct(this,"seraph",new qC);this.group.add(this.observer.group,this.crtHead.group,this.wingedEyes.group,this.seraph.group)}applyAnchors(e){this.observer.setAnchor(e.observerPos),this.crtHead.setAnchor(e.crtPos),this.wingedEyes.setOrbitCenter(e.eyeOrbitCenter)}getInteractiveObjects(){return[this.observer.hitbox,this.crtHead.hitbox,...this.wingedEyes.getInteractiveObjects()]}handleHit(e,i){const s=e.userData;return s.interactiveType==="observer"?(this.observer.onClick(),{handled:!0,shakeImpulse:.14}):s.interactiveType==="crt_head"?(this.crtHead.onClick(),{handled:!0,shakeImpulse:.06}):s.interactiveType==="winged_eye"&&typeof s.eyeIndex=="number"?(this.wingedEyes.dissolveEye(s.eyeIndex,i),{handled:!0,shakeImpulse:.04}):{handled:!1,shakeImpulse:0}}update(e,i,s,l,c,d,h){const p=c===this.observer.hitbox,m=this.observer.update(e,i,s,l,p,d);return this.crtHead.update(e,i,d),this.wingedEyes.update(e,i,h),this.seraph.update(e,i),m}}const Ix={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class kl{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const jC=new wm(-1,1,1,-1,0,1);class ZC extends Zn{constructor(){super(),this.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new hn([0,2,0,0,2,0],2))}}const QC=new ZC;class zx{constructor(e){this._mesh=new xt(QC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Bx extends kl{constructor(e,i){super(),this.textureID=i!==void 0?i:"tDiffuse",e instanceof wn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Qu.clone(e.uniforms),this.material=new wn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new zx(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class $y extends kl{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const l=e.getContext(),c=e.state;c.buffers.color.setMask(!1),c.buffers.depth.setMask(!1),c.buffers.color.setLocked(!0),c.buffers.depth.setLocked(!0);let d,h;this.inverse?(d=0,h=1):(d=1,h=0),c.buffers.stencil.setTest(!0),c.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),c.buffers.stencil.setFunc(l.ALWAYS,d,4294967295),c.buffers.stencil.setClear(h),c.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),c.buffers.color.setLocked(!1),c.buffers.depth.setLocked(!1),c.buffers.color.setMask(!0),c.buffers.depth.setMask(!0),c.buffers.stencil.setLocked(!1),c.buffers.stencil.setFunc(l.EQUAL,1,4294967295),c.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),c.buffers.stencil.setLocked(!0)}}class KC extends kl{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class JC{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new se);this._width=s.width,this._height=s.height,i=new Qi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ga}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bx(Ix),this.copyPass.material.blending=Va,this.clock=new Dx}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,c=this.passes.length;l<c;l++){const d=this.passes[l];if(d.enabled!==!1){if(d.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),d.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),d.needsSwap){if(s){const h=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(h.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),p.setFunc(h.EQUAL,1,4294967295)}this.swapBuffers()}$y!==void 0&&(d instanceof $y?s=!0:d instanceof KC&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let c=0;c<this.passes.length;c++)this.passes[c].setSize(s,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $C extends kl{constructor(e,i,s=null,l=null,c=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=c,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new le}render(e,i,s){const l=e.autoClear;e.autoClear=!1;let c,d;this.overrideMaterial!==null&&(d=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(c=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(c),this.overrideMaterial!==null&&(this.scene.overrideMaterial=d),e.autoClear=l}}const tR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class No extends kl{constructor(e,i,s,l){super(),this.strength=i!==void 0?i:1,this.radius=s,this.threshold=l,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new le(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let c=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);this.renderTargetBright=new Qi(c,d,{type:Ga}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){const _=new Qi(c,d,{type:Ga});_.texture.name="UnrealBloomPass.h"+g,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);const S=new Qi(c,d,{type:Ga});S.texture.name="UnrealBloomPass.v"+g,S.texture.generateMipmaps=!1,this.renderTargetsVertical.push(S),c=Math.round(c/2),d=Math.round(d/2)}const h=tR;this.highPassUniforms=Qu.clone(h.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wn({uniforms:this.highPassUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader}),this.separableBlurMaterials=[];const p=[3,5,7,9,11];c=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(p[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new se(1/c,1/d),c=Math.round(c/2),d=Math.round(d/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const v=Ix;this.copyUniforms=Qu.clone(v.uniforms),this.blendMaterial=new wn({uniforms:this.copyUniforms,vertexShader:v.vertexShader,fragmentShader:v.fragmentShader,blending:Wu,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new le,this.oldClearAlpha=1,this.basic=new mn,this.fsQuad=new zx(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let c=0;c<this.nMips;c++)this.renderTargetsHorizontal[c].setSize(s,l),this.renderTargetsVertical[c].setSize(s,l),this.separableBlurMaterials[c].uniforms.invSize.value=new se(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(e,i,s,l,c){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const d=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),c&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let h=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this.fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=h.texture,this.separableBlurMaterials[p].uniforms.direction.value=No.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[p]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=No.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[p]),e.clear(),this.fsQuad.render(e),h=this.renderTargetsVertical[p];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,c&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=d}getSeparableBlurMaterial(e){const i=[];for(let s=0;s<e;s++)i.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new wn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new wn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}No.BlurDirectionX=new se(1,0);No.BlurDirectionY=new se(0,1);const eR={uniforms:{tDiffuse:{value:null},uTime:{value:0},uAnomaly:{value:0},uManualVhs:{value:.34},uGlitchBurst:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uAnomaly;
    uniform float uManualVhs;
    uniform float uGlitchBurst;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      // Keep medium VHS (30-40%) crisp & aesthetic; reserve heavy distortion for >75% anomaly or bursts
      float anomalyCurve = smoothstep(0.38, 0.95, uAnomaly);
      float manualCurve = smoothstep(0.0, 1.0, uManualVhs);
      float vhsStrength = clamp(manualCurve * 0.48 + anomalyCurve * 0.72 + uGlitchBurst * 0.95, 0.0, 1.35);

      vec2 centered = vUv - 0.5;
      float edgeDist = length(centered);

      vec2 uv = vUv;
      float warp = 0.025 * vhsStrength * dot(centered, centered);
      uv += centered * warp;

      // Aggressive tracking tears only when anomaly > 0.72, manual > 0.75, or glitch burst active
      float highStress = max(smoothstep(0.72, 0.98, uAnomaly), max(smoothstep(0.75, 1.0, uManualVhs), uGlitchBurst));
      float band = floor(uv.y * 85.0 + uTime * 8.0);
      float tearChance = step(0.988 - highStress * 0.14, rand(vec2(band, floor(uTime * 12.0))));
      float tearShift = (rand(vec2(floor(uTime * 24.0), band)) - 0.5) * 0.036 * highStress * tearChance;
      uv.x = clamp(uv.x + tearShift, 0.001, 0.999);
      uv.y = clamp(uv.y, 0.001, 0.999);

      // Subtle RGB split in normal/medium range; dramatic split at high stress
      float rgbOffset = (0.0005 + edgeDist * 0.0016) * (0.35 + vhsStrength * 1.15) + highStress * 0.0032;
      float r = texture2D(tDiffuse, clamp(uv + vec2(rgbOffset, 0.0), 0.001, 0.999)).r;
      float g = texture2D(tDiffuse, uv).g;
      float b = texture2D(tDiffuse, clamp(uv - vec2(rgbOffset, 0.0), 0.001, 0.999)).b;
      vec3 col = vec3(r, g, b);

      // Gentle edge softening only at outer border
      float blurWeight = smoothstep(0.42, 0.78, edgeDist) * (0.08 + vhsStrength * 0.16);
      if (blurWeight > 0.01) {
        float bo = 0.0022 * (0.4 + vhsStrength);
        vec3 bSample = (
          texture2D(tDiffuse, clamp(uv + vec2(bo, bo), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv + vec2(-bo, bo), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv + vec2(bo, -bo), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv + vec2(-bo, -bo), 0.001, 0.999)).rgb
        ) * 0.25;
        col = mix(col, bSample, clamp(blurWeight, 0.0, 0.35));
      }

      // Fine aesthetic scanlines
      float scan = sin(uv.y * 580.0 + uTime * 3.0) * 0.5 + 0.5;
      col *= 1.0 - (0.018 + 0.052 * vhsStrength) * (1.0 - scan);

      // Calibrated grain: subtle at 30-40%, gritty above 75%
      float grainAmp = 0.014 + manualCurve * 0.022 + highStress * 0.068;
      float grain = (rand(uv * 320.0 + vec2(uTime * 19.3, uTime * 7.7)) - 0.5) * grainAmp;
      col += grain;

      // Soft vignette
      float vig = smoothstep(1.02, 0.40, edgeDist * (0.78 + uAnomaly * 0.26));
      col *= mix(1.0, vig, 0.24 + uAnomaly * 0.34);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `};class nR{constructor(e,i,s,l,c){ct(this,"composer");ct(this,"bloomPass");ct(this,"vhsPass");this.composer=new JC(e);const d=new $C(i,s);this.composer.addPass(d),this.bloomPass=new No(new se(l,c),.48,.65,.72),this.composer.addPass(this.bloomPass),this.vhsPass=new Bx(eR),this.composer.addPass(this.vhsPass)}update(e,i,s,l){this.bloomPass.strength=.24+i*.22,this.bloomPass.threshold=.88-i*.14,this.vhsPass.uniforms.uTime.value=e,this.vhsPass.uniforms.uAnomaly.value=i,this.vhsPass.uniforms.uManualVhs.value=s,this.vhsPass.uniforms.uGlitchBurst.value=l}render(){this.composer.render()}setSize(e,i){this.composer.setSize(e,i),this.bloomPass.setSize(e,i)}dispose(){this.composer.dispose()}}class Ds{constructor(e,i,s,l){ct(this,"group");ct(this,"hitbox");ct(this,"innerMat");ct(this,"frameMat");ct(this,"baseY");ct(this,"phase");this.group=new Ke,this.group.position.copy(s),this.group.rotation.y=l,this.baseY=s.y,this.phase=s.x*.7+s.z*.4,this.frameMat=new ge({color:new le("#FFFCE8"),emissive:new le("#7DF9FF"),emissiveIntensity:.35,roughness:.25,metalness:.2});const c=new xt(new Ze(.18,3.2,.24),this.frameMat);c.position.set(-.95,0,0);const d=new xt(new Ze(.18,3.2,.24),this.frameMat);d.position.set(.95,0,0);const h=new xt(new Ze(2.12,.2,.26),this.frameMat);h.position.set(0,1.62,0);const p=new xt(new Ze(2.12,.14,.26),this.frameMat);p.position.set(0,-1.62,0),this.group.add(c,d,h,p),this.innerMat=new wn({transparent:!0,side:xn,uniforms:{uTime:{value:0},uAnomaly:{value:0},uHover:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uAnomaly;
        uniform float uHover;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv - 0.5;
          float r = length(p);
          float a = atan(p.y, p.x);
          float swirl = sin(r * 16.0 - uTime * 2.8 + a * 2.0) * 0.5 + 0.5;

          vec3 colDream = mix(vec3(0.49, 0.92, 0.96), vec3(0.95, 0.72, 0.85), swirl);
          vec3 colAnom = mix(vec3(0.0, 0.78, 0.92), vec3(0.96, 0.12, 0.38), swirl);
          vec3 col = mix(colDream, colAnom, uAnomaly);

          float core = smoothstep(0.55, 0.05, r);
          col += vec3(0.92, 0.88, 0.96) * core * (0.18 + uHover * 0.24);
          float alpha = 0.76 + core * 0.18 + uHover * 0.06;

          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.94));
        }
      `}),this.hitbox=new xt(new qe(1.75,3.05),this.innerMat),this.hitbox.userData={interactiveType:"portal",targetScene:e,label:i,portalRef:this},this.group.add(this.hitbox);const m=BC(i),v=new xt(new qe(2.5,.62),new mn({map:m,transparent:!0,side:xn}));v.position.set(0,2.25,0),this.group.add(v)}setHovered(e){this.innerMat.uniforms.uHover.value=e?1:0,this.frameMat.emissiveIntensity=e?1.15:.35}update(e,i){this.group.position.y=this.baseY+Math.sin(e*1.4+this.phase)*.18,this.innerMat.uniforms.uTime.value=e,this.innerMat.uniforms.uAnomaly.value=i,this.frameMat.emissive.set(i>.5?"#FF003C":"#7DF9FF")}}class iR{constructor(){ct(this,"id","arcade");ct(this,"group",new Ke);ct(this,"discoLights",[]);ct(this,"discoBall");ct(this,"prismaticSpots",[]);ct(this,"glitchCd");ct(this,"portals",[]);const e=new Cm("#2c1054",.85);this.group.add(e);const i=VC(),s=new ge({map:i,emissiveMap:i,emissive:"#ffffff",emissiveIntensity:.78,roughness:.9}),l=new xt(new qe(44,44),s);l.rotation.x=-Math.PI/2,l.position.y=-.3,this.group.add(l);const c=new xt(new qe(44,44),new ge({color:"#05020a",roughness:.95}));c.rotation.x=Math.PI/2,c.position.y=8.2,this.group.add(c);const d=GC(),h=new ge({map:d,emissiveMap:d,emissive:"#ffffff",emissiveIntensity:.65,roughness:.65}),p=new qe(44,8.6),m=new xt(p,h);m.position.set(0,3.9,-21);const v=new xt(p,h);v.rotation.y=Math.PI,v.position.set(0,3.9,21);const g=new xt(p,h);g.rotation.y=Math.PI/2,g.position.set(-21,3.9,0);const _=new xt(p,h);_.rotation.y=-Math.PI/2,_.position.set(21,3.9,0),this.group.add(m,v,g,_);const S=new Ki(.85,.85,8.6,20),E=new ge({color:"#190f2e",roughness:.28,metalness:.45}),T=["#ff2df0","#00f0ff","#39ff14","#ffe600"];[[-6.5,-5.5],[6.5,-5.5],[-6.5,-13.5],[6.5,-13.5]].forEach(([D,L],C)=>{const H=new xt(S,E);H.position.set(D,3.9,L),this.group.add(H);const I=new xt(new Do(.92,.06,8,28),new mn({color:T[C%T.length],transparent:!0,opacity:.8}));I.rotation.x=Math.PI/2,I.position.set(D,2.5+C*.7,L),I.userData={baseY:I.position.y,phase:C*1.4},this.prismaticSpots.push(I),this.group.add(I)}),this.discoBall=new xt(new Am(.95,1),new ge({color:"#E8F1F2",emissive:"#7DF9FF",emissiveIntensity:.35,metalness:.95,roughness:.12,flatShading:!0})),this.discoBall.position.set(0,6.8,-9.5),this.group.add(this.discoBall);const x=["#ff2df0","#00f0ff","#39ff14"];for(let D=0;D<3;D++){const L=new Gl(x[D],22,24,1.4);L.position.set(Math.cos(D*2.1)*5,5.5,-9.5+Math.sin(D*2.1)*5),this.discoLights.push(L),this.group.add(L)}this.glitchCd=new xt(new Do(.45,.16,12,28),new ge({color:"#00F0FF",emissive:"#ff2df0",emissiveIntensity:.65,metalness:.9,roughness:.1})),this.glitchCd.position.set(-4.2,1.9,-4.6),this.glitchCd.userData={interactiveType:"glitch_cd",label:"CD IRIDISCENTE // EJECUTAR 0314"},this.group.add(this.glitchCd),this.portals.push(new Ds("meadow","VOLVER A: LA PRADERA 1999",new G(-4.6,2,-16.5),.24),new Ds("poolrooms","IR A: NIVEL 37 (POOLROOMS)",new G(4.6,2,-16.5),-.24));for(const D of this.portals)this.group.add(D.group)}enter(e){}exit(){}update(e,i,s){this.discoBall.rotation.y+=e*.65,this.discoBall.rotation.x=Math.sin(i*.5)*.12,this.discoLights.forEach((l,c)=>{const d=i*(.9+c*.25)+c*2.09;l.position.set(Math.cos(d)*6.5,5.2+Math.sin(i*1.4+c)*1.1,-9.5+Math.sin(d)*6.5)}),this.prismaticSpots.forEach(l=>{l.position.y=l.userData.baseY+Math.sin(i*1.8+l.userData.phase)*1.4,l.rotation.z+=e*1.2}),this.glitchCd.rotation.y+=e*1.6,this.glitchCd.rotation.x=Math.sin(i*2.1)*.4,this.glitchCd.position.y=1.9+Math.sin(i*2.4)*.18;for(const l of this.portals)l.update(i,s)}getInteractiveObjects(){return[...this.portals.map(e=>e.hitbox),this.glitchCd]}getSpawnAnchors(){return{observerPos:new G(0,2.1,-13.5),crtPos:new G(4.4,2,-8.8),eyeOrbitCenter:new G(0,5.2,-11.5)}}dispose(){this.group.traverse(e=>{e instanceof xt&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(i=>i.dispose()):e.material.dispose())})}}function aR(){return new wn({uniforms:{uTime:{value:0},uAnomaly:{value:0},uBlackout:{value:0}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAnomaly;
      uniform float uBlackout;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        // Subtle puddle ripple warp
        float ripple = sin(vWorldPos.x * 2.4 + uTime * 1.1) * cos(vWorldPos.z * 1.8 - uTime * 0.9) * 0.08;
        vec2 p = vWorldPos.xz + vec2(ripple, ripple * 0.6);

        // Dark glossy damp tile grid
        vec2 grid = abs(fract(p * 0.85) - 0.5);
        float seam = 1.0 - smoothstep(0.46, 0.50, max(grid.x, grid.y));
        vec3 base = mix(vec3(0.06, 0.04, 0.09), vec3(0.11, 0.07, 0.14), seam);

        // Projected reflection of overhead fluorescent ceiling strips (at z = -2, -12, -22, -32)
        float stripMask = 0.0;
        for (int i = 0; i < 4; i++) {
          float lz = -2.0 - float(i) * 10.0;
          float dz = abs(p.y - lz);
          float dx = abs(p.x);
          float glow = exp(-dz * 1.1) * exp(-dx * 0.65);
          stripMask += glow;
        }

        // Pink / Cyan wall reflection along edges
        float wallBounce = smoothstep(1.2, 4.2, abs(vWorldPos.x));
        vec3 bounceCol = mix(vec3(0.88, 0.56, 0.72), vec3(0.0, 0.75, 0.88), clamp(sin(vWorldPos.z * 0.3) * 0.5 + 0.5, 0.0, 1.0));
        vec3 lampCol = mix(vec3(0.95, 0.92, 0.88), vec3(1.0, 0.15, 0.35), uAnomaly * 0.75);

        vec3 col = base + lampCol * stripMask * 0.62 + bounceCol * wallBounce * 0.24;
        col *= 1.0 - uBlackout * 0.94;

        gl_FragColor = vec4(col, 1.0);
      }
    `})}const tx=["014","037","314","199","???","000","404","099"];class sR{constructor(){ct(this,"id","hallway");ct(this,"group",new Ke);ct(this,"wetFloorMat");ct(this,"wallMat");ct(this,"ceilingMat");ct(this,"starPoints");ct(this,"doorPlaques",[]);ct(this,"corridorLights",[]);ct(this,"stripMats",[]);ct(this,"portals",[]);ct(this,"wallEyes",[]);ct(this,"ajarEyeHitbox");ct(this,"ambientLight");this.ambientLight=new Cm("#f7c6d9",.95),this.group.add(this.ambientLight),this.wetFloorMat=aR();const e=new xt(new qe(8.6,68),this.wetFloorMat);e.rotation.x=-Math.PI/2,e.position.set(0,-.4,-22),this.group.add(e);const i=HC();this.wallMat=new ge({map:i,roughness:.72,metalness:.05}),this.ceilingMat=new ge({color:"#4a3548",roughness:.8});const s=new xt(new qe(8.6,68),this.ceilingMat);s.rotation.x=Math.PI/2,s.position.set(0,5.2,-22),this.group.add(s);const l=new xt(new qe(68,5.6),this.wallMat);l.rotation.y=Math.PI/2,l.position.set(-4.2,2.4,-22);const c=new xt(new qe(68,5.6),this.wallMat);c.rotation.y=-Math.PI/2,c.position.set(4.2,2.4,-22),this.group.add(l,c),this.buildWallEyes();const d=700,h=new Float32Array(d*3);for(let S=0;S<d;S++)h[S*3]=(Math.random()-.5)*48,h[S*3+1]=(Math.random()-.5)*24+3,h[S*3+2]=-Math.random()*56+4;const p=new Zn;p.setAttribute("position",new bi(h,3)),this.starPoints=new Gu(p,new Ku({color:"#00F0FF",size:.14,transparent:!0,opacity:.85})),this.group.add(this.starPoints);const m=new mn({color:"#060312"}),v=new ge({color:"#1e132d",emissive:"#7DF9FF",emissiveIntensity:.25});for(const S of[-13,-24])for(const E of[-1,1]){const T=new Ke;T.position.set(E*4.14,2.75,S),T.rotation.y=E===-1?Math.PI/2:-Math.PI/2;const M=new xt(new qe(2.5,2),m),x=new xt(new Ze(2.7,2.2,.08),v);x.position.z=-.05,T.add(x,M);const D=new Gu(this.createWindowStars(),new Ku({color:"#E8F1F2",size:.08}));D.position.z=.02,T.add(D),this.group.add(T)}this.buildAjarDoor(new G(-4.06,1.45,-7.2));const g=new ge({color:"#251738",roughness:.45,metalness:.15}),_=[-3.2,-10.8,-19.5,-28.5];for(let S=0;S<4;S++)for(let E=0;E<2;E++){const T=E===0?-1:1,M=S*2+E,x=new Ke;x.position.set(T*4.08,1.45,_[S]-E*2.1),x.rotation.y=T===-1?Math.PI/2:-Math.PI/2;const D=new xt(new Ze(1.75,3.6,.14),g);x.add(D);const L=new mn({map:Jy(tx[M])});this.doorPlaques.push(L);const C=new xt(new qe(.95,.48),L);C.position.set(0,.85,.09),x.add(C),this.group.add(x)}for(const S of[-2,-12,-22,-32]){const E=new mn({color:"#FFFCE8",side:xn});this.stripMats.push(E);const T=new xt(new qe(2.4,.5),E);T.rotation.x=Math.PI/2,T.position.set(0,5.14,S),this.group.add(T);const M=new Gl("#FFE8F0",18,25,1.3);M.position.set(0,4.7,S),this.corridorLights.push(M),this.group.add(M)}this.portals.push(new Ds("meadow","VOLVER A: LA PRADERA 1999",new G(-2.1,1.75,-14.5),.2),new Ds("poolrooms","IR A: NIVEL 37 (POOLROOMS)",new G(2.1,1.75,-16.5),-.2));for(const S of this.portals)this.group.add(S.group)}buildWallEyes(){const e=Uo(),i=new ge({map:e,emissive:"#FFFCE8",emissiveIntensity:.15,roughness:.22}),s=new ge({color:"#c88fa5",roughness:.7,side:xn}),l=new _n(1,16,14),c=new _n(1.04,14,10,0,Math.PI*2,0,Math.PI*.5),d=new _n(1.04,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5);for(let h=0;h<26;h++){const p=h%2===0?-1:1,m=-1.5-h*1.18,v=.8+h*1.37%3.4,g=.18+h*7%5*.065,_=new Ke;_.position.set(p*4.12,v,m);const S=p===-1?Math.PI/2:-Math.PI/2;_.rotation.y=S,_.scale.setScalar(g);const E=new xt(l,i);E.rotation.y=-Math.PI/2,_.add(E);const T=new xt(c,s);T.rotation.x=-Math.PI*.48;const M=new xt(d,s);M.rotation.x=Math.PI*.48,_.add(T,M),this.group.add(_),this.wallEyes.push({eyeBall:E,upperLid:T,lowerLid:M,blinkTimer:Math.random()*5,blinkPhase:0,baseYaw:S})}}buildAjarDoor(e){const i=new Ke;i.position.copy(e),i.rotation.y=Math.PI/2;const s=new xt(new qe(1.72,3.55),new mn({color:"#030107"}));s.position.z=.02,i.add(s);const l=new xt(new Ze(1.7,3.55,.12),new ge({color:"#1b1029",roughness:.5}));l.position.set(-.32,0,.48),l.rotation.y=-.58,i.add(l);const c=Uo(),d=new xt(new _n(.46,22,22),new ge({map:c,emissive:"#00F0FF",emissiveIntensity:.25}));d.position.set(.44,.25,.08),d.rotation.y=-Math.PI/2,i.add(d),this.ajarEyeHitbox=new xt(new Ze(1.1,2.2,.9),new mn({visible:!1})),this.ajarEyeHitbox.position.set(.44,.25,.28),this.ajarEyeHitbox.userData={interactiveType:"ajar_door",label:"NO MIRES ADENTRO (CLIC EN EL OJO)"},i.add(this.ajarEyeHitbox),this.group.add(i)}createWindowStars(){const e=new Float32Array(108);for(let s=0;s<36;s++)e[s*3]=(Math.random()-.5)*2.2,e[s*3+1]=(Math.random()-.5)*1.7,e[s*3+2]=0;const i=new Zn;return i.setAttribute("position",new bi(e,3)),i}enter(e){const i=[...tx],s=Math.max(0,e-1);for(let l=0;l<s;l++){const c=i.shift();c&&i.push(c)}if(e>1){const l=i[1];i[1]=i[4],i[4]=l}this.doorPlaques.forEach((l,c)=>{const d=l.map;l.map=Jy(i[c%i.length]),l.needsUpdate=!0,d==null||d.dispose()})}exit(){}update(e,i,s){const l=Jt.hallwayBlackout>.05?1:0;this.starPoints.rotation.z+=e*.015,this.wetFloorMat.uniforms.uTime.value=i,this.wetFloorMat.uniforms.uAnomaly.value=s,this.wetFloorMat.uniforms.uBlackout.value=l,this.ambientLight.intensity=l?.05:.95-s*.45,this.wallMat.color.set("#ffffff").lerp(new le("#6a4060"),s*.55),this.corridorLights.forEach((c,d)=>{const p=Math.sin(i*(3.5+d)+d*1.4)>.86?.45:1;c.intensity=l?0:(18-s*6)*p,c.color.set(s>.5?"#FF003C":"#FFE8F0"),this.stripMats[d]&&this.stripMats[d].color.set(l?"#090617":p<.7?"#755c6e":"#FFFCE8")});for(const c of this.wallEyes){c.eyeBall.rotation.y=-Math.PI/2+Jt.pointerNdcX*.35,c.eyeBall.rotation.x=-Jt.pointerNdcY*.25;let d=0;l?d=1:(c.blinkTimer-=e,c.blinkTimer<=0&&c.blinkPhase<=0&&(c.blinkPhase=.01,c.blinkTimer=2.2+Math.random()*5.2),c.blinkPhase>0&&(c.blinkPhase+=e*8,c.blinkPhase>=Math.PI?c.blinkPhase=0:d=Math.sin(c.blinkPhase))),c.upperLid.rotation.x=-Math.PI*.48+d*.82,c.lowerLid.rotation.x=Math.PI*.48-d*.82}for(const c of this.portals)c.update(i,s)}getInteractiveObjects(){return[...this.portals.map(e=>e.hitbox),this.ajarEyeHitbox]}getSpawnAnchors(){return{observerPos:new G(0,1.9,-22.5),crtPos:new G(2.3,1.75,-9.2),eyeOrbitCenter:new G(0,3.6,-16)}}dispose(){this.group.traverse(e=>{(e instanceof xt||e instanceof Gu)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(i=>i.dispose()):e.material.dispose())})}}function rR(){return new wn({transparent:!0,uniforms:{uTime:{value:0},uAnomaly:{value:0}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAnomaly;
      varying vec3 vWorldPos;

      void main() {
        vec2 coord = vWorldPos.xz * 0.24 + vec2(0.0, uTime * 0.08);
        vec2 fw = fwidth(coord);
        vec2 p = smoothstep(0.5 - fw, 0.5 + fw, fract(coord));
        float checker = abs(p.x - p.y);

        vec3 dayA = vec3(1.0, 0.988, 0.91);
        vec3 dayB = vec3(0.176, 0.118, 0.243);
        vec3 nightA = vec3(0.0, 0.94, 1.0);
        vec3 nightB = vec3(0.035, 0.023, 0.09);

        vec3 colA = mix(dayA, nightA, uAnomaly);
        vec3 colB = mix(dayB, nightB, uAnomaly);
        vec3 color = mix(colB, colA, checker);

        float dist = length(vWorldPos.xz);
        float fade = 1.0 - smoothstep(32.0, 115.0, dist);

        gl_FragColor = vec4(color, fade * 0.92);
      }
    `})}function oR(){return new wn({side:oi,depthWrite:!1,uniforms:{uTime:{value:0},uAnomaly:{value:0},uSeraphSky:{value:0},uLucidTint:{value:0},uDayTop:{value:new le("#F7C6D9")},uDayBottom:{value:new le("#B8B8FF")},uNightTop:{value:new le("#090617")},uNightBottom:{value:new le("#240B36")}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAnomaly;
      uniform float uSeraphSky;
      uniform float uLucidTint;
      uniform vec3 uDayTop;
      uniform vec3 uDayBottom;
      uniform vec3 uNightTop;
      uniform vec3 uNightBottom;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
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
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

        vec3 dayCol = mix(uDayBottom, uDayTop, pow(h, 0.72));
        vec3 nightCol = mix(uNightBottom, uNightTop, pow(h, 0.85));
        vec3 sky = mix(dayCol, nightCol, uAnomaly);

        // Seraph invocation magenta-violet sky shift
        vec3 seraphCol = mix(vec3(0.42, 0.08, 0.56), vec3(0.88, 0.22, 0.72), pow(h, 0.7));
        sky = mix(sky, seraphCol, uSeraphSky * 0.82);

        // Optional Lucid Mode climate tint overrides
        if (uLucidTint > 0.5 && uLucidTint < 1.5) {
          sky = mix(sky, mix(vec3(0.45, 0.06, 0.42), vec3(0.98, 0.35, 0.78), h), 0.72);
        } else if (uLucidTint >= 1.5 && uLucidTint < 2.5) {
          sky = mix(sky, mix(vec3(0.04, 0.28, 0.46), vec3(0.49, 0.96, 1.0), h), 0.72);
        } else if (uLucidTint >= 2.5) {
          sky = mix(sky, mix(vec3(0.96, 0.52, 0.48), vec3(1.0, 0.92, 0.65), h), 0.72);
        }

        // Huge luminous sculpted 2000s cumulus clouds
        if (dir.y > 0.01) {
          vec2 cloudUv = dir.xz / (dir.y + 0.28) * 1.1;
          cloudUv += vec2(uTime * 0.02, uTime * 0.01);
          float c = fbm(cloudUv);
          float cDetail = fbm(cloudUv * 2.3 - vec2(uTime * 0.015, 0.0));
          float puff = mix(c, cDetail, 0.32);
          float cloudMask = smoothstep(0.44, 0.72, puff) * smoothstep(0.01, 0.20, dir.y);
          vec3 dayCloud = vec3(0.99, 0.97, 0.95);
          vec3 nightCloud = vec3(0.28, 0.10, 0.38);
          vec3 cloudCol = mix(dayCloud, nightCloud, uAnomaly * (1.0 - uSeraphSky * 0.5));
          sky = mix(sky, cloudCol, cloudMask * (0.86 - uAnomaly * 0.22));
        }

        // Stars emerging in 3:14 AM or Seraph phase
        float starVis = max(uAnomaly, uSeraphSky * 0.65);
        if (starVis > 0.15 && dir.y > 0.0) {
          vec2 starGrid = floor(dir.xz / max(dir.y, 0.08) * 32.0);
          float s = hash(starGrid);
          if (s > 0.985) {
            float twinkle = 0.55 + 0.45 * sin(uTime * 3.0 + s * 100.0);
            sky += vec3(0.0, 0.94, 1.0) * twinkle * smoothstep(0.15, 0.8, starVis) * 0.75;
          }
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `})}class lR{constructor(){ct(this,"id","meadow");ct(this,"group",new Ke);ct(this,"skyMat");ct(this,"checkerMat");ct(this,"grassMat");ct(this,"rainbowMat");ct(this,"hemiLight");ct(this,"dirLight");ct(this,"portals",[]);ct(this,"floatingOrbs",[]);ct(this,"interactiveExtras",[]);ct(this,"mushroomEyes",[]);this.hemiLight=new YT("#FFFCE8","#8EE4AF",1.2),this.group.add(this.hemiLight),this.dirLight=new QT("#FFFCE8",1.12),this.dirLight.position.set(12,22,10),this.group.add(this.dirLight),this.skyMat=oR();const e=new xt(new _n(145,32,24),this.skyMat);this.group.add(e),this.rainbowMat=new wn({transparent:!0,side:xn,depthWrite:!1,uniforms:{uOpacity:{value:.55}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float b = vUv.y;
          vec3 col = vec3(1.0, 0.3, 0.45);
          col = mix(col, vec3(1.0, 0.68, 0.25), smoothstep(0.12, 0.28, b));
          col = mix(col, vec3(0.98, 0.96, 0.38), smoothstep(0.28, 0.44, b));
          col = mix(col, vec3(0.42, 0.95, 0.62), smoothstep(0.44, 0.60, b));
          col = mix(col, vec3(0.32, 0.88, 1.0), smoothstep(0.60, 0.78, b));
          col = mix(col, vec3(0.75, 0.45, 1.0), smoothstep(0.78, 0.94, b));
          float edgeFade = sin(vUv.x * 3.14159) * smoothstep(0.0, 0.15, b) * smoothstep(1.0, 0.85, b);
          gl_FragColor = vec4(col, edgeFade * uOpacity);
        }
      `});const i=new Do(36,1.55,8,64,Math.PI),s=new xt(i,this.rainbowMat);s.position.set(2,5,-48),this.group.add(s),this.checkerMat=rR();const l=new xt(new qe(240,240),this.checkerMat);l.rotation.x=-Math.PI/2,l.position.y=-.35,this.group.add(l);const c=new qe(76,76,72,72);c.rotateX(-Math.PI/2);const d=c.attributes.position;for(let g=0;g<d.count;g++){const _=d.getX(g),S=d.getZ(g),E=Math.hypot(_,S),T=Math.sin(_*.14)*Math.cos(S*.13)*1.15+Math.sin((_+S)*.08)*.55,M=1-pr.smoothstep(Math.abs(_),3,14)*.35,x=pr.smoothstep(E,26,38)*-2.2;d.setY(g,T*(1-M*.45)+x)}c.computeVertexNormals();const h=zC();this.grassMat=new ge({map:h,roughness:.78,metalness:.04});const p=new xt(c,this.grassMat);this.group.add(p),this.buildSuburbanRows(),this.buildSolitaryBed(new G(-2.35,.36,-3.2)),this.buildWhiteObelisk(new G(7.6,.45,-13.2)),this.buildEyeMushrooms(),this.buildImpossibleStaircase(new G(-8.5,.2,-16),.35,18);const m=new _n(.6,20,20),v=["#F7C6D9","#7DF9FF","#FFFCE8","#B8B8FF"];for(let g=0;g<5;g++){const _=new ge({color:v[g%v.length],emissive:v[(g+1)%v.length],emissiveIntensity:.28,roughness:.2,metalness:.25}),S=new xt(m,_);S.position.set(Math.cos(g*1.3)*(10+g%3*3.5),5.5+g%3*1.6,-12-g*4),S.userData={baseY:S.position.y,phase:g*1.3},this.floatingOrbs.push(S),this.group.add(S)}this.portals.push(new Ds("poolrooms","IR A: NIVEL 37 (POOLROOMS)",new G(-5,2.2,-9.8),.34),new Ds("hallway","IR A: EL PASILLO SIN SALIDA",new G(5,2.2,-9.8),-.34));for(const g of this.portals)this.group.add(g.group)}buildSuburbanRows(){const e=new ge({color:"#F7C6D9",roughness:.62}),i=new ge({color:"#8CE0D4",roughness:.62}),s=new ge({color:"#FFFCE8",roughness:.55}),l=new ge({color:"#1b112c",emissive:"#7DF9FF",emissiveIntensity:.24});for(let c=0;c<5;c++){const d=-9-c*8.2;for(const h of[-1,1]){const p=new Ke;p.position.set(h*16.5,.2,d),p.rotation.y=h===-1?Math.PI*.45:-Math.PI*.45;const m=(c+(h>0?1:0))%2===0?e:i,v=new xt(new Ze(4.4,3.2,4.2),m);v.position.y=1.6,p.add(v);const g=new xt(new Ju(3.4,1.9,4),s);g.position.y=4.1,g.rotation.y=Math.PI/4,p.add(g);const _=new xt(new Ze(.8,1.5,.12),l);_.position.set(0,.78,2.12),p.add(_);for(const S of[-1.25,1.25]){const E=new xt(new qe(.75,.75),l);E.position.set(S,1.9,2.13),p.add(E)}this.group.add(p)}}}buildSolitaryBed(e){const i=new Ke;i.position.copy(e),i.rotation.y=.28;const s=new ge({color:"#FFFCE8",emissive:"#F7C6D9",emissiveIntensity:.16,roughness:.4}),l=new ge({color:"#FFFFFF",emissive:"#B8B8FF",emissiveIntensity:.14,roughness:.65}),c=new xt(new Ze(1.45,.36,2.25),s);c.position.y=.34;const d=new xt(new Ze(1.5,.95,.14),s);d.position.set(0,.72,-1.08);const h=new xt(new Ze(1.36,.24,2.12),l);h.position.y=.6;const p=new xt(new Ze(.92,.18,.44),l);p.position.set(0,.78,-.74);const m=new Ki(.06,.05,.3,8);for(const g of[-.62,.62])for(const _ of[-.95,.95]){const S=new xt(m,s);S.position.set(g,.12,_),i.add(S)}i.add(c,d,h,p);const v=new xt(new Ze(1.8,1.3,2.5),new mn({visible:!1}));v.position.y=.65,v.userData={interactiveType:"bed",label:"CAMA SOLITARIA — CLIC PARA ACOSTARSE"},i.add(v),this.interactiveExtras.push(v),this.group.add(i)}buildWhiteObelisk(e){const i=new Ke;i.position.copy(e);const s=new ge({color:"#FFFCE8",emissive:"#B8B8FF",emissiveIntensity:.25,roughness:.22}),l=new xt(new Ki(.32,.62,6.2,4),s);l.rotation.y=Math.PI/4,l.position.y=3.1;const c=new xt(new Ju(.32,.9,4),s);c.rotation.y=Math.PI/4,c.position.y=6.65,i.add(l,c);const d=new xt(new Ze(1.6,7.2,1.6),new mn({visible:!1}));d.position.y=3.5,d.userData={interactiveType:"obelisk",label:"OBELISCO BLANCO (INSISTIR 3 VECES)"},i.add(d),this.interactiveExtras.push(d),this.group.add(i)}buildEyeMushrooms(){const e=Uo(),i=new ge({color:"#FFFCE8",roughness:.6}),s=new ge({color:"#FF3355",emissive:"#4d0618",roughness:.42}),l=new mn({color:"#FFFCE8"}),c=new ge({map:e,emissive:"#ffffff",emissiveIntensity:.16}),d=new ge({color:"#c41e3a",side:xn});[[5.4,.25,-4.6,1.05],[6.5,.35,-5.8,.78],[8.4,.35,-10.8,1.18],[-6.8,.25,-5.6,.92]].forEach(([p,m,v,g])=>{const _=new Ke;_.position.set(p,m,v),_.scale.setScalar(g);const S=new xt(new Ki(.24,.34,1.5,12),i);S.position.y=.75,_.add(S);const E=new xt(new _n(.88,18,12,0,Math.PI*2,0,Math.PI*.55),s);E.position.y=1.42,_.add(E);const T=new _n(.11,8,8);for(const[L,C,H]of[[-.45,1.85,.35],[.48,1.8,.32],[.2,2.15,-.2],[-.3,2.08,-.32]]){const I=new xt(T,l);I.position.set(L,C,H),_.add(I)}const M=new xt(new _n(.24,16,16),c);M.position.set(0,1.72,.72),M.rotation.y=-Math.PI/2,_.add(M);const x=new xt(new _n(.255,14,10,0,Math.PI*2,0,Math.PI*.52),d);x.position.set(0,1.72,.72),x.rotation.x=-Math.PI*.5,_.add(x),this.mushroomEyes.push({lids:x,timer:1.5+Math.random()*4,closing:0});const D=new xt(new _n(1.1,10,10),new mn({visible:!1}));D.position.y=1.45,D.userData={interactiveType:"mushroom",label:"HONGO VIGILANTE"},_.add(D),this.interactiveExtras.push(D),this.group.add(_)})}buildImpossibleStaircase(e,i,s){const l=new Ke;l.position.copy(e),l.rotation.y=i;const c=new ge({color:"#FFFCE8",emissive:"#B8B8FF",emissiveIntensity:.16,roughness:.3});for(let d=0;d<s;d++){const h=new xt(new Ze(2.4,.24,.7),c);h.position.set(0,d*.34,-d*.62),l.add(h)}this.group.add(l)}enter(e){}exit(){}update(e,i,s){this.skyMat.uniforms.uTime.value=i,this.skyMat.uniforms.uAnomaly.value=s,this.skyMat.uniforms.uSeraphSky.value=Jt.seraphSky,this.skyMat.uniforms.uLucidTint.value=Jt.lucidSkyTint==="magenta"?1:Jt.lucidSkyTint==="cyan"?2:Jt.lucidSkyTint==="golden"?3:0,this.checkerMat.uniforms.uTime.value=i,this.checkerMat.uniforms.uAnomaly.value=s,this.rainbowMat.uniforms.uOpacity.value=.52+Jt.seraphSky*.38-s*.22,this.hemiLight.intensity=1.25-s*.62,this.dirLight.intensity=1.12-s*.55,this.grassMat.color.set("#ffffff").lerp(new le("#2d1b4e"),s*.72);for(const l of this.mushroomEyes)l.timer-=e,l.timer<=0&&l.closing<=0&&(l.closing=.01,l.timer=2.4+Math.random()*4.5),l.closing>0&&(l.closing+=e*7,l.closing>=Math.PI?(l.closing=0,l.lids.rotation.x=-Math.PI*.5):l.lids.rotation.x=-Math.PI*.5+Math.sin(l.closing)*1.45);for(const l of this.floatingOrbs)l.position.y=l.userData.baseY+Math.sin(i*.9+l.userData.phase)*.55,l.rotation.y+=e*.35;for(const l of this.portals)l.update(i,s)}getInteractiveObjects(){return[...this.portals.map(e=>e.hitbox),...this.interactiveExtras]}getSpawnAnchors(){return{observerPos:new G(.4,2.2,-13.5),crtPos:new G(-8.2,2.1,-11),eyeOrbitCenter:new G(0,6.2,-14)}}dispose(){this.group.traverse(e=>{e instanceof xt&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(i=>i.dispose()):e.material.dispose())})}}function cR(){return new wn({transparent:!0,uniforms:{uTime:{value:0},uAnomaly:{value:0}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        vec3 pos = position;
        float wave = sin(pos.x * 1.4 + uTime * 1.6) * 0.045
                   + cos(pos.y * 1.8 - uTime * 1.3) * 0.04;
        pos.z += wave;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAnomaly;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      float causticPattern(vec2 p, float t) {
        vec2 i = p;
        float c = 0.0;
        float inten = 0.05;
        for (int n = 0; n < 3; n++) {
          float time = t * (1.0 - (3.5 / float(n + 1)));
          i = p + vec2(
            cos(time - i.x) + sin(time + i.y),
            sin(time - i.y) + cos(time + i.x)
          );
          c += 1.0 / length(vec2(p.x / (sin(i.x + time) / inten), p.y / (cos(i.y + time) / inten)));
        }
        c /= 3.0;
        c = 1.17 - pow(c, 1.4);
        return clamp(pow(abs(c), 7.0), 0.0, 1.0);
      }

      void main() {
        vec2 p = vWorldPos.xz * 0.35;
        float caustics = causticPattern(p, uTime * 0.65);

        vec3 shallowDay = vec3(0.24, 0.68, 0.74);
        vec3 deepDay = vec3(0.06, 0.36, 0.48);
        vec3 shallowNight = vec3(0.0, 0.65, 0.72);
        vec3 deepNight = vec3(0.02, 0.06, 0.16);

        vec3 base = mix(mix(deepDay, shallowDay, 0.52), mix(deepNight, shallowNight, 0.35), uAnomaly);
        vec3 causticTint = mix(vec3(0.85, 0.98, 0.96), vec3(0.0, 0.85, 0.95), uAnomaly);
        vec3 col = base + causticTint * caustics * 0.38;

        float shimmer = sin(vWorldPos.x * 3.0 + uTime * 2.2) * cos(vWorldPos.z * 3.0 - uTime * 1.9);
        col += causticTint * max(0.0, shimmer) * 0.04;

        gl_FragColor = vec4(col, 0.74);
      }
    `})}class uR{constructor(){ct(this,"id","poolrooms");ct(this,"group",new Ke);ct(this,"waterMat");ct(this,"tileMat");ct(this,"fluorescentPanels",[]);ct(this,"pointLights",[]);ct(this,"ambientLight");ct(this,"portals",[]);this.ambientLight=new Cm("#c7f9ff",.65),this.group.add(this.ambientLight);const e=IC();e.repeat.set(6,6),this.tileMat=new ge({map:e,roughness:.18,metalness:.12});const i=new xt(new qe(52,52),this.tileMat);i.rotation.x=-Math.PI/2,i.position.y=-.75,this.group.add(i);const s=new xt(new qe(52,52),this.tileMat);s.rotation.x=Math.PI/2,s.position.y=8.4,this.group.add(s);const l=new qe(52,9.2),c=new xt(l,this.tileMat);c.position.set(0,3.8,-25);const d=new xt(l,this.tileMat);d.rotation.y=Math.PI,d.position.set(0,3.8,25);const h=new xt(l,this.tileMat);h.rotation.y=Math.PI/2,h.position.set(-25,3.8,0);const p=new xt(l,this.tileMat);p.rotation.y=-Math.PI/2,p.position.set(25,3.8,0),this.group.add(c,d,h,p),this.waterMat=cR();const m=new qe(50,50,64,64),v=new xt(m,this.waterMat);v.rotation.x=-Math.PI/2,v.position.y=.08,this.group.add(v);const g=new Ze(1.5,9.2,1.5),_=new Ze(6.5,1.4,1.3),S=[-4,-12,-20],E=[-9.5,-3.2,3.2,9.5];for(const x of S){for(const D of E){const L=new xt(g,this.tileMat);L.position.set(D,3.8,x),this.group.add(L)}for(const D of[-6.35,0,6.35]){const L=new xt(_,this.tileMat);L.position.set(D,7.6,x),this.group.add(L)}}const T=new qe(3.4,1.1),M=[[0,-4],[0,-14],[-7,-9],[7,-9]];for(const[x,D]of M){const L=new mn({color:"#FFFCE8",side:xn});this.fluorescentPanels.push(L);const C=new xt(T,L);C.rotation.x=Math.PI/2,C.position.set(x,8.32,D),this.group.add(C);const H=new Gl("#E8FFFF",9.5,22,1.4);H.position.set(x,7.6,D),this.pointLights.push(H),this.group.add(H)}this.portals.push(new Ds("meadow","VOLVER A: LA PRADERA 1999",new G(-6.4,2.05,-8),.42),new Ds("hallway","IR A: EL PASILLO SIN SALIDA",new G(6.4,2.05,-8),-.42));for(const x of this.portals)this.group.add(x.group)}enter(e){}exit(){}update(e,i,s){this.waterMat.uniforms.uTime.value=i,this.waterMat.uniforms.uAnomaly.value=s,this.ambientLight.intensity=.72-s*.48,this.tileMat.color.set("#ffffff").lerp(new le("#27183d"),s*.65),this.pointLights.forEach((l,c)=>{const h=Math.sin(i*(18+c*5.7))*Math.cos(i*3.1+c)>.78?.35+(1-s)*.45:1,p=9.5-s*4.5;l.intensity=p*h,l.color.set(s>.55?"#00F0FF":"#FFFCE8");const m=this.fluorescentPanels[c];m&&m.color.set(h<.7?"#3d5861":s>.55?"#00F0FF":"#FFFCE8")});for(const l of this.portals)l.update(i,s)}getInteractiveObjects(){return this.portals.map(e=>e.hitbox)}getSpawnAnchors(){return{observerPos:new G(0,2.3,-15.5),crtPos:new G(-6.4,2,-15.2),eyeOrbitCenter:new G(0,5.4,-12)}}dispose(){this.group.traverse(e=>{e instanceof xt&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(i=>i.dispose()):e.material.dispose())})}}class fR{constructor(e){ct(this,"container");ct(this,"renderer");ct(this,"scene");ct(this,"camera");ct(this,"pipeline");ct(this,"scenes");ct(this,"activeSceneId","meadow");ct(this,"entityManager");ct(this,"raycaster",new JT);ct(this,"pointerNdc",new se(0,0));ct(this,"hoveredObject",null);ct(this,"hoveredPortal",null);ct(this,"isPointerDown",!1);ct(this,"downX",0);ct(this,"downY",0);ct(this,"lastX",0);ct(this,"lastY",0);ct(this,"targetYaw",0);ct(this,"targetPitch",.04);ct(this,"currentYaw",0);ct(this,"currentPitch",.04);ct(this,"obeliskClicks",0);ct(this,"seraphSummonedRef",!1);ct(this,"bedSleeping",!1);ct(this,"bedSleepTimer",0);ct(this,"clock",new Dx);ct(this,"rafId",0);ct(this,"disposed",!1);ct(this,"onPointerDown",e=>{this.isPointerDown=!0,this.downX=e.clientX,this.downY=e.clientY,this.lastX=e.clientX,this.lastY=e.clientY});ct(this,"onPointerMove",e=>{const i=this.renderer.domElement.getBoundingClientRect();if(this.pointerNdc.x=(e.clientX-i.left)/i.width*2-1,this.pointerNdc.y=-((e.clientY-i.top)/i.height)*2+1,Jt.pointerNdcX=this.pointerNdc.x,Jt.pointerNdcY=this.pointerNdc.y,this.isPointerDown&&Math.hypot(e.clientX-this.downX,e.clientY-this.downY)>=6){const l=e.clientX-this.lastX,c=e.clientY-this.lastY;this.targetYaw=pr.clamp(this.targetYaw+l*.0032,-1.35,1.35),this.targetPitch=pr.clamp(this.targetPitch+c*.0026,-.55,.65)}this.lastX=e.clientX,this.lastY=e.clientY});ct(this,"onPointerUp",e=>{if(!this.isPointerDown)return;this.isPointerDown=!1,Math.hypot(e.clientX-this.downX,e.clientY-this.downY)<6&&this.performClickRaycast()});ct(this,"onResize",()=>{if(this.disposed)return;const e=this.container.clientWidth||window.innerWidth,i=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/i,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,i),this.pipeline.setSize(e,i)});ct(this,"loop",()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.05,this.clock.getDelta()),i=this.clock.elapsedTime,s=Yt.getState();s.seraphActive&&!this.seraphSummonedRef&&(this.seraphSummonedRef=!0,this.entityManager.seraph.summon()),Jt.hallwayBlackout>0&&(Jt.hallwayBlackout=Math.max(0,Jt.hallwayBlackout-e)),this.bedSleeping&&(this.bedSleepTimer+=e,Jt.bedTilt=Math.min(1,this.bedSleepTimer/1.4),Jt.glitchBurst=Math.max(Jt.glitchBurst,Jt.bedTilt*.7),this.bedSleepTimer>=1.55&&(this.bedSleeping=!1,Jt.bedTilt=0,Ue.setSlowedReverb(Yt.getState().slowedReverb),vp(),Yt.switchScene("arcade"),this.activateScene("arcade"),Yt.unlockSecret("dream_within_dream"))),this.updateHoverRaycast();const l=this.entityManager.update(e,i,this.pointerNdc.x,this.pointerNdc.y,this.hoveredObject,Jt.anomalyFactor,this.camera.position),c=s.visitCount>=2?.12:0,d=s.sessionSeconds>=90?.16:s.sessionSeconds/90*.06,h=s.isAnomalyMode?.85:.04,p=Math.min(1,h+c+d+l.proximityBoost*.42+s.smilerIntensity*.35),m=Jt.anomalyFactor+(p-Jt.anomalyFactor)*(1-Math.exp(-e*2.4));Yt.syncAnomalyFactorFromLoop(m),Ue.setAnomalyFactor(m);const v=this.scene.fog;let g=this.activeSceneId==="poolrooms"?"#7DF9FF":this.activeSceneId==="hallway"?"#6a4060":this.activeSceneId==="arcade"?"#0a0418":"#B8B8FF";s.lucidSkyTint==="magenta"?g="#b8429e":s.lucidSkyTint==="cyan"?g="#36b5d8":s.lucidSkyTint==="golden"&&(g="#e0a96d");const _=this.activeSceneId==="hallway"?"#090617":"#140624";v.color.set(or(g,_,m)),Jt.hallwayBlackout>.05&&this.activeSceneId==="hallway"&&v.color.set("#020105"),v.density=(this.activeSceneId==="hallway"?.028:this.activeSceneId==="arcade"?.022:.013)+m*.012,this.scenes[this.activeSceneId].update(e,i,m);const S=1-Math.exp(-e*7.5);this.currentYaw+=(this.targetYaw-this.currentYaw)*S,this.currentPitch+=(this.targetPitch-this.currentPitch)*S;const E=this.pointerNdc.x*.22,T=this.pointerNdc.y*.14;Jt.cameraShake=Math.max(Jt.cameraShake-e*.45,l.shake);const M=(Math.random()-.5)*Jt.cameraShake,x=(Math.random()-.5)*Jt.cameraShake;this.camera.position.set(E+M,2.2-Jt.bedTilt*1.15+T+x,3.6-Jt.bedTilt*1.2),this.camera.rotation.order="YXZ",this.camera.rotation.y=this.currentYaw-this.pointerNdc.x*.06,this.camera.rotation.x=this.currentPitch+this.pointerNdc.y*.04+Jt.bedTilt*.45,this.camera.rotation.z=Jt.bedTilt*.22,Jt.glitchBurst=Math.max(0,Jt.glitchBurst-e*1.4),this.pipeline.update(i,m,Jt.vhsManualIntensity,Jt.glitchBurst),this.pipeline.render()});this.container=e;const i=e.clientWidth||window.innerWidth,s=e.clientHeight||window.innerHeight;this.renderer=new PC({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(i,s),this.renderer.toneMapping=sx,this.renderer.toneMappingExposure=1.04,e.appendChild(this.renderer.domElement),this.scene=new GT,this.scene.fog=new Mm("#B8B8FF",.013),this.camera=new Ti(60,i/s,.1,220),this.camera.position.set(0,2.2,3.6),this.pipeline=new nR(this.renderer,this.scene,this.camera,i,s),this.scenes={meadow:new lR,poolrooms:new uR,hallway:new sR,arcade:new iR},this.entityManager=new YC,this.scene.add(this.entityManager.group),this.activateScene(Yt.getState().currentScene,!0),this.bindEvents(),this.loop()}activateScene(e,i=!1){const s=this.scenes[this.activeSceneId];!i&&s&&(s.exit(),this.scene.remove(s.group)),this.activeSceneId=e;const l=this.scenes[e],c=e==="hallway"?Yt.getState().hallwayVisitCount:Yt.getState().visitCount;l.enter(c),this.scene.add(l.group),this.entityManager.applyAnchors(l.getSpawnAnchors()),this.targetYaw=0,this.targetPitch=.03}syncScene(e){e!==this.activeSceneId&&this.activateScene(e)}triggerBedSleepSequence(){this.bedSleeping||(this.bedSleeping=!0,this.bedSleepTimer=0,Yt.setBedPromptOpen(!1),Ue.setSlowedReverb(.95),Yt.pushLog("Te acostaste en la cama solitaria de 1999..."))}summonSeraphNow(){this.seraphSummonedRef||(this.seraphSummonedRef=!0),this.entityManager.seraph.summon(),k1(),Yt.summonSeraph()}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("resize",this.onResize)}performClickRaycast(){const i=[...this.scenes[this.activeSceneId].getInteractiveObjects(),...this.entityManager.getInteractiveObjects()];this.raycaster.setFromCamera(this.pointerNdc,this.camera);const s=this.raycaster.intersectObjects(i,!1);if(s.length===0)return;const l=s[0].object,c=l.userData.interactiveType;if(c==="portal"){const h=l.userData.targetScene;vp(),Yt.switchScene(h),this.activateScene(h);return}if(c==="bed"){ji(),Yt.getState().bedPromptOpen?this.triggerBedSleepSequence():Yt.setBedPromptOpen(!0);return}if(c==="obelisk"||c==="mushroom"){ji(),this.obeliskClicks++,Jt.glitchBurst=.25,this.obeliskClicks>=3?(this.obeliskClicks=0,this.summonSeraphNow()):Yt.pushLog(`Resonancia en el obelisco (${this.obeliskClicks}/3)...`);return}if(c==="ajar_door"){q1(),window.setTimeout(()=>W1(),260),Jt.hallwayBlackout=4,Jt.cameraShake=.22,Yt.unlockSecret("dont_look_inside");return}if(c==="glitch_cd"){um(),Yt.triggerWebcore98(!0);return}const d=this.entityManager.handleHit(l,Jt.anomalyFactor);d.handled&&(Jt.cameraShake=Math.max(Jt.cameraShake,d.shakeImpulse))}updateHoverRaycast(){const i=[...this.scenes[this.activeSceneId].getInteractiveObjects(),...this.entityManager.getInteractiveObjects()];this.raycaster.setFromCamera(this.pointerNdc,this.camera);const s=this.raycaster.intersectObjects(i,!1);if(this.hoveredPortal&&(this.hoveredPortal.setHovered(!1),this.hoveredPortal=null),s.length>0){const l=s[0].object;this.hoveredObject=l,l.userData.portalRef&&(this.hoveredPortal=l.userData.portalRef,this.hoveredPortal.setHovered(!0));const c=l.userData.label||null;Yt.setPortalHint(c),this.renderer.domElement.style.cursor="pointer"}else this.hoveredObject=null,Yt.setPortalHint(null),this.renderer.domElement.style.cursor=this.isPointerDown?"grabbing":"grab"}captureFrame(){return this.pipeline.render(),this.renderer.domElement}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId);const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("resize",this.onResize),Object.values(this.scenes).forEach(i=>i.dispose()),this.pipeline.dispose(),this.renderer.dispose(),e.parentElement===this.container&&this.container.removeChild(e)}}const ex="LUCID_03:14 // ARCHIVO LIMINAL",hR="¿Por qué me dejaste solo?";function dR(){on.useEffect(()=>{let o=!1,e,i="";const s=()=>{document.hidden?o=!0:o&&(o=!1,document.title=hR,V1(),Yt.triggerWatchingEyeFlash(),window.clearTimeout(e),e=window.setTimeout(()=>{document.title=ex},5e3))};document.addEventListener("visibilitychange",s);let l=performance.now(),c=!1;const d=()=>{const v=Yt.getState().smilerIntensity;v>.08&&(B1(),Yt.recordEntityEncounter("shadow_smiler","El Smiler de las Sombras huyó bruscamente al detectar movimiento.",6)),l=performance.now(),c=!1,v>0&&Yt.setSmilerIntensity(0)},h=v=>{var S;d();const g=(S=v.target)==null?void 0:S.tagName;if(!(g==="INPUT"||g==="TEXTAREA"||!Yt.getState().entered)){if(v.key==="h"||v.key==="H"){Yt.toggleCinemaMode();return}v.key.length===1&&(i=(i+v.key.toUpperCase()).slice(-16),i.endsWith("0314")?(i="",um(),Yt.triggerWebcore98(!0)):i.endsWith("DESPIERTA")&&(i="",Y1(),Yt.triggerWakeBSOD()))}};window.addEventListener("pointermove",d,{passive:!0}),window.addEventListener("pointerdown",d,{passive:!0}),window.addEventListener("keydown",h);const p=window.setInterval(()=>{Yt.getState().entered&&Yt.tickSessionSecond()},1e3),m=window.setInterval(()=>{const v=Yt.getState();if(!v.entered||v.bestiaryOpen){l=performance.now();return}const g=(performance.now()-l)/1e3;if(g>10){const _=Math.min(1,(g-10)/5.5);Yt.setSmilerIntensity(_),_>.45&&!c&&(c=!0,Yt.pushLog("Advertencia: presencia fosforescente emergiendo desde los bordes oscuros.","shadow_smiler"))}},120);return()=>{document.removeEventListener("visibilitychange",s),window.removeEventListener("pointermove",d),window.removeEventListener("pointerdown",d),window.removeEventListener("keydown",h),window.clearInterval(p),window.clearInterval(m),window.clearTimeout(e),document.title=ex}},[])}function pR(){const o=on.useRef(null),e=on.useRef(null),i=be(s=>s.activeSoundscape);return dR(),on.useEffect(()=>{Ue.setSoundscape(i)},[i]),on.useEffect(()=>{const s=o.current;if(!s)return;const l=new fR(s);return e.current=l,()=>{l.dispose(),e.current=null}},[]),q.jsxs("main",{className:"app-root",children:[q.jsx("div",{ref:o,className:"webgl-stage"}),q.jsx(uE,{}),q.jsx(fE,{}),q.jsx(lE,{engineRef:e}),q.jsx(tE,{engineRef:e}),q.jsx(cE,{}),q.jsx(pE,{}),q.jsx(hE,{}),q.jsx(eE,{}),q.jsx(nE,{})]})}U1.createRoot(document.getElementById("root")).render(q.jsx(on.StrictMode,{children:q.jsx(pR,{})}));
