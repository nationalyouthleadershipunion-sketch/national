var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=(e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")});(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var ee=Array.isArray;function te(){}var C={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ne(e,t){return T(e.type,t,e.props)}function E(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function re(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ie=/\/+/g;function ae(e,t){return typeof e==`object`&&e&&e.key!=null?re(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(te,te):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ae(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(ie,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(E(o)&&(o=ne(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ie,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ae(a,u),c+=se(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ae(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var ue=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function de(e){var t=C.T,n={};n.types=t===null?null:t.types,C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(te,ue)}catch(e){ue(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}}function fe(e){var t=C.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else de(fe.bind(null,e))}var pe={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!E(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=pe,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.addTransitionType=fe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!w.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)w.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=E,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=de,e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.3.1`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,ne());else{var t=n(l);t!==null&&ie(x,t.startTime-e)}}}var S=!1,ee=-1,te=5,C=-1;function w(){return g?!0:!(e.unstable_now()-C<te)}function T(){if(g=!1,S){var t=e.unstable_now();C=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(ee),ee=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&w());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ie(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ne():S=!1}}}var ne;if(typeof y==`function`)ne=function(){y(T)};else if(typeof MessageChannel<`u`){var E=new MessageChannel,re=E.port2;E.port1.onmessage=T,ne=function(){re.postMessage(null)}}else ne=function(){_(T,0)};function ie(t,n){ee=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):te=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ee),ee=-1):h=!0,ie(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,ne()))),r},e.unstable_shouldYield=w,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),h=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}function m(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function ee(e,t,n){return e===n||e===t&&(x=e,!0)}function te(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function w(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var T=Object.assign,ne=Symbol.for(`react.element`),E=Symbol.for(`react.transitional.element`),re=Symbol.for(`react.portal`),ie=Symbol.for(`react.fragment`),ae=Symbol.for(`react.strict_mode`),oe=Symbol.for(`react.profiler`),se=Symbol.for(`react.consumer`),ce=Symbol.for(`react.context`),le=Symbol.for(`react.forward_ref`),ue=Symbol.for(`react.suspense`),de=Symbol.for(`react.suspense_list`),fe=Symbol.for(`react.memo`),pe=Symbol.for(`react.lazy`),me=Symbol.for(`react.activity`),he=Symbol.for(`react.legacy_hidden`),ge=Symbol.for(`react.memo_cache_sentinel`),_e=Symbol.for(`react.view_transition`),ve=Symbol.for(`react.recoverable`),ye=Symbol.iterator;function be(e){return typeof e!=`object`||!e?null:(e=ye&&e[ye]||e[`@@iterator`],typeof e==`function`?e:null)}var xe=Symbol.for(`react.client.reference`);function Se(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===xe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ie:return`Fragment`;case oe:return`Profiler`;case ae:return`StrictMode`;case ue:return`Suspense`;case de:return`SuspenseList`;case me:return`Activity`;case _e:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case re:return`Portal`;case ce:return e.displayName||`Context`;case se:return(e._context.displayName||`Context`)+`.Consumer`;case le:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case fe:return t=e.displayName||null,t===null?Se(e.type)||`Memo`:t;case pe:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}var Ce=Array.isArray,D=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we={pending:!1,data:null,method:null,action:null},Te=[],Ee=-1;function De(e){return{current:e}}function Oe(e){0>Ee||(e.current=Te[Ee],Te[Ee]=null,Ee--)}function k(e,t){Ee++,Te[Ee]=e.current,e.current=t}var ke=De(null),Ae=De(null),je=De(null),Me=De(null);function Ne(e,t){switch(k(je,t),k(Ae,e),k(ke,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Oe(ke),k(ke,e)}function Pe(){Oe(ke),Oe(Ae),Oe(je)}function Fe(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,k(Me,e)),t=ke.current;var n=dp(t,e.type);t!==n&&(k(Ae,e),k(ke,n))}function Ie(e){Ae.current===e&&(Oe(ke),Oe(Ae)),Me.current===e&&(Oe(Me),sh._currentValue=we)}var Le,Re;function ze(e){if(Le===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Le=t&&t[1]||``,Re=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Le+e+Re}var Be=!1;function Ve(e,t){if(!e||Be)return``;Be=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Be=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ze(n):``}function He(e,t){switch(e.tag){case 26:case 27:case 5:return ze(e.type);case 16:return ze(`Lazy`);case 13:return e.child!==t&&t!==null?ze(`Suspense Fallback`):ze(`Suspense`);case 19:return ze(`SuspenseList`);case 0:case 15:return Ve(e.type,!1);case 11:return Ve(e.type.render,!1);case 1:return Ve(e.type,!0);case 31:return ze(`Activity`);case 30:return ze(`ViewTransition`);default:return``}}function Ue(e){try{var t=``,n=null;do t+=He(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var We=Object.prototype.hasOwnProperty,Ge=t.unstable_scheduleCallback,Ke=t.unstable_cancelCallback,qe=t.unstable_shouldYield,Je=t.unstable_requestPaint,Ye=t.unstable_now,Xe=t.unstable_getCurrentPriorityLevel,Ze=t.unstable_ImmediatePriority,Qe=t.unstable_UserBlockingPriority,$e=t.unstable_NormalPriority,et=t.unstable_LowPriority,tt=t.unstable_IdlePriority,nt=t.log,rt=t.unstable_setDisableYieldValue,it=null,at=null;function ot(e){if(typeof nt==`function`&&rt(e),at&&typeof at.setStrictMode==`function`)try{at.setStrictMode(it,e)}catch{}}var st=Math.clz32?Math.clz32:ut,ct=Math.log,lt=Math.LN2;function ut(e){return e>>>=0,e===0?32:31-(ct(e)/lt|0)|0}var dt=256,ft=262144,pt=4194304;function mt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ht(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=mt(n))):i=mt(o):i=mt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=mt(n))):i=mt(o)):i=mt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function gt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _t(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-st(n),i=1<<r;t|=e[r],n&=~i}return t}function vt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yt(){var e=pt;return pt<<=1,!(pt&62914560)&&(pt=4194304),e}function bt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function St(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-st(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-st(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function wt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-st(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Tt(e,t){var n=t&-t;return n=n&42?1:Et(n),(n&(e.suspendedLanes|t))===0?n:0}function Et(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Dt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Ot(){var e=O.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function kt(e,t){var n=O.p;try{return O.p=e,t()}finally{O.p=n}}var At=Math.random().toString(36).slice(2),jt=`__reactFiber$`+At,Mt=`__reactProps$`+At,Nt=`__reactContainer$`+At,Pt=`__reactEvents$`+At,Ft=`__reactListeners$`+At,It=`__reactHandles$`+At,Lt=`__reactResources$`+At,Rt=`__reactMarker$`+At,zt=`__reactLoad$`+At;function Bt(e){delete e[jt],delete e[Mt],delete e[Ft],delete e[It]}function Vt(e){var t;if(t=e[jt])return t;for(var n=e.parentNode;n;){if(t=n[Nt]||n[jt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[jt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ht(e){if(e=e[jt]||e[Nt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ut(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Wt(e){var t=e[Lt];return t||=e[Lt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Gt(e){e[Rt]=!0}function Kt(e){e[zt]=void 0}var qt=new Set,Jt={};function Yt(e,t){Xt(e,t),Xt(e+`Capture`,t)}function Xt(e,t){for(Jt[e]=t,e=0;e<t.length;e++)qt.add(t[e])}var Zt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Qt={},$t={};function en(e){return We.call($t,e)?!0:We.call(Qt,e)?!1:Zt.test(e)?$t[e]=!0:(Qt[e]=!0,!1)}var A=!1;function tn(){var e=A;return A=!1,e}function nn(e,t,n){if(en(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function rn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function an(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function on(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function sn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function cn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ln(e){if(!e._valueTracker){var t=sn(e)?`checked`:`value`;e._valueTracker=cn(e,t,``+e[t])}}function un(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=sn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var dn=/[\n"\\]/g;function fn(e){return e.replace(dn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function pn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+on(t)):e.value!==``+on(t)&&(e.value=``+on(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):hn(e,on(n)):o===`number`&&e.value==t?hn(e,on(e.value)):hn(e,on(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+on(s):e.removeAttribute(`name`)}function mn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ln(e);return}n=n==null?``:``+on(n),t=t==null?n:``+on(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ln(e)}function hn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function gn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+on(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function _n(e,t,n){t!=null&&(t=``+on(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+on(n)}function vn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Ce(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=on(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),ln(e)}function yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function xn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||bn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Sn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,A=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(xn(e,a,r),A=!0)}else for(var o in t)t.hasOwnProperty(o)&&xn(e,o,t[o])}function Cn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var wn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Tn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function En(e){return Tn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Dn(){}var On=null;function kn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var An=null,jn=null;function Mn(e){var t=Ht(e);if(t&&(e=t.stateNode)){var n=e[Mt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(pn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+fn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Mt]||null;if(!a)throw Error(i(90));pn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&un(r)}break a;case`textarea`:_n(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&gn(e,!!n.multiple,t,!1)}}}var Nn=!1;function Pn(e,t,n){if(Nn)return e(t,n);Nn=!0;try{return e(t)}finally{if(Nn=!1,(An!==null||jn!==null)&&(zd(),An&&(t=An,e=jn,jn=An=null,Mn(t),e)))for(t=0;t<e.length;t++)Mn(e[t])}}function Fn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Mt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var In=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Ln=!1;if(In)try{var Rn={};Object.defineProperty(Rn,"passive",{get:function(){Ln=!0}}),window.addEventListener(`test`,Rn,Rn),window.removeEventListener(`test`,Rn,Rn)}catch{Ln=!1}var zn=null,Bn=null,Vn=null;function Hn(){if(Vn)return Vn;var e,t=Bn,n=t.length,r,i=`value`in zn?zn.value:zn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Vn=i.slice(e,1<r?1-r:void 0)}function Un(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Wn(){return!0}function Gn(){return!1}function Kn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Wn:Gn,this.isPropagationStopped=Gn,this}return T(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Wn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Wn)},persist:function(){},isPersistent:Wn}),t}var j={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qn=Kn(j),Jn=T({},j,{view:0,detail:0}),Yn=Kn(Jn),Xn,Zn,Qn,$n=T({},Jn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ur,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Qn&&(Qn&&e.type===`mousemove`?(Xn=e.screenX-Qn.screenX,Zn=e.screenY-Qn.screenY):Zn=Xn=0,Qn=e),Xn)},movementY:function(e){return`movementY`in e?e.movementY:Zn}}),er=Kn($n),tr=Kn(T({},$n,{dataTransfer:0})),nr=Kn(T({},Jn,{relatedTarget:0})),rr=Kn(T({},j,{animationName:0,elapsedTime:0,pseudoElement:0})),ir=Kn(T({},j,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ar=Kn(T({},j,{data:0})),or={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},sr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},cr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function lr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=cr[e])?!!t[e]:!1}function ur(){return lr}var dr=Kn(T({},Jn,{key:function(e){if(e.key){var t=or[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Un(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?sr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ur,charCode:function(e){return e.type===`keypress`?Un(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Un(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),fr=Kn(T({},$n,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),pr=Kn(T({},j,{submitter:0})),mr=Kn(T({},Jn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ur})),hr=Kn(T({},j,{propertyName:0,elapsedTime:0,pseudoElement:0})),gr=Kn(T({},$n,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),_r=Kn(T({},j,{newState:0,oldState:0,source:0})),vr=[9,13,27,32],yr=In&&`CompositionEvent`in window,br=null;In&&`documentMode`in document&&(br=document.documentMode);var xr=In&&`TextEvent`in window&&!br,Sr=In&&(!yr||br&&8<br&&11>=br),Cr=` `,wr=!1;function Tr(e,t){switch(e){case`keyup`:return vr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Er(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Dr=!1;function Or(e,t){switch(e){case`compositionend`:return Er(t);case`keypress`:return t.which===32?(wr=!0,Cr):null;case`textInput`:return e=t.data,e===Cr&&wr?null:e;default:return null}}function kr(e,t){if(Dr)return e===`compositionend`||!yr&&Tr(e,t)?(e=Hn(),Vn=Bn=zn=null,Dr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Sr&&t.locale!==`ko`?null:t.data;default:return null}}var Ar={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Ar[e.type]:t===`textarea`}function Mr(e,t,n,r){An?jn?jn.push(r):jn=[r]:An=r,t=Jf(t,`onChange`),0<t.length&&(n=new qn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Nr=null,Pr=null;function Fr(e){Vf(e,0)}function Ir(e){if(un(Ut(e)))return e}function Lr(e,t){if(e===`change`)return t}var Rr=!1;if(In){var zr;if(In){var Br=`oninput`in document;if(!Br){var Vr=document.createElement(`div`);Vr.setAttribute(`oninput`,`return;`),Br=typeof Vr.oninput==`function`}zr=Br}else zr=!1;Rr=zr&&(!document.documentMode||9<document.documentMode)}function Hr(){Nr&&(Nr.detachEvent(`onpropertychange`,Ur),Pr=Nr=null)}function Ur(e){if(e.propertyName===`value`&&Ir(Pr)){var t=[];Mr(t,Pr,e,kn(e)),Pn(Fr,t)}}function Wr(e,t,n){e===`focusin`?(Hr(),Nr=t,Pr=n,Nr.attachEvent(`onpropertychange`,Ur)):e===`focusout`&&Hr()}function Gr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Ir(Pr)}function Kr(e,t){if(e===`click`)return Ir(t)}function qr(e,t){if(e===`input`||e===`change`)return Ir(t)}function Jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Yr=typeof Object.is==`function`?Object.is:Jr;function Xr(e,t){if(Yr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!We.call(t,i)||!Yr(e[i],t[i]))return!1}return!0}function Zr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Qr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $r(e,t){var n=Qr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Qr(n)}}function ei(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ei(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ti(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Zr(e.document)}return t}function ni(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ri=In&&`documentMode`in document&&11>=document.documentMode,ii=null,ai=null,oi=null,si=!1;function ci(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;si||ii==null||ii!==Zr(r)||(r=ii,`selectionStart`in r&&ni(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),oi&&Xr(oi,r)||(oi=r,r=Jf(ai,`onSelect`),0<r.length&&(t=new qn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ii)))}function li(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ui={animationend:li(`Animation`,`AnimationEnd`),animationiteration:li(`Animation`,`AnimationIteration`),animationstart:li(`Animation`,`AnimationStart`),transitionrun:li(`Transition`,`TransitionRun`),transitionstart:li(`Transition`,`TransitionStart`),transitioncancel:li(`Transition`,`TransitionCancel`),transitionend:li(`Transition`,`TransitionEnd`)},di={},fi={};In&&(fi=document.createElement(`div`).style,`AnimationEvent`in window||(delete ui.animationend.animation,delete ui.animationiteration.animation,delete ui.animationstart.animation),`TransitionEvent`in window||delete ui.transitionend.transition);function pi(e){if(di[e])return di[e];if(!ui[e])return e;var t=ui[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in fi)return di[e]=t[n];return e}var mi=pi(`animationend`),hi=pi(`animationiteration`),gi=pi(`animationstart`),_i=pi(`transitionrun`),vi=pi(`transitionstart`),yi=pi(`transitioncancel`),bi=pi(`transitionend`),xi=new Map,Si=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Si.push(`scrollEnd`);function Ci(e,t){xi.set(e,t),Yt(t,[e])}var wi=0;function Ti(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=wi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Ei(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Di(e,t){return e=Ei(e),t=Ei(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Oi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ki=[],Ai=0,ji=0;function Mi(){for(var e=Ai,t=ji=Ai=0;t<e;){var n=ki[t];ki[t++]=null;var r=ki[t];ki[t++]=null;var i=ki[t];ki[t++]=null;var a=ki[t];if(ki[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ii(n,i,a)}}function Ni(e,t,n,r){ki[Ai++]=e,ki[Ai++]=t,ki[Ai++]=n,ki[Ai++]=r,ji|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Pi(e,t,n,r){return Ni(e,t,n,r),Li(e)}function Fi(e,t){return Ni(e,null,null,t),Li(e)}function Ii(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-st(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Li(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ri={};function zi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bi(e,t,n,r){return new zi(e,t,n,r)}function Vi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,t){var n=e.alternate;return n===null?(n=Bi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ui(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Vi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,ke.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case me:return e=Bi(31,n,t,a),e.elementType=me,e.lanes=o,e;case ie:return Gi(n.children,a,o,t);case ae:s=8,a|=24;break;case oe:return e=Bi(12,n,t,a|2),e.elementType=oe,e.lanes=o,e;case ue:return e=Bi(13,n,t,a),e.elementType=ue,e.lanes=o,e;case de:return e=Bi(19,n,t,a),e.elementType=de,e.lanes=o,e;case he:case _e:return e=a|32,e=Bi(30,n,t,e),e.elementType=_e,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ce:s=10;break a;case se:s=9;break a;case le:s=11;break a;case fe:s=14;break a;case pe:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Bi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Gi(e,t,n,r){return e=Bi(7,e,r,t),e.lanes=n,e}function Ki(e,t,n){return e=Bi(6,e,null,t),e.lanes=n,e}function qi(e){var t=Bi(18,null,null,0);return t.stateNode=e,t}function Ji(e,t,n){return t=Bi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yi=new WeakMap;function Xi(e,t){if(typeof e==`object`&&e){var n=Yi.get(e);return n===void 0?(t={value:e,source:t,stack:Ue(t)},Yi.set(e,t),t):n}return{value:e,source:t,stack:Ue(t)}}var Zi=[],Qi=0,$i=null,ea=0,ta=[],na=0,ra=null,ia=1,aa=``;function oa(e,t){Zi[Qi++]=ea,Zi[Qi++]=$i,$i=e,ea=t}function sa(e,t,n){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ra=e;var r=ia;e=aa;var i=32-st(r)-1;r&=~(1<<i),n+=1;var a=32-st(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ia=1<<32-st(t)+i|n<<i|r,aa=a+e}else ia=1<<a|n<<i|r,aa=e}function ca(e){e.return!==null&&(oa(e,1),sa(e,1,0))}function la(e){for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null;for(;e===ra;)ra=ta[--na],ta[na]=null,aa=ta[--na],ta[na]=null,ia=ta[--na],ta[na]=null}function ua(e,t){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ia=t.id,aa=t.overflow,ra=e}var da=null,M=null,N=!1,fa=null,pa=!1,ma=Error(i(519));function ha(e){throw xa(Xi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ma}function ga(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[jt]=e,t[Mt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),mn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),vn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Dn),t=!0):t=!1,t||ha(e,!0)}function _a(e){for(da=e.return;da;)switch(da.tag){case 5:case 31:case 13:pa=!1;return;case 27:case 3:pa=!0;return;default:da=da.return}}function va(e){if(e!==da)return!1;if(!N)return _a(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&M&&ha(e),_a(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=dm(e)}else t===27?(t=M,Sp(e.type)?(e=um,um=null,M=e):M=t):M=da?lm(e.stateNode.nextSibling):null;return!0}function ya(){M=da=null,N=!1}function ba(){var e=fa;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),fa=null),e}function xa(e){fa===null?fa=[e]:fa.push(e)}var Sa=De(null),Ca=null,wa=null;function Ta(e,t,n){k(Sa,t._currentValue),t._currentValue=n}function Ea(e){e._currentValue=Sa.current,Oe(Sa)}function Da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Oa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Da(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Da(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Da(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ka(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Yr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Me.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Oa(t,e,n,r),t.flags|=262144,e!==null}function Aa(e){for(e=e.firstContext;e!==null;){if(!Yr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function P(e){Ca=e,wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ja(e){return Ma(Ca,e)}function F(e,t){return Ca===null&&P(e),Ma(e,t)}function Ma(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},wa===null){if(e===null)throw Error(i(308));wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wa=wa.next=t;return n}var I=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Na=t.unstable_scheduleCallback,Pa=t.unstable_NormalPriority,Fa={$$typeof:ce,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ia(){return{controller:new I,data:new Map,refCount:0}}function La(e){e.refCount--,e.refCount===0&&Na(Pa,function(){e.controller.abort()})}function Ra(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var za=null;function Ba(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var L=null,Va=0,R=0,Ha=null;function Ua(e,t){if(L===null){var n=L=[];Va=0,R=Pf(),Ha={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Va++,t.then(Wa,Wa),t}function Wa(){if(--Va===0&&(za=null,L!==null)){Ha!==null&&(Ha.status=`fulfilled`);var e=L;L=null,R=0,Ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ga(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ka=D.S;D.S=function(e,t){if(hd=Ye(),typeof t==`object`&&t&&typeof t.then==`function`&&Ua(e,t),za!==null)for(var n=bf;n!==null;)Ra(n,za),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ra(r,n),r=r.next;if(R!==0){r=za,r===null&&(r=za=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ka!==null&&Ka(e,t)};var qa=De(null);function Ja(){var e=qa.current;return e===null?$u.pooledCache:e}function Ya(e,t){t===null?k(qa,qa.current):k(qa,t.pool)}function z(){var e=Ja();return e===null?null:{parent:Fa._currentValue,pool:e}}var Xa=Error(i(460)),Za=Error(i(474)),Qa=Error(i(542)),$a={then:function(){}};function B(e){return e=e.status,e===`fulfilled`||e===`rejected`}function V(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Dn,Dn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ro(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(Dn,Dn);else{if(e=$u,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ro(e),e}throw to=t,Xa}}function eo(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(to=e,Xa):e}}var to=null;function no(){if(to===null)throw Error(i(459));var e=to;return to=null,e}function ro(e){if(e===Xa||e===Qa)throw Error(i(483))}var io=null,ao=0;function oo(e){var t=ao;return ao+=1,io===null&&(io=[]),V(io,e,t)}function so(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function co(e,t){throw t.$$typeof===ne?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function lo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Hi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ki(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ie?(e=d(e,t,n.props.children,r,n.key),so(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===pe&&eo(i)===t.type)?(t=a(t,n.props),so(t,n),t.return=e,t):(t=Wi(n.type,n.key,n.props,null,e.mode,r),so(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ji(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Gi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ki(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case E:return n=Wi(t.type,t.key,t.props,null,e.mode,n),so(n,t),n.return=e,n;case re:return t=Ji(t,e.mode,n),t.return=e,t;case pe:return t=eo(t),f(e,t,n)}if(Ce(t)||be(t))return t=Gi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,oo(t),n);if(t.$$typeof===ce)return f(e,F(e,t),n);co(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case E:return n.key===i?l(e,t,n,r):null;case re:return n.key===i?u(e,t,n,r):null;case pe:return n=eo(n),p(e,t,n,r)}if(Ce(n)||be(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,oo(n),r);if(n.$$typeof===ce)return p(e,t,F(e,n),r);co(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case E:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case re:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case pe:return r=eo(r),m(e,t,n,r,i)}if(Ce(r)||be(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,oo(r),i);if(r.$$typeof===ce)return m(e,t,n,F(t,r),i);co(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&oa(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return N&&oa(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&oa(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),N&&oa(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return N&&oa(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),N&&oa(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ie&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case E:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ie){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),so(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===pe&&eo(l)===r.type){n(e,r.sibling),c=a(r,o.props),so(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===ie?(c=Gi(o.props.children,e.mode,c,o.key),so(c,o),c.return=e,e=c):(c=Wi(o.type,o.key,o.props,null,e.mode,c),so(c,o),c.return=e,e=c)}return s(e);case re:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Ji(o,e.mode,c),c.return=e,e=c}return s(e);case pe:return o=eo(o),_(e,r,o,c)}if(Ce(o))return h(e,r,o,c);if(be(o)){if(l=be(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,oo(o),c);if(o.$$typeof===ce)return _(e,r,F(e,o),c);co(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Ki(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{ao=0;var i=_(e,t,n,r);return io=null,i}catch(t){if(t===Xa||t===Qa)throw t;var a=Bi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var uo=lo(!0),fo=lo(!1),po=!1;function mo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ho(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function go(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _o(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,q&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Li(e),Ii(e,null,n),t}return Ni(e,r,t,n),Li(e)}function vo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}function yo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var bo=!1;function xo(){if(bo){var e=Ha;if(e!==null)throw e}}function So(e,t,n,r){bo=!1;var i=e.updateQueue;po=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===R&&(bo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=T({},d,f);break a;case 2:po=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function Co(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function wo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Co(n[e],t)}var To=De(null),Eo=De(0);function Do(e,t){e=id,k(Eo,e),k(To,t),id=e|t.baseLanes}function Oo(){k(Eo,id),k(To,To.current)}function ko(){id=Eo.current,Oe(To),Oe(Eo)}var Ao=De(null),jo=null;function Mo(e){var t=e.alternate;k(Lo,Lo.current&1),k(Ao,e),jo===null&&(t===null||To.current!==null||t.memoizedState!==null)&&(jo=e)}function No(e){k(Lo,Lo.current),k(Ao,e),jo===null&&(jo=e)}function Po(e){e.tag===22?(k(Lo,Lo.current),k(Ao,e),jo===null&&(jo=e)):Fo()}function Fo(){k(Lo,Lo.current),k(Ao,Ao.current)}function Io(e){Oe(Ao),jo===e&&(jo=null),Oe(Lo)}var Lo=De(0);function Ro(e,t){k(Ao,Ao.current),k(Lo,t)}function zo(e){Oe(Lo),Oe(Ao),jo===e&&(jo=null)}function Bo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Vo=0,H=null,U=null,Ho=null,Uo=!1,Wo=!1,Go=!1,Ko=0,qo=0,Jo=null,Yo=0;function Xo(){throw Error(i(321))}function Zo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Yr(e[n],t[n]))return!1;return!0}function Qo(e,t,n,r,i,a){return Vo=a,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?mc:hc,Go=!1,a=n(r,i),Go=!1,Wo&&(a=es(t,n,r,i)),$o(e),a}function $o(e){D.H=pc;var t=U!==null&&U.next!==null;if(Vo=0,Ho=U=H=null,Uo=!1,qo=0,Jo=null,t)throw Error(i(300));e===null||Mc||(e=e.dependencies,e!==null&&Aa(e)&&(Mc=!0))}function es(e,t,n,r){H=e;var a=0;do{if(Wo&&(Jo=null),qo=0,Wo=!1,25<=a)throw Error(i(301));if(a+=1,Ho=U=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}D.H=gc,o=t(n,r)}while(Wo);return o}function ts(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?cs(t):t,e=e.useState()[0],(U===null?null:U.memoizedState)!==e&&(H.flags|=1024),t}function ns(){var e=Ko!==0;return Ko=0,e}function rs(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function is(e){if(Uo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Uo=!1}Vo=0,Ho=U=H=null,Wo=!1,qo=Ko=0,Jo=null}function as(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ho===null?H.memoizedState=Ho=e:Ho=Ho.next=e,Ho}function os(){if(U===null){var e=H.alternate;e=e===null?null:e.memoizedState}else e=U.next;var t=Ho===null?H.memoizedState:Ho.next;if(t!==null)Ho=t,U=e;else{if(e===null)throw H.alternate===null?Error(i(467)):Error(i(310));U=e,e={memoizedState:U.memoizedState,baseState:U.baseState,baseQueue:U.baseQueue,queue:U.queue,next:null},Ho===null?H.memoizedState=Ho=e:Ho=Ho.next=e}return Ho}function ss(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function cs(e){var t=qo;return qo+=1,Jo===null&&(Jo=[]),e=V(Jo,e,t),t=H,(Ho===null?t.memoizedState:Ho.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?mc:hc),e}function ls(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return cs(e);if(e.$$typeof===ve)return;if(e.$$typeof===ce)return ja(e)}throw Error(i(438,String(e)))}function us(e){var t=null,n=H.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=H.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ss(),H.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ge;return t.index++,n}function ds(e,t){return typeof t==`function`?t(e):t}function fs(e){return ps(os(),U,e)}function ps(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Vo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===R&&(d=!0);else if((Vo&p)===p){u=u.next,p===R&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,H.lanes|=p,od|=p;f=u.action,Go&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,H.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Yr(o,e.memoizedState)&&(Mc=!0,d&&(n=Ha,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function W(e){var t=os(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Yr(o,t.memoizedState)||(Mc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ms(e,t,n){var r=H,a=os(),o=N;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Yr((U||a).memoizedState,n);if(s&&(a.memoizedState=n,Mc=!0),a=a.queue,zs(_s.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Ho!==null&&!!(Ho.memoizedState.tag&1),Ps(e?9:8,{destroy:void 0},gs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,$u===null)throw Error(i(349));o||Vo&127||hs(r,t,n)}return n}function hs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=H.updateQueue,t===null?(t=ss(),H.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function gs(e,t,n,r){t.value=n,t.getSnapshot=r,vs(t)&&ys(e)}function _s(e,t,n){return n(function(){vs(t)&&ys(e)})}function vs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yr(e,n)}catch{return!0}}function ys(e){var t=Fi(e,2);t!==null&&Pd(t,e,2)}function bs(e){var t=as();if(typeof e==`function`){var n=e;if(e=n(),Go){ot(!0);try{n()}finally{ot(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ds,lastRenderedState:e},t}function xs(e,t,n,r){return e.baseState=n,ps(e,U,typeof r==`function`?r:ds)}function Ss(e,t,n,r,a){if(uc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};D.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Cs(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Cs(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};o.types=a===null?null:a.types,D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),ws(e,t,s)}catch(n){Es(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),ws(e,t,a)}catch(n){Es(e,t,n)}}function ws(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ts(e,t,n)},function(n){return Es(e,t,n)}):Ts(e,t,n)}function Ts(e,t,n){t.status=`fulfilled`,t.value=n,Ds(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Cs(e,n)))}function Es(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ds(t),t=t.next;while(t!==r)}e.action=null}function Ds(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Os(e,t){return t}function ks(e,t){if(N){var n=$u.formState;if(n!==null){a:{var r=H;if(N){if(M){b:{for(var i=M,a=pa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break b}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=lm(i.nextSibling),r=i.data===`F!`;break a}}ha(r)}r=!1}r&&(t=n[0])}}return n=as(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:t},n.queue=r,n=sc.bind(null,H,r),r.dispatch=n,r=bs(!1),a=lc.bind(null,H,!1,r.queue),r=as(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ss.bind(null,H,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function As(e){return js(os(),U,e)}function js(e,t,n){if(t=ps(e,t,Os)[0],e=fs(ds)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=cs(t)}catch(e){throw e===Xa?Qa:e}else r=t;t=os();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(H.flags|=2048,Ps(9,{destroy:void 0},Ms.bind(null,i,n),null)),[r,a,e]}function Ms(e,t){e.action=t}function Ns(e){var t=os(),n=U;if(n!==null)return js(t,n,e);os(),t=t.memoizedState,n=os();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ps(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=H.updateQueue,t===null&&(t=ss(),H.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Fs(){return os().memoizedState}function Is(e,t,n,r){var i=as();H.flags|=e,i.memoizedState=Ps(1|t,{destroy:void 0},n,r===void 0?null:r)}function Ls(e,t,n,r){var i=os();r=r===void 0?null:r;var a=i.memoizedState.inst;U!==null&&r!==null&&Zo(r,U.memoizedState.deps)?i.memoizedState=Ps(t,a,n,r):(H.flags|=e,i.memoizedState=Ps(1|t,a,n,r))}function Rs(e,t){Is(8390656,8,e,t)}function zs(e,t){Ls(2048,8,e,t)}function Bs(e){H.flags|=4;var t=H.updateQueue;if(t===null)t=ss(),H.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Vs(e){var t=os().memoizedState;return Bs({ref:t,nextImpl:e}),function(){if(q&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Hs(e,t){return Ls(4,2,e,t)}function Us(e,t){return Ls(4,4,e,t)}function Ws(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Gs(e,t,n){n=n==null?null:n.concat([e]),Ls(4,4,Ws.bind(null,t,e),n)}function Ks(){}function qs(e,t){var n=os();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Zo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Js(e,t){var n=os();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Zo(t,r[1]))return r[0];if(r=e(),Go){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r}function Ys(e,t,n){return n===void 0||Vo&1073741824&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),H.lanes|=e,od|=e,n)}function Xs(e,t,n,r){return Yr(n,t)?n:To.current===null?!(Vo&106)||Vo&1073741824&&!(Y&261930)?(Mc=!0,e.memoizedState=n):(e=Md(),H.lanes|=e,od|=e,t):(e=Ys(e,n,r),Yr(e,t)||(Mc=!0),e)}function Zs(e,t,n,r,i){var a=O.p;O.p=a!==0&&8>a?a:8;var o=D.T,s={};s.types=o===null?null:o.types,D.T=s,lc(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?cc(e,t,Ga(c,r),jd(e)):cc(e,t,r,jd(e))}catch(n){cc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{O.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function Qs(){}function $s(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=ec(e).queue;Zs(e,a,t,we,n===null?Qs:function(){return tc(e),n(r)})}function ec(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:we,baseState:we,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ds,lastRenderedState:we},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ds,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function tc(e){var t=ec(e);t.next===null&&(t=e.alternate.memoizedState),cc(e,t.next.queue,{},jd())}function nc(){return ja(sh)}function rc(){return os().memoizedState}function ic(){return os().memoizedState}function ac(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=go(n);var r=_o(t,e,n);r!==null&&(Pd(r,t,n),vo(r,t,n)),t={cache:Ia()},e.payload=t;return}t=t.return}}function oc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},uc(e)?dc(t,n):(n=Pi(e,t,n,r),n!==null&&(Pd(n,e,r),fc(n,t,r)))}function sc(e,t,n){cc(e,t,n,jd())}function cc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(uc(e))dc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Yr(s,o))return Ni(e,t,i,0),$u===null&&Mi(),!1}catch{}if(n=Pi(e,t,i,r),n!==null)return Pd(n,e,r),fc(n,t,r),!0}return!1}function lc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uc(e)){if(t)throw Error(i(479))}else t=Pi(e,n,r,2),t!==null&&Pd(t,e,2)}function uc(e){var t=e.alternate;return e===H||t!==null&&t===H}function dc(e,t){Wo=Uo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function fc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}var pc={readContext:ja,use:ls,useCallback:Xo,useContext:Xo,useEffect:Xo,useImperativeHandle:Xo,useLayoutEffect:Xo,useInsertionEffect:Xo,useMemo:Xo,useReducer:Xo,useRef:Xo,useState:Xo,useDebugValue:Xo,useDeferredValue:Xo,useTransition:Xo,useSyncExternalStore:Xo,useId:Xo,useHostTransitionStatus:Xo,useFormState:Xo,useActionState:Xo,useOptimistic:Xo,useMemoCache:Xo,useCacheRefresh:Xo,useEffectEvent:Xo},mc={readContext:ja,use:ls,useCallback:function(e,t){return as().memoizedState=[e,t===void 0?null:t],e},useContext:ja,useEffect:Rs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Is(4194308,4,Ws.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Is(4194308,4,e,t)},useInsertionEffect:function(e,t){Is(4,2,e,t)},useMemo:function(e,t){var n=as();t=t===void 0?null:t;var r=e();if(Go){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=as();if(n!==void 0){var i=n(t);if(Go){ot(!0);try{n(t)}finally{ot(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=oc.bind(null,H,e),[r.memoizedState,e]},useRef:function(e){var t=as();return e={current:e},t.memoizedState=e},useState:function(e){e=bs(e);var t=e.queue,n=sc.bind(null,H,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ks,useDeferredValue:function(e,t){return Ys(as(),e,t)},useTransition:function(){var e=bs(!1);return e=Zs.bind(null,H,e.queue,!0,!1),as().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=H,a=as();if(N){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),$u===null)throw Error(i(349));Y&127||hs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Rs(_s.bind(null,r,o,e),[e]),r.flags|=2048,Ps(9,{destroy:void 0},gs.bind(null,r,o,n,t),null),n},useId:function(){var e=as(),t=$u.identifierPrefix;if(N){var n=aa,r=ia;n=(r&~(1<<32-st(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Ko++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Yo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:nc,useFormState:ks,useActionState:ks,useOptimistic:function(e){var t=as();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=lc.bind(null,H,!0,n),n.dispatch=t,[e,t]},useMemoCache:us,useCacheRefresh:function(){return as().memoizedState=ac.bind(null,H)},useEffectEvent:function(e){var t=as(),n={impl:e};return t.memoizedState=n,function(){if(q&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},hc={readContext:ja,use:ls,useCallback:qs,useContext:ja,useEffect:zs,useImperativeHandle:Gs,useInsertionEffect:Hs,useLayoutEffect:Us,useMemo:Js,useReducer:fs,useRef:Fs,useState:function(){return fs(ds)},useDebugValue:Ks,useDeferredValue:function(e,t){return Xs(os(),U.memoizedState,e,t)},useTransition:function(){var e=fs(ds)[0],t=os().memoizedState;return[typeof e==`boolean`?e:cs(e),t]},useSyncExternalStore:ms,useId:rc,useHostTransitionStatus:nc,useFormState:As,useActionState:As,useOptimistic:function(e,t){return xs(os(),U,e,t)},useMemoCache:us,useCacheRefresh:ic,useEffectEvent:Vs},gc={readContext:ja,use:ls,useCallback:qs,useContext:ja,useEffect:zs,useImperativeHandle:Gs,useInsertionEffect:Hs,useLayoutEffect:Us,useMemo:Js,useReducer:W,useRef:Fs,useState:function(){return W(ds)},useDebugValue:Ks,useDeferredValue:function(e,t){var n=os();return U===null?Ys(n,e,t):Xs(n,U.memoizedState,e,t)},useTransition:function(){var e=W(ds)[0],t=os().memoizedState;return[typeof e==`boolean`?e:cs(e),t]},useSyncExternalStore:ms,useId:rc,useHostTransitionStatus:nc,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){var n=os();return U===null?(n.baseState=e,[e,n.queue.dispatch]):xs(n,U,e,t)},useMemoCache:us,useCacheRefresh:ic,useEffectEvent:Vs};function _c(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:T({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var vc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=go(r);i.payload=t,n!=null&&(i.callback=n),t=_o(e,i,r),t!==null&&(Pd(t,e,r),vo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=go(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=_o(e,i,r),t!==null&&(Pd(t,e,r),vo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=go(n);r.tag=2,t!=null&&(r.callback=t),t=_o(e,r,n),t!==null&&(Pd(t,e,n),vo(t,e,n))}};function yc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Xr(n,r)||!Xr(i,a):!0}function bc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&vc.enqueueReplaceState(t,t.state,null)}function xc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=T({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Sc(e){Oi(e)}function Cc(e){console.error(e)}function wc(e){Oi(e)}function Tc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ec(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Dc(e,t,n){return n=go(n),n.tag=3,n.payload={element:null},n.callback=function(){Tc(e,t)},n}function Oc(e){return e=go(e),e.tag=3,e}function kc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ec(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ec(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Ac(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ka(t,n,a,!0),n=Ao.current,n!==null){switch(n.tag){case 31:case 13:case 19:return jo===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(N)return t=Ao.current,t===null?(r!==ma&&(t=Error(i(423),{cause:r}),xa(Xi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Xi(r,n),a=Dc(e.stateNode,r,a),yo(e,a),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ma&&(e=Error(i(422),{cause:r}),xa(Xi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Xi(o,n),dd===null?dd=[o]:dd.push(o),ad!==4&&(ad=2),t===null)return!0;r=Xi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Dc(n.stateNode,r,e),yo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(vd===null||!vd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Oc(a),kc(a,e,n,r),yo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var jc=Error(i(461)),Mc=!1;function Nc(e,t,n,r){t.child=e===null?fo(t,null,n,r):uo(t,e.child,n,r)}function Pc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return P(t),r=Qo(e,t,n,o,a,i),s=ns(),e!==null&&!Mc?(rs(e,t,i),cl(e,t,i)):(N&&s&&ca(t),t.flags|=1,Nc(e,t,r,i),t.child)}function Fc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Vi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Ic(e,t,a,r,i)):(e=Wi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!ll(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Xr:n,n(o,r)&&e.ref===t.ref)return cl(e,t,i)}return t.flags|=1,e=Hi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Ic(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Xr(a,r)&&e.ref===t.ref){if(Mc=!1,t.pendingProps=r=a,ll(e,i))e.flags&131072&&(Mc=!0);else return t.lanes=e.lanes,cl(e,t,i)}}return Wc(e,t,n,r,i)}function Lc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return zc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ya(t,a===null?null:a.cachePool),a===null?Oo():Do(t,a),Po(t);else return r=t.lanes=536870912,zc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ya(t,null),Oo(),Fo()):(Ya(t,a.cachePool),Do(t,a),Fo(),t.memoizedState=null);return Nc(e,t,i,n),t.child}function Rc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function zc(e,t,n,r,i){var a=Ja();return a=a===null?null:{parent:Fa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ya(t,null),Oo(),Po(t),e!==null&&ka(e,t,r,!0),t.childLanes=i,null}function Bc(e,t){return t=$c({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Vc(e,t,n){return uo(t,e.child,null,n),e=Bc(t,t.pendingProps),e.flags|=2,Io(t),t.memoizedState=null,e}function Hc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=Bc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Rc(null,e);if(No(t),(e=M)?(e=am(e,pa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=536870912,null}return Bc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(No(t),a){if(t.flags&256)t.flags&=-257,t=Vc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Mc||ka(e,t,n,!1),a=(n&e.childLanes)!==0,Mc||a){if(To.current===null){if(r=$u,r!==null&&(s=Tt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Fi(e,s),Pd(r,e,s),jc;Kd()}t=Vc(e,t,n)}else e=o.treeContext,M=lm(s.nextSibling),da=t,N=!0,fa=null,pa=!1,e!==null&&ua(t,e),t=Bc(t,r),t.flags|=134221824;return t}return e=Hi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Uc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Wc(e,t,n,r,i){return P(t),n=Qo(e,t,n,r,void 0,i),r=ns(),e!==null&&!Mc?(rs(e,t,i),cl(e,t,i)):(N&&r&&ca(t),t.flags|=1,Nc(e,t,n,i),t.child)}function Gc(e,t,n,r,i,a){return P(t),t.updateQueue=null,n=es(t,r,n,i),$o(e),r=ns(),e!==null&&!Mc?(rs(e,t,a),cl(e,t,a)):(N&&r&&ca(t),t.flags|=1,Nc(e,t,n,a),t.child)}function Kc(e,t,n,r,i){if(P(t),t.stateNode===null){var a=Ri,o=n.contextType;typeof o==`object`&&o&&(a=ja(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=vc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},mo(t),o=n.contextType,a.context=typeof o==`object`&&o?ja(o):Ri,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(_c(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&vc.enqueueReplaceState(a,a.state,null),So(t,r,a,i),xo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=xc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ri,typeof u==`object`&&u&&(o=ja(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&bc(t,a,r,o),po=!1;var f=t.memoizedState;a.state=f,So(t,r,a,i),xo(),l=t.memoizedState,s||f!==l||po?(typeof d==`function`&&(_c(t,n,d,r),l=t.memoizedState),(c=po||yc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,ho(e,t),o=t.memoizedProps,u=xc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ri,typeof l==`object`&&l&&(c=ja(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&bc(t,a,r,c),po=!1,f=t.memoizedState,a.state=f,So(t,r,a,i),xo();var p=t.memoizedState;o!==d||f!==p||po||e!==null&&e.dependencies!==null&&Aa(e.dependencies)?(typeof s==`function`&&(_c(t,n,s,r),p=t.memoizedState),(u=po||yc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Uc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=uo(t,e.child,null,i),t.child=uo(t,null,n,i)):Nc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=cl(e,t,i),e}function qc(e,t,n,r){return ya(),t.flags|=256,Nc(e,t,n,r),t.child}var Jc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yc(e){return{baseLanes:e,cachePool:z()}}function Xc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function Zc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Lo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(N){if(i?Mo(t):Fo(),(e=M)?(e=am(e,pa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Fo(),i=t.mode,a=$c({mode:`hidden`,children:a},i),r=Gi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Yc(n),r.childLanes=Xc(e,o,n),t.memoizedState=Jc,Rc(null,r)):(Mo(t),Qc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return tl(e,t,a,o,r,c,s,n)}return i?(Fo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Hi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Gi(i,a,n,null),i.flags|=2):i=Hi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Rc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Yc(n):(a=i.cachePool,a===null?a=z():(s=Fa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Xc(e,o,n),t.memoizedState=Jc,Rc(e.child,r)):(Mo(t),n=e.child,e=n.sibling,n=Hi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Qc(e,t){return t=$c({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function $c(e,t){return e=Bi(22,e,null,t),e.lanes=0,e}function el(e,t,n){return uo(t,e.child,null,n),e=Qc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function tl(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Mo(t),t.flags&=-257,el(e,t,c)):t.memoizedState===null?(Fo(),o=a.fallback,s=t.mode,a=$c({mode:`visible`,children:a.children},s),o=Gi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,uo(t,e.child,null,c),a=t.child,a.memoizedState=Yc(c),a.childLanes=Xc(e,r,c),t.memoizedState=Jc,Rc(null,a)):(Fo(),t.child=e.child,t.flags|=128,null);if(Mo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,xa({value:a,source:null,stack:null})),el(e,t,c)}if(Mc||ka(e,t,c,!1),r=(c&e.childLanes)!==0,Mc||r){if(To.current!==null)return el(e,t,c);if(r=$u,r!==null&&(a=Tt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Fi(e,a),Pd(r,e,a),jc;return om(o)||Kd(),el(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,M=lm(o.nextSibling),da=t,N=!0,fa=null,pa=!1,e!==null&&ua(t,e),t=Qc(t,a.children),t.flags|=134221824,t)}function nl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Da(e.return,t,n)}function rl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Bo(n)===null&&(t=e),e=e.sibling}return t}function il(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function al(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ol(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Lo.current;if(t.flags&128)return Ro(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Ro(t,o),i===`backwards`&&e!==null?(al(e),Nc(e,t,r,n),al(e)):Nc(e,t,r,n),r=N?ea:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&nl(e,n,t);else if(e.tag===19)nl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=rl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,al(t)),il(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Bo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}il(t,!0,n,null,a,r);break;case`together`:il(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=rl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),il(t,!1,i,n,a,r)}return t.child}function sl(e,t,n){var r=t.pendingProps;return Ta(t,t.type,r.value),Nc(e,t,r.children,n),t.child}function cl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ka(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Hi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Hi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ll(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Aa(e)))}function ul(e,t,n){switch(t.tag){case 3:Ne(t,t.stateNode.containerInfo),Ta(t,Fa,e.memoizedState.cache),ya();break;case 27:case 5:Fe(t);break;case 4:Ne(t,t.stateNode.containerInfo);break;case 10:Ta(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,No(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Mo(t),t.flags|=128,null;r=ka(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Zc(e,t,n):(Mo(t),e=cl(e,t,n),e===null?null:e.sibling)}Mo(t);break;case 19:if(t.flags&128)return ol(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ka(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ol(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ro(t,Lo.current),r)break;return null;case 22:return t.lanes=0,Lc(e,t,n,t.pendingProps);case 24:Ta(t,Fa,e.memoizedState.cache)}return cl(e,t,n)}function dl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Mc=!0;else{if(!ll(e,n)&&!(t.flags&128))return Mc=!1,ul(e,t,n);Mc=!!(e.flags&131072)}}else Mc=!1,N&&t.flags&1048576&&sa(t,ea,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=eo(t.elementType),t.type=e,typeof e==`function`)Vi(e)?(r=xc(e,r),t.tag=1,t=Kc(null,t,e,r,n)):(t.tag=0,t=Wc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===le){t.tag=11,t=Pc(null,t,e,r,n);break a}if(a===fe){t.tag=14,t=Fc(null,t,e,r,n);break a}if(a===ce){t.tag=10,t.type=e,t=sl(null,t,n);break a}}throw t=Se(e)||e,Error(i(306,t,``))}}return t;case 0:return Wc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=xc(r,t.pendingProps),Kc(e,t,r,a,n);case 3:a:{if(Ne(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,ho(e,t),So(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ta(t,Fa,r),r!==o.cache&&Oa(t,[Fa],n,!0),xo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=qc(e,t,r,n);break a}if(r!==a){a=Xi(Error(i(424)),t),xa(a),t=qc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(M=lm(e.firstChild),da=t,N=!0,fa=null,pa=!0,n=fo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ya(),r===a){t=cl(e,t,n);break a}Nc(e,t,r,n)}t=t.child}return t;case 26:return Uc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(t.stateNode=fp(t.type,t.pendingProps,je.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Fe(t),e===null&&N&&(r=t.stateNode=hm(t.type,t.pendingProps,je.current),da=t,pa=!0,a=M,Sp(t.type)?(um=a,M=lm(r.firstChild)):M=a),Nc(e,t,t.pendingProps.children,n),Uc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((a=r=M)&&(r=rm(r,t.type,t.pendingProps,pa),r===null?a=!1:(t.stateNode=r,da=t,M=lm(r.firstChild),pa=!1,a=!0)),a||ha(t)),Fe(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Qo(e,t,ts,null,null,n),sh._currentValue=a),Uc(e,t),Nc(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&(n=im(n,t.pendingProps,pa),n===null?e=!1:(t.stateNode=n,da=t,M=null,e=!0)),e||ha(t)),null;case 13:return Zc(e,t,n);case 4:return Ne(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=uo(t,null,r,n):Nc(e,t,r,n),t.child;case 11:return Pc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Uc(e,t),Nc(e,t,r,n),t.child;case 8:return Nc(e,t,t.pendingProps.children,n),t.child;case 12:return Nc(e,t,t.pendingProps.children,n),t.child;case 10:return sl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,P(t),a=ja(a),r=r(a),t.flags|=1,Nc(e,t,r,n),t.child;case 14:return Fc(e,t,t.type,t.pendingProps,n);case 15:return Ic(e,t,t.type,t.pendingProps,n);case 19:return ol(e,t,n);case 31:return Hc(e,t,n);case 22:return Lc(e,t,n,t.pendingProps);case 24:return P(t),r=ja(Fa),e===null?(a=Ja(),a===null&&(a=$u,o=Ia(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},mo(t),Ta(t,Fa,a)):((e.lanes&n)!==0&&(ho(e,t),So(t,null,null,n),xo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ta(t,Fa,r),r!==a.cache&&Oa(t,[Fa],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ta(t,Fa,r))),Nc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:N&&ca(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Uc(e,t),Nc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function fl(e){e.flags|=4}function pl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw to=$a,Za}}else e.flags&=-16777217}function ml(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw to=$a,Za}}function hl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:yt(),e.lanes|=t,ud|=t)}function gl(e,t){if(!N)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function G(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function _l(e,t,n){var r=t.pendingProps;switch(la(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return G(t),null;case 1:return G(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ea(Fa),Pe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(va(t)?fl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ba())),G(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(fl(t),o===null?(G(t),pl(t,a,null,r,n)):(G(t),ml(t,o))):o?o===e.memoizedState?(G(t),t.flags&=-16777217):(fl(t),G(t),ml(t,o)):(e=e.memoizedProps,e!==r&&fl(t),G(t),pl(t,a,e,r,n)),null;case 27:if(Ie(t),n=je.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return G(t),t.subtreeFlags&=-33554433,null}e=ke.current,va(t)?ga(t,e):(e=hm(a,r,n),t.stateNode=e,fl(t))}return G(t),t.subtreeFlags&=-33554433,null;case 5:if(Ie(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return G(t),t.subtreeFlags&=-33554433,null}if(o=ke.current,va(t))ga(t,o);else{var s=lp(je.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[jt]=t,o[Mt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&fl(t)}}return G(t),t.subtreeFlags&=-33554433,pl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=je.current,va(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=da,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[jt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ha(t,!0)}else e=lp(e).createTextNode(r),e[jt]=t,t.stateNode=e}return G(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=va(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[jt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;G(t),e=!1}else n=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Io(t),t):(Io(t),null);if(t.flags&128)throw Error(i(558))}return G(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=va(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[jt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;G(t),a=!1}else a=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Io(t),t):(Io(t),null)}return Io(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),hl(t,t.updateQueue),G(t),null);case 4:return Pe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,G(t),null;case 10:return Ea(t.type),G(t),null;case 19:if(zo(t),r=t.memoizedState,r===null)return G(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)gl(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Bo(e),o!==null){for(t.flags|=128,gl(r,!1),e=o.updateQueue,t.updateQueue=e,hl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ui(n,e),n=n.sibling;return Ro(t,Lo.current&1|2),N&&oa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ye()>gd&&(t.flags|=128,a=!0,gl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Bo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,hl(t,e),gl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!N)return G(t),null}else 2*Ye()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,a=!0,gl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ye(),e.sibling=null,o=Lo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||N?Ro(t,o):(n=o,k(Ao,t),k(Lo,n),jo===null&&(jo=t)),N&&oa(t,r.treeForkCount),e}return G(t),null;case 22:case 23:return Io(t),ko(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(G(t),t.subtreeFlags&6&&(t.flags|=8192)):G(t),n=t.updateQueue,n!==null&&hl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Oe(qa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ea(Fa),G(t),null;case 25:return null;case 30:return t.flags|=33554432,G(t),null}throw Error(i(156,t.tag))}function vl(e,t){switch(la(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ea(Fa),Pe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ie(t),null;case 31:if(t.memoizedState!==null){if(Io(t),t.alternate===null)throw Error(i(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Io(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return zo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Pe(),null;case 10:return Ea(t.type),null;case 22:case 23:return Io(t),ko(),e!==null&&Oe(qa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ea(Fa),null;case 25:return null;default:return null}}function yl(e,t){switch(la(t),t.tag){case 3:Ea(Fa),Pe();break;case 26:case 27:case 5:Ie(t);break;case 4:Pe();break;case 31:t.memoizedState!==null&&Io(t);break;case 13:Io(t);break;case 19:zo(t);break;case 10:Ea(t.type);break;case 22:case 23:Io(t),ko(),e!==null&&Oe(qa);break;case 24:Ea(Fa)}}function bl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function xl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Sl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{wo(t,n)}catch(t){Z(e,e.return,t)}}}function Cl(e,t,n){n.props=xc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function wl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ti(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);m(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Tl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function El(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Dl(e){for(var t=e.return;t!==null&&(Al(t)&&em(e.stateNode,t.stateNode),!kl(t));)t=t.return}function Ol(e){for(var t=e.return;t!==null&&(Al(t)&&tm(e.stateNode,t.stateNode),!kl(t));)t=t.return}function kl(e){return e.tag===5||e.tag===3||e.tag===27}function Al(e){return e&&e.tag===7&&e.stateNode!==null}function jl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Ml(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Mt]=t}catch(t){Z(e,e.return,t)}}function Nl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Pl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Nl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Fl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Dn)),El(e,r),A=!0;else if(i!==4&&(i===27&&(El(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Fl(e,t,n,r),e=e.sibling;e!==null;)Fl(e,t,n,r),e=e.sibling}function Il(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),El(e,r),A=!0;else if(i!==4&&(i===27&&(El(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Il(e,t,n,r),e=e.sibling;e!==null;)Il(e,t,n,r),e=e.sibling}function Ll(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[jt]=e,t[Mt]=n}catch(t){Z(e,e.return,t)}}var Rl=!1,zl=null;function Bl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Rl=!0)}var Vl=null;function Hl(){var e=Vl;return Vl=null,e}var Ul=0;function Wl(e,t,n,r,i){return Ul=0,Gl(e.child,t,n,r,i)}function Gl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Rl=!0,Tp(o,Ul===0?t:t+`_`+Ul,n),Ul++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Gl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Kl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Kl(e.child,t),e=e.sibling}function ql(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ql(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Di(t.default,t.share),t!==`none`&&(Wl(e,n,t,null,!1)||Kl(e.child,!1))}e=e.sibling}}function Jl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ti(r,n),a=Di(r.default,n.paired?r.share:r.enter);a===`none`?ql(e):Wl(e,i,a,null,!1)?(ql(e),n.paired||t||Nd(e,r.onEnter)):Kl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Jl(e,t),e=e.sibling;else ql(e)}function Yl(e){if(zl!==null&&zl.size!==0){var t=zl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Di(n.default,n.share);if(a!==`none`&&(Wl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Kl(e.child,!1)),t.delete(r),t.size===0)break}}}Yl(e)}e=e.sibling}}}function Xl(e){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode),r=zl===null?void 0:zl.get(n),i=Di(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Wl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,zl.delete(n),Nd(e,t.onShare)):Kl(e.child,!1)),zl!==null&&Yl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Xl(e),e=e.sibling;else zl!==null&&Yl(e)}function Zl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode);t=Di(t.default,t.update),e.flags&=-5,t!==`none`&&Wl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Zl(e);e=e.sibling}}function Ql(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Kl(e.child,!1))}Ql(e)}e=e.sibling}}function $l(e){if(e.tag===30)e.stateNode.paired=null,Kl(e.child,!1),Ql(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Ql(e)}function eu(e){for(e=e.child;e!==null;)e.tag===30?Kl(e.child,!1):e.subtreeFlags&33554432&&eu(e),e=e.sibling}function tu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Ul<a.length){var l=a[Ul],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Ul===0?n:n+`_`+Ul,i),s&&e.flags&4||(Vl===null&&(Vl=[]),Vl.push(c,Ul===0?r:r+`_`+Ul,t.memoizedProps)),Ul++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:tu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function nu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ti(n,r),a=Di(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Ul=0,i=tu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&nu(e,t);e=e.sibling}}var ru=!1,K=!1,iu=!1,au=!1,ou=typeof WeakSet==`function`?WeakSet:Set,su=null,cu=!1,lu=!1,uu=!1,du=!1;function fu(e,t,n){if(e=e.containerInfo,sp=gh,e=ti(e),ni(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,su=t,t=n?9270:1024;su!==null;){if(e=su,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Xl(r[a]);if(e.alternate===null&&e.flags&2)n&&Bl(e),pu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Xl(r),pu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Bl(e),pu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,su=r):(n&&Zl(e),pu(n))}}zl=null}function pu(e){for(;su!==null;){var t=su,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=xc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ti(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Di(a.default,a.update),a!==`none`&&Wl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,su=r;break}su=t.return}}function mu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Pu(e,n),r&4&&bl(5,n);break;case 1:if(Pu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=xc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Sl(n),r&512&&wl(n,n.return);break;case 3:if(Pu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{wo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Ll(n);case 26:case 5:Pu(e,n),t===null&&r&4&&jl(n),r&512&&wl(n,n.return);break;case 12:Pu(e,n);break;case 31:Pu(e,n),r&4&&Cu(e,n);break;case 13:Pu(e,n),r&4&&wu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ru,!r){var a=t!==null&&t.memoizedState!==null||K;t=ru,i=K,ru=r,(K=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Iu(e,n,r)):Pu(e,n),ru=t,K=i}break;case 30:Pu(e,n),r&512&&wl(n,n.return);break;case 7:r&512&&wl(n,n.return);default:Pu(e,n)}}function hu(e,t){for(e=e.child;e!==null;)gu(e,t),e=e.sibling}function gu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}_u(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,A=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&hu(e,t);break;default:hu(e,t)}}function _u(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:gu(n,r);break a;case 22:n.memoizedState===null&&_u(n,r);break a;default:_u(n,r)}}e=e.sibling}}function vu(e){var t=e.alternate;t!==null&&(e.alternate=null,vu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Bt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var yu=null,bu=!1;function xu(e,t,n){for(n=n.child;n!==null;)Su(e,t,n),n=n.sibling}function Su(e,t,n){if(at&&typeof at.onCommitFiberUnmount==`function`)try{at.onCommitFiberUnmount(it,n)}catch{}switch(n.tag){case 26:K||Tl(n,t),xu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!K&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:K||Tl(n,t),Ol(n);var r=yu,i=bu;Sp(n.type)&&(yu=n.stateNode,bu=!1),xu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),yu=r,bu=i;break;case 5:K||Tl(n,t),Ol(n);case 6:if(n.tag===6&&Ol(n),r=yu,i=bu,yu=null,xu(e,t,n),yu=r,bu=i,yu!==null){if(bu)try{(yu.nodeType===9?yu.body:yu.nodeName===`HTML`?yu.ownerDocument.body:yu).removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}else try{yu.removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}}break;case 18:yu!==null&&(bu?(e=yu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(yu,n.stateNode));break;case 4:r=yu,i=bu,yu=n.stateNode.containerInfo,bu=!0,xu(e,t,n),yu=r,bu=i;break;case 0:case 11:case 14:case 15:xl(2,n,t),K||xl(4,n,t),xu(e,t,n);break;case 1:K||(Tl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Cl(n,t,r)),xu(e,t,n);break;case 21:xu(e,t,n);break;case 22:K=(r=K)||n.memoizedState!==null,xu(e,t,n),K=r;break;case 30:Tl(n,t),xu(e,t,n);break;case 7:K||Tl(n,t),xu(e,t,n);break;default:xu(e,t,n)}}function Cu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Tu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new ou),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new ou),t;default:throw Error(i(435,e.tag))}}function Eu(e,t){var n=Tu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Du(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){yu=l.stateNode,bu=!1;break a}break;case 5:yu=l.stateNode,bu=!1;break a;case 3:case 4:yu=l.stateNode.containerInfo,bu=!0;break a}l=l.return}if(yu===null)throw Error(i(160));Su(s,c,o),yu=null,bu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ku(t,e,n),t=t.sibling}var Ou=null;function ku(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Du(t,e,n),Au(e),a&4&&(xl(3,e,e.return),bl(3,e),xl(5,e,e.return));break;case 1:Du(t,e,n),Au(e),a&512&&(K||r===null||Tl(r,r.return)),a&64&&ru&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Ou,Du(t,e,n),Au(e),a&512&&(K||r===null||Tl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ru)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Rt]||r[jt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[jt]=e,Gt(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[jt]=e,Gt(r),t=r}e.stateNode=t}}else ru||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Ml(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||K||t.parentNode.removeChild(t)):a.count--,n===null?ru||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Du(t,e,n),Au(e),a&512&&(K||r===null||Tl(r,r.return)),r!==null&&a&4&&Ml(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=iu,iu=!1,Du(t,e,n),iu=o,Au(e),a&512&&(K||r===null||Tl(r,r.return)),e.flags&32){t=e.stateNode;try{yn(t,``),A=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Ml(e,t,r===null?t:r.memoizedProps)),a&1024&&(au=!0);break;case 6:if(Du(t,e,n),Au(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,A=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(A=!1,Wm=null,o=Ou,Ou=bm(t.containerInfo),Du(t,e,n),Ou=o,Au(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}au&&(au=!1,ju(e)),A=!1;break;case 4:a=iu,iu=ru,r=tn(),o=Ou,Ou=bm(e.stateNode.containerInfo),Du(t,e,n),Au(e),Ou=o,A&&lu&&(uu=!0),A=r,iu=a;break;case 12:Du(t,e,n),Au(e);break;case 31:Du(t,e,n),Au(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 13:Du(t,e,n),Au(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=Ye()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=ru,l=K,u=iu;ru=c||o,iu=u||o,K=l||s,Du(t,e,n),K=l,iu=u,ru=c,Au(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||ru||K||(t=s||K,n=ru,r=K,ru=o||ru,K=t,Fu(e,2),ru=n,K=r),!o&&iu||hu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Eu(e,n))));break;case 19:Du(t,e,n),Au(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 30:a&512&&(K||r===null||Tl(r,r.return)),a=tn(),o=lu,s=(n&335544064)===n,c=e.memoizedProps,lu=s&&Di(c.default,c.update)!==`none`,Du(t,e,n),Au(e),s&&r!==null&&A&&(e.flags|=4),lu=o,A=a;break;case 21:break;case 7:a&512&&(K||r===null||Tl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Du(t,e,n),Au(e)}}function Au(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Nl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Al(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(kl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Il(e,Pl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(yn(l,``),n.flags&=-33),Il(e,Pl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Fl(e,Pl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ju(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ju(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Mu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Nu(t,e),t=t.sibling;else nu(t,!1)}function Nu(e,t){var n=e.alternate;if(n===null)Jl(e,!1);else switch(e.tag){case 3:if(du=cu=!1,Hl(),Mu(t,e),!cu&&!uu){if(e=Vl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),du=!0}Vl=null;break;case 5:Mu(t,e);break;case 4:r=cu,cu=!1,Mu(t,e),cu&&(uu=!0),cu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Mu(t,e):Jl(e,!1));break;case 30:r=cu,i=Hl(),cu=!1,Mu(t,e),cu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ti(a,o),o=Ti(n.memoizedProps,o);var s=Di(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Ul=0,t=tu(e,n,t,o,s,a,!0),Ul!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Vl=i):i!==null&&(i.push.apply(i,Vl),Vl=i),cu=e.flags&32?!0:r;break;default:Mu(t,e)}}function Pu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)mu(e,t.alternate,t),t=t.sibling}function Fu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:xl(4,n,n.return),Fu(n,r);break;case 1:Tl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Cl(n,n.return,i),Fu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Tl(n,n.return),n.tag!==5&&n.tag!==27||Ol(n),Fu(n,r);break;case 6:Ol(n);break;case 26:Tl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||K||i.parentNode.removeChild(i),Fu(n,r);break;case 22:n.memoizedState===null&&Fu(n,r);break;case 30:Tl(n,n.return),Fu(n,r);break;case 7:Tl(n,n.return);default:Fu(n,r)}e=e.sibling}}function Iu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Iu(i,a,n),bl(4,a);break;case 1:if(Iu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Co(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Sl(a),wl(a,a.return);break;case 27:n&2&&Ll(a);case 5:a.tag!==5&&a.tag!==27||Dl(a),Iu(i,a,n),s&&r===null&&o&4&&jl(a),wl(a,a.return);break;case 6:Dl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ru||Km(bm(c.ownerDocument),a.type,c),Iu(i,a,n),s&&r===null&&o&4&&jl(a),wl(a,a.return);break;case 12:Iu(i,a,n);break;case 31:Iu(i,a,n),s&&o&4&&Cu(i,a);break;case 13:Iu(i,a,n),s&&o&4&&wu(i,a);break;case 22:a.memoizedState===null&&Iu(i,a,n),wl(a,a.return);break;case 30:Iu(i,a,n),wl(a,a.return);break;case 7:wl(a,a.return);default:Iu(i,a,n)}t=t.sibling}}function Lu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&La(n))}function Ru(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&La(e))}function zu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Bu(e,t,n,r),t=t.sibling;else i&&eu(t)}function Bu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&$l(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:zu(e,t,n,r),a&2048&&bl(9,t);break;case 1:zu(e,t,n,r);break;case 3:zu(e,t,n,r),i&&du&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&La(a)));break;case 12:if(a&2048){zu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else zu(e,t,n,r);break;case 31:zu(e,t,n,r);break;case 13:zu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&$l(t),o._visibility&2?zu(e,t,n,r):(o._visibility|=2,Vu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&$l(s),o._visibility&2?zu(e,t,n,r):Hu(e,t)),a&2048&&Lu(s,t);break;case 24:zu(e,t,n,r),a&2048&&Ru(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Kl(a.child,!0),Kl(t.child,!0))),zu(e,t,n,r);break;default:zu(e,t,n,r)}}function Vu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Vu(a,o,s,c,i),bl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Vu(a,o,s,c,i)):u._visibility&2?Vu(a,o,s,c,i):Hu(a,o),i&&l&2048&&Lu(o.alternate,o);break;case 24:Vu(a,o,s,c,i),i&&l&2048&&Ru(o.alternate,o);break;default:Vu(a,o,s,c,i)}t=t.sibling}}function Hu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Hu(n,r),i&2048&&Lu(r.alternate,r);break;case 24:Hu(n,r),i&2048&&Ru(r.alternate,r);break;default:Hu(n,r)}t=t.sibling}}var Uu=8192;function Wu(e,t,n){if(e.subtreeFlags&Uu)for(e=e.child;e!==null;)Gu(e,t,n),e=e.sibling}function Gu(e,t,n){switch(e.tag){case 26:Wu(e,t,n),e.flags&Uu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Ou,e.memoizedState,e.memoizedProps));break;case 5:Wu(e,t,n),e.flags&Uu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Ou;Ou=bm(e.stateNode.containerInfo),Wu(e,t,n),Ou=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Uu,Uu=16777216,Wu(e,t,n),Uu=r):Wu(e,t,n));break;case 30:if((e.flags&Uu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,zl===null&&(zl=new Map),zl.set(r,i)}Wu(e,t,n);break;default:Wu(e,t,n)}}function Ku(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];su=r,Xu(r,e)}Ku(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ju(e),e=e.sibling}function Ju(e){switch(e.tag){case 0:case 11:case 15:qu(e),e.flags&2048&&xl(9,e,e.return);break;case 3:qu(e);break;case 12:qu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Yu(e)):qu(e);break;default:qu(e)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];su=r,Xu(r,e)}Ku(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:xl(8,t,t.return),Yu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Yu(t));break;default:Yu(t)}e=e.sibling}}function Xu(e,t){for(;su!==null;){var n=su;switch(n.tag){case 0:case 11:case 15:xl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:La(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,su=r;else a:for(n=e;su!==null;){r=su;var i=r.sibling,a=r.return;if(vu(r),r===n){su=null;break a}if(i!==null){i.return=a,su=i;break a}su=a}}}var Zu={getCacheForType:function(e){var t=ja(Fa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ja(Fa).controller.signal}},Qu=typeof WeakMap==`function`?WeakMap:Map,q=0,$u=null,J=null,Y=0,X=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return q&2&&Y!==0?Y&-Y:D.T===null?Ot():Pf()}function Md(){if(ld===0){if(!(Y&536870912)||N){var e=ft;ft<<=1,!(ft&3932160)&&(ft=262144),ld=e}else ld=536870912}return e=Ao.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ti(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===$u&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,Y,ld,!1)),xt(e,n),q&2&&e===$u||(e===$u&&(!(q&2)&&(sd|=n),ad===4&&Rd(e,Y,ld,!1)),Ef(e))}function Fd(e,t,n){if(q&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||gt(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=o,sd|=o,a=4;break a}o=fd,fd=a,o!==null&&(fd===null?fd=o:fd.push.apply(fd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break a;case 2:fd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=md+300-Ye(),10<a)){if(Rd(r,t,ld,!td),ht(r,0,!0)!==0)break a;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,o,`Throttled`,-0,0),a);break a}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Dn},zl=null,Gu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-Ye():(a&4194048)===a?hd-Ye():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Yr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=_t(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-st(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Ct(e,n,t)}function zd(){return q&6?!0:(Df(0,!1),!1)}function Bd(){if(J!==null){if(X===0)var e=J.return;else e=J,wa=Ca=null,is(e),io=null,ao=0,e=J;for(;e!==null;)yl(e.alternate,e),e=e.return;J=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),$u=e,J=n=Hi(e.current,null),Y=t,X=0,ed=null,td=!1,nd=gt(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=_t(e,t),Mi(),n}function Hd(e,t){H=null,D.H=pc,t===Xa||t===Qa?(t=no(),X=3):t===Za?(t=no(),X=4):X=t===jc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,J===null&&(ad=1,Tc(e,Xi(t,e.current)))}function Ud(){var e=Ao.current;return e===null?!0:(Y&4194048)===Y?jo===null:(Y&62914560)===Y||Y&536870912?e===jo:!1}function Wd(){var e=D.H;return D.H=pc,e===null?pc:e}function Gd(){var e=D.A;return D.A=Zu,e}function Kd(){ad=4,td||(Y&4194048)!==Y&&Ao.current!==null||(nd=!0),!(od&134217727)&&!(sd&134217727)||$u===null||Rd($u,Y,ld,!1)}function qd(e,t,n){var r=q;q|=2;var i=Wd(),a=Gd();($u!==e||Y!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;a:do try{if(X!==0&&J!==null){var s=J,c=ed;switch(X){case 8:Bd(),o=6;break a;case 3:case 2:case 9:case 6:Ao.current===null&&(t=!0);var l=X;if(X=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break a}break;default:l=X,X=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,wa=Ca=null,q=r,D.H=i,D.A=a,J===null&&($u=null,Y=0,Mi()),o}function Jd(){for(;J!==null;)Zd(J)}function Yd(e,t){var n=q;q|=2;var r=Wd(),a=Gd();$u!==e||Y!==t?(_d=null,gd=Ye()+500,Vd(e,t)):nd=gt(e,t);a:do try{if(X!==0&&J!==null){t=J;var o=ed;b:switch(X){case 1:X=0,ed=null,$d(e,t,o,1);break;case 2:case 9:if(B(o)){X=0,ed=null,Qd(t);break}t=function(){X!==2&&X!==9||$u!==e||(X=7),Ef(e)},o.then(t,t);break a;case 3:X=7;break a;case 4:X=5;break a;case 7:B(o)?(X=0,ed=null,Qd(t)):(X=0,ed=null,$d(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Ym(s):c.stateNode.complete){X=0,ed=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,ef(u))}break b}}X=0,ed=null,$d(e,t,o,5);break;case 6:X=0,ed=null,$d(e,t,o,6);break;case 8:Bd(),ad=6;break a;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return wa=Ca=null,D.H=r,D.A=a,q=n,J===null?($u=null,Y=0,Mi(),ad):0}function Xd(){for(;J!==null&&!qe();)Zd(J)}function Zd(e){var t=dl(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Gc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=Gc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:is(t);var r=t;r===da&&(N?(_a(r),r.tag===5&&r.stateNode!=null&&(M=r.stateNode)):(_a(r),N=!0));default:yl(n,t),t=J=Ui(t,id),t=dl(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function $d(e,t,n,r){wa=Ca=null,is(t),io=null,ao=0;var i=t.return;try{if(Ac(e,i,t,n,Y)){ad=1,Tc(e,Xi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;ad=1,Tc(e,Xi(n,e.current)),J=null;return}t.flags&32768?(N||r===1?e=!0:nd||Y&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=Ao.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=_l(t.alternate,t,id);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=vl(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);ad=6,J=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(q&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===$u&&(J=$u=null,Y=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=ji,St(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ba(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf($e,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Rl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=D.T,D.T=null,i=O.p,O.p=2,a=q,q|=4;try{fu(e,t,n)}finally{q=a,O.p=i,D.T=r}}yd=1,Rl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){if(yd!==0){var t=bd.onRecoverableError;t(e,{componentStack:null})}}function of(){yd===3&&(yd=0,Nu(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=D.T,D.T=null;var i=O.p;O.p=2;var a=q;q|=4;try{lu=uu=!1,ku(t,e,n),n=cp;var o=ti(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ei(s.ownerDocument.documentElement,s)){if(c!==null&&ni(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=$r(s,h),v=$r(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{q=a,O.p=i,D.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=q;q|=4;try{mu(e,t.alternate,t)}finally{q=i,O.p=r,D.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,Je();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),Dt(r),n=n.stateNode,at&&typeof at.onCommitFiberRoot==`function`)try{at.onCommitFiberRoot(it,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=D.T,a=O.p,O.p=2,D.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{D.T=n,O.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,La(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Dt(Sd),r=D.T,a=O.p;try{O.p=32>n?32:n,D.T=null,n=wd,wd=null;var o=bd,s=Sd;if(yd=0,xd=bd=null,Sd=0,q&6)throw Error(i(331));var c=q;if(q|=4,Ju(o.current),Bu(o,o.current,s,n),q=c,Df(0,!1),at&&typeof at.onPostCommitFiberRoot==`function`)try{at.onPostCommitFiberRoot(it,o)}catch{}return!0}finally{O.p=a,D.T=r,uf(e,t)}}function pf(e,t,n){t=Xi(n,t),t=Dc(e.stateNode,t,2),e=_o(e,t,2),e!==null&&(xt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Xi(n,e),n=Oc(2),r=_o(t,n,2),r!==null&&(kc(n,r,t,e),xt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Qu;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,$u===e&&(Y&n)===n&&(ad===4||ad===3&&(Y&62914560)===Y&&300>Ye()-md?q&2?cd|=n:Vd(e,0):cd|=n,ud===Y&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=yt()),e=Fi(e,t),e!==null&&(xt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ge(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-st(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Y,a=ht(r,r===$u?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||gt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ye(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-st(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=vt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=$u,n=Y,n=ht(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ke(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||gt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ke(r),Dt(n)){case 2:case 8:n=Qe;break;case 32:n=$e;break;case 268435456:n=tt;break;default:n=$e}return r=jf.bind(null,e),n=Ge(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ke(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=Y;return r=ht(e,e===$u?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ye()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){q&6?Ge(Ze,Of):kf()})}function Pf(){if(Tf===0){var e=R;e===0&&(e=dt,dt<<=1,!(dt&261888)&&(dt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:En(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Mt]||null).action),o=r.submitter;o&&(t=(t=o[Mt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new qn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);$s(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),$s(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Si.length;Lf++){var Rf=Si[Lf];Ci(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ci(mi,`onAnimationEnd`),Ci(hi,`onAnimationIteration`),Ci(gi,`onAnimationStart`),Ci(`dblclick`,`onDoubleClick`),Ci(`focusin`,`onFocus`),Ci(`focusout`,`onBlur`),Ci(_i,`onTransitionRun`),Ci(vi,`onTransitionStart`),Ci(yi,`onTransitionCancel`),Ci(bi,`onTransitionEnd`),Xt(`onMouseEnter`,[`mouseout`,`mouseover`]),Xt(`onMouseLeave`,[`mouseout`,`mouseover`]),Xt(`onPointerEnter`,[`pointerout`,`pointerover`]),Xt(`onPointerLeave`,[`pointerout`,`pointerover`]),Yt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Yt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Yt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Yt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Pt];n===void 0&&(n=t[Pt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,qt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Ln||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Vt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}Pn(function(){var r=a,i=kn(n),s=[];a:{var c=xi.get(e);if(c!==void 0){var l=qn,u=e;switch(e){case`keypress`:if(Un(n)===0)break a;case`keydown`:case`keyup`:l=dr;break;case`focusin`:u=`focus`,l=nr;break;case`focusout`:u=`blur`,l=nr;break;case`beforeblur`:case`afterblur`:l=nr;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=er;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=tr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=mr;break;case mi:case hi:case gi:l=rr;break;case bi:l=hr;break;case`scroll`:case`scrollend`:l=Yn;break;case`wheel`:l=gr;break;case`copy`:case`cut`:case`paste`:l=ir;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=fr;break;case`submit`:l=pr;break;case`toggle`:case`beforetoggle`:l=_r}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Fn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==On&&(u=n.relatedTarget||n.fromElement)&&(Vt(u)||u[Nt]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Vt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=er,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=fr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Ut(c),h=l==null?u:Ut(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Vt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?w(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}a:{if(c=r?Ut(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Lr;else if(jr(c)){if(Rr)_=qr;else{_=Gr;var v=Wr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Cn(r.elementType)&&(_=Lr):_=Kr;if(_&&=_(e,r)){Mr(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?Ut(r):window,e){case`focusin`:(jr(v)||v.contentEditable===`true`)&&(ii=v,ai=r,oi=null);break;case`focusout`:oi=ai=ii=null;break;case`mousedown`:si=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:si=!1,ci(s,n,i);break;case`selectionchange`:if(ri)break;case`keydown`:case`keyup`:ci(s,n,i)}var y;if(yr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else Dr?Tr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Sr&&n.locale!==`ko`&&(Dr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Dr&&(y=Hn()):(zn=i,Bn=`value`in zn?zn.value:zn.textContent,Dr=!0)),v=Jf(r,b),0<v.length&&(b=new ar(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Er(n),y!==null&&(b.data=y)))),(y=xr?Or(e,n):kr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new ar(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Fn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Fn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Fn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Fn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&yn(e,``+r);else return;break;case`className`:rn(e,`class`,r);break;case`tabIndex`:rn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:rn(e,n,r);break;case`style`:Sn(e,r,o);return;case`data`:if(t!==`object`){rn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Dn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=En(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),nn(e,`popover`,r);break;case`xlinkActuate`:an(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:an(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:an(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:an(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:an(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:an(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:nn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=wn.get(n)||n,nn(e,n,r);else return}A=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:Sn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)yn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Dn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Jt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Mt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}A=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):nn(e,n,r)}return}A=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}mn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&gn(e,!!r,n,!0):gn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}vn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Cn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(A=!0),o=m;break;case`name`:m!==f&&(A=!0),a=m;break;case`checked`:m!==f&&(A=!0),u=m;break;case`defaultChecked`:m!==f&&(A=!0),d=m;break;case`value`:m!==f&&(A=!0),s=m;break;case`defaultValue`:m!==f&&(A=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}pn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(A=!0),p=o;break;case`defaultValue`:o!==l&&(A=!0),c=o;break;case`multiple`:o!==l&&(A=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?gn(e,!!n,n?[]:``,!1):gn(e,!!n,t,!0)):gn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(A=!0),p=a;break;case`defaultValue`:a!==o&&(A=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}_n(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(A=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Cn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[jt]=r,n[Mt]=t,np(n,e,t),Gt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Rt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:T({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),m(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),m(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){m(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Vt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=w(n,a,C),t===null?t=!1:(m(t,!0,ee,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=w(r,a,C),t===null?t=!1:(m(t,!0,te,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];m(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Bt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Rt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Dn&&(e.onclick=null),Bt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Bt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=O.d;O.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ht(e);t!==null&&t.tag===5&&t.type===`form`?tc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=fn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Gt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+fn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+fn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+fn(n.imageSizes)+`"]`)):i+=`[href="`+fn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=T({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[zt]=!0,o.onload=o.onerror=function(){Kt(o)}),Gt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+fn(r)+`"][href="`+fn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=T({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Gt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Wt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=T({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Gt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=je.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Wt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Wt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Wt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+fn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[zt]){r.loading=1;return}}else t=e.createElement(`link`),t[zt]=!0,t.onload=t.onerror=Kt.bind(null,t),np(t,`link`,n),Gt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+fn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+fn(n.href)+`"]`);if(r)return t.instance=r,Gt(r),r;var a=T({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Gt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Gt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Gt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Gt(a),a):(r=n,(a=vm.get(o))&&(r=T({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Gt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Rt]||a[jt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Gt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Gt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ce,Provider:null,Consumer:null,_currentValue:we,_currentValue2:we,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bt(0),this.hiddenUpdates=bt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Bi(3,null,null,t),e.current=a,a.stateNode=e,t=Ia(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},mo(a),e}function uh(e){return e?(e=Ri,e):Ri}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=go(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=_o(e,r,t),n!==null&&(Pd(n,e,t),vo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Fi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Et(t);var n=Fi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=2,yh(e,t,n,r)}finally{O.p=a,D.T=i}}function vh(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=8,yh(e,t,n,r)}finally{O.p=a,D.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ht(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=mt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-st(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(q&6)&&(gd=Ye()+500,Df(0,!1))}}break;case 31:case 13:s=Fi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=kn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Vt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Xe()){case Ze:return 2;case Qe:return 8;case $e:case et:return 32;case tt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ht(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Vt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);On=r,n.target.dispatchEvent(r),On=null}else return t=Ht(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ht(n);a!==null&&(e.splice(t,3),t-=3,$s(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Mt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Mt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Nt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ot();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{it=Jh.inject(qh),at=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Sc,s=Cc,c=wc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Nt]=t.current,Wf(e),new Wh(t)}})),_=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=c(d(),1),y=_(),b=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,x=/^[\\/]{2}/;function S(e,t){return t+e.replace(/\\/g,`/`)}var ee=`popstate`;function te(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function C(e={}){function t(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=ae(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),re(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:ie(t))}function r(e,t){T(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)}return oe(t,n,r,e)}function w(e,t){if(e===!1||e==null)throw Error(t)}function T(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function ne(){return Math.random().toString(36).substring(2,10)}function E(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function re(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?ae(t):t,state:n,key:t&&t.key||r||ne(),mask:i}}function ie({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function ae(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function oe(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=te(e)?e:re(h.location,e,t);n&&n(r,e),l=u()+1;let d=E(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=te(e)?e:re(h.location,e,t);n&&n(r,e),l=u();let i=E(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return se(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(ee,d),c=e,()=>{i.removeEventListener(ee,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function se(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),w(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:ie(t);return i=i.replace(/ $/,`%20`),!n&&x.test(i)&&(i=r+i),new URL(i,r)}var ce=new URL(`http://localhost`);function le(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),ce)}catch{return ce}}function ue(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function de(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function fe(e){let t=e.replace(/[\t\n\r]/g,``),n=0;for(;t.charCodeAt(n)<=32;)n++;if(t=t.slice(n),!b.test(t))return;let r;try{r=new URL(e,ce)}catch{return}if(!de(e,r))throw Error(`External navigation is not allowed`)}function pe(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!ue(i,n),s=!ue(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!de(e,i)||!ue(i,a)))throw Error(`External navigation is not allowed`)}function me(e,t,n=`/`){return he(e,t,n,!1)}function he(e,t,n,r,i){let a=Me((typeof t==`string`?ae(t):t).pathname||`/`,n);if(a==null)return null;let o=i??ge(e),s=null,c=je(a);for(let e=0;s==null&&e<o.length;++e)s=De(o[e],c,r);return s}function ge(e){let t=_e(e);return ye(t),t}function _e(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;w(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Be([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(w(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),_e(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:Te(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=Ae(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of ve(e.path))a(e,t,!0,n)}),t}function ve(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=ve(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function ye(e){e.sort((e,t)=>e.score===t.score?Ee(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var be=/^:[\w-]+$/,xe=3,Se=2,Ce=1,D=10,O=-2,we=e=>e===`*`;function Te(e,t){let n=e.split(`/`),r=n.length;return n.some(we)&&(r+=O),t&&(r+=Se),n.filter(e=>!we(e)).reduce((e,t)=>e+(be.test(t)?xe:t===``?Ce:D),r)}function Ee(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function De(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?ke(u,l,s.matcher,s.compiledParams):k(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=k({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Be([a,d.pathname]),pathnameBase:He(Be([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Be([a,d.pathnameBase]))}return o}var Oe=12;function k(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let{path:n}=e,r=0;for(let e=n.indexOf(`?`);e!==-1;e=n.indexOf(`?`,e+1))if(++r>Oe)throw Error(`Path pattern ${JSON.stringify(n)} exceeds the limit of ${Oe} optional segments.`);let[i,a]=Ae(n,e.caseSensitive,e.end);return ke(e,t,i,a)}function ke(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=Ve(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=Ve(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Ae(e,t=!1,n=!0){T(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function je(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return T(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Me(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Ne(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ae(e):e,a;return n?(n=ze(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?Pe(n.substring(1),`/`):Pe(n,t)):a=t,{pathname:a,search:Ue(r),hash:We(i)}}function Pe(e,t){let n=Ve(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Fe(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ie(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Le(e){let t=Ie(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Re(e,t,n,r=!1){let i;typeof e==`string`?i=ae(e):(i={...e},w(!i.pathname||!i.pathname.includes(`?`),Fe(`?`,`pathname`,`search`,i)),w(!i.pathname||!i.pathname.includes(`#`),Fe(`#`,`pathname`,`hash`,i)),w(!i.search||!i.search.includes(`#`),Fe(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ne(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var ze=e=>e.replace(/[\\/]{2,}/g,`/`),Be=e=>ze(e.join(`/`));function Ve(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var He=e=>Ve(e).replace(/^\/*/,`/`),Ue=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,We=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Ge=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Ke(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function qe(e){return Be(e.map(e=>e.route.path).filter(Boolean))||`/`}var Je=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ye(e,t){let n=e;if(typeof n!=`string`||!b.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Je)try{let e=new URL(window.location.href),r=x.test(n)?new URL(S(n,e.protocol)):new URL(n),a=Me(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{T(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Xe=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Xe);var Ze=[`GET`,...Xe];new Set(Ze);var Qe=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function $e(e){try{return Qe.includes(new URL(e).protocol)}catch{return!1}}var et=v.createContext(null);et.displayName=`DataRouter`;var tt=v.createContext(null);tt.displayName=`DataRouterState`;var nt=v.createContext(!1);function rt(){return v.useContext(nt)}var it=v.createContext({isTransitioning:!1});it.displayName=`ViewTransition`;var at=v.createContext(new Map);at.displayName=`Fetchers`;var ot=v.createContext(null);ot.displayName=`Await`;var st=v.createContext(null);st.displayName=`Navigation`;var ct=v.createContext(null);ct.displayName=`Location`;var lt=v.createContext({outlet:null,matches:[],isDataRoute:!1});lt.displayName=`Route`;var ut=v.createContext(null);ut.displayName=`RouteError`;var dt=`REACT_ROUTER_ERROR`,ft=`REDIRECT`,pt=`ROUTE_ERROR_RESPONSE`;function mt(e){if(e.startsWith(`${dt}:${ft}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function ht(e){if(e.startsWith(`${dt}:${pt}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Ge(t.status,t.statusText,t.data)}catch{}}function gt(e,{relative:t}={}){w(_t(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=v.useContext(st),{hash:i,pathname:a,search:o}=Tt(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Be([n,a])),r.createHref({pathname:s,search:o,hash:i})}function _t(){return v.useContext(ct)!=null}function vt(){return w(_t(),`useLocation() may be used only in the context of a <Router> component.`),v.useContext(ct).location}var yt=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function bt(e){v.useContext(st).static||v.useLayoutEffect(e)}function xt(){let{isDataRoute:e}=v.useContext(lt);return e?Ht():St()}function St(){w(_t(),`useNavigate() may be used only in the context of a <Router> component.`);let e=v.useContext(et),{basename:t,navigator:n}=v.useContext(st),{matches:r}=v.useContext(lt),{pathname:i}=vt(),a=JSON.stringify(Le(r)),o=v.useRef(!1);return bt(()=>{o.current=!0}),v.useCallback((r,s={})=>{if(T(o.current,yt),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Re(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Be([t,c.pathname])),pe(typeof r==`string`?r:ie(r),n.createHref(c),le(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}var Ct=v.createContext(null);function wt(e){let t=v.useContext(lt).outlet;return v.useMemo(()=>t&&v.createElement(Ct.Provider,{value:e},t),[t,e])}function Tt(e,{relative:t}={}){let{matches:n}=v.useContext(lt),{pathname:r}=vt(),i=JSON.stringify(Le(n));return v.useMemo(()=>Re(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function Et(e,t){return Dt(e,t)}function Dt(e,t,n){w(_t(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=v.useContext(st),{matches:i}=v.useContext(lt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Wt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=vt(),d;if(t){let e=typeof t==`string`?ae(t):t;w(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):me(e,{pathname:p});T(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),T(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Pt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Be([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Be([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?v.createElement(ct.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function Ot(){let e=Vt(),t=Ke(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=v.createElement(v.Fragment,null,v.createElement(`p`,null,`💿 Hey developer 👋`),v.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,v.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,v.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),v.createElement(v.Fragment,null,v.createElement(`h2`,null,`Unexpected Application Error!`),v.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?v.createElement(`pre`,{style:i},n):null,o)}var kt=v.createElement(Ot,null),At=class extends v.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=ht(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:v.createElement(lt.Provider,{value:this.props.routeContext},v.createElement(ut.Provider,{value:e,children:this.props.component}));return this.context?v.createElement(Mt,{error:e},t):t}};At.contextType=nt;var jt=new WeakMap;function Mt({children:e,error:t}){let{basename:n,navigator:r}=v.useContext(st);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=mt(t.digest);if(e){let i=jt.get(t);if(i)throw i;let a=Ye(e.location,n),o=a.absoluteURL||a.to;if(pe(e.location,o,le(r),`allow-explicit`),$e(o))throw Error(`Invalid redirect location`);if(Je&&!jt.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw jt.set(t,n),n}}return v.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function Nt({routeContext:e,match:t,children:n}){let r=v.useContext(et);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),v.createElement(lt.Provider,{value:e},n)}function Pt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);w(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:qe(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||kt,o&&(s<0&&c===0?(Wt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?v.createElement(n.route.Component,null):n.route.element?n.route.element:e,v.createElement(Nt,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?v.createElement(At,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Ft(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function It(e){let t=v.useContext(et);return w(t,Ft(e)),t}function Lt(e){let t=v.useContext(tt);return w(t,Ft(e)),t}function Rt(e){let t=v.useContext(lt);return w(t,Ft(e)),t}function zt(e){let t=Rt(e),n=t.matches[t.matches.length-1];return w(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Bt(){return zt(`useRouteId`)}function Vt(){let e=v.useContext(ut),t=Lt(`useRouteError`),n=zt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Ht(){let{router:e}=It(`useNavigate`),t=zt(`useNavigate`),n=v.useRef(!1);return bt(()=>{n.current=!0}),v.useCallback(async(r,i={})=>{T(n.current,yt),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Ut={};function Wt(e,t,n){!t&&!Ut[e]&&(Ut[e]=!0,T(!1,n))}v.memo(Gt);function Gt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return Dt(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Kt(e){return wt(e.context)}function qt(e){w(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Jt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){w(!_t(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=v.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=ae(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=v.useMemo(()=>{let e=Me(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return T(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:v.createElement(st.Provider,{value:c},v.createElement(ct.Provider,{children:t,value:h}))}function Yt({children:e,location:t}){return Et(Xt(e),t)}v.Component;function Xt(e,t=[]){let n=[];return v.Children.forEach(e,(e,r)=>{if(!v.isValidElement(e))return;let i=[...t,r];if(e.type===v.Fragment){n.push.apply(n,Xt(e.props.children,i));return}w(e.type===qt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),w(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Xt(e.props.children,i)),n.push(a)}),n}var Zt=`get`,Qt=`application/x-www-form-urlencoded`;function $t(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function en(e){return $t(e)&&e.tagName.toLowerCase()===`button`}function A(e){return $t(e)&&e.tagName.toLowerCase()===`form`}function tn(e){return $t(e)&&e.tagName.toLowerCase()===`input`}function nn(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function rn(e,t){return e.button===0&&(!t||t===`_self`)&&!nn(e)}var an=null;function on(){if(an===null)try{new FormData(document.createElement(`form`),0),an=!1}catch{an=!0}return an}var sn=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function cn(e){return e!=null&&!sn.has(e)?(T(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Qt}"`),null):e}function ln(e,t){let n,r,i,a,o;if(A(e)){let o=e.getAttribute(`action`);r=o?Me(o,t):null,n=e.getAttribute(`method`)||Zt,i=cn(e.getAttribute(`enctype`))||Qt,a=new FormData(e)}else if(en(e)||tn(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Me(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Zt,i=cn(e.getAttribute(`formenctype`))||cn(o.getAttribute(`enctype`))||Qt,a=new FormData(o,e),!on()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if($t(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Zt,r=null,i=Qt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function un(e,t){if(e===!1||e==null)throw Error(t)}function dn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&Me(i.pathname,t)===`/`?`${Ve(t)}/_root.${r}`:`${Ve(i.pathname)}.${r}`,i}async function fn(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function pn(e){return e!=null&&typeof e.page==`string`}function mn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function hn(e,t,n){return bn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await fn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(mn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function gn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function _n(e,t,{includeHydrateFallback:n}={}){return vn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function vn(e){return[...new Set(e)]}function yn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function bn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!pn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(yn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function xn(){let e=v.useContext(et);return un(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function Sn(){let e=v.useContext(tt);return un(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var Cn=v.createContext(void 0);Cn.displayName=`FrameworkContext`;function wn(){let e=v.useContext(Cn);return un(e,`You must render this element inside a <HydratedRouter> element`),e}function Tn(e,t){let n=v.useContext(Cn),[r,i]=v.useState(!1),[a,o]=v.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=v.useRef(null);v.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),v.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:En(s,p),onBlur:En(c,m),onMouseEnter:En(l,p),onMouseLeave:En(u,m),onTouchStart:En(d,p)}]:[a,f,{}]:[!1,f,{}]}function En(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function Dn({page:e,...t}){let n=rt(),{nonce:r}=wn(),{router:i}=xn(),a=v.useMemo(()=>me(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?v.createElement(kn,{page:e,matches:a,...t}):v.createElement(An,{page:e,matches:a,...t})):null}function On(e){let{manifest:t,routeModules:n}=wn(),[r,i]=v.useState([]);return v.useEffect(()=>{let r=!1;return hn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function kn({page:e,matches:t,...n}){let r=vt(),{future:i}=wn(),{basename:a}=xn(),o=v.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=dn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return v.createElement(v.Fragment,null,o.map(e=>v.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function An({page:e,matches:t,...n}){let r=vt(),{future:i,manifest:a,routeModules:o}=wn(),{basename:s}=xn(),{loaderData:c,matches:l}=Sn(),u=v.useMemo(()=>gn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=v.useMemo(()=>gn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=v.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=dn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=v.useMemo(()=>_n(d,a),[d,a]),m=On(d);return v.createElement(v.Fragment,null,f.map(e=>v.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>v.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>v.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function jn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}v.Component;var Mn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Mn&&(window.__reactRouterVersion=`7.18.7`)}catch{}function Nn({basename:e,children:t,useTransitions:n,window:r}){let i=v.useRef();i.current??=C({window:r,v5Compat:!0});let a=i.current,[o,s]=v.useState({action:a.action,location:a.location}),c=v.useCallback(e=>{n===!1?s(e):v.startTransition(()=>s(e))},[n]);return v.useLayoutEffect(()=>a.listen(c),[a,c]),v.createElement(Jt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var Pn=v.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=v.useContext(st),y=typeof l==`string`&&b.test(l),x=Ye(l,h);l=x.to;let S=gt(l,{relative:r}),ee=vt(),te=null;if(o){let e=Re(o,[],ee.mask?ee.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Be([h,e.pathname])),te=g.createHref(e)}let[C,w,T]=Tn(n,p),ne=zn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_});function E(t){e&&e(t),t.defaultPrevented||ne(t)}let re=!(x.isExternal||i),ie=(re?te:void 0)||x.absoluteURL||S;fe(ie);let ae=v.createElement(`a`,{...p,...T,href:ie,onClick:re?E:e,ref:jn(m,w),target:c,"data-discover":!y&&t===`render`?`true`:void 0});return C&&!y?v.createElement(v.Fragment,null,ae,v.createElement(Dn,{page:S})):ae});Pn.displayName=`Link`;var Fn=v.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=Tt(a,{relative:c.relative}),d=vt(),f=v.useContext(tt),{navigator:p,basename:m}=v.useContext(st),h=f!=null&&Wn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=Me(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=_===g||!r&&_.startsWith(g)&&_.charAt(b)===`/`,S=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),ee={isActive:x,isPending:S,isTransitioning:h},te=x?e:void 0,C;C=typeof n==`function`?n(ee):[n,x?`active`:null,S?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let w=typeof i==`function`?i(ee):i;return v.createElement(Pn,{...c,"aria-current":te,className:C,ref:l,style:w,to:a,viewTransition:o},typeof s==`function`?s(ee):s)});Fn.displayName=`NavLink`;var In=v.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Zt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=v.useContext(st),g=Hn(),_=Un(s,{relative:l}),y=o.toLowerCase()===`get`?`get`:`post`,x=typeof s==`string`&&b.test(s);return v.createElement(`form`,{ref:m,method:y,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?v.startTransition(()=>p()):p()},...p,"data-discover":!x&&e===`render`?`true`:void 0})});In.displayName=`Form`;function Ln(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Rn(e){let t=v.useContext(et);return w(t,Ln(e)),t}function zn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=xt(),d=vt(),f=Tt(e,{relative:o});return v.useCallback(p=>{if(rn(p,t)){p.preventDefault();let t=n===void 0?ie(d)===ie(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?v.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Bn=0,Vn=()=>`__${String(++Bn)}__`;function Hn(){let{router:e}=Rn(`useSubmit`),{basename:t}=v.useContext(st),n=Bt(),r=e.fetch,i=e.navigate;return v.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=ln(e,t);if(a.navigate===!1){let e=a.fetcherKey||Vn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Un(e,{relative:t}={}){let{basename:n}=v.useContext(st),r=v.useContext(lt);w(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...Tt(e||`.`,{relative:t})},o=vt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Be([n,a.pathname]));let s=ie(a);return fe(s),s}function Wn(e,{relative:t}={}){let n=v.useContext(it);w(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Rn(`useViewTransitionState`),i=Tt(e,{relative:t});if(!n.isTransitioning)return!1;let a=Me(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Me(n.nextLocation.pathname,r)||n.nextLocation.pathname;return k(i.pathname,o)!=null||k(i.pathname,a)!=null}var Gn=`/national/assets/logo-BUgu-cTJ.png`,Kn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),j=o(((e,t)=>{t.exports=Kn()}))();function qn(){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`style`,{children:`
        * {
          box-sizing: border-box;
        }

        html, body, #root {
          width: 100%;
          min-height: 100%;
          margin: 0;
          padding: 0;
        }

        body {
          overflow-x: hidden;
        }

        .main-navbar {
          width: 100%;
          margin: 0;
          padding: 14px 4%;
          background: linear-gradient(
            120deg,
            #101a38,
            #172b55,
            #101a38
          );
          border-bottom: 4px solid #d6ad4d;
          direction: rtl;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
          transition: none !important;
        }

        .navbar-content {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 20px;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
        }

        .navbar-logo {
          width: 90px;
          height: 90px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
          transition: none !important;
        }

        .navbar-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
          transition: none !important;
          transform: none !important;
        }

        .navbar-info {
          text-align: right;
          min-width: 0;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
        }

        .navbar-info h1 {
          color: #f3cf72;
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 700;
          margin: 0 0 7px;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .navbar-info p {
          color: #ffffff;
          font-size: clamp(15px, 1.9vw, 21px);
          font-weight: 600;
          margin: 0;
          line-height: 1.5;
        }

        /* التابلت */
        @media (max-width: 900px) {
          .navbar-logo {
            width: 78px;
            height: 78px;
          }

          .navbar-info h1 {
            font-size: clamp(20px, 3.2vw, 28px);
          }
        }

        /* الموبايل */
        @media (max-width: 600px) {
          .main-navbar {
            padding: 12px 3%;
            border-bottom-width: 3px;
          }

          .navbar-content {
            gap: 12px;
          }

          .navbar-logo {
            width: 63px;
            height: 63px;
          }

          .navbar-info h1 {
            font-size: clamp(17px, 4.2vw, 24px);
            margin-bottom: 5px;
          }

          .navbar-info p {
            font-size: clamp(14px, 3.2vw, 18px);
          }
        }

        /* الشاشات الصغيرة جدًا */
        @media (max-width: 350px) {
          .navbar-content {
            gap: 8px;
          }

          .navbar-logo {
            width: 52px;
            height: 52px;
          }

          .navbar-info h1 {
            font-size: 15px;
          }

          .navbar-info p {
            font-size: 11px;
          }
        }
      `}),(0,j.jsx)(`nav`,{className:`main-navbar`,children:(0,j.jsxs)(`div`,{className:`navbar-content`,children:[(0,j.jsx)(`div`,{className:`navbar-logo`,children:(0,j.jsx)(`img`,{src:Gn,alt:`شعار الاتحاد`,loading:`eager`,decoding:`sync`,fetchPriority:`high`})}),(0,j.jsxs)(`div`,{className:`navbar-info`,children:[(0,j.jsx)(`h1`,{children:`الاتحاد الوطني للقيادات الشبابية`}),(0,j.jsx)(`p`,{children:`شباب.. قيادة.. مستقبل وطن`})]})]})})]})}function Jn(){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`style`,{children:`
        .main-footer,
        .main-footer *,
        .main-footer *::before,
        .main-footer *::after {
          box-sizing: border-box;
        }

        /* إظهار الفوتر فورًا */
        .main-footer {
          width: 100%;
          background: linear-gradient(
            120deg,
            #101a38,
            #172b55,
            #101a38
          );
          border-top: 3px solid #d6ad4d;
          padding: 32px 4% 16px;
          direction: rtl;
          font-family: Arial, sans-serif;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
          transition: none !important;
        }

        /* إلغاء أي ظهور تدريجي للعناصر */
        .main-footer * {
          animation: none !important;
          transition: none !important;
        }

        .main-footer .footer-container {
          width: 100%;
          max-width: 1200px;
          margin: auto;
        }

        .main-footer .footer-content {
          display: grid;
          grid-template-columns: 1.3fr 1fr 1fr;
          align-items: center;
          gap: 20px;
          padding-bottom: 25px;
        }

        /* اللوجو واسم الاتحاد */
        .main-footer .footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .main-footer .footer-logo {
          display: block;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          object-fit: contain;
          background: transparent;
          border-radius: 0;
          padding: 0;
          transform: translateY(4px);
          opacity: 1 !important;
          visibility: visible !important;
        }

        .main-footer .footer-brand-text {
          min-width: 0;
        }

        .main-footer .footer-brand-text h2 {
          color: #f3cf72;
          font-size: clamp(14px, 1.7vw, 21px);
          font-weight: 800;
          line-height: 1.5;
          margin: 0 0 5px;
          white-space: nowrap;
        }

        .main-footer .footer-brand-text p {
          color: #ffffff;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        /* أقسام الفوتر والفواصل */
        .main-footer .footer-section {
          min-width: 0;
          border-right: 1px solid rgba(255, 255, 255, 0.22);
          padding-right: 18px;
        }

        .main-footer .footer-section h3 {
          color: #f3cf72;
          font-size: 17px;
          font-weight: 800;
          margin: 0 0 10px;
        }

        .main-footer .footer-section p {
          color: #e0e5ef;
          font-size: 14px;
          line-height: 1.9;
          margin: 0;
        }

        /* حقوق النشر */
        .main-footer .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          padding-top: 16px;
          text-align: center;
        }

        .main-footer .footer-bottom p {
          color: #d8deeb;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* التابلت */
        @media (max-width: 900px) {
          .main-footer .footer-content {
            gap: 12px;
            grid-template-columns: 1.3fr 1fr 1fr;
          }

          .main-footer .footer-logo {
            width: 43px;
            height: 43px;
          }

          .main-footer .footer-brand {
            gap: 7px;
          }

          .main-footer .footer-brand-text h2 {
            font-size: clamp(12px, 1.8vw, 17px);
          }

          .main-footer .footer-brand-text p,
          .main-footer .footer-section p {
            font-size: 12px;
          }

          .main-footer .footer-section {
            padding-right: 12px;
          }

          .main-footer .footer-section h3 {
            font-size: 15px;
          }
        }

        /* الموبايل */
        @media (max-width: 600px) {
          .main-footer {
            padding: 24px 3% 14px;
          }

          .main-footer .footer-content {
            grid-template-columns: 1.32fr 1fr 1fr;
            align-items: start;
            gap: 7px;
            padding-bottom: 20px;
          }

          .main-footer .footer-brand {
            gap: 5px;
            align-items: flex-start;
          }

          .main-footer .footer-logo {
            width: 24px;
            height: 24px;
            margin-top: 2px;
            transform: none;
          }

          .main-footer .footer-brand-text h2 {
            font-size: clamp(12.5px, 3.3vw, 16px);
            line-height: 1.4;
            white-space: nowrap;
            margin-bottom: 4px;
          }

          .main-footer .footer-brand-text p {
            font-size: 11.5px;
            line-height: 1.55;
          }

          .main-footer .footer-section {
            padding-right: 7px;
            text-align: center;
          }

          .main-footer .footer-section h3 {
            font-size: 13.5px;
            margin-bottom: 6px;
            text-align: center;
          }

          .main-footer .footer-section p {
            font-size: 11.5px;
            line-height: 1.65;
            text-align: center;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 3;
            overflow: hidden;
          }

          .main-footer .footer-bottom {
            padding-top: 12px;
          }

          .main-footer .footer-bottom p {
            font-size: 12.5px;
          }
        }

        /* الشاشات الصغيرة جدًا */
        @media (max-width: 360px) {
          .main-footer .footer-content {
            gap: 5px;
          }

          .main-footer .footer-logo {
            width: 21px;
            height: 21px;
            margin-top: 2px;
            transform: none;
          }

          .main-footer .footer-brand {
            gap: 4px;
          }

          .main-footer .footer-brand-text h2 {
            font-size: 11.5px;
          }

          .main-footer .footer-brand-text p {
            font-size: 10.5px;
          }

          .main-footer .footer-section {
            padding-right: 5px;
          }

          .main-footer .footer-section h3 {
            font-size: 12.5px;
          }

          .main-footer .footer-section p {
            font-size: 10.5px;
            line-height: 1.6;
          }
        }
      `}),(0,j.jsx)(`footer`,{className:`main-footer`,children:(0,j.jsxs)(`div`,{className:`footer-container`,children:[(0,j.jsxs)(`div`,{className:`footer-content`,children:[(0,j.jsxs)(`div`,{className:`footer-brand`,children:[(0,j.jsx)(`img`,{src:Gn,alt:`شعار الاتحاد`,className:`footer-logo`,loading:`eager`,decoding:`sync`}),(0,j.jsxs)(`div`,{className:`footer-brand-text`,children:[(0,j.jsx)(`h2`,{children:`معًا نحو مستقبل أفضل`}),(0,j.jsx)(`p`,{children:`الاتحاد الوطني للقيادات الشبابية`})]})]}),(0,j.jsxs)(`div`,{className:`footer-section`,children:[(0,j.jsx)(`h3`,{children:`عن المنصة`}),(0,j.jsx)(`p`,{children:`منصة لإنشاء وتصميم ومشاركة الدعوات الرسمية.`})]}),(0,j.jsxs)(`div`,{className:`footer-section`,children:[(0,j.jsx)(`h3`,{children:`رسالتنا`}),(0,j.jsx)(`p`,{children:`دعم الشباب وتشجيع المبادرات والمشاركة المجتمعية.`})]})]}),(0,j.jsx)(`div`,{className:`footer-bottom`,children:(0,j.jsx)(`p`,{children:`© 2026 جميع الحقوق محفوظة`})})]})})]})}var Yn=[{id:1,title:`اليوم العالمي للأشخاص ذوي الإعاقة`,description:`نحو مجتمع شامل يضمن تكافؤ الفرص ويدعم قدرات الجميع دون تمييز.`,date:`3-12-2026`,image:`/national/assets/Disability3-YlwG9UJm.jpeg`,path:`/disability`},{id:2,title:`اليوم العالمي للتطوع`,description:`التطوع رسالة عطاء تصنع أثرًا إيجابيًا وتسهم في بناء المجتمع.`,date:`5-12-2026`,image:`/national/assets/Volunteer2-Cvdjz5wV.jpeg`,path:`/volunteer`},{id:3,title:`اليوم العالمي لمكافحة الفساد`,description:`النزاهة والشفافية أساس بناء الأوطان ومسؤولية الجميع.`,date:`9-12-2026`,image:`/national/assets/Corruption2-DdWFT8CT.jpeg`,path:`/corruption`},{id:4,title:`اليوم العالمي لحقوق الإنسان`,description:`حقوق الإنسان أساس الكرامة والحرية والمساواة، وحق أصيل لكل إنسان دون تمييز.`,date:`10-12-2026`,image:`/national/assets/HumanRights2-C2x6U5wr.jpeg`,path:`/humanrights`},{id:5,title:`المحاضرات واللقاءات التثقيفية`,description:`مساحة للمعرفة وتبادل الخبرات وتنمية الوعي والمهارات.`,date:`2026`,image:`/national/assets/lecture2-D-MBXq8-.jpeg`,path:`/lecture`},{id:6,title:`الاحتفال بالعام الجديد 2027`,description:`عام جديد يحمل الأمل والطموح، نحتفل فيه ببدايات جديدة ومستقبل أفضل لوطننا الغالي.`,date:`1-1-2027`,image:`/national/assets/NewYear20272-BkcDs9QT.jpeg`,path:`/newyear2027`}],Xn=()=>(0,j.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,j.jsx)(`rect`,{x:`3`,y:`5`,width:`18`,height:`16`,rx:`2`}),(0,j.jsx)(`path`,{d:`M16 3v4M8 3v4M3 10h18`})]}),Zn=()=>(0,j.jsx)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,j.jsx)(`path`,{d:`M7 17 17 7M7 7h10v10`})}),Qn=()=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`section`,{className:`hero-section`,dir:`rtl`,children:[(0,j.jsxs)(`div`,{className:`hero-decorations`,"aria-hidden":`true`,children:[(0,j.jsxs)(`div`,{className:`luxury-top`,children:[(0,j.jsx)(`div`,{className:`top-gold-wave`,children:(0,j.jsxs)(`svg`,{viewBox:`0 0 1440 230`,preserveAspectRatio:`none`,xmlns:`http://www.w3.org/2000/svg`,children:[(0,j.jsxs)(`defs`,{children:[(0,j.jsxs)(`linearGradient`,{id:`topGoldGradient`,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[(0,j.jsx)(`stop`,{offset:`0%`,stopColor:`#8e672e`}),(0,j.jsx)(`stop`,{offset:`35%`,stopColor:`#e5c789`}),(0,j.jsx)(`stop`,{offset:`60%`,stopColor:`#b58a46`}),(0,j.jsx)(`stop`,{offset:`100%`,stopColor:`#f0dba9`})]}),(0,j.jsxs)(`linearGradient`,{id:`topSoftGold`,x1:`0`,y1:`0`,x2:`1`,y2:`0`,children:[(0,j.jsx)(`stop`,{offset:`0%`,stopColor:`#c49a53`,stopOpacity:`0`}),(0,j.jsx)(`stop`,{offset:`50%`,stopColor:`#c49a53`,stopOpacity:`.7`}),(0,j.jsx)(`stop`,{offset:`100%`,stopColor:`#c49a53`,stopOpacity:`0`})]})]}),(0,j.jsx)(`path`,{d:`M0 0 H1440 V24 C1210 15 1120 105 900 88 C650 68 600 155 370 135 C190 120 115 165 0 190 Z`,fill:`url(#topGoldGradient)`,opacity:`.10`}),(0,j.jsx)(`path`,{d:`M0 190 C190 120 250 100 430 120 C650 145 730 55 930 75 C1150 98 1260 20 1440 35`,fill:`none`,stroke:`url(#topGoldGradient)`,strokeWidth:`2`}),(0,j.jsx)(`path`,{d:`M0 205 C180 140 260 122 430 140 C650 165 740 80 930 96 C1150 118 1270 45 1440 58`,fill:`none`,stroke:`url(#topSoftGold)`,strokeWidth:`1.2`}),(0,j.jsx)(`path`,{d:`M0 218 C190 155 280 140 445 158 C660 180 760 105 945 115 C1150 130 1290 70 1440 78`,fill:`none`,stroke:`#c49a53`,strokeWidth:`.7`,opacity:`.45`})]})}),(0,j.jsxs)(`div`,{className:`top-ornament ornament-right`,children:[(0,j.jsx)(`span`,{}),(0,j.jsx)(`span`,{}),(0,j.jsx)(`span`,{})]}),(0,j.jsxs)(`div`,{className:`top-ornament ornament-left`,children:[(0,j.jsx)(`span`,{}),(0,j.jsx)(`span`,{}),(0,j.jsx)(`span`,{})]}),(0,j.jsx)(`div`,{className:`top-gold-glow`})]}),(0,j.jsxs)(`div`,{className:`luxury-bottom`,children:[(0,j.jsx)(`div`,{className:`bottom-gold-wave`,children:(0,j.jsxs)(`svg`,{viewBox:`0 0 1440 200`,preserveAspectRatio:`none`,xmlns:`http://www.w3.org/2000/svg`,children:[(0,j.jsx)(`defs`,{children:(0,j.jsxs)(`linearGradient`,{id:`bottomGoldGradient`,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[(0,j.jsx)(`stop`,{offset:`0%`,stopColor:`#b58a46`}),(0,j.jsx)(`stop`,{offset:`45%`,stopColor:`#ead09a`}),(0,j.jsx)(`stop`,{offset:`100%`,stopColor:`#8e672e`})]})}),(0,j.jsx)(`path`,{d:`M0 200 V165 C180 150 280 65 480 90 C690 120 770 45 980 65 C1190 85 1290 20 1440 0 V200 Z`,fill:`url(#bottomGoldGradient)`,opacity:`.09`}),(0,j.jsx)(`path`,{d:`M0 165 C180 150 280 65 480 90 C690 120 770 45 980 65 C1190 85 1290 20 1440 0`,fill:`none`,stroke:`url(#bottomGoldGradient)`,strokeWidth:`2`}),(0,j.jsx)(`path`,{d:`M0 180 C190 165 290 85 480 110 C690 140 780 65 980 85 C1190 105 1300 40 1440 20`,fill:`none`,stroke:`#c49a53`,strokeWidth:`1`,opacity:`.65`}),(0,j.jsx)(`path`,{d:`M0 195 C190 180 300 105 490 130 C700 158 790 85 990 105 C1200 122 1310 60 1440 42`,fill:`none`,stroke:`#c49a53`,strokeWidth:`.7`,opacity:`.4`})]})}),(0,j.jsxs)(`div`,{className:`bottom-ornament`,children:[(0,j.jsx)(`span`,{}),(0,j.jsx)(`span`,{}),(0,j.jsx)(`span`,{})]}),(0,j.jsx)(`div`,{className:`bottom-gold-glow`})]})]}),(0,j.jsxs)(`div`,{className:`hero-container`,children:[(0,j.jsxs)(`div`,{className:`hero-heading`,children:[(0,j.jsx)(`h1`,{children:`منصتك لإنشاء الدعوات الرسمية`}),(0,j.jsx)(`p`,{className:`main-description`,children:`أنشئ دعوتك بسهولة، وحمّلها وشاركها`})]}),(0,j.jsx)(`div`,{className:`events-grid`,children:Yn.map(e=>(0,j.jsxs)(`article`,{className:`event-card`,children:[(0,j.jsx)(`img`,{className:`event-image`,src:e.image,alt:e.title,loading:`eager`,decoding:`sync`,fetchPriority:`high`}),(0,j.jsx)(`div`,{className:`event-overlay`}),(0,j.jsxs)(`div`,{className:`event-content`,children:[(0,j.jsx)(`h2`,{children:e.title}),(0,j.jsx)(`p`,{className:`event-description`,children:e.description}),(0,j.jsxs)(`div`,{className:`event-footer`,children:[(0,j.jsxs)(`div`,{className:`event-date`,children:[(0,j.jsx)(Xn,{}),(0,j.jsx)(`span`,{children:e.date})]}),(0,j.jsxs)(Pn,{to:e.path,className:`event-button`,children:[`إنشاء دعوة`,(0,j.jsx)(Zn,{})]})]})]})]},e.id))})]})]}),(0,j.jsx)(`style`,{children:`
        .hero-section,
        .hero-section *,
        .hero-section *::before,
        .hero-section *::after {
          box-sizing: border-box;
        }

        /* الخلفية الأساسية */
        .hero-section {
          width: 100%;
          padding: 40px 20px 75px;
          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(226, 204, 160, 0.13),
              transparent 38%
            ),
            #f5f4f0;
          position: relative;
          overflow: hidden;
          isolation: isolate;
          font-family: inherit;
        }

        .hero-section .hero-decorations {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }

        /* الزخرفة العلوية */
        .hero-section .luxury-top {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 210px;
          overflow: hidden;
        }

        .hero-section .top-gold-wave {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .hero-section .top-gold-wave svg {
          display: block;
          width: 100%;
          height: 100%;
        }

        .hero-section .top-ornament {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          width: 90px;
          height: 90px;
          opacity: .7;
        }

        .hero-section .ornament-right {
          top: 15px;
          right: 5%;
          transform: rotate(45deg);
        }

        .hero-section .ornament-left {
          top: 35px;
          left: 5%;
          transform: rotate(45deg);
          opacity: .45;
        }

        .hero-section .top-ornament span,
        .hero-section .bottom-ornament span {
          display: block;
          width: 12px;
          height: 12px;
          border: 1px solid #bd9654;
          transform: rotate(45deg);
        }

        .hero-section .top-ornament span:nth-child(2),
        .hero-section .bottom-ornament span:nth-child(2) {
          width: 20px;
          height: 20px;
          border-width: 1.5px;
        }

        .hero-section .top-gold-glow {
          position: absolute;
          width: 300px;
          height: 100px;
          top: -65px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(207, 172, 107, .17);
          filter: blur(55px);
          border-radius: 50%;
        }

        /* الزخرفة السفلية */
        .hero-section .luxury-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 170px;
          overflow: hidden;
        }

        .hero-section .bottom-gold-wave {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .hero-section .bottom-gold-wave svg {
          display: block;
          width: 100%;
          height: 100%;
        }

        .hero-section .bottom-ornament {
          position: absolute;
          bottom: 14px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          opacity: .65;
        }

        .hero-section .bottom-ornament span {
          display: block;
          width: 9px;
          height: 9px;
          border: 1px solid #bd9654;
          transform: rotate(45deg);
        }

        .hero-section .bottom-ornament span:nth-child(2) {
          width: 15px;
          height: 15px;
        }

        .hero-section .bottom-gold-glow {
          position: absolute;
          width: 320px;
          height: 90px;
          bottom: -60px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(207, 172, 107, .16);
          filter: blur(55px);
          border-radius: 50%;
        }

        /* المحتوى الرئيسي */
        .hero-section .hero-container {
          width: 100%;
          max-width: 1100px;
          margin: auto;
          position: relative;
          z-index: 1;
        }

        .hero-section .hero-heading {
          text-align: center;
          margin-bottom: 18px;
          padding: 0 10px;
        }

        .hero-section .hero-heading h1 {
          font-size: 40px;
          font-weight: 900;
          line-height: 1.3;
          margin: 0 0 -5px;
          letter-spacing: -.7px;
          color: #102b4e;
        }

        .hero-section .main-description {
          color: #102b4e;
          font-size: 23px;
          font-weight: 800;
          line-height: 1.5;
          margin: 0;
        }

        /* الكروت */
        .hero-section .events-grid {
          width: 100%;
          max-width: 1100px;
          margin: 35px auto 0;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          justify-items: center;
          position: relative;
          z-index: 2;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
        }

        .hero-section .event-card {
          width: 100%;
          max-width: 265px;
          height: 275px;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(190, 155, 91, 0.85);
          border-radius: 17px;
          background: #10233f;
          box-shadow: 0 8px 24px rgba(16, 35, 63, 0.10);
          isolation: isolate;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
          transition: none !important;
        }

        .hero-section .event-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: -2;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
          transition: none !important;
          transform: none !important;
        }

        .hero-section .event-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            to top,
            rgba(7, 20, 39, 0.98) 0%,
            rgba(10, 29, 52, 0.88) 38%,
            rgba(10, 29, 52, 0.28) 75%,
            rgba(10, 29, 52, 0.08) 100%
          );
        }

        .hero-section .event-content {
          position: absolute;
          bottom: 0;
          right: 0;
          left: 0;
          padding: 16px 14px;
          color: #fff;
        }

        .hero-section .event-content h2 {
          color: #e5c58a;
          font-size: 17px;
          font-weight: 800;
          line-height: 1.6;
          margin: 0 0 7px;
        }

        .hero-section .event-description {
          color: rgba(255, 255, 255, 0.88);
          font-size: 12px;
          font-weight: 400;
          line-height: 1.8;
          margin: 0 0 13px;
        }

        .hero-section .event-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          padding-top: 12px;
          border-top: 1px solid rgba(190, 155, 91, 0.35);
        }

        .hero-section .event-date {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #e5c58a;
          font-size: 11px;
          white-space: nowrap;
        }

        .hero-section .event-button {
          min-width: 100px;
          min-height: 37px;
          padding: 5px 7px;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 5px;
          color: #10233f;
          background: linear-gradient(135deg, #e9d19e, #c49a53);
          border-radius: 7px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 900;
          white-space: nowrap;
          flex-shrink: 0;

          transition: none !important;
          animation: none !important;
        }

        .hero-section .event-button svg {
          width: 17px;
          height: 17px;
          flex-shrink: 0;
        }

        .hero-section .event-button:hover {
          background: #f2dfb8;
          transform: none;
        }

        /* الشاشات المتوسطة واللابتوب الصغير */
        @media (min-width: 901px) and (max-width: 1150px) {
          .hero-section .events-grid {
            max-width: 1000px;
            gap: 12px;
          }

          .hero-section .event-card {
            max-width: 245px;
            height: 275px;
          }

          .hero-section .event-content {
            padding: 13px 10px;
          }

          .hero-section .event-content h2 {
            font-size: 16px;
          }

          .hero-section .event-description {
            font-size: 11.5px;
          }

          .hero-section .event-button {
            min-width: 94px;
            font-size: 12px;
          }
        }

        /* التابلت */
        @media (min-width: 651px) and (max-width: 900px) {
          .hero-section {
            padding: 35px 18px 65px;
          }

          .hero-section .hero-heading {
            margin-bottom: 16px;
          }

          .hero-section .hero-heading h1 {
            font-size: 35px;
            line-height: 1.3;
          }

          .hero-section .main-description {
            font-size: 21px;
            line-height: 1.5;
          }

          .hero-section .events-grid {
            max-width: 620px;
            margin-top: 33px;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .hero-section .event-card {
            max-width: 290px;
            height: 260px;
            border-radius: 14px;
          }

          .hero-section .event-content {
            padding: 13px;
          }

          .hero-section .event-content h2 {
            font-size: 16px;
          }

          .hero-section .event-description {
            font-size: 12px;
          }

          .hero-section .event-button {
            min-width: 95px;
            min-height: 37px;
            font-size: 13px;
            padding: 5px 7px;
            gap: 5px;
          }

          .hero-section .event-button svg {
            width: 17px;
            height: 17px;
          }

          .hero-section .event-date {
            font-size: 11px;
          }

          .hero-section .luxury-top {
            height: 175px;
          }

          .hero-section .luxury-bottom {
            height: 140px;
          }
        }

        /* الموبايل */
        @media (max-width: 650px) {
          .hero-section {
            padding: 30px 12px 55px;
          }

          .hero-section .hero-heading {
            margin-bottom: 15px;
          }

          .hero-section .hero-heading h1 {
            font-size: 29px;
            line-height: 1.3;
            margin-bottom: -4px;
          }

          .hero-section .main-description {
            font-size: 19px;
            line-height: 1.5;
            margin-top: 6px;
          }

          .hero-section .events-grid {
            max-width: 420px;
            margin-top: 33px;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 13px 9px;
            justify-items: center;
          }

          .hero-section .event-card {
            width: calc(96% + 2px);
            max-width: 100%;
            height: 245px;
            border-radius: 13px;
            border-width: 1px;
          }

          .hero-section .event-content {
            padding: 12px 9px;
          }

          .hero-section .event-content h2 {
            color: #fff6e0;
            font-size: 15px;
            line-height: 1.6;
            margin-bottom: 5px;
          }

          .hero-section .event-description {
            font-size: 11.5px;
            line-height: 1.7;
            margin-bottom: 10px;
          }

          .hero-section .event-footer {
            padding-top: 9px;
            gap: 5px;
          }

          .hero-section .event-date {
            font-size: 10.5px;
            gap: 4px;
          }

          .hero-section .event-date svg {
            width: 13px;
            height: 13px;
          }

          .hero-section .event-button {
            min-width: 88px;
            min-height: 34px;
            padding: 4px 6px;
            font-size: 13.5px;
            gap: 4px;
          }

          .hero-section .event-button svg {
            width: 16px;
            height: 16px;
          }

          .hero-section .luxury-top {
            height: 125px;
          }

          .hero-section .luxury-bottom {
            height: 105px;
          }

          .hero-section .top-ornament {
            transform: scale(.65) rotate(45deg);
          }

          .hero-section .ornament-right {
            right: -12px;
            top: 0;
          }

          .hero-section .ornament-left {
            left: -12px;
            top: 15px;
          }

          .hero-section .bottom-ornament {
            bottom: 8px;
            transform: translateX(-50%) scale(.75);
          }

          .hero-section .top-gold-glow,
          .hero-section .bottom-gold-glow {
            opacity: .65;
          }
        }

        /* الشاشات الصغيرة جدًا */
        @media (max-width: 370px) {
          .hero-section .hero-heading h1 {
            font-size: 25px;
          }

          .hero-section .main-description {
            font-size: 17px;
            margin-top: 5px;
          }

          .hero-section .events-grid {
            gap: 11px 8px;
          }

          .hero-section .event-card {
            width: calc(96% + 2px);
            height: 235px;
          }

          .hero-section .event-content {
            padding: 10px 8px;
          }

          .hero-section .event-content h2 {
            color: #fff6e0;
            font-size: 14px;
          }

          .hero-section .event-description {
            font-size: 10.5px;
          }

          .hero-section .event-button {
            min-width: 82px;
            min-height: 34px;
            font-size: 12.5px;
            padding: 4px;
            gap: 3px;
          }

          .hero-section .event-button svg {
            width: 15px;
            height: 15px;
          }
        }

        /* منع أي ظهور تدريجي */
        .hero-section .events-grid,
        .hero-section .event-card,
        .hero-section .event-image,
        .hero-section .event-content,
        .hero-section .event-content h2,
        .hero-section .event-description,
        .hero-section .event-footer,
        .hero-section .event-date,
        .hero-section .event-button {
          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
        }

        .hero-section .event-card:hover {
          transform: none !important;
        }

        .hero-section .event-card:hover .event-image {
          transform: none !important;
        }

        .hero-section .event-button:hover {
          transform: none !important;
        }

        /* تقليل الحركة */
        @media (prefers-reduced-motion: reduce) {
          .hero-section .event-card,
          .hero-section .event-image,
          .hero-section .event-button {
            transition: none !important;
          }
        }
      `})]});function $n(){return(0,j.jsx)(j.Fragment,{children:(0,j.jsx)(Qn,{})})}var er=`modulepreload`,tr=function(e){return`/national/`+e},nr={},rr=function(e){return e.pathname.endsWith(`.css`)},ir=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},ar=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=tr(t,n);let r=s(t),i=rr(r);return ir(nr,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:er,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},or=Object.create,sr=Object.defineProperty,cr=Object.getOwnPropertyDescriptor,lr=Object.getOwnPropertyNames,ur=Object.getPrototypeOf,dr=Object.prototype.hasOwnProperty,fr=(e,t)=>function(){return t||(0,e[lr(e)[0]])((t={exports:{}}).exports,t),t.exports},pr=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of lr(t))!dr.call(e,i)&&i!==n&&sr(e,i,{get:()=>t[i],enumerable:!(r=cr(t,i))||r.enumerable});return e},mr=(e,t,n)=>(n=e==null?{}:or(ur(e)),pr(t||!e||!e.__esModule?sr(n,`default`,{value:e,enumerable:!0}):n,e)),hr=fr({"../../node_modules/.pnpm/iota-array@1.0.0/node_modules/iota-array/iota.js"(e,t){function n(e){for(var t=Array(e),n=0;n<e;++n)t[n]=n;return t}t.exports=n}}),gr=fr({"../../node_modules/.pnpm/is-buffer@1.1.6/node_modules/is-buffer/index.js"(e,t){t.exports=function(e){return e!=null&&(n(e)||r(e)||!!e._isBuffer)};function n(e){return!!e.constructor&&typeof e.constructor.isBuffer==`function`&&e.constructor.isBuffer(e)}function r(e){return typeof e.readFloatLE==`function`&&typeof e.slice==`function`&&n(e.slice(0,0))}}}),_r=fr({"../../node_modules/.pnpm/ndarray@1.0.19/node_modules/ndarray/ndarray.js"(e,t){var n=hr(),r=gr(),i=typeof Float64Array<`u`;function a(e,t){return e[0]-t[0]}function o(){for(var e=this.stride,t=Array(e.length),n=0;n<t.length;++n)t[n]=[Math.abs(e[n]),n];t.sort(a);var r=Array(t.length);for(n=0;n<r.length;++n)r[n]=t[n][1];return r}function s(e,t){var r=[`View`,t,`d`,e].join(``);t<0&&(r=`View_Nil`+e);var i=e===`generic`;if(t===-1){var a=`function `+r+`(a){this.data=a;};var proto=`+r+`.prototype;proto.dtype='`+e+`';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new `+r+`(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_`+r+`(a){return new `+r+`(a);}`,s=Function(a);return s()}if(t===0){var a=`function `+r+`(a,d) {this.data = a;this.offset = d};var proto=`+r+`.prototype;proto.dtype='`+e+`';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function `+r+`_copy() {return new `+r+`(this.data,this.offset)};proto.pick=function `+r+`_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function `+r+`_get(){return `+(i?`this.data.get(this.offset)`:`this.data[this.offset]`)+`};proto.set=function `+r+`_set(v){return `+(i?`this.data.set(this.offset,v)`:`this.data[this.offset]=v`)+`};return function construct_`+r+`(a,b,c,d){return new `+r+`(a,d)}`,s=Function(`TrivialArray`,a);return s(l[e][0])}var a=[`'use strict'`],c=n(t),u=c.map(function(e){return`i`+e}),d=`this.offset+`+c.map(function(e){return`this.stride[`+e+`]*i`+e}).join(`+`),f=c.map(function(e){return`b`+e}).join(`,`),p=c.map(function(e){return`c`+e}).join(`,`);a.push(`function `+r+`(a,`+f+`,`+p+`,d){this.data=a`,`this.shape=[`+f+`]`,`this.stride=[`+p+`]`,`this.offset=d|0}`,`var proto=`+r+`.prototype`,`proto.dtype='`+e+`'`,`proto.dimension=`+t),a.push(`Object.defineProperty(proto,'size',{get:function `+r+`_size(){return `+c.map(function(e){return`this.shape[`+e+`]`}).join(`*`),`}})`),t===1?a.push(`proto.order=[0]`):(a.push(`Object.defineProperty(proto,'order',{get:`),t<4?(a.push(`function `+r+`_order(){`),t===2?a.push(`return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})`):t===3&&a.push(`var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})`)):a.push(`ORDER})`)),a.push(`proto.set=function `+r+`_set(`+u.join(`,`)+`,v){`),i?a.push(`return this.data.set(`+d+`,v)}`):a.push(`return this.data[`+d+`]=v}`),a.push(`proto.get=function `+r+`_get(`+u.join(`,`)+`){`),i?a.push(`return this.data.get(`+d+`)}`):a.push(`return this.data[`+d+`]}`),a.push(`proto.index=function `+r+`_index(`,u.join(),`){return `+d+`}`),a.push(`proto.hi=function `+r+`_hi(`+u.join(`,`)+`){return new `+r+`(this.data,`+c.map(function(e){return[`(typeof i`,e,`!=='number'||i`,e,`<0)?this.shape[`,e,`]:i`,e,`|0`].join(``)}).join(`,`)+`,`+c.map(function(e){return`this.stride[`+e+`]`}).join(`,`)+`,this.offset)}`);var m=c.map(function(e){return`a`+e+`=this.shape[`+e+`]`}),h=c.map(function(e){return`c`+e+`=this.stride[`+e+`]`});a.push(`proto.lo=function `+r+`_lo(`+u.join(`,`)+`){var b=this.offset,d=0,`+m.join(`,`)+`,`+h.join(`,`));for(var g=0;g<t;++g)a.push(`if(typeof i`+g+`==='number'&&i`+g+`>=0){d=i`+g+`|0;b+=c`+g+`*d;a`+g+`-=d}`);a.push(`return new `+r+`(this.data,`+c.map(function(e){return`a`+e}).join(`,`)+`,`+c.map(function(e){return`c`+e}).join(`,`)+`,b)}`),a.push(`proto.step=function `+r+`_step(`+u.join(`,`)+`){var `+c.map(function(e){return`a`+e+`=this.shape[`+e+`]`}).join(`,`)+`,`+c.map(function(e){return`b`+e+`=this.stride[`+e+`]`}).join(`,`)+`,c=this.offset,d=0,ceil=Math.ceil`);for(var g=0;g<t;++g)a.push(`if(typeof i`+g+`==='number'){d=i`+g+`|0;if(d<0){c+=b`+g+`*(a`+g+`-1);a`+g+`=ceil(-a`+g+`/d)}else{a`+g+`=ceil(a`+g+`/d)}b`+g+`*=d}`);a.push(`return new `+r+`(this.data,`+c.map(function(e){return`a`+e}).join(`,`)+`,`+c.map(function(e){return`b`+e}).join(`,`)+`,c)}`);for(var _=Array(t),v=Array(t),g=0;g<t;++g)_[g]=`a[i`+g+`]`,v[g]=`b[i`+g+`]`;a.push(`proto.transpose=function `+r+`_transpose(`+u+`){`+u.map(function(e,t){return e+`=(`+e+`===undefined?`+t+`:`+e+`|0)`}).join(`;`),`var a=this.shape,b=this.stride;return new `+r+`(this.data,`+_.join(`,`)+`,`+v.join(`,`)+`,this.offset)}`),a.push(`proto.pick=function `+r+`_pick(`+u+`){var a=[],b=[],c=this.offset`);for(var g=0;g<t;++g)a.push(`if(typeof i`+g+`==='number'&&i`+g+`>=0){c=(c+this.stride[`+g+`]*i`+g+`)|0}else{a.push(this.shape[`+g+`]);b.push(this.stride[`+g+`])}`);a.push(`var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}`),a.push(`return function construct_`+r+`(data,shape,stride,offset){return new `+r+`(data,`+c.map(function(e){return`shape[`+e+`]`}).join(`,`)+`,`+c.map(function(e){return`stride[`+e+`]`}).join(`,`)+`,offset)}`);var s=Function(`CTOR_LIST`,`ORDER`,a.join(`
`));return s(l[e],o)}function c(e){if(r(e))return`buffer`;if(i)switch(Object.prototype.toString.call(e)){case`[object Float64Array]`:return`float64`;case`[object Float32Array]`:return`float32`;case`[object Int8Array]`:return`int8`;case`[object Int16Array]`:return`int16`;case`[object Int32Array]`:return`int32`;case`[object Uint8Array]`:return`uint8`;case`[object Uint16Array]`:return`uint16`;case`[object Uint32Array]`:return`uint32`;case`[object Uint8ClampedArray]`:return`uint8_clamped`;case`[object BigInt64Array]`:return`bigint64`;case`[object BigUint64Array]`:return`biguint64`}return Array.isArray(e)?`array`:`generic`}var l={float32:[],float64:[],int8:[],int16:[],int32:[],uint8:[],uint16:[],uint32:[],array:[],uint8_clamped:[],bigint64:[],biguint64:[],buffer:[],generic:[]};function u(e,t,n,r){if(e===void 0){var i=l.array[0];return i([])}typeof e==`number`&&(e=[e]),t===void 0&&(t=[e.length]);var a=t.length;if(n===void 0){n=Array(a);for(var o=a-1,u=1;o>=0;--o)n[o]=u,u*=t[o]}if(r===void 0){r=0;for(var o=0;o<a;++o)n[o]<0&&(r-=(t[o]-1)*n[o])}for(var d=c(e),f=l[d];f.length<=a+1;)f.push(s(d,f.length-1));var i=f[a+1];return i(e,t,n,r)}t.exports=u}}),vr=typeof global==`object`&&global&&global.Object===Object&&global,yr=typeof self==`object`&&self&&self.Object===Object&&self,br=vr||yr||Function(`return this`)(),xr=br.Symbol,Sr=Object.prototype,Cr=Sr.hasOwnProperty,wr=Sr.toString,Tr=xr?xr.toStringTag:void 0;function Er(e){var t=Cr.call(e,Tr),n=e[Tr];try{e[Tr]=void 0;var r=!0}catch{}var i=wr.call(e);return r&&(t?e[Tr]=n:delete e[Tr]),i}var Dr=Er,Or=Object.prototype.toString;function kr(e){return Or.call(e)}var Ar=kr,jr=`[object Null]`,Mr=`[object Undefined]`,Nr=xr?xr.toStringTag:void 0;function Pr(e){return e==null?e===void 0?Mr:jr:Nr&&Nr in Object(e)?Dr(e):Ar(e)}var Fr=Pr;function Ir(e){var t=typeof e;return e!=null&&(t==`object`||t==`function`)}var Lr=Ir,Rr=`[object AsyncFunction]`,zr=`[object Function]`,Br=`[object GeneratorFunction]`,Vr=`[object Proxy]`;function Hr(e){if(!Lr(e))return!1;var t=Fr(e);return t==zr||t==Br||t==Rr||t==Vr}var Ur=Hr,Wr=br[`__core-js_shared__`],Gr=function(){var e=/[^.]+$/.exec(Wr&&Wr.keys&&Wr.keys.IE_PROTO||``);return e?`Symbol(src)_1.`+e:``}();function Kr(e){return!!Gr&&Gr in e}var qr=Kr,Jr=Function.prototype.toString;function Yr(e){if(e!=null){try{return Jr.call(e)}catch{}try{return e+``}catch{}}return``}var Xr=Yr,Zr=/[\\^$.*+?()[\]{}|]/g,Qr=/^\[object .+?Constructor\]$/,$r=Function.prototype,ei=Object.prototype,ti=$r.toString,ni=ei.hasOwnProperty,ri=RegExp(`^`+ti.call(ni).replace(Zr,`\\$&`).replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,`$1.*?`)+`$`);function ii(e){return!Lr(e)||qr(e)?!1:(Ur(e)?ri:Qr).test(Xr(e))}var ai=ii;function oi(e,t){return e?.[t]}var si=oi;function ci(e,t){var n=si(e,t);return ai(n)?n:void 0}var li=ci,ui=li(Object,`create`);function di(){this.__data__=ui?ui(null):{},this.size=0}var fi=di;function pi(e){var t=this.has(e)&&delete this.__data__[e];return this.size-=+!!t,t}var mi=pi,hi=`__lodash_hash_undefined__`,gi=Object.prototype.hasOwnProperty;function _i(e){var t=this.__data__;if(ui){var n=t[e];return n===hi?void 0:n}return gi.call(t,e)?t[e]:void 0}var vi=_i,yi=Object.prototype.hasOwnProperty;function bi(e){var t=this.__data__;return ui?t[e]!==void 0:yi.call(t,e)}var xi=bi,Si=`__lodash_hash_undefined__`;function Ci(e,t){var n=this.__data__;return this.size+=+!this.has(e),n[e]=ui&&t===void 0?Si:t,this}var wi=Ci;function Ti(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}Ti.prototype.clear=fi,Ti.prototype.delete=mi,Ti.prototype.get=vi,Ti.prototype.has=xi,Ti.prototype.set=wi;var Ei=Ti;function Di(){this.__data__=[],this.size=0}var Oi=Di;function ki(e,t){return e===t||e!==e&&t!==t}var Ai=ki;function ji(e,t){for(var n=e.length;n--;)if(Ai(e[n][0],t))return n;return-1}var Mi=ji,Ni=Array.prototype.splice;function Pi(e){var t=this.__data__,n=Mi(t,e);return n<0?!1:(n==t.length-1?t.pop():Ni.call(t,n,1),--this.size,!0)}var Fi=Pi;function Ii(e){var t=this.__data__,n=Mi(t,e);return n<0?void 0:t[n][1]}var Li=Ii;function Ri(e){return Mi(this.__data__,e)>-1}var zi=Ri;function Bi(e,t){var n=this.__data__,r=Mi(n,e);return r<0?(++this.size,n.push([e,t])):n[r][1]=t,this}var Vi=Bi;function Hi(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}Hi.prototype.clear=Oi,Hi.prototype.delete=Fi,Hi.prototype.get=Li,Hi.prototype.has=zi,Hi.prototype.set=Vi;var Ui=Hi,Wi=li(br,`Map`);function Gi(){this.size=0,this.__data__={hash:new Ei,map:new(Wi||Ui),string:new Ei}}var Ki=Gi;function qi(e){var t=typeof e;return t==`string`||t==`number`||t==`symbol`||t==`boolean`?e!==`__proto__`:e===null}var Ji=qi;function Yi(e,t){var n=e.__data__;return Ji(t)?n[typeof t==`string`?`string`:`hash`]:n.map}var Xi=Yi;function Zi(e){var t=Xi(this,e).delete(e);return this.size-=+!!t,t}var Qi=Zi;function $i(e){return Xi(this,e).get(e)}var ea=$i;function ta(e){return Xi(this,e).has(e)}var na=ta;function ra(e,t){var n=Xi(this,e),r=n.size;return n.set(e,t),this.size+=n.size==r?0:1,this}var ia=ra;function aa(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}aa.prototype.clear=Ki,aa.prototype.delete=Qi,aa.prototype.get=ea,aa.prototype.has=na,aa.prototype.set=ia;var oa=aa,sa=`Expected a function`;function ca(e,t){if(typeof e!=`function`||t!=null&&typeof t!=`function`)throw TypeError(sa);var n=function(){var r=arguments,i=t?t.apply(this,r):r[0],a=n.cache;if(a.has(i))return a.get(i);var o=e.apply(this,r);return n.cache=a.set(i,o)||a,o};return n.cache=new(ca.Cache||oa),n}ca.Cache=oa;var la=ca,ua=mr(_r()),da=class e{constructor(e,t){this.type=`application/octet-stream`,this.params={},this.type=e,this.params=t}toString(){let e=[];for(let t in this.params){let n=this.params[t];e.push(`${t}=${n}`)}return[this.type,...e].join(`;`)}static create(t,n){return new e(t,n)}isIdentical(e){return this.type===e.type&&this.params===e.params}isEqual(e){return this.type===e.type}static fromString(t){let[n,...r]=t.split(`;`),i={};for(let e of r){let[t,n]=e.split(`=`);i[t.trim()]=n.trim()}return new e(n,i)}},M=mr(_r());async function N(e){let t=da.fromString(e.type);switch(t.type){case`image/x-alpha8`:{let n=parseInt(t.params.width),r=parseInt(t.params.height);return(0,M.default)(new Uint8Array(await e.arrayBuffer()),[r,n,1])}case`image/x-rgba8`:{let n=parseInt(t.params.width),r=parseInt(t.params.height);return(0,M.default)(new Uint8Array(await e.arrayBuffer()),[r,n,4])}case`application/octet-stream`:case`image/png`:case`image/jpeg`:case`image/jpg`:case`image/webp`:{let t=ha(await createImageBitmap(e));return(0,M.default)(new Uint8Array(t.data),[t.height,t.width,4])}default:throw Error(`Invalid format: ${t.type} with params: ${t.params}`)}}async function fa(e,t=.8,n=`image/png`){let[r,i,a]=e.shape;switch(n){case`image/x-alpha8`:case`image/x-rgba8`:{let t=da.create(n,{width:i.toString(),height:r.toString()});return new Blob([e.data],{type:t.toString()})}case`image/png`:case`image/jpeg`:case`image/webp`:{let a=new ImageData(new Uint8ClampedArray(e.data),i,r);var o=xa(a.width,a.height);return o.getContext(`2d`).putImageData(a,0,0),o.convertToBlob({quality:t,type:n})}default:throw Error(`Invalid format: ${n}`)}}function pa(e){return RegExp(`^(?:[a-z+]+:)?//`,`i`).test(e)}function ma(e,t){return pa(e)?e:new URL(e,t).href}function ha(e){var t=xa(e.width,e.height),n=t.getContext(`2d`);return n.drawImage(e,0,0),n.getImageData(0,0,t.width,t.height)}function ga(e){if(typeof Uint8Array<`u`)return new Uint8Array(e);if(typeof Uint8ClampedArray<`u`)return new Uint8ClampedArray(e);if(typeof Uint16Array<`u`)return new Uint16Array(e);if(typeof Uint32Array<`u`)return new Uint32Array(e);if(typeof Float32Array<`u`)return new Float32Array(e);if(typeof Float64Array<`u`)return new Float64Array(e);throw Error(`TypedArray not supported`)}function _a(e,t,n,r=!1){let[i,a,o]=e.shape,s=a/t,c=i/n;r&&(s=c=Math.max(s,c)>1?Math.max(s,c):Math.min(s,c));let l=(0,ua.default)(ga(o*t*n),[n,t,o]);for(let r=0;r<n;r++)for(let n=0;n<t;n++){let t=n*s,u=r*c,d=Math.max(Math.floor(t),0),f=Math.min(Math.ceil(t),a-1),p=Math.max(Math.floor(u),0),m=Math.min(Math.ceil(u),i-1),h=t-d,g=u-p;for(let t=0;t<o;t++){let i=e.get(p,d,t),a=e.get(p,f,t),o=e.get(m,d,t),s=e.get(m,f,t),c=(1-h)*(1-g)*i+h*(1-g)*a+(1-h)*g*o+h*g*s;l.set(r,n,t,c)}}return l}function va(e,t=[128,128,128],n=[256,256,256]){var r=e.data;let[i,a,o]=e.shape,s=i*a,c=new Float32Array(3*s);for(let e=0,i=0;e<r.length;e+=4,i+=1)c[i]=(r[e]-t[0])/n[0],c[i+s]=(r[e+1]-t[1])/n[1],c[i+s+s]=(r[e+2]-t[2])/n[2];return(0,ua.default)(c,[1,3,i,a])}async function ya(e,t){return typeof e==`string`&&(e=ma(e,t.publicPath),e=new URL(e)),e instanceof URL&&(e=await(await fetch(e,{})).blob()),(e instanceof ArrayBuffer||ArrayBuffer.isView(e))&&(e=new Blob([e])),e instanceof Blob&&(e=await N(e)),e}function ba(e){let t=new Uint8Array(e.data.length);for(let n=0;n<e.data.length;n++)t[n]=e.data[n]*255;return(0,ua.default)(t,e.shape)}function xa(e,t){let n;if(n=typeof OffscreenCanvas<`u`?new OffscreenCanvas(e,t):document.createElement(`canvas`),!n)throw Error(`Canvas nor OffscreenCanvas are available in the current context.`);return n}var Sa=mr(_r()),Ca=async()=>navigator.gpu!==void 0&&await navigator.gpu.requestAdapter()!==null,wa=()=>navigator.hardwareConcurrency??4;async function Ta(e,t){return URL.createObjectURL(await Ea(e,t))}async function Ea(e,t){let n=new URL(`resources.json`,t.publicPath),r=await fetch(n);if(!r.ok)throw Error(`Resource metadata not found. Ensure that the config.publicPath is configured correctly.`);let i=(await r.json())[e];if(!i)throw Error(`Resource ${e} not found. Ensure that the config.publicPath is configured correctly.`);let a=i.chunks,o=0,s=a.map(async n=>{let r=n.offsets[1]-n.offsets[0],a=t.publicPath?new URL(n.name,t.publicPath).toString():n.name,s=await(await fetch(a,t.fetchArgs)).blob();if(r!==s.size)throw Error(`Failed to fetch ${e} with size ${r} but got ${s.size}`);return t.progress&&(o+=r,t.progress(`fetch:${e}`,o,i.size)),s}),c=await Promise.all(s),l=new Blob(c,{type:i.mime});if(l.size!==i.size)throw Error(`Failed to fetch ${e} with size ${i.size} but got ${l.size}`);return l}var Da=null,Oa=async e=>(Da===null&&(Da=e?(await ar(async()=>{let{default:e}=await import(`./ort.webgpu.bundle.min-W8_w59hQ.js`);return{default:e}},[])).default:(await ar(async()=>{let{default:e}=await import(`./ort.bundle.min-DrrMpTbi.js`);return{default:e}},[])).default),Da);async function ka(e,t){let n=t.device===`gpu`&&await Ca(),r=n&&t.proxyToWorker,i=[n?`webgpu`:`wasm`],a=await Oa(n);t.debug&&(console.debug(`	Using WebGPU:`,n),console.debug(`	Proxy to Worker:`,r),a.env.debug=!0,a.env.logLevel=`verbose`),a.env.wasm.numThreads=wa(),a.env.wasm.proxy=r;let o=n?`/onnxruntime-web/ort-wasm-simd-threaded.jsep`:`/onnxruntime-web/ort-wasm-simd-threaded`,s=await Ta(`${o}.wasm`,t),c=await Ta(`${o}.mjs`,t);a.env.wasm.wasmPaths={mjs:c,wasm:s},t.debug&&console.debug(`ort.env.wasm:`,a.env.wasm);let l={executionProviders:i,graphOptimizationLevel:`all`,executionMode:`parallel`,enableCpuMemArena:!0};return await a.InferenceSession.create(e,l).catch(e=>{throw Error(`Failed to create session: "${e}". Please check if the publicPath is set correctly.`)})}async function Aa(e,t,n,r){let i=await Oa(r.device===`gpu`&&await Ca()),a={};for(let[e,n]of t)a[e]=new i.Tensor(`float32`,new Float32Array(n.data),n.shape);let o=await e.run(a,{}),s=[];for(let e of n){let t=o[e],n=t.dims,r=t.data,i=(0,Sa.default)(r,n);s.push(i)}return s}var P;(function(e){e.assertEqual=e=>e;function t(e){}e.assertIs=t;function n(e){throw Error()}e.assertNever=n,e.arrayToEnum=e=>{let t={};for(let n of e)t[n]=n;return t},e.getValidEnumValues=t=>{let n=e.objectKeys(t).filter(e=>typeof t[t[e]]!=`number`),r={};for(let e of n)r[e]=t[e];return e.objectValues(r)},e.objectValues=t=>e.objectKeys(t).map(function(e){return t[e]}),e.objectKeys=typeof Object.keys==`function`?e=>Object.keys(e):e=>{let t=[];for(let n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.push(n);return t},e.find=(e,t)=>{for(let n of e)if(t(n))return n},e.isInteger=typeof Number.isInteger==`function`?e=>Number.isInteger(e):e=>typeof e==`number`&&isFinite(e)&&Math.floor(e)===e;function r(e,t=` | `){return e.map(e=>typeof e==`string`?`'${e}'`:e).join(t)}e.joinValues=r,e.jsonStringifyReplacer=(e,t)=>typeof t==`bigint`?t.toString():t})(P||={});var ja;(function(e){e.mergeShapes=(e,t)=>({...e,...t})})(ja||={});var F=P.arrayToEnum([`string`,`nan`,`number`,`integer`,`float`,`boolean`,`date`,`bigint`,`symbol`,`function`,`undefined`,`null`,`array`,`object`,`unknown`,`promise`,`void`,`never`,`map`,`set`]),Ma=e=>{switch(typeof e){case`undefined`:return F.undefined;case`string`:return F.string;case`number`:return isNaN(e)?F.nan:F.number;case`boolean`:return F.boolean;case`function`:return F.function;case`bigint`:return F.bigint;case`symbol`:return F.symbol;case`object`:return Array.isArray(e)?F.array:e===null?F.null:e.then&&typeof e.then==`function`&&e.catch&&typeof e.catch==`function`?F.promise:typeof Map<`u`&&e instanceof Map?F.map:typeof Set<`u`&&e instanceof Set?F.set:typeof Date<`u`&&e instanceof Date?F.date:F.object;default:return F.unknown}},I=P.arrayToEnum([`invalid_type`,`invalid_literal`,`custom`,`invalid_union`,`invalid_union_discriminator`,`invalid_enum_value`,`unrecognized_keys`,`invalid_arguments`,`invalid_return_type`,`invalid_date`,`invalid_string`,`too_small`,`too_big`,`invalid_intersection_types`,`not_multiple_of`,`not_finite`]),Na=e=>JSON.stringify(e,null,2).replace(/"([^"]+)":/g,`$1:`),Pa=class e extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=e=>{this.issues=[...this.issues,e]},this.addIssues=(e=[])=>{this.issues=[...this.issues,...e]};let t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name=`ZodError`,this.issues=e}format(e){let t=e||function(e){return e.message},n={_errors:[]},r=e=>{for(let i of e.issues)if(i.code===`invalid_union`)i.unionErrors.map(r);else if(i.code===`invalid_return_type`)r(i.returnTypeError);else if(i.code===`invalid_arguments`)r(i.argumentsError);else if(i.path.length===0)n._errors.push(t(i));else{let e=n,r=0;for(;r<i.path.length;){let n=i.path[r];r===i.path.length-1?(e[n]=e[n]||{_errors:[]},e[n]._errors.push(t(i))):e[n]=e[n]||{_errors:[]},e=e[n],r++}}};return r(this),n}static assert(t){if(!(t instanceof e))throw Error(`Not a ZodError: ${t}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,P.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=e=>e.message){let t={},n=[];for(let r of this.issues)r.path.length>0?(t[r.path[0]]=t[r.path[0]]||[],t[r.path[0]].push(e(r))):n.push(e(r));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}};Pa.create=e=>new Pa(e);var Fa=(e,t)=>{let n;switch(e.code){case I.invalid_type:n=e.received===F.undefined?`Required`:`Expected ${e.expected}, received ${e.received}`;break;case I.invalid_literal:n=`Invalid literal value, expected ${JSON.stringify(e.expected,P.jsonStringifyReplacer)}`;break;case I.unrecognized_keys:n=`Unrecognized key(s) in object: ${P.joinValues(e.keys,`, `)}`;break;case I.invalid_union:n=`Invalid input`;break;case I.invalid_union_discriminator:n=`Invalid discriminator value. Expected ${P.joinValues(e.options)}`;break;case I.invalid_enum_value:n=`Invalid enum value. Expected ${P.joinValues(e.options)}, received '${e.received}'`;break;case I.invalid_arguments:n=`Invalid function arguments`;break;case I.invalid_return_type:n=`Invalid function return type`;break;case I.invalid_date:n=`Invalid date`;break;case I.invalid_string:typeof e.validation==`object`?`includes`in e.validation?(n=`Invalid input: must include "${e.validation.includes}"`,typeof e.validation.position==`number`&&(n=`${n} at one or more positions greater than or equal to ${e.validation.position}`)):`startsWith`in e.validation?n=`Invalid input: must start with "${e.validation.startsWith}"`:`endsWith`in e.validation?n=`Invalid input: must end with "${e.validation.endsWith}"`:P.assertNever(e.validation):n=e.validation===`regex`?`Invalid`:`Invalid ${e.validation}`;break;case I.too_small:n=e.type===`array`?`Array must contain ${e.exact?`exactly`:e.inclusive?`at least`:`more than`} ${e.minimum} element(s)`:e.type===`string`?`String must contain ${e.exact?`exactly`:e.inclusive?`at least`:`over`} ${e.minimum} character(s)`:e.type===`number`?`Number must be ${e.exact?`exactly equal to `:e.inclusive?`greater than or equal to `:`greater than `}${e.minimum}`:e.type===`date`?`Date must be ${e.exact?`exactly equal to `:e.inclusive?`greater than or equal to `:`greater than `}${new Date(Number(e.minimum))}`:`Invalid input`;break;case I.too_big:n=e.type===`array`?`Array must contain ${e.exact?`exactly`:e.inclusive?`at most`:`less than`} ${e.maximum} element(s)`:e.type===`string`?`String must contain ${e.exact?`exactly`:e.inclusive?`at most`:`under`} ${e.maximum} character(s)`:e.type===`number`?`Number must be ${e.exact?`exactly`:e.inclusive?`less than or equal to`:`less than`} ${e.maximum}`:e.type===`bigint`?`BigInt must be ${e.exact?`exactly`:e.inclusive?`less than or equal to`:`less than`} ${e.maximum}`:e.type===`date`?`Date must be ${e.exact?`exactly`:e.inclusive?`smaller than or equal to`:`smaller than`} ${new Date(Number(e.maximum))}`:`Invalid input`;break;case I.custom:n=`Invalid input`;break;case I.invalid_intersection_types:n=`Intersection results could not be merged`;break;case I.not_multiple_of:n=`Number must be a multiple of ${e.multipleOf}`;break;case I.not_finite:n=`Number must be finite`;break;default:n=t.defaultError,P.assertNever(e)}return{message:n}},Ia=Fa;function La(e){Ia=e}function Ra(){return Ia}var za=e=>{let{data:t,path:n,errorMaps:r,issueData:i}=e,a=[...n,...i.path||[]],o={...i,path:a};if(i.message!==void 0)return{...i,path:a,message:i.message};let s=``,c=r.filter(e=>!!e).slice().reverse();for(let e of c)s=e(o,{data:t,defaultError:s}).message;return{...i,path:a,message:s}},Ba=[];function L(e,t){let n=Ra(),r=za({issueData:t,data:e.data,path:e.path,errorMaps:[e.common.contextualErrorMap,e.schemaErrorMap,n,n===Fa?void 0:Fa].filter(e=>!!e)});e.common.issues.push(r)}var Va=class e{constructor(){this.value=`valid`}dirty(){this.value===`valid`&&(this.value=`dirty`)}abort(){this.value!==`aborted`&&(this.value=`aborted`)}static mergeArray(e,t){let n=[];for(let r of t){if(r.status===`aborted`)return R;r.status===`dirty`&&e.dirty(),n.push(r.value)}return{status:e.value,value:n}}static async mergeObjectAsync(t,n){let r=[];for(let e of n){let t=await e.key,n=await e.value;r.push({key:t,value:n})}return e.mergeObjectSync(t,r)}static mergeObjectSync(e,t){let n={};for(let r of t){let{key:t,value:i}=r;if(t.status===`aborted`||i.status===`aborted`)return R;t.status===`dirty`&&e.dirty(),i.status===`dirty`&&e.dirty(),t.value!==`__proto__`&&(i.value!==void 0||r.alwaysSet)&&(n[t.value]=i.value)}return{status:e.value,value:n}}},R=Object.freeze({status:`aborted`}),Ha=e=>({status:`dirty`,value:e}),Ua=e=>({status:`valid`,value:e}),Wa=e=>e.status===`aborted`,Ga=e=>e.status===`dirty`,Ka=e=>e.status===`valid`,qa=e=>typeof Promise<`u`&&e instanceof Promise;function Ja(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)}function Ya(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n}var z;(function(e){e.errToObj=e=>typeof e==`string`?{message:e}:e||{},e.toString=e=>typeof e==`string`?e:e?.message})(z||={});var Xa,Za,Qa=class{constructor(e,t,n,r){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=r}get path(){return this._cachedPath.length||(this._key instanceof Array?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}},$a=(e,t)=>{if(Ka(t))return{success:!0,data:t.value};if(!e.common.issues.length)throw Error(`Validation failed but no issues detected.`);return{success:!1,get error(){if(this._error)return this._error;let t=new Pa(e.common.issues);return this._error=t,this._error}}};function B(e){if(!e)return{};let{errorMap:t,invalid_type_error:n,required_error:r,description:i}=e;if(t&&(n||r))throw Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return t?{errorMap:t,description:i}:{errorMap:(t,i)=>{let{message:a}=e;return t.code===`invalid_enum_value`?{message:a??i.defaultError}:i.data===void 0?{message:a??r??i.defaultError}:t.code===`invalid_type`?{message:a??n??i.defaultError}:{message:i.defaultError}},description:i}}var V=class{get description(){return this._def.description}_getType(e){return Ma(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Ma(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Va,ctx:{common:e.parent.common,data:e.data,parsedType:Ma(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){let t=this._parse(e);if(qa(t))throw Error(`Synchronous parse encountered promise.`);return t}_parseAsync(e){let t=this._parse(e);return Promise.resolve(t)}parse(e,t){let n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){let n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ma(e)};return $a(n,this._parseSync({data:e,path:n.path,parent:n}))}"~validate"(e){let t={common:{issues:[],async:!!this[`~standard`].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ma(e)};if(!this[`~standard`].async)try{let n=this._parseSync({data:e,path:[],parent:t});return Ka(n)?{value:n.value}:{issues:t.common.issues}}catch(e){((e?.message)?.toLowerCase())?.includes(`encountered`)&&(this[`~standard`].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(e=>Ka(e)?{value:e.value}:{issues:t.common.issues})}async parseAsync(e,t){let n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){let n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ma(e)},r=this._parse({data:e,path:n.path,parent:n});return $a(n,await(qa(r)?r:Promise.resolve(r)))}refine(e,t){let n=e=>typeof t==`string`||t===void 0?{message:t}:typeof t==`function`?t(e):t;return this._refinement((t,r)=>{let i=e(t),a=()=>r.addIssue({code:I.custom,...n(t)});return typeof Promise<`u`&&i instanceof Promise?i.then(e=>e?!0:(a(),!1)):i?!0:(a(),!1)})}refinement(e,t){return this._refinement((n,r)=>e(n)?!0:(r.addIssue(typeof t==`function`?t(n,r):t),!1))}_refinement(e){return new ts({schema:this,typeName:W.ZodEffects,effect:{type:`refinement`,refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this[`~standard`]={version:1,vendor:`zod`,validate:e=>this[`~validate`](e)}}optional(){return ns.create(this,this._def)}nullable(){return rs.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Ro.create(this)}promise(){return es.create(this,this._def)}or(e){return Vo.create([this,e],this._def)}and(e){return Uo.create(this,e,this._def)}transform(e){return new ts({...B(this._def),schema:this,typeName:W.ZodEffects,effect:{type:`transform`,transform:e}})}default(e){let t=typeof e==`function`?e:()=>e;return new is({...B(this._def),innerType:this,defaultValue:t,typeName:W.ZodDefault})}brand(){return new cs({typeName:W.ZodBranded,type:this,...B(this._def)})}catch(e){let t=typeof e==`function`?e:()=>e;return new as({...B(this._def),innerType:this,catchValue:t,typeName:W.ZodCatch})}describe(e){let t=this.constructor;return new t({...this._def,description:e})}pipe(e){return ls.create(this,e)}readonly(){return us.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}},eo=/^c[^\s-]{8,}$/i,to=/^[0-9a-z]+$/,no=/^[0-9A-HJKMNP-TV-Z]{26}$/i,ro=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,io=/^[a-z0-9_-]{21}$/i,ao=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,oo=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,so=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,co=`^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`,lo,uo=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,fo=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,po=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,mo=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,ho=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,go=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,_o=`((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`,vo=RegExp(`^${_o}$`);function yo(e){let t=`([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d`;return e.precision?t=`${t}\\.\\d{${e.precision}}`:e.precision??(t=`${t}(\\.\\d+)?`),t}function bo(e){return RegExp(`^${yo(e)}$`)}function xo(e){let t=`${_o}T${yo(e)}`,n=[];return n.push(e.local?`Z?`:`Z`),e.offset&&n.push(`([+-]\\d{2}:?\\d{2})`),t=`${t}(${n.join(`|`)})`,RegExp(`^${t}$`)}function So(e,t){return!((t!==`v4`&&t||!uo.test(e))&&(t!==`v6`&&t||!po.test(e)))}function Co(e,t){if(!ao.test(e))return!1;try{let[n]=e.split(`.`),r=n.replace(/-/g,`+`).replace(/_/g,`/`).padEnd(n.length+(4-n.length%4)%4,`=`),i=JSON.parse(atob(r));return!(typeof i!=`object`||!i||!i.typ||!i.alg||t&&i.alg!==t)}catch{return!1}}function wo(e,t){return!((t!==`v4`&&t||!fo.test(e))&&(t!==`v6`&&t||!mo.test(e)))}var To=class e extends V{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==F.string){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.string,received:t.parsedType}),R}let t=new Va,n;for(let r of this._def.checks)if(r.kind===`min`)e.data.length<r.value&&(n=this._getOrReturnCtx(e,n),L(n,{code:I.too_small,minimum:r.value,type:`string`,inclusive:!0,exact:!1,message:r.message}),t.dirty());else if(r.kind===`max`)e.data.length>r.value&&(n=this._getOrReturnCtx(e,n),L(n,{code:I.too_big,maximum:r.value,type:`string`,inclusive:!0,exact:!1,message:r.message}),t.dirty());else if(r.kind===`length`){let i=e.data.length>r.value,a=e.data.length<r.value;(i||a)&&(n=this._getOrReturnCtx(e,n),i?L(n,{code:I.too_big,maximum:r.value,type:`string`,inclusive:!0,exact:!0,message:r.message}):a&&L(n,{code:I.too_small,minimum:r.value,type:`string`,inclusive:!0,exact:!0,message:r.message}),t.dirty())}else if(r.kind===`email`)so.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`email`,code:I.invalid_string,message:r.message}),t.dirty());else if(r.kind===`emoji`)lo||=new RegExp(co,`u`),lo.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`emoji`,code:I.invalid_string,message:r.message}),t.dirty());else if(r.kind===`uuid`)ro.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`uuid`,code:I.invalid_string,message:r.message}),t.dirty());else if(r.kind===`nanoid`)io.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`nanoid`,code:I.invalid_string,message:r.message}),t.dirty());else if(r.kind===`cuid`)eo.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`cuid`,code:I.invalid_string,message:r.message}),t.dirty());else if(r.kind===`cuid2`)to.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`cuid2`,code:I.invalid_string,message:r.message}),t.dirty());else if(r.kind===`ulid`)no.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`ulid`,code:I.invalid_string,message:r.message}),t.dirty());else if(r.kind===`url`)try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),L(n,{validation:`url`,code:I.invalid_string,message:r.message}),t.dirty()}else r.kind===`regex`?(r.regex.lastIndex=0,r.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`regex`,code:I.invalid_string,message:r.message}),t.dirty())):r.kind===`trim`?e.data=e.data.trim():r.kind===`includes`?e.data.includes(r.value,r.position)||(n=this._getOrReturnCtx(e,n),L(n,{code:I.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),t.dirty()):r.kind===`toLowerCase`?e.data=e.data.toLowerCase():r.kind===`toUpperCase`?e.data=e.data.toUpperCase():r.kind===`startsWith`?e.data.startsWith(r.value)||(n=this._getOrReturnCtx(e,n),L(n,{code:I.invalid_string,validation:{startsWith:r.value},message:r.message}),t.dirty()):r.kind===`endsWith`?e.data.endsWith(r.value)||(n=this._getOrReturnCtx(e,n),L(n,{code:I.invalid_string,validation:{endsWith:r.value},message:r.message}),t.dirty()):r.kind===`datetime`?xo(r).test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{code:I.invalid_string,validation:`datetime`,message:r.message}),t.dirty()):r.kind===`date`?vo.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{code:I.invalid_string,validation:`date`,message:r.message}),t.dirty()):r.kind===`time`?bo(r).test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{code:I.invalid_string,validation:`time`,message:r.message}),t.dirty()):r.kind===`duration`?oo.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`duration`,code:I.invalid_string,message:r.message}),t.dirty()):r.kind===`ip`?So(e.data,r.version)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`ip`,code:I.invalid_string,message:r.message}),t.dirty()):r.kind===`jwt`?Co(e.data,r.alg)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`jwt`,code:I.invalid_string,message:r.message}),t.dirty()):r.kind===`cidr`?wo(e.data,r.version)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`cidr`,code:I.invalid_string,message:r.message}),t.dirty()):r.kind===`base64`?ho.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`base64`,code:I.invalid_string,message:r.message}),t.dirty()):r.kind===`base64url`?go.test(e.data)||(n=this._getOrReturnCtx(e,n),L(n,{validation:`base64url`,code:I.invalid_string,message:r.message}),t.dirty()):P.assertNever(r);return{status:t.value,value:e.data}}_regex(e,t,n){return this.refinement(t=>e.test(t),{validation:t,code:I.invalid_string,...z.errToObj(n)})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}email(e){return this._addCheck({kind:`email`,...z.errToObj(e)})}url(e){return this._addCheck({kind:`url`,...z.errToObj(e)})}emoji(e){return this._addCheck({kind:`emoji`,...z.errToObj(e)})}uuid(e){return this._addCheck({kind:`uuid`,...z.errToObj(e)})}nanoid(e){return this._addCheck({kind:`nanoid`,...z.errToObj(e)})}cuid(e){return this._addCheck({kind:`cuid`,...z.errToObj(e)})}cuid2(e){return this._addCheck({kind:`cuid2`,...z.errToObj(e)})}ulid(e){return this._addCheck({kind:`ulid`,...z.errToObj(e)})}base64(e){return this._addCheck({kind:`base64`,...z.errToObj(e)})}base64url(e){return this._addCheck({kind:`base64url`,...z.errToObj(e)})}jwt(e){return this._addCheck({kind:`jwt`,...z.errToObj(e)})}ip(e){return this._addCheck({kind:`ip`,...z.errToObj(e)})}cidr(e){return this._addCheck({kind:`cidr`,...z.errToObj(e)})}datetime(e){return typeof e==`string`?this._addCheck({kind:`datetime`,precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:`datetime`,precision:e?.precision===void 0?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...z.errToObj(e?.message)})}date(e){return this._addCheck({kind:`date`,message:e})}time(e){return typeof e==`string`?this._addCheck({kind:`time`,precision:null,message:e}):this._addCheck({kind:`time`,precision:e?.precision===void 0?null:e?.precision,...z.errToObj(e?.message)})}duration(e){return this._addCheck({kind:`duration`,...z.errToObj(e)})}regex(e,t){return this._addCheck({kind:`regex`,regex:e,...z.errToObj(t)})}includes(e,t){return this._addCheck({kind:`includes`,value:e,position:t?.position,...z.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:`startsWith`,value:e,...z.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:`endsWith`,value:e,...z.errToObj(t)})}min(e,t){return this._addCheck({kind:`min`,value:e,...z.errToObj(t)})}max(e,t){return this._addCheck({kind:`max`,value:e,...z.errToObj(t)})}length(e,t){return this._addCheck({kind:`length`,value:e,...z.errToObj(t)})}nonempty(e){return this.min(1,z.errToObj(e))}trim(){return new e({...this._def,checks:[...this._def.checks,{kind:`trim`}]})}toLowerCase(){return new e({...this._def,checks:[...this._def.checks,{kind:`toLowerCase`}]})}toUpperCase(){return new e({...this._def,checks:[...this._def.checks,{kind:`toUpperCase`}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind===`datetime`)}get isDate(){return!!this._def.checks.find(e=>e.kind===`date`)}get isTime(){return!!this._def.checks.find(e=>e.kind===`time`)}get isDuration(){return!!this._def.checks.find(e=>e.kind===`duration`)}get isEmail(){return!!this._def.checks.find(e=>e.kind===`email`)}get isURL(){return!!this._def.checks.find(e=>e.kind===`url`)}get isEmoji(){return!!this._def.checks.find(e=>e.kind===`emoji`)}get isUUID(){return!!this._def.checks.find(e=>e.kind===`uuid`)}get isNANOID(){return!!this._def.checks.find(e=>e.kind===`nanoid`)}get isCUID(){return!!this._def.checks.find(e=>e.kind===`cuid`)}get isCUID2(){return!!this._def.checks.find(e=>e.kind===`cuid2`)}get isULID(){return!!this._def.checks.find(e=>e.kind===`ulid`)}get isIP(){return!!this._def.checks.find(e=>e.kind===`ip`)}get isCIDR(){return!!this._def.checks.find(e=>e.kind===`cidr`)}get isBase64(){return!!this._def.checks.find(e=>e.kind===`base64`)}get isBase64url(){return!!this._def.checks.find(e=>e.kind===`base64url`)}get minLength(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}};To.create=e=>new To({checks:[],typeName:W.ZodString,coerce:e?.coerce??!1,...B(e)});function Eo(e,t){let n=(e.toString().split(`.`)[1]||``).length,r=(t.toString().split(`.`)[1]||``).length,i=n>r?n:r;return parseInt(e.toFixed(i).replace(`.`,``))%parseInt(t.toFixed(i).replace(`.`,``))/10**i}var Do=class e extends V{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==F.number){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.number,received:t.parsedType}),R}let t,n=new Va;for(let r of this._def.checks)r.kind===`int`?P.isInteger(e.data)||(t=this._getOrReturnCtx(e,t),L(t,{code:I.invalid_type,expected:`integer`,received:`float`,message:r.message}),n.dirty()):r.kind===`min`?(r.inclusive?e.data<r.value:e.data<=r.value)&&(t=this._getOrReturnCtx(e,t),L(t,{code:I.too_small,minimum:r.value,type:`number`,inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind===`max`?(r.inclusive?e.data>r.value:e.data>=r.value)&&(t=this._getOrReturnCtx(e,t),L(t,{code:I.too_big,maximum:r.value,type:`number`,inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind===`multipleOf`?Eo(e.data,r.value)!==0&&(t=this._getOrReturnCtx(e,t),L(t,{code:I.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):r.kind===`finite`?Number.isFinite(e.data)||(t=this._getOrReturnCtx(e,t),L(t,{code:I.not_finite,message:r.message}),n.dirty()):P.assertNever(r);return{status:n.value,value:e.data}}gte(e,t){return this.setLimit(`min`,e,!0,z.toString(t))}gt(e,t){return this.setLimit(`min`,e,!1,z.toString(t))}lte(e,t){return this.setLimit(`max`,e,!0,z.toString(t))}lt(e,t){return this.setLimit(`max`,e,!1,z.toString(t))}setLimit(t,n,r,i){return new e({...this._def,checks:[...this._def.checks,{kind:t,value:n,inclusive:r,message:z.toString(i)}]})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}int(e){return this._addCheck({kind:`int`,message:z.toString(e)})}positive(e){return this._addCheck({kind:`min`,value:0,inclusive:!1,message:z.toString(e)})}negative(e){return this._addCheck({kind:`max`,value:0,inclusive:!1,message:z.toString(e)})}nonpositive(e){return this._addCheck({kind:`max`,value:0,inclusive:!0,message:z.toString(e)})}nonnegative(e){return this._addCheck({kind:`min`,value:0,inclusive:!0,message:z.toString(e)})}multipleOf(e,t){return this._addCheck({kind:`multipleOf`,value:e,message:z.toString(t)})}finite(e){return this._addCheck({kind:`finite`,message:z.toString(e)})}safe(e){return this._addCheck({kind:`min`,inclusive:!0,value:-(2**53-1),message:z.toString(e)})._addCheck({kind:`max`,inclusive:!0,value:2**53-1,message:z.toString(e)})}get minValue(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind===`int`||e.kind===`multipleOf`&&P.isInteger(e.value))}get isFinite(){let e=null,t=null;for(let n of this._def.checks)if(n.kind===`finite`||n.kind===`int`||n.kind===`multipleOf`)return!0;else n.kind===`min`?(t===null||n.value>t)&&(t=n.value):n.kind===`max`&&(e===null||n.value<e)&&(e=n.value);return Number.isFinite(t)&&Number.isFinite(e)}};Do.create=e=>new Do({checks:[],typeName:W.ZodNumber,coerce:e?.coerce||!1,...B(e)});var Oo=class e extends V{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==F.bigint)return this._getInvalidInput(e);let t,n=new Va;for(let r of this._def.checks)r.kind===`min`?(r.inclusive?e.data<r.value:e.data<=r.value)&&(t=this._getOrReturnCtx(e,t),L(t,{code:I.too_small,type:`bigint`,minimum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind===`max`?(r.inclusive?e.data>r.value:e.data>=r.value)&&(t=this._getOrReturnCtx(e,t),L(t,{code:I.too_big,type:`bigint`,maximum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind===`multipleOf`?e.data%r.value!==BigInt(0)&&(t=this._getOrReturnCtx(e,t),L(t,{code:I.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):P.assertNever(r);return{status:n.value,value:e.data}}_getInvalidInput(e){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.bigint,received:t.parsedType}),R}gte(e,t){return this.setLimit(`min`,e,!0,z.toString(t))}gt(e,t){return this.setLimit(`min`,e,!1,z.toString(t))}lte(e,t){return this.setLimit(`max`,e,!0,z.toString(t))}lt(e,t){return this.setLimit(`max`,e,!1,z.toString(t))}setLimit(t,n,r,i){return new e({...this._def,checks:[...this._def.checks,{kind:t,value:n,inclusive:r,message:z.toString(i)}]})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}positive(e){return this._addCheck({kind:`min`,value:BigInt(0),inclusive:!1,message:z.toString(e)})}negative(e){return this._addCheck({kind:`max`,value:BigInt(0),inclusive:!1,message:z.toString(e)})}nonpositive(e){return this._addCheck({kind:`max`,value:BigInt(0),inclusive:!0,message:z.toString(e)})}nonnegative(e){return this._addCheck({kind:`min`,value:BigInt(0),inclusive:!0,message:z.toString(e)})}multipleOf(e,t){return this._addCheck({kind:`multipleOf`,value:e,message:z.toString(t)})}get minValue(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}};Oo.create=e=>new Oo({checks:[],typeName:W.ZodBigInt,coerce:e?.coerce??!1,...B(e)});var ko=class extends V{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==F.boolean){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.boolean,received:t.parsedType}),R}return Ua(e.data)}};ko.create=e=>new ko({typeName:W.ZodBoolean,coerce:e?.coerce||!1,...B(e)});var Ao=class e extends V{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==F.date){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.date,received:t.parsedType}),R}if(isNaN(e.data.getTime()))return L(this._getOrReturnCtx(e),{code:I.invalid_date}),R;let t=new Va,n;for(let r of this._def.checks)r.kind===`min`?e.data.getTime()<r.value&&(n=this._getOrReturnCtx(e,n),L(n,{code:I.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:`date`}),t.dirty()):r.kind===`max`?e.data.getTime()>r.value&&(n=this._getOrReturnCtx(e,n),L(n,{code:I.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:`date`}),t.dirty()):P.assertNever(r);return{status:t.value,value:new Date(e.data.getTime())}}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}min(e,t){return this._addCheck({kind:`min`,value:e.getTime(),message:z.toString(t)})}max(e,t){return this._addCheck({kind:`max`,value:e.getTime(),message:z.toString(t)})}get minDate(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e==null?null:new Date(e)}get maxDate(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e==null?null:new Date(e)}};Ao.create=e=>new Ao({checks:[],coerce:e?.coerce||!1,typeName:W.ZodDate,...B(e)});var jo=class extends V{_parse(e){if(this._getType(e)!==F.symbol){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.symbol,received:t.parsedType}),R}return Ua(e.data)}};jo.create=e=>new jo({typeName:W.ZodSymbol,...B(e)});var Mo=class extends V{_parse(e){if(this._getType(e)!==F.undefined){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.undefined,received:t.parsedType}),R}return Ua(e.data)}};Mo.create=e=>new Mo({typeName:W.ZodUndefined,...B(e)});var No=class extends V{_parse(e){if(this._getType(e)!==F.null){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.null,received:t.parsedType}),R}return Ua(e.data)}};No.create=e=>new No({typeName:W.ZodNull,...B(e)});var Po=class extends V{constructor(){super(...arguments),this._any=!0}_parse(e){return Ua(e.data)}};Po.create=e=>new Po({typeName:W.ZodAny,...B(e)});var Fo=class extends V{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Ua(e.data)}};Fo.create=e=>new Fo({typeName:W.ZodUnknown,...B(e)});var Io=class extends V{_parse(e){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.never,received:t.parsedType}),R}};Io.create=e=>new Io({typeName:W.ZodNever,...B(e)});var Lo=class extends V{_parse(e){if(this._getType(e)!==F.undefined){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.void,received:t.parsedType}),R}return Ua(e.data)}};Lo.create=e=>new Lo({typeName:W.ZodVoid,...B(e)});var Ro=class e extends V{_parse(e){let{ctx:t,status:n}=this._processInputParams(e),r=this._def;if(t.parsedType!==F.array)return L(t,{code:I.invalid_type,expected:F.array,received:t.parsedType}),R;if(r.exactLength!==null){let e=t.data.length>r.exactLength.value,i=t.data.length<r.exactLength.value;(e||i)&&(L(t,{code:e?I.too_big:I.too_small,minimum:i?r.exactLength.value:void 0,maximum:e?r.exactLength.value:void 0,type:`array`,inclusive:!0,exact:!0,message:r.exactLength.message}),n.dirty())}if(r.minLength!==null&&t.data.length<r.minLength.value&&(L(t,{code:I.too_small,minimum:r.minLength.value,type:`array`,inclusive:!0,exact:!1,message:r.minLength.message}),n.dirty()),r.maxLength!==null&&t.data.length>r.maxLength.value&&(L(t,{code:I.too_big,maximum:r.maxLength.value,type:`array`,inclusive:!0,exact:!1,message:r.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((e,n)=>r.type._parseAsync(new Qa(t,e,t.path,n)))).then(e=>Va.mergeArray(n,e));let i=[...t.data].map((e,n)=>r.type._parseSync(new Qa(t,e,t.path,n)));return Va.mergeArray(n,i)}get element(){return this._def.type}min(t,n){return new e({...this._def,minLength:{value:t,message:z.toString(n)}})}max(t,n){return new e({...this._def,maxLength:{value:t,message:z.toString(n)}})}length(t,n){return new e({...this._def,exactLength:{value:t,message:z.toString(n)}})}nonempty(e){return this.min(1,e)}};Ro.create=(e,t)=>new Ro({type:e,minLength:null,maxLength:null,exactLength:null,typeName:W.ZodArray,...B(t)});function zo(e){if(e instanceof Bo){let t={};for(let n in e.shape){let r=e.shape[n];t[n]=ns.create(zo(r))}return new Bo({...e._def,shape:()=>t})}return e instanceof Ro?new Ro({...e._def,type:zo(e.element)}):e instanceof ns?ns.create(zo(e.unwrap())):e instanceof rs?rs.create(zo(e.unwrap())):e instanceof Wo?Wo.create(e.items.map(e=>zo(e))):e}var Bo=class e extends V{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;let e=this._def.shape(),t=P.objectKeys(e);return this._cached={shape:e,keys:t}}_parse(e){if(this._getType(e)!==F.object){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.object,received:t.parsedType}),R}let{status:t,ctx:n}=this._processInputParams(e),{shape:r,keys:i}=this._getCached(),a=[];if(!(this._def.catchall instanceof Io&&this._def.unknownKeys===`strip`))for(let e in n.data)i.includes(e)||a.push(e);let o=[];for(let e of i){let t=r[e],i=n.data[e];o.push({key:{status:`valid`,value:e},value:t._parse(new Qa(n,i,n.path,e)),alwaysSet:e in n.data})}if(this._def.catchall instanceof Io){let e=this._def.unknownKeys;if(e===`passthrough`)for(let e of a)o.push({key:{status:`valid`,value:e},value:{status:`valid`,value:n.data[e]}});else if(e===`strict`)a.length>0&&(L(n,{code:I.unrecognized_keys,keys:a}),t.dirty());else if(e!==`strip`)throw Error(`Internal ZodObject error: invalid unknownKeys value.`)}else{let e=this._def.catchall;for(let t of a){let r=n.data[t];o.push({key:{status:`valid`,value:t},value:e._parse(new Qa(n,r,n.path,t)),alwaysSet:t in n.data})}}return n.common.async?Promise.resolve().then(async()=>{let e=[];for(let t of o){let n=await t.key,r=await t.value;e.push({key:n,value:r,alwaysSet:t.alwaysSet})}return e}).then(e=>Va.mergeObjectSync(t,e)):Va.mergeObjectSync(t,o)}get shape(){return this._def.shape()}strict(t){return z.errToObj,new e({...this._def,unknownKeys:`strict`,...t===void 0?{}:{errorMap:(e,n)=>{var r;let i=(r=this._def).errorMap?.call(r,e,n).message??n.defaultError;return e.code===`unrecognized_keys`?{message:z.errToObj(t).message??i}:{message:i}}}})}strip(){return new e({...this._def,unknownKeys:`strip`})}passthrough(){return new e({...this._def,unknownKeys:`passthrough`})}extend(t){return new e({...this._def,shape:()=>({...this._def.shape(),...t})})}merge(t){return new e({unknownKeys:t._def.unknownKeys,catchall:t._def.catchall,shape:()=>({...this._def.shape(),...t._def.shape()}),typeName:W.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(t){return new e({...this._def,catchall:t})}pick(t){let n={};return P.objectKeys(t).forEach(e=>{t[e]&&this.shape[e]&&(n[e]=this.shape[e])}),new e({...this._def,shape:()=>n})}omit(t){let n={};return P.objectKeys(this.shape).forEach(e=>{t[e]||(n[e]=this.shape[e])}),new e({...this._def,shape:()=>n})}deepPartial(){return zo(this)}partial(t){let n={};return P.objectKeys(this.shape).forEach(e=>{let r=this.shape[e];t&&!t[e]?n[e]=r:n[e]=r.optional()}),new e({...this._def,shape:()=>n})}required(t){let n={};return P.objectKeys(this.shape).forEach(e=>{if(t&&!t[e])n[e]=this.shape[e];else{let t=this.shape[e];for(;t instanceof ns;)t=t._def.innerType;n[e]=t}}),new e({...this._def,shape:()=>n})}keyof(){return Zo(P.objectKeys(this.shape))}};Bo.create=(e,t)=>new Bo({shape:()=>e,unknownKeys:`strip`,catchall:Io.create(),typeName:W.ZodObject,...B(t)}),Bo.strictCreate=(e,t)=>new Bo({shape:()=>e,unknownKeys:`strict`,catchall:Io.create(),typeName:W.ZodObject,...B(t)}),Bo.lazycreate=(e,t)=>new Bo({shape:e,unknownKeys:`strip`,catchall:Io.create(),typeName:W.ZodObject,...B(t)});var Vo=class extends V{_parse(e){let{ctx:t}=this._processInputParams(e),n=this._def.options;function r(e){for(let t of e)if(t.result.status===`valid`)return t.result;for(let n of e)if(n.result.status===`dirty`)return t.common.issues.push(...n.ctx.common.issues),n.result;let n=e.map(e=>new Pa(e.ctx.common.issues));return L(t,{code:I.invalid_union,unionErrors:n}),R}if(t.common.async)return Promise.all(n.map(async e=>{let n={...t,common:{...t.common,issues:[]},parent:null};return{result:await e._parseAsync({data:t.data,path:t.path,parent:n}),ctx:n}})).then(r);{let e,r=[];for(let i of n){let n={...t,common:{...t.common,issues:[]},parent:null},a=i._parseSync({data:t.data,path:t.path,parent:n});if(a.status===`valid`)return a;a.status===`dirty`&&!e&&(e={result:a,ctx:n}),n.common.issues.length&&r.push(n.common.issues)}if(e)return t.common.issues.push(...e.ctx.common.issues),e.result;let i=r.map(e=>new Pa(e));return L(t,{code:I.invalid_union,unionErrors:i}),R}}get options(){return this._def.options}};Vo.create=(e,t)=>new Vo({options:e,typeName:W.ZodUnion,...B(t)});var H=e=>e instanceof Yo?H(e.schema):e instanceof ts?H(e.innerType()):e instanceof Xo?[e.value]:e instanceof Qo?e.options:e instanceof $o?P.objectValues(e.enum):e instanceof is?H(e._def.innerType):e instanceof Mo?[void 0]:e instanceof No?[null]:e instanceof ns?[void 0,...H(e.unwrap())]:e instanceof rs?[null,...H(e.unwrap())]:e instanceof cs||e instanceof us?H(e.unwrap()):e instanceof as?H(e._def.innerType):[],U=class e extends V{_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==F.object)return L(t,{code:I.invalid_type,expected:F.object,received:t.parsedType}),R;let n=this.discriminator,r=t.data[n],i=this.optionsMap.get(r);return i?t.common.async?i._parseAsync({data:t.data,path:t.path,parent:t}):i._parseSync({data:t.data,path:t.path,parent:t}):(L(t,{code:I.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[n]}),R)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(t,n,r){let i=new Map;for(let e of n){let n=H(e.shape[t]);if(!n.length)throw Error(`A discriminator value for key \`${t}\` could not be extracted from all schema options`);for(let r of n){if(i.has(r))throw Error(`Discriminator property ${String(t)} has duplicate value ${String(r)}`);i.set(r,e)}}return new e({typeName:W.ZodDiscriminatedUnion,discriminator:t,options:n,optionsMap:i,...B(r)})}};function Ho(e,t){let n=Ma(e),r=Ma(t);if(e===t)return{valid:!0,data:e};if(n===F.object&&r===F.object){let n=P.objectKeys(t),r=P.objectKeys(e).filter(e=>n.indexOf(e)!==-1),i={...e,...t};for(let n of r){let r=Ho(e[n],t[n]);if(!r.valid)return{valid:!1};i[n]=r.data}return{valid:!0,data:i}}if(n===F.array&&r===F.array){if(e.length!==t.length)return{valid:!1};let n=[];for(let r=0;r<e.length;r++){let i=e[r],a=t[r],o=Ho(i,a);if(!o.valid)return{valid:!1};n.push(o.data)}return{valid:!0,data:n}}return n===F.date&&r===F.date&&+e==+t?{valid:!0,data:e}:{valid:!1}}var Uo=class extends V{_parse(e){let{status:t,ctx:n}=this._processInputParams(e),r=(e,r)=>{if(Wa(e)||Wa(r))return R;let i=Ho(e.value,r.value);return i.valid?((Ga(e)||Ga(r))&&t.dirty(),{status:t.value,value:i.data}):(L(n,{code:I.invalid_intersection_types}),R)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([e,t])=>r(e,t)):r(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}};Uo.create=(e,t,n)=>new Uo({left:e,right:t,typeName:W.ZodIntersection,...B(n)});var Wo=class e extends V{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==F.array)return L(n,{code:I.invalid_type,expected:F.array,received:n.parsedType}),R;if(n.data.length<this._def.items.length)return L(n,{code:I.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:`array`}),R;!this._def.rest&&n.data.length>this._def.items.length&&(L(n,{code:I.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:`array`}),t.dirty());let r=[...n.data].map((e,t)=>{let r=this._def.items[t]||this._def.rest;return r?r._parse(new Qa(n,e,n.path,t)):null}).filter(e=>!!e);return n.common.async?Promise.all(r).then(e=>Va.mergeArray(t,e)):Va.mergeArray(t,r)}get items(){return this._def.items}rest(t){return new e({...this._def,rest:t})}};Wo.create=(e,t)=>{if(!Array.isArray(e))throw Error(`You must pass an array of schemas to z.tuple([ ... ])`);return new Wo({items:e,typeName:W.ZodTuple,rest:null,...B(t)})};var Go=class e extends V{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==F.object)return L(n,{code:I.invalid_type,expected:F.object,received:n.parsedType}),R;let r=[],i=this._def.keyType,a=this._def.valueType;for(let e in n.data)r.push({key:i._parse(new Qa(n,e,n.path,e)),value:a._parse(new Qa(n,n.data[e],n.path,e)),alwaysSet:e in n.data});return n.common.async?Va.mergeObjectAsync(t,r):Va.mergeObjectSync(t,r)}get element(){return this._def.valueType}static create(t,n,r){return n instanceof V?new e({keyType:t,valueType:n,typeName:W.ZodRecord,...B(r)}):new e({keyType:To.create(),valueType:t,typeName:W.ZodRecord,...B(n)})}},Ko=class extends V{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==F.map)return L(n,{code:I.invalid_type,expected:F.map,received:n.parsedType}),R;let r=this._def.keyType,i=this._def.valueType,a=[...n.data.entries()].map(([e,t],a)=>({key:r._parse(new Qa(n,e,n.path,[a,`key`])),value:i._parse(new Qa(n,t,n.path,[a,`value`]))}));if(n.common.async){let e=new Map;return Promise.resolve().then(async()=>{for(let n of a){let r=await n.key,i=await n.value;if(r.status===`aborted`||i.status===`aborted`)return R;(r.status===`dirty`||i.status===`dirty`)&&t.dirty(),e.set(r.value,i.value)}return{status:t.value,value:e}})}{let e=new Map;for(let n of a){let r=n.key,i=n.value;if(r.status===`aborted`||i.status===`aborted`)return R;(r.status===`dirty`||i.status===`dirty`)&&t.dirty(),e.set(r.value,i.value)}return{status:t.value,value:e}}}};Ko.create=(e,t,n)=>new Ko({valueType:t,keyType:e,typeName:W.ZodMap,...B(n)});var qo=class e extends V{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==F.set)return L(n,{code:I.invalid_type,expected:F.set,received:n.parsedType}),R;let r=this._def;r.minSize!==null&&n.data.size<r.minSize.value&&(L(n,{code:I.too_small,minimum:r.minSize.value,type:`set`,inclusive:!0,exact:!1,message:r.minSize.message}),t.dirty()),r.maxSize!==null&&n.data.size>r.maxSize.value&&(L(n,{code:I.too_big,maximum:r.maxSize.value,type:`set`,inclusive:!0,exact:!1,message:r.maxSize.message}),t.dirty());let i=this._def.valueType;function a(e){let n=new Set;for(let r of e){if(r.status===`aborted`)return R;r.status===`dirty`&&t.dirty(),n.add(r.value)}return{status:t.value,value:n}}let o=[...n.data.values()].map((e,t)=>i._parse(new Qa(n,e,n.path,t)));return n.common.async?Promise.all(o).then(e=>a(e)):a(o)}min(t,n){return new e({...this._def,minSize:{value:t,message:z.toString(n)}})}max(t,n){return new e({...this._def,maxSize:{value:t,message:z.toString(n)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}};qo.create=(e,t)=>new qo({valueType:e,minSize:null,maxSize:null,typeName:W.ZodSet,...B(t)});var Jo=class e extends V{constructor(){super(...arguments),this.validate=this.implement}_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==F.function)return L(t,{code:I.invalid_type,expected:F.function,received:t.parsedType}),R;function n(e,n){return za({data:e,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,Ra(),Fa].filter(e=>!!e),issueData:{code:I.invalid_arguments,argumentsError:n}})}function r(e,n){return za({data:e,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,Ra(),Fa].filter(e=>!!e),issueData:{code:I.invalid_return_type,returnTypeError:n}})}let i={errorMap:t.common.contextualErrorMap},a=t.data;if(this._def.returns instanceof es){let e=this;return Ua(async function(...t){let o=new Pa([]),s=await e._def.args.parseAsync(t,i).catch(e=>{throw o.addIssue(n(t,e)),o}),c=await Reflect.apply(a,this,s);return await e._def.returns._def.type.parseAsync(c,i).catch(e=>{throw o.addIssue(r(c,e)),o})})}{let e=this;return Ua(function(...t){let o=e._def.args.safeParse(t,i);if(!o.success)throw new Pa([n(t,o.error)]);let s=Reflect.apply(a,this,o.data),c=e._def.returns.safeParse(s,i);if(!c.success)throw new Pa([r(s,c.error)]);return c.data})}}parameters(){return this._def.args}returnType(){return this._def.returns}args(...t){return new e({...this._def,args:Wo.create(t).rest(Fo.create())})}returns(t){return new e({...this._def,returns:t})}implement(e){return this.parse(e)}strictImplement(e){return this.parse(e)}static create(t,n,r){return new e({args:t||Wo.create([]).rest(Fo.create()),returns:n||Fo.create(),typeName:W.ZodFunction,...B(r)})}},Yo=class extends V{get schema(){return this._def.getter()}_parse(e){let{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}};Yo.create=(e,t)=>new Yo({getter:e,typeName:W.ZodLazy,...B(t)});var Xo=class extends V{_parse(e){if(e.data!==this._def.value){let t=this._getOrReturnCtx(e);return L(t,{received:t.data,code:I.invalid_literal,expected:this._def.value}),R}return{status:`valid`,value:e.data}}get value(){return this._def.value}};Xo.create=(e,t)=>new Xo({value:e,typeName:W.ZodLiteral,...B(t)});function Zo(e,t){return new Qo({values:e,typeName:W.ZodEnum,...B(t)})}var Qo=class e extends V{constructor(){super(...arguments),Xa.set(this,void 0)}_parse(e){if(typeof e.data!=`string`){let t=this._getOrReturnCtx(e),n=this._def.values;return L(t,{expected:P.joinValues(n),received:t.parsedType,code:I.invalid_type}),R}if(Ja(this,Xa,`f`)||Ya(this,Xa,new Set(this._def.values),`f`),!Ja(this,Xa,`f`).has(e.data)){let t=this._getOrReturnCtx(e),n=this._def.values;return L(t,{received:t.data,code:I.invalid_enum_value,options:n}),R}return Ua(e.data)}get options(){return this._def.values}get enum(){let e={};for(let t of this._def.values)e[t]=t;return e}get Values(){let e={};for(let t of this._def.values)e[t]=t;return e}get Enum(){let e={};for(let t of this._def.values)e[t]=t;return e}extract(t,n=this._def){return e.create(t,{...this._def,...n})}exclude(t,n=this._def){return e.create(this.options.filter(e=>!t.includes(e)),{...this._def,...n})}};Xa=new WeakMap,Qo.create=Zo;var $o=class extends V{constructor(){super(...arguments),Za.set(this,void 0)}_parse(e){let t=P.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==F.string&&n.parsedType!==F.number){let e=P.objectValues(t);return L(n,{expected:P.joinValues(e),received:n.parsedType,code:I.invalid_type}),R}if(Ja(this,Za,`f`)||Ya(this,Za,new Set(P.getValidEnumValues(this._def.values)),`f`),!Ja(this,Za,`f`).has(e.data)){let e=P.objectValues(t);return L(n,{received:n.data,code:I.invalid_enum_value,options:e}),R}return Ua(e.data)}get enum(){return this._def.values}};Za=new WeakMap,$o.create=(e,t)=>new $o({values:e,typeName:W.ZodNativeEnum,...B(t)});var es=class extends V{unwrap(){return this._def.type}_parse(e){let{ctx:t}=this._processInputParams(e);return t.parsedType!==F.promise&&t.common.async===!1?(L(t,{code:I.invalid_type,expected:F.promise,received:t.parsedType}),R):Ua((t.parsedType===F.promise?t.data:Promise.resolve(t.data)).then(e=>this._def.type.parseAsync(e,{path:t.path,errorMap:t.common.contextualErrorMap})))}};es.create=(e,t)=>new es({type:e,typeName:W.ZodPromise,...B(t)});var ts=class extends V{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===W.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){let{status:t,ctx:n}=this._processInputParams(e),r=this._def.effect||null,i={addIssue:e=>{L(n,e),e.fatal?t.abort():t.dirty()},get path(){return n.path}};if(i.addIssue=i.addIssue.bind(i),r.type===`preprocess`){let e=r.transform(n.data,i);if(n.common.async)return Promise.resolve(e).then(async e=>{if(t.value===`aborted`)return R;let r=await this._def.schema._parseAsync({data:e,path:n.path,parent:n});return r.status===`aborted`?R:r.status===`dirty`||t.value===`dirty`?Ha(r.value):r});{if(t.value===`aborted`)return R;let r=this._def.schema._parseSync({data:e,path:n.path,parent:n});return r.status===`aborted`?R:r.status===`dirty`||t.value===`dirty`?Ha(r.value):r}}if(r.type===`refinement`){let e=e=>{let t=r.refinement(e,i);if(n.common.async)return Promise.resolve(t);if(t instanceof Promise)throw Error(`Async refinement encountered during synchronous parse operation. Use .parseAsync instead.`);return e};if(n.common.async===!1){let r=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return r.status===`aborted`?R:(r.status===`dirty`&&t.dirty(),e(r.value),{status:t.value,value:r.value})}return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(n=>n.status===`aborted`?R:(n.status===`dirty`&&t.dirty(),e(n.value).then(()=>({status:t.value,value:n.value}))))}if(r.type===`transform`){if(n.common.async===!1){let e=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!Ka(e))return e;let a=r.transform(e.value,i);if(a instanceof Promise)throw Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);return{status:t.value,value:a}}return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(e=>Ka(e)?Promise.resolve(r.transform(e.value,i)).then(e=>({status:t.value,value:e})):e)}P.assertNever(r)}};ts.create=(e,t,n)=>new ts({schema:e,typeName:W.ZodEffects,effect:t,...B(n)}),ts.createWithPreprocess=(e,t,n)=>new ts({schema:t,effect:{type:`preprocess`,transform:e},typeName:W.ZodEffects,...B(n)});var ns=class extends V{_parse(e){return this._getType(e)===F.undefined?Ua(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};ns.create=(e,t)=>new ns({innerType:e,typeName:W.ZodOptional,...B(t)});var rs=class extends V{_parse(e){return this._getType(e)===F.null?Ua(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};rs.create=(e,t)=>new rs({innerType:e,typeName:W.ZodNullable,...B(t)});var is=class extends V{_parse(e){let{ctx:t}=this._processInputParams(e),n=t.data;return t.parsedType===F.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}};is.create=(e,t)=>new is({innerType:e,typeName:W.ZodDefault,defaultValue:typeof t.default==`function`?t.default:()=>t.default,...B(t)});var as=class extends V{_parse(e){let{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},r=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return qa(r)?r.then(e=>({status:`valid`,value:e.status===`valid`?e.value:this._def.catchValue({get error(){return new Pa(n.common.issues)},input:n.data})})):{status:`valid`,value:r.status===`valid`?r.value:this._def.catchValue({get error(){return new Pa(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}};as.create=(e,t)=>new as({innerType:e,typeName:W.ZodCatch,catchValue:typeof t.catch==`function`?t.catch:()=>t.catch,...B(t)});var os=class extends V{_parse(e){if(this._getType(e)!==F.nan){let t=this._getOrReturnCtx(e);return L(t,{code:I.invalid_type,expected:F.nan,received:t.parsedType}),R}return{status:`valid`,value:e.data}}};os.create=e=>new os({typeName:W.ZodNaN,...B(e)});var ss=Symbol(`zod_brand`),cs=class extends V{_parse(e){let{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}},ls=class e extends V{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{let e=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return e.status===`aborted`?R:e.status===`dirty`?(t.dirty(),Ha(e.value)):this._def.out._parseAsync({data:e.value,path:n.path,parent:n})})();{let e=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return e.status===`aborted`?R:e.status===`dirty`?(t.dirty(),{status:`dirty`,value:e.value}):this._def.out._parseSync({data:e.value,path:n.path,parent:n})}}static create(t,n){return new e({in:t,out:n,typeName:W.ZodPipeline})}},us=class extends V{_parse(e){let t=this._def.innerType._parse(e),n=e=>(Ka(e)&&(e.value=Object.freeze(e.value)),e);return qa(t)?t.then(e=>n(e)):n(t)}unwrap(){return this._def.innerType}};us.create=(e,t)=>new us({innerType:e,typeName:W.ZodReadonly,...B(t)});function ds(e,t){let n=typeof e==`function`?e(t):typeof e==`string`?{message:e}:e;return typeof n==`string`?{message:n}:n}function fs(e,t={},n){return e?Po.create().superRefine((r,i)=>{let a=e(r);if(a instanceof Promise)return a.then(e=>{if(!e){let e=ds(t,r),a=e.fatal??n??!0;i.addIssue({code:`custom`,...e,fatal:a})}});if(!a){let e=ds(t,r),a=e.fatal??n??!0;i.addIssue({code:`custom`,...e,fatal:a})}}):Po.create()}var ps={object:Bo.lazycreate},W;(function(e){e.ZodString=`ZodString`,e.ZodNumber=`ZodNumber`,e.ZodNaN=`ZodNaN`,e.ZodBigInt=`ZodBigInt`,e.ZodBoolean=`ZodBoolean`,e.ZodDate=`ZodDate`,e.ZodSymbol=`ZodSymbol`,e.ZodUndefined=`ZodUndefined`,e.ZodNull=`ZodNull`,e.ZodAny=`ZodAny`,e.ZodUnknown=`ZodUnknown`,e.ZodNever=`ZodNever`,e.ZodVoid=`ZodVoid`,e.ZodArray=`ZodArray`,e.ZodObject=`ZodObject`,e.ZodUnion=`ZodUnion`,e.ZodDiscriminatedUnion=`ZodDiscriminatedUnion`,e.ZodIntersection=`ZodIntersection`,e.ZodTuple=`ZodTuple`,e.ZodRecord=`ZodRecord`,e.ZodMap=`ZodMap`,e.ZodSet=`ZodSet`,e.ZodFunction=`ZodFunction`,e.ZodLazy=`ZodLazy`,e.ZodLiteral=`ZodLiteral`,e.ZodEnum=`ZodEnum`,e.ZodEffects=`ZodEffects`,e.ZodNativeEnum=`ZodNativeEnum`,e.ZodOptional=`ZodOptional`,e.ZodNullable=`ZodNullable`,e.ZodDefault=`ZodDefault`,e.ZodCatch=`ZodCatch`,e.ZodPromise=`ZodPromise`,e.ZodBranded=`ZodBranded`,e.ZodPipeline=`ZodPipeline`,e.ZodReadonly=`ZodReadonly`})(W||={});var ms=(e,t={message:`Input not instance of ${e.name}`})=>fs(t=>t instanceof e,t),hs=To.create,gs=Do.create,_s=os.create,vs=Oo.create,ys=ko.create,bs=Ao.create,xs=jo.create,Ss=Mo.create,Cs=No.create,ws=Po.create,Ts=Fo.create,Es=Io.create,Ds=Lo.create,Os=Ro.create,ks=Bo.create,As=Bo.strictCreate,js=Vo.create,Ms=U.create,Ns=Uo.create,Ps=Wo.create,Fs=Go.create,Is=Ko.create,Ls=qo.create,Rs=Jo.create,zs=Yo.create,Bs=Xo.create,Vs=Qo.create,Hs=$o.create,Us=es.create,Ws=ts.create,Gs=ns.create,Ks=rs.create,qs=ts.createWithPreprocess,Js=ls.create,Ys=Object.freeze({__proto__:null,defaultErrorMap:Fa,setErrorMap:La,getErrorMap:Ra,makeIssue:za,EMPTY_PATH:Ba,addIssueToContext:L,ParseStatus:Va,INVALID:R,DIRTY:Ha,OK:Ua,isAborted:Wa,isDirty:Ga,isValid:Ka,isAsync:qa,get util(){return P},get objectUtil(){return ja},ZodParsedType:F,getParsedType:Ma,ZodType:V,datetimeRegex:xo,ZodString:To,ZodNumber:Do,ZodBigInt:Oo,ZodBoolean:ko,ZodDate:Ao,ZodSymbol:jo,ZodUndefined:Mo,ZodNull:No,ZodAny:Po,ZodUnknown:Fo,ZodNever:Io,ZodVoid:Lo,ZodArray:Ro,ZodObject:Bo,ZodUnion:Vo,ZodDiscriminatedUnion:U,ZodIntersection:Uo,ZodTuple:Wo,ZodRecord:Go,ZodMap:Ko,ZodSet:qo,ZodFunction:Jo,ZodLazy:Yo,ZodLiteral:Xo,ZodEnum:Qo,ZodNativeEnum:$o,ZodPromise:es,ZodEffects:ts,ZodTransformer:ts,ZodOptional:ns,ZodNullable:rs,ZodDefault:is,ZodCatch:as,ZodNaN:os,BRAND:ss,ZodBranded:cs,ZodPipeline:ls,ZodReadonly:us,custom:fs,Schema:V,ZodSchema:V,late:ps,get ZodFirstPartyTypeKind(){return W},coerce:{string:e=>To.create({...e,coerce:!0}),number:e=>Do.create({...e,coerce:!0}),boolean:e=>ko.create({...e,coerce:!0}),bigint:e=>Oo.create({...e,coerce:!0}),date:e=>Ao.create({...e,coerce:!0})},any:ws,array:Os,bigint:vs,boolean:ys,date:bs,discriminatedUnion:Ms,effect:Ws,enum:Vs,function:Rs,instanceof:ms,intersection:Ns,lazy:zs,literal:Bs,map:Is,nan:_s,nativeEnum:Hs,never:Es,null:Cs,nullable:Ks,number:gs,object:ks,oboolean:()=>ys().optional(),onumber:()=>gs().optional(),optional:Gs,ostring:()=>hs().optional(),pipeline:Js,preprocess:qs,promise:Us,record:Fs,set:Ls,strictObject:As,string:hs,symbol:xs,transformer:Ws,tuple:Ps,undefined:Ss,union:js,unknown:Ts,void:Ds,NEVER:R,ZodIssueCode:I,quotelessJson:Na,ZodError:Pa}),Xs={name:`@imgly/background-removal`,version:`1.7.0`,description:`Background Removal in the Browser`,keywords:[`background-removal`,`client-side`,`data-privacy`,`image-segmentation`,`image-matting`,`onnx`],repository:{type:`git`,url:`git+https://github.com/imgly/background-removal-js.git`},license:`SEE LICENSE IN LICENSE.md`,author:{name:`IMG.LY GmbH`,email:`support@img.ly`,url:`https://img.ly`},bugs:{email:`support@img.ly`},source:`./src/index.ts`,main:`./dist/index.cjs`,module:`./dist/index.mjs`,types:`./dist/src/index.d.ts`,exports:{".":{require:`./dist/index.cjs`,import:`./dist/index.mjs`,types:`./dist/src/index.d.ts`}},homepage:`https://img.ly/showcases/cesdk/web/background-removal`,files:[`LICENSE.md`,`README.md`,`CHANGELOG.md`,`ThirdPartyLicenses.json`,`dist/`,`bin/`],scripts:{start:`pnpm run watch`,clean:`npx rimraf dist`,test:`true`,resources:`node ../../scripts/package-resources.mjs`,"changelog:create":`node ../../scripts/changelog/changelog-create.mjs`,"changelog:generate":`node ../../scripts/changelog/changelog-generate.mjs`,build:`pnpm run clean && pnpm run types && pnpm run resources && pnpm run changelog:generate && node scripts/build.mjs`,types:` npx tsc --declaration --emitDeclarationOnly --declarationDir dist --declarationMap`,watch:`pnpm run clean && pnpm run resources && pnpm run changelog:generate && node scripts/watch.mjs`,"publish:latest":`pnpm publish --tag latest --access public`,"publish:next":`pnpm publish --tag next --access public`,"package:pack":`pnpm pack . --pack-destination ../../releases`,"check:all":`pnpm run check:pretty`,"check:pretty":`prettier --list-different './src/**/*.{ts,tsx}'`,pretty:`prettier --write './src/**/*.{ts,tsx}'`},dependencies:{"lodash-es":`^4.17.21`,ndarray:`~1.0.0`,zod:`^3.23.8`},peerDependencies:{"onnxruntime-web":`1.21.0`},devDependencies:{"@types/lodash-es":`^4.17.12`,"@types/ndarray":`~1.0.14`,"@types/node":`~20.3.0`,assert:`~2.0.0`,esbuild:`~0.18.0`,glob:`~10.3.0`,"npm-dts":`~1.3.0`,process:`~0.11.0`,"ts-loader":`~9.4.0`,tslib:`~2.5.0`,typescript:`~5.1.0`,util:`~0.12.0`,webpack:`~5.85.0`,"webpack-cli":`~5.1.0`}},Zs=Ys.object({publicPath:Ys.string().optional().describe(`The public path to the wasm files and the onnx model.`).default("https://staticimgly.com/@imgly/background-removal-data/${PACKAGE_VERSION}/dist/").transform(e=>e.replace("${PACKAGE_NAME}",Xs.name).replace("${PACKAGE_VERSION}",Xs.version)),debug:Ys.boolean().default(!1).describe(`Whether to enable debug logging.`),rescale:Ys.boolean().default(!0).describe(`Whether to rescale the image.`),device:Ys.enum([`cpu`,`gpu`]).default(`cpu`).describe(`The device to run the model on.`),proxyToWorker:Ys.boolean().default(!1).describe(`Whether to proxy inference to a web worker.`),fetchArgs:Ys.any().default({}).describe(`Arguments to pass to fetch when loading the model.`),progress:Ys.function().args(Ys.string(),Ys.number(),Ys.number()).returns(Ys.void()).describe(`Progress callback.`).optional(),model:Ys.preprocess(e=>{switch(e){case`large`:return`isnet`;case`small`:return`isnet_quint8`;case`medium`:return`isnet_fp16`;default:return e}},Ys.enum([`isnet`,`isnet_fp16`,`isnet_quint8`])).default(`medium`),output:Ys.object({format:Ys.enum([`image/png`,`image/jpeg`,`image/webp`,`image/x-rgba8`,`image/x-alpha8`]).default(`image/png`),quality:Ys.number().default(.8)}).default({})}).default({}).transform(e=>(e.debug&&console.log(`Config:`,e),e.debug&&!e.progress&&(e.progress=e.progress??((e,t,n)=>{console.debug(`Downloading ${e}: ${t} of ${n}`)}),crossOriginIsolated||e.debug&&console.debug(`Cross-Origin-Isolated is not enabled. Performance will be degraded. Please see  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer.`)),e));function Qs(e){return Zs.parse(e??{})}var $s=mr(_r());async function ec(e){e.debug&&console.debug(`Loading model...`,e.model);let t=e.model;return await ka(await(await Ea(`/models/${t}`,e)).arrayBuffer(),e)}async function tc(e){e=Qs(e);let t=await ec(e);return{config:e,session:{base:t}}}async function nc(e,t,n){let r=1024,[i,a,o]=e.shape,s=_a(e,r,r,!1),c=va(s),l=await Aa(n.base,[[`input`,c]],[`output`],t),u=ba((0,$s.default)(l[0].data,[r,r,1]));return t.rescale?(u=_a(u,a,i,!1),[u,e]):[u,s]}var rc=la(tc,e=>JSON.stringify(e));async function ic(e){await rc(e)}async function ac(e,t){let{config:n,session:r}=await rc(t);n.progress&&n.progress(`compute:decode`,0,4);let i=await ya(e,n);n.progress?.(`compute:inference`,1,4);let[a,o]=await nc(i,n,r);n.progress?.(`compute:mask`,2,4);let s=o,[c,l]=s.shape,u=c*l;for(let e=0;e<u;e+=1)s.data[4*e+3]=a.data[e];n.progress?.(`compute:encode`,3,4);let d=await fa(s,n.output.quality,n.output.format);return n.progress?.(`compute:encode`,4,4),d}var oc=`/national/assets/Volunteer-T6PwVn6z.jpeg`,sc=`https://script.google.com/macros/s/AKfycbwpKDWxuE7yq5sK7rRna8syUKWsK7sJgJAndDo-OqScHoMxFZMXnE7oVF-zFyXzqFykiQ/exec`,cc=`invitation_user_id`,lc=`invitation_bg_removal_ms`,uc=9e3,dc=11e3,fc=1.25,pc={model:`isnet_quint8`,device:`cpu`,output:{format:`image/png`}},mc=`
let libPromise = null;

const loadLib = () => {
  if (!libPromise) {
    libPromise = import("https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm");
  }
  return libPromise;
};

self.onmessage = async (event) => {
  const { id, type, blob, config } = event.data;

  try {
    const lib = await loadLib();

    if (type === "preload") {
      await lib.preload(config);
      self.postMessage({ id, ok: true });
      return;
    }

    const result = await lib.removeBackground(blob, config);
    self.postMessage({ id, ok: true, blob: result });
  } catch (error) {
    self.postMessage({
      id,
      ok: false,
      error: String((error && error.message) || error),
    });
  }
};
`,hc={left:.06,top:.215,width:.421,height:.44},gc={left:.04,top:.655,width:.47,height:.075},_c=3,vc=e=>{let t=e.replace(/\s+/g,` `),n=/\s$/.test(t),r=t.trim().split(` `).filter(Boolean);return r.length===0?n?``:t.trimStart():r.length>_c?r.slice(0,_c).join(` `):r.length===_c&&n?r.join(` `):n?`${r.join(` `)} `:r.join(` `)},yc=e=>e.trim().split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length===3,bc=()=>{let e=localStorage.getItem(cc);return e||(e=typeof crypto<`u`&&crypto.randomUUID?crypto.randomUUID():`user-`+Date.now()+`-`+Math.random().toString(36).slice(2),localStorage.setItem(cc,e)),e},xc=()=>{try{let e=Number(localStorage.getItem(lc));if(e&&e>=1500&&e<=6e4)return e}catch{}return uc},Sc=e=>{try{let t=Math.max(1500,Math.min(6e4,Math.round(e)));localStorage.setItem(lc,String(t))}catch{}},Cc=e=>new Promise((t,n)=>{let r=new FileReader;r.onloadend=()=>t(r.result),r.onerror=()=>n(Error(`تعذر قراءة الصورة`)),r.readAsDataURL(e)}),wc=async(e,t)=>{let n=bc(),r=t?await Cc(t):``,i={userId:n,name:e.trim(),imageData:r,invitationType:`volunteer`};await fetch(sc,{method:`POST`,mode:`no-cors`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify(i)})},Tc=(e=30)=>new Promise(t=>{setTimeout(t,e)});function Ec(){let e=xt(),t=(0,v.useRef)(null),n=(0,v.useRef)(null),r=(0,v.useRef)(null),i=(0,v.useRef)(null),a=(0,v.useRef)(!1),o=(0,v.useRef)(null),s=(0,v.useRef)(0),c=(0,v.useRef)(null),l=(0,v.useRef)(null),u=(0,v.useRef)(null),d=(0,v.useRef)(!1),f=(0,v.useRef)(new Map),p=(0,v.useRef)(0),[m,h]=(0,v.useState)(!1),[g,_]=(0,v.useState)(null),[y,b]=(0,v.useState)(``),[x,S]=(0,v.useState)(!1),[ee,te]=(0,v.useState)(0),[C,w]=(0,v.useState)(!1),[T,ne]=(0,v.useState)(!1),E=e=>{let t=Math.max(0,Math.min(100,Math.round(e)));s.current=t,te(t)},re=()=>{if(d.current)return null;if(l.current)return l.current;try{let e=URL.createObjectURL(new Blob([mc],{type:`text/javascript`}));u.current=e;let t=new Worker(e,{type:`module`});return t.onmessage=e=>{let{id:t,ok:n,blob:r,error:i}=e.data||{},a=f.current.get(t);a&&(f.current.delete(t),n?a.resolve(r):a.reject(Error(i||`Worker error`)))},t.onerror=e=>{console.warn(`Worker error, falling back to main thread:`,e),d.current=!0,l.current=null,f.current.forEach(e=>e.reject(Error(`Worker crashed`))),f.current.clear()},l.current=t,t}catch(e){return console.warn(`Worker not available:`,e),d.current=!0,null}},ie=(e,t)=>new Promise((n,r)=>{let i=re();if(!i){r(Error(`No worker`));return}let a=++p.current;f.current.set(a,{resolve:n,reject:r}),i.postMessage({id:a,type:e,blob:t,config:pc})}),ae=()=>(i.current||=ie(`preload`).catch(e=>(console.warn(`Worker preload failed, using main thread:`,e),d.current=!0,ic(pc))).catch(e=>{console.warn(`Model preload:`,e),i.current=null}),i.current),oe=async e=>{if(!d.current)try{let t=await ie(`remove`,e);if(t&&t.size>0)return t}catch(e){console.warn(`Worker removal failed, using main thread:`,e),d.current=!0}return ac(e,pc)},se=()=>{o.current&&=(clearTimeout(o.current),null)},ce=()=>{se();let e=xc(),t=Math.max(dc,e*fc)/95;E(1);let n=e=>e<95?t:t*(1.4+(e-95)*.6),r=()=>{let e=s.current;if(e<99){let t=e+1;E(t),o.current=setTimeout(r,n(t))}else if(e===99){if(c.current){E(100);let e=c.current;c.current=null,o.current=setTimeout(()=>{o.current=null,e()},150)}else o.current=setTimeout(r,100)}};o.current=setTimeout(r,t)};(0,v.useEffect)(()=>{let e=!0;ae();let t=new Image;t.src=oc;let n=()=>{t.decode?t.decode().catch(()=>{}).finally(()=>{e&&h(!0)}):e&&h(!0)};return t.complete?n():(t.onload=n,t.onerror=()=>{e&&h(!0)}),()=>{e=!1,c.current=null,se(),r.current&&URL.revokeObjectURL(r.current),l.current&&=(l.current.terminate(),null),u.current&&=(URL.revokeObjectURL(u.current),null)}},[]);let le=e=>new Promise((t,n)=>{let r=new Image,i=URL.createObjectURL(e);r.onload=()=>{URL.revokeObjectURL(i);let e=typeof window<`u`&&window.innerWidth<=599?448:768,a=r.naturalWidth||r.width,o=r.naturalHeight||r.height;if(a>e||o>e){let t=Math.min(e/a,e/o);a=Math.max(1,Math.round(a*t)),o=Math.max(1,Math.round(o*t))}let s=document.createElement(`canvas`);s.width=a,s.height=o;let c=s.getContext(`2d`);c.clearRect(0,0,a,o),c.drawImage(r,0,0,a,o),s.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز الصورة`))},`image/png`,.9)},r.onerror=()=>{URL.revokeObjectURL(i),n(Error(`تعذر قراءة الصورة`))},r.src=i}),ue=async e=>{let n=e.target.files?.[0];if(!n||a.current)return;if(!n.type.startsWith(`image/`)){alert(`من فضلك اختاري صورة صحيحة.`),e.target.value=``;return}a.current=!0,c.current=null,S(!0),ce();let i=Date.now(),o=!1,s=null;try{await Tc(30);let e=await le(n);await Tc(30),await ae();let t=await oe(e);if(!t||t.size===0)throw Error(`Empty background removal result`);r.current&&URL.revokeObjectURL(r.current),s=URL.createObjectURL(t),r.current=s,o=!0,Sc(Date.now()-i)}catch(e){console.error(`Photo processing error:`,e),alert(`حصلت مشكلة أثناء معالجة الصورة. حاولي مرة تانية.`)}finally{t.current&&(t.current.value=``),o&&s?c.current=()=>{_(s),a.current=!1,S(!1),setTimeout(()=>E(0),120)}:(c.current=null,se(),E(0),a.current=!1,S(!1))}},de=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`تعذر تحميل الصورة`)),r.src=e}),fe=(e,t,n,r)=>{let i=n*hc.left,a=r*hc.top,o=n*hc.width,s=r*hc.height,c=t.naturalWidth||t.width,l=t.naturalHeight||t.height,u=Math.max(o/c,s/l),d=c*u,f=l*u,p=i+(o-d)/2,m=a,h=n/500*14;e.save(),e.beginPath(),e.roundRect(i,a,o,s,h),e.clip(),e.drawImage(t,p,m,d,f),e.restore()},pe=async()=>{let e=y.trim().replace(/\s+/g,` `);if(!r.current)return alert(`من فضلك ارفعي صورتك أولًا.`),null;if(!e)return alert(`من فضلك اكتبي اسمك ثلاثي.`),n.current?.focus(),null;if(!yc(e))return alert(`من فضلك اكتبي الاسم ثلاثي (ثلاث كلمات).`),n.current?.focus(),null;let t=await de(oc),i=document.createElement(`canvas`);i.width=t.naturalWidth,i.height=t.naturalHeight;let a=i.getContext(`2d`);a.drawImage(t,0,0,i.width,i.height);let o=await de(r.current);fe(a,o,i.width,i.height);let s=i.width*(gc.left+gc.width/2),c=i.height*(gc.top+gc.height/2),l=i.width*gc.width*.94,u=i.width*.056;for(a.save(),a.direction=`rtl`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#FFFFFF`,a.shadowColor=`rgba(0,0,0,0.32)`,a.shadowBlur=3,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;a.measureText(e).width>l&&u>i.width*.025;)--u,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;return a.fillText(e,s,c,l),a.restore(),i},me=e=>new Promise((t,n)=>{e.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز صورة الدعوة`))},`image/png`)});return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`style`,{children:`
        html,
        body {
          overflow-y: auto !important;
          overflow-x: hidden !important;
          -webkit-overflow-scrolling: touch;
          touch-action: pan-y;
        }

        .volunteer-page,
        .volunteer-page *,
        .volunteer-page *::before,
        .volunteer-page *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .volunteer-page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: clip;
          overflow-y: visible;
          overflow-anchor: none;
          touch-action: pan-y;
          color: #ffffff;
          font-family: Arial, Tahoma, sans-serif;
          direction: rtl;
          background: #102B50;
          isolation: isolate;
        }

        .volunteer-page button,
        .volunteer-page input {
          font-family: inherit;
        }

        .volunteer-page .page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: clip;
          overflow-y: visible;
          overflow-anchor: none;
          touch-action: pan-y;
          color: #ffffff;
          background: linear-gradient(
            135deg,
            #102945 0%,
            #17395d 38%,
            #1c4268 65%,
            #102945 100%
          );
          padding-bottom: 40px;
          isolation: isolate;
        }

        .volunteer-page .content-reveal {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.25s ease, visibility 0.25s ease;
        }

        .volunteer-page .content-reveal.is-ready {
          opacity: 1;
          visibility: visible;
        }

        .volunteer-page .initial-loader {
          position: fixed;
          inset: 0;
          z-index: 20;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(
            135deg,
            #102945 0%,
            #17395d 38%,
            #1c4268 65%,
            #102945 100%
          );
          color: #E8C779;
          font-size: 15px;
          font-weight: 800;
          opacity: 1;
          pointer-events: all;
          transition: opacity 0.22s ease;
        }

        .volunteer-page .initial-loader.is-hidden {
          opacity: 0;
          pointer-events: none;
        }

        .volunteer-page .background-art {
          position: absolute;
          inset: 0;
          z-index: -1;
          overflow: hidden;
          pointer-events: none;
        }

        .volunteer-page .art-wave {
          position: absolute;
          width: 150%;
          height: 280px;
          left: -25%;
          border-radius: 48% 52% 0 0 / 35% 40% 0 0;
          transform: rotate(-9deg);
        }

        .volunteer-page .art-wave-one {
          top: -190px;
          background: linear-gradient(
            120deg,
            rgba(64, 104, 145, 0.34),
            rgba(24, 58, 91, 0.08)
          );
          border-bottom: 2px solid rgba(222, 185, 112, 0.42);
          box-shadow:
            0 8px 0 -6px rgba(222, 185, 112, 0.20),
            0 17px 0 -15px rgba(255, 255, 255, 0.13);
        }

        .volunteer-page .art-wave-two {
          top: -155px;
          left: -30%;
          transform: rotate(-5deg);
          border-bottom: 1px solid rgba(255, 255, 255, 0.17);
          background: linear-gradient(
            100deg,
            rgba(255, 255, 255, 0.055),
            transparent 55%
          );
        }

        .volunteer-page .art-wave-three {
          width: 145%;
          height: 300px;
          left: -20%;
          bottom: -215px;
          transform: rotate(8deg);
          border-top: 2px solid rgba(218, 177, 99, 0.40);
          background: linear-gradient(
            130deg,
            rgba(45, 83, 121, 0.16),
            rgba(13, 36, 62, 0.32)
          );
          box-shadow:
            0 -8px 0 -6px rgba(218, 177, 99, 0.18),
            0 -17px 0 -15px rgba(255, 255, 255, 0.12);
        }

        .volunteer-page .art-wave-four {
          width: 150%;
          height: 260px;
          left: -28%;
          bottom: -205px;
          transform: rotate(4deg);
          border-top: 1px solid rgba(255, 255, 255, 0.18);
        }

        .volunteer-page .art-ribbon {
          position: absolute;
          width: 520px;
          height: 95px;
          border-top: 2px solid rgba(218, 177, 99, 0.34);
          border-radius: 50%;
          transform: rotate(-28deg);
        }

        .volunteer-page .art-ribbon-one {
          top: 23%;
          right: -390px;
          box-shadow: 0 -7px 0 -6px rgba(255, 255, 255, 0.15);
        }

        .volunteer-page .art-ribbon-two {
          bottom: 22%;
          left: -390px;
          box-shadow: 0 -7px 0 -6px rgba(255, 255, 255, 0.15);
        }

        .volunteer-page .art-glow {
          position: absolute;
          width: 600px;
          height: 400px;
          border-radius: 50%;
          filter: blur(75px);
          opacity: 0.16;
        }

        .volunteer-page .art-glow-one {
          top: 10%;
          left: -350px;
          background: #426b91;
        }

        .volunteer-page .art-glow-two {
          bottom: 5%;
          right: -350px;
          background: #b18a48;
          opacity: 0.12;
        }

        .volunteer-page .main-content {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 30px 15px;
          position: relative;
          z-index: 1;
        }

        .volunteer-page .page-header {
          width: 100%;
          max-width: 820px;
          min-height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          margin-bottom: 28px;
        }

        .volunteer-page .home-btn {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-width: 112px;
          border: 1px solid #d2a33e;
          border-radius: 11px;
          padding: 9px 13px;
          color: #edce83;
          background: linear-gradient(135deg, #1c4268, #102945);
          box-shadow: 0 5px 14px rgba(3, 12, 27, 0.25);
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
          transition: background .25s ease, color .25s ease,
            border-color .25s ease, box-shadow .25s ease,
            transform .25s ease;
        }

        .volunteer-page .home-btn:hover {
          background: linear-gradient(135deg, #edce83, #d2a33e);
          color: #142e4d;
          border-color: #f3d994;
          transform: translateY(calc(-50% - 2px));
          box-shadow: 0 7px 17px rgba(3, 12, 27, 0.32);
        }

        .volunteer-page .home-btn:active {
          background: linear-gradient(135deg, #d2a33e, #edce83);
          color: #142e4d;
        }

        .volunteer-page .home-icon {
          width: 17px;
          height: 17px;
          flex-shrink: 0;
        }

        .volunteer-page .page-title-group {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .volunteer-page .page-title {
          width: 100%;
          padding: 0 135px;
          color: #E8C779;
          font-size: clamp(19px, 2.5vw, 24px);
          font-weight: 800;
          line-height: 1.6;
          text-align: center;
          text-shadow: 0 2px 7px rgba(3, 12, 27, 0.35);
        }

        .volunteer-page .page-subtitle {
          width: 100%;
          padding: 0 135px;
          color: #f3e2b3;
          font-size: clamp(13px, 1.5vw, 15.5px);
          font-weight: 700;
          line-height: 1.5;
          text-align: center;
          text-shadow: 0 2px 6px rgba(3, 12, 27, 0.32);
        }

        .volunteer-page .title-line {
          display: inline;
        }

        .volunteer-page .card-container {
          width: min(100%, 390px);
          position: relative;
          margin: 0 auto;
          padding: 0;
          overflow: hidden;
          border-radius: 15px;
          box-shadow:
            0 12px 28px rgba(3, 12, 27, 0.28),
            0 3px 8px rgba(3, 12, 27, 0.16);
        }

        .volunteer-page .invitation {
          width: 100%;
          position: relative;
          overflow: hidden;
          border-radius: 14px;
          background: #ffffff;
          isolation: isolate;
        }

        .volunteer-page .invitation-background {
          position: relative;
          width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
          border-radius: inherit;
        }

        .volunteer-page .photo-area {
          position: absolute;
          top: ${hc.top*100}%;
          left: ${hc.left*100}%;
          width: ${hc.width*100}%;
          height: ${hc.height*100}%;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 12px;
          isolation: isolate;
        }

        .volunteer-page .photo-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 9px;
          cursor: pointer;
          color: #17366d;
          background: rgba(255,255,255,.90);
          border: 2px dashed #d2a33e;
          border-radius: 12px;
          overflow: hidden;
          text-align: center;
          padding: 8px;
          font-size: clamp(11px, 2.2vw, 15px);
          font-weight: 800;
        }

        .volunteer-page .photo-placeholder svg {
          width: 35px;
          height: 35px;
        }

        .volunteer-page .user-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
          border-radius: 12px;
          overflow: hidden;
        }

        .volunteer-page .photo-loading {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: rgba(255,255,255,.92);
          color: #17366d;
          font-size: 14px;
          font-weight: 800;
          border-radius: 12px;
          overflow: hidden;
          touch-action: pan-y;
        }

        .volunteer-page .loading-camera {
          width: 32px;
          height: 32px;
        }

        .volunteer-page .loading-percent {
          color: #b58a35;
          font-size: 15px;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }

        .volunteer-page .name-area {
          position: absolute;
          top: ${gc.top*100}%;
          left: ${gc.left*100}%;
          width: ${gc.width*100}%;
          height: ${gc.height*100}%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .volunteer-page .name-input {
          width: 100%;
          height: 100%;
          border: 0;
          outline: none;
          background: transparent;
          color: #ffffff;
          text-align: center;
          font-family: Arial, Tahoma, sans-serif;
          font-size: clamp(12px, 2.2vw, 17px);
          font-weight: 800;
          padding: 0 8px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .volunteer-page .name-input::placeholder {
          color: rgba(255,255,255,.75);
          font-size: clamp(12px, 2.1vw, 16px);
          opacity: 1;
        }

        .volunteer-page .action-buttons {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 42px;
        }

        .volunteer-page .action-btn {
          min-width: 152px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 25px;
          padding: 12px 22px;
          color: #142e4d;
          background: linear-gradient(
            135deg,
            #edce83,
            #d2a33e
          );
          box-shadow: 0 4px 10px rgba(3, 12, 27, 0.16);
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          transition: all .25s ease;
        }

        .volunteer-page .action-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 7px 15px rgba(3, 12, 27, 0.25);
        }

        .volunteer-page .action-btn:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        @media (min-width: 901px) {
          .volunteer-page .main-content {
            padding-top: 35px;
          }

          .volunteer-page .page-header {
            max-width: 820px;
            margin-bottom: 30px;
          }

          .volunteer-page .card-container {
            width: min(100%, 390px);
          }

          .volunteer-page .page-title {
            font-size: 24px;
          }

          .volunteer-page .page-subtitle {
            font-size: 15.5px;
          }

          .volunteer-page .home-btn {
            min-width: 115px;
            padding: 9px 14px;
            font-size: 12px;
          }

          .volunteer-page .home-icon {
            width: 17px;
            height: 17px;
          }

          .volunteer-page .name-input {
            font-size: 16.5px;
          }

          .volunteer-page .name-input::placeholder {
            font-size: 15.5px;
          }

          .volunteer-page .action-btn {
            font-size: 15px;
          }

          .volunteer-page .action-buttons {
            margin-top: 42px;
          }
        }

        @media (min-width: 600px) and (max-width: 900px) {
          .volunteer-page .main-content {
            padding: 30px 18px;
          }

          .volunteer-page .page-header {
            width: 100%;
            max-width: 720px;
            margin-bottom: 28px;
          }

          .volunteer-page .home-btn {
            min-width: 108px;
            padding: 8px 12px;
            font-size: 12px;
          }

          .volunteer-page .home-icon {
            width: 16px;
            height: 16px;
          }

          .volunteer-page .page-title {
            padding: 0 125px;
            font-size: 21px;
          }

          .volunteer-page .page-subtitle {
            padding: 0 125px;
            font-size: 14px;
          }

          .volunteer-page .card-container {
            width: min(88%, 350px);
          }

          .volunteer-page .name-input {
            font-size: clamp(10.5px, 1.9vw, 14px);
            padding: 0 5px;
          }

          .volunteer-page .name-input::placeholder {
            font-size: clamp(10.5px, 1.85vw, 13.5px);
          }

          .volunteer-page .action-btn {
            font-size: 14.5px;
          }

          .volunteer-page .action-buttons {
            margin-top: 40px;
          }
        }

        /* تعديلات الموبايل فقط */
        @media (max-width: 599px) {
          .volunteer-page .initial-loader {
            font-size: 20px;
            font-weight: 900;
          }

          .volunteer-page .main-content {
            padding: 34px 10px 48px;
          }

          .volunteer-page .page-header {
            width: 100%;
            min-height: auto;
            display: flex;
            flex-direction: column;
            align-items: stretch;
            justify-content: flex-start;
            margin-bottom: 36px;
            gap: 20px;
          }

          .volunteer-page .home-btn {
            order: 1;
            position: relative;
            top: auto;
            right: auto;
            align-self: flex-start;
            transform: none;
            min-width: 106px;
            width: fit-content;
            padding: 5px 9px;
            gap: 7px;
            font-size: 14px;
            border-radius: 10px;
          }

          .volunteer-page .home-btn:hover {
            transform: translateY(-2px);
          }

          .volunteer-page .home-icon {
            width: 18px;
            height: 18px;
          }

          .volunteer-page .page-title-group {
            order: 2;
            gap: 8px;
          }

          .volunteer-page .page-title {
            width: 100%;
            max-width: 100%;
            padding: 0 2px;
            margin: 10px auto 0;
            font-size: clamp(22px, 5.6vw, 26px);
            font-weight: 900;
            line-height: 1.4;
            white-space: nowrap;
            text-align: center;
          }

          .volunteer-page .page-subtitle {
            width: 100%;
            max-width: 100%;
            padding: 0 4px;
            margin: 0 auto;
            font-size: 15px;
            font-weight: 800;
            line-height: 1.4;
            text-align: center;
          }

          .volunteer-page .title-line {
            display: inline;
          }

          .volunteer-page .card-container {
            width: calc(min(90%, 324px) + 2px);
            margin-top: 16px;
            border-radius: 13px;
          }

          .volunteer-page .invitation {
            width: 100%;
            border-radius: 12px;
          }

          .volunteer-page .invitation-background {
            width: 100%;
            height: auto;
            min-height: 0;
            object-fit: contain;
          }

          .volunteer-page .photo-area,
          .volunteer-page .photo-placeholder,
          .volunteer-page .photo-loading,
          .volunteer-page .user-photo {
            border-radius: 10px;
          }

          .volunteer-page .photo-placeholder {
            gap: 6px;
            font-size: clamp(10.5px, 2.8vw, 13px);
            padding: 6px;
          }

          .volunteer-page .photo-placeholder svg {
            width: 28px;
            height: 28px;
          }

          .volunteer-page .name-input {
            font-size: 17px;
            font-weight: 900;
            padding: 0 3px;
          }

          .volunteer-page .name-input::placeholder {
            font-size: 17px;
            font-weight: 900;
            color: rgba(255, 255, 255, 0.94);
          }

          .volunteer-page .action-buttons {
            gap: 12px;
            margin-top: 79px;
          }

          .volunteer-page .action-btn {
            min-width: 142px;
            padding: 12px 17px;
            font-size: 15.5px;
            font-weight: 900;
          }

          .volunteer-page .loading-camera {
            width: 28px;
            height: 28px;
          }

          .volunteer-page .photo-loading {
            font-size: 12px;
          }

          .volunteer-page .loading-percent {
            font-size: 13px;
          }
        }

        @media (max-width: 380px) {
          .volunteer-page .initial-loader {
            font-size: 19px;
            font-weight: 900;
          }

          .volunteer-page .main-content {
            padding: 28px 8px 44px;
          }

          .volunteer-page .page-header {
            margin-bottom: 32px;
            gap: 18px;
          }

          .volunteer-page .home-btn {
            min-width: 100px;
            font-size: 13px;
            padding: 5px 8px;
          }

          .volunteer-page .home-icon {
            width: 17px;
            height: 17px;
          }

          .volunteer-page .page-title {
            font-size: 21.5px;
            font-weight: 900;
            white-space: nowrap;
            margin-top: 8px;
          }

          .volunteer-page .page-subtitle {
            font-size: 14px;
          }

          .volunteer-page .card-container {
            width: calc(min(92%, 298px) + 2px);
            margin-top: 14px;
          }

          .volunteer-page .invitation-background {
            min-height: 0;
          }

          .volunteer-page .name-input {
            font-size: 15.5px;
            font-weight: 900;
            padding: 0 2px;
          }

          .volunteer-page .name-input::placeholder {
            font-size: 15.5px;
            font-weight: 900;
          }

          .volunteer-page .action-buttons {
            gap: 10px;
            margin-top: 71px;
          }

          .volunteer-page .action-btn {
            min-width: 132px;
            font-size: 14.5px;
            font-weight: 900;
            padding: 11px 14px;
          }
        }
      `}),(0,j.jsxs)(`div`,{className:`volunteer-page`,children:[(0,j.jsx)(`div`,{className:`initial-loader ${m?`is-hidden`:``}`,children:(0,j.jsx)(`span`,{children:`جاري تحميل الصفحة...`})}),(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsxs)(`div`,{className:`background-art`,"aria-hidden":`true`,children:[(0,j.jsx)(`div`,{className:`art-glow art-glow-one`}),(0,j.jsx)(`div`,{className:`art-glow art-glow-two`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-one`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-two`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-three`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-four`}),(0,j.jsx)(`div`,{className:`art-ribbon art-ribbon-one`}),(0,j.jsx)(`div`,{className:`art-ribbon art-ribbon-two`})]}),(0,j.jsx)(`main`,{className:`main-content`,children:(0,j.jsxs)(`div`,{className:`content-reveal ${m?`is-ready`:``}`,children:[(0,j.jsxs)(`div`,{className:`page-header`,children:[(0,j.jsxs)(`button`,{type:`button`,className:`home-btn`,onClick:()=>e(`/`),children:[(0,j.jsxs)(`svg`,{className:`home-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`m3 10 9-7 9 7`}),(0,j.jsx)(`path`,{d:`M5 9v11h14V9`}),(0,j.jsx)(`path`,{d:`M9 20v-6h6v6`})]}),(0,j.jsx)(`span`,{children:`الرئيسية`})]}),(0,j.jsxs)(`div`,{className:`page-title-group`,children:[(0,j.jsxs)(`h1`,{className:`page-title`,children:[(0,j.jsx)(`span`,{className:`title-line`,children:`دعوة اليوم العالمي`}),` `,(0,j.jsx)(`span`,{className:`title-line`,children:`للتطوع`})]}),(0,j.jsx)(`p`,{className:`page-subtitle`,children:`ارفع صورتك واكتب اسمك ثلاثي`})]})]}),(0,j.jsxs)(`div`,{className:`card-container`,children:[(0,j.jsxs)(`div`,{className:`invitation`,children:[(0,j.jsx)(`img`,{className:`invitation-background`,src:oc,alt:`دعوة اليوم العالمي للتطوع`}),(0,j.jsxs)(`div`,{className:`photo-area`,children:[!g&&!x&&(0,j.jsxs)(`button`,{type:`button`,className:`photo-placeholder`,onClick:()=>t.current?.click(),children:[(0,j.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,j.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,j.jsx)(`span`,{children:`اضغط لرفع الصورة`})]}),g&&!x&&(0,j.jsx)(`img`,{className:`user-photo`,src:g,alt:`صورتك`}),x&&(0,j.jsxs)(`div`,{className:`photo-loading`,children:[(0,j.jsxs)(`svg`,{className:`loading-camera`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,j.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,j.jsx)(`span`,{children:`جاري تجهيز الصورة`}),(0,j.jsxs)(`span`,{className:`loading-percent`,children:[ee,`%`]})]})]}),(0,j.jsx)(`div`,{className:`name-area`,children:(0,j.jsx)(`input`,{ref:n,className:`name-input`,type:`text`,maxLength:50,placeholder:`اكتب اسمك هنا`,value:y,onChange:e=>b(vc(e.target.value)),"aria-label":`الاسم على الدعوة`})})]}),(0,j.jsx)(`input`,{ref:t,type:`file`,accept:`image/*`,hidden:!0,onChange:ue})]}),(0,j.jsxs)(`div`,{className:`action-buttons`,children:[(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(C||T||a.current)){w(!0);try{let e=await pe();if(!e)return;let t=await me(e),n=URL.createObjectURL(t),i=document.createElement(`a`);i.href=n,i.download=`دعوة-اليوم-العالمي-للتطوع.png`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3);let a=await fetch(r.current).then(e=>e.blob());await wc(y,a)}catch(e){console.error(`Download or registration error:`,e),alert(`حصلت مشكلة أثناء تجهيز الدعوة أو إرسال بيانات التسجيل.`)}finally{w(!1)}}},disabled:!g||x||C||T,children:C?`جاري التحميل...`:`تنزيل الدعوة`}),(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(C||T||a.current)){if(!navigator.share)alert(`المشاركة المباشرة غير متاحة على هذا المتصفح. يمكنك تنزيل الدعوة ومشاركتها من جهازك.`);else{ne(!0);try{let e=await pe();if(!e)return;let t=await me(e),n=new File([t],`دعوة-اليوم-العالمي-للتطوع.png`,{type:`image/png`});if(navigator.canShare&&!navigator.canShare({files:[n]})){alert(`هذا الجهاز لا يدعم مشاركة الصورة مباشرة. يمكنك تنزيل الدعوة أولًا.`);return}await navigator.share({title:`دعوة اليوم العالمي للتطوع`,text:`الدعوة الخاصة بي`,files:[n]});let i=await fetch(r.current).then(e=>e.blob());await wc(y,i)}catch(e){e.name!==`AbortError`&&(console.error(`Share error:`,e),alert(`تعذرت مشاركة الدعوة. يمكنك تنزيلها بدلًا من ذلك.`))}finally{ne(!1)}}}},disabled:!g||x||C||T,children:T?`جاري المشاركة...`:`مشاركة الدعوة`})]})]})})]})]})]})}var Dc=`/national/assets/Corruption-iRDvBm4k.jpeg`,Oc=`https://script.google.com/macros/s/AKfycbwpKDWxuE7yq5sK7rRna8syUKWsK7sJgJAndDo-OqScHoMxFZMXnE7oVF-zFyXzqFykiQ/exec`,kc=`invitation_user_id`,Ac=`invitation_bg_removal_ms`,jc=9e3,Mc=11e3,Nc=1.25,Pc={model:`isnet_quint8`,device:`cpu`,output:{format:`image/png`}},Fc=`
let libPromise = null;

const loadLib = () => {
  if (!libPromise) {
    libPromise = import("https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm");
  }
  return libPromise;
};

self.onmessage = async (event) => {
  const { id, type, blob, config } = event.data;

  try {
    const lib = await loadLib();

    if (type === "preload") {
      await lib.preload(config);
      self.postMessage({ id, ok: true });
      return;
    }

    const result = await lib.removeBackground(blob, config);
    self.postMessage({ id, ok: true, blob: result });
  } catch (error) {
    self.postMessage({
      id,
      ok: false,
      error: String((error && error.message) || error),
    });
  }
};
`,Ic={left:.06,top:.21,width:.41,height:.4},Lc={left:.055,top:.615,width:.405,height:.065},Rc=3,zc=e=>{let t=e.replace(/\s+/g,` `),n=/\s$/.test(t),r=t.trim().split(` `).filter(Boolean);return r.length===0?n?``:t.trimStart():r.length>Rc?r.slice(0,Rc).join(` `):r.length===Rc&&n?r.join(` `):n?`${r.join(` `)} `:r.join(` `)},Bc=e=>e.trim().split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length===3,Vc=()=>{let e=localStorage.getItem(kc);return e||(e=typeof crypto<`u`&&crypto.randomUUID?crypto.randomUUID():`user-`+Date.now()+`-`+Math.random().toString(36).slice(2),localStorage.setItem(kc,e)),e},Hc=()=>{try{let e=Number(localStorage.getItem(Ac));if(e&&e>=1500&&e<=6e4)return e}catch{}return jc},Uc=e=>{try{let t=Math.max(1500,Math.min(6e4,Math.round(e)));localStorage.setItem(Ac,String(t))}catch{}},Wc=e=>new Promise((t,n)=>{let r=new FileReader;r.onloadend=()=>t(r.result),r.onerror=()=>n(Error(`تعذر قراءة الصورة`)),r.readAsDataURL(e)}),Gc=async(e,t)=>{let n=Vc(),r=t?await Wc(t):``,i={userId:n,name:e.trim(),imageData:r,invitationType:`corruption`};await fetch(Oc,{method:`POST`,mode:`no-cors`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify(i)})},Kc=(e=30)=>new Promise(t=>{setTimeout(t,e)});function qc(){let e=xt(),t=(0,v.useRef)(null),n=(0,v.useRef)(null),r=(0,v.useRef)(null),i=(0,v.useRef)(null),a=(0,v.useRef)(!1),o=(0,v.useRef)(null),s=(0,v.useRef)(0),c=(0,v.useRef)(null),l=(0,v.useRef)(null),u=(0,v.useRef)(null),d=(0,v.useRef)(!1),f=(0,v.useRef)(new Map),p=(0,v.useRef)(0),[m,h]=(0,v.useState)(!1),[g,_]=(0,v.useState)(null),[y,b]=(0,v.useState)(``),[x,S]=(0,v.useState)(!1),[ee,te]=(0,v.useState)(0),[C,w]=(0,v.useState)(!1),[T,ne]=(0,v.useState)(!1),E=e=>{let t=Math.max(0,Math.min(100,Math.round(e)));s.current=t,te(t)},re=()=>{if(d.current)return null;if(l.current)return l.current;try{let e=URL.createObjectURL(new Blob([Fc],{type:`text/javascript`}));u.current=e;let t=new Worker(e,{type:`module`});return t.onmessage=e=>{let{id:t,ok:n,blob:r,error:i}=e.data||{},a=f.current.get(t);a&&(f.current.delete(t),n?a.resolve(r):a.reject(Error(i||`Worker error`)))},t.onerror=e=>{console.warn(`Worker error, falling back to main thread:`,e),d.current=!0,l.current=null,f.current.forEach(e=>e.reject(Error(`Worker crashed`))),f.current.clear()},l.current=t,t}catch(e){return console.warn(`Worker not available:`,e),d.current=!0,null}},ie=(e,t)=>new Promise((n,r)=>{let i=re();if(!i){r(Error(`No worker`));return}let a=++p.current;f.current.set(a,{resolve:n,reject:r}),i.postMessage({id:a,type:e,blob:t,config:Pc})}),ae=()=>(i.current||=ie(`preload`).catch(e=>(console.warn(`Worker preload failed, using main thread:`,e),d.current=!0,ic(Pc))).catch(e=>{console.warn(`Model preload:`,e),i.current=null}),i.current),oe=async e=>{if(!d.current)try{let t=await ie(`remove`,e);if(t&&t.size>0)return t}catch(e){console.warn(`Worker removal failed, using main thread:`,e),d.current=!0}return ac(e,Pc)},se=()=>{o.current&&=(clearTimeout(o.current),null)},ce=()=>{se();let e=Hc(),t=Math.max(Mc,e*Nc)/95;E(1);let n=e=>e<95?t:t*(1.4+(e-95)*.6),r=()=>{let e=s.current;if(e<99){let t=e+1;E(t),o.current=setTimeout(r,n(t))}else if(e===99){if(c.current){E(100);let e=c.current;c.current=null,o.current=setTimeout(()=>{o.current=null,e()},150)}else o.current=setTimeout(r,100)}};o.current=setTimeout(r,t)};(0,v.useEffect)(()=>{let e=!0;ae();let t=new Image;t.src=Dc;let n=()=>{t.decode?t.decode().catch(()=>{}).finally(()=>{e&&h(!0)}):e&&h(!0)};return t.complete?n():(t.onload=n,t.onerror=()=>{e&&h(!0)}),()=>{e=!1,c.current=null,se(),r.current&&URL.revokeObjectURL(r.current),l.current&&=(l.current.terminate(),null),u.current&&=(URL.revokeObjectURL(u.current),null)}},[]);let le=e=>new Promise((t,n)=>{let r=new Image,i=URL.createObjectURL(e);r.onload=()=>{URL.revokeObjectURL(i);let e=typeof window<`u`&&window.innerWidth<=599?448:768,a=r.naturalWidth||r.width,o=r.naturalHeight||r.height;if(a>e||o>e){let t=Math.min(e/a,e/o);a=Math.max(1,Math.round(a*t)),o=Math.max(1,Math.round(o*t))}let s=document.createElement(`canvas`);s.width=a,s.height=o;let c=s.getContext(`2d`);c.clearRect(0,0,a,o),c.drawImage(r,0,0,a,o),s.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز الصورة`))},`image/png`,.9)},r.onerror=()=>{URL.revokeObjectURL(i),n(Error(`تعذر قراءة الصورة`))},r.src=i}),ue=async e=>{let n=e.target.files?.[0];if(!n||a.current)return;if(!n.type.startsWith(`image/`)){alert(`من فضلك اختاري صورة صحيحة.`),e.target.value=``;return}a.current=!0,c.current=null,S(!0),ce();let i=Date.now(),o=!1,s=null;try{await Kc(30);let e=await le(n);await Kc(30),await ae();let t=await oe(e);if(!t||t.size===0)throw Error(`Empty background removal result`);r.current&&URL.revokeObjectURL(r.current),s=URL.createObjectURL(t),r.current=s,o=!0,Uc(Date.now()-i)}catch(e){console.error(`Photo processing error:`,e),alert(`حصلت مشكلة أثناء معالجة الصورة. حاولي مرة تانية.`)}finally{t.current&&(t.current.value=``),o&&s?c.current=()=>{_(s),a.current=!1,S(!1),setTimeout(()=>E(0),120)}:(c.current=null,se(),E(0),a.current=!1,S(!1))}},de=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`تعذر تحميل الصورة`)),r.src=e}),fe=(e,t,n,r)=>{let i=n*Ic.left,a=r*Ic.top,o=n*Ic.width,s=r*Ic.height,c=t.naturalWidth||t.width,l=t.naturalHeight||t.height,u=Math.max(o/c,s/l),d=c*u,f=l*u,p=i+(o-d)/2,m=a,h=n/500*14;e.save(),e.beginPath(),e.roundRect(i,a,o,s,h),e.clip(),e.drawImage(t,p,m,d,f),e.restore()},pe=async()=>{let e=y.trim().replace(/\s+/g,` `);if(!r.current)return alert(`من فضلك ارفعي صورتك أولًا.`),null;if(!e)return alert(`من فضلك اكتبي اسمك ثلاثي.`),n.current?.focus(),null;if(!Bc(e))return alert(`من فضلك اكتبي الاسم ثلاثي (ثلاث كلمات).`),n.current?.focus(),null;let t=await de(Dc),i=document.createElement(`canvas`);i.width=t.naturalWidth,i.height=t.naturalHeight;let a=i.getContext(`2d`);a.drawImage(t,0,0,i.width,i.height);let o=await de(r.current);fe(a,o,i.width,i.height);let s=i.width*(Lc.left+Lc.width/2),c=i.height*(Lc.top+Lc.height/2),l=i.width*Lc.width*.94,u=i.width*.056;for(a.save(),a.direction=`rtl`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#FFFFFF`,a.shadowColor=`rgba(0,0,0,0.32)`,a.shadowBlur=3,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;a.measureText(e).width>l&&u>i.width*.025;)--u,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;return a.fillText(e,s,c,l),a.restore(),i},me=e=>new Promise((t,n)=>{e.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز صورة الدعوة`))},`image/png`)});return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`style`,{children:`
        html,
        body {
          overflow-y: auto !important;
          overflow-x: hidden !important;
          -webkit-overflow-scrolling: touch;
          touch-action: pan-y;
        }

        .corruption-page,
        .corruption-page *,
        .corruption-page *::before,
        .corruption-page *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .corruption-page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: clip;
          overflow-y: visible;
          overflow-anchor: none;
          touch-action: pan-y;
          color: #ffffff;
          font-family: Arial, Tahoma, sans-serif;
          direction: rtl;
          background: #102B50;
          isolation: isolate;
        }

        .corruption-page button,
        .corruption-page input {
          font-family: inherit;
        }

        .corruption-page .page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: clip;
          overflow-y: visible;
          overflow-anchor: none;
          touch-action: pan-y;
          color: #ffffff;
          background: linear-gradient(
            135deg,
            #102945 0%,
            #17395d 38%,
            #1c4268 65%,
            #102945 100%
          );
          padding-bottom: 40px;
          isolation: isolate;
        }

        .corruption-page .content-reveal {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.25s ease, visibility 0.25s ease;
        }

        .corruption-page .content-reveal.is-ready {
          opacity: 1;
          visibility: visible;
        }

        .corruption-page .initial-loader {
          position: fixed;
          inset: 0;
          z-index: 20;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(
            135deg,
            #102945 0%,
            #17395d 38%,
            #1c4268 65%,
            #102945 100%
          );
          color: #E8C779;
          font-size: 15px;
          font-weight: 800;
          opacity: 1;
          pointer-events: all;
          transition: opacity 0.22s ease;
        }

        .corruption-page .initial-loader.is-hidden {
          opacity: 0;
          pointer-events: none;
        }

        .corruption-page .background-art {
          position: absolute;
          inset: 0;
          z-index: -1;
          overflow: hidden;
          pointer-events: none;
        }

        .corruption-page .art-wave {
          position: absolute;
          width: 150%;
          height: 280px;
          left: -25%;
          border-radius: 48% 52% 0 0 / 35% 40% 0 0;
          transform: rotate(-9deg);
        }

        .corruption-page .art-wave-one {
          top: -190px;
          background: linear-gradient(
            120deg,
            rgba(64, 104, 145, 0.34),
            rgba(24, 58, 91, 0.08)
          );
          border-bottom: 2px solid rgba(222, 185, 112, 0.42);
          box-shadow:
            0 8px 0 -6px rgba(222, 185, 112, 0.20),
            0 17px 0 -15px rgba(255, 255, 255, 0.13);
        }

        .corruption-page .art-wave-two {
          top: -155px;
          left: -30%;
          transform: rotate(-5deg);
          border-bottom: 1px solid rgba(255, 255, 255, 0.17);
          background: linear-gradient(
            100deg,
            rgba(255, 255, 255, 0.055),
            transparent 55%
          );
        }

        .corruption-page .art-wave-three {
          width: 145%;
          height: 300px;
          left: -20%;
          bottom: -215px;
          transform: rotate(8deg);
          border-top: 2px solid rgba(218, 177, 99, 0.40);
          background: linear-gradient(
            130deg,
            rgba(45, 83, 121, 0.16),
            rgba(13, 36, 62, 0.32)
          );
          box-shadow:
            0 -8px 0 -6px rgba(218, 177, 99, 0.18),
            0 -17px 0 -15px rgba(255, 255, 255, 0.12);
        }

        .corruption-page .art-wave-four {
          width: 150%;
          height: 260px;
          left: -28%;
          bottom: -205px;
          transform: rotate(4deg);
          border-top: 1px solid rgba(255, 255, 255, 0.18);
        }

        .corruption-page .art-ribbon {
          position: absolute;
          width: 520px;
          height: 95px;
          border-top: 2px solid rgba(218, 177, 99, 0.34);
          border-radius: 50%;
          transform: rotate(-28deg);
        }

        .corruption-page .art-ribbon-one {
          top: 23%;
          right: -390px;
          box-shadow: 0 -7px 0 -6px rgba(255, 255, 255, 0.15);
        }

        .corruption-page .art-ribbon-two {
          bottom: 22%;
          left: -390px;
          box-shadow: 0 -7px 0 -6px rgba(255, 255, 255, 0.15);
        }

        .corruption-page .art-glow {
          position: absolute;
          width: 600px;
          height: 400px;
          border-radius: 50%;
          filter: blur(75px);
          opacity: 0.16;
        }

        .corruption-page .art-glow-one {
          top: 10%;
          left: -350px;
          background: #426b91;
        }

        .corruption-page .art-glow-two {
          bottom: 5%;
          right: -350px;
          background: #b18a48;
          opacity: 0.12;
        }

        .corruption-page .main-content {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 30px 15px;
          position: relative;
          z-index: 1;
        }

        .corruption-page .page-header {
          width: 100%;
          max-width: 820px;
          min-height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          margin-bottom: 28px;
        }

        .corruption-page .home-btn {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-width: 112px;
          border: 1px solid #d2a33e;
          border-radius: 11px;
          padding: 9px 13px;
          color: #edce83;
          background: linear-gradient(135deg, #1c4268, #102945);
          box-shadow: 0 5px 14px rgba(3, 12, 27, 0.25);
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
          transition: background .25s ease, color .25s ease,
            border-color .25s ease, box-shadow .25s ease,
            transform .25s ease;
        }

        .corruption-page .home-btn:hover {
          background: linear-gradient(135deg, #edce83, #d2a33e);
          color: #142e4d;
          border-color: #f3d994;
          transform: translateY(calc(-50% - 2px));
          box-shadow: 0 7px 17px rgba(3, 12, 27, 0.32);
        }

        .corruption-page .home-btn:active {
          background: linear-gradient(135deg, #d2a33e, #edce83);
          color: #142e4d;
        }

        .corruption-page .home-icon {
          width: 17px;
          height: 17px;
          flex-shrink: 0;
        }

        .corruption-page .page-title-group {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .corruption-page .page-title {
          width: 100%;
          padding: 0 135px;
          color: #E8C779;
          font-size: clamp(19px, 2.5vw, 24px);
          font-weight: 800;
          line-height: 1.6;
          text-align: center;
          text-shadow: 0 2px 7px rgba(3, 12, 27, 0.35);
        }

        .corruption-page .page-subtitle {
          width: 100%;
          padding: 0 135px;
          color: #f3e2b3;
          font-size: clamp(13px, 1.5vw, 15.5px);
          font-weight: 700;
          line-height: 1.5;
          text-align: center;
          text-shadow: 0 2px 6px rgba(3, 12, 27, 0.32);
        }

        .corruption-page .title-line {
          display: inline;
        }

        .corruption-page .card-container {
          width: min(100%, 390px);
          position: relative;
          margin: 0 auto;
          padding: 0;
          overflow: hidden;
          border-radius: 15px;
          box-shadow:
            0 12px 28px rgba(3, 12, 27, 0.28),
            0 3px 8px rgba(3, 12, 27, 0.16);
        }

        .corruption-page .invitation {
          width: 100%;
          position: relative;
          overflow: hidden;
          border-radius: 14px;
          background: #ffffff;
          isolation: isolate;
        }

        .corruption-page .invitation-background {
          position: relative;
          width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
          border-radius: inherit;
        }

        .corruption-page .photo-area {
          position: absolute;
          top: ${Ic.top*100}%;
          left: ${Ic.left*100}%;
          width: ${Ic.width*100}%;
          height: ${Ic.height*100}%;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 12px;
          isolation: isolate;
        }

        .corruption-page .photo-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 9px;
          cursor: pointer;
          color: #17366d;
          background: rgba(255,255,255,.90);
          border: 2px dashed #d2a33e;
          border-radius: 12px;
          overflow: hidden;
          text-align: center;
          padding: 8px;
          font-size: clamp(11px, 2.2vw, 15px);
          font-weight: 800;
        }

        .corruption-page .photo-placeholder svg {
          width: 35px;
          height: 35px;
        }

        .corruption-page .user-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
          border-radius: 12px;
          overflow: hidden;
        }

        .corruption-page .photo-loading {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: rgba(255,255,255,.92);
          color: #17366d;
          font-size: 14px;
          font-weight: 800;
          border-radius: 12px;
          overflow: hidden;
          touch-action: pan-y;
        }

        .corruption-page .loading-camera {
          width: 32px;
          height: 32px;
        }

        .corruption-page .loading-percent {
          color: #b58a35;
          font-size: 15px;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }

        .corruption-page .name-area {
          position: absolute;
          top: ${Lc.top*100}%;
          left: ${Lc.left*100}%;
          width: ${Lc.width*100}%;
          height: ${Lc.height*100}%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .corruption-page .name-input {
          width: 100%;
          height: 100%;
          border: 0;
          outline: none;
          background: transparent;
          color: #ffffff;
          text-align: center;
          font-family: Arial, Tahoma, sans-serif;
          font-size: clamp(12px, 2.2vw, 17px);
          font-weight: 800;
          padding: 0 8px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .corruption-page .name-input::placeholder {
          color: rgba(255,255,255,.75);
          font-size: clamp(12px, 2.1vw, 16px);
          opacity: 1;
        }

        .corruption-page .action-buttons {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 42px;
        }

        .corruption-page .action-btn {
          min-width: 152px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 25px;
          padding: 12px 22px;
          color: #142e4d;
          background: linear-gradient(
            135deg,
            #edce83,
            #d2a33e
          );
          box-shadow: 0 4px 10px rgba(3, 12, 27, 0.16);
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          transition: all .25s ease;
        }

        .corruption-page .action-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 7px 15px rgba(3, 12, 27, 0.25);
        }

        .corruption-page .action-btn:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        @media (min-width: 901px) {
          .corruption-page .main-content {
            padding-top: 35px;
          }

          .corruption-page .page-header {
            max-width: 820px;
            margin-bottom: 30px;
          }

          .corruption-page .card-container {
            width: min(100%, 390px);
          }

          .corruption-page .page-title {
            font-size: 24px;
          }

          .corruption-page .page-subtitle {
            font-size: 15.5px;
          }

          .corruption-page .home-btn {
            min-width: 115px;
            padding: 9px 14px;
            font-size: 12px;
          }

          .corruption-page .home-icon {
            width: 17px;
            height: 17px;
          }

          .corruption-page .name-input {
            font-size: 16.5px;
          }

          .corruption-page .name-input::placeholder {
            font-size: 15.5px;
          }

          .corruption-page .action-btn {
            font-size: 15px;
          }

          .corruption-page .action-buttons {
            margin-top: 42px;
          }
        }

        @media (min-width: 600px) and (max-width: 900px) {
          .corruption-page .main-content {
            padding: 30px 18px;
          }

          .corruption-page .page-header {
            width: 100%;
            max-width: 720px;
            margin-bottom: 28px;
          }

          .corruption-page .home-btn {
            min-width: 108px;
            padding: 8px 12px;
            font-size: 12px;
          }

          .corruption-page .home-icon {
            width: 16px;
            height: 16px;
          }

          .corruption-page .page-title {
            padding: 0 125px;
            font-size: 21px;
          }

          .corruption-page .page-subtitle {
            padding: 0 125px;
            font-size: 14px;
          }

          .corruption-page .card-container {
            width: min(88%, 350px);
          }

          .corruption-page .name-input {
            font-size: clamp(10.5px, 1.9vw, 14px);
            padding: 0 5px;
          }

          .corruption-page .name-input::placeholder {
            font-size: clamp(10.5px, 1.85vw, 13.5px);
          }

          .corruption-page .action-btn {
            font-size: 14.5px;
          }

          .corruption-page .action-buttons {
            margin-top: 40px;
          }
        }

        /* تعديلات الموبايل فقط */
        @media (max-width: 599px) {
          .corruption-page .initial-loader {
            font-size: 20px;
            font-weight: 900;
          }

          .corruption-page .main-content {
            padding: 34px 10px 48px;
          }

          .corruption-page .page-header {
            width: 100%;
            min-height: auto;
            display: flex;
            flex-direction: column;
            align-items: stretch;
            justify-content: flex-start;
            margin-bottom: 36px;
            gap: 20px;
          }

          .corruption-page .home-btn {
            order: 1;
            position: relative;
            top: auto;
            right: auto;
            align-self: flex-start;
            transform: none;
            min-width: 106px;
            width: fit-content;
            padding: 5px 9px;
            gap: 7px;
            font-size: 14px;
            border-radius: 10px;
          }

          .corruption-page .home-btn:hover {
            transform: translateY(-2px);
          }

          .corruption-page .home-icon {
            width: 18px;
            height: 18px;
          }

          .corruption-page .page-title-group {
            order: 2;
            gap: 8px;
          }

          .corruption-page .page-title {
            width: 100%;
            max-width: 100%;
            padding: 0 2px;
            margin: 10px auto 0;
            font-size: clamp(22px, 5.6vw, 26px);
            font-weight: 900;
            line-height: 1.4;
            white-space: nowrap;
            text-align: center;
          }

          .corruption-page .page-subtitle {
            width: 100%;
            max-width: 100%;
            padding: 0 4px;
            margin: 0 auto;
            font-size: 15px;
            font-weight: 800;
            line-height: 1.4;
            text-align: center;
          }

          .corruption-page .title-line {
            display: inline;
          }

          .corruption-page .card-container {
            width: calc(min(90%, 324px) + 2px);
            margin-top: 16px;
            border-radius: 13px;
          }

          .corruption-page .invitation {
            width: 100%;
            border-radius: 12px;
          }

          .corruption-page .invitation-background {
            width: 100%;
            height: auto;
            min-height: 0;
            object-fit: contain;
          }

          .corruption-page .photo-area,
          .corruption-page .photo-placeholder,
          .corruption-page .photo-loading,
          .corruption-page .user-photo {
            border-radius: 10px;
          }

          .corruption-page .photo-placeholder {
            gap: 6px;
            font-size: clamp(10.5px, 2.8vw, 13px);
            padding: 6px;
          }

          .corruption-page .photo-placeholder svg {
            width: 28px;
            height: 28px;
          }

          .corruption-page .name-input {
            font-size: 17px;
            font-weight: 900;
            padding: 0 3px;
          }

          .corruption-page .name-input::placeholder {
            font-size: 17px;
            font-weight: 900;
            color: rgba(255, 255, 255, 0.94);
          }

          .corruption-page .action-buttons {
            gap: 12px;
            margin-top: 79px;
          }

          .corruption-page .action-btn {
            min-width: 142px;
            padding: 12px 17px;
            font-size: 15.5px;
            font-weight: 900;
          }

          .corruption-page .loading-camera {
            width: 28px;
            height: 28px;
          }

          .corruption-page .photo-loading {
            font-size: 12px;
          }

          .corruption-page .loading-percent {
            font-size: 13px;
          }
        }

        @media (max-width: 380px) {
          .corruption-page .initial-loader {
            font-size: 19px;
            font-weight: 900;
          }

          .corruption-page .main-content {
            padding: 28px 8px 44px;
          }

          .corruption-page .page-header {
            margin-bottom: 32px;
            gap: 18px;
          }

          .corruption-page .home-btn {
            min-width: 100px;
            font-size: 13px;
            padding: 5px 8px;
          }

          .corruption-page .home-icon {
            width: 17px;
            height: 17px;
          }

          .corruption-page .page-title {
            font-size: 21.5px;
            font-weight: 900;
            white-space: nowrap;
            margin-top: 8px;
          }

          .corruption-page .page-subtitle {
            font-size: 14px;
          }

          .corruption-page .card-container {
            width: calc(min(92%, 298px) + 2px);
            margin-top: 14px;
          }

          .corruption-page .invitation-background {
            min-height: 0;
          }

          .corruption-page .name-input {
            font-size: 15.5px;
            font-weight: 900;
            padding: 0 2px;
          }

          .corruption-page .name-input::placeholder {
            font-size: 15.5px;
            font-weight: 900;
          }

          .corruption-page .action-buttons {
            gap: 10px;
            margin-top: 71px;
          }

          .corruption-page .action-btn {
            min-width: 132px;
            font-size: 14.5px;
            font-weight: 900;
            padding: 11px 14px;
          }
        }
      `}),(0,j.jsxs)(`div`,{className:`corruption-page`,children:[(0,j.jsx)(`div`,{className:`initial-loader ${m?`is-hidden`:``}`,children:(0,j.jsx)(`span`,{children:`جاري تحميل الصفحة...`})}),(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsxs)(`div`,{className:`background-art`,"aria-hidden":`true`,children:[(0,j.jsx)(`div`,{className:`art-glow art-glow-one`}),(0,j.jsx)(`div`,{className:`art-glow art-glow-two`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-one`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-two`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-three`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-four`}),(0,j.jsx)(`div`,{className:`art-ribbon art-ribbon-one`}),(0,j.jsx)(`div`,{className:`art-ribbon art-ribbon-two`})]}),(0,j.jsx)(`main`,{className:`main-content`,children:(0,j.jsxs)(`div`,{className:`content-reveal ${m?`is-ready`:``}`,children:[(0,j.jsxs)(`div`,{className:`page-header`,children:[(0,j.jsxs)(`button`,{type:`button`,className:`home-btn`,onClick:()=>e(`/`),children:[(0,j.jsxs)(`svg`,{className:`home-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`m3 10 9-7 9 7`}),(0,j.jsx)(`path`,{d:`M5 9v11h14V9`}),(0,j.jsx)(`path`,{d:`M9 20v-6h6v6`})]}),(0,j.jsx)(`span`,{children:`الرئيسية`})]}),(0,j.jsxs)(`div`,{className:`page-title-group`,children:[(0,j.jsxs)(`h1`,{className:`page-title`,children:[(0,j.jsx)(`span`,{className:`title-line`,children:`دعوة اليوم العالمي`}),` `,(0,j.jsx)(`span`,{className:`title-line`,children:`لمكافحة الفساد`})]}),(0,j.jsx)(`p`,{className:`page-subtitle`,children:`ارفع صورتك واكتب اسمك ثلاثي`})]})]}),(0,j.jsxs)(`div`,{className:`card-container`,children:[(0,j.jsxs)(`div`,{className:`invitation`,children:[(0,j.jsx)(`img`,{className:`invitation-background`,src:Dc,alt:`دعوة اليوم العالمي لمكافحة الفساد`}),(0,j.jsxs)(`div`,{className:`photo-area`,children:[!g&&!x&&(0,j.jsxs)(`button`,{type:`button`,className:`photo-placeholder`,onClick:()=>t.current?.click(),children:[(0,j.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,j.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,j.jsx)(`span`,{children:`اضغط لرفع الصورة`})]}),g&&!x&&(0,j.jsx)(`img`,{className:`user-photo`,src:g,alt:`صورتك`}),x&&(0,j.jsxs)(`div`,{className:`photo-loading`,children:[(0,j.jsxs)(`svg`,{className:`loading-camera`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,j.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,j.jsx)(`span`,{children:`جاري تجهيز الصورة`}),(0,j.jsxs)(`span`,{className:`loading-percent`,children:[ee,`%`]})]})]}),(0,j.jsx)(`div`,{className:`name-area`,children:(0,j.jsx)(`input`,{ref:n,className:`name-input`,type:`text`,maxLength:50,placeholder:`اكتب اسمك هنا`,value:y,onChange:e=>b(zc(e.target.value)),"aria-label":`الاسم على الدعوة`})})]}),(0,j.jsx)(`input`,{ref:t,type:`file`,accept:`image/*`,hidden:!0,onChange:ue})]}),(0,j.jsxs)(`div`,{className:`action-buttons`,children:[(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(C||T||a.current)){w(!0);try{let e=await pe();if(!e)return;let t=await me(e),n=URL.createObjectURL(t),i=document.createElement(`a`);i.href=n,i.download=`دعوة-مكافحة-الفساد.png`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3);let a=await fetch(r.current).then(e=>e.blob());await Gc(y,a)}catch(e){console.error(`Download or registration error:`,e),alert(`حصلت مشكلة أثناء تجهيز الدعوة أو إرسال بيانات التسجيل.`)}finally{w(!1)}}},disabled:!g||x||C||T,children:C?`جاري التحميل...`:`تنزيل الدعوة`}),(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(C||T||a.current)){if(!navigator.share)alert(`المشاركة المباشرة غير متاحة على هذا المتصفح. يمكنك تنزيل الدعوة ومشاركتها من جهازك.`);else{ne(!0);try{let e=await pe();if(!e)return;let t=await me(e),n=new File([t],`دعوة-مكافحة-الفساد.png`,{type:`image/png`});if(navigator.canShare&&!navigator.canShare({files:[n]})){alert(`هذا الجهاز لا يدعم مشاركة الصورة مباشرة. يمكنك تنزيل الدعوة أولًا.`);return}await navigator.share({title:`دعوة اليوم العالمي لمكافحة الفساد`,text:`الدعوة الخاصة بي`,files:[n]});let i=await fetch(r.current).then(e=>e.blob());await Gc(y,i)}catch(e){e.name!==`AbortError`&&(console.error(`Share error:`,e),alert(`تعذرت مشاركة الدعوة. يمكنك تنزيلها بدلًا من ذلك.`))}finally{ne(!1)}}}},disabled:!g||x||C||T,children:T?`جاري المشاركة...`:`مشاركة الدعوة`})]})]})})]})]})]})}var Jc=`/national/assets/Disability-CBuX6rTJ.jpeg`,Yc=`https://script.google.com/macros/s/AKfycbwpKDWxuE7yq5sK7rRna8syUKWsK7sJgJAndDo-OqScHoMxFZMXnE7oVF-zFyXzqFykiQ/exec`,Xc=`invitation_user_id`,Zc=`invitation_bg_removal_ms`,Qc=9e3,$c=11e3,el=1.25,tl={model:`isnet_quint8`,device:`cpu`,output:{format:`image/png`}},nl=`
let libPromise = null;

const loadLib = () => {
  if (!libPromise) {
    libPromise = import("https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm");
  }
  return libPromise;
};

self.onmessage = async (event) => {
  const { id, type, blob, config } = event.data;

  try {
    const lib = await loadLib();

    if (type === "preload") {
      await lib.preload(config);
      self.postMessage({ id, ok: true });
      return;
    }

    const result = await lib.removeBackground(blob, config);
    self.postMessage({ id, ok: true, blob: result });
  } catch (error) {
    self.postMessage({
      id,
      ok: false,
      error: String((error && error.message) || error),
    });
  }
};
`,rl={left:.07,top:.212,width:.368,height:.485},il={left:.039,top:.72,width:.45,height:.095},al=3,ol=e=>{let t=e.replace(/\s+/g,` `),n=/\s$/.test(t),r=t.trim().split(` `).filter(Boolean);return r.length===0?n?``:t.trimStart():r.length>al?r.slice(0,al).join(` `):r.length===al&&n?r.join(` `):n?`${r.join(` `)} `:r.join(` `)},sl=e=>e.trim().split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length===3,cl=()=>{let e=localStorage.getItem(Xc);return e||(e=typeof crypto<`u`&&crypto.randomUUID?crypto.randomUUID():`user-`+Date.now()+`-`+Math.random().toString(36).slice(2),localStorage.setItem(Xc,e)),e},ll=()=>{try{let e=Number(localStorage.getItem(Zc));if(e&&e>=1500&&e<=6e4)return e}catch{}return Qc},ul=e=>{try{let t=Math.max(1500,Math.min(6e4,Math.round(e)));localStorage.setItem(Zc,String(t))}catch{}},dl=e=>new Promise((t,n)=>{let r=new FileReader;r.onloadend=()=>t(r.result),r.onerror=()=>n(Error(`تعذر قراءة الصورة`)),r.readAsDataURL(e)}),fl=async(e,t)=>{let n=cl(),r=await dl(t),i={userId:n,name:e.trim(),imageData:r,invitationType:`disability`};await fetch(Yc,{method:`POST`,mode:`no-cors`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify(i)})},pl=(e=30)=>new Promise(t=>{setTimeout(t,e)});function ml(){let e=xt(),t=(0,v.useRef)(null),n=(0,v.useRef)(null),r=(0,v.useRef)(null),i=(0,v.useRef)(null),a=(0,v.useRef)(!1),o=(0,v.useRef)(null),s=(0,v.useRef)(0),c=(0,v.useRef)(null),l=(0,v.useRef)(null),u=(0,v.useRef)(null),d=(0,v.useRef)(!1),f=(0,v.useRef)(new Map),p=(0,v.useRef)(0),[m,h]=(0,v.useState)(!1),[g,_]=(0,v.useState)(null),[y,b]=(0,v.useState)(``),[x,S]=(0,v.useState)(!1),[ee,te]=(0,v.useState)(0),[C,w]=(0,v.useState)(!1),[T,ne]=(0,v.useState)(!1),E=e=>{let t=Math.max(0,Math.min(100,Math.round(e)));s.current=t,te(t)},re=()=>{if(d.current)return null;if(l.current)return l.current;try{let e=URL.createObjectURL(new Blob([nl],{type:`text/javascript`}));u.current=e;let t=new Worker(e,{type:`module`});return t.onmessage=e=>{let{id:t,ok:n,blob:r,error:i}=e.data||{},a=f.current.get(t);a&&(f.current.delete(t),n?a.resolve(r):a.reject(Error(i||`Worker error`)))},t.onerror=e=>{console.warn(`Worker error, falling back to main thread:`,e),d.current=!0,l.current=null,f.current.forEach(e=>e.reject(Error(`Worker crashed`))),f.current.clear()},l.current=t,t}catch(e){return console.warn(`Worker not available:`,e),d.current=!0,null}},ie=(e,t)=>new Promise((n,r)=>{let i=re();if(!i){r(Error(`No worker`));return}let a=++p.current;f.current.set(a,{resolve:n,reject:r}),i.postMessage({id:a,type:e,blob:t,config:tl})}),ae=()=>(i.current||=ie(`preload`).catch(e=>(console.warn(`Worker preload failed, using main thread:`,e),d.current=!0,ic(tl))).catch(e=>{console.warn(`Model preload:`,e),i.current=null}),i.current),oe=async e=>{if(!d.current)try{let t=await ie(`remove`,e);if(t&&t.size>0)return t}catch(e){console.warn(`Worker removal failed, using main thread:`,e),d.current=!0}return ac(e,tl)},se=()=>{o.current&&=(clearTimeout(o.current),null)},ce=()=>{se();let e=ll(),t=Math.max($c,e*el)/95;E(1);let n=e=>e<95?t:t*(1.4+(e-95)*.6),r=()=>{let e=s.current;if(e<99){let t=e+1;E(t),o.current=setTimeout(r,n(t))}else if(e===99){if(c.current){E(100);let e=c.current;c.current=null,o.current=setTimeout(()=>{o.current=null,e()},150)}else o.current=setTimeout(r,100)}};o.current=setTimeout(r,t)};(0,v.useEffect)(()=>{let e=!0;ae();let t=new Image;t.src=Jc;let n=()=>{t.decode?t.decode().catch(()=>{}).finally(()=>{e&&h(!0)}):e&&h(!0)};return t.complete?n():(t.onload=n,t.onerror=()=>{e&&h(!0)}),()=>{e=!1,c.current=null,se(),r.current&&URL.revokeObjectURL(r.current),l.current&&=(l.current.terminate(),null),u.current&&=(URL.revokeObjectURL(u.current),null)}},[]);let le=e=>new Promise((t,n)=>{let r=new Image,i=URL.createObjectURL(e);r.onload=()=>{URL.revokeObjectURL(i);let e=typeof window<`u`&&window.innerWidth<=599?448:768,a=r.naturalWidth||r.width,o=r.naturalHeight||r.height;if(a>e||o>e){let t=Math.min(e/a,e/o);a=Math.max(1,Math.round(a*t)),o=Math.max(1,Math.round(o*t))}let s=document.createElement(`canvas`);s.width=a,s.height=o;let c=s.getContext(`2d`);c.clearRect(0,0,a,o),c.drawImage(r,0,0,a,o),s.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز الصورة`))},`image/png`,.9)},r.onerror=()=>{URL.revokeObjectURL(i),n(Error(`تعذر قراءة الصورة`))},r.src=i}),ue=async e=>{let n=e.target.files?.[0];if(!n||a.current)return;if(!n.type.startsWith(`image/`)){alert(`من فضلك اختاري صورة صحيحة.`),e.target.value=``;return}a.current=!0,c.current=null,S(!0),ce();let i=Date.now(),o=!1,s=null;try{await pl(30);let e=await le(n);await pl(30),await ae();let t=await oe(e);if(!t||t.size===0)throw Error(`Empty background removal result`);r.current&&URL.revokeObjectURL(r.current),s=URL.createObjectURL(t),r.current=s,o=!0,ul(Date.now()-i)}catch(e){console.error(`Photo processing error:`,e),alert(`حصلت مشكلة أثناء معالجة الصورة. حاولي مرة تانية.`)}finally{t.current&&(t.current.value=``),o&&s?c.current=()=>{_(s),a.current=!1,S(!1),setTimeout(()=>E(0),120)}:(c.current=null,se(),E(0),a.current=!1,S(!1))}},de=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`تعذر تحميل الصورة`)),r.src=e}),fe=(e,t,n,r)=>{let i=n*rl.left,a=r*rl.top,o=n*rl.width,s=r*rl.height,c=t.naturalWidth||t.width,l=t.naturalHeight||t.height,u=Math.max(o/c,s/l),d=c*u,f=l*u,p=i+(o-d)/2,m=a,h=n/500*14;e.save(),e.beginPath(),e.roundRect(i,a,o,s,h),e.clip(),e.drawImage(t,p,m,d,f),e.restore()},pe=async()=>{let e=y.trim().replace(/\s+/g,` `);if(!r.current)return alert(`من فضلك ارفعي صورتك أولًا.`),null;if(!e)return alert(`من فضلك اكتبي اسمك ثلاثي.`),n.current?.focus(),null;if(!sl(e))return alert(`من فضلك اكتبي الاسم ثلاثي (ثلاث كلمات).`),n.current?.focus(),null;let t=await de(Jc),i=document.createElement(`canvas`);i.width=t.naturalWidth,i.height=t.naturalHeight;let a=i.getContext(`2d`);a.drawImage(t,0,0,i.width,i.height);let o=await de(r.current);fe(a,o,i.width,i.height);let s=i.width*(il.left+il.width/2),c=i.height*(il.top+il.height/2),l=i.width*il.width*.94,u=i.width*.056;for(a.save(),a.direction=`rtl`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#FFFFFF`,a.shadowColor=`rgba(0,0,0,0.32)`,a.shadowBlur=3,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;a.measureText(e).width>l&&u>i.width*.025;)--u,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;return a.fillText(e,s,c,l),a.restore(),i},me=e=>new Promise((t,n)=>{e.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز صورة الدعوة`))},`image/png`)});return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`style`,{children:`
        html,
        body {
          overflow-y: auto !important;
          overflow-x: hidden !important;
          -webkit-overflow-scrolling: touch;
          touch-action: pan-y;
        }

        .disability-page,
        .disability-page *,
        .disability-page *::before,
        .disability-page *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .disability-page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: clip;
          overflow-y: visible;
          touch-action: pan-y;
          color: #ffffff;
          font-family: Arial, Tahoma, sans-serif;
          direction: rtl;
          background: #102B50;
        }

        .disability-page button,
        .disability-page input {
          font-family: inherit;
        }

        .disability-page .page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: clip;
          overflow-y: visible;
          touch-action: pan-y;
          color: #ffffff;
          background: linear-gradient(
            135deg,
            #102945 0%,
            #17395d 38%,
            #1c4268 65%,
            #102945 100%
          );
          padding-bottom: 40px;
        }

        .disability-page .content-reveal {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.25s ease, visibility 0.25s ease;
        }

        .disability-page .content-reveal.is-ready {
          opacity: 1;
          visibility: visible;
        }

        .disability-page .initial-loader {
          position: fixed;
          inset: 0;
          z-index: 20;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(
            135deg,
            #102945 0%,
            #17395d 38%,
            #1c4268 65%,
            #102945 100%
          );
          color: #E8C779;
          font-size: 15px;
          font-weight: 800;
          opacity: 1;
          pointer-events: all;
          transition: opacity 0.22s ease;
        }

        .disability-page .initial-loader.is-hidden {
          opacity: 0;
          pointer-events: none;
        }

        .disability-page .background-art {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .disability-page .art-wave {
          position: absolute;
          width: 150%;
          height: 280px;
          left: -25%;
          border-radius: 48% 52% 0 0 / 35% 40% 0 0;
          transform: rotate(-9deg);
        }

        .disability-page .art-wave-one {
          top: -190px;
          background: linear-gradient(
            120deg,
            rgba(64, 104, 145, 0.34),
            rgba(24, 58, 91, 0.08)
          );
          border-bottom: 2px solid rgba(222, 185, 112, 0.42);
          box-shadow:
            0 8px 0 -6px rgba(222, 185, 112, 0.20),
            0 17px 0 -15px rgba(255, 255, 255, 0.13);
        }

        .disability-page .art-wave-two {
          top: -155px;
          left: -30%;
          transform: rotate(-5deg);
          border-bottom: 1px solid rgba(255, 255, 255, 0.17);
          background: linear-gradient(
            100deg,
            rgba(255, 255, 255, 0.055),
            transparent 55%
          );
        }

        .disability-page .art-wave-three {
          width: 145%;
          height: 300px;
          left: -20%;
          bottom: -215px;
          transform: rotate(8deg);
          border-top: 2px solid rgba(218, 177, 99, 0.40);
          background: linear-gradient(
            130deg,
            rgba(45, 83, 121, 0.16),
            rgba(13, 36, 62, 0.32)
          );
          box-shadow:
            0 -8px 0 -6px rgba(218, 177, 99, 0.18),
            0 -17px 0 -15px rgba(255, 255, 255, 0.12);
        }

        .disability-page .art-wave-four {
          width: 150%;
          height: 260px;
          left: -28%;
          bottom: -205px;
          transform: rotate(4deg);
          border-top: 1px solid rgba(255, 255, 255, 0.18);
        }

        .disability-page .art-ribbon {
          position: absolute;
          width: 520px;
          height: 95px;
          border-top: 2px solid rgba(218, 177, 99, 0.34);
          border-radius: 50%;
          transform: rotate(-28deg);
        }

        .disability-page .art-ribbon-one {
          top: 23%;
          right: -390px;
          box-shadow: 0 -7px 0 -6px rgba(255, 255, 255, 0.15);
        }

        .disability-page .art-ribbon-two {
          bottom: 22%;
          left: -390px;
          box-shadow: 0 -7px 0 -6px rgba(255, 255, 255, 0.15);
        }

        .disability-page .art-glow {
          position: absolute;
          width: 600px;
          height: 400px;
          border-radius: 50%;
          filter: blur(75px);
          opacity: 0.16;
        }

        .disability-page .art-glow-one {
          top: 10%;
          left: -350px;
          background: #426b91;
        }

        .disability-page .art-glow-two {
          bottom: 5%;
          right: -350px;
          background: #b18a48;
          opacity: 0.12;
        }

        .disability-page .main-content {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 30px 15px;
          position: relative;
          z-index: 1;
        }

        .disability-page .page-header {
          width: 100%;
          max-width: 820px;
          min-height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          margin-bottom: 28px;
        }

        .disability-page .home-btn {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-width: 112px;
          border: 1px solid #d2a33e;
          border-radius: 11px;
          padding: 9px 13px;
          color: #edce83;
          background: linear-gradient(135deg, #1c4268, #102945);
          box-shadow: 0 5px 14px rgba(3, 12, 27, 0.25);
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
          transition: background .25s ease, color .25s ease,
            border-color .25s ease, box-shadow .25s ease,
            transform .25s ease;
        }

        .disability-page .home-btn:hover {
          background: linear-gradient(135deg, #edce83, #d2a33e);
          color: #142e4d;
          border-color: #f3d994;
          transform: translateY(calc(-50% - 2px));
          box-shadow: 0 7px 17px rgba(3, 12, 27, 0.32);
        }

        .disability-page .home-btn:active {
          background: linear-gradient(135deg, #d2a33e, #edce83);
          color: #142e4d;
        }

        .disability-page .home-icon {
          width: 17px;
          height: 17px;
          flex-shrink: 0;
        }

        .disability-page .page-title-group {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .disability-page .page-title {
          width: 100%;
          padding: 0 135px;
          color: #E8C779;
          font-size: clamp(19px, 2.5vw, 24px);
          font-weight: 800;
          line-height: 1.6;
          text-align: center;
          text-shadow: 0 2px 7px rgba(3, 12, 27, 0.35);
        }

        .disability-page .page-subtitle {
          width: 100%;
          padding: 0 135px;
          color: #f3e2b3;
          font-size: clamp(13px, 1.5vw, 15.5px);
          font-weight: 700;
          line-height: 1.5;
          text-align: center;
          text-shadow: 0 2px 6px rgba(3, 12, 27, 0.32);
        }

        .disability-page .title-line {
          display: inline;
        }

        .disability-page .card-container {
          width: min(100%, 390px);
          position: relative;
          margin: 0 auto;
          padding: 0;
          overflow: hidden;
          border-radius: 15px;
          box-shadow:
            0 12px 28px rgba(3, 12, 27, 0.28),
            0 3px 8px rgba(3, 12, 27, 0.16);
        }

        .disability-page .invitation {
          width: 100%;
          position: relative;
          overflow: hidden;
          border-radius: 14px;
          background: #ffffff;
        }

        .disability-page .invitation-background {
          position: relative;
          width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
          border-radius: inherit;
        }

        .disability-page .photo-area {
          position: absolute;
          top: ${rl.top*100}%;
          left: ${rl.left*100}%;
          width: ${rl.width*100}%;
          height: ${rl.height*100}%;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 12px;
        }

        .disability-page .photo-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 9px;
          cursor: pointer;
          color: #17366d;
          background: rgba(255,255,255,.90);
          border: 2px dashed #d2a33e;
          border-radius: 12px;
          overflow: hidden;
          text-align: center;
          padding: 8px;
          font-size: clamp(11px, 2.2vw, 15px);
          font-weight: 800;
        }

        .disability-page .photo-placeholder svg {
          width: 35px;
          height: 35px;
        }

        .disability-page .user-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
          border-radius: 12px;
          overflow: hidden;
        }

        .disability-page .photo-loading {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: rgba(255,255,255,.92);
          color: #17366d;
          font-size: 14px;
          font-weight: 800;
          border-radius: 12px;
          overflow: hidden;
          touch-action: pan-y;
        }

        .disability-page .loading-camera {
          width: 32px;
          height: 32px;
        }

        .disability-page .loading-percent {
          color: #b58a35;
          font-size: 15px;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }

        .disability-page .name-area {
          position: absolute;
          top: ${il.top*100}%;
          left: ${il.left*100}%;
          width: ${il.width*100}%;
          height: ${il.height*100}%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .disability-page .name-input {
          width: 100%;
          height: 100%;
          border: 0;
          outline: none;
          background: transparent;
          color: #ffffff;
          text-align: center;
          font-family: Arial, Tahoma, sans-serif;
          font-size: clamp(12px, 2.2vw, 17px);
          font-weight: 800;
          padding: 0 8px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .disability-page .name-input::placeholder {
          color: rgba(255,255,255,.75);
          font-size: clamp(12px, 2.1vw, 16px);
          opacity: 1;
        }

        .disability-page .action-buttons {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 42px;
        }

        .disability-page .action-btn {
          min-width: 152px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 25px;
          padding: 12px 22px;
          color: #142e4d;
          background: linear-gradient(
            135deg,
            #edce83,
            #d2a33e
          );
          box-shadow: 0 4px 10px rgba(3, 12, 27, 0.16);
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          transition: all .25s ease;
        }

        .disability-page .action-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 7px 15px rgba(3, 12, 27, 0.25);
        }

        .disability-page .action-btn:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        @media (min-width: 901px) {
          .disability-page .main-content {
            padding-top: 35px;
          }

          .disability-page .page-header {
            max-width: 820px;
            margin-bottom: 30px;
          }

          .disability-page .card-container {
            width: min(100%, 390px);
          }

          .disability-page .page-title {
            font-size: 24px;
          }

          .disability-page .page-subtitle {
            font-size: 15.5px;
          }

          .disability-page .home-btn {
            min-width: 115px;
            padding: 9px 14px;
            font-size: 12px;
          }

          .disability-page .home-icon {
            width: 17px;
            height: 17px;
          }

          .disability-page .name-input {
            font-size: 16.5px;
          }

          .disability-page .name-input::placeholder {
            font-size: 15.5px;
          }

          .disability-page .action-btn {
            font-size: 15px;
          }

          .disability-page .action-buttons {
            margin-top: 42px;
          }
        }

        @media (min-width: 600px) and (max-width: 900px) {
          .disability-page .main-content {
            padding: 30px 18px;
          }

          .disability-page .page-header {
            width: 100%;
            max-width: 720px;
            margin-bottom: 28px;
          }

          .disability-page .home-btn {
            min-width: 108px;
            padding: 8px 12px;
            font-size: 12px;
          }

          .disability-page .home-icon {
            width: 16px;
            height: 16px;
          }

          .disability-page .page-title {
            padding: 0 125px;
            font-size: 21px;
          }

          .disability-page .page-subtitle {
            padding: 0 125px;
            font-size: 14px;
          }

          .disability-page .card-container {
            width: min(88%, 350px);
          }

          .disability-page .name-input {
            font-size: clamp(10.5px, 1.9vw, 14px);
            padding: 0 5px;
          }

          .disability-page .name-input::placeholder {
            font-size: clamp(10.5px, 1.85vw, 13.5px);
          }

          .disability-page .action-btn {
            font-size: 14.5px;
          }

          .disability-page .action-buttons {
            margin-top: 40px;
          }
        }

        /* تعديلات الموبايل فقط */
        @media (max-width: 599px) {
          .disability-page .initial-loader {
            font-size: 20px;
            font-weight: 900;
          }

          .disability-page .main-content {
            padding: 34px 10px 48px;
          }

          .disability-page .page-header {
            width: 100%;
            min-height: auto;
            display: flex;
            flex-direction: column;
            align-items: stretch;
            justify-content: flex-start;
            margin-bottom: 36px;
            gap: 20px;
          }

          .disability-page .home-btn {
            order: 1;
            position: relative;
            top: auto;
            right: auto;
            align-self: flex-start;
            transform: none;
            min-width: 106px;
            width: fit-content;
            padding: 5px 9px;
            gap: 7px;
            font-size: 14px;
            border-radius: 10px;
          }

          .disability-page .home-btn:hover {
            transform: translateY(-2px);
          }

          .disability-page .home-icon {
            width: 18px;
            height: 18px;
          }

          .disability-page .page-title-group {
            order: 2;
            gap: 8px;
          }

          .disability-page .page-title {
            width: 100%;
            max-width: 100%;
            padding: 0 2px;
            margin: 10px auto 0;
            font-size: clamp(22px, 5.6vw, 26px);
            font-weight: 900;
            line-height: 1.4;
            white-space: nowrap;
            text-align: center;
          }

          .disability-page .page-subtitle {
            width: 100%;
            max-width: 100%;
            padding: 0 4px;
            margin: 0 auto;
            font-size: 15px;
            font-weight: 800;
            line-height: 1.4;
            text-align: center;
          }

          .disability-page .title-line {
            display: inline;
          }

          .disability-page .card-container {
            width: calc(min(90%, 324px) + 2px);
            margin-top: 16px;
            border-radius: 13px;
          }

          .disability-page .invitation {
            width: 100%;
            border-radius: 12px;
          }

          .disability-page .invitation-background {
            width: 100%;
            height: auto;
            min-height: 0;
            object-fit: contain;
          }

          .disability-page .photo-area,
          .disability-page .photo-placeholder,
          .disability-page .photo-loading,
          .disability-page .user-photo {
            border-radius: 10px;
          }

          .disability-page .photo-placeholder {
            gap: 6px;
            font-size: clamp(10.5px, 2.8vw, 13px);
            padding: 6px;
          }

          .disability-page .photo-placeholder svg {
            width: 28px;
            height: 28px;
          }

          .disability-page .name-input {
            font-size: 17px;
            font-weight: 900;
            padding: 0 3px;
          }

          .disability-page .name-input::placeholder {
            font-size: 17px;
            font-weight: 900;
            color: rgba(255, 255, 255, 0.94);
          }

          .disability-page .action-buttons {
            gap: 12px;
            margin-top: 79px;
          }

          .disability-page .action-btn {
            min-width: 142px;
            padding: 12px 17px;
            font-size: 15.5px;
            font-weight: 900;
          }

          .disability-page .loading-camera {
            width: 28px;
            height: 28px;
          }

          .disability-page .photo-loading {
            font-size: 12px;
          }

          .disability-page .loading-percent {
            font-size: 13px;
          }
        }

        @media (max-width: 380px) {
          .disability-page .initial-loader {
            font-size: 19px;
            font-weight: 900;
          }

          .disability-page .main-content {
            padding: 28px 8px 44px;
          }

          .disability-page .page-header {
            margin-bottom: 32px;
            gap: 18px;
          }

          .disability-page .home-btn {
            min-width: 100px;
            font-size: 13px;
            padding: 5px 8px;
          }

          .disability-page .home-icon {
            width: 17px;
            height: 17px;
          }

          .disability-page .page-title {
            font-size: 21.5px;
            font-weight: 900;
            white-space: nowrap;
            margin-top: 8px;
          }

          .disability-page .page-subtitle {
            font-size: 14px;
          }

          .disability-page .card-container {
            width: calc(min(92%, 298px) + 2px);
            margin-top: 14px;
          }

          .disability-page .invitation-background {
            min-height: 0;
          }

          .disability-page .name-input {
            font-size: 15.5px;
            font-weight: 900;
            padding: 0 2px;
          }

          .disability-page .name-input::placeholder {
            font-size: 15.5px;
            font-weight: 900;
          }

          .disability-page .action-buttons {
            gap: 10px;
            margin-top: 71px;
          }

          .disability-page .action-btn {
            min-width: 132px;
            font-size: 14.5px;
            font-weight: 900;
            padding: 11px 14px;
          }
        }
      `}),(0,j.jsxs)(`div`,{className:`disability-page`,children:[(0,j.jsx)(`div`,{className:`initial-loader ${m?`is-hidden`:``}`,children:(0,j.jsx)(`span`,{children:`جاري تحميل الصفحة...`})}),(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsxs)(`div`,{className:`background-art`,"aria-hidden":`true`,children:[(0,j.jsx)(`div`,{className:`art-glow art-glow-one`}),(0,j.jsx)(`div`,{className:`art-glow art-glow-two`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-one`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-two`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-three`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-four`}),(0,j.jsx)(`div`,{className:`art-ribbon art-ribbon-one`}),(0,j.jsx)(`div`,{className:`art-ribbon art-ribbon-two`})]}),(0,j.jsx)(`main`,{className:`main-content`,children:(0,j.jsxs)(`div`,{className:`content-reveal ${m?`is-ready`:``}`,children:[(0,j.jsxs)(`div`,{className:`page-header`,children:[(0,j.jsxs)(`button`,{type:`button`,className:`home-btn`,onClick:()=>e(`/`),children:[(0,j.jsxs)(`svg`,{className:`home-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`m3 10 9-7 9 7`}),(0,j.jsx)(`path`,{d:`M5 9v11h14V9`}),(0,j.jsx)(`path`,{d:`M9 20v-6h6v6`})]}),(0,j.jsx)(`span`,{children:`الرئيسية`})]}),(0,j.jsxs)(`div`,{className:`page-title-group`,children:[(0,j.jsxs)(`h1`,{className:`page-title`,children:[(0,j.jsx)(`span`,{className:`title-line`,children:`دعوة اليوم العالمي`}),` `,(0,j.jsx)(`span`,{className:`title-line`,children:`للأشخاص ذوي الإعاقة`})]}),(0,j.jsx)(`p`,{className:`page-subtitle`,children:`ارفع صورتك واكتب اسمك ثلاثي`})]})]}),(0,j.jsxs)(`div`,{className:`card-container`,children:[(0,j.jsxs)(`div`,{className:`invitation`,children:[(0,j.jsx)(`img`,{className:`invitation-background`,src:Jc,alt:`دعوة اليوم العالمي للأشخاص ذوي الإعاقة`}),(0,j.jsxs)(`div`,{className:`photo-area`,children:[!g&&!x&&(0,j.jsxs)(`button`,{type:`button`,className:`photo-placeholder`,onClick:()=>t.current?.click(),children:[(0,j.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,j.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,j.jsx)(`span`,{children:`اضغط لرفع الصورة`})]}),g&&!x&&(0,j.jsx)(`img`,{className:`user-photo`,src:g,alt:`صورتك`}),x&&(0,j.jsxs)(`div`,{className:`photo-loading`,children:[(0,j.jsxs)(`svg`,{className:`loading-camera`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,j.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,j.jsx)(`span`,{children:`جاري تجهيز الصورة`}),(0,j.jsxs)(`span`,{className:`loading-percent`,children:[ee,`%`]})]})]}),(0,j.jsx)(`div`,{className:`name-area`,children:(0,j.jsx)(`input`,{ref:n,className:`name-input`,type:`text`,maxLength:50,placeholder:`اكتب اسمك هنا`,value:y,onChange:e=>b(ol(e.target.value)),"aria-label":`الاسم على الدعوة`})})]}),(0,j.jsx)(`input`,{ref:t,type:`file`,accept:`image/*`,hidden:!0,onChange:ue})]}),(0,j.jsxs)(`div`,{className:`action-buttons`,children:[(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(C||T||a.current)){w(!0);try{let e=await pe();if(!e)return;let t=await me(e),n=URL.createObjectURL(t),i=document.createElement(`a`);i.href=n,i.download=`دعوة-اليوم-العالمي-لذوي-الإعاقة.png`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3);let a=await fetch(r.current).then(e=>e.blob());await fl(y,a)}catch(e){console.error(`Download or registration error:`,e),alert(`حصلت مشكلة أثناء تجهيز الدعوة أو إرسال بيانات التسجيل.`)}finally{w(!1)}}},disabled:!g||x||C||T,children:C?`جاري التحميل...`:`تنزيل الدعوة`}),(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(C||T||a.current)){if(!navigator.share)alert(`المشاركة المباشرة غير متاحة على هذا المتصفح. يمكنك تنزيل الدعوة ومشاركتها من جهازك.`);else{ne(!0);try{let e=await pe();if(!e)return;let t=await me(e),n=new File([t],`دعوة-اليوم-العالمي-لذوي-الإعاقة.png`,{type:`image/png`});if(navigator.canShare&&!navigator.canShare({files:[n]})){alert(`هذا الجهاز لا يدعم مشاركة الصورة مباشرة. يمكنك تنزيل الدعوة أولًا.`);return}await navigator.share({title:`دعوة اليوم العالمي للأشخاص ذوي الإعاقة`,text:`الدعوة الخاصة بي`,files:[n]});let i=await fetch(r.current).then(e=>e.blob());await fl(y,i)}catch(e){e.name!==`AbortError`&&(console.error(`Share error:`,e),alert(`تعذرت مشاركة الدعوة. يمكنك تنزيلها بدلًا من ذلك.`))}finally{ne(!1)}}}},disabled:!g||x||C||T,children:T?`جاري المشاركة...`:`مشاركة الدعوة`})]})]})})]})]})]})}var hl=`/national/assets/HumanRights-veTNG10V.jpeg`,gl=`https://script.google.com/macros/s/AKfycbwpKDWxuE7yq5sK7rRna8syUKWsK7sJgJAndDo-OqScHoMxFZMXnE7oVF-zFyXzqFykiQ/exec`,G=`invitation_user_id`,_l={left:.06,top:.192,width:.408,height:.39},vl={left:.045,top:.593,width:.43,height:.055},yl=3,bl=e=>{let t=e.replace(/\s+/g,` `),n=/\s$/.test(t),r=t.trim().split(` `).filter(Boolean);return r.length===0?n?``:t.trimStart():r.length>yl?r.slice(0,yl).join(` `):r.length===yl&&n?r.join(` `):n?`${r.join(` `)} `:r.join(` `)},xl=e=>e.trim().split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length===3,Sl=()=>{let e=localStorage.getItem(G);return e||(e=typeof crypto<`u`&&crypto.randomUUID?crypto.randomUUID():`user-`+Date.now()+`-`+Math.random().toString(36).slice(2),localStorage.setItem(G,e)),e},Cl=e=>new Promise((t,n)=>{let r=new FileReader;r.onloadend=()=>t(r.result),r.onerror=()=>n(Error(`تعذر قراءة الصورة`)),r.readAsDataURL(e)}),wl=async(e,t)=>{let n=Sl(),r=t?await Cl(t):``,i={userId:n,name:e.trim(),imageData:r,invitationType:`human_rights`};await fetch(gl,{method:`POST`,mode:`no-cors`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify(i)})},Tl=async e=>{try{let t=new Image;t.src=e,t.decode&&await t.decode()}catch{}},El=`
  html,
  body {
    overflow-y: auto !important;
    overflow-x: hidden !important;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-y: auto;
    touch-action: pan-y;
  }

  .corruption-page,
  .corruption-page *,
  .corruption-page *::before,
  .corruption-page *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .corruption-page {
    min-height: 100vh;
    width: 100%;
    position: relative;
    overflow-x: clip;
    overflow-y: visible;
    overflow-anchor: none;
    touch-action: pan-y;
    color: #fff;
    font-family: Arial, Tahoma, sans-serif;
    direction: rtl;
    background: #102B50;
    isolation: isolate;
  }

  .corruption-page button,
  .corruption-page input {
    font-family: inherit;
  }

  .corruption-page .page {
    min-height: 100vh;
    width: 100%;
    position: relative;
    overflow-x: clip;
    overflow-y: visible;
    overflow-anchor: none;
    touch-action: pan-y;
    color: #fff;
    background: linear-gradient(
      135deg,
      #102945 0%,
      #17395d 38%,
      #1c4268 65%,
      #102945 100%
    );
    padding-bottom: 40px;
    isolation: isolate;
  }

  .corruption-page .content-reveal {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    opacity: 0;
    visibility: hidden;
    transition: opacity .25s ease, visibility .25s ease;
  }

  .corruption-page .content-reveal.is-ready {
    opacity: 1;
    visibility: visible;
  }

  .corruption-page .initial-loader {
    position: fixed;
    inset: 0;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(
      135deg,
      #102945 0%,
      #17395d 38%,
      #1c4268 65%,
      #102945 100%
    );
    color: #E8C779;
    font-size: 15px;
    font-weight: 800;
    opacity: 1;
    pointer-events: all;
    transition: opacity .22s ease;
  }

  .corruption-page .initial-loader.is-hidden {
    opacity: 0;
    pointer-events: none;
  }

  .corruption-page .background-art {
    position: absolute;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    pointer-events: none;
    contain: strict;
  }

  .corruption-page .art-wave {
    position: absolute;
    width: 150%;
    height: 280px;
    left: -25%;
    border-radius: 48% 52% 0 0 / 35% 40% 0 0;
    transform: rotate(-9deg);
  }

  .corruption-page .art-wave-one {
    top: -190px;
    background: linear-gradient(
      120deg,
      rgba(64,104,145,.34),
      rgba(24,58,91,.08)
    );
    border-bottom: 2px solid rgba(222,185,112,.42);
    box-shadow:
      0 8px 0 -6px rgba(222,185,112,.20),
      0 17px 0 -15px rgba(255,255,255,.13);
  }

  .corruption-page .art-wave-two {
    top: -155px;
    left: -30%;
    transform: rotate(-5deg);
    border-bottom: 1px solid rgba(255,255,255,.17);
    background: linear-gradient(
      100deg,
      rgba(255,255,255,.055),
      transparent 55%
    );
  }

  .corruption-page .art-wave-three {
    width: 145%;
    height: 300px;
    left: -20%;
    bottom: -215px;
    transform: rotate(8deg);
    border-top: 2px solid rgba(218,177,99,.40);
    background: linear-gradient(
      130deg,
      rgba(45,83,121,.16),
      rgba(13,36,62,.32)
    );
    box-shadow:
      0 -8px 0 -6px rgba(218,177,99,.18),
      0 -17px 0 -15px rgba(255,255,255,.12);
  }

  .corruption-page .art-wave-four {
    width: 150%;
    height: 260px;
    left: -28%;
    bottom: -205px;
    transform: rotate(4deg);
    border-top: 1px solid rgba(255,255,255,.18);
  }

  .corruption-page .art-ribbon {
    position: absolute;
    width: 520px;
    height: 95px;
    border-top: 2px solid rgba(218,177,99,.34);
    border-radius: 50%;
    transform: rotate(-28deg);
  }

  .corruption-page .art-ribbon-one {
    top: 23%;
    right: -390px;
    box-shadow: 0 -7px 0 -6px rgba(255,255,255,.15);
  }

  .corruption-page .art-ribbon-two {
    bottom: 22%;
    left: -390px;
    box-shadow: 0 -7px 0 -6px rgba(255,255,255,.15);
  }

  .corruption-page .art-glow {
    position: absolute;
    width: 600px;
    height: 400px;
    border-radius: 50%;
    filter: blur(75px);
    opacity: .16;
  }

  .corruption-page .art-glow-one {
    top: 10%;
    left: -350px;
    background: #426b91;
  }

  .corruption-page .art-glow-two {
    bottom: 5%;
    right: -350px;
    background: #b18a48;
    opacity: .12;
  }

  .corruption-page .main-content {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30px 15px;
    position: relative;
    z-index: 1;
  }

  .corruption-page .page-header {
    width: 100%;
    max-width: 820px;
    min-height: 55px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    margin-bottom: 28px;
  }

  .corruption-page .home-btn {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-width: 112px;
    border: 1px solid #d2a33e;
    border-radius: 11px;
    padding: 9px 13px;
    color: #edce83;
    background: linear-gradient(135deg,#1c4268,#102945);
    box-shadow: 0 5px 14px rgba(3,12,27,.25);
    font-size: 12px;
    font-weight: 800;
    cursor: pointer;
    white-space: nowrap;
    transition: background .25s ease, color .25s ease,
      border-color .25s ease, box-shadow .25s ease,
      transform .25s ease;
  }

  .corruption-page .home-btn:hover {
    background: linear-gradient(135deg,#edce83,#d2a33e);
    color: #142e4d;
    border-color: #f3d994;
    transform: translateY(calc(-50% - 2px));
    box-shadow: 0 7px 17px rgba(3,12,27,.32);
  }

  .corruption-page .home-btn:active {
    background: linear-gradient(135deg,#d2a33e,#edce83);
    color: #142e4d;
  }

  .corruption-page .home-icon {
    width: 17px;
    height: 17px;
    flex-shrink: 0;
  }

  .corruption-page .page-title-group {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }

  .corruption-page .page-title {
    width: 100%;
    padding: 0 135px;
    color: #E8C779;
    font-size: clamp(19px,2.5vw,24px);
    font-weight: 800;
    line-height: 1.6;
    text-align: center;
    text-shadow: 0 2px 7px rgba(3,12,27,.35);
  }

  .corruption-page .page-subtitle {
    width: 100%;
    padding: 0 135px;
    color: #f3e2b3;
    font-size: clamp(13px,1.5vw,15.5px);
    font-weight: 700;
    line-height: 1.5;
    text-align: center;
    text-shadow: 0 2px 6px rgba(3,12,27,.32);
  }

  .corruption-page .title-line {
    display: inline;
  }

  .corruption-page .card-container {
    width: min(100%,390px);
    position: relative;
    margin: 0 auto;
    padding: 0;
    overflow: hidden;
    border-radius: 15px;
    box-shadow:
      0 12px 28px rgba(3,12,27,.28),
      0 3px 8px rgba(3,12,27,.16);
    touch-action: pan-y;
  }

  .corruption-page .invitation {
    width: 100%;
    position: relative;
    overflow: hidden;
    border-radius: 14px;
    background: #fff;
    isolation: isolate;
    touch-action: pan-y;
  }

  .corruption-page .invitation-background {
    position: relative;
    width: 100%;
    height: auto;
    display: block;
    object-fit: contain;
    border-radius: inherit;
    -webkit-user-drag: none;
  }

  .corruption-page .photo-area {
    position: absolute;
    top: ${_l.top*100}%;
    left: ${_l.left*100}%;
    width: ${_l.width*100}%;
    height: ${_l.height*100}%;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 12px;
    isolation: isolate;
    touch-action: pan-y;
  }

  .corruption-page .photo-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 9px;
    cursor: pointer;
    color: #17366d;
    background: rgba(255,255,255,.90);
    border: 2px dashed #d2a33e;
    border-radius: 12px;
    overflow: hidden;
    text-align: center;
    padding: 8px;
    font-size: clamp(11px,2.2vw,15px);
    font-weight: 800;
    touch-action: pan-y;
  }

  .corruption-page .photo-placeholder svg {
    width: 35px;
    height: 35px;
  }

  .corruption-page .user-photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    display: block;
    border-radius: 12px;
    overflow: hidden;
    touch-action: pan-y;
    -webkit-user-drag: none;
    cursor: pointer;
  }

  .corruption-page .name-area {
    position: absolute;
    top: ${vl.top*100}%;
    left: ${vl.left*100}%;
    width: ${vl.width*100}%;
    height: ${vl.height*100}%;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .corruption-page .name-input {
    width: 100%;
    height: 100%;
    border: 0;
    outline: none;
    background: transparent;
    color: #fff;
    text-align: center;
    font-family: Arial,Tahoma,sans-serif;
    font-size: clamp(12px,2.2vw,17px);
    font-weight: 800;
    padding: 0 8px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .corruption-page .name-input::placeholder {
    color: rgba(255,255,255,.75);
    font-size: clamp(12px,2.1vw,16px);
    opacity: 1;
  }

  .corruption-page .action-buttons {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
    margin-top: 42px;
  }

  .corruption-page .action-btn {
    min-width: 152px;
    border: 1px solid rgba(255,255,255,.2);
    border-radius: 25px;
    padding: 12px 22px;
    color: #142e4d;
    background: linear-gradient(135deg,#edce83,#d2a33e);
    box-shadow: 0 4px 10px rgba(3,12,27,.16);
    font-size: 15px;
    font-weight: 800;
    cursor: pointer;
    transition: all .25s ease;
  }

  .corruption-page .action-btn:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 7px 15px rgba(3,12,27,.25);
  }

  .corruption-page .action-btn:disabled {
    opacity: .5;
    cursor: not-allowed;
  }

  @media (min-width:901px) {
    .corruption-page .main-content {
      padding-top: 35px;
    }

    .corruption-page .page-header {
      max-width: 820px;
      margin-bottom: 30px;
    }

    .corruption-page .card-container {
      width: min(100%,390px);
    }

    .corruption-page .page-title {
      font-size: 24px;
    }

    .corruption-page .page-subtitle {
      font-size: 15.5px;
    }

    .corruption-page .home-btn {
      min-width: 115px;
      padding: 9px 14px;
      font-size: 12px;
    }

    .corruption-page .home-icon {
      width: 17px;
      height: 17px;
    }

    .corruption-page .name-input {
      font-size: 16.5px;
    }

    .corruption-page .name-input::placeholder {
      font-size: 15.5px;
    }

    .corruption-page .action-btn {
      font-size: 15px;
    }

    .corruption-page .action-buttons {
      margin-top: 42px;
    }
  }

  @media (min-width:600px) and (max-width:900px) {
    .corruption-page .main-content {
      padding: 30px 18px;
    }

    .corruption-page .page-header {
      width: 100%;
      max-width: 720px;
      margin-bottom: 28px;
    }

    .corruption-page .home-btn {
      min-width: 108px;
      padding: 8px 12px;
      font-size: 12px;
    }

    .corruption-page .home-icon {
      width: 16px;
      height: 16px;
    }

    .corruption-page .page-title {
      padding: 0 125px;
      font-size: 21px;
    }

    .corruption-page .page-subtitle {
      padding: 0 125px;
      font-size: 14px;
    }

    .corruption-page .card-container {
      width: min(88%,350px);
    }

    .corruption-page .name-input {
      font-size: clamp(10.5px,1.9vw,14px);
      padding: 0 5px;
    }

    .corruption-page .name-input::placeholder {
      font-size: clamp(10.5px,1.85vw,13.5px);
    }

    .corruption-page .action-btn {
      font-size: 14.5px;
    }

    .corruption-page .action-buttons {
      margin-top: 40px;
    }
  }

  @media (max-width:599px) {
    .corruption-page .initial-loader {
      font-size: 20px;
      font-weight: 900;
    }

    .corruption-page .main-content {
      padding: 34px 10px 48px;
    }

    .corruption-page .page-header {
      width: 100%;
      min-height: auto;
      display: flex;
      flex-direction: column;
      align-items: stretch;
      justify-content: flex-start;
      margin-bottom: 36px;
      gap: 20px;
    }

    .corruption-page .home-btn {
      order: 1;
      position: relative;
      top: auto;
      right: auto;
      align-self: flex-start;
      transform: none;
      min-width: 106px;
      width: fit-content;
      padding: 5px 9px;
      gap: 7px;
      font-size: 14px;
      border-radius: 10px;
    }

    .corruption-page .home-btn:hover {
      transform: translateY(-2px);
    }

    .corruption-page .home-icon {
      width: 18px;
      height: 18px;
    }

    .corruption-page .page-title-group {
      order: 2;
      gap: 8px;
    }

    .corruption-page .page-title {
      width: 100%;
      max-width: 100%;
      padding: 0 2px;
      margin: 10px auto 0;
      font-size: clamp(22px,5.6vw,26px);
      font-weight: 900;
      line-height: 1.4;
      white-space: nowrap;
      text-align: center;
    }

    .corruption-page .page-subtitle {
      width: 100%;
      max-width: 100%;
      padding: 0 4px;
      margin: 0 auto;
      font-size: 15px;
      font-weight: 800;
      line-height: 1.4;
      text-align: center;
    }

    .corruption-page .title-line {
      display: inline;
    }

    .corruption-page .card-container {
      width: calc(min(90%,324px) + 2px);
      margin-top: 16px;
      border-radius: 13px;
    }

    .corruption-page .invitation {
      width: 100%;
      border-radius: 12px;
    }

    .corruption-page .invitation-background {
      width: 100%;
      height: auto;
      min-height: 0;
      object-fit: contain;
    }

    .corruption-page .photo-area,
    .corruption-page .photo-placeholder,
    .corruption-page .user-photo {
      border-radius: 10px;
    }

    .corruption-page .photo-placeholder {
      gap: 6px;
      font-size: clamp(10.5px,2.8vw,13px);
      padding: 6px;
    }

    .corruption-page .photo-placeholder svg {
      width: 28px;
      height: 28px;
    }

    .corruption-page .name-input {
      font-size: 17px;
      font-weight: 900;
      padding: 0 3px;
    }

    .corruption-page .name-input::placeholder {
      font-size: 17px;
      font-weight: 900;
      color: rgba(255,255,255,.94);
    }

    .corruption-page .action-buttons {
      gap: 12px;
      margin-top: 79px;
    }

    .corruption-page .action-btn {
      min-width: 142px;
      padding: 12px 17px;
      font-size: 15.5px;
      font-weight: 900;
    }
  }

  @media (max-width:380px) {
    .corruption-page .initial-loader {
      font-size: 19px;
      font-weight: 900;
    }

    .corruption-page .main-content {
      padding: 28px 8px 44px;
    }

    .corruption-page .page-header {
      margin-bottom: 32px;
      gap: 18px;
    }

    .corruption-page .home-btn {
      min-width: 100px;
      font-size: 13px;
      padding: 5px 8px;
    }

    .corruption-page .home-icon {
      width: 17px;
      height: 17px;
    }

    .corruption-page .page-title {
      font-size: 21.5px;
      font-weight: 900;
      white-space: nowrap;
      margin-top: 8px;
    }

    .corruption-page .page-subtitle {
      font-size: 14px;
    }

    .corruption-page .card-container {
      width: calc(min(92%,298px) + 2px);
      margin-top: 14px;
    }

    .corruption-page .invitation-background {
      min-height: 0;
    }

    .corruption-page .name-input {
      font-size: 15.5px;
      font-weight: 900;
      padding: 0 2px;
    }

    .corruption-page .name-input::placeholder {
      font-size: 15.5px;
      font-weight: 900;
    }

    .corruption-page .action-buttons {
      gap: 10px;
      margin-top: 71px;
    }

    .corruption-page .action-btn {
      min-width: 132px;
      font-size: 14.5px;
      font-weight: 900;
      padding: 11px 14px;
    }
  }
`;function Dl(){let e=xt(),t=(0,v.useRef)(null),n=(0,v.useRef)(null),r=(0,v.useRef)(null),[i,a]=(0,v.useState)(!1),[o,s]=(0,v.useState)(null),[c,l]=(0,v.useState)(``),[u,d]=(0,v.useState)(!1),[f,p]=(0,v.useState)(!1);(0,v.useEffect)(()=>{let e=!0,t=new Image;t.src=hl;let n=()=>{t.decode?t.decode().catch(()=>{}).finally(()=>{e&&a(!0)}):e&&a(!0)};return t.complete?n():(t.onload=n,t.onerror=()=>{e&&a(!0)}),()=>{e=!1,r.current&&URL.revokeObjectURL(r.current)}},[]);let m=async e=>{let t=null,n=null,r=0,i=0;if(typeof createImageBitmap==`function`)try{t=await createImageBitmap(e),r=t.width,i=t.height}catch{t=null}if(!t){n=URL.createObjectURL(e);try{t=await new Promise((e,t)=>{let r=new Image;r.onload=()=>e(r),r.onerror=()=>t(Error(`تعذر قراءة الصورة`)),r.src=n})}finally{URL.revokeObjectURL(n)}r=t.naturalWidth||t.width,i=t.naturalHeight||t.height}let a=typeof window<`u`&&window.innerWidth<=599?600:1024,o=r,s=i;if(o>a||s>a){let e=Math.min(a/o,a/s);o=Math.max(1,Math.round(o*e)),s=Math.max(1,Math.round(s*e))}let c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`);l.clearRect(0,0,o,s),l.drawImage(t,0,0,o,s),typeof t.close==`function`&&t.close();let u=await new Promise(e=>{c.toBlob(e,`image/png`,.92)});if(u||=await new Promise(e=>{c.toBlob(e,`image/jpeg`,.88)}),c.width=0,c.height=0,!u)throw Error(`تعذر تجهيز الصورة`);return u},h=async e=>{let n=e.target.files?.[0];if(n){if(!n.type.startsWith(`image/`))alert(`من فضلك اختاري صورة صحيحة.`),e.target.value=``;else try{let e=await m(n);r.current&&URL.revokeObjectURL(r.current);let t=URL.createObjectURL(e);r.current=t,await Tl(t),s(t)}catch(e){console.error(`Photo upload error:`,e),alert(`حصلت مشكلة أثناء تحميل الصورة. حاولي مرة تانية.`)}finally{t.current&&(t.current.value=``)}}},g=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`تعذر تحميل الصورة`)),r.src=e}),_=(e,t,n,r)=>{let i=n*_l.left,a=r*_l.top,o=n*_l.width,s=r*_l.height,c=t.naturalWidth||t.width,l=t.naturalHeight||t.height,u=Math.max(o/c,s/l),d=c*u,f=l*u,p=i+(o-d)/2,m=a,h=n/500*14;e.save(),e.beginPath(),e.roundRect(i,a,o,s,h),e.clip(),e.drawImage(t,p,m,d,f),e.restore()},y=async()=>{let e=c.trim().replace(/\s+/g,` `);if(!r.current)return alert(`من فضلك ارفعي صورتك أولًا.`),null;if(!e)return alert(`من فضلك اكتبي اسمك ثلاثي.`),n.current?.focus(),null;if(!xl(e))return alert(`من فضلك اكتبي الاسم ثلاثي (ثلاث كلمات).`),n.current?.focus(),null;let t=await g(hl),i=document.createElement(`canvas`);i.width=t.naturalWidth,i.height=t.naturalHeight;let a=i.getContext(`2d`);a.drawImage(t,0,0,i.width,i.height);let o=await g(r.current);_(a,o,i.width,i.height);let s=i.width*(vl.left+vl.width/2),l=i.height*(vl.top+vl.height/2),u=i.width*vl.width*.94,d=i.width*.056;for(a.save(),a.direction=`rtl`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#FFFFFF`,a.shadowColor=`rgba(0,0,0,0.32)`,a.shadowBlur=3,a.font=`900 ${d}px Arial, Tahoma, sans-serif`;a.measureText(e).width>u&&d>i.width*.025;)--d,a.font=`900 ${d}px Arial, Tahoma, sans-serif`;return a.fillText(e,s,l,u),a.restore(),i},b=e=>new Promise((t,n)=>{e.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز صورة الدعوة`))},`image/png`)});return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`style`,{children:El}),(0,j.jsxs)(`div`,{className:`corruption-page`,children:[(0,j.jsx)(`div`,{className:`initial-loader ${i?`is-hidden`:``}`,children:(0,j.jsx)(`span`,{children:`جاري تحميل الصفحة...`})}),(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsxs)(`div`,{className:`background-art`,"aria-hidden":`true`,children:[(0,j.jsx)(`div`,{className:`art-glow art-glow-one`}),(0,j.jsx)(`div`,{className:`art-glow art-glow-two`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-one`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-two`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-three`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-four`}),(0,j.jsx)(`div`,{className:`art-ribbon art-ribbon-one`}),(0,j.jsx)(`div`,{className:`art-ribbon art-ribbon-two`})]}),(0,j.jsx)(`main`,{className:`main-content`,children:(0,j.jsxs)(`div`,{className:`content-reveal ${i?`is-ready`:``}`,children:[(0,j.jsxs)(`div`,{className:`page-header`,children:[(0,j.jsxs)(`button`,{type:`button`,className:`home-btn`,onClick:()=>e(`/`),children:[(0,j.jsxs)(`svg`,{className:`home-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`m3 10 9-7 9 7`}),(0,j.jsx)(`path`,{d:`M5 9v11h14V9`}),(0,j.jsx)(`path`,{d:`M9 20v-6h6v6`})]}),(0,j.jsx)(`span`,{children:`الرئيسية`})]}),(0,j.jsxs)(`div`,{className:`page-title-group`,children:[(0,j.jsxs)(`h1`,{className:`page-title`,children:[(0,j.jsx)(`span`,{className:`title-line`,children:`دعوة اليوم العالمي`}),` `,(0,j.jsx)(`span`,{className:`title-line`,children:`لحقوق الإنسان`})]}),(0,j.jsx)(`p`,{className:`page-subtitle`,children:`ارفع صورتك بخلفية بيضاء واكتب اسمك ثلاثي`})]})]}),(0,j.jsxs)(`div`,{className:`card-container`,children:[(0,j.jsxs)(`div`,{className:`invitation`,children:[(0,j.jsx)(`img`,{className:`invitation-background`,src:hl,alt:`دعوة اليوم العالمي لحقوق الإنسان`}),(0,j.jsxs)(`div`,{className:`photo-area`,children:[!o&&(0,j.jsxs)(`button`,{type:`button`,className:`photo-placeholder`,onClick:()=>t.current?.click(),children:[(0,j.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,j.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,j.jsx)(`span`,{children:`اضغط لرفع الصورة`})]}),o&&(0,j.jsx)(`img`,{className:`user-photo`,src:o,alt:`صورتك`,onClick:()=>t.current?.click()})]}),(0,j.jsx)(`div`,{className:`name-area`,children:(0,j.jsx)(`input`,{ref:n,className:`name-input`,type:`text`,maxLength:50,placeholder:`اكتب اسمك هنا`,value:c,onChange:e=>l(bl(e.target.value)),"aria-label":`الاسم على الدعوة`})})]}),(0,j.jsx)(`input`,{ref:t,type:`file`,accept:`image/*`,hidden:!0,onChange:h})]}),(0,j.jsxs)(`div`,{className:`action-buttons`,children:[(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(u||f)){d(!0);try{let e=await y();if(!e)return;let t=await b(e),n=URL.createObjectURL(t),i=document.createElement(`a`);i.href=n,i.download=`دعوة-اليوم-العالمي-لحقوق-الإنسان.png`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3);let a=await fetch(r.current).then(e=>e.blob());await wl(c,a)}catch(e){console.error(`Download or registration error:`,e),alert(`حصلت مشكلة أثناء تجهيز الدعوة أو إرسال بيانات التسجيل.`)}finally{d(!1)}}},disabled:!o||u||f,children:u?`جاري التحميل...`:`تنزيل الدعوة`}),(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(u||f)){if(!navigator.share)alert(`المشاركة المباشرة غير متاحة على هذا المتصفح. يمكنك تنزيل الدعوة ومشاركتها من جهازك.`);else{p(!0);try{let e=await y();if(!e)return;let t=await b(e),n=new File([t],`دعوة-اليوم-العالمي-لحقوق-الإنسان.png`,{type:`image/png`});if(navigator.canShare&&!navigator.canShare({files:[n]})){alert(`هذا الجهاز لا يدعم مشاركة الصورة مباشرة. يمكنك تنزيل الدعوة أولًا.`);return}await navigator.share({title:`دعوة اليوم العالمي لحقوق الإنسان`,text:`الدعوة الخاصة بي`,files:[n]});let i=await fetch(r.current).then(e=>e.blob());await wl(c,i)}catch(e){e.name!==`AbortError`&&(console.error(`Share error:`,e),alert(`تعذرت مشاركة الدعوة. يمكنك تنزيلها بدلًا من ذلك.`))}finally{p(!1)}}}},disabled:!o||u||f,children:f?`جاري المشاركة...`:`مشاركة الدعوة`})]})]})})]})]})]})}var Ol=`/national/assets/Lecture-Dk_WTDbg.png`,kl=3,Al={left:.037,top:.284,width:.21,height:.373},jl={left:.286,top:.516,width:.556,height:.078},Ml=3,Nl=.92,Pl=`دعوة-محاضرة-تحديات-الأمن-القومي.png`,Fl={model:`isnet_quint8`,output:{format:`image/png`,quality:1}},Il=[`https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm`,`https://esm.sh/@imgly/background-removal@1.7.0`],Ll=e=>`
import { removeBackground } from "${e}";
const config = ${JSON.stringify(Fl)};
self.onmessage = async ({ data }) => {
  try {
    const blob = await removeBackground(data, config);
    self.postMessage({ blob });
  } catch (error) {
    self.postMessage({ error: String(error?.message || error) });
  }
};
`,Rl=()=>{let e=null,t=0,n=!1,r=null,i=()=>{e?.terminate(),e=null,r?.(Error(`Cancelled`)),r=null},a=n=>new Promise((i,a)=>{if(!e){let n=URL.createObjectURL(new Blob([Ll(Il[t])],{type:`text/javascript`}));e=new Worker(n,{type:`module`}),URL.revokeObjectURL(n)}r=a,e.onmessage=({data:e})=>{r=null,e.error?a(Error(e.error)):i(e.blob)},e.onerror=()=>{r=null,a(Error(`Worker failed`))},e.postMessage(n)});return{run:async r=>{i();let o,s=t;for(let i=0;i<Il.length;i++){t=(s+i)%Il.length;try{return await a(r)}catch(t){if(o=t,n||t.message===`Cancelled`)break;console.warn(`Worker error:`,t),e?.terminate(),e=null}}throw o},destroy:()=>{n=!0,i()}}},zl=e=>new Promise(t=>setTimeout(t,e)),Bl=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`تعذر تحميل الصورة`)),r.src=e}),Vl=e=>new Promise((t,n)=>{e.toBlob(e=>e?t(e):n(Error(`تعذر تجهيز الصورة`)),`image/png`)}),Hl=async(e,t=900)=>{let n=await createImageBitmap(e);try{let r=Math.min(1,t/Math.max(n.width,n.height));if(r===1)return e;let i=document.createElement(`canvas`);return i.width=Math.round(n.width*r),i.height=Math.round(n.height*r),i.getContext(`2d`).drawImage(n,0,0,i.width,i.height),await Vl(i)}finally{n.close()}},Ul=e=>{let t=e.replace(/\s+/g,` `),n=t.trim().split(` `).filter(Boolean);if(!n.length)return``;let r=n.slice(0,kl).join(` `);return t.endsWith(` `)&&n.length<kl?r+` `:r},Wl=e=>e.trim().split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length===kl,Gl=({className:e})=>(0,j.jsxs)(`svg`,{className:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,j.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]});function Kl(){let e=xt(),t=(0,v.useRef)(null),n=(0,v.useRef)(null),r=(0,v.useRef)(null),i=(0,v.useRef)(null),a=(0,v.useRef)(null),o=(0,v.useRef)(0),s=(0,v.useRef)(null),c=(0,v.useRef)(0),[l,u]=(0,v.useState)(!1),[d,f]=(0,v.useState)(null),[p,m]=(0,v.useState)(``),[h,g]=(0,v.useState)(!1),[_,y]=(0,v.useState)(0),[b,x]=(0,v.useState)(``),[S,ee]=(0,v.useState)(``),te=e=>{c.current=e,y(e)},C=()=>clearInterval(a.current),w=()=>{C(),te(0);let e=Date.now();a.current=setInterval(()=>{let t=Math.floor(95*(1-Math.exp(-(Date.now()-e)/12e3)));te(Math.max(c.current,t))},150)},T=()=>{i.current&&URL.revokeObjectURL(i.current),i.current=null,f(null)};(0,v.useEffect)(()=>{let e=!0;s.current=Rl();let t=new Image;return t.src=Ol,t.decode().catch(()=>{}).finally(()=>e&&u(!0)),()=>{e=!1,o.current++,clearInterval(a.current),s.current?.destroy(),i.current&&URL.revokeObjectURL(i.current)}},[]);let ne=async e=>{let t=e.target.files?.[0];if(e.target.value=``,!t)return;if(!t.type.startsWith(`image/`)){alert(`من فضلك اختاري صورة صحيحة.`);return}let n=++o.current,r=()=>n!==o.current;T(),x(``),g(!0),w();try{await zl(50);let e=await Hl(t);if(r())return;let n=await s.current.run(e);if(r())return;C();for(let e=Math.max(c.current,95);e<=100;e++)if(te(e),await zl(40),r())return;i.current=URL.createObjectURL(n),f(i.current),g(!1)}catch(e){if(console.error(`Background removal error:`,e),r())return;C(),g(!1),x(`تعذرت إزالة الخلفية. تأكدي من اتصال الإنترنت وجربي صورة أخرى.`)}},E=async()=>{let e=p.trim().replace(/\s+/g,` `);if(!i.current)return alert(`من فضلك ارفعي صورتك أولًا.`),null;if(!Wl(e))return alert(`من فضلك اكتبي الاسم ثلاثي (ثلاث كلمات).`),n.current?.focus(),null;let[t,a]=await Promise.all([Bl(Ol),Bl(i.current)]),o=document.createElement(`canvas`);o.width=t.naturalWidth,o.height=t.naturalHeight;let s=o.getContext(`2d`);s.drawImage(t,0,0);let c=r.current?.clientWidth||390,l=o.width/c,u=o.width*Al.left,d=o.height*Al.top,f=o.width*Al.width,m=o.height*Al.height,h=Math.max(f/a.naturalWidth,m/a.naturalHeight),g=a.naturalWidth*h,_=a.naturalHeight*h;s.save(),s.beginPath(),s.roundRect?s.roundRect(u,d,f,m,o.width*(Ml/100)):s.rect(u,d,f,m),s.clip(),s.drawImage(a,u+(f-g)/2,d+(m-_)/2,g,_),s.restore();let v=o.width*jl.width*.94,y=parseFloat(getComputedStyle(n.current).fontSize)*l*Nl,b=()=>{s.font=`900 ${y}px Arial, Tahoma, sans-serif`};for(s.direction=`rtl`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=`#17366D`,b();s.measureText(e).width>v&&y>10;)--y,b();return s.fillText(e,o.width*(jl.left+jl.width/2),o.height*(jl.top+jl.height/2),v),o},re=async()=>{if(!(S||h)){ee(`download`);try{let e=await E();if(!e)return;let t=URL.createObjectURL(await Vl(e)),n=document.createElement(`a`);n.href=t,n.download=Pl,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),3e3)}catch(e){console.error(e),alert(`حدثت مشكلة أثناء تجهيز الدعوة.`)}finally{ee(``)}}},ie=async()=>{if(!(S||h)){if(!navigator.share)alert(`المشاركة المباشرة غير متاحة على هذا المتصفح. يمكنك تنزيل الدعوة ومشاركتها.`);else{ee(`share`);try{let e=await E();if(!e)return;let t=new File([await Vl(e)],Pl,{type:`image/png`});if(navigator.canShare&&!navigator.canShare({files:[t]})){alert(`هذا الجهاز لا يدعم مشاركة الصورة مباشرة. يمكنك تنزيل الدعوة أولًا.`);return}await navigator.share({title:`دعوة محاضرة تحديات الأمن القومي ومستقبل الشباب`,text:`دعوتي لحضور المحاضرة`,files:[t]})}catch(e){e.name!==`AbortError`&&(console.error(e),alert(`تعذرت مشاركة الدعوة. يمكنك تنزيلها بدلًا من ذلك.`))}finally{ee(``)}}}},ae=!d||h||!!S,oe=()=>t.current?.click();return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`style`,{children:`
        html { overflow-y: auto; }
        body { height: auto; overflow: visible; touch-action: pan-y pinch-zoom; }

        .lecture-page, .lecture-page *, .lecture-page *::before, .lecture-page *::after {
          box-sizing: border-box; margin: 0; padding: 0;
        }
        .lecture-page {
          min-height: 100vh; min-height: 100dvh; width: 100%;
          position: relative; overflow-x: clip; isolation: isolate;
          direction: rtl; color: #fff; font-family: Arial, Tahoma, sans-serif;
          background: linear-gradient(135deg, #102945, #17395d 38%, #1c4268 65%, #102945);
        }
        .lecture-page .initial-loader {
          position: fixed; inset: 0; z-index: 20; display: grid; place-items: center;
          background: #102945; color: #E8C779; font-size: 18px; font-weight: 800;
          transition: opacity .25s;
        }
        .lecture-page .initial-loader.is-hidden { opacity: 0; pointer-events: none; }

        .lecture-page .background-art {
          position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0;
        }
        .lecture-page .art-wave {
          position: absolute; width: 150%; height: 280px; left: -25%;
          border-radius: 48% 52% 0 0 / 35% 40% 0 0;
        }
        .lecture-page .art-wave-one {
          top: -190px; transform: rotate(-9deg);
          background: linear-gradient(120deg, rgba(64,104,145,.34), rgba(24,58,91,.08));
          border-bottom: 2px solid rgba(222,185,112,.42);
        }
        .lecture-page .art-wave-two {
          top: -155px; left: -30%; transform: rotate(-5deg);
          border-bottom: 1px solid rgba(255,255,255,.17);
        }
        .lecture-page .art-wave-three {
          bottom: -215px; transform: rotate(8deg);
          border-top: 2px solid rgba(218,177,99,.4);
          background: linear-gradient(130deg, rgba(45,83,121,.16), rgba(13,36,62,.32));
        }
        .lecture-page .art-wave-four {
          bottom: -205px; transform: rotate(4deg);
          border-top: 1px solid rgba(255,255,255,.18);
        }

        .lecture-page .main-content {
          position: relative; z-index: 1; width: 100%;
          display: flex; flex-direction: column; align-items: center;
          padding: clamp(24px, 5vw, 35px) clamp(8px, 3vw, 18px) 48px;
          opacity: 0; transition: opacity .25s;
        }
        .lecture-page .main-content.is-ready { opacity: 1; }

        .lecture-page .page-header {
          width: 100%; max-width: 820px; position: relative;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: clamp(24px, 6vw, 34px);
        }
        .lecture-page .home-btn {
          position: absolute; right: 0; top: 50%; transform: translateY(-50%);
          display: inline-flex; align-items: center; gap: 7px; padding: 8px 12px;
          border: 1px solid #d2a33e; border-radius: 11px; cursor: pointer;
          color: #edce83; background: linear-gradient(135deg, #1c4268, #102945);
          font: 800 13px Arial, Tahoma, sans-serif; white-space: nowrap;
        }
        .lecture-page .home-btn:hover { background: #d2a33e; color: #142e4d; }
        .lecture-page .home-icon { width: 17px; height: 17px; }
        .lecture-page .page-title-group {
          width: 100%; display: grid; gap: 8px; text-align: center; padding: 0 135px;
        }
        .lecture-page .page-title {
          color: #E8C779; font-size: clamp(21px, 3vw, 25px); font-weight: 900; line-height: 1.5;
        }
        .lecture-page .page-subtitle {
          color: #f3e2b3; font-size: clamp(14px, 2vw, 15.5px); font-weight: 700;
        }

        .lecture-page .card-container {
          width: min(92%, 390px); container-type: inline-size; position: relative;
          overflow: hidden; border-radius: 14px; background: #fff;
          box-shadow: 0 12px 28px rgba(3,12,27,.28);
        }
        .lecture-page .invitation { position: relative; width: 100%; }
        .lecture-page .invitation-background { display: block; width: 100%; height: auto; }

        .lecture-page .photo-area {
          position: absolute; overflow: hidden; border-radius: ${Ml}cqw;
          top: ${Al.top*100}%; left: ${Al.left*100}%;
          width: ${Al.width*100}%; height: ${Al.height*100}%;
        }
        .lecture-page .photo-placeholder, .lecture-page .processing-box,
        .lecture-page .photo-error {
          width: 100%; height: 100%; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 1.3cqw; padding: 4px;
          text-align: center; color: #17366d; font-weight: 800; line-height: 1.5;
        }
        .lecture-page .photo-placeholder {
          border: 0; cursor: pointer; background: rgba(255,255,255,.15);
          font-size: 3.6cqw; font-family: Arial, Tahoma, sans-serif;
        }
        .lecture-page .photo-placeholder svg { width: 6cqw; height: 6cqw; }
        .lecture-page .processing-box, .lecture-page .photo-error {
          background: rgba(255,255,255,.94);
        }
        .lecture-page .processing-camera { width: 4.5cqw; height: 4.5cqw; flex-shrink: 0; }
        .lecture-page .processing-number {
          font-size: 2.8cqw; font-weight: 900; direction: ltr; font-variant-numeric: tabular-nums;
        }
        .lecture-page .processing-text { font-size: 1.9cqw; white-space: nowrap; }
        .lecture-page .progress-track {
          width: 65%; height: 1cqw; flex-shrink: 0; overflow: hidden;
          border-radius: 20px; background: #e8e3d8;
        }
        .lecture-page .progress-fill {
          height: 100%; background: linear-gradient(90deg, #c49a53, #edce83);
          transition: width .15s linear;
        }
        .lecture-page .user-photo {
          width: 100%; height: 100%; display: block;
          object-fit: cover; object-position: center;
        }
        .lecture-page .photo-error { color: #a32929; font-size: 2.6cqw; }
        .lecture-page .photo-error button {
          border: 0; background: transparent; color: #17366d;
          font-weight: 900; font-size: 2.8cqw; cursor: pointer;
        }

        .lecture-page .name-area {
          position: absolute;
          top: ${jl.top*100}%; left: ${jl.left*100}%;
          width: ${jl.width*100}%; height: ${jl.height*100}%;
        }
        .lecture-page .name-input {
          width: 100%; height: 100%; border: 0; outline: none; background: transparent;
          color: #17366d; text-align: center; padding: 0 4px;
          font-family: Arial, Tahoma, sans-serif; font-size: 4.6cqw; font-weight: 900;
        }
        .lecture-page .name-input::placeholder { color: rgba(23,54,109,.7); }

        .lecture-page .action-buttons {
          width: 100%; display: flex; flex-wrap: wrap; justify-content: center;
          gap: 12px; margin-top: clamp(42px, 14vw, 72px);
        }
        .lecture-page .action-btn {
          min-width: 142px; padding: 12px 18px; border-radius: 25px; cursor: pointer;
          border: 1px solid rgba(255,255,255,.2); color: #142e4d;
          background: linear-gradient(135deg, #edce83, #d2a33e);
          font: 800 15px Arial, Tahoma, sans-serif;
        }
        .lecture-page .action-btn:disabled { opacity: .5; cursor: not-allowed; }
        .lecture-page button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }

        @media (min-width: 901px) {
          .lecture-page .action-buttons { margin-top: 42px; }
        }
        @media (max-width: 699px) {
          .lecture-page .page-header { flex-direction: column; gap: 20px; }
          .lecture-page .home-btn { position: static; transform: none; align-self: flex-start; }
          .lecture-page .page-title-group { padding: 0 4px; }
        }
      `}),(0,j.jsxs)(`div`,{className:`lecture-page`,children:[(0,j.jsx)(`div`,{className:`initial-loader ${l?`is-hidden`:``}`,children:`جاري تحميل الصفحة...`}),(0,j.jsxs)(`div`,{className:`background-art`,"aria-hidden":`true`,children:[(0,j.jsx)(`div`,{className:`art-wave art-wave-one`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-two`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-three`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-four`})]}),(0,j.jsxs)(`main`,{className:`main-content ${l?`is-ready`:``}`,children:[(0,j.jsxs)(`div`,{className:`page-header`,children:[(0,j.jsxs)(`button`,{type:`button`,className:`home-btn`,onClick:()=>e(`/Invitations`),children:[(0,j.jsxs)(`svg`,{className:`home-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`m3 10 9-7 9 7`}),(0,j.jsx)(`path`,{d:`M5 9v11h14V9`}),(0,j.jsx)(`path`,{d:`M9 20v-6h6v6`})]}),(0,j.jsx)(`span`,{children:`العودة للدعوات`})]}),(0,j.jsxs)(`div`,{className:`page-title-group`,children:[(0,j.jsx)(`h1`,{className:`page-title`,children:`دعوة محاضرة تحديات الأمن القومي ومستقبل الشباب`}),(0,j.jsx)(`p`,{className:`page-subtitle`,children:`ارفع صورتك واكتب اسمك ثلاثي`})]})]}),(0,j.jsxs)(`div`,{className:`card-container`,ref:r,children:[(0,j.jsxs)(`div`,{className:`invitation`,children:[(0,j.jsx)(`img`,{className:`invitation-background`,src:Ol,alt:`دعوة محاضرة تحديات الأمن القومي ومستقبل الشباب`}),(0,j.jsxs)(`div`,{className:`photo-area`,children:[!d&&!h&&!b&&(0,j.jsxs)(`button`,{type:`button`,className:`photo-placeholder`,onClick:oe,children:[(0,j.jsx)(Gl,{}),(0,j.jsx)(`span`,{children:`اضغط لرفع الصورة`})]}),h&&(0,j.jsxs)(`div`,{className:`processing-box`,role:`status`,children:[(0,j.jsx)(Gl,{className:`processing-camera`}),(0,j.jsxs)(`div`,{className:`processing-number`,children:[_,`%`]}),(0,j.jsx)(`div`,{className:`progress-track`,children:(0,j.jsx)(`div`,{className:`progress-fill`,style:{width:`${_}%`}})}),(0,j.jsx)(`span`,{className:`processing-text`,children:`جاري إزالة الخلفية...`})]}),d&&(0,j.jsx)(`img`,{className:`user-photo`,src:d,alt:`صورتك بعد إزالة الخلفية`}),b&&(0,j.jsxs)(`div`,{className:`photo-error`,children:[b,(0,j.jsx)(`button`,{type:`button`,onClick:oe,children:`حاولي مرة أخرى`})]})]}),(0,j.jsx)(`div`,{className:`name-area`,children:(0,j.jsx)(`input`,{ref:n,className:`name-input`,type:`text`,maxLength:50,placeholder:`اكتب اسمك هنا`,value:p,onChange:e=>m(Ul(e.target.value)),"aria-label":`الاسم الثلاثي على الدعوة`})})]}),(0,j.jsx)(`input`,{ref:t,type:`file`,accept:`image/*`,hidden:!0,onChange:ne})]}),(0,j.jsxs)(`div`,{className:`action-buttons`,children:[(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:re,disabled:ae,children:S===`download`?`جاري التحميل...`:h?`جاري تجهيز الصورة...`:`تنزيل الدعوة`}),(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:ie,disabled:ae,children:S===`share`?`جاري المشاركة...`:h?`جاري تجهيز الصورة...`:`مشاركة الدعوة`})]})]})]})]})}var ql=`/national/assets/NewYear2027-B3zm1dwo.jpeg`,Jl=3,Yl={left:.097,top:.225,width:.39,height:.49},Xl={left:.04,top:.748,width:.525,height:.078},Zl=1.5,Ql=.92,$l=`NewYear2027.png`,eu={model:`isnet_quint8`,output:{format:`image/png`,quality:1}},tu=[`https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm`,`https://esm.sh/@imgly/background-removal@1.7.0`],nu=e=>`
import { removeBackground } from "${e}";
const config = ${JSON.stringify(eu)};
self.onmessage = async ({ data }) => {
  try {
    const blob = await removeBackground(data, config);
    self.postMessage({ blob });
  } catch (error) {
    self.postMessage({ error: String(error?.message || error) });
  }
};
`,ru=()=>{let e=null,t=0,n=!1,r=null,i=()=>{e?.terminate(),e=null,r?.(Error(`Cancelled`)),r=null},a=n=>new Promise((i,a)=>{if(!e){let n=URL.createObjectURL(new Blob([nu(tu[t])],{type:`text/javascript`}));e=new Worker(n,{type:`module`}),URL.revokeObjectURL(n)}r=a,e.onmessage=({data:e})=>{r=null,e.error?a(Error(e.error)):i(e.blob)},e.onerror=()=>{r=null,a(Error(`Worker failed`))},e.postMessage(n)});return{run:async r=>{i();let o,s=t;for(let i=0;i<tu.length;i++){t=(s+i)%tu.length;try{return await a(r)}catch(t){if(o=t,n||t.message===`Cancelled`)break;console.warn(`Worker error:`,t),e?.terminate(),e=null}}throw o},destroy:()=>{n=!0,i()}}},K=e=>new Promise(t=>setTimeout(t,e)),iu=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`تعذر تحميل الصورة`)),r.src=e}),au=e=>new Promise((t,n)=>{e.toBlob(e=>e?t(e):n(Error(`تعذر تجهيز الصورة`)),`image/png`)}),ou=async(e,t=900)=>{let n=await createImageBitmap(e);try{let r=Math.min(1,t/Math.max(n.width,n.height));if(r===1)return e;let i=document.createElement(`canvas`);return i.width=Math.round(n.width*r),i.height=Math.round(n.height*r),i.getContext(`2d`).drawImage(n,0,0,i.width,i.height),await au(i)}finally{n.close()}},su=e=>{let t=e.replace(/\s+/g,` `),n=t.trim().split(` `).filter(Boolean);if(!n.length)return``;let r=n.slice(0,Jl).join(` `);return t.endsWith(` `)&&n.length<Jl?r+` `:r},cu=e=>e.trim().split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length===Jl,lu=({className:e})=>(0,j.jsxs)(`svg`,{className:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,j.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]});function uu(){let e=xt(),t=(0,v.useRef)(null),n=(0,v.useRef)(null),r=(0,v.useRef)(null),i=(0,v.useRef)(null),a=(0,v.useRef)(null),o=(0,v.useRef)(0),s=(0,v.useRef)(null),c=(0,v.useRef)(0),[l,u]=(0,v.useState)(!1),[d,f]=(0,v.useState)(null),[p,m]=(0,v.useState)(``),[h,g]=(0,v.useState)(!1),[_,y]=(0,v.useState)(0),[b,x]=(0,v.useState)(``),[S,ee]=(0,v.useState)(``),te=e=>{c.current=e,y(e)},C=()=>clearInterval(a.current),w=()=>{C(),te(0);let e=Date.now();a.current=setInterval(()=>{let t=Math.floor(95*(1-Math.exp(-(Date.now()-e)/12e3)));te(Math.max(c.current,t))},150)},T=()=>{i.current&&URL.revokeObjectURL(i.current),i.current=null,f(null)};(0,v.useEffect)(()=>{let e=!0;s.current=ru();let t=new Image;return t.src=ql,t.decode().catch(()=>{}).finally(()=>{e&&u(!0)}),()=>{e=!1,o.current++,clearInterval(a.current),s.current?.destroy(),i.current&&URL.revokeObjectURL(i.current)}},[]);let ne=async e=>{let t=e.target.files?.[0];if(e.target.value=``,!t)return;if(!t.type.startsWith(`image/`)){alert(`من فضلك اختاري صورة صحيحة.`);return}let n=++o.current,r=()=>n!==o.current;T(),x(``),g(!0),w();try{await K(50);let e=await ou(t);if(r())return;let n=await s.current.run(e);if(r())return;C();for(let e=Math.max(c.current,95);e<=100;e++)if(te(e),await K(40),r())return;i.current=URL.createObjectURL(n),f(i.current),g(!1)}catch(e){if(console.error(`Background removal error:`,e),r())return;C(),g(!1),x(`تعذرت إزالة الخلفية. تأكدي من اتصال الإنترنت وجربي صورة أخرى.`)}},E=async()=>{let e=p.trim().replace(/\s+/g,` `);if(!i.current)return alert(`من فضلك ارفعي صورتك أولًا.`),null;if(!cu(e))return alert(`من فضلك اكتبي الاسم ثلاثي (ثلاث كلمات).`),n.current?.focus(),null;let[t,a]=await Promise.all([iu(ql),iu(i.current)]),o=document.createElement(`canvas`);o.width=t.naturalWidth,o.height=t.naturalHeight;let s=o.getContext(`2d`);s.drawImage(t,0,0);let c=r.current?.clientWidth||390,l=o.width/c,u=o.width*Yl.left,d=o.height*Yl.top,f=o.width*Yl.width,m=o.height*Yl.height,h=Math.max(f/a.naturalWidth,m/a.naturalHeight),g=a.naturalWidth*h,_=a.naturalHeight*h;s.save(),s.beginPath(),s.roundRect?s.roundRect(u,d,f,m,o.width*(Zl/100)):s.rect(u,d,f,m),s.clip(),s.drawImage(a,u+(f-g)/2,d+(m-_)/2,g,_),s.restore();let v=o.width*Xl.width*.94,y=parseFloat(getComputedStyle(n.current).fontSize)*l*Ql,b=()=>{s.font=`900 ${y}px Arial, Tahoma, sans-serif`};for(s.direction=`rtl`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=`#FFFFFF`,b();s.measureText(e).width>v&&y>10;)--y,b();return s.fillText(e,o.width*(Xl.left+Xl.width/2),o.height*(Xl.top+Xl.height/2),v),o},re=async()=>{if(!(S||h)){ee(`download`);try{let e=await E();if(!e)return;let t=URL.createObjectURL(await au(e)),n=document.createElement(`a`);n.href=t,n.download=$l,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),3e3)}catch(e){console.error(e),alert(`حدثت مشكلة أثناء تجهيز الدعوة.`)}finally{ee(``)}}},ie=async()=>{if(!(S||h)){if(!navigator.share)alert(`المشاركة المباشرة غير متاحة على هذا المتصفح. يمكنك تنزيل الدعوة ومشاركتها.`);else{ee(`share`);try{let e=await E();if(!e)return;let t=new File([await au(e)],$l,{type:`image/png`});if(navigator.canShare&&!navigator.canShare({files:[t]})){alert(`هذا الجهاز لا يدعم مشاركة الصورة مباشرة. يمكنك تنزيل الدعوة أولًا.`);return}await navigator.share({title:`تهنئة العام الجديد 2027`,text:`كل عام وأنتم بخير بمناسبة العام الجديد 2027`,files:[t]})}catch(e){e.name!==`AbortError`&&(console.error(e),alert(`تعذرت مشاركة الدعوة. يمكنك تنزيلها بدلًا من ذلك.`))}finally{ee(``)}}}},ae=!d||h||!!S,oe=()=>t.current?.click();return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`style`,{children:`
        html {
          overflow-y: auto;
        }

        body {
          height: auto;
          overflow: visible;
          touch-action: pan-y pinch-zoom;
        }

        .new-year-page,
        .new-year-page *,
        .new-year-page *::before,
        .new-year-page *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .new-year-page {
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
          position: relative;
          overflow-x: clip;
          isolation: isolate;
          direction: rtl;
          color: #fff;
          font-family: Arial, Tahoma, sans-serif;
          background: linear-gradient(
            135deg,
            #102945,
            #17395d 38%,
            #1c4268 65%,
            #102945
          );
        }

        .new-year-page .initial-loader {
          position: fixed;
          inset: 0;
          z-index: 20;
          display: grid;
          place-items: center;
          background: #102945;
          color: #E8C779;
          font-size: 18px;
          font-weight: 800;
          transition: opacity .25s;
        }

        .new-year-page .initial-loader.is-hidden {
          opacity: 0;
          pointer-events: none;
        }

        .new-year-page .background-art {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }

        /* تكبير الزخارف الخلفية قليلًا */
        .new-year-page .art-wave {
          position: absolute;
          width: 165%;
          height: 305px;
          left: -32.5%;
          border-radius: 48% 52% 0 0 / 35% 40% 0 0;
        }

        .new-year-page .art-wave-one {
          top: -195px;
          transform: rotate(-9deg);
          background: linear-gradient(
            120deg,
            rgba(64,104,145,.34),
            rgba(24,58,91,.08)
          );
          border-bottom: 2px solid rgba(222,185,112,.42);
        }

        .new-year-page .art-wave-two {
          top: -165px;
          left: -35%;
          transform: rotate(-5deg);
          border-bottom: 1px solid rgba(255,255,255,.17);
        }

        .new-year-page .art-wave-three {
          bottom: -230px;
          transform: rotate(8deg);
          border-top: 2px solid rgba(218,177,99,.4);
          background: linear-gradient(
            130deg,
            rgba(45,83,121,.16),
            rgba(13,36,62,.32)
          );
        }

        .new-year-page .art-wave-four {
          bottom: -220px;
          transform: rotate(4deg);
          border-top: 1px solid rgba(255,255,255,.18);
        }

        .new-year-page .main-content {
          position: relative;
          z-index: 1;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: clamp(24px, 5vw, 35px)
            clamp(8px, 3vw, 18px) 48px;
          opacity: 0;
          transition: opacity .25s;
        }

        .new-year-page .main-content.is-ready {
          opacity: 1;
        }

        .new-year-page .page-header {
          width: 100%;
          max-width: 820px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: clamp(24px, 6vw, 34px);
        }

        .new-year-page .home-btn {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 12px;
          border: 1px solid #d2a33e;
          border-radius: 11px;
          cursor: pointer;
          color: #edce83;
          background: linear-gradient(
            135deg,
            #1c4268,
            #102945
          );
          font: 800 13px Arial, Tahoma, sans-serif;
          white-space: nowrap;
        }

        .new-year-page .home-btn:hover {
          background: #d2a33e;
          color: #142e4d;
        }

        .new-year-page .home-icon {
          width: 17px;
          height: 17px;
        }

        .new-year-page .page-title-group {
          width: 100%;
          display: grid;
          gap: 8px;
          text-align: center;
          padding: 0 135px;
        }

        .new-year-page .page-title {
          color: #E8C779;
          font-size: clamp(21px, 3vw, 25px);
          font-weight: 900;
          line-height: 1.5;
        }

        .new-year-page .page-subtitle {
          color: #f3e2b3;
          font-size: clamp(14px, 2vw, 15.5px);
          font-weight: 700;
        }

        .new-year-page .card-container {
          width: min(92%, 390px);
          container-type: inline-size;
          position: relative;
          overflow: hidden;
          border-radius: 14px;
          background: #fff;
          box-shadow: 0 12px 28px rgba(3,12,27,.28);
        }

        .new-year-page .invitation {
          position: relative;
          width: 100%;
        }

        .new-year-page .invitation-background {
          display: block;
          width: 100%;
          height: auto;
        }

        .new-year-page .photo-area {
          position: absolute;
          overflow: hidden;
          border-radius: ${Zl}cqw;
          top: ${Yl.top*100}%;
          left: ${Yl.left*100}%;
          width: ${Yl.width*100}%;
          height: ${Yl.height*100}%;
        }

        .new-year-page .photo-placeholder,
        .new-year-page .processing-box,
        .new-year-page .photo-error {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.7cqw;
          padding: 5px;
          text-align: center;
          color: #17366d;
          font-weight: 800;
          line-height: 1.5;
        }

        .new-year-page .photo-placeholder {
          border: 0;
          cursor: pointer;
          background: rgba(255,255,255,.15);
          font-size: 4.1cqw;
          font-family: Arial, Tahoma, sans-serif;
        }

        .new-year-page .photo-placeholder svg {
          width: 7.5cqw;
          height: 7.5cqw;
        }

        .new-year-page .processing-box,
        .new-year-page .photo-error {
          background: rgba(255,255,255,.94);
        }

        /* تكبير أيقونة الكاميرا أثناء المعالجة */
        .new-year-page .processing-camera {
          width: 6.2cqw;
          height: 6.2cqw;
          flex-shrink: 0;
        }

        /* تكبير رقم النسبة المئوية */
        .new-year-page .processing-number {
          font-size: 4cqw;
          font-weight: 900;
          direction: ltr;
          font-variant-numeric: tabular-nums;
        }

        /* تكبير عبارة إزالة الخلفية */
        .new-year-page .processing-text {
          font-size: 2.7cqw;
          font-weight: 900;
          white-space: nowrap;
        }

        /* تكبير شريط التقدم */
        .new-year-page .progress-track {
          width: 72%;
          height: 1.8cqw;
          min-height: 4px;
          flex-shrink: 0;
          overflow: hidden;
          border-radius: 20px;
          background: #e8e3d8;
        }

        .new-year-page .progress-fill {
          height: 100%;
          background: linear-gradient(
            90deg,
            #c49a53,
            #edce83
          );
          transition: width .15s linear;
        }

        .new-year-page .user-photo {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center;
        }

        .new-year-page .photo-error {
          color: #a32929;
          font-size: 2.8cqw;
        }

        .new-year-page .photo-error button {
          border: 0;
          background: transparent;
          color: #17366d;
          font-weight: 900;
          font-size: 3cqw;
          cursor: pointer;
        }

        .new-year-page .name-area {
          position: absolute;
          top: ${Xl.top*100}%;
          left: ${Xl.left*100}%;
          width: ${Xl.width*100}%;
          height: ${Xl.height*100}%;
        }

        .new-year-page .name-input {
          width: 100%;
          height: 100%;
          border: 0;
          outline: none;
          background: transparent;
          color: #fff;
          text-align: center;
          padding: 0 4px;
          font-family: Arial, Tahoma, sans-serif;
          font-size: 4.2cqw;
          font-weight: 900;
          caret-color: #fff;
        }

        .new-year-page .name-input::placeholder {
          color: rgba(255,255,255,.85);
        }

        .new-year-page .action-buttons {
          width: 100%;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
          margin-top: clamp(42px, 14vw, 72px);
        }

        .new-year-page .action-btn {
          min-width: 142px;
          padding: 12px 18px;
          border-radius: 25px;
          cursor: pointer;
          border: 1px solid rgba(255,255,255,.2);
          color: #142e4d;
          background: linear-gradient(
            135deg,
            #edce83,
            #d2a33e
          );
          font: 800 15px Arial, Tahoma, sans-serif;
        }

        .new-year-page .action-btn:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        .new-year-page button:focus-visible {
          outline: 3px solid #fff;
          outline-offset: 2px;
        }

        @media (min-width: 901px) {
          .new-year-page .action-buttons {
            margin-top: 42px;
          }
        }

        @media (max-width: 699px) {
          .new-year-page .page-header {
            flex-direction: column;
            gap: 20px;
          }

          .new-year-page .home-btn {
            position: static;
            transform: none;
            align-self: flex-start;
          }

          .new-year-page .page-title-group {
            padding: 0 4px;
          }
        }
      `}),(0,j.jsxs)(`div`,{className:`new-year-page`,children:[(0,j.jsx)(`div`,{className:`initial-loader ${l?`is-hidden`:``}`,children:`جاري تحميل الصفحة...`}),(0,j.jsxs)(`div`,{className:`background-art`,"aria-hidden":`true`,children:[(0,j.jsx)(`div`,{className:`art-wave art-wave-one`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-two`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-three`}),(0,j.jsx)(`div`,{className:`art-wave art-wave-four`})]}),(0,j.jsxs)(`main`,{className:`main-content ${l?`is-ready`:``}`,children:[(0,j.jsxs)(`div`,{className:`page-header`,children:[(0,j.jsxs)(`button`,{type:`button`,className:`home-btn`,onClick:()=>e(`/Invitations`),children:[(0,j.jsxs)(`svg`,{className:`home-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`m3 10 9-7 9 7`}),(0,j.jsx)(`path`,{d:`M5 9v11h14V9`}),(0,j.jsx)(`path`,{d:`M9 20v-6h6v6`})]}),(0,j.jsx)(`span`,{children:`العودة للدعوات`})]}),(0,j.jsxs)(`div`,{className:`page-title-group`,children:[(0,j.jsx)(`h1`,{className:`page-title`,children:`تهنئة العام الجديد 2027`}),(0,j.jsx)(`p`,{className:`page-subtitle`,children:`ارفع صورتك واكتب اسمك الثلاثي وصمم تهنئتك`})]})]}),(0,j.jsxs)(`div`,{className:`card-container`,ref:r,children:[(0,j.jsxs)(`div`,{className:`invitation`,children:[(0,j.jsx)(`img`,{className:`invitation-background`,src:ql,alt:`دعوة وتهنئة العام الجديد 2027`}),(0,j.jsxs)(`div`,{className:`photo-area`,children:[!d&&!h&&!b&&(0,j.jsxs)(`button`,{type:`button`,className:`photo-placeholder`,onClick:oe,children:[(0,j.jsx)(lu,{}),(0,j.jsx)(`span`,{children:`اضغط لرفع الصورة`})]}),h&&(0,j.jsxs)(`div`,{className:`processing-box`,role:`status`,children:[(0,j.jsx)(lu,{className:`processing-camera`}),(0,j.jsxs)(`div`,{className:`processing-number`,children:[_,`%`]}),(0,j.jsx)(`div`,{className:`progress-track`,children:(0,j.jsx)(`div`,{className:`progress-fill`,style:{width:`${_}%`}})}),(0,j.jsx)(`span`,{className:`processing-text`,children:`جاري إزالة الخلفية...`})]}),d&&(0,j.jsx)(`img`,{className:`user-photo`,src:d,alt:`صورتك بعد إزالة الخلفية`}),b&&(0,j.jsxs)(`div`,{className:`photo-error`,children:[b,(0,j.jsx)(`button`,{type:`button`,onClick:oe,children:`حاولي مرة أخرى`})]})]}),(0,j.jsx)(`div`,{className:`name-area`,children:(0,j.jsx)(`input`,{ref:n,className:`name-input`,type:`text`,maxLength:50,placeholder:`اكتب اسمك هنا`,value:p,onChange:e=>m(su(e.target.value)),"aria-label":`الاسم الثلاثي على الدعوة`})})]}),(0,j.jsx)(`input`,{ref:t,type:`file`,accept:`image/*`,hidden:!0,onChange:ne})]}),(0,j.jsxs)(`div`,{className:`action-buttons`,children:[(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:re,disabled:ae,children:`تنزيل التهنئة`}),(0,j.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:ie,disabled:ae,children:`مشاركة التهنئة`})]})]})]})]})}function du(){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(qn,{}),(0,j.jsx)(`main`,{children:(0,j.jsx)(Kt,{})}),(0,j.jsx)(Jn,{})]})}function fu(){return(0,j.jsx)(Nn,{children:(0,j.jsx)(Yt,{children:(0,j.jsxs)(qt,{element:(0,j.jsx)(du,{}),children:[(0,j.jsx)(qt,{path:`/`,element:(0,j.jsx)($n,{})}),(0,j.jsx)(qt,{path:`/volunteer`,element:(0,j.jsx)(Ec,{})}),(0,j.jsx)(qt,{path:`/corruption`,element:(0,j.jsx)(qc,{})}),(0,j.jsx)(qt,{path:`/disability`,element:(0,j.jsx)(ml,{})}),(0,j.jsx)(qt,{path:`/humanrights`,element:(0,j.jsx)(Dl,{})}),(0,j.jsx)(qt,{path:`/lecture`,element:(0,j.jsx)(Kl,{})}),(0,j.jsx)(qt,{path:`/newyear2027`,element:(0,j.jsx)(uu,{})})]})})})}(0,y.createRoot)(document.getElementById(`root`)).render((0,j.jsx)(v.StrictMode,{children:(0,j.jsx)(fu,{})}));export{l as t};