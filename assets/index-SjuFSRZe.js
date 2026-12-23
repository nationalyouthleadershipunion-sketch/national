var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=(e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")});(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var ee=x.prototype=new b;ee.constructor=x,_(ee,y.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function w(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function re(e,t){return w(e.type,t,e.props)}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ae(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var oe=/\/+/g;function se(e,t){return typeof e==`object`&&e&&e.key!=null?ae(``+e.key):t.toString(36)}function ce(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function le(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,le(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+se(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(oe,`$&/`)+`/`),le(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=re(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(oe,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+se(a,u),c+=le(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+se(a,u++),c+=le(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return le(ce(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ue(e,t,n){if(e==null)return e;var r=[],i=0;return le(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function de(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var fe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function pe(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,fe)}catch(e){fe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function me(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else pe(me.bind(null,e))}var he={map:ue,forEach:function(e,t,n){ue(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ue(e,function(){t++}),t},toArray:function(e){return ue(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=he,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=me,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!C.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return w(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)C.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return w(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:de}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=pe,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,ee||(ee=!0,re());else{var t=n(l);t!==null&&oe(x,t.startTime-e)}}}var ee=!1,te=-1,ne=5,S=-1;function C(){return g?!0:!(e.unstable_now()-S<ne)}function w(){if(g=!1,ee){var t=e.unstable_now();S=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&C());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&oe(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?re():ee=!1}}}var re;if(typeof y==`function`)re=function(){y(w)};else if(typeof MessageChannel<`u`){var ie=new MessageChannel,ae=ie.port2;ie.port1.onmessage=w,re=function(){ae.postMessage(null)}}else re=function(){_(w,0)};function oe(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,oe(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,re()))),r},e.unstable_shouldYield=C,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),h=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}function m(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,ee=null;function te(e,t,n){return e===n||e===t&&(x=e,!0)}function ne(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(x=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function C(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var w=Object.assign,re=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),ue=Symbol.for(`react.context`),de=Symbol.for(`react.forward_ref`),fe=Symbol.for(`react.suspense`),pe=Symbol.for(`react.suspense_list`),me=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),ve=Symbol.for(`react.memo_cache_sentinel`),ye=Symbol.for(`react.view_transition`),be=Symbol.for(`react.recoverable`),xe=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:(e=xe&&e[xe]||e[`@@iterator`],typeof e==`function`?e:null)}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case fe:return`Suspense`;case pe:return`SuspenseList`;case ge:return`Activity`;case ye:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case ue:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case de:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case me:return t=e.displayName||null,t===null?we(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,T=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},De=[],Oe=-1;function ke(e){return{current:e}}function Ae(e){0>Oe||(e.current=De[Oe],De[Oe]=null,Oe--)}function D(e,t){Oe++,De[Oe]=e.current,e.current=t}var je=ke(null),Me=ke(null),Ne=ke(null),Pe=ke(null);function Fe(e,t){switch(D(Ne,t),D(Me,e),D(je,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Ae(je),D(je,e)}function Ie(){Ae(je),Ae(Me),Ae(Ne)}function Le(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,D(Pe,e)),t=je.current;var n=dp(t,e.type);t!==n&&(D(Me,e),D(je,n))}function Re(e){Me.current===e&&(Ae(je),Ae(Me)),Pe.current===e&&(Ae(Pe),sh._currentValue=Ee)}var ze,Be;function Ve(e){if(ze===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ze=t&&t[1]||``,Be=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ze+e+Be}var He=!1;function Ue(e,t){if(!e||He)return``;He=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{He=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ve(n):``}function We(e,t){switch(e.tag){case 26:case 27:case 5:return Ve(e.type);case 16:return Ve(`Lazy`);case 13:return e.child!==t&&t!==null?Ve(`Suspense Fallback`):Ve(`Suspense`);case 19:return Ve(`SuspenseList`);case 0:case 15:return Ue(e.type,!1);case 11:return Ue(e.type.render,!1);case 1:return Ue(e.type,!0);case 31:return Ve(`Activity`);case 30:return Ve(`ViewTransition`);default:return``}}function Ge(e){try{var t=``,n=null;do t+=We(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ke=Object.prototype.hasOwnProperty,qe=t.unstable_scheduleCallback,Je=t.unstable_cancelCallback,Ye=t.unstable_shouldYield,Xe=t.unstable_requestPaint,Ze=t.unstable_now,Qe=t.unstable_getCurrentPriorityLevel,$e=t.unstable_ImmediatePriority,et=t.unstable_UserBlockingPriority,tt=t.unstable_NormalPriority,nt=t.unstable_LowPriority,rt=t.unstable_IdlePriority,it=t.log,at=t.unstable_setDisableYieldValue,ot=null,st=null;function ct(e){if(typeof it==`function`&&at(e),st&&typeof st.setStrictMode==`function`)try{st.setStrictMode(ot,e)}catch{}}var lt=Math.clz32?Math.clz32:ft,ut=Math.log,dt=Math.LN2;function ft(e){return e>>>=0,e===0?32:31-(ut(e)/dt|0)|0}var pt=256,mt=262144,ht=4194304;function gt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function _t(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=gt(n))):i=gt(o):i=gt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=gt(n))):i=gt(o)):i=gt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function vt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-lt(n),i=1<<r;t|=e[r],n&=~i}return t}function bt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xt(){var e=ht;return ht<<=1,!(ht&62914560)&&(ht=4194304),e}function St(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ct(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-lt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Tt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Tt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-lt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function Et(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-lt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Dt(e,t){var n=t&-t;return n=n&42?1:Ot(n),(n&(e.suspendedLanes|t))===0?n:0}function Ot(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function kt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function At(){var e=E.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function jt(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var Mt=Math.random().toString(36).slice(2),Nt=`__reactFiber$`+Mt,Pt=`__reactProps$`+Mt,Ft=`__reactContainer$`+Mt,It=`__reactEvents$`+Mt,Lt=`__reactListeners$`+Mt,Rt=`__reactHandles$`+Mt,zt=`__reactResources$`+Mt,Bt=`__reactMarker$`+Mt,Vt=`__reactLoad$`+Mt;function Ht(e){delete e[Nt],delete e[Pt],delete e[Lt],delete e[Rt]}function Ut(e){var t;if(t=e[Nt])return t;for(var n=e.parentNode;n;){if(t=n[Ft]||n[Nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Nt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Wt(e){if(e=e[Nt]||e[Ft]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Gt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Kt(e){var t=e[zt];return t||=e[zt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function qt(e){e[Bt]=!0}function Jt(e){e[Vt]=void 0}var Yt=new Set,Xt={};function Zt(e,t){Qt(e,t),Qt(e+`Capture`,t)}function Qt(e,t){for(Xt[e]=t,e=0;e<t.length;e++)Yt.add(t[e])}var $t=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),en={},tn={};function nn(e){return Ke.call(tn,e)?!0:Ke.call(en,e)?!1:$t.test(e)?tn[e]=!0:(en[e]=!0,!1)}var O=!1;function rn(){var e=O;return O=!1,e}function an(e,t,n){if(nn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function on(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function sn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function cn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function ln(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function un(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function dn(e){if(!e._valueTracker){var t=ln(e)?`checked`:`value`;e._valueTracker=un(e,t,``+e[t])}}function fn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ln(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var pn=/[\n"\\]/g;function mn(e){return e.replace(pn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function hn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+cn(t)):e.value!==``+cn(t)&&(e.value=``+cn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):_n(e,cn(n)):o===`number`&&e.value==t?_n(e,cn(e.value)):_n(e,cn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+cn(s):e.removeAttribute(`name`)}function gn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){dn(e);return}n=n==null?``:``+cn(n),t=t==null?n:``+cn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),dn(e)}function _n(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function vn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+cn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function yn(e,t,n){t!=null&&(t=``+cn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+cn(n)}function bn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Te(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=cn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),dn(e)}function xn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Sn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Cn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Sn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function wn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,O=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(Cn(e,a,r),O=!0)}else for(var o in t)t.hasOwnProperty(o)&&Cn(e,o,t[o])}function Tn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var En=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Dn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function On(e){return Dn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function kn(){}var An=null;function jn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Mn=null,Nn=null;function Pn(e){var t=Wt(e);if(t&&(e=t.stateNode)){var n=e[Pt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(hn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+mn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Pt]||null;if(!a)throw Error(i(90));hn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&fn(r)}break a;case`textarea`:yn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&vn(e,!!n.multiple,t,!1)}}}var Fn=!1;function In(e,t,n){if(Fn)return e(t,n);Fn=!0;try{return e(t)}finally{if(Fn=!1,(Mn!==null||Nn!==null)&&(zd(),Mn&&(t=Mn,e=Nn,Nn=Mn=null,Pn(t),e)))for(t=0;t<e.length;t++)Pn(e[t])}}function Ln(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Pt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Rn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,zn=!1;if(Rn)try{var Bn={};Object.defineProperty(Bn,"passive",{get:function(){zn=!0}}),window.addEventListener(`test`,Bn,Bn),window.removeEventListener(`test`,Bn,Bn)}catch{zn=!1}var Vn=null,Hn=null,Un=null;function Wn(){if(Un)return Un;var e,t=Hn,n=t.length,r,i=`value`in Vn?Vn.value:Vn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Un=i.slice(e,1<r?1-r:void 0)}function Gn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Kn(){return!0}function qn(){return!1}function Jn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Kn:qn,this.isPropagationStopped=qn,this}return w(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Kn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Kn)},persist:function(){},isPersistent:Kn}),t}var k={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yn=Jn(k),Xn=w({},k,{view:0,detail:0}),Zn=Jn(Xn),Qn,$n,er,tr=w({},Xn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==er&&(er&&e.type===`mousemove`?(Qn=e.screenX-er.screenX,$n=e.screenY-er.screenY):$n=Qn=0,er=e),Qn)},movementY:function(e){return`movementY`in e?e.movementY:$n}}),nr=Jn(tr),rr=Jn(w({},tr,{dataTransfer:0})),ir=Jn(w({},Xn,{relatedTarget:0})),ar=Jn(w({},k,{animationName:0,elapsedTime:0,pseudoElement:0})),or=Jn(w({},k,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),sr=Jn(w({},k,{data:0})),cr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},lr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ur={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function dr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ur[e])?!!t[e]:!1}function fr(){return dr}var pr=Jn(w({},Xn,{key:function(e){if(e.key){var t=cr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Gn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?lr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fr,charCode:function(e){return e.type===`keypress`?Gn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Gn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),mr=Jn(w({},tr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),hr=Jn(w({},k,{submitter:0})),gr=Jn(w({},Xn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fr})),_r=Jn(w({},k,{propertyName:0,elapsedTime:0,pseudoElement:0})),vr=Jn(w({},tr,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),yr=Jn(w({},k,{newState:0,oldState:0,source:0})),br=[9,13,27,32],xr=Rn&&`CompositionEvent`in window,Sr=null;Rn&&`documentMode`in document&&(Sr=document.documentMode);var Cr=Rn&&`TextEvent`in window&&!Sr,wr=Rn&&(!xr||Sr&&8<Sr&&11>=Sr),Tr=` `,Er=!1;function Dr(e,t){switch(e){case`keyup`:return br.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Or(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var kr=!1;function Ar(e,t){switch(e){case`compositionend`:return Or(t);case`keypress`:return t.which===32?(Er=!0,Tr):null;case`textInput`:return e=t.data,e===Tr&&Er?null:e;default:return null}}function jr(e,t){if(kr)return e===`compositionend`||!xr&&Dr(e,t)?(e=Wn(),Un=Hn=Vn=null,kr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return wr&&t.locale!==`ko`?null:t.data;default:return null}}var Mr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Mr[e.type]:t===`textarea`}function Pr(e,t,n,r){Mn?Nn?Nn.push(r):Nn=[r]:Mn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Yn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Fr=null,Ir=null;function Lr(e){Vf(e,0)}function Rr(e){if(fn(Gt(e)))return e}function zr(e,t){if(e===`change`)return t}var Br=!1;if(Rn){var Vr;if(Rn){var Hr=`oninput`in document;if(!Hr){var Ur=document.createElement(`div`);Ur.setAttribute(`oninput`,`return;`),Hr=typeof Ur.oninput==`function`}Vr=Hr}else Vr=!1;Br=Vr&&(!document.documentMode||9<document.documentMode)}function Wr(){Fr&&(Fr.detachEvent(`onpropertychange`,Gr),Ir=Fr=null)}function Gr(e){if(e.propertyName===`value`&&Rr(Ir)){var t=[];Pr(t,Ir,e,jn(e)),In(Lr,t)}}function Kr(e,t,n){e===`focusin`?(Wr(),Fr=t,Ir=n,Fr.attachEvent(`onpropertychange`,Gr)):e===`focusout`&&Wr()}function qr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Rr(Ir)}function Jr(e,t){if(e===`click`)return Rr(t)}function Yr(e,t){if(e===`input`||e===`change`)return Rr(t)}function Xr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Zr=typeof Object.is==`function`?Object.is:Xr;function Qr(e,t){if(Zr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ke.call(t,i)||!Zr(e[i],t[i]))return!1}return!0}function $r(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ei(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ti(e,t){var n=ei(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=ei(n)}}function ni(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ni(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ri(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=$r(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=$r(e.document)}return t}function ii(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ai=Rn&&`documentMode`in document&&11>=document.documentMode,oi=null,si=null,ci=null,li=!1;function ui(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;li||oi==null||oi!==$r(r)||(r=oi,`selectionStart`in r&&ii(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ci&&Qr(ci,r)||(ci=r,r=Jf(si,`onSelect`),0<r.length&&(t=new Yn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=oi)))}function di(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var fi={animationend:di(`Animation`,`AnimationEnd`),animationiteration:di(`Animation`,`AnimationIteration`),animationstart:di(`Animation`,`AnimationStart`),transitionrun:di(`Transition`,`TransitionRun`),transitionstart:di(`Transition`,`TransitionStart`),transitioncancel:di(`Transition`,`TransitionCancel`),transitionend:di(`Transition`,`TransitionEnd`)},pi={},mi={};Rn&&(mi=document.createElement(`div`).style,`AnimationEvent`in window||(delete fi.animationend.animation,delete fi.animationiteration.animation,delete fi.animationstart.animation),`TransitionEvent`in window||delete fi.transitionend.transition);function hi(e){if(pi[e])return pi[e];if(!fi[e])return e;var t=fi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in mi)return pi[e]=t[n];return e}var gi=hi(`animationend`),_i=hi(`animationiteration`),vi=hi(`animationstart`),yi=hi(`transitionrun`),bi=hi(`transitionstart`),xi=hi(`transitioncancel`),Si=hi(`transitionend`),Ci=new Map,wi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);wi.push(`scrollEnd`);function Ti(e,t){Ci.set(e,t),Zt(t,[e])}var Ei=0;function Di(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Ei++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Oi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function ki(e,t){return e=Oi(e),t=Oi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Ai=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ji=[],Mi=0,Ni=0;function Pi(){for(var e=Mi,t=Ni=Mi=0;t<e;){var n=ji[t];ji[t++]=null;var r=ji[t];ji[t++]=null;var i=ji[t];ji[t++]=null;var a=ji[t];if(ji[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ri(n,i,a)}}function Fi(e,t,n,r){ji[Mi++]=e,ji[Mi++]=t,ji[Mi++]=n,ji[Mi++]=r,Ni|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ii(e,t,n,r){return Fi(e,t,n,r),zi(e)}function Li(e,t){return Fi(e,null,null,t),zi(e)}function Ri(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-lt(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function zi(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Bi={};function Vi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hi(e,t,n,r){return new Vi(e,t,n,r)}function Ui(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Wi(e,t){var n=e.alternate;return n===null?(n=Hi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Gi(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ki(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Ui(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,je.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case ge:return e=Hi(31,n,t,a),e.elementType=ge,e.lanes=o,e;case oe:return qi(n.children,a,o,t);case se:s=8,a|=24;break;case ce:return e=Hi(12,n,t,a|2),e.elementType=ce,e.lanes=o,e;case fe:return e=Hi(13,n,t,a),e.elementType=fe,e.lanes=o,e;case pe:return e=Hi(19,n,t,a),e.elementType=pe,e.lanes=o,e;case _e:case ye:return e=a|32,e=Hi(30,n,t,e),e.elementType=ye,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ue:s=10;break a;case le:s=9;break a;case de:s=11;break a;case me:s=14;break a;case he:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Hi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function qi(e,t,n,r){return e=Hi(7,e,r,t),e.lanes=n,e}function Ji(e,t,n){return e=Hi(6,e,null,t),e.lanes=n,e}function Yi(e){var t=Hi(18,null,null,0);return t.stateNode=e,t}function Xi(e,t,n){return t=Hi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Zi=new WeakMap;function Qi(e,t){if(typeof e==`object`&&e){var n=Zi.get(e);return n===void 0?(t={value:e,source:t,stack:Ge(t)},Zi.set(e,t),t):n}return{value:e,source:t,stack:Ge(t)}}var $i=[],ea=0,ta=null,na=0,ra=[],ia=0,aa=null,oa=1,sa=``;function ca(e,t){$i[ea++]=na,$i[ea++]=ta,ta=e,na=t}function la(e,t,n){ra[ia++]=oa,ra[ia++]=sa,ra[ia++]=aa,aa=e;var r=oa;e=sa;var i=32-lt(r)-1;r&=~(1<<i),n+=1;var a=32-lt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,oa=1<<32-lt(t)+i|n<<i|r,sa=a+e}else oa=1<<a|n<<i|r,sa=e}function ua(e){e.return!==null&&(ca(e,1),la(e,1,0))}function da(e){for(;e===ta;)ta=$i[--ea],$i[ea]=null,na=$i[--ea],$i[ea]=null;for(;e===aa;)aa=ra[--ia],ra[ia]=null,sa=ra[--ia],ra[ia]=null,oa=ra[--ia],ra[ia]=null}function fa(e,t){ra[ia++]=oa,ra[ia++]=sa,ra[ia++]=aa,oa=t.id,sa=t.overflow,aa=e}var pa=null,A=null,j=!1,ma=null,ha=!1,ga=Error(i(519));function _a(e){throw Ca(Qi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ga}function va(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Nt]=e,t[Pt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),gn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),bn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=kn),t=!0):t=!1,t||_a(e,!0)}function ya(e){for(pa=e.return;pa;)switch(pa.tag){case 5:case 31:case 13:ha=!1;return;case 27:case 3:ha=!0;return;default:pa=pa.return}}function ba(e){if(e!==pa)return!1;if(!j)return ya(e),j=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&A&&_a(e),ya(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));A=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));A=dm(e)}else t===27?(t=A,Sp(e.type)?(e=um,um=null,A=e):A=t):A=pa?lm(e.stateNode.nextSibling):null;return!0}function xa(){A=pa=null,j=!1}function Sa(){var e=ma;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),ma=null),e}function Ca(e){ma===null?ma=[e]:ma.push(e)}var wa=ke(null),Ta=null,Ea=null;function Da(e,t,n){D(wa,t._currentValue),t._currentValue=n}function Oa(e){e._currentValue=wa.current,Ae(wa)}function ka(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Aa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ka(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ka(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),ka(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ja(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Zr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Pe.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Aa(t,e,n,r),t.flags|=262144,e!==null}function Ma(e){for(e=e.firstContext;e!==null;){if(!Zr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function M(e){Ta=e,Ea=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Na(e){return Pa(Ta,e)}function N(e,t){return Ta===null&&M(e),Pa(e,t)}function Pa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ea===null){if(e===null)throw Error(i(308));Ea=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ea=Ea.next=t;return n}var P=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Fa=t.unstable_scheduleCallback,Ia=t.unstable_NormalPriority,La={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ra(){return{controller:new P,data:new Map,refCount:0}}function za(e){e.refCount--,e.refCount===0&&Fa(Ia,function(){e.controller.abort()})}function Ba(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Va=null;function Ha(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var F=null,Ua=0,I=0,Wa=null;function Ga(e,t){if(F===null){var n=F=[];Ua=0,I=Pf(),Wa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ua++,t.then(Ka,Ka),t}function Ka(){if(--Ua===0&&(Va=null,F!==null)){Wa!==null&&(Wa.status=`fulfilled`);var e=F;F=null,I=0,Wa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function qa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ja=T.S;T.S=function(e,t){if(hd=Ze(),typeof t==`object`&&t&&typeof t.then==`function`&&Ga(e,t),Va!==null)for(var n=bf;n!==null;)Ba(n,Va),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ba(r,n),r=r.next;if(I!==0){r=Va,r===null&&(r=Va=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ja!==null&&Ja(e,t)};var Ya=ke(null);function Xa(){var e=Ya.current;return e===null?q.pooledCache:e}function Za(e,t){t===null?D(Ya,Ya.current):D(Ya,t.pool)}function L(){var e=Xa();return e===null?null:{parent:La._currentValue,pool:e}}var Qa=Error(i(460)),$a=Error(i(474)),eo=Error(i(542)),to={then:function(){}};function R(e){return e=e.status,e===`fulfilled`||e===`rejected`}function z(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(kn,kn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(kn,kn);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e}throw ro=t,Qa}}function no(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ro=e,Qa):e}}var ro=null;function io(){if(ro===null)throw Error(i(459));var e=ro;return ro=null,e}function ao(e){if(e===Qa||e===eo)throw Error(i(483))}var oo=null,so=0;function co(e){var t=so;return so+=1,oo===null&&(oo=[]),z(oo,e,t)}function lo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function uo(e,t){throw t.$$typeof===re?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function fo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Wi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ji(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===oe?(e=d(e,t,n.props.children,r,n.key),lo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===he&&no(i)===t.type)?(t=a(t,n.props),lo(t,n),t.return=e,t):(t=Ki(n.type,n.key,n.props,null,e.mode,r),lo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Xi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=qi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ji(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=Ki(t.type,t.key,t.props,null,e.mode,n),lo(n,t),n.return=e,n;case ae:return t=Xi(t,e.mode,n),t.return=e,t;case he:return t=no(t),f(e,t,n)}if(Te(t)||Se(t))return t=qi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,co(t),n);if(t.$$typeof===ue)return f(e,N(e,t),n);uo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case he:return n=no(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,co(n),r);if(n.$$typeof===ue)return p(e,t,N(e,n),r);uo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=no(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,co(r),i);if(r.$$typeof===ue)return m(e,t,n,N(t,r),i);uo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),j&&ca(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return j&&ca(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),j&&ca(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),j&&ca(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return j&&ca(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),j&&ca(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===oe&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ie:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===oe){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),lo(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===he&&no(l)===r.type){n(e,r.sibling),c=a(r,o.props),lo(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===oe?(c=qi(o.props.children,e.mode,c,o.key),lo(c,o),c.return=e,e=c):(c=Ki(o.type,o.key,o.props,null,e.mode,c),lo(c,o),c.return=e,e=c)}return s(e);case ae:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Xi(o,e.mode,c),c.return=e,e=c}return s(e);case he:return o=no(o),_(e,r,o,c)}if(Te(o))return h(e,r,o,c);if(Se(o)){if(l=Se(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,co(o),c);if(o.$$typeof===ue)return _(e,r,N(e,o),c);uo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Ji(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{so=0;var i=_(e,t,n,r);return oo=null,i}catch(t){if(t===Qa||t===eo)throw t;var a=Hi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var po=fo(!0),mo=fo(!1),ho=!1;function go(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _o(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function vo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function yo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=zi(e),Ri(e,null,n),t}return Fi(e,r,t,n),zi(e)}function bo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Et(e,n)}}function xo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var So=!1;function Co(){if(So){var e=Wa;if(e!==null)throw e}}function wo(e,t,n,r){So=!1;var i=e.updateQueue;ho=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===I&&(So=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=w({},d,f);break a;case 2:ho=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function To(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Eo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)To(n[e],t)}var Do=ke(null),Oo=ke(0);function ko(e,t){e=id,D(Oo,e),D(Do,t),id=e|t.baseLanes}function Ao(){D(Oo,id),D(Do,Do.current)}function jo(){id=Oo.current,Ae(Do),Ae(Oo)}var Mo=ke(null),No=null;function Po(e){var t=e.alternate;D(zo,zo.current&1),D(Mo,e),No===null&&(t===null||Do.current!==null||t.memoizedState!==null)&&(No=e)}function Fo(e){D(zo,zo.current),D(Mo,e),No===null&&(No=e)}function Io(e){e.tag===22?(D(zo,zo.current),D(Mo,e),No===null&&(No=e)):Lo()}function Lo(){D(zo,zo.current),D(Mo,Mo.current)}function Ro(e){Ae(Mo),No===e&&(No=null),Ae(zo)}var zo=ke(0);function Bo(e,t){D(Mo,Mo.current),D(zo,t)}function Vo(e){Ae(zo),Ae(Mo),No===e&&(No=null)}function Ho(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Uo=0,B=null,V=null,Wo=null,Go=!1,Ko=!1,qo=!1,Jo=0,Yo=0,Xo=null,Zo=0;function H(){throw Error(i(321))}function Qo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Zr(e[n],t[n]))return!1;return!0}function $o(e,t,n,r,i,a){return Uo=a,B=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?hc:gc,qo=!1,a=n(r,i),qo=!1,Ko&&(a=ts(t,n,r,i)),es(e),a}function es(e){T.H=mc;var t=V!==null&&V.next!==null;if(Uo=0,Wo=V=B=null,Go=!1,Yo=0,Xo=null,t)throw Error(i(300));e===null||Nc||(e=e.dependencies,e!==null&&Ma(e)&&(Nc=!0))}function ts(e,t,n,r){B=e;var a=0;do{if(Ko&&(Xo=null),Yo=0,Ko=!1,25<=a)throw Error(i(301));if(a+=1,Wo=V=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}T.H=_c,o=t(n,r)}while(Ko);return o}function ns(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?ls(t):t,e=e.useState()[0],(V===null?null:V.memoizedState)!==e&&(B.flags|=1024),t}function rs(){var e=Jo!==0;return Jo=0,e}function is(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function as(e){if(Go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Go=!1}Uo=0,Wo=V=B=null,Ko=!1,Yo=Jo=0,Xo=null}function os(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e,Wo}function ss(){if(V===null){var e=B.alternate;e=e===null?null:e.memoizedState}else e=V.next;var t=Wo===null?B.memoizedState:Wo.next;if(t!==null)Wo=t,V=e;else{if(e===null)throw B.alternate===null?Error(i(467)):Error(i(310));V=e,e={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e}return Wo}function cs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ls(e){var t=Yo;return Yo+=1,Xo===null&&(Xo=[]),e=z(Xo,e,t),t=B,(Wo===null?t.memoizedState:Wo.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?hc:gc),e}function us(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ls(e);if(e.$$typeof===be)return;if(e.$$typeof===ue)return Na(e)}throw Error(i(438,String(e)))}function ds(e){var t=null,n=B.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=B.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=cs(),B.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ve;return t.index++,n}function fs(e,t){return typeof t==`function`?t(e):t}function ps(e){return ms(ss(),V,e)}function ms(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Uo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===I&&(d=!0);else if((Uo&p)===p){u=u.next,p===I&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,B.lanes|=p,od|=p;f=u.action,qo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,B.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Zr(o,e.memoizedState)&&(Nc=!0,d&&(n=Wa,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function U(e){var t=ss(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Zr(o,t.memoizedState)||(Nc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function hs(e,t,n){var r=B,a=ss(),o=j;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Zr((V||a).memoizedState,n);if(s&&(a.memoizedState=n,Nc=!0),a=a.queue,Bs(vs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Wo!==null&&!!(Wo.memoizedState.tag&1),Fs(e?9:8,{destroy:void 0},_s.bind(null,r,a,n,t),null),e){if(r.flags|=2048,q===null)throw Error(i(349));o||Uo&127||gs(r,t,n)}return n}function gs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=B.updateQueue,t===null?(t=cs(),B.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function _s(e,t,n,r){t.value=n,t.getSnapshot=r,ys(t)&&bs(e)}function vs(e,t,n){return n(function(){ys(t)&&bs(e)})}function ys(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Zr(e,n)}catch{return!0}}function bs(e){var t=Li(e,2);t!==null&&Pd(t,e,2)}function xs(e){var t=os();if(typeof e==`function`){var n=e;if(e=n(),qo){ct(!0);try{n()}finally{ct(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:e},t}function Ss(e,t,n,r){return e.baseState=n,ms(e,V,typeof r==`function`?r:fs)}function Cs(e,t,n,r,a){if(dc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};T.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,ws(t,o)):(o.next=n.next,t.pending=n.next=o)}}function ws(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};o.types=a===null?null:a.types,T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),Ts(e,t,s)}catch(n){Ds(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),Ts(e,t,a)}catch(n){Ds(e,t,n)}}function Ts(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Es(e,t,n)},function(n){return Ds(e,t,n)}):Es(e,t,n)}function Es(e,t,n){t.status=`fulfilled`,t.value=n,Os(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,ws(e,n)))}function Ds(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Os(t),t=t.next;while(t!==r)}e.action=null}function Os(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ks(e,t){return t}function As(e,t){if(j){var n=q.formState;if(n!==null){a:{var r=B;if(j){if(A){b:{for(var i=A,a=ha;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break b}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){A=lm(i.nextSibling),r=i.data===`F!`;break a}}_a(r)}r=!1}r&&(t=n[0])}}return n=os(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ks,lastRenderedState:t},n.queue=r,n=cc.bind(null,B,r),r.dispatch=n,r=xs(!1),a=uc.bind(null,B,!1,r.queue),r=os(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Cs.bind(null,B,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function js(e){return Ms(ss(),V,e)}function Ms(e,t,n){if(t=ms(e,t,ks)[0],e=ps(fs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ls(t)}catch(e){throw e===Qa?eo:e}else r=t;t=ss();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(B.flags|=2048,Fs(9,{destroy:void 0},Ns.bind(null,i,n),null)),[r,a,e]}function Ns(e,t){e.action=t}function Ps(e){var t=ss(),n=V;if(n!==null)return Ms(t,n,e);ss(),t=t.memoizedState,n=ss();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Fs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=B.updateQueue,t===null&&(t=cs(),B.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Is(){return ss().memoizedState}function Ls(e,t,n,r){var i=os();B.flags|=e,i.memoizedState=Fs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Rs(e,t,n,r){var i=ss();r=r===void 0?null:r;var a=i.memoizedState.inst;V!==null&&r!==null&&Qo(r,V.memoizedState.deps)?i.memoizedState=Fs(t,a,n,r):(B.flags|=e,i.memoizedState=Fs(1|t,a,n,r))}function zs(e,t){Ls(8390656,8,e,t)}function Bs(e,t){Rs(2048,8,e,t)}function Vs(e){B.flags|=4;var t=B.updateQueue;if(t===null)t=cs(),B.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Hs(e){var t=ss().memoizedState;return Vs({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Us(e,t){return Rs(4,2,e,t)}function Ws(e,t){return Rs(4,4,e,t)}function Gs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ks(e,t,n){n=n==null?null:n.concat([e]),Rs(4,4,Gs.bind(null,t,e),n)}function qs(){}function Js(e,t){var n=ss();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Qo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ys(e,t){var n=ss();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Qo(t,r[1]))return r[0];if(r=e(),qo){ct(!0);try{e()}finally{ct(!1)}}return n.memoizedState=[r,t],r}function Xs(e,t,n){return n===void 0||Uo&1073741824&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),B.lanes|=e,od|=e,n)}function Zs(e,t,n,r){return Zr(n,t)?n:Do.current===null?!(Uo&106)||Uo&1073741824&&!(Y&261930)?(Nc=!0,e.memoizedState=n):(e=Md(),B.lanes|=e,od|=e,t):(e=Xs(e,n,r),Zr(e,t)||(Nc=!0),e)}function Qs(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};s.types=o===null?null:o.types,T.T=s,uc(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?lc(e,t,qa(c,r),jd(e)):lc(e,t,r,jd(e))}catch(n){lc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function $s(){}function ec(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=tc(e).queue;Qs(e,a,t,Ee,n===null?$s:function(){return nc(e),n(r)})}function tc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function nc(e){var t=tc(e);t.next===null&&(t=e.alternate.memoizedState),lc(e,t.next.queue,{},jd())}function rc(){return Na(sh)}function ic(){return ss().memoizedState}function ac(){return ss().memoizedState}function oc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=vo(n);var r=yo(t,e,n);r!==null&&(Pd(r,t,n),bo(r,t,n)),t={cache:Ra()},e.payload=t;return}t=t.return}}function sc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},dc(e)?fc(t,n):(n=Ii(e,t,n,r),n!==null&&(Pd(n,e,r),pc(n,t,r)))}function cc(e,t,n){lc(e,t,n,jd())}function lc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(dc(e))fc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Zr(s,o))return Fi(e,t,i,0),q===null&&Pi(),!1}catch{}if(n=Ii(e,t,i,r),n!==null)return Pd(n,e,r),pc(n,t,r),!0}return!1}function uc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},dc(e)){if(t)throw Error(i(479))}else t=Ii(e,n,r,2),t!==null&&Pd(t,e,2)}function dc(e){var t=e.alternate;return e===B||t!==null&&t===B}function fc(e,t){Ko=Go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function pc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Et(e,n)}}var mc={readContext:Na,use:us,useCallback:H,useContext:H,useEffect:H,useImperativeHandle:H,useLayoutEffect:H,useInsertionEffect:H,useMemo:H,useReducer:H,useRef:H,useState:H,useDebugValue:H,useDeferredValue:H,useTransition:H,useSyncExternalStore:H,useId:H,useHostTransitionStatus:H,useFormState:H,useActionState:H,useOptimistic:H,useMemoCache:H,useCacheRefresh:H,useEffectEvent:H},hc={readContext:Na,use:us,useCallback:function(e,t){return os().memoizedState=[e,t===void 0?null:t],e},useContext:Na,useEffect:zs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Ls(4194308,4,Gs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ls(4194308,4,e,t)},useInsertionEffect:function(e,t){Ls(4,2,e,t)},useMemo:function(e,t){var n=os();t=t===void 0?null:t;var r=e();if(qo){ct(!0);try{e()}finally{ct(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=os();if(n!==void 0){var i=n(t);if(qo){ct(!0);try{n(t)}finally{ct(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=sc.bind(null,B,e),[r.memoizedState,e]},useRef:function(e){var t=os();return e={current:e},t.memoizedState=e},useState:function(e){e=xs(e);var t=e.queue,n=cc.bind(null,B,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:qs,useDeferredValue:function(e,t){return Xs(os(),e,t)},useTransition:function(){var e=xs(!1);return e=Qs.bind(null,B,e.queue,!0,!1),os().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=B,a=os();if(j){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||gs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,zs(vs.bind(null,r,o,e),[e]),r.flags|=2048,Fs(9,{destroy:void 0},_s.bind(null,r,o,n,t),null),n},useId:function(){var e=os(),t=q.identifierPrefix;if(j){var n=sa,r=oa;n=(r&~(1<<32-lt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Jo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Zo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:rc,useFormState:As,useActionState:As,useOptimistic:function(e){var t=os();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=uc.bind(null,B,!0,n),n.dispatch=t,[e,t]},useMemoCache:ds,useCacheRefresh:function(){return os().memoizedState=oc.bind(null,B)},useEffectEvent:function(e){var t=os(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},gc={readContext:Na,use:us,useCallback:Js,useContext:Na,useEffect:Bs,useImperativeHandle:Ks,useInsertionEffect:Us,useLayoutEffect:Ws,useMemo:Ys,useReducer:ps,useRef:Is,useState:function(){return ps(fs)},useDebugValue:qs,useDeferredValue:function(e,t){return Zs(ss(),V.memoizedState,e,t)},useTransition:function(){var e=ps(fs)[0],t=ss().memoizedState;return[typeof e==`boolean`?e:ls(e),t]},useSyncExternalStore:hs,useId:ic,useHostTransitionStatus:rc,useFormState:js,useActionState:js,useOptimistic:function(e,t){return Ss(ss(),V,e,t)},useMemoCache:ds,useCacheRefresh:ac,useEffectEvent:Hs},_c={readContext:Na,use:us,useCallback:Js,useContext:Na,useEffect:Bs,useImperativeHandle:Ks,useInsertionEffect:Us,useLayoutEffect:Ws,useMemo:Ys,useReducer:U,useRef:Is,useState:function(){return U(fs)},useDebugValue:qs,useDeferredValue:function(e,t){var n=ss();return V===null?Xs(n,e,t):Zs(n,V.memoizedState,e,t)},useTransition:function(){var e=U(fs)[0],t=ss().memoizedState;return[typeof e==`boolean`?e:ls(e),t]},useSyncExternalStore:hs,useId:ic,useHostTransitionStatus:rc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e,t){var n=ss();return V===null?(n.baseState=e,[e,n.queue.dispatch]):Ss(n,V,e,t)},useMemoCache:ds,useCacheRefresh:ac,useEffectEvent:Hs};function vc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:w({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var yc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=vo(r);i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Pd(t,e,r),bo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=vo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Pd(t,e,r),bo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=vo(n);r.tag=2,t!=null&&(r.callback=t),t=yo(e,r,n),t!==null&&(Pd(t,e,n),bo(t,e,n))}};function bc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Qr(n,r)||!Qr(i,a):!0}function xc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&yc.enqueueReplaceState(t,t.state,null)}function Sc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=w({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Cc(e){Ai(e)}function wc(e){console.error(e)}function Tc(e){Ai(e)}function Ec(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Dc(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Oc(e,t,n){return n=vo(n),n.tag=3,n.payload={element:null},n.callback=function(){Ec(e,t)},n}function kc(e){return e=vo(e),e.tag=3,e}function Ac(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Dc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Dc(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function jc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ja(t,n,a,!0),n=Mo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return No===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===to?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===to?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(j)return t=Mo.current,t===null?(r!==ga&&(t=Error(i(423),{cause:r}),Ca(Qi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Qi(r,n),a=Oc(e.stateNode,r,a),xo(e,a),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ga&&(e=Error(i(422),{cause:r}),Ca(Qi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Qi(o,n),dd===null?dd=[o]:dd.push(o),ad!==4&&(ad=2),t===null)return!0;r=Qi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Oc(n.stateNode,r,e),xo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(vd===null||!vd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=kc(a),Ac(a,e,n,r),xo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Mc=Error(i(461)),Nc=!1;function Pc(e,t,n,r){t.child=e===null?mo(t,null,n,r):po(t,e.child,n,r)}function Fc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return M(t),r=$o(e,t,n,o,a,i),s=rs(),e!==null&&!Nc?(is(e,t,i),ll(e,t,i)):(j&&s&&ua(t),t.flags|=1,Pc(e,t,r,i),t.child)}function Ic(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ui(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Lc(e,t,a,r,i)):(e=Ki(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!ul(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Qr:n,n(o,r)&&e.ref===t.ref)return ll(e,t,i)}return t.flags|=1,e=Wi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Lc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Qr(a,r)&&e.ref===t.ref){if(Nc=!1,t.pendingProps=r=a,ul(e,i))e.flags&131072&&(Nc=!0);else return t.lanes=e.lanes,ll(e,t,i)}}return Gc(e,t,n,r,i)}function Rc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Bc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Za(t,a===null?null:a.cachePool),a===null?Ao():ko(t,a),Io(t);else return r=t.lanes=536870912,Bc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Za(t,null),Ao(),Lo()):(Za(t,a.cachePool),ko(t,a),Lo(),t.memoizedState=null);return Pc(e,t,i,n),t.child}function zc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Bc(e,t,n,r,i){var a=Xa();return a=a===null?null:{parent:La._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Za(t,null),Ao(),Io(t),e!==null&&ja(e,t,r,!0),t.childLanes=i,null}function Vc(e,t){return t=el({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Hc(e,t,n){return po(t,e.child,null,n),e=Vc(t,t.pendingProps),e.flags|=2,Ro(t),t.memoizedState=null,e}function Uc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(j){if(r.mode===`hidden`)return e=Vc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},zc(null,e);if(Fo(t),(e=A)?(e=am(e,ha),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:aa===null?null:{id:oa,overflow:sa},retryLane:536870912,hydrationErrors:null},n=Yi(e),n.return=t,t.child=n,pa=t,A=null)):e=null,e===null)throw _a(t);return t.lanes=536870912,null}return Vc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Fo(t),a){if(t.flags&256)t.flags&=-257,t=Hc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Nc||ja(e,t,n,!1),a=(n&e.childLanes)!==0,Nc||a){if(Do.current===null){if(r=q,r!==null&&(s=Dt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Li(e,s),Pd(r,e,s),Mc;Kd()}t=Hc(e,t,n)}else e=o.treeContext,A=lm(s.nextSibling),pa=t,j=!0,ma=null,ha=!1,e!==null&&fa(t,e),t=Vc(t,r),t.flags|=134221824;return t}return e=Wi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Wc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Gc(e,t,n,r,i){return M(t),n=$o(e,t,n,r,void 0,i),r=rs(),e!==null&&!Nc?(is(e,t,i),ll(e,t,i)):(j&&r&&ua(t),t.flags|=1,Pc(e,t,n,i),t.child)}function Kc(e,t,n,r,i,a){return M(t),t.updateQueue=null,n=ts(t,r,n,i),es(e),r=rs(),e!==null&&!Nc?(is(e,t,a),ll(e,t,a)):(j&&r&&ua(t),t.flags|=1,Pc(e,t,n,a),t.child)}function qc(e,t,n,r,i){if(M(t),t.stateNode===null){var a=Bi,o=n.contextType;typeof o==`object`&&o&&(a=Na(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=yc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},go(t),o=n.contextType,a.context=typeof o==`object`&&o?Na(o):Bi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(vc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&yc.enqueueReplaceState(a,a.state,null),wo(t,r,a,i),Co(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Sc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Bi,typeof u==`object`&&u&&(o=Na(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&xc(t,a,r,o),ho=!1;var f=t.memoizedState;a.state=f,wo(t,r,a,i),Co(),l=t.memoizedState,s||f!==l||ho?(typeof d==`function`&&(vc(t,n,d,r),l=t.memoizedState),(c=ho||bc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,_o(e,t),o=t.memoizedProps,u=Sc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Bi,typeof l==`object`&&l&&(c=Na(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&xc(t,a,r,c),ho=!1,f=t.memoizedState,a.state=f,wo(t,r,a,i),Co();var p=t.memoizedState;o!==d||f!==p||ho||e!==null&&e.dependencies!==null&&Ma(e.dependencies)?(typeof s==`function`&&(vc(t,n,s,r),p=t.memoizedState),(u=ho||bc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ma(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Wc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=po(t,e.child,null,i),t.child=po(t,null,n,i)):Pc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=ll(e,t,i),e}function Jc(e,t,n,r){return xa(),t.flags|=256,Pc(e,t,n,r),t.child}var Yc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xc(e){return{baseLanes:e,cachePool:L()}}function Zc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function Qc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(zo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(j){if(i?Po(t):Lo(),(e=A)?(e=am(e,ha),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:aa===null?null:{id:oa,overflow:sa},retryLane:536870912,hydrationErrors:null},n=Yi(e),n.return=t,t.child=n,pa=t,A=null)):e=null,e===null)throw _a(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Lo(),i=t.mode,a=el({mode:`hidden`,children:a},i),r=qi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Xc(n),r.childLanes=Zc(e,o,n),t.memoizedState=Yc,zc(null,r)):(Po(t),$c(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return nl(e,t,a,o,r,c,s,n)}return i?(Lo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Wi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=qi(i,a,n,null),i.flags|=2):i=Wi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,zc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Xc(n):(a=i.cachePool,a===null?a=L():(s=La._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Zc(e,o,n),t.memoizedState=Yc,zc(e.child,r)):(Po(t),n=e.child,e=n.sibling,n=Wi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function $c(e,t){return t=el({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function el(e,t){return e=Hi(22,e,null,t),e.lanes=0,e}function tl(e,t,n){return po(t,e.child,null,n),e=$c(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function nl(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Po(t),t.flags&=-257,tl(e,t,c)):t.memoizedState===null?(Lo(),o=a.fallback,s=t.mode,a=el({mode:`visible`,children:a.children},s),o=qi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,po(t,e.child,null,c),a=t.child,a.memoizedState=Xc(c),a.childLanes=Zc(e,r,c),t.memoizedState=Yc,zc(null,a)):(Lo(),t.child=e.child,t.flags|=128,null);if(Po(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,Ca({value:a,source:null,stack:null})),tl(e,t,c)}if(Nc||ja(e,t,c,!1),r=(c&e.childLanes)!==0,Nc||r){if(Do.current!==null)return tl(e,t,c);if(r=q,r!==null&&(a=Dt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Li(e,a),Pd(r,e,a),Mc;return om(o)||Kd(),tl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,A=lm(o.nextSibling),pa=t,j=!0,ma=null,ha=!1,e!==null&&fa(t,e),t=$c(t,a.children),t.flags|=134221824,t)}function rl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ka(e.return,t,n)}function il(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ho(n)===null&&(t=e),e=e.sibling}return t}function al(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ol(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function sl(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=zo.current;if(t.flags&128)return Bo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Bo(t,o),i===`backwards`&&e!==null?(ol(e),Pc(e,t,r,n),ol(e)):Pc(e,t,r,n),r=j?na:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&rl(e,n,t);else if(e.tag===19)rl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=il(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ol(t)),al(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ho(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}al(t,!0,n,null,a,r);break;case`together`:al(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=il(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),al(t,!1,i,n,a,r)}return t.child}function cl(e,t,n){var r=t.pendingProps;return Da(t,t.type,r.value),Pc(e,t,r.children,n),t.child}function ll(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ja(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Wi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Wi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ul(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ma(e)))}function dl(e,t,n){switch(t.tag){case 3:Fe(t,t.stateNode.containerInfo),Da(t,La,e.memoizedState.cache),xa();break;case 27:case 5:Le(t);break;case 4:Fe(t,t.stateNode.containerInfo);break;case 10:Da(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Fo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Po(t),t.flags|=128,null;r=ja(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Qc(e,t,n):(Po(t),e=ll(e,t,n),e===null?null:e.sibling)}Po(t);break;case 19:if(t.flags&128)return sl(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ja(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return sl(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Bo(t,zo.current),r)break;return null;case 22:return t.lanes=0,Rc(e,t,n,t.pendingProps);case 24:Da(t,La,e.memoizedState.cache)}return ll(e,t,n)}function fl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Nc=!0;else{if(!ul(e,n)&&!(t.flags&128))return Nc=!1,dl(e,t,n);Nc=!!(e.flags&131072)}}else Nc=!1,j&&t.flags&1048576&&la(t,na,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=no(t.elementType),t.type=e,typeof e==`function`)Ui(e)?(r=Sc(e,r),t.tag=1,t=qc(null,t,e,r,n)):(t.tag=0,t=Gc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===de){t.tag=11,t=Fc(null,t,e,r,n);break a}if(a===me){t.tag=14,t=Ic(null,t,e,r,n);break a}if(a===ue){t.tag=10,t.type=e,t=cl(null,t,n);break a}}throw t=we(e)||e,Error(i(306,t,``))}}return t;case 0:return Gc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Sc(r,t.pendingProps),qc(e,t,r,a,n);case 3:a:{if(Fe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,_o(e,t),wo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Da(t,La,r),r!==o.cache&&Aa(t,[La],n,!0),Co(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Jc(e,t,r,n);break a}if(r!==a){a=Qi(Error(i(424)),t),Ca(a),t=Jc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(A=lm(e.firstChild),pa=t,j=!0,ma=null,ha=!0,n=mo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(xa(),r===a){t=ll(e,t,n);break a}Pc(e,t,r,n)}t=t.child}return t;case 26:return Wc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:j||(t.stateNode=fp(t.type,t.pendingProps,Ne.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Le(t),e===null&&j&&(r=t.stateNode=hm(t.type,t.pendingProps,Ne.current),pa=t,ha=!0,a=A,Sp(t.type)?(um=a,A=lm(r.firstChild)):A=a),Pc(e,t,t.pendingProps.children,n),Wc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&j&&((a=r=A)&&(r=rm(r,t.type,t.pendingProps,ha),r===null?a=!1:(t.stateNode=r,pa=t,A=lm(r.firstChild),ha=!1,a=!0)),a||_a(t)),Le(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=$o(e,t,ns,null,null,n),sh._currentValue=a),Wc(e,t),Pc(e,t,r,n),t.child;case 6:return e===null&&j&&((e=n=A)&&(n=im(n,t.pendingProps,ha),n===null?e=!1:(t.stateNode=n,pa=t,A=null,e=!0)),e||_a(t)),null;case 13:return Qc(e,t,n);case 4:return Fe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=po(t,null,r,n):Pc(e,t,r,n),t.child;case 11:return Fc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Wc(e,t),Pc(e,t,r,n),t.child;case 8:return Pc(e,t,t.pendingProps.children,n),t.child;case 12:return Pc(e,t,t.pendingProps.children,n),t.child;case 10:return cl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,M(t),a=Na(a),r=r(a),t.flags|=1,Pc(e,t,r,n),t.child;case 14:return Ic(e,t,t.type,t.pendingProps,n);case 15:return Lc(e,t,t.type,t.pendingProps,n);case 19:return sl(e,t,n);case 31:return Uc(e,t,n);case 22:return Rc(e,t,n,t.pendingProps);case 24:return M(t),r=Na(La),e===null?(a=Xa(),a===null&&(a=q,o=Ra(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},go(t),Da(t,La,a)):((e.lanes&n)!==0&&(_o(e,t),wo(t,null,null,n),Co()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Da(t,La,r),r!==a.cache&&Aa(t,[La],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Da(t,La,r))),Pc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:j&&ua(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Wc(e,t),Pc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function pl(e){e.flags|=4}function ml(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw ro=to,$a}}else e.flags&=-16777217}function hl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw ro=to,$a}}function gl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:xt(),e.lanes|=t,ud|=t)}function _l(e,t){if(!j)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function W(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function vl(e,t,n){var r=t.pendingProps;switch(da(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return W(t),null;case 1:return W(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Oa(La),Ie(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ba(t)?pl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Sa())),W(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(pl(t),o===null?(W(t),ml(t,a,null,r,n)):(W(t),hl(t,o))):o?o===e.memoizedState?(W(t),t.flags&=-16777217):(pl(t),W(t),hl(t,o)):(e=e.memoizedProps,e!==r&&pl(t),W(t),ml(t,a,e,r,n)),null;case 27:if(Re(t),n=Ne.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&pl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),t.subtreeFlags&=-33554433,null}e=je.current,ba(t)?va(t,e):(e=hm(a,r,n),t.stateNode=e,pl(t))}return W(t),t.subtreeFlags&=-33554433,null;case 5:if(Re(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&pl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),t.subtreeFlags&=-33554433,null}if(o=je.current,ba(t))va(t,o);else{var s=lp(Ne.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Nt]=t,o[Pt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&pl(t)}}return W(t),t.subtreeFlags&=-33554433,ml(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&pl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Ne.current,ba(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=pa,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Nt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||_a(t,!0)}else e=lp(e).createTextNode(r),e[Nt]=t,t.stateNode=e}return W(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ba(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Nt]=t}else xa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),e=!1}else n=Sa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ro(t),t):(Ro(t),null);if(t.flags&128)throw Error(i(558))}return W(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ba(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Nt]=t}else xa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),a=!1}else a=Sa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ro(t),t):(Ro(t),null)}return Ro(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),gl(t,t.updateQueue),W(t),null);case 4:return Ie(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,W(t),null;case 10:return Oa(t.type),W(t),null;case 19:if(Vo(t),r=t.memoizedState,r===null)return W(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)_l(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Ho(e),o!==null){for(t.flags|=128,_l(r,!1),e=o.updateQueue,t.updateQueue=e,gl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Gi(n,e),n=n.sibling;return Bo(t,zo.current&1|2),j&&ca(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ze()>gd&&(t.flags|=128,a=!0,_l(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Ho(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,gl(t,e),_l(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!j)return W(t),null}else 2*Ze()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,a=!0,_l(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ze(),e.sibling=null,o=zo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||j?Bo(t,o):(n=o,D(Mo,t),D(zo,n),No===null&&(No=t)),j&&ca(t,r.treeForkCount),e}return W(t),null;case 22:case 23:return Ro(t),jo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(W(t),t.subtreeFlags&6&&(t.flags|=8192)):W(t),n=t.updateQueue,n!==null&&gl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Ae(Ya),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Oa(La),W(t),null;case 25:return null;case 30:return t.flags|=33554432,W(t),null}throw Error(i(156,t.tag))}function yl(e,t){switch(da(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Oa(La),Ie(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Re(t),null;case 31:if(t.memoizedState!==null){if(Ro(t),t.alternate===null)throw Error(i(340));xa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ro(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));xa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Vo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ie(),null;case 10:return Oa(t.type),null;case 22:case 23:return Ro(t),jo(),e!==null&&Ae(Ya),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Oa(La),null;case 25:return null;default:return null}}function bl(e,t){switch(da(t),t.tag){case 3:Oa(La),Ie();break;case 26:case 27:case 5:Re(t);break;case 4:Ie();break;case 31:t.memoizedState!==null&&Ro(t);break;case 13:Ro(t);break;case 19:Vo(t);break;case 10:Oa(t.type);break;case 22:case 23:Ro(t),jo(),e!==null&&Ae(Ya);break;case 24:Oa(La)}}function xl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Sl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Cl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Eo(t,n)}catch(t){Z(e,e.return,t)}}}function wl(e,t,n){n.props=Sc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Tl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Di(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);m(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function El(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Dl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Ol(e){for(var t=e.return;t!==null&&(jl(t)&&em(e.stateNode,t.stateNode),!Al(t));)t=t.return}function kl(e){for(var t=e.return;t!==null&&(jl(t)&&tm(e.stateNode,t.stateNode),!Al(t));)t=t.return}function Al(e){return e.tag===5||e.tag===3||e.tag===27}function jl(e){return e&&e.tag===7&&e.stateNode!==null}function Ml(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Nl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Pt]=t}catch(t){Z(e,e.return,t)}}function Pl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Fl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Pl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Il(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=kn)),Dl(e,r),O=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Il(e,t,n,r),e=e.sibling;e!==null;)Il(e,t,n,r),e=e.sibling}function Ll(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Dl(e,r),O=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ll(e,t,n,r),e=e.sibling;e!==null;)Ll(e,t,n,r),e=e.sibling}function Rl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Nt]=e,t[Pt]=n}catch(t){Z(e,e.return,t)}}var zl=!1,Bl=null;function Vl(e){(e.tag===30||e.subtreeFlags&33554432)&&(zl=!0)}var Hl=null;function Ul(){var e=Hl;return Hl=null,e}var Wl=0;function Gl(e,t,n,r,i){return Wl=0,Kl(e.child,t,n,r,i)}function Kl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);zl=!0,Tp(o,Wl===0?t:t+`_`+Wl,n),Wl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Kl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function ql(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||ql(e.child,t),e=e.sibling}function Jl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Jl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=ki(t.default,t.share),t!==`none`&&(Gl(e,n,t,null,!1)||ql(e.child,!1))}e=e.sibling}}function Yl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Di(r,n),a=ki(r.default,n.paired?r.share:r.enter);a===`none`?Jl(e):Gl(e,i,a,null,!1)?(Jl(e),n.paired||t||Nd(e,r.onEnter)):ql(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Yl(e,t),e=e.sibling;else Jl(e)}function Xl(e){if(Bl!==null&&Bl.size!==0){var t=Bl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=ki(n.default,n.share);if(a!==`none`&&(Gl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):ql(e.child,!1)),t.delete(r),t.size===0)break}}}Xl(e)}e=e.sibling}}}function Zl(e){if(e.tag===30){var t=e.memoizedProps,n=Di(t,e.stateNode),r=Bl===null?void 0:Bl.get(n),i=ki(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Gl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Bl.delete(n),Nd(e,t.onShare)):ql(e.child,!1)),Bl!==null&&Xl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e),e=e.sibling;else Bl!==null&&Xl(e)}function Ql(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Di(t,e.stateNode);t=ki(t.default,t.update),e.flags&=-5,t!==`none`&&Gl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Ql(e);e=e.sibling}}function $l(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,ql(e.child,!1))}$l(e)}e=e.sibling}}function eu(e){if(e.tag===30)e.stateNode.paired=null,ql(e.child,!1),$l(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else $l(e)}function tu(e){for(e=e.child;e!==null;)e.tag===30?ql(e.child,!1):e.subtreeFlags&33554432&&tu(e),e=e.sibling}function nu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Wl<a.length){var l=a[Wl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Wl===0?n:n+`_`+Wl,i),s&&e.flags&4||(Hl===null&&(Hl=[]),Hl.push(c,Wl===0?r:r+`_`+Wl,t.memoizedProps)),Wl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:nu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ru(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Di(n,r),a=ki(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Wl=0,i=nu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ru(e,t);e=e.sibling}}var iu=!1,G=!1,au=!1,ou=!1,su=typeof WeakSet==`function`?WeakSet:Set,cu=null,lu=!1,uu=!1,du=!1,fu=!1;function pu(e,t,n){if(e=e.containerInfo,sp=gh,e=ri(e),ii(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,cu=t,t=n?9270:1024;cu!==null;){if(e=cu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Zl(r[a]);if(e.alternate===null&&e.flags&2)n&&Vl(e),mu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Zl(r),mu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Vl(e),mu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,cu=r):(n&&Ql(e),mu(n))}}Bl=null}function mu(e){for(;cu!==null;){var t=cu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Sc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Di(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=ki(a.default,a.update),a!==`none`&&Gl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,cu=r;break}cu=t.return}}function hu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Fu(e,n),r&4&&xl(5,n);break;case 1:if(Fu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Sc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Cl(n),r&512&&Tl(n,n.return);break;case 3:if(Fu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Eo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Rl(n);case 26:case 5:Fu(e,n),t===null&&r&4&&Ml(n),r&512&&Tl(n,n.return);break;case 12:Fu(e,n);break;case 31:Fu(e,n),r&4&&wu(e,n);break;case 13:Fu(e,n),r&4&&Tu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||iu,!r){var a=t!==null&&t.memoizedState!==null||G;t=iu,i=G,iu=r,(G=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Lu(e,n,r)):Fu(e,n),iu=t,G=i}break;case 30:Fu(e,n),r&512&&Tl(n,n.return);break;case 7:r&512&&Tl(n,n.return);default:Fu(e,n)}}function gu(e,t){for(e=e.child;e!==null;)_u(e,t),e=e.sibling}function _u(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}vu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,O=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&gu(e,t);break;default:gu(e,t)}}function vu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:_u(n,r);break a;case 22:n.memoizedState===null&&vu(n,r);break a;default:vu(n,r)}}e=e.sibling}}function yu(e){var t=e.alternate;t!==null&&(e.alternate=null,yu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ht(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var bu=null,xu=!1;function Su(e,t,n){for(n=n.child;n!==null;)Cu(e,t,n),n=n.sibling}function Cu(e,t,n){if(st&&typeof st.onCommitFiberUnmount==`function`)try{st.onCommitFiberUnmount(ot,n)}catch{}switch(n.tag){case 26:G||El(n,t),Su(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!G&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:G||El(n,t),kl(n);var r=bu,i=xu;Sp(n.type)&&(bu=n.stateNode,xu=!1),Su(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),bu=r,xu=i;break;case 5:G||El(n,t),kl(n);case 6:if(n.tag===6&&kl(n),r=bu,i=xu,bu=null,Su(e,t,n),bu=r,xu=i,bu!==null){if(xu)try{(bu.nodeType===9?bu.body:bu.nodeName===`HTML`?bu.ownerDocument.body:bu).removeChild(n.stateNode),O=!0}catch(e){Z(n,t,e)}else try{bu.removeChild(n.stateNode),O=!0}catch(e){Z(n,t,e)}}break;case 18:bu!==null&&(xu?(e=bu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(bu,n.stateNode));break;case 4:r=bu,i=xu,bu=n.stateNode.containerInfo,xu=!0,Su(e,t,n),bu=r,xu=i;break;case 0:case 11:case 14:case 15:Sl(2,n,t),G||Sl(4,n,t),Su(e,t,n);break;case 1:G||(El(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&wl(n,t,r)),Su(e,t,n);break;case 21:Su(e,t,n);break;case 22:G=(r=G)||n.memoizedState!==null,Su(e,t,n),G=r;break;case 30:El(n,t),Su(e,t,n);break;case 7:G||El(n,t),Su(e,t,n);break;default:Su(e,t,n)}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Eu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new su),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new su),t;default:throw Error(i(435,e.tag))}}function Du(e,t){var n=Eu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Ou(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){bu=l.stateNode,xu=!1;break a}break;case 5:bu=l.stateNode,xu=!1;break a;case 3:case 4:bu=l.stateNode.containerInfo,xu=!0;break a}l=l.return}if(bu===null)throw Error(i(160));Cu(s,c,o),bu=null,xu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Au(t,e,n),t=t.sibling}var ku=null;function Au(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Ou(t,e,n),ju(e),a&4&&(Sl(3,e,e.return),xl(3,e),Sl(5,e,e.return));break;case 1:Ou(t,e,n),ju(e),a&512&&(G||r===null||El(r,r.return)),a&64&&iu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ku,Ou(t,e,n),ju(e),a&512&&(G||r===null||El(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(iu)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Bt]||r[Nt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Nt]=e,qt(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Nt]=e,qt(r),t=r}e.stateNode=t}}else iu||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Nl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||G||t.parentNode.removeChild(t)):a.count--,n===null?iu||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Ou(t,e,n),ju(e),a&512&&(G||r===null||El(r,r.return)),r!==null&&a&4&&Nl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=au,au=!1,Ou(t,e,n),au=o,ju(e),a&512&&(G||r===null||El(r,r.return)),e.flags&32){t=e.stateNode;try{xn(t,``),O=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Nl(e,t,r===null?t:r.memoizedProps)),a&1024&&(ou=!0);break;case 6:if(Ou(t,e,n),ju(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,O=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(O=!1,Wm=null,o=ku,ku=bm(t.containerInfo),Ou(t,e,n),ku=o,ju(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}ou&&(ou=!1,Mu(e)),O=!1;break;case 4:a=au,au=iu,r=rn(),o=ku,ku=bm(e.stateNode.containerInfo),Ou(t,e,n),ju(e),ku=o,O&&uu&&(du=!0),O=r,au=a;break;case 12:Ou(t,e,n),ju(e);break;case 31:Ou(t,e,n),ju(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 13:Ou(t,e,n),ju(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=Ze()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=iu,l=G,u=au;iu=c||o,au=u||o,G=l||s,Ou(t,e,n),G=l,au=u,iu=c,ju(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||iu||G||(t=s||G,n=iu,r=G,iu=o||iu,G=t,Iu(e,2),iu=n,G=r),!o&&au||gu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Du(e,n))));break;case 19:Ou(t,e,n),ju(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 30:a&512&&(G||r===null||El(r,r.return)),a=rn(),o=uu,s=(n&335544064)===n,c=e.memoizedProps,uu=s&&ki(c.default,c.update)!==`none`,Ou(t,e,n),ju(e),s&&r!==null&&O&&(e.flags|=4),uu=o,O=a;break;case 21:break;case 7:a&512&&(G||r===null||El(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Ou(t,e,n),ju(e)}}function ju(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Pl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(jl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Al(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Ll(e,Fl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(xn(l,``),n.flags&=-33),Ll(e,Fl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Il(e,Fl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Mu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Mu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Nu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Pu(t,e),t=t.sibling;else ru(t,!1)}function Pu(e,t){var n=e.alternate;if(n===null)Yl(e,!1);else switch(e.tag){case 3:if(fu=lu=!1,Ul(),Nu(t,e),!lu&&!du){if(e=Hl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),fu=!0}Hl=null;break;case 5:Nu(t,e);break;case 4:r=lu,lu=!1,Nu(t,e),lu&&(du=!0),lu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Nu(t,e):Yl(e,!1));break;case 30:r=lu,i=Ul(),lu=!1,Nu(t,e),lu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Di(a,o),o=Di(n.memoizedProps,o);var s=ki(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Wl=0,t=nu(e,n,t,o,s,a,!0),Wl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Hl=i):i!==null&&(i.push.apply(i,Hl),Hl=i),lu=e.flags&32?!0:r;break;default:Nu(t,e)}}function Fu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hu(e,t.alternate,t),t=t.sibling}function Iu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Sl(4,n,n.return),Iu(n,r);break;case 1:El(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&wl(n,n.return,i),Iu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:El(n,n.return),n.tag!==5&&n.tag!==27||kl(n),Iu(n,r);break;case 6:kl(n);break;case 26:El(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||G||i.parentNode.removeChild(i),Iu(n,r);break;case 22:n.memoizedState===null&&Iu(n,r);break;case 30:El(n,n.return),Iu(n,r);break;case 7:El(n,n.return);default:Iu(n,r)}e=e.sibling}}function Lu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Lu(i,a,n),xl(4,a);break;case 1:if(Lu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)To(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Cl(a),Tl(a,a.return);break;case 27:n&2&&Rl(a);case 5:a.tag!==5&&a.tag!==27||Ol(a),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 6:Ol(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||iu||Km(bm(c.ownerDocument),a.type,c),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 12:Lu(i,a,n);break;case 31:Lu(i,a,n),s&&o&4&&wu(i,a);break;case 13:Lu(i,a,n),s&&o&4&&Tu(i,a);break;case 22:a.memoizedState===null&&Lu(i,a,n),Tl(a,a.return);break;case 30:Lu(i,a,n),Tl(a,a.return);break;case 7:Tl(a,a.return);default:Lu(i,a,n)}t=t.sibling}}function Ru(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&za(n))}function zu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&za(e))}function Bu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Vu(e,t,n,r),t=t.sibling;else i&&tu(t)}function Vu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&eu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Bu(e,t,n,r),a&2048&&xl(9,t);break;case 1:Bu(e,t,n,r);break;case 3:Bu(e,t,n,r),i&&fu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&za(a)));break;case 12:if(a&2048){Bu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Bu(e,t,n,r);break;case 31:Bu(e,t,n,r);break;case 13:Bu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&eu(t),o._visibility&2?Bu(e,t,n,r):(o._visibility|=2,Hu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&eu(s),o._visibility&2?Bu(e,t,n,r):Uu(e,t)),a&2048&&Ru(s,t);break;case 24:Bu(e,t,n,r),a&2048&&zu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(ql(a.child,!0),ql(t.child,!0))),Bu(e,t,n,r);break;default:Bu(e,t,n,r)}}function Hu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Hu(a,o,s,c,i),xl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Hu(a,o,s,c,i)):u._visibility&2?Hu(a,o,s,c,i):Uu(a,o),i&&l&2048&&Ru(o.alternate,o);break;case 24:Hu(a,o,s,c,i),i&&l&2048&&zu(o.alternate,o);break;default:Hu(a,o,s,c,i)}t=t.sibling}}function Uu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Uu(n,r),i&2048&&Ru(r.alternate,r);break;case 24:Uu(n,r),i&2048&&zu(r.alternate,r);break;default:Uu(n,r)}t=t.sibling}}var Wu=8192;function Gu(e,t,n){if(e.subtreeFlags&Wu)for(e=e.child;e!==null;)Ku(e,t,n),e=e.sibling}function Ku(e,t,n){switch(e.tag){case 26:Gu(e,t,n),e.flags&Wu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ku,e.memoizedState,e.memoizedProps));break;case 5:Gu(e,t,n),e.flags&Wu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ku;ku=bm(e.stateNode.containerInfo),Gu(e,t,n),ku=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Wu,Wu=16777216,Gu(e,t,n),Wu=r):Gu(e,t,n));break;case 30:if((e.flags&Wu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Bl===null&&(Bl=new Map),Bl.set(r,i)}Gu(e,t,n);break;default:Gu(e,t,n)}}function qu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ju(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Yu(e),e=e.sibling}function Yu(e){switch(e.tag){case 0:case 11:case 15:Ju(e),e.flags&2048&&Sl(9,e,e.return);break;case 3:Ju(e);break;case 12:Ju(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Xu(e)):Ju(e);break;default:Ju(e)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Sl(8,t,t.return),Xu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Xu(t));break;default:Xu(t)}e=e.sibling}}function Zu(e,t){for(;cu!==null;){var n=cu;switch(n.tag){case 0:case 11:case 15:Sl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:za(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,cu=r;else a:for(n=e;cu!==null;){r=cu;var i=r.sibling,a=r.return;if(yu(r),r===n){cu=null;break a}if(i!==null){i.return=a,cu=i;break a}cu=a}}}var Qu={getCacheForType:function(e){var t=Na(La),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Na(La).controller.signal}},$u=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return K&2&&Y!==0?Y&-Y:T.T===null?At():Pf()}function Md(){if(ld===0){if(!(Y&536870912)||j){var e=mt;mt<<=1,!(mt&3932160)&&(mt=262144),ld=e}else ld=536870912}return e=Mo.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Di(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,Y,ld,!1)),Ct(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(sd|=n),ad===4&&Rd(e,Y,ld,!1)),Ef(e))}function Fd(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||vt(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=o,sd|=o,a=4;break a}o=fd,fd=a,o!==null&&(fd===null?fd=o:fd.push.apply(fd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break a;case 2:fd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=md+300-Ze(),10<a)){if(Rd(r,t,ld,!td),_t(r,0,!0)!==0)break a;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,o,`Throttled`,-0,0),a);break a}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:kn},Bl=null,Ku(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-Ze():(a&4194048)===a?hd-Ze():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Zr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=yt(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-lt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Tt(e,n,t)}function zd(){return K&6?!0:(Df(0,!1),!1)}function Bd(){if(J!==null){if(X===0)var e=J.return;else e=J,Ea=Ta=null,as(e),oo=null,so=0,e=J;for(;e!==null;)bl(e.alternate,e),e=e.return;J=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),q=e,J=n=Wi(e.current,null),Y=t,X=0,ed=null,td=!1,nd=vt(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=yt(e,t),Pi(),n}function Hd(e,t){B=null,T.H=mc,t===Qa||t===eo?(t=io(),X=3):t===$a?(t=io(),X=4):X=t===Mc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,J===null&&(ad=1,Ec(e,Qi(t,e.current)))}function Ud(){var e=Mo.current;return e===null?!0:(Y&4194048)===Y?No===null:(Y&62914560)===Y||Y&536870912?e===No:!1}function Wd(){var e=T.H;return T.H=mc,e===null?mc:e}function Gd(){var e=T.A;return T.A=Qu,e}function Kd(){ad=4,td||(Y&4194048)!==Y&&Mo.current!==null||(nd=!0),!(od&134217727)&&!(sd&134217727)||q===null||Rd(q,Y,ld,!1)}function qd(e,t,n){var r=K;K|=2;var i=Wd(),a=Gd();(q!==e||Y!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;a:do try{if(X!==0&&J!==null){var s=J,c=ed;switch(X){case 8:Bd(),o=6;break a;case 3:case 2:case 9:case 6:Mo.current===null&&(t=!0);var l=X;if(X=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break a}break;default:l=X,X=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,Ea=Ta=null,K=r,T.H=i,T.A=a,J===null&&(q=null,Y=0,Pi()),o}function Jd(){for(;J!==null;)Zd(J)}function Yd(e,t){var n=K;K|=2;var r=Wd(),a=Gd();q!==e||Y!==t?(_d=null,gd=Ze()+500,Vd(e,t)):nd=vt(e,t);a:do try{if(X!==0&&J!==null){t=J;var o=ed;b:switch(X){case 1:X=0,ed=null,$d(e,t,o,1);break;case 2:case 9:if(R(o)){X=0,ed=null,Qd(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),Ef(e)},o.then(t,t);break a;case 3:X=7;break a;case 4:X=5;break a;case 7:R(o)?(X=0,ed=null,Qd(t)):(X=0,ed=null,$d(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Ym(s):c.stateNode.complete){X=0,ed=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,ef(u))}break b}}X=0,ed=null,$d(e,t,o,5);break;case 6:X=0,ed=null,$d(e,t,o,6);break;case 8:Bd(),ad=6;break a;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return Ea=Ta=null,T.H=r,T.A=a,K=n,J===null?(q=null,Y=0,Pi(),ad):0}function Xd(){for(;J!==null&&!Ye();)Zd(J)}function Zd(e){var t=fl(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Kc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=Kc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:as(t);var r=t;r===pa&&(j?(ya(r),r.tag===5&&r.stateNode!=null&&(A=r.stateNode)):(ya(r),j=!0));default:bl(n,t),t=J=Gi(t,id),t=fl(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function $d(e,t,n,r){Ea=Ta=null,as(t),oo=null,so=0;var i=t.return;try{if(jc(e,i,t,n,Y)){ad=1,Ec(e,Qi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;ad=1,Ec(e,Qi(n,e.current)),J=null;return}t.flags&32768?(j||r===1?e=!0:nd||Y&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=Mo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=vl(t.alternate,t,id);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=yl(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);ad=6,J=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===q&&(J=q=null,Y=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ni,wt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ha(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(tt,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),zl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,i=E.p,E.p=2,a=K,K|=4;try{pu(e,t,n)}finally{K=a,E.p=i,T.T=r}}yd=1,zl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){if(yd!==0){var t=bd.onRecoverableError;t(e,{componentStack:null})}}function of(){yd===3&&(yd=0,Pu(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=T.T,T.T=null;var i=E.p;E.p=2;var a=K;K|=4;try{uu=du=!1,Au(t,e,n),n=cp;var o=ri(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ni(s.ownerDocument.documentElement,s)){if(c!==null&&ii(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ti(s,h),v=ti(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{K=a,E.p=i,T.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=K;K|=4;try{hu(e,t.alternate,t)}finally{K=i,E.p=r,T.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,Xe();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),kt(r),n=n.stateNode,st&&typeof st.onCommitFiberRoot==`function`)try{st.onCommitFiberRoot(ot,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=T.T,a=E.p,E.p=2,T.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{T.T=n,E.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,za(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=kt(Sd),r=T.T,a=E.p;try{E.p=32>n?32:n,T.T=null,n=wd,wd=null;var o=bd,s=Sd;if(yd=0,xd=bd=null,Sd=0,K&6)throw Error(i(331));var c=K;if(K|=4,Yu(o.current),Vu(o,o.current,s,n),K=c,Df(0,!1),st&&typeof st.onPostCommitFiberRoot==`function`)try{st.onPostCommitFiberRoot(ot,o)}catch{}return!0}finally{E.p=a,T.T=r,uf(e,t)}}function pf(e,t,n){t=Qi(n,t),t=Oc(e.stateNode,t,2),e=yo(e,t,2),e!==null&&(Ct(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Qi(n,e),n=kc(2),r=yo(t,n,2),r!==null&&(Ac(n,r,t,e),Ct(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new $u;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(ad===4||ad===3&&(Y&62914560)===Y&&300>Ze()-md?K&2?cd|=n:Vd(e,0):cd|=n,ud===Y&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=xt()),e=Li(e,t),e!==null&&(Ct(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return qe(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-lt(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Y,a=_t(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||vt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ze(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-lt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=bt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=_t(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||vt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Je(r),kt(n)){case 2:case 8:n=et;break;case 32:n=tt;break;case 268435456:n=rt;break;default:n=tt}return r=jf.bind(null,e),n=qe(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Je(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=Y;return r=_t(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ze()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){K&6?qe($e,Of):kf()})}function Pf(){if(Tf===0){var e=I;e===0&&(e=pt,pt<<=1,!(pt&261888)&&(pt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:On(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Pt]||null).action),o=r.submitter;o&&(t=(t=o[Pt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Yn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);ec(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),ec(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<wi.length;Lf++){var Rf=wi[Lf];Ti(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ti(gi,`onAnimationEnd`),Ti(_i,`onAnimationIteration`),Ti(vi,`onAnimationStart`),Ti(`dblclick`,`onDoubleClick`),Ti(`focusin`,`onFocus`),Ti(`focusout`,`onBlur`),Ti(yi,`onTransitionRun`),Ti(bi,`onTransitionStart`),Ti(xi,`onTransitionCancel`),Ti(Si,`onTransitionEnd`),Qt(`onMouseEnter`,[`mouseout`,`mouseover`]),Qt(`onMouseLeave`,[`mouseout`,`mouseover`]),Qt(`onPointerEnter`,[`pointerout`,`pointerover`]),Qt(`onPointerLeave`,[`pointerout`,`pointerover`]),Zt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Zt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Zt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Zt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Zt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Zt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Ai(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Ai(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[It];n===void 0&&(n=t[It]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Yt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!zn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Ut(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}In(function(){var r=a,i=jn(n),s=[];a:{var c=Ci.get(e);if(c!==void 0){var l=Yn,u=e;switch(e){case`keypress`:if(Gn(n)===0)break a;case`keydown`:case`keyup`:l=pr;break;case`focusin`:u=`focus`,l=ir;break;case`focusout`:u=`blur`,l=ir;break;case`beforeblur`:case`afterblur`:l=ir;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=nr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=rr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=gr;break;case gi:case _i:case vi:l=ar;break;case Si:l=_r;break;case`scroll`:case`scrollend`:l=Zn;break;case`wheel`:l=vr;break;case`copy`:case`cut`:case`paste`:l=or;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=mr;break;case`submit`:l=hr;break;case`toggle`:case`beforetoggle`:l=yr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Ln(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==An&&(u=n.relatedTarget||n.fromElement)&&(Ut(u)||u[Ft]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Ut(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=nr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=mr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Gt(c),h=l==null?u:Gt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Ut(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?C(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}a:{if(c=r?Gt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=zr;else if(Nr(c)){if(Br)_=Yr;else{_=qr;var v=Kr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Tn(r.elementType)&&(_=zr):_=Jr;if(_&&=_(e,r)){Pr(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?Gt(r):window,e){case`focusin`:(Nr(v)||v.contentEditable===`true`)&&(oi=v,si=r,ci=null);break;case`focusout`:ci=si=oi=null;break;case`mousedown`:li=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:li=!1,ui(s,n,i);break;case`selectionchange`:if(ai)break;case`keydown`:case`keyup`:ui(s,n,i)}var y;if(xr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else kr?Dr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(wr&&n.locale!==`ko`&&(kr||b!==`onCompositionStart`?b===`onCompositionEnd`&&kr&&(y=Wn()):(Vn=i,Hn=`value`in Vn?Vn.value:Vn.textContent,kr=!0)),v=Jf(r,b),0<v.length&&(b=new sr(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Or(n),y!==null&&(b.data=y)))),(y=Cr?Ar(e,n):jr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new sr(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Ln(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Ln(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Ln(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Ln(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||xn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&xn(e,``+r);else return;break;case`className`:on(e,`class`,r);break;case`tabIndex`:on(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:on(e,n,r);break;case`style`:wn(e,r,o);return;case`data`:if(t!==`object`){on(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=On(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=On(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=kn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=On(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),an(e,`popover`,r);break;case`xlinkActuate`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:an(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=En.get(n)||n,an(e,n,r);else return}O=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:wn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)xn(e,r);else if(typeof r==`number`||typeof r==`bigint`)xn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=kn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Xt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Pt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}O=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):an(e,n,r)}return}O=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}gn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&vn(e,!!r,n,!0):vn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}bn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Tn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(O=!0),o=m;break;case`name`:m!==f&&(O=!0),a=m;break;case`checked`:m!==f&&(O=!0),u=m;break;case`defaultChecked`:m!==f&&(O=!0),d=m;break;case`value`:m!==f&&(O=!0),s=m;break;case`defaultValue`:m!==f&&(O=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}hn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(O=!0),p=o;break;case`defaultValue`:o!==l&&(O=!0),c=o;break;case`multiple`:o!==l&&(O=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?vn(e,!!n,n?[]:``,!1):vn(e,!!n,t,!0)):vn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(O=!0),p=a;break;case`defaultValue`:a!==o&&(O=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}yn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(O=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Tn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Nt]=r,n[Pt]=t,np(n,e,t),qt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Bt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:w({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),m(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),m(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){m(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Ut(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=C(n,a,S),t===null?t=!1:(m(t,!0,te,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=C(r,a,S),t===null?t=!1:(m(t,!0,ne,a,r),a=x,ee=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];m(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Ht(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Bt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===kn&&(e.onclick=null),Ht(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ht(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=E.d;E.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Wt(e);t!==null&&t.tag===5&&t.type===`form`?nc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=mn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),qt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+mn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+mn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+mn(n.imageSizes)+`"]`)):i+=`[href="`+mn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=w({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Vt]=!0,o.onload=o.onerror=function(){Jt(o)}),qt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+mn(r)+`"][href="`+mn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=w({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),qt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Kt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=w({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);qt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Kt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),qt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Kt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),qt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Ne.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Kt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Kt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Kt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+mn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return w({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Vt]){r.loading=1;return}}else t=e.createElement(`link`),t[Vt]=!0,t.onload=t.onerror=Jt.bind(null,t),np(t,`link`,n),qt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+mn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+mn(n.href)+`"]`);if(r)return t.instance=r,qt(r),r;var a=w({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),qt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,qt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),qt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,qt(a),a):(r=n,(a=vm.get(o))&&(r=w({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),qt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Bt]||a[Nt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,qt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),qt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ue,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=St(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=St(0),this.hiddenUpdates=St(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Hi(3,null,null,t),e.current=a,a.stateNode=e,t=Ra(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},go(a),e}function uh(e){return e?(e=Bi,e):Bi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=vo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=yo(e,r,t),n!==null&&(Pd(n,e,t),bo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Li(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Ot(t);var n=Li(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function vh(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Wt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=gt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-lt(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(K&6)&&(gd=Ze()+500,Df(0,!1))}}break;case 31:case 13:s=Li(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=jn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Ut(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Qe()){case $e:return 2;case et:return 8;case tt:case nt:return 32;case rt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Wt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Ut(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,jt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,jt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);An=r,n.target.dispatchEvent(r),An=null}else return t=Wt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Wt(n);a!==null&&(e.splice(t,3),t-=3,ec(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Pt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Pt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Ft]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=At();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{ot=Jh.inject(qh),st=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Cc,s=wc,c=Tc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Ft]=t.current,Wf(e),new Wh(t)}})),_=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=c(d(),1),y=_(),b=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,x=/^[\\/]{2}/;function ee(e,t){return t+e.replace(/\\/g,`/`)}var te=`popstate`;function ne(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function S(e={}){function t(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=se(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),ae(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:oe(t))}function r(e,t){w(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)}return ce(t,n,r,e)}function C(e,t){if(e===!1||e==null)throw Error(t)}function w(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function re(){return Math.random().toString(36).substring(2,10)}function ie(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function ae(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?se(t):t,state:n,key:t&&t.key||r||re(),mask:i}}function oe({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function se(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ce(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=ne(e)?e:ae(h.location,e,t);n&&n(r,e),l=u()+1;let d=ie(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=ne(e)?e:ae(h.location,e,t);n&&n(r,e),l=u();let i=ie(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return le(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(te,d),c=e,()=>{i.removeEventListener(te,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function le(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),C(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:oe(t);return i=i.replace(/ $/,`%20`),!n&&x.test(i)&&(i=r+i),new URL(i,r)}var ue=new URL(`http://localhost`);function de(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),ue)}catch{return ue}}function fe(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function pe(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function me(e){let t=e.replace(/[\t\n\r]/g,``),n=0;for(;t.charCodeAt(n)<=32;)n++;if(t=t.slice(n),!b.test(t))return;let r;try{r=new URL(e,ue)}catch{return}if(!pe(e,r))throw Error(`External navigation is not allowed`)}function he(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!fe(i,n),s=!fe(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!pe(e,i)||!fe(i,a)))throw Error(`External navigation is not allowed`)}function ge(e,t,n=`/`){return _e(e,t,n,!1)}function _e(e,t,n,r,i){let a=Pe((typeof t==`string`?se(t):t).pathname||`/`,n);if(a==null)return null;let o=i??ve(e),s=null,c=Ne(a);for(let e=0;s==null&&e<o.length;++e)s=ke(o[e],c,r);return s}function ve(e){let t=ye(e);return xe(t),t}function ye(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;C(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=He([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(C(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),ye(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:De(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=Me(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of be(e.path))a(e,t,!0,n)}),t}function be(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=be(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function xe(e){e.sort((e,t)=>e.score===t.score?Oe(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var Se=/^:[\w-]+$/,Ce=3,we=2,Te=1,T=10,E=-2,Ee=e=>e===`*`;function De(e,t){let n=e.split(`/`),r=n.length;return n.some(Ee)&&(r+=E),t&&(r+=we),n.filter(e=>!Ee(e)).reduce((e,t)=>e+(Se.test(t)?Ce:t===``?Te:T),r)}function Oe(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function ke(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?je(u,l,s.matcher,s.compiledParams):D(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=D({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:He([a,d.pathname]),pathnameBase:We(He([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=He([a,d.pathnameBase]))}return o}var Ae=12;function D(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let{path:n}=e,r=0;for(let e=n.indexOf(`?`);e!==-1;e=n.indexOf(`?`,e+1))if(++r>Ae)throw Error(`Path pattern ${JSON.stringify(n)} exceeds the limit of ${Ae} optional segments.`);let[i,a]=Me(n,e.caseSensitive,e.end);return je(e,t,i,a)}function je(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=Ue(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=Ue(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Me(e,t=!1,n=!0){w(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Ne(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return w(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Pe(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Fe(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?se(e):e,a;return n?(n=Ve(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?Ie(n.substring(1),`/`):Ie(n,t)):a=t,{pathname:a,search:Ge(r),hash:Ke(i)}}function Ie(e,t){let n=Ue(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Le(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Re(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function ze(e){let t=Re(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Be(e,t,n,r=!1){let i;typeof e==`string`?i=se(e):(i={...e},C(!i.pathname||!i.pathname.includes(`?`),Le(`?`,`pathname`,`search`,i)),C(!i.pathname||!i.pathname.includes(`#`),Le(`#`,`pathname`,`hash`,i)),C(!i.search||!i.search.includes(`#`),Le(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Fe(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Ve=e=>e.replace(/[\\/]{2,}/g,`/`),He=e=>Ve(e.join(`/`));function Ue(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var We=e=>Ue(e).replace(/^\/*/,`/`),Ge=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ke=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,qe=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Je(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Ye(e){return He(e.map(e=>e.route.path).filter(Boolean))||`/`}var Xe=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ze(e,t){let n=e;if(typeof n!=`string`||!b.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Xe)try{let e=new URL(window.location.href),r=x.test(n)?new URL(ee(n,e.protocol)):new URL(n),a=Pe(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{w(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Qe=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Qe);var $e=[`GET`,...Qe];new Set($e);var et=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function tt(e){try{return et.includes(new URL(e).protocol)}catch{return!1}}var nt=v.createContext(null);nt.displayName=`DataRouter`;var rt=v.createContext(null);rt.displayName=`DataRouterState`;var it=v.createContext(!1);function at(){return v.useContext(it)}var ot=v.createContext({isTransitioning:!1});ot.displayName=`ViewTransition`;var st=v.createContext(new Map);st.displayName=`Fetchers`;var ct=v.createContext(null);ct.displayName=`Await`;var lt=v.createContext(null);lt.displayName=`Navigation`;var ut=v.createContext(null);ut.displayName=`Location`;var dt=v.createContext({outlet:null,matches:[],isDataRoute:!1});dt.displayName=`Route`;var ft=v.createContext(null);ft.displayName=`RouteError`;var pt=`REACT_ROUTER_ERROR`,mt=`REDIRECT`,ht=`ROUTE_ERROR_RESPONSE`;function gt(e){if(e.startsWith(`${pt}:${mt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function _t(e){if(e.startsWith(`${pt}:${ht}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new qe(t.status,t.statusText,t.data)}catch{}}function vt(e,{relative:t}={}){C(yt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=v.useContext(lt),{hash:i,pathname:a,search:o}=Dt(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:He([n,a])),r.createHref({pathname:s,search:o,hash:i})}function yt(){return v.useContext(ut)!=null}function bt(){return C(yt(),`useLocation() may be used only in the context of a <Router> component.`),v.useContext(ut).location}var xt=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function St(e){v.useContext(lt).static||v.useLayoutEffect(e)}function Ct(){let{isDataRoute:e}=v.useContext(dt);return e?Wt():wt()}function wt(){C(yt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=v.useContext(nt),{basename:t,navigator:n}=v.useContext(lt),{matches:r}=v.useContext(dt),{pathname:i}=bt(),a=JSON.stringify(ze(r)),o=v.useRef(!1);return St(()=>{o.current=!0}),v.useCallback((r,s={})=>{if(w(o.current,xt),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Be(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:He([t,c.pathname])),he(typeof r==`string`?r:oe(r),n.createHref(c),de(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}var Tt=v.createContext(null);function Et(e){let t=v.useContext(dt).outlet;return v.useMemo(()=>t&&v.createElement(Tt.Provider,{value:e},t),[t,e])}function Dt(e,{relative:t}={}){let{matches:n}=v.useContext(dt),{pathname:r}=bt(),i=JSON.stringify(ze(n));return v.useMemo(()=>Be(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function Ot(e,t){return kt(e,t)}function kt(e,t,n){C(yt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=v.useContext(lt),{matches:i}=v.useContext(dt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Kt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=bt(),d;if(t){let e=typeof t==`string`?se(t):t;C(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):ge(e,{pathname:p});w(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),w(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=It(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:He([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:He([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?v.createElement(ut.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function At(){let e=Ut(),t=Je(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=v.createElement(v.Fragment,null,v.createElement(`p`,null,`💿 Hey developer 👋`),v.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,v.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,v.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),v.createElement(v.Fragment,null,v.createElement(`h2`,null,`Unexpected Application Error!`),v.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?v.createElement(`pre`,{style:i},n):null,o)}var jt=v.createElement(At,null),Mt=class extends v.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=_t(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:v.createElement(dt.Provider,{value:this.props.routeContext},v.createElement(ft.Provider,{value:e,children:this.props.component}));return this.context?v.createElement(Pt,{error:e},t):t}};Mt.contextType=it;var Nt=new WeakMap;function Pt({children:e,error:t}){let{basename:n,navigator:r}=v.useContext(lt);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=gt(t.digest);if(e){let i=Nt.get(t);if(i)throw i;let a=Ze(e.location,n),o=a.absoluteURL||a.to;if(he(e.location,o,de(r),`allow-explicit`),tt(o))throw Error(`Invalid redirect location`);if(Xe&&!Nt.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw Nt.set(t,n),n}}return v.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function Ft({routeContext:e,match:t,children:n}){let r=v.useContext(nt);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),v.createElement(dt.Provider,{value:e},n)}function It(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);C(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Ye(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||jt,o&&(s<0&&c===0?(Kt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?v.createElement(n.route.Component,null):n.route.element?n.route.element:e,v.createElement(Ft,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?v.createElement(Mt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Lt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Rt(e){let t=v.useContext(nt);return C(t,Lt(e)),t}function zt(e){let t=v.useContext(rt);return C(t,Lt(e)),t}function Bt(e){let t=v.useContext(dt);return C(t,Lt(e)),t}function Vt(e){let t=Bt(e),n=t.matches[t.matches.length-1];return C(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Ht(){return Vt(`useRouteId`)}function Ut(){let e=v.useContext(ft),t=zt(`useRouteError`),n=Vt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Wt(){let{router:e}=Rt(`useNavigate`),t=Vt(`useNavigate`),n=v.useRef(!1);return St(()=>{n.current=!0}),v.useCallback(async(r,i={})=>{w(n.current,xt),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Gt={};function Kt(e,t,n){!t&&!Gt[e]&&(Gt[e]=!0,w(!1,n))}v.memo(qt);function qt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return kt(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Jt(e){return Et(e.context)}function Yt(e){C(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Xt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){C(!yt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=v.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=se(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=v.useMemo(()=>{let e=Pe(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return w(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:v.createElement(lt.Provider,{value:c},v.createElement(ut.Provider,{children:t,value:h}))}function Zt({children:e,location:t}){return Ot(Qt(e),t)}v.Component;function Qt(e,t=[]){let n=[];return v.Children.forEach(e,(e,r)=>{if(!v.isValidElement(e))return;let i=[...t,r];if(e.type===v.Fragment){n.push.apply(n,Qt(e.props.children,i));return}C(e.type===Yt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),C(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Qt(e.props.children,i)),n.push(a)}),n}var $t=`get`,en=`application/x-www-form-urlencoded`;function tn(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function nn(e){return tn(e)&&e.tagName.toLowerCase()===`button`}function O(e){return tn(e)&&e.tagName.toLowerCase()===`form`}function rn(e){return tn(e)&&e.tagName.toLowerCase()===`input`}function an(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function on(e,t){return e.button===0&&(!t||t===`_self`)&&!an(e)}var sn=null;function cn(){if(sn===null)try{new FormData(document.createElement(`form`),0),sn=!1}catch{sn=!0}return sn}var ln=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function un(e){return e!=null&&!ln.has(e)?(w(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${en}"`),null):e}function dn(e,t){let n,r,i,a,o;if(O(e)){let o=e.getAttribute(`action`);r=o?Pe(o,t):null,n=e.getAttribute(`method`)||$t,i=un(e.getAttribute(`enctype`))||en,a=new FormData(e)}else if(nn(e)||rn(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Pe(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||$t,i=un(e.getAttribute(`formenctype`))||un(o.getAttribute(`enctype`))||en,a=new FormData(o,e),!cn()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(tn(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=$t,r=null,i=en,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function fn(e,t){if(e===!1||e==null)throw Error(t)}function pn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&Pe(i.pathname,t)===`/`?`${Ue(t)}/_root.${r}`:`${Ue(i.pathname)}.${r}`,i}async function mn(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function hn(e){return e!=null&&typeof e.page==`string`}function gn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function _n(e,t,n){return Sn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await mn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(gn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function vn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function yn(e,t,{includeHydrateFallback:n}={}){return bn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function bn(e){return[...new Set(e)]}function xn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function Sn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!hn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(xn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function Cn(){let e=v.useContext(nt);return fn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function wn(){let e=v.useContext(rt);return fn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var Tn=v.createContext(void 0);Tn.displayName=`FrameworkContext`;function En(){let e=v.useContext(Tn);return fn(e,`You must render this element inside a <HydratedRouter> element`),e}function Dn(e,t){let n=v.useContext(Tn),[r,i]=v.useState(!1),[a,o]=v.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=v.useRef(null);v.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),v.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:On(s,p),onBlur:On(c,m),onMouseEnter:On(l,p),onMouseLeave:On(u,m),onTouchStart:On(d,p)}]:[a,f,{}]:[!1,f,{}]}function On(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function kn({page:e,...t}){let n=at(),{nonce:r}=En(),{router:i}=Cn(),a=v.useMemo(()=>ge(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?v.createElement(jn,{page:e,matches:a,...t}):v.createElement(Mn,{page:e,matches:a,...t})):null}function An(e){let{manifest:t,routeModules:n}=En(),[r,i]=v.useState([]);return v.useEffect(()=>{let r=!1;return _n(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function jn({page:e,matches:t,...n}){let r=bt(),{future:i}=En(),{basename:a}=Cn(),o=v.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=pn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return v.createElement(v.Fragment,null,o.map(e=>v.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Mn({page:e,matches:t,...n}){let r=bt(),{future:i,manifest:a,routeModules:o}=En(),{basename:s}=Cn(),{loaderData:c,matches:l}=wn(),u=v.useMemo(()=>vn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=v.useMemo(()=>vn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=v.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=pn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=v.useMemo(()=>yn(d,a),[d,a]),m=An(d);return v.createElement(v.Fragment,null,f.map(e=>v.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>v.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>v.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Nn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}v.Component;var Pn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Pn&&(window.__reactRouterVersion=`7.18.7`)}catch{}function Fn({basename:e,children:t,useTransitions:n,window:r}){let i=v.useRef();i.current??=S({window:r,v5Compat:!0});let a=i.current,[o,s]=v.useState({action:a.action,location:a.location}),c=v.useCallback(e=>{n===!1?s(e):v.startTransition(()=>s(e))},[n]);return v.useLayoutEffect(()=>a.listen(c),[a,c]),v.createElement(Xt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var In=v.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=v.useContext(lt),y=typeof l==`string`&&b.test(l),x=Ze(l,h);l=x.to;let ee=vt(l,{relative:r}),te=bt(),ne=null;if(o){let e=Be(o,[],te.mask?te.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:He([h,e.pathname])),ne=g.createHref(e)}let[S,C,w]=Dn(n,p),re=Vn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_});function ie(t){e&&e(t),t.defaultPrevented||re(t)}let ae=!(x.isExternal||i),oe=(ae?ne:void 0)||x.absoluteURL||ee;me(oe);let se=v.createElement(`a`,{...p,...w,href:oe,onClick:ae?ie:e,ref:Nn(m,C),target:c,"data-discover":!y&&t===`render`?`true`:void 0});return S&&!y?v.createElement(v.Fragment,null,se,v.createElement(kn,{page:ee})):se});In.displayName=`Link`;var Ln=v.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=Dt(a,{relative:c.relative}),d=bt(),f=v.useContext(rt),{navigator:p,basename:m}=v.useContext(lt),h=f!=null&&Kn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=Pe(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=_===g||!r&&_.startsWith(g)&&_.charAt(b)===`/`,ee=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),te={isActive:x,isPending:ee,isTransitioning:h},ne=x?e:void 0,S;S=typeof n==`function`?n(te):[n,x?`active`:null,ee?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let C=typeof i==`function`?i(te):i;return v.createElement(In,{...c,"aria-current":ne,className:S,ref:l,style:C,to:a,viewTransition:o},typeof s==`function`?s(te):s)});Ln.displayName=`NavLink`;var Rn=v.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=$t,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=v.useContext(lt),g=Wn(),_=Gn(s,{relative:l}),y=o.toLowerCase()===`get`?`get`:`post`,x=typeof s==`string`&&b.test(s);return v.createElement(`form`,{ref:m,method:y,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?v.startTransition(()=>p()):p()},...p,"data-discover":!x&&e===`render`?`true`:void 0})});Rn.displayName=`Form`;function zn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Bn(e){let t=v.useContext(nt);return C(t,zn(e)),t}function Vn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=Ct(),d=bt(),f=Dt(e,{relative:o});return v.useCallback(p=>{if(on(p,t)){p.preventDefault();let t=n===void 0?oe(d)===oe(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?v.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Hn=0,Un=()=>`__${String(++Hn)}__`;function Wn(){let{router:e}=Bn(`useSubmit`),{basename:t}=v.useContext(lt),n=Ht(),r=e.fetch,i=e.navigate;return v.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=dn(e,t);if(a.navigate===!1){let e=a.fetcherKey||Un();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Gn(e,{relative:t}={}){let{basename:n}=v.useContext(lt),r=v.useContext(dt);C(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...Dt(e||`.`,{relative:t})},o=bt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:He([n,a.pathname]));let s=oe(a);return me(s),s}function Kn(e,{relative:t}={}){let n=v.useContext(ot);C(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Bn(`useViewTransitionState`),i=Dt(e,{relative:t});if(!n.isTransitioning)return!1;let a=Pe(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Pe(n.nextLocation.pathname,r)||n.nextLocation.pathname;return D(i.pathname,o)!=null||D(i.pathname,a)!=null}var qn=`/national/assets/logo-BUgu-cTJ.png`,Jn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),k=o(((e,t)=>{t.exports=Jn()}))();function Yn(){return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`style`,{children:`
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
      `}),(0,k.jsx)(`nav`,{className:`main-navbar`,children:(0,k.jsxs)(`div`,{className:`navbar-content`,children:[(0,k.jsx)(`div`,{className:`navbar-logo`,children:(0,k.jsx)(`img`,{src:qn,alt:`شعار الاتحاد`,loading:`eager`,decoding:`sync`,fetchPriority:`high`})}),(0,k.jsxs)(`div`,{className:`navbar-info`,children:[(0,k.jsx)(`h1`,{children:`الاتحاد الوطني للقيادات الشبابية`}),(0,k.jsx)(`p`,{children:`شباب.. قيادة.. مستقبل وطن`})]})]})})]})}function Xn(){return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`style`,{children:`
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
      `}),(0,k.jsx)(`footer`,{className:`main-footer`,children:(0,k.jsxs)(`div`,{className:`footer-container`,children:[(0,k.jsxs)(`div`,{className:`footer-content`,children:[(0,k.jsxs)(`div`,{className:`footer-brand`,children:[(0,k.jsx)(`img`,{src:qn,alt:`شعار الاتحاد`,className:`footer-logo`,loading:`eager`,decoding:`sync`}),(0,k.jsxs)(`div`,{className:`footer-brand-text`,children:[(0,k.jsx)(`h2`,{children:`معًا نحو مستقبل أفضل`}),(0,k.jsx)(`p`,{children:`الاتحاد الوطني للقيادات الشبابية`})]})]}),(0,k.jsxs)(`div`,{className:`footer-section`,children:[(0,k.jsx)(`h3`,{children:`عن المنصة`}),(0,k.jsx)(`p`,{children:`منصة لإنشاء وتصميم ومشاركة الدعوات الرسمية.`})]}),(0,k.jsxs)(`div`,{className:`footer-section`,children:[(0,k.jsx)(`h3`,{children:`رسالتنا`}),(0,k.jsx)(`p`,{children:`دعم الشباب وتشجيع المبادرات والمشاركة المجتمعية.`})]})]}),(0,k.jsx)(`div`,{className:`footer-bottom`,children:(0,k.jsx)(`p`,{children:`© 2026 جميع الحقوق محفوظة`})})]})})]})}var Zn=[{id:1,title:`اليوم العالمي للأشخاص ذوي الإعاقة`,description:`نحو مجتمع شامل يضمن تكافؤ الفرص ويدعم قدرات الجميع دون تمييز.`,date:`3-12-2026`,image:`/national/assets/Disability3-YlwG9UJm.jpeg`,path:`/disability`},{id:2,title:`اليوم العالمي للتطوع`,description:`التطوع رسالة عطاء تصنع أثرًا إيجابيًا وتسهم في بناء المجتمع.`,date:`5-12-2026`,image:`/national/assets/Volunteer2-Cvdjz5wV.jpeg`,path:`/volunteer`},{id:3,title:`اليوم العالمي لمكافحة الفساد`,description:`النزاهة والشفافية أساس بناء الأوطان ومسؤولية الجميع.`,date:`9-12-2026`,image:`/national/assets/Corruption2-DdWFT8CT.jpeg`,path:`/corruption`},{id:4,title:`اليوم العالمي لحقوق الإنسان`,description:`حقوق الإنسان أساس الكرامة والحرية والمساواة، وحق أصيل لكل إنسان دون تمييز.`,date:`10-12-2026`,image:`/national/assets/HumanRights2-C2x6U5wr.jpeg`,path:`/humanrights`},{id:5,title:`المحاضرات واللقاءات التثقيفية`,description:`مساحة للمعرفة وتبادل الخبرات وتنمية الوعي والمهارات.`,date:`2026`,image:`/national/assets/lecture2-D-MBXq8-.jpeg`,path:`/lecture`}],Qn=()=>(0,k.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,k.jsx)(`rect`,{x:`3`,y:`5`,width:`18`,height:`16`,rx:`2`}),(0,k.jsx)(`path`,{d:`M16 3v4M8 3v4M3 10h18`})]}),$n=()=>(0,k.jsx)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,k.jsx)(`path`,{d:`M7 17 17 7M7 7h10v10`})}),er=()=>(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`section`,{className:`hero-section`,dir:`rtl`,children:[(0,k.jsxs)(`div`,{className:`hero-decorations`,"aria-hidden":`true`,children:[(0,k.jsxs)(`div`,{className:`luxury-top`,children:[(0,k.jsx)(`div`,{className:`top-gold-wave`,children:(0,k.jsxs)(`svg`,{viewBox:`0 0 1440 230`,preserveAspectRatio:`none`,xmlns:`http://www.w3.org/2000/svg`,children:[(0,k.jsxs)(`defs`,{children:[(0,k.jsxs)(`linearGradient`,{id:`topGoldGradient`,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[(0,k.jsx)(`stop`,{offset:`0%`,stopColor:`#8e672e`}),(0,k.jsx)(`stop`,{offset:`35%`,stopColor:`#e5c789`}),(0,k.jsx)(`stop`,{offset:`60%`,stopColor:`#b58a46`}),(0,k.jsx)(`stop`,{offset:`100%`,stopColor:`#f0dba9`})]}),(0,k.jsxs)(`linearGradient`,{id:`topSoftGold`,x1:`0`,y1:`0`,x2:`1`,y2:`0`,children:[(0,k.jsx)(`stop`,{offset:`0%`,stopColor:`#c49a53`,stopOpacity:`0`}),(0,k.jsx)(`stop`,{offset:`50%`,stopColor:`#c49a53`,stopOpacity:`.7`}),(0,k.jsx)(`stop`,{offset:`100%`,stopColor:`#c49a53`,stopOpacity:`0`})]})]}),(0,k.jsx)(`path`,{d:`M0 0 H1440 V24 C1210 15 1120 105 900 88 C650 68 600 155 370 135 C190 120 115 165 0 190 Z`,fill:`url(#topGoldGradient)`,opacity:`.10`}),(0,k.jsx)(`path`,{d:`M0 190 C190 120 250 100 430 120 C650 145 730 55 930 75 C1150 98 1260 20 1440 35`,fill:`none`,stroke:`url(#topGoldGradient)`,strokeWidth:`2`}),(0,k.jsx)(`path`,{d:`M0 205 C180 140 260 122 430 140 C650 165 740 80 930 96 C1150 118 1270 45 1440 58`,fill:`none`,stroke:`url(#topSoftGold)`,strokeWidth:`1.2`}),(0,k.jsx)(`path`,{d:`M0 218 C190 155 280 140 445 158 C660 180 760 105 945 115 C1150 130 1290 70 1440 78`,fill:`none`,stroke:`#c49a53`,strokeWidth:`.7`,opacity:`.45`})]})}),(0,k.jsxs)(`div`,{className:`top-ornament ornament-right`,children:[(0,k.jsx)(`span`,{}),(0,k.jsx)(`span`,{}),(0,k.jsx)(`span`,{})]}),(0,k.jsxs)(`div`,{className:`top-ornament ornament-left`,children:[(0,k.jsx)(`span`,{}),(0,k.jsx)(`span`,{}),(0,k.jsx)(`span`,{})]}),(0,k.jsx)(`div`,{className:`top-gold-glow`})]}),(0,k.jsxs)(`div`,{className:`luxury-bottom`,children:[(0,k.jsx)(`div`,{className:`bottom-gold-wave`,children:(0,k.jsxs)(`svg`,{viewBox:`0 0 1440 200`,preserveAspectRatio:`none`,xmlns:`http://www.w3.org/2000/svg`,children:[(0,k.jsx)(`defs`,{children:(0,k.jsxs)(`linearGradient`,{id:`bottomGoldGradient`,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[(0,k.jsx)(`stop`,{offset:`0%`,stopColor:`#b58a46`}),(0,k.jsx)(`stop`,{offset:`45%`,stopColor:`#ead09a`}),(0,k.jsx)(`stop`,{offset:`100%`,stopColor:`#8e672e`})]})}),(0,k.jsx)(`path`,{d:`M0 200 V165 C180 150 280 65 480 90 C690 120 770 45 980 65 C1190 85 1290 20 1440 0 V200 Z`,fill:`url(#bottomGoldGradient)`,opacity:`.09`}),(0,k.jsx)(`path`,{d:`M0 165 C180 150 280 65 480 90 C690 120 770 45 980 65 C1190 85 1290 20 1440 0`,fill:`none`,stroke:`url(#bottomGoldGradient)`,strokeWidth:`2`}),(0,k.jsx)(`path`,{d:`M0 180 C190 165 290 85 480 110 C690 140 780 65 980 85 C1190 105 1300 40 1440 20`,fill:`none`,stroke:`#c49a53`,strokeWidth:`1`,opacity:`.65`}),(0,k.jsx)(`path`,{d:`M0 195 C190 180 300 105 490 130 C700 158 790 85 990 105 C1200 122 1310 60 1440 42`,fill:`none`,stroke:`#c49a53`,strokeWidth:`.7`,opacity:`.4`})]})}),(0,k.jsxs)(`div`,{className:`bottom-ornament`,children:[(0,k.jsx)(`span`,{}),(0,k.jsx)(`span`,{}),(0,k.jsx)(`span`,{})]}),(0,k.jsx)(`div`,{className:`bottom-gold-glow`})]})]}),(0,k.jsxs)(`div`,{className:`hero-container`,children:[(0,k.jsxs)(`div`,{className:`hero-heading`,children:[(0,k.jsx)(`h1`,{children:`منصتك لإنشاء الدعوات الرسمية`}),(0,k.jsx)(`p`,{className:`main-description`,children:`أنشئ دعوتك بسهولة، وحمّلها وشاركها`})]}),(0,k.jsx)(`div`,{className:`events-grid`,children:Zn.map(e=>(0,k.jsxs)(`article`,{className:`event-card`,children:[(0,k.jsx)(`img`,{className:`event-image`,src:e.image,alt:e.title,loading:`eager`,decoding:`sync`,fetchPriority:`high`}),(0,k.jsx)(`div`,{className:`event-overlay`}),(0,k.jsxs)(`div`,{className:`event-content`,children:[(0,k.jsx)(`h2`,{children:e.title}),(0,k.jsx)(`p`,{className:`event-description`,children:e.description}),(0,k.jsxs)(`div`,{className:`event-footer`,children:[(0,k.jsxs)(`div`,{className:`event-date`,children:[(0,k.jsx)(Qn,{}),(0,k.jsx)(`span`,{children:e.date})]}),(0,k.jsxs)(In,{to:e.path,className:`event-button`,children:[`إنشاء دعوة`,(0,k.jsx)($n,{})]})]})]})]},e.id))})]})]}),(0,k.jsx)(`style`,{children:`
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
      `})]});function tr(){return(0,k.jsx)(k.Fragment,{children:(0,k.jsx)(er,{})})}var nr=`modulepreload`,rr=function(e){return`/national/`+e},ir={},ar=function(e){return e.pathname.endsWith(`.css`)},or=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},sr=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=rr(t,n);let r=s(t),i=ar(r);return or(ir,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:nr,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},cr=Object.create,lr=Object.defineProperty,ur=Object.getOwnPropertyDescriptor,dr=Object.getOwnPropertyNames,fr=Object.getPrototypeOf,pr=Object.prototype.hasOwnProperty,mr=(e,t)=>function(){return t||(0,e[dr(e)[0]])((t={exports:{}}).exports,t),t.exports},hr=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of dr(t))!pr.call(e,i)&&i!==n&&lr(e,i,{get:()=>t[i],enumerable:!(r=ur(t,i))||r.enumerable});return e},gr=(e,t,n)=>(n=e==null?{}:cr(fr(e)),hr(t||!e||!e.__esModule?lr(n,`default`,{value:e,enumerable:!0}):n,e)),_r=mr({"../../node_modules/.pnpm/iota-array@1.0.0/node_modules/iota-array/iota.js"(e,t){function n(e){for(var t=Array(e),n=0;n<e;++n)t[n]=n;return t}t.exports=n}}),vr=mr({"../../node_modules/.pnpm/is-buffer@1.1.6/node_modules/is-buffer/index.js"(e,t){t.exports=function(e){return e!=null&&(n(e)||r(e)||!!e._isBuffer)};function n(e){return!!e.constructor&&typeof e.constructor.isBuffer==`function`&&e.constructor.isBuffer(e)}function r(e){return typeof e.readFloatLE==`function`&&typeof e.slice==`function`&&n(e.slice(0,0))}}}),yr=mr({"../../node_modules/.pnpm/ndarray@1.0.19/node_modules/ndarray/ndarray.js"(e,t){var n=_r(),r=vr(),i=typeof Float64Array<`u`;function a(e,t){return e[0]-t[0]}function o(){for(var e=this.stride,t=Array(e.length),n=0;n<t.length;++n)t[n]=[Math.abs(e[n]),n];t.sort(a);var r=Array(t.length);for(n=0;n<r.length;++n)r[n]=t[n][1];return r}function s(e,t){var r=[`View`,t,`d`,e].join(``);t<0&&(r=`View_Nil`+e);var i=e===`generic`;if(t===-1){var a=`function `+r+`(a){this.data=a;};var proto=`+r+`.prototype;proto.dtype='`+e+`';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new `+r+`(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_`+r+`(a){return new `+r+`(a);}`,s=Function(a);return s()}if(t===0){var a=`function `+r+`(a,d) {this.data = a;this.offset = d};var proto=`+r+`.prototype;proto.dtype='`+e+`';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function `+r+`_copy() {return new `+r+`(this.data,this.offset)};proto.pick=function `+r+`_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function `+r+`_get(){return `+(i?`this.data.get(this.offset)`:`this.data[this.offset]`)+`};proto.set=function `+r+`_set(v){return `+(i?`this.data.set(this.offset,v)`:`this.data[this.offset]=v`)+`};return function construct_`+r+`(a,b,c,d){return new `+r+`(a,d)}`,s=Function(`TrivialArray`,a);return s(l[e][0])}var a=[`'use strict'`],c=n(t),u=c.map(function(e){return`i`+e}),d=`this.offset+`+c.map(function(e){return`this.stride[`+e+`]*i`+e}).join(`+`),f=c.map(function(e){return`b`+e}).join(`,`),p=c.map(function(e){return`c`+e}).join(`,`);a.push(`function `+r+`(a,`+f+`,`+p+`,d){this.data=a`,`this.shape=[`+f+`]`,`this.stride=[`+p+`]`,`this.offset=d|0}`,`var proto=`+r+`.prototype`,`proto.dtype='`+e+`'`,`proto.dimension=`+t),a.push(`Object.defineProperty(proto,'size',{get:function `+r+`_size(){return `+c.map(function(e){return`this.shape[`+e+`]`}).join(`*`),`}})`),t===1?a.push(`proto.order=[0]`):(a.push(`Object.defineProperty(proto,'order',{get:`),t<4?(a.push(`function `+r+`_order(){`),t===2?a.push(`return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})`):t===3&&a.push(`var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})`)):a.push(`ORDER})`)),a.push(`proto.set=function `+r+`_set(`+u.join(`,`)+`,v){`),i?a.push(`return this.data.set(`+d+`,v)}`):a.push(`return this.data[`+d+`]=v}`),a.push(`proto.get=function `+r+`_get(`+u.join(`,`)+`){`),i?a.push(`return this.data.get(`+d+`)}`):a.push(`return this.data[`+d+`]}`),a.push(`proto.index=function `+r+`_index(`,u.join(),`){return `+d+`}`),a.push(`proto.hi=function `+r+`_hi(`+u.join(`,`)+`){return new `+r+`(this.data,`+c.map(function(e){return[`(typeof i`,e,`!=='number'||i`,e,`<0)?this.shape[`,e,`]:i`,e,`|0`].join(``)}).join(`,`)+`,`+c.map(function(e){return`this.stride[`+e+`]`}).join(`,`)+`,this.offset)}`);var m=c.map(function(e){return`a`+e+`=this.shape[`+e+`]`}),h=c.map(function(e){return`c`+e+`=this.stride[`+e+`]`});a.push(`proto.lo=function `+r+`_lo(`+u.join(`,`)+`){var b=this.offset,d=0,`+m.join(`,`)+`,`+h.join(`,`));for(var g=0;g<t;++g)a.push(`if(typeof i`+g+`==='number'&&i`+g+`>=0){d=i`+g+`|0;b+=c`+g+`*d;a`+g+`-=d}`);a.push(`return new `+r+`(this.data,`+c.map(function(e){return`a`+e}).join(`,`)+`,`+c.map(function(e){return`c`+e}).join(`,`)+`,b)}`),a.push(`proto.step=function `+r+`_step(`+u.join(`,`)+`){var `+c.map(function(e){return`a`+e+`=this.shape[`+e+`]`}).join(`,`)+`,`+c.map(function(e){return`b`+e+`=this.stride[`+e+`]`}).join(`,`)+`,c=this.offset,d=0,ceil=Math.ceil`);for(var g=0;g<t;++g)a.push(`if(typeof i`+g+`==='number'){d=i`+g+`|0;if(d<0){c+=b`+g+`*(a`+g+`-1);a`+g+`=ceil(-a`+g+`/d)}else{a`+g+`=ceil(a`+g+`/d)}b`+g+`*=d}`);a.push(`return new `+r+`(this.data,`+c.map(function(e){return`a`+e}).join(`,`)+`,`+c.map(function(e){return`b`+e}).join(`,`)+`,c)}`);for(var _=Array(t),v=Array(t),g=0;g<t;++g)_[g]=`a[i`+g+`]`,v[g]=`b[i`+g+`]`;a.push(`proto.transpose=function `+r+`_transpose(`+u+`){`+u.map(function(e,t){return e+`=(`+e+`===undefined?`+t+`:`+e+`|0)`}).join(`;`),`var a=this.shape,b=this.stride;return new `+r+`(this.data,`+_.join(`,`)+`,`+v.join(`,`)+`,this.offset)}`),a.push(`proto.pick=function `+r+`_pick(`+u+`){var a=[],b=[],c=this.offset`);for(var g=0;g<t;++g)a.push(`if(typeof i`+g+`==='number'&&i`+g+`>=0){c=(c+this.stride[`+g+`]*i`+g+`)|0}else{a.push(this.shape[`+g+`]);b.push(this.stride[`+g+`])}`);a.push(`var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}`),a.push(`return function construct_`+r+`(data,shape,stride,offset){return new `+r+`(data,`+c.map(function(e){return`shape[`+e+`]`}).join(`,`)+`,`+c.map(function(e){return`stride[`+e+`]`}).join(`,`)+`,offset)}`);var s=Function(`CTOR_LIST`,`ORDER`,a.join(`
`));return s(l[e],o)}function c(e){if(r(e))return`buffer`;if(i)switch(Object.prototype.toString.call(e)){case`[object Float64Array]`:return`float64`;case`[object Float32Array]`:return`float32`;case`[object Int8Array]`:return`int8`;case`[object Int16Array]`:return`int16`;case`[object Int32Array]`:return`int32`;case`[object Uint8Array]`:return`uint8`;case`[object Uint16Array]`:return`uint16`;case`[object Uint32Array]`:return`uint32`;case`[object Uint8ClampedArray]`:return`uint8_clamped`;case`[object BigInt64Array]`:return`bigint64`;case`[object BigUint64Array]`:return`biguint64`}return Array.isArray(e)?`array`:`generic`}var l={float32:[],float64:[],int8:[],int16:[],int32:[],uint8:[],uint16:[],uint32:[],array:[],uint8_clamped:[],bigint64:[],biguint64:[],buffer:[],generic:[]};function u(e,t,n,r){if(e===void 0){var i=l.array[0];return i([])}typeof e==`number`&&(e=[e]),t===void 0&&(t=[e.length]);var a=t.length;if(n===void 0){n=Array(a);for(var o=a-1,u=1;o>=0;--o)n[o]=u,u*=t[o]}if(r===void 0){r=0;for(var o=0;o<a;++o)n[o]<0&&(r-=(t[o]-1)*n[o])}for(var d=c(e),f=l[d];f.length<=a+1;)f.push(s(d,f.length-1));var i=f[a+1];return i(e,t,n,r)}t.exports=u}}),br=typeof global==`object`&&global&&global.Object===Object&&global,xr=typeof self==`object`&&self&&self.Object===Object&&self,Sr=br||xr||Function(`return this`)(),Cr=Sr.Symbol,wr=Object.prototype,Tr=wr.hasOwnProperty,Er=wr.toString,Dr=Cr?Cr.toStringTag:void 0;function Or(e){var t=Tr.call(e,Dr),n=e[Dr];try{e[Dr]=void 0;var r=!0}catch{}var i=Er.call(e);return r&&(t?e[Dr]=n:delete e[Dr]),i}var kr=Or,Ar=Object.prototype.toString;function jr(e){return Ar.call(e)}var Mr=jr,Nr=`[object Null]`,Pr=`[object Undefined]`,Fr=Cr?Cr.toStringTag:void 0;function Ir(e){return e==null?e===void 0?Pr:Nr:Fr&&Fr in Object(e)?kr(e):Mr(e)}var Lr=Ir;function Rr(e){var t=typeof e;return e!=null&&(t==`object`||t==`function`)}var zr=Rr,Br=`[object AsyncFunction]`,Vr=`[object Function]`,Hr=`[object GeneratorFunction]`,Ur=`[object Proxy]`;function Wr(e){if(!zr(e))return!1;var t=Lr(e);return t==Vr||t==Hr||t==Br||t==Ur}var Gr=Wr,Kr=Sr[`__core-js_shared__`],qr=function(){var e=/[^.]+$/.exec(Kr&&Kr.keys&&Kr.keys.IE_PROTO||``);return e?`Symbol(src)_1.`+e:``}();function Jr(e){return!!qr&&qr in e}var Yr=Jr,Xr=Function.prototype.toString;function Zr(e){if(e!=null){try{return Xr.call(e)}catch{}try{return e+``}catch{}}return``}var Qr=Zr,$r=/[\\^$.*+?()[\]{}|]/g,ei=/^\[object .+?Constructor\]$/,ti=Function.prototype,ni=Object.prototype,ri=ti.toString,ii=ni.hasOwnProperty,ai=RegExp(`^`+ri.call(ii).replace($r,`\\$&`).replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,`$1.*?`)+`$`);function oi(e){return!zr(e)||Yr(e)?!1:(Gr(e)?ai:ei).test(Qr(e))}var si=oi;function ci(e,t){return e?.[t]}var li=ci;function ui(e,t){var n=li(e,t);return si(n)?n:void 0}var di=ui,fi=di(Object,`create`);function pi(){this.__data__=fi?fi(null):{},this.size=0}var mi=pi;function hi(e){var t=this.has(e)&&delete this.__data__[e];return this.size-=+!!t,t}var gi=hi,_i=`__lodash_hash_undefined__`,vi=Object.prototype.hasOwnProperty;function yi(e){var t=this.__data__;if(fi){var n=t[e];return n===_i?void 0:n}return vi.call(t,e)?t[e]:void 0}var bi=yi,xi=Object.prototype.hasOwnProperty;function Si(e){var t=this.__data__;return fi?t[e]!==void 0:xi.call(t,e)}var Ci=Si,wi=`__lodash_hash_undefined__`;function Ti(e,t){var n=this.__data__;return this.size+=+!this.has(e),n[e]=fi&&t===void 0?wi:t,this}var Ei=Ti;function Di(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}Di.prototype.clear=mi,Di.prototype.delete=gi,Di.prototype.get=bi,Di.prototype.has=Ci,Di.prototype.set=Ei;var Oi=Di;function ki(){this.__data__=[],this.size=0}var Ai=ki;function ji(e,t){return e===t||e!==e&&t!==t}var Mi=ji;function Ni(e,t){for(var n=e.length;n--;)if(Mi(e[n][0],t))return n;return-1}var Pi=Ni,Fi=Array.prototype.splice;function Ii(e){var t=this.__data__,n=Pi(t,e);return n<0?!1:(n==t.length-1?t.pop():Fi.call(t,n,1),--this.size,!0)}var Li=Ii;function Ri(e){var t=this.__data__,n=Pi(t,e);return n<0?void 0:t[n][1]}var zi=Ri;function Bi(e){return Pi(this.__data__,e)>-1}var Vi=Bi;function Hi(e,t){var n=this.__data__,r=Pi(n,e);return r<0?(++this.size,n.push([e,t])):n[r][1]=t,this}var Ui=Hi;function Wi(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}Wi.prototype.clear=Ai,Wi.prototype.delete=Li,Wi.prototype.get=zi,Wi.prototype.has=Vi,Wi.prototype.set=Ui;var Gi=Wi,Ki=di(Sr,`Map`);function qi(){this.size=0,this.__data__={hash:new Oi,map:new(Ki||Gi),string:new Oi}}var Ji=qi;function Yi(e){var t=typeof e;return t==`string`||t==`number`||t==`symbol`||t==`boolean`?e!==`__proto__`:e===null}var Xi=Yi;function Zi(e,t){var n=e.__data__;return Xi(t)?n[typeof t==`string`?`string`:`hash`]:n.map}var Qi=Zi;function $i(e){var t=Qi(this,e).delete(e);return this.size-=+!!t,t}var ea=$i;function ta(e){return Qi(this,e).get(e)}var na=ta;function ra(e){return Qi(this,e).has(e)}var ia=ra;function aa(e,t){var n=Qi(this,e),r=n.size;return n.set(e,t),this.size+=n.size==r?0:1,this}var oa=aa;function sa(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}sa.prototype.clear=Ji,sa.prototype.delete=ea,sa.prototype.get=na,sa.prototype.has=ia,sa.prototype.set=oa;var ca=sa,la=`Expected a function`;function ua(e,t){if(typeof e!=`function`||t!=null&&typeof t!=`function`)throw TypeError(la);var n=function(){var r=arguments,i=t?t.apply(this,r):r[0],a=n.cache;if(a.has(i))return a.get(i);var o=e.apply(this,r);return n.cache=a.set(i,o)||a,o};return n.cache=new(ua.Cache||ca),n}ua.Cache=ca;var da=ua,fa=gr(yr()),pa=class e{constructor(e,t){this.type=`application/octet-stream`,this.params={},this.type=e,this.params=t}toString(){let e=[];for(let t in this.params){let n=this.params[t];e.push(`${t}=${n}`)}return[this.type,...e].join(`;`)}static create(t,n){return new e(t,n)}isIdentical(e){return this.type===e.type&&this.params===e.params}isEqual(e){return this.type===e.type}static fromString(t){let[n,...r]=t.split(`;`),i={};for(let e of r){let[t,n]=e.split(`=`);i[t.trim()]=n.trim()}return new e(n,i)}},A=gr(yr());async function j(e){let t=pa.fromString(e.type);switch(t.type){case`image/x-alpha8`:{let n=parseInt(t.params.width),r=parseInt(t.params.height);return(0,A.default)(new Uint8Array(await e.arrayBuffer()),[r,n,1])}case`image/x-rgba8`:{let n=parseInt(t.params.width),r=parseInt(t.params.height);return(0,A.default)(new Uint8Array(await e.arrayBuffer()),[r,n,4])}case`application/octet-stream`:case`image/png`:case`image/jpeg`:case`image/jpg`:case`image/webp`:{let t=_a(await createImageBitmap(e));return(0,A.default)(new Uint8Array(t.data),[t.height,t.width,4])}default:throw Error(`Invalid format: ${t.type} with params: ${t.params}`)}}async function ma(e,t=.8,n=`image/png`){let[r,i,a]=e.shape;switch(n){case`image/x-alpha8`:case`image/x-rgba8`:{let t=pa.create(n,{width:i.toString(),height:r.toString()});return new Blob([e.data],{type:t.toString()})}case`image/png`:case`image/jpeg`:case`image/webp`:{let a=new ImageData(new Uint8ClampedArray(e.data),i,r);var o=Ca(a.width,a.height);return o.getContext(`2d`).putImageData(a,0,0),o.convertToBlob({quality:t,type:n})}default:throw Error(`Invalid format: ${n}`)}}function ha(e){return RegExp(`^(?:[a-z+]+:)?//`,`i`).test(e)}function ga(e,t){return ha(e)?e:new URL(e,t).href}function _a(e){var t=Ca(e.width,e.height),n=t.getContext(`2d`);return n.drawImage(e,0,0),n.getImageData(0,0,t.width,t.height)}function va(e){if(typeof Uint8Array<`u`)return new Uint8Array(e);if(typeof Uint8ClampedArray<`u`)return new Uint8ClampedArray(e);if(typeof Uint16Array<`u`)return new Uint16Array(e);if(typeof Uint32Array<`u`)return new Uint32Array(e);if(typeof Float32Array<`u`)return new Float32Array(e);if(typeof Float64Array<`u`)return new Float64Array(e);throw Error(`TypedArray not supported`)}function ya(e,t,n,r=!1){let[i,a,o]=e.shape,s=a/t,c=i/n;r&&(s=c=Math.max(s,c)>1?Math.max(s,c):Math.min(s,c));let l=(0,fa.default)(va(o*t*n),[n,t,o]);for(let r=0;r<n;r++)for(let n=0;n<t;n++){let t=n*s,u=r*c,d=Math.max(Math.floor(t),0),f=Math.min(Math.ceil(t),a-1),p=Math.max(Math.floor(u),0),m=Math.min(Math.ceil(u),i-1),h=t-d,g=u-p;for(let t=0;t<o;t++){let i=e.get(p,d,t),a=e.get(p,f,t),o=e.get(m,d,t),s=e.get(m,f,t),c=(1-h)*(1-g)*i+h*(1-g)*a+(1-h)*g*o+h*g*s;l.set(r,n,t,c)}}return l}function ba(e,t=[128,128,128],n=[256,256,256]){var r=e.data;let[i,a,o]=e.shape,s=i*a,c=new Float32Array(3*s);for(let e=0,i=0;e<r.length;e+=4,i+=1)c[i]=(r[e]-t[0])/n[0],c[i+s]=(r[e+1]-t[1])/n[1],c[i+s+s]=(r[e+2]-t[2])/n[2];return(0,fa.default)(c,[1,3,i,a])}async function xa(e,t){return typeof e==`string`&&(e=ga(e,t.publicPath),e=new URL(e)),e instanceof URL&&(e=await(await fetch(e,{})).blob()),(e instanceof ArrayBuffer||ArrayBuffer.isView(e))&&(e=new Blob([e])),e instanceof Blob&&(e=await j(e)),e}function Sa(e){let t=new Uint8Array(e.data.length);for(let n=0;n<e.data.length;n++)t[n]=e.data[n]*255;return(0,fa.default)(t,e.shape)}function Ca(e,t){let n;if(n=typeof OffscreenCanvas<`u`?new OffscreenCanvas(e,t):document.createElement(`canvas`),!n)throw Error(`Canvas nor OffscreenCanvas are available in the current context.`);return n}var wa=gr(yr()),Ta=async()=>navigator.gpu!==void 0&&await navigator.gpu.requestAdapter()!==null,Ea=()=>navigator.hardwareConcurrency??4;async function Da(e,t){return URL.createObjectURL(await Oa(e,t))}async function Oa(e,t){let n=new URL(`resources.json`,t.publicPath),r=await fetch(n);if(!r.ok)throw Error(`Resource metadata not found. Ensure that the config.publicPath is configured correctly.`);let i=(await r.json())[e];if(!i)throw Error(`Resource ${e} not found. Ensure that the config.publicPath is configured correctly.`);let a=i.chunks,o=0,s=a.map(async n=>{let r=n.offsets[1]-n.offsets[0],a=t.publicPath?new URL(n.name,t.publicPath).toString():n.name,s=await(await fetch(a,t.fetchArgs)).blob();if(r!==s.size)throw Error(`Failed to fetch ${e} with size ${r} but got ${s.size}`);return t.progress&&(o+=r,t.progress(`fetch:${e}`,o,i.size)),s}),c=await Promise.all(s),l=new Blob(c,{type:i.mime});if(l.size!==i.size)throw Error(`Failed to fetch ${e} with size ${i.size} but got ${l.size}`);return l}var ka=null,Aa=async e=>(ka===null&&(ka=e?(await sr(async()=>{let{default:e}=await import(`./ort.webgpu.bundle.min-C12Mghmm.js`);return{default:e}},[])).default:(await sr(async()=>{let{default:e}=await import(`./ort.bundle.min-DMu6nKTW.js`);return{default:e}},[])).default),ka);async function ja(e,t){let n=t.device===`gpu`&&await Ta(),r=n&&t.proxyToWorker,i=[n?`webgpu`:`wasm`],a=await Aa(n);t.debug&&(console.debug(`	Using WebGPU:`,n),console.debug(`	Proxy to Worker:`,r),a.env.debug=!0,a.env.logLevel=`verbose`),a.env.wasm.numThreads=Ea(),a.env.wasm.proxy=r;let o=n?`/onnxruntime-web/ort-wasm-simd-threaded.jsep`:`/onnxruntime-web/ort-wasm-simd-threaded`,s=await Da(`${o}.wasm`,t),c=await Da(`${o}.mjs`,t);a.env.wasm.wasmPaths={mjs:c,wasm:s},t.debug&&console.debug(`ort.env.wasm:`,a.env.wasm);let l={executionProviders:i,graphOptimizationLevel:`all`,executionMode:`parallel`,enableCpuMemArena:!0};return await a.InferenceSession.create(e,l).catch(e=>{throw Error(`Failed to create session: "${e}". Please check if the publicPath is set correctly.`)})}async function Ma(e,t,n,r){let i=await Aa(r.device===`gpu`&&await Ta()),a={};for(let[e,n]of t)a[e]=new i.Tensor(`float32`,new Float32Array(n.data),n.shape);let o=await e.run(a,{}),s=[];for(let e of n){let t=o[e],n=t.dims,r=t.data,i=(0,wa.default)(r,n);s.push(i)}return s}var M;(function(e){e.assertEqual=e=>e;function t(e){}e.assertIs=t;function n(e){throw Error()}e.assertNever=n,e.arrayToEnum=e=>{let t={};for(let n of e)t[n]=n;return t},e.getValidEnumValues=t=>{let n=e.objectKeys(t).filter(e=>typeof t[t[e]]!=`number`),r={};for(let e of n)r[e]=t[e];return e.objectValues(r)},e.objectValues=t=>e.objectKeys(t).map(function(e){return t[e]}),e.objectKeys=typeof Object.keys==`function`?e=>Object.keys(e):e=>{let t=[];for(let n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.push(n);return t},e.find=(e,t)=>{for(let n of e)if(t(n))return n},e.isInteger=typeof Number.isInteger==`function`?e=>Number.isInteger(e):e=>typeof e==`number`&&isFinite(e)&&Math.floor(e)===e;function r(e,t=` | `){return e.map(e=>typeof e==`string`?`'${e}'`:e).join(t)}e.joinValues=r,e.jsonStringifyReplacer=(e,t)=>typeof t==`bigint`?t.toString():t})(M||={});var Na;(function(e){e.mergeShapes=(e,t)=>({...e,...t})})(Na||={});var N=M.arrayToEnum([`string`,`nan`,`number`,`integer`,`float`,`boolean`,`date`,`bigint`,`symbol`,`function`,`undefined`,`null`,`array`,`object`,`unknown`,`promise`,`void`,`never`,`map`,`set`]),Pa=e=>{switch(typeof e){case`undefined`:return N.undefined;case`string`:return N.string;case`number`:return isNaN(e)?N.nan:N.number;case`boolean`:return N.boolean;case`function`:return N.function;case`bigint`:return N.bigint;case`symbol`:return N.symbol;case`object`:return Array.isArray(e)?N.array:e===null?N.null:e.then&&typeof e.then==`function`&&e.catch&&typeof e.catch==`function`?N.promise:typeof Map<`u`&&e instanceof Map?N.map:typeof Set<`u`&&e instanceof Set?N.set:typeof Date<`u`&&e instanceof Date?N.date:N.object;default:return N.unknown}},P=M.arrayToEnum([`invalid_type`,`invalid_literal`,`custom`,`invalid_union`,`invalid_union_discriminator`,`invalid_enum_value`,`unrecognized_keys`,`invalid_arguments`,`invalid_return_type`,`invalid_date`,`invalid_string`,`too_small`,`too_big`,`invalid_intersection_types`,`not_multiple_of`,`not_finite`]),Fa=e=>JSON.stringify(e,null,2).replace(/"([^"]+)":/g,`$1:`),Ia=class e extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=e=>{this.issues=[...this.issues,e]},this.addIssues=(e=[])=>{this.issues=[...this.issues,...e]};let t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name=`ZodError`,this.issues=e}format(e){let t=e||function(e){return e.message},n={_errors:[]},r=e=>{for(let i of e.issues)if(i.code===`invalid_union`)i.unionErrors.map(r);else if(i.code===`invalid_return_type`)r(i.returnTypeError);else if(i.code===`invalid_arguments`)r(i.argumentsError);else if(i.path.length===0)n._errors.push(t(i));else{let e=n,r=0;for(;r<i.path.length;){let n=i.path[r];r===i.path.length-1?(e[n]=e[n]||{_errors:[]},e[n]._errors.push(t(i))):e[n]=e[n]||{_errors:[]},e=e[n],r++}}};return r(this),n}static assert(t){if(!(t instanceof e))throw Error(`Not a ZodError: ${t}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,M.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=e=>e.message){let t={},n=[];for(let r of this.issues)r.path.length>0?(t[r.path[0]]=t[r.path[0]]||[],t[r.path[0]].push(e(r))):n.push(e(r));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}};Ia.create=e=>new Ia(e);var La=(e,t)=>{let n;switch(e.code){case P.invalid_type:n=e.received===N.undefined?`Required`:`Expected ${e.expected}, received ${e.received}`;break;case P.invalid_literal:n=`Invalid literal value, expected ${JSON.stringify(e.expected,M.jsonStringifyReplacer)}`;break;case P.unrecognized_keys:n=`Unrecognized key(s) in object: ${M.joinValues(e.keys,`, `)}`;break;case P.invalid_union:n=`Invalid input`;break;case P.invalid_union_discriminator:n=`Invalid discriminator value. Expected ${M.joinValues(e.options)}`;break;case P.invalid_enum_value:n=`Invalid enum value. Expected ${M.joinValues(e.options)}, received '${e.received}'`;break;case P.invalid_arguments:n=`Invalid function arguments`;break;case P.invalid_return_type:n=`Invalid function return type`;break;case P.invalid_date:n=`Invalid date`;break;case P.invalid_string:typeof e.validation==`object`?`includes`in e.validation?(n=`Invalid input: must include "${e.validation.includes}"`,typeof e.validation.position==`number`&&(n=`${n} at one or more positions greater than or equal to ${e.validation.position}`)):`startsWith`in e.validation?n=`Invalid input: must start with "${e.validation.startsWith}"`:`endsWith`in e.validation?n=`Invalid input: must end with "${e.validation.endsWith}"`:M.assertNever(e.validation):n=e.validation===`regex`?`Invalid`:`Invalid ${e.validation}`;break;case P.too_small:n=e.type===`array`?`Array must contain ${e.exact?`exactly`:e.inclusive?`at least`:`more than`} ${e.minimum} element(s)`:e.type===`string`?`String must contain ${e.exact?`exactly`:e.inclusive?`at least`:`over`} ${e.minimum} character(s)`:e.type===`number`?`Number must be ${e.exact?`exactly equal to `:e.inclusive?`greater than or equal to `:`greater than `}${e.minimum}`:e.type===`date`?`Date must be ${e.exact?`exactly equal to `:e.inclusive?`greater than or equal to `:`greater than `}${new Date(Number(e.minimum))}`:`Invalid input`;break;case P.too_big:n=e.type===`array`?`Array must contain ${e.exact?`exactly`:e.inclusive?`at most`:`less than`} ${e.maximum} element(s)`:e.type===`string`?`String must contain ${e.exact?`exactly`:e.inclusive?`at most`:`under`} ${e.maximum} character(s)`:e.type===`number`?`Number must be ${e.exact?`exactly`:e.inclusive?`less than or equal to`:`less than`} ${e.maximum}`:e.type===`bigint`?`BigInt must be ${e.exact?`exactly`:e.inclusive?`less than or equal to`:`less than`} ${e.maximum}`:e.type===`date`?`Date must be ${e.exact?`exactly`:e.inclusive?`smaller than or equal to`:`smaller than`} ${new Date(Number(e.maximum))}`:`Invalid input`;break;case P.custom:n=`Invalid input`;break;case P.invalid_intersection_types:n=`Intersection results could not be merged`;break;case P.not_multiple_of:n=`Number must be a multiple of ${e.multipleOf}`;break;case P.not_finite:n=`Number must be finite`;break;default:n=t.defaultError,M.assertNever(e)}return{message:n}},Ra=La;function za(e){Ra=e}function Ba(){return Ra}var Va=e=>{let{data:t,path:n,errorMaps:r,issueData:i}=e,a=[...n,...i.path||[]],o={...i,path:a};if(i.message!==void 0)return{...i,path:a,message:i.message};let s=``,c=r.filter(e=>!!e).slice().reverse();for(let e of c)s=e(o,{data:t,defaultError:s}).message;return{...i,path:a,message:s}},Ha=[];function F(e,t){let n=Ba(),r=Va({issueData:t,data:e.data,path:e.path,errorMaps:[e.common.contextualErrorMap,e.schemaErrorMap,n,n===La?void 0:La].filter(e=>!!e)});e.common.issues.push(r)}var Ua=class e{constructor(){this.value=`valid`}dirty(){this.value===`valid`&&(this.value=`dirty`)}abort(){this.value!==`aborted`&&(this.value=`aborted`)}static mergeArray(e,t){let n=[];for(let r of t){if(r.status===`aborted`)return I;r.status===`dirty`&&e.dirty(),n.push(r.value)}return{status:e.value,value:n}}static async mergeObjectAsync(t,n){let r=[];for(let e of n){let t=await e.key,n=await e.value;r.push({key:t,value:n})}return e.mergeObjectSync(t,r)}static mergeObjectSync(e,t){let n={};for(let r of t){let{key:t,value:i}=r;if(t.status===`aborted`||i.status===`aborted`)return I;t.status===`dirty`&&e.dirty(),i.status===`dirty`&&e.dirty(),t.value!==`__proto__`&&(i.value!==void 0||r.alwaysSet)&&(n[t.value]=i.value)}return{status:e.value,value:n}}},I=Object.freeze({status:`aborted`}),Wa=e=>({status:`dirty`,value:e}),Ga=e=>({status:`valid`,value:e}),Ka=e=>e.status===`aborted`,qa=e=>e.status===`dirty`,Ja=e=>e.status===`valid`,Ya=e=>typeof Promise<`u`&&e instanceof Promise;function Xa(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)}function Za(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n}var L;(function(e){e.errToObj=e=>typeof e==`string`?{message:e}:e||{},e.toString=e=>typeof e==`string`?e:e?.message})(L||={});var Qa,$a,eo=class{constructor(e,t,n,r){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=r}get path(){return this._cachedPath.length||(this._key instanceof Array?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}},to=(e,t)=>{if(Ja(t))return{success:!0,data:t.value};if(!e.common.issues.length)throw Error(`Validation failed but no issues detected.`);return{success:!1,get error(){if(this._error)return this._error;let t=new Ia(e.common.issues);return this._error=t,this._error}}};function R(e){if(!e)return{};let{errorMap:t,invalid_type_error:n,required_error:r,description:i}=e;if(t&&(n||r))throw Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return t?{errorMap:t,description:i}:{errorMap:(t,i)=>{let{message:a}=e;return t.code===`invalid_enum_value`?{message:a??i.defaultError}:i.data===void 0?{message:a??r??i.defaultError}:t.code===`invalid_type`?{message:a??n??i.defaultError}:{message:i.defaultError}},description:i}}var z=class{get description(){return this._def.description}_getType(e){return Pa(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Pa(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Ua,ctx:{common:e.parent.common,data:e.data,parsedType:Pa(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){let t=this._parse(e);if(Ya(t))throw Error(`Synchronous parse encountered promise.`);return t}_parseAsync(e){let t=this._parse(e);return Promise.resolve(t)}parse(e,t){let n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){let n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Pa(e)};return to(n,this._parseSync({data:e,path:n.path,parent:n}))}"~validate"(e){let t={common:{issues:[],async:!!this[`~standard`].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Pa(e)};if(!this[`~standard`].async)try{let n=this._parseSync({data:e,path:[],parent:t});return Ja(n)?{value:n.value}:{issues:t.common.issues}}catch(e){((e?.message)?.toLowerCase())?.includes(`encountered`)&&(this[`~standard`].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(e=>Ja(e)?{value:e.value}:{issues:t.common.issues})}async parseAsync(e,t){let n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){let n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Pa(e)},r=this._parse({data:e,path:n.path,parent:n});return to(n,await(Ya(r)?r:Promise.resolve(r)))}refine(e,t){let n=e=>typeof t==`string`||t===void 0?{message:t}:typeof t==`function`?t(e):t;return this._refinement((t,r)=>{let i=e(t),a=()=>r.addIssue({code:P.custom,...n(t)});return typeof Promise<`u`&&i instanceof Promise?i.then(e=>e?!0:(a(),!1)):i?!0:(a(),!1)})}refinement(e,t){return this._refinement((n,r)=>e(n)?!0:(r.addIssue(typeof t==`function`?t(n,r):t),!1))}_refinement(e){return new ns({schema:this,typeName:U.ZodEffects,effect:{type:`refinement`,refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this[`~standard`]={version:1,vendor:`zod`,validate:e=>this[`~validate`](e)}}optional(){return rs.create(this,this._def)}nullable(){return is.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Bo.create(this)}promise(){return ts.create(this,this._def)}or(e){return Uo.create([this,e],this._def)}and(e){return Go.create(this,e,this._def)}transform(e){return new ns({...R(this._def),schema:this,typeName:U.ZodEffects,effect:{type:`transform`,transform:e}})}default(e){let t=typeof e==`function`?e:()=>e;return new as({...R(this._def),innerType:this,defaultValue:t,typeName:U.ZodDefault})}brand(){return new ls({typeName:U.ZodBranded,type:this,...R(this._def)})}catch(e){let t=typeof e==`function`?e:()=>e;return new os({...R(this._def),innerType:this,catchValue:t,typeName:U.ZodCatch})}describe(e){let t=this.constructor;return new t({...this._def,description:e})}pipe(e){return us.create(this,e)}readonly(){return ds.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}},no=/^c[^\s-]{8,}$/i,ro=/^[0-9a-z]+$/,io=/^[0-9A-HJKMNP-TV-Z]{26}$/i,ao=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,oo=/^[a-z0-9_-]{21}$/i,so=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,co=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,lo=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,uo=`^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`,fo,po=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,mo=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,ho=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,go=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,_o=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,vo=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,yo=`((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`,bo=RegExp(`^${yo}$`);function xo(e){let t=`([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d`;return e.precision?t=`${t}\\.\\d{${e.precision}}`:e.precision??(t=`${t}(\\.\\d+)?`),t}function So(e){return RegExp(`^${xo(e)}$`)}function Co(e){let t=`${yo}T${xo(e)}`,n=[];return n.push(e.local?`Z?`:`Z`),e.offset&&n.push(`([+-]\\d{2}:?\\d{2})`),t=`${t}(${n.join(`|`)})`,RegExp(`^${t}$`)}function wo(e,t){return!((t!==`v4`&&t||!po.test(e))&&(t!==`v6`&&t||!ho.test(e)))}function To(e,t){if(!so.test(e))return!1;try{let[n]=e.split(`.`),r=n.replace(/-/g,`+`).replace(/_/g,`/`).padEnd(n.length+(4-n.length%4)%4,`=`),i=JSON.parse(atob(r));return!(typeof i!=`object`||!i||!i.typ||!i.alg||t&&i.alg!==t)}catch{return!1}}function Eo(e,t){return!((t!==`v4`&&t||!mo.test(e))&&(t!==`v6`&&t||!go.test(e)))}var Do=class e extends z{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==N.string){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.string,received:t.parsedType}),I}let t=new Ua,n;for(let r of this._def.checks)if(r.kind===`min`)e.data.length<r.value&&(n=this._getOrReturnCtx(e,n),F(n,{code:P.too_small,minimum:r.value,type:`string`,inclusive:!0,exact:!1,message:r.message}),t.dirty());else if(r.kind===`max`)e.data.length>r.value&&(n=this._getOrReturnCtx(e,n),F(n,{code:P.too_big,maximum:r.value,type:`string`,inclusive:!0,exact:!1,message:r.message}),t.dirty());else if(r.kind===`length`){let i=e.data.length>r.value,a=e.data.length<r.value;(i||a)&&(n=this._getOrReturnCtx(e,n),i?F(n,{code:P.too_big,maximum:r.value,type:`string`,inclusive:!0,exact:!0,message:r.message}):a&&F(n,{code:P.too_small,minimum:r.value,type:`string`,inclusive:!0,exact:!0,message:r.message}),t.dirty())}else if(r.kind===`email`)lo.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`email`,code:P.invalid_string,message:r.message}),t.dirty());else if(r.kind===`emoji`)fo||=new RegExp(uo,`u`),fo.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`emoji`,code:P.invalid_string,message:r.message}),t.dirty());else if(r.kind===`uuid`)ao.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`uuid`,code:P.invalid_string,message:r.message}),t.dirty());else if(r.kind===`nanoid`)oo.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`nanoid`,code:P.invalid_string,message:r.message}),t.dirty());else if(r.kind===`cuid`)no.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`cuid`,code:P.invalid_string,message:r.message}),t.dirty());else if(r.kind===`cuid2`)ro.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`cuid2`,code:P.invalid_string,message:r.message}),t.dirty());else if(r.kind===`ulid`)io.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`ulid`,code:P.invalid_string,message:r.message}),t.dirty());else if(r.kind===`url`)try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),F(n,{validation:`url`,code:P.invalid_string,message:r.message}),t.dirty()}else r.kind===`regex`?(r.regex.lastIndex=0,r.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`regex`,code:P.invalid_string,message:r.message}),t.dirty())):r.kind===`trim`?e.data=e.data.trim():r.kind===`includes`?e.data.includes(r.value,r.position)||(n=this._getOrReturnCtx(e,n),F(n,{code:P.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),t.dirty()):r.kind===`toLowerCase`?e.data=e.data.toLowerCase():r.kind===`toUpperCase`?e.data=e.data.toUpperCase():r.kind===`startsWith`?e.data.startsWith(r.value)||(n=this._getOrReturnCtx(e,n),F(n,{code:P.invalid_string,validation:{startsWith:r.value},message:r.message}),t.dirty()):r.kind===`endsWith`?e.data.endsWith(r.value)||(n=this._getOrReturnCtx(e,n),F(n,{code:P.invalid_string,validation:{endsWith:r.value},message:r.message}),t.dirty()):r.kind===`datetime`?Co(r).test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{code:P.invalid_string,validation:`datetime`,message:r.message}),t.dirty()):r.kind===`date`?bo.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{code:P.invalid_string,validation:`date`,message:r.message}),t.dirty()):r.kind===`time`?So(r).test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{code:P.invalid_string,validation:`time`,message:r.message}),t.dirty()):r.kind===`duration`?co.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`duration`,code:P.invalid_string,message:r.message}),t.dirty()):r.kind===`ip`?wo(e.data,r.version)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`ip`,code:P.invalid_string,message:r.message}),t.dirty()):r.kind===`jwt`?To(e.data,r.alg)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`jwt`,code:P.invalid_string,message:r.message}),t.dirty()):r.kind===`cidr`?Eo(e.data,r.version)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`cidr`,code:P.invalid_string,message:r.message}),t.dirty()):r.kind===`base64`?_o.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`base64`,code:P.invalid_string,message:r.message}),t.dirty()):r.kind===`base64url`?vo.test(e.data)||(n=this._getOrReturnCtx(e,n),F(n,{validation:`base64url`,code:P.invalid_string,message:r.message}),t.dirty()):M.assertNever(r);return{status:t.value,value:e.data}}_regex(e,t,n){return this.refinement(t=>e.test(t),{validation:t,code:P.invalid_string,...L.errToObj(n)})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}email(e){return this._addCheck({kind:`email`,...L.errToObj(e)})}url(e){return this._addCheck({kind:`url`,...L.errToObj(e)})}emoji(e){return this._addCheck({kind:`emoji`,...L.errToObj(e)})}uuid(e){return this._addCheck({kind:`uuid`,...L.errToObj(e)})}nanoid(e){return this._addCheck({kind:`nanoid`,...L.errToObj(e)})}cuid(e){return this._addCheck({kind:`cuid`,...L.errToObj(e)})}cuid2(e){return this._addCheck({kind:`cuid2`,...L.errToObj(e)})}ulid(e){return this._addCheck({kind:`ulid`,...L.errToObj(e)})}base64(e){return this._addCheck({kind:`base64`,...L.errToObj(e)})}base64url(e){return this._addCheck({kind:`base64url`,...L.errToObj(e)})}jwt(e){return this._addCheck({kind:`jwt`,...L.errToObj(e)})}ip(e){return this._addCheck({kind:`ip`,...L.errToObj(e)})}cidr(e){return this._addCheck({kind:`cidr`,...L.errToObj(e)})}datetime(e){return typeof e==`string`?this._addCheck({kind:`datetime`,precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:`datetime`,precision:e?.precision===void 0?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...L.errToObj(e?.message)})}date(e){return this._addCheck({kind:`date`,message:e})}time(e){return typeof e==`string`?this._addCheck({kind:`time`,precision:null,message:e}):this._addCheck({kind:`time`,precision:e?.precision===void 0?null:e?.precision,...L.errToObj(e?.message)})}duration(e){return this._addCheck({kind:`duration`,...L.errToObj(e)})}regex(e,t){return this._addCheck({kind:`regex`,regex:e,...L.errToObj(t)})}includes(e,t){return this._addCheck({kind:`includes`,value:e,position:t?.position,...L.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:`startsWith`,value:e,...L.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:`endsWith`,value:e,...L.errToObj(t)})}min(e,t){return this._addCheck({kind:`min`,value:e,...L.errToObj(t)})}max(e,t){return this._addCheck({kind:`max`,value:e,...L.errToObj(t)})}length(e,t){return this._addCheck({kind:`length`,value:e,...L.errToObj(t)})}nonempty(e){return this.min(1,L.errToObj(e))}trim(){return new e({...this._def,checks:[...this._def.checks,{kind:`trim`}]})}toLowerCase(){return new e({...this._def,checks:[...this._def.checks,{kind:`toLowerCase`}]})}toUpperCase(){return new e({...this._def,checks:[...this._def.checks,{kind:`toUpperCase`}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind===`datetime`)}get isDate(){return!!this._def.checks.find(e=>e.kind===`date`)}get isTime(){return!!this._def.checks.find(e=>e.kind===`time`)}get isDuration(){return!!this._def.checks.find(e=>e.kind===`duration`)}get isEmail(){return!!this._def.checks.find(e=>e.kind===`email`)}get isURL(){return!!this._def.checks.find(e=>e.kind===`url`)}get isEmoji(){return!!this._def.checks.find(e=>e.kind===`emoji`)}get isUUID(){return!!this._def.checks.find(e=>e.kind===`uuid`)}get isNANOID(){return!!this._def.checks.find(e=>e.kind===`nanoid`)}get isCUID(){return!!this._def.checks.find(e=>e.kind===`cuid`)}get isCUID2(){return!!this._def.checks.find(e=>e.kind===`cuid2`)}get isULID(){return!!this._def.checks.find(e=>e.kind===`ulid`)}get isIP(){return!!this._def.checks.find(e=>e.kind===`ip`)}get isCIDR(){return!!this._def.checks.find(e=>e.kind===`cidr`)}get isBase64(){return!!this._def.checks.find(e=>e.kind===`base64`)}get isBase64url(){return!!this._def.checks.find(e=>e.kind===`base64url`)}get minLength(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}};Do.create=e=>new Do({checks:[],typeName:U.ZodString,coerce:e?.coerce??!1,...R(e)});function Oo(e,t){let n=(e.toString().split(`.`)[1]||``).length,r=(t.toString().split(`.`)[1]||``).length,i=n>r?n:r;return parseInt(e.toFixed(i).replace(`.`,``))%parseInt(t.toFixed(i).replace(`.`,``))/10**i}var ko=class e extends z{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==N.number){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.number,received:t.parsedType}),I}let t,n=new Ua;for(let r of this._def.checks)r.kind===`int`?M.isInteger(e.data)||(t=this._getOrReturnCtx(e,t),F(t,{code:P.invalid_type,expected:`integer`,received:`float`,message:r.message}),n.dirty()):r.kind===`min`?(r.inclusive?e.data<r.value:e.data<=r.value)&&(t=this._getOrReturnCtx(e,t),F(t,{code:P.too_small,minimum:r.value,type:`number`,inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind===`max`?(r.inclusive?e.data>r.value:e.data>=r.value)&&(t=this._getOrReturnCtx(e,t),F(t,{code:P.too_big,maximum:r.value,type:`number`,inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind===`multipleOf`?Oo(e.data,r.value)!==0&&(t=this._getOrReturnCtx(e,t),F(t,{code:P.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):r.kind===`finite`?Number.isFinite(e.data)||(t=this._getOrReturnCtx(e,t),F(t,{code:P.not_finite,message:r.message}),n.dirty()):M.assertNever(r);return{status:n.value,value:e.data}}gte(e,t){return this.setLimit(`min`,e,!0,L.toString(t))}gt(e,t){return this.setLimit(`min`,e,!1,L.toString(t))}lte(e,t){return this.setLimit(`max`,e,!0,L.toString(t))}lt(e,t){return this.setLimit(`max`,e,!1,L.toString(t))}setLimit(t,n,r,i){return new e({...this._def,checks:[...this._def.checks,{kind:t,value:n,inclusive:r,message:L.toString(i)}]})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}int(e){return this._addCheck({kind:`int`,message:L.toString(e)})}positive(e){return this._addCheck({kind:`min`,value:0,inclusive:!1,message:L.toString(e)})}negative(e){return this._addCheck({kind:`max`,value:0,inclusive:!1,message:L.toString(e)})}nonpositive(e){return this._addCheck({kind:`max`,value:0,inclusive:!0,message:L.toString(e)})}nonnegative(e){return this._addCheck({kind:`min`,value:0,inclusive:!0,message:L.toString(e)})}multipleOf(e,t){return this._addCheck({kind:`multipleOf`,value:e,message:L.toString(t)})}finite(e){return this._addCheck({kind:`finite`,message:L.toString(e)})}safe(e){return this._addCheck({kind:`min`,inclusive:!0,value:-(2**53-1),message:L.toString(e)})._addCheck({kind:`max`,inclusive:!0,value:2**53-1,message:L.toString(e)})}get minValue(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind===`int`||e.kind===`multipleOf`&&M.isInteger(e.value))}get isFinite(){let e=null,t=null;for(let n of this._def.checks)if(n.kind===`finite`||n.kind===`int`||n.kind===`multipleOf`)return!0;else n.kind===`min`?(t===null||n.value>t)&&(t=n.value):n.kind===`max`&&(e===null||n.value<e)&&(e=n.value);return Number.isFinite(t)&&Number.isFinite(e)}};ko.create=e=>new ko({checks:[],typeName:U.ZodNumber,coerce:e?.coerce||!1,...R(e)});var Ao=class e extends z{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==N.bigint)return this._getInvalidInput(e);let t,n=new Ua;for(let r of this._def.checks)r.kind===`min`?(r.inclusive?e.data<r.value:e.data<=r.value)&&(t=this._getOrReturnCtx(e,t),F(t,{code:P.too_small,type:`bigint`,minimum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind===`max`?(r.inclusive?e.data>r.value:e.data>=r.value)&&(t=this._getOrReturnCtx(e,t),F(t,{code:P.too_big,type:`bigint`,maximum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind===`multipleOf`?e.data%r.value!==BigInt(0)&&(t=this._getOrReturnCtx(e,t),F(t,{code:P.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):M.assertNever(r);return{status:n.value,value:e.data}}_getInvalidInput(e){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.bigint,received:t.parsedType}),I}gte(e,t){return this.setLimit(`min`,e,!0,L.toString(t))}gt(e,t){return this.setLimit(`min`,e,!1,L.toString(t))}lte(e,t){return this.setLimit(`max`,e,!0,L.toString(t))}lt(e,t){return this.setLimit(`max`,e,!1,L.toString(t))}setLimit(t,n,r,i){return new e({...this._def,checks:[...this._def.checks,{kind:t,value:n,inclusive:r,message:L.toString(i)}]})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}positive(e){return this._addCheck({kind:`min`,value:BigInt(0),inclusive:!1,message:L.toString(e)})}negative(e){return this._addCheck({kind:`max`,value:BigInt(0),inclusive:!1,message:L.toString(e)})}nonpositive(e){return this._addCheck({kind:`max`,value:BigInt(0),inclusive:!0,message:L.toString(e)})}nonnegative(e){return this._addCheck({kind:`min`,value:BigInt(0),inclusive:!0,message:L.toString(e)})}multipleOf(e,t){return this._addCheck({kind:`multipleOf`,value:e,message:L.toString(t)})}get minValue(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}};Ao.create=e=>new Ao({checks:[],typeName:U.ZodBigInt,coerce:e?.coerce??!1,...R(e)});var jo=class extends z{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==N.boolean){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.boolean,received:t.parsedType}),I}return Ga(e.data)}};jo.create=e=>new jo({typeName:U.ZodBoolean,coerce:e?.coerce||!1,...R(e)});var Mo=class e extends z{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==N.date){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.date,received:t.parsedType}),I}if(isNaN(e.data.getTime()))return F(this._getOrReturnCtx(e),{code:P.invalid_date}),I;let t=new Ua,n;for(let r of this._def.checks)r.kind===`min`?e.data.getTime()<r.value&&(n=this._getOrReturnCtx(e,n),F(n,{code:P.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:`date`}),t.dirty()):r.kind===`max`?e.data.getTime()>r.value&&(n=this._getOrReturnCtx(e,n),F(n,{code:P.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:`date`}),t.dirty()):M.assertNever(r);return{status:t.value,value:new Date(e.data.getTime())}}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}min(e,t){return this._addCheck({kind:`min`,value:e.getTime(),message:L.toString(t)})}max(e,t){return this._addCheck({kind:`max`,value:e.getTime(),message:L.toString(t)})}get minDate(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e==null?null:new Date(e)}get maxDate(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e==null?null:new Date(e)}};Mo.create=e=>new Mo({checks:[],coerce:e?.coerce||!1,typeName:U.ZodDate,...R(e)});var No=class extends z{_parse(e){if(this._getType(e)!==N.symbol){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.symbol,received:t.parsedType}),I}return Ga(e.data)}};No.create=e=>new No({typeName:U.ZodSymbol,...R(e)});var Po=class extends z{_parse(e){if(this._getType(e)!==N.undefined){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.undefined,received:t.parsedType}),I}return Ga(e.data)}};Po.create=e=>new Po({typeName:U.ZodUndefined,...R(e)});var Fo=class extends z{_parse(e){if(this._getType(e)!==N.null){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.null,received:t.parsedType}),I}return Ga(e.data)}};Fo.create=e=>new Fo({typeName:U.ZodNull,...R(e)});var Io=class extends z{constructor(){super(...arguments),this._any=!0}_parse(e){return Ga(e.data)}};Io.create=e=>new Io({typeName:U.ZodAny,...R(e)});var Lo=class extends z{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Ga(e.data)}};Lo.create=e=>new Lo({typeName:U.ZodUnknown,...R(e)});var Ro=class extends z{_parse(e){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.never,received:t.parsedType}),I}};Ro.create=e=>new Ro({typeName:U.ZodNever,...R(e)});var zo=class extends z{_parse(e){if(this._getType(e)!==N.undefined){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.void,received:t.parsedType}),I}return Ga(e.data)}};zo.create=e=>new zo({typeName:U.ZodVoid,...R(e)});var Bo=class e extends z{_parse(e){let{ctx:t,status:n}=this._processInputParams(e),r=this._def;if(t.parsedType!==N.array)return F(t,{code:P.invalid_type,expected:N.array,received:t.parsedType}),I;if(r.exactLength!==null){let e=t.data.length>r.exactLength.value,i=t.data.length<r.exactLength.value;(e||i)&&(F(t,{code:e?P.too_big:P.too_small,minimum:i?r.exactLength.value:void 0,maximum:e?r.exactLength.value:void 0,type:`array`,inclusive:!0,exact:!0,message:r.exactLength.message}),n.dirty())}if(r.minLength!==null&&t.data.length<r.minLength.value&&(F(t,{code:P.too_small,minimum:r.minLength.value,type:`array`,inclusive:!0,exact:!1,message:r.minLength.message}),n.dirty()),r.maxLength!==null&&t.data.length>r.maxLength.value&&(F(t,{code:P.too_big,maximum:r.maxLength.value,type:`array`,inclusive:!0,exact:!1,message:r.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((e,n)=>r.type._parseAsync(new eo(t,e,t.path,n)))).then(e=>Ua.mergeArray(n,e));let i=[...t.data].map((e,n)=>r.type._parseSync(new eo(t,e,t.path,n)));return Ua.mergeArray(n,i)}get element(){return this._def.type}min(t,n){return new e({...this._def,minLength:{value:t,message:L.toString(n)}})}max(t,n){return new e({...this._def,maxLength:{value:t,message:L.toString(n)}})}length(t,n){return new e({...this._def,exactLength:{value:t,message:L.toString(n)}})}nonempty(e){return this.min(1,e)}};Bo.create=(e,t)=>new Bo({type:e,minLength:null,maxLength:null,exactLength:null,typeName:U.ZodArray,...R(t)});function Vo(e){if(e instanceof Ho){let t={};for(let n in e.shape){let r=e.shape[n];t[n]=rs.create(Vo(r))}return new Ho({...e._def,shape:()=>t})}return e instanceof Bo?new Bo({...e._def,type:Vo(e.element)}):e instanceof rs?rs.create(Vo(e.unwrap())):e instanceof is?is.create(Vo(e.unwrap())):e instanceof Ko?Ko.create(e.items.map(e=>Vo(e))):e}var Ho=class e extends z{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;let e=this._def.shape(),t=M.objectKeys(e);return this._cached={shape:e,keys:t}}_parse(e){if(this._getType(e)!==N.object){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.object,received:t.parsedType}),I}let{status:t,ctx:n}=this._processInputParams(e),{shape:r,keys:i}=this._getCached(),a=[];if(!(this._def.catchall instanceof Ro&&this._def.unknownKeys===`strip`))for(let e in n.data)i.includes(e)||a.push(e);let o=[];for(let e of i){let t=r[e],i=n.data[e];o.push({key:{status:`valid`,value:e},value:t._parse(new eo(n,i,n.path,e)),alwaysSet:e in n.data})}if(this._def.catchall instanceof Ro){let e=this._def.unknownKeys;if(e===`passthrough`)for(let e of a)o.push({key:{status:`valid`,value:e},value:{status:`valid`,value:n.data[e]}});else if(e===`strict`)a.length>0&&(F(n,{code:P.unrecognized_keys,keys:a}),t.dirty());else if(e!==`strip`)throw Error(`Internal ZodObject error: invalid unknownKeys value.`)}else{let e=this._def.catchall;for(let t of a){let r=n.data[t];o.push({key:{status:`valid`,value:t},value:e._parse(new eo(n,r,n.path,t)),alwaysSet:t in n.data})}}return n.common.async?Promise.resolve().then(async()=>{let e=[];for(let t of o){let n=await t.key,r=await t.value;e.push({key:n,value:r,alwaysSet:t.alwaysSet})}return e}).then(e=>Ua.mergeObjectSync(t,e)):Ua.mergeObjectSync(t,o)}get shape(){return this._def.shape()}strict(t){return L.errToObj,new e({...this._def,unknownKeys:`strict`,...t===void 0?{}:{errorMap:(e,n)=>{var r;let i=(r=this._def).errorMap?.call(r,e,n).message??n.defaultError;return e.code===`unrecognized_keys`?{message:L.errToObj(t).message??i}:{message:i}}}})}strip(){return new e({...this._def,unknownKeys:`strip`})}passthrough(){return new e({...this._def,unknownKeys:`passthrough`})}extend(t){return new e({...this._def,shape:()=>({...this._def.shape(),...t})})}merge(t){return new e({unknownKeys:t._def.unknownKeys,catchall:t._def.catchall,shape:()=>({...this._def.shape(),...t._def.shape()}),typeName:U.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(t){return new e({...this._def,catchall:t})}pick(t){let n={};return M.objectKeys(t).forEach(e=>{t[e]&&this.shape[e]&&(n[e]=this.shape[e])}),new e({...this._def,shape:()=>n})}omit(t){let n={};return M.objectKeys(this.shape).forEach(e=>{t[e]||(n[e]=this.shape[e])}),new e({...this._def,shape:()=>n})}deepPartial(){return Vo(this)}partial(t){let n={};return M.objectKeys(this.shape).forEach(e=>{let r=this.shape[e];t&&!t[e]?n[e]=r:n[e]=r.optional()}),new e({...this._def,shape:()=>n})}required(t){let n={};return M.objectKeys(this.shape).forEach(e=>{if(t&&!t[e])n[e]=this.shape[e];else{let t=this.shape[e];for(;t instanceof rs;)t=t._def.innerType;n[e]=t}}),new e({...this._def,shape:()=>n})}keyof(){return Qo(M.objectKeys(this.shape))}};Ho.create=(e,t)=>new Ho({shape:()=>e,unknownKeys:`strip`,catchall:Ro.create(),typeName:U.ZodObject,...R(t)}),Ho.strictCreate=(e,t)=>new Ho({shape:()=>e,unknownKeys:`strict`,catchall:Ro.create(),typeName:U.ZodObject,...R(t)}),Ho.lazycreate=(e,t)=>new Ho({shape:e,unknownKeys:`strip`,catchall:Ro.create(),typeName:U.ZodObject,...R(t)});var Uo=class extends z{_parse(e){let{ctx:t}=this._processInputParams(e),n=this._def.options;function r(e){for(let t of e)if(t.result.status===`valid`)return t.result;for(let n of e)if(n.result.status===`dirty`)return t.common.issues.push(...n.ctx.common.issues),n.result;let n=e.map(e=>new Ia(e.ctx.common.issues));return F(t,{code:P.invalid_union,unionErrors:n}),I}if(t.common.async)return Promise.all(n.map(async e=>{let n={...t,common:{...t.common,issues:[]},parent:null};return{result:await e._parseAsync({data:t.data,path:t.path,parent:n}),ctx:n}})).then(r);{let e,r=[];for(let i of n){let n={...t,common:{...t.common,issues:[]},parent:null},a=i._parseSync({data:t.data,path:t.path,parent:n});if(a.status===`valid`)return a;a.status===`dirty`&&!e&&(e={result:a,ctx:n}),n.common.issues.length&&r.push(n.common.issues)}if(e)return t.common.issues.push(...e.ctx.common.issues),e.result;let i=r.map(e=>new Ia(e));return F(t,{code:P.invalid_union,unionErrors:i}),I}}get options(){return this._def.options}};Uo.create=(e,t)=>new Uo({options:e,typeName:U.ZodUnion,...R(t)});var B=e=>e instanceof Zo?B(e.schema):e instanceof ns?B(e.innerType()):e instanceof H?[e.value]:e instanceof $o?e.options:e instanceof es?M.objectValues(e.enum):e instanceof as?B(e._def.innerType):e instanceof Po?[void 0]:e instanceof Fo?[null]:e instanceof rs?[void 0,...B(e.unwrap())]:e instanceof is?[null,...B(e.unwrap())]:e instanceof ls||e instanceof ds?B(e.unwrap()):e instanceof os?B(e._def.innerType):[],V=class e extends z{_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==N.object)return F(t,{code:P.invalid_type,expected:N.object,received:t.parsedType}),I;let n=this.discriminator,r=t.data[n],i=this.optionsMap.get(r);return i?t.common.async?i._parseAsync({data:t.data,path:t.path,parent:t}):i._parseSync({data:t.data,path:t.path,parent:t}):(F(t,{code:P.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[n]}),I)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(t,n,r){let i=new Map;for(let e of n){let n=B(e.shape[t]);if(!n.length)throw Error(`A discriminator value for key \`${t}\` could not be extracted from all schema options`);for(let r of n){if(i.has(r))throw Error(`Discriminator property ${String(t)} has duplicate value ${String(r)}`);i.set(r,e)}}return new e({typeName:U.ZodDiscriminatedUnion,discriminator:t,options:n,optionsMap:i,...R(r)})}};function Wo(e,t){let n=Pa(e),r=Pa(t);if(e===t)return{valid:!0,data:e};if(n===N.object&&r===N.object){let n=M.objectKeys(t),r=M.objectKeys(e).filter(e=>n.indexOf(e)!==-1),i={...e,...t};for(let n of r){let r=Wo(e[n],t[n]);if(!r.valid)return{valid:!1};i[n]=r.data}return{valid:!0,data:i}}if(n===N.array&&r===N.array){if(e.length!==t.length)return{valid:!1};let n=[];for(let r=0;r<e.length;r++){let i=e[r],a=t[r],o=Wo(i,a);if(!o.valid)return{valid:!1};n.push(o.data)}return{valid:!0,data:n}}return n===N.date&&r===N.date&&+e==+t?{valid:!0,data:e}:{valid:!1}}var Go=class extends z{_parse(e){let{status:t,ctx:n}=this._processInputParams(e),r=(e,r)=>{if(Ka(e)||Ka(r))return I;let i=Wo(e.value,r.value);return i.valid?((qa(e)||qa(r))&&t.dirty(),{status:t.value,value:i.data}):(F(n,{code:P.invalid_intersection_types}),I)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([e,t])=>r(e,t)):r(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}};Go.create=(e,t,n)=>new Go({left:e,right:t,typeName:U.ZodIntersection,...R(n)});var Ko=class e extends z{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==N.array)return F(n,{code:P.invalid_type,expected:N.array,received:n.parsedType}),I;if(n.data.length<this._def.items.length)return F(n,{code:P.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:`array`}),I;!this._def.rest&&n.data.length>this._def.items.length&&(F(n,{code:P.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:`array`}),t.dirty());let r=[...n.data].map((e,t)=>{let r=this._def.items[t]||this._def.rest;return r?r._parse(new eo(n,e,n.path,t)):null}).filter(e=>!!e);return n.common.async?Promise.all(r).then(e=>Ua.mergeArray(t,e)):Ua.mergeArray(t,r)}get items(){return this._def.items}rest(t){return new e({...this._def,rest:t})}};Ko.create=(e,t)=>{if(!Array.isArray(e))throw Error(`You must pass an array of schemas to z.tuple([ ... ])`);return new Ko({items:e,typeName:U.ZodTuple,rest:null,...R(t)})};var qo=class e extends z{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==N.object)return F(n,{code:P.invalid_type,expected:N.object,received:n.parsedType}),I;let r=[],i=this._def.keyType,a=this._def.valueType;for(let e in n.data)r.push({key:i._parse(new eo(n,e,n.path,e)),value:a._parse(new eo(n,n.data[e],n.path,e)),alwaysSet:e in n.data});return n.common.async?Ua.mergeObjectAsync(t,r):Ua.mergeObjectSync(t,r)}get element(){return this._def.valueType}static create(t,n,r){return n instanceof z?new e({keyType:t,valueType:n,typeName:U.ZodRecord,...R(r)}):new e({keyType:Do.create(),valueType:t,typeName:U.ZodRecord,...R(n)})}},Jo=class extends z{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==N.map)return F(n,{code:P.invalid_type,expected:N.map,received:n.parsedType}),I;let r=this._def.keyType,i=this._def.valueType,a=[...n.data.entries()].map(([e,t],a)=>({key:r._parse(new eo(n,e,n.path,[a,`key`])),value:i._parse(new eo(n,t,n.path,[a,`value`]))}));if(n.common.async){let e=new Map;return Promise.resolve().then(async()=>{for(let n of a){let r=await n.key,i=await n.value;if(r.status===`aborted`||i.status===`aborted`)return I;(r.status===`dirty`||i.status===`dirty`)&&t.dirty(),e.set(r.value,i.value)}return{status:t.value,value:e}})}{let e=new Map;for(let n of a){let r=n.key,i=n.value;if(r.status===`aborted`||i.status===`aborted`)return I;(r.status===`dirty`||i.status===`dirty`)&&t.dirty(),e.set(r.value,i.value)}return{status:t.value,value:e}}}};Jo.create=(e,t,n)=>new Jo({valueType:t,keyType:e,typeName:U.ZodMap,...R(n)});var Yo=class e extends z{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==N.set)return F(n,{code:P.invalid_type,expected:N.set,received:n.parsedType}),I;let r=this._def;r.minSize!==null&&n.data.size<r.minSize.value&&(F(n,{code:P.too_small,minimum:r.minSize.value,type:`set`,inclusive:!0,exact:!1,message:r.minSize.message}),t.dirty()),r.maxSize!==null&&n.data.size>r.maxSize.value&&(F(n,{code:P.too_big,maximum:r.maxSize.value,type:`set`,inclusive:!0,exact:!1,message:r.maxSize.message}),t.dirty());let i=this._def.valueType;function a(e){let n=new Set;for(let r of e){if(r.status===`aborted`)return I;r.status===`dirty`&&t.dirty(),n.add(r.value)}return{status:t.value,value:n}}let o=[...n.data.values()].map((e,t)=>i._parse(new eo(n,e,n.path,t)));return n.common.async?Promise.all(o).then(e=>a(e)):a(o)}min(t,n){return new e({...this._def,minSize:{value:t,message:L.toString(n)}})}max(t,n){return new e({...this._def,maxSize:{value:t,message:L.toString(n)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}};Yo.create=(e,t)=>new Yo({valueType:e,minSize:null,maxSize:null,typeName:U.ZodSet,...R(t)});var Xo=class e extends z{constructor(){super(...arguments),this.validate=this.implement}_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==N.function)return F(t,{code:P.invalid_type,expected:N.function,received:t.parsedType}),I;function n(e,n){return Va({data:e,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,Ba(),La].filter(e=>!!e),issueData:{code:P.invalid_arguments,argumentsError:n}})}function r(e,n){return Va({data:e,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,Ba(),La].filter(e=>!!e),issueData:{code:P.invalid_return_type,returnTypeError:n}})}let i={errorMap:t.common.contextualErrorMap},a=t.data;if(this._def.returns instanceof ts){let e=this;return Ga(async function(...t){let o=new Ia([]),s=await e._def.args.parseAsync(t,i).catch(e=>{throw o.addIssue(n(t,e)),o}),c=await Reflect.apply(a,this,s);return await e._def.returns._def.type.parseAsync(c,i).catch(e=>{throw o.addIssue(r(c,e)),o})})}{let e=this;return Ga(function(...t){let o=e._def.args.safeParse(t,i);if(!o.success)throw new Ia([n(t,o.error)]);let s=Reflect.apply(a,this,o.data),c=e._def.returns.safeParse(s,i);if(!c.success)throw new Ia([r(s,c.error)]);return c.data})}}parameters(){return this._def.args}returnType(){return this._def.returns}args(...t){return new e({...this._def,args:Ko.create(t).rest(Lo.create())})}returns(t){return new e({...this._def,returns:t})}implement(e){return this.parse(e)}strictImplement(e){return this.parse(e)}static create(t,n,r){return new e({args:t||Ko.create([]).rest(Lo.create()),returns:n||Lo.create(),typeName:U.ZodFunction,...R(r)})}},Zo=class extends z{get schema(){return this._def.getter()}_parse(e){let{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}};Zo.create=(e,t)=>new Zo({getter:e,typeName:U.ZodLazy,...R(t)});var H=class extends z{_parse(e){if(e.data!==this._def.value){let t=this._getOrReturnCtx(e);return F(t,{received:t.data,code:P.invalid_literal,expected:this._def.value}),I}return{status:`valid`,value:e.data}}get value(){return this._def.value}};H.create=(e,t)=>new H({value:e,typeName:U.ZodLiteral,...R(t)});function Qo(e,t){return new $o({values:e,typeName:U.ZodEnum,...R(t)})}var $o=class e extends z{constructor(){super(...arguments),Qa.set(this,void 0)}_parse(e){if(typeof e.data!=`string`){let t=this._getOrReturnCtx(e),n=this._def.values;return F(t,{expected:M.joinValues(n),received:t.parsedType,code:P.invalid_type}),I}if(Xa(this,Qa,`f`)||Za(this,Qa,new Set(this._def.values),`f`),!Xa(this,Qa,`f`).has(e.data)){let t=this._getOrReturnCtx(e),n=this._def.values;return F(t,{received:t.data,code:P.invalid_enum_value,options:n}),I}return Ga(e.data)}get options(){return this._def.values}get enum(){let e={};for(let t of this._def.values)e[t]=t;return e}get Values(){let e={};for(let t of this._def.values)e[t]=t;return e}get Enum(){let e={};for(let t of this._def.values)e[t]=t;return e}extract(t,n=this._def){return e.create(t,{...this._def,...n})}exclude(t,n=this._def){return e.create(this.options.filter(e=>!t.includes(e)),{...this._def,...n})}};Qa=new WeakMap,$o.create=Qo;var es=class extends z{constructor(){super(...arguments),$a.set(this,void 0)}_parse(e){let t=M.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==N.string&&n.parsedType!==N.number){let e=M.objectValues(t);return F(n,{expected:M.joinValues(e),received:n.parsedType,code:P.invalid_type}),I}if(Xa(this,$a,`f`)||Za(this,$a,new Set(M.getValidEnumValues(this._def.values)),`f`),!Xa(this,$a,`f`).has(e.data)){let e=M.objectValues(t);return F(n,{received:n.data,code:P.invalid_enum_value,options:e}),I}return Ga(e.data)}get enum(){return this._def.values}};$a=new WeakMap,es.create=(e,t)=>new es({values:e,typeName:U.ZodNativeEnum,...R(t)});var ts=class extends z{unwrap(){return this._def.type}_parse(e){let{ctx:t}=this._processInputParams(e);return t.parsedType!==N.promise&&t.common.async===!1?(F(t,{code:P.invalid_type,expected:N.promise,received:t.parsedType}),I):Ga((t.parsedType===N.promise?t.data:Promise.resolve(t.data)).then(e=>this._def.type.parseAsync(e,{path:t.path,errorMap:t.common.contextualErrorMap})))}};ts.create=(e,t)=>new ts({type:e,typeName:U.ZodPromise,...R(t)});var ns=class extends z{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===U.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){let{status:t,ctx:n}=this._processInputParams(e),r=this._def.effect||null,i={addIssue:e=>{F(n,e),e.fatal?t.abort():t.dirty()},get path(){return n.path}};if(i.addIssue=i.addIssue.bind(i),r.type===`preprocess`){let e=r.transform(n.data,i);if(n.common.async)return Promise.resolve(e).then(async e=>{if(t.value===`aborted`)return I;let r=await this._def.schema._parseAsync({data:e,path:n.path,parent:n});return r.status===`aborted`?I:r.status===`dirty`||t.value===`dirty`?Wa(r.value):r});{if(t.value===`aborted`)return I;let r=this._def.schema._parseSync({data:e,path:n.path,parent:n});return r.status===`aborted`?I:r.status===`dirty`||t.value===`dirty`?Wa(r.value):r}}if(r.type===`refinement`){let e=e=>{let t=r.refinement(e,i);if(n.common.async)return Promise.resolve(t);if(t instanceof Promise)throw Error(`Async refinement encountered during synchronous parse operation. Use .parseAsync instead.`);return e};if(n.common.async===!1){let r=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return r.status===`aborted`?I:(r.status===`dirty`&&t.dirty(),e(r.value),{status:t.value,value:r.value})}return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(n=>n.status===`aborted`?I:(n.status===`dirty`&&t.dirty(),e(n.value).then(()=>({status:t.value,value:n.value}))))}if(r.type===`transform`){if(n.common.async===!1){let e=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!Ja(e))return e;let a=r.transform(e.value,i);if(a instanceof Promise)throw Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);return{status:t.value,value:a}}return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(e=>Ja(e)?Promise.resolve(r.transform(e.value,i)).then(e=>({status:t.value,value:e})):e)}M.assertNever(r)}};ns.create=(e,t,n)=>new ns({schema:e,typeName:U.ZodEffects,effect:t,...R(n)}),ns.createWithPreprocess=(e,t,n)=>new ns({schema:t,effect:{type:`preprocess`,transform:e},typeName:U.ZodEffects,...R(n)});var rs=class extends z{_parse(e){return this._getType(e)===N.undefined?Ga(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};rs.create=(e,t)=>new rs({innerType:e,typeName:U.ZodOptional,...R(t)});var is=class extends z{_parse(e){return this._getType(e)===N.null?Ga(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};is.create=(e,t)=>new is({innerType:e,typeName:U.ZodNullable,...R(t)});var as=class extends z{_parse(e){let{ctx:t}=this._processInputParams(e),n=t.data;return t.parsedType===N.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}};as.create=(e,t)=>new as({innerType:e,typeName:U.ZodDefault,defaultValue:typeof t.default==`function`?t.default:()=>t.default,...R(t)});var os=class extends z{_parse(e){let{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},r=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return Ya(r)?r.then(e=>({status:`valid`,value:e.status===`valid`?e.value:this._def.catchValue({get error(){return new Ia(n.common.issues)},input:n.data})})):{status:`valid`,value:r.status===`valid`?r.value:this._def.catchValue({get error(){return new Ia(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}};os.create=(e,t)=>new os({innerType:e,typeName:U.ZodCatch,catchValue:typeof t.catch==`function`?t.catch:()=>t.catch,...R(t)});var ss=class extends z{_parse(e){if(this._getType(e)!==N.nan){let t=this._getOrReturnCtx(e);return F(t,{code:P.invalid_type,expected:N.nan,received:t.parsedType}),I}return{status:`valid`,value:e.data}}};ss.create=e=>new ss({typeName:U.ZodNaN,...R(e)});var cs=Symbol(`zod_brand`),ls=class extends z{_parse(e){let{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}},us=class e extends z{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{let e=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return e.status===`aborted`?I:e.status===`dirty`?(t.dirty(),Wa(e.value)):this._def.out._parseAsync({data:e.value,path:n.path,parent:n})})();{let e=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return e.status===`aborted`?I:e.status===`dirty`?(t.dirty(),{status:`dirty`,value:e.value}):this._def.out._parseSync({data:e.value,path:n.path,parent:n})}}static create(t,n){return new e({in:t,out:n,typeName:U.ZodPipeline})}},ds=class extends z{_parse(e){let t=this._def.innerType._parse(e),n=e=>(Ja(e)&&(e.value=Object.freeze(e.value)),e);return Ya(t)?t.then(e=>n(e)):n(t)}unwrap(){return this._def.innerType}};ds.create=(e,t)=>new ds({innerType:e,typeName:U.ZodReadonly,...R(t)});function fs(e,t){let n=typeof e==`function`?e(t):typeof e==`string`?{message:e}:e;return typeof n==`string`?{message:n}:n}function ps(e,t={},n){return e?Io.create().superRefine((r,i)=>{let a=e(r);if(a instanceof Promise)return a.then(e=>{if(!e){let e=fs(t,r),a=e.fatal??n??!0;i.addIssue({code:`custom`,...e,fatal:a})}});if(!a){let e=fs(t,r),a=e.fatal??n??!0;i.addIssue({code:`custom`,...e,fatal:a})}}):Io.create()}var ms={object:Ho.lazycreate},U;(function(e){e.ZodString=`ZodString`,e.ZodNumber=`ZodNumber`,e.ZodNaN=`ZodNaN`,e.ZodBigInt=`ZodBigInt`,e.ZodBoolean=`ZodBoolean`,e.ZodDate=`ZodDate`,e.ZodSymbol=`ZodSymbol`,e.ZodUndefined=`ZodUndefined`,e.ZodNull=`ZodNull`,e.ZodAny=`ZodAny`,e.ZodUnknown=`ZodUnknown`,e.ZodNever=`ZodNever`,e.ZodVoid=`ZodVoid`,e.ZodArray=`ZodArray`,e.ZodObject=`ZodObject`,e.ZodUnion=`ZodUnion`,e.ZodDiscriminatedUnion=`ZodDiscriminatedUnion`,e.ZodIntersection=`ZodIntersection`,e.ZodTuple=`ZodTuple`,e.ZodRecord=`ZodRecord`,e.ZodMap=`ZodMap`,e.ZodSet=`ZodSet`,e.ZodFunction=`ZodFunction`,e.ZodLazy=`ZodLazy`,e.ZodLiteral=`ZodLiteral`,e.ZodEnum=`ZodEnum`,e.ZodEffects=`ZodEffects`,e.ZodNativeEnum=`ZodNativeEnum`,e.ZodOptional=`ZodOptional`,e.ZodNullable=`ZodNullable`,e.ZodDefault=`ZodDefault`,e.ZodCatch=`ZodCatch`,e.ZodPromise=`ZodPromise`,e.ZodBranded=`ZodBranded`,e.ZodPipeline=`ZodPipeline`,e.ZodReadonly=`ZodReadonly`})(U||={});var hs=(e,t={message:`Input not instance of ${e.name}`})=>ps(t=>t instanceof e,t),gs=Do.create,_s=ko.create,vs=ss.create,ys=Ao.create,bs=jo.create,xs=Mo.create,Ss=No.create,Cs=Po.create,ws=Fo.create,Ts=Io.create,Es=Lo.create,Ds=Ro.create,Os=zo.create,ks=Bo.create,As=Ho.create,js=Ho.strictCreate,Ms=Uo.create,Ns=V.create,Ps=Go.create,Fs=Ko.create,Is=qo.create,Ls=Jo.create,Rs=Yo.create,zs=Xo.create,Bs=Zo.create,Vs=H.create,Hs=$o.create,Us=es.create,Ws=ts.create,Gs=ns.create,Ks=rs.create,qs=is.create,Js=ns.createWithPreprocess,Ys=us.create,Xs=Object.freeze({__proto__:null,defaultErrorMap:La,setErrorMap:za,getErrorMap:Ba,makeIssue:Va,EMPTY_PATH:Ha,addIssueToContext:F,ParseStatus:Ua,INVALID:I,DIRTY:Wa,OK:Ga,isAborted:Ka,isDirty:qa,isValid:Ja,isAsync:Ya,get util(){return M},get objectUtil(){return Na},ZodParsedType:N,getParsedType:Pa,ZodType:z,datetimeRegex:Co,ZodString:Do,ZodNumber:ko,ZodBigInt:Ao,ZodBoolean:jo,ZodDate:Mo,ZodSymbol:No,ZodUndefined:Po,ZodNull:Fo,ZodAny:Io,ZodUnknown:Lo,ZodNever:Ro,ZodVoid:zo,ZodArray:Bo,ZodObject:Ho,ZodUnion:Uo,ZodDiscriminatedUnion:V,ZodIntersection:Go,ZodTuple:Ko,ZodRecord:qo,ZodMap:Jo,ZodSet:Yo,ZodFunction:Xo,ZodLazy:Zo,ZodLiteral:H,ZodEnum:$o,ZodNativeEnum:es,ZodPromise:ts,ZodEffects:ns,ZodTransformer:ns,ZodOptional:rs,ZodNullable:is,ZodDefault:as,ZodCatch:os,ZodNaN:ss,BRAND:cs,ZodBranded:ls,ZodPipeline:us,ZodReadonly:ds,custom:ps,Schema:z,ZodSchema:z,late:ms,get ZodFirstPartyTypeKind(){return U},coerce:{string:e=>Do.create({...e,coerce:!0}),number:e=>ko.create({...e,coerce:!0}),boolean:e=>jo.create({...e,coerce:!0}),bigint:e=>Ao.create({...e,coerce:!0}),date:e=>Mo.create({...e,coerce:!0})},any:Ts,array:ks,bigint:ys,boolean:bs,date:xs,discriminatedUnion:Ns,effect:Gs,enum:Hs,function:zs,instanceof:hs,intersection:Ps,lazy:Bs,literal:Vs,map:Ls,nan:vs,nativeEnum:Us,never:Ds,null:ws,nullable:qs,number:_s,object:As,oboolean:()=>bs().optional(),onumber:()=>_s().optional(),optional:Ks,ostring:()=>gs().optional(),pipeline:Ys,preprocess:Js,promise:Ws,record:Is,set:Rs,strictObject:js,string:gs,symbol:Ss,transformer:Gs,tuple:Fs,undefined:Cs,union:Ms,unknown:Es,void:Os,NEVER:I,ZodIssueCode:P,quotelessJson:Fa,ZodError:Ia}),Zs={name:`@imgly/background-removal`,version:`1.7.0`,description:`Background Removal in the Browser`,keywords:[`background-removal`,`client-side`,`data-privacy`,`image-segmentation`,`image-matting`,`onnx`],repository:{type:`git`,url:`git+https://github.com/imgly/background-removal-js.git`},license:`SEE LICENSE IN LICENSE.md`,author:{name:`IMG.LY GmbH`,email:`support@img.ly`,url:`https://img.ly`},bugs:{email:`support@img.ly`},source:`./src/index.ts`,main:`./dist/index.cjs`,module:`./dist/index.mjs`,types:`./dist/src/index.d.ts`,exports:{".":{require:`./dist/index.cjs`,import:`./dist/index.mjs`,types:`./dist/src/index.d.ts`}},homepage:`https://img.ly/showcases/cesdk/web/background-removal`,files:[`LICENSE.md`,`README.md`,`CHANGELOG.md`,`ThirdPartyLicenses.json`,`dist/`,`bin/`],scripts:{start:`pnpm run watch`,clean:`npx rimraf dist`,test:`true`,resources:`node ../../scripts/package-resources.mjs`,"changelog:create":`node ../../scripts/changelog/changelog-create.mjs`,"changelog:generate":`node ../../scripts/changelog/changelog-generate.mjs`,build:`pnpm run clean && pnpm run types && pnpm run resources && pnpm run changelog:generate && node scripts/build.mjs`,types:` npx tsc --declaration --emitDeclarationOnly --declarationDir dist --declarationMap`,watch:`pnpm run clean && pnpm run resources && pnpm run changelog:generate && node scripts/watch.mjs`,"publish:latest":`pnpm publish --tag latest --access public`,"publish:next":`pnpm publish --tag next --access public`,"package:pack":`pnpm pack . --pack-destination ../../releases`,"check:all":`pnpm run check:pretty`,"check:pretty":`prettier --list-different './src/**/*.{ts,tsx}'`,pretty:`prettier --write './src/**/*.{ts,tsx}'`},dependencies:{"lodash-es":`^4.17.21`,ndarray:`~1.0.0`,zod:`^3.23.8`},peerDependencies:{"onnxruntime-web":`1.21.0`},devDependencies:{"@types/lodash-es":`^4.17.12`,"@types/ndarray":`~1.0.14`,"@types/node":`~20.3.0`,assert:`~2.0.0`,esbuild:`~0.18.0`,glob:`~10.3.0`,"npm-dts":`~1.3.0`,process:`~0.11.0`,"ts-loader":`~9.4.0`,tslib:`~2.5.0`,typescript:`~5.1.0`,util:`~0.12.0`,webpack:`~5.85.0`,"webpack-cli":`~5.1.0`}},Qs=Xs.object({publicPath:Xs.string().optional().describe(`The public path to the wasm files and the onnx model.`).default("https://staticimgly.com/@imgly/background-removal-data/${PACKAGE_VERSION}/dist/").transform(e=>e.replace("${PACKAGE_NAME}",Zs.name).replace("${PACKAGE_VERSION}",Zs.version)),debug:Xs.boolean().default(!1).describe(`Whether to enable debug logging.`),rescale:Xs.boolean().default(!0).describe(`Whether to rescale the image.`),device:Xs.enum([`cpu`,`gpu`]).default(`cpu`).describe(`The device to run the model on.`),proxyToWorker:Xs.boolean().default(!1).describe(`Whether to proxy inference to a web worker.`),fetchArgs:Xs.any().default({}).describe(`Arguments to pass to fetch when loading the model.`),progress:Xs.function().args(Xs.string(),Xs.number(),Xs.number()).returns(Xs.void()).describe(`Progress callback.`).optional(),model:Xs.preprocess(e=>{switch(e){case`large`:return`isnet`;case`small`:return`isnet_quint8`;case`medium`:return`isnet_fp16`;default:return e}},Xs.enum([`isnet`,`isnet_fp16`,`isnet_quint8`])).default(`medium`),output:Xs.object({format:Xs.enum([`image/png`,`image/jpeg`,`image/webp`,`image/x-rgba8`,`image/x-alpha8`]).default(`image/png`),quality:Xs.number().default(.8)}).default({})}).default({}).transform(e=>(e.debug&&console.log(`Config:`,e),e.debug&&!e.progress&&(e.progress=e.progress??((e,t,n)=>{console.debug(`Downloading ${e}: ${t} of ${n}`)}),crossOriginIsolated||e.debug&&console.debug(`Cross-Origin-Isolated is not enabled. Performance will be degraded. Please see  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer.`)),e));function $s(e){return Qs.parse(e??{})}var ec=gr(yr());async function tc(e){e.debug&&console.debug(`Loading model...`,e.model);let t=e.model;return await ja(await(await Oa(`/models/${t}`,e)).arrayBuffer(),e)}async function nc(e){e=$s(e);let t=await tc(e);return{config:e,session:{base:t}}}async function rc(e,t,n){let r=1024,[i,a,o]=e.shape,s=ya(e,r,r,!1),c=ba(s),l=await Ma(n.base,[[`input`,c]],[`output`],t),u=Sa((0,ec.default)(l[0].data,[r,r,1]));return t.rescale?(u=ya(u,a,i,!1),[u,e]):[u,s]}var ic=da(nc,e=>JSON.stringify(e));async function ac(e){await ic(e)}async function oc(e,t){let{config:n,session:r}=await ic(t);n.progress&&n.progress(`compute:decode`,0,4);let i=await xa(e,n);n.progress?.(`compute:inference`,1,4);let[a,o]=await rc(i,n,r);n.progress?.(`compute:mask`,2,4);let s=o,[c,l]=s.shape,u=c*l;for(let e=0;e<u;e+=1)s.data[4*e+3]=a.data[e];n.progress?.(`compute:encode`,3,4);let d=await ma(s,n.output.quality,n.output.format);return n.progress?.(`compute:encode`,4,4),d}var sc=`/national/assets/Volunteer-T6PwVn6z.jpeg`,cc=`https://script.google.com/macros/s/AKfycbwpKDWxuE7yq5sK7rRna8syUKWsK7sJgJAndDo-OqScHoMxFZMXnE7oVF-zFyXzqFykiQ/exec`,lc=`invitation_user_id`,uc=`invitation_bg_removal_ms`,dc=9e3,fc=11e3,pc=1.25,mc={model:`isnet_quint8`,device:`cpu`,output:{format:`image/png`}},hc=`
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
`,gc={left:.06,top:.215,width:.421,height:.44},_c={left:.04,top:.655,width:.47,height:.075},vc=3,yc=e=>{let t=e.replace(/\s+/g,` `),n=/\s$/.test(t),r=t.trim().split(` `).filter(Boolean);return r.length===0?n?``:t.trimStart():r.length>vc?r.slice(0,vc).join(` `):r.length===vc&&n?r.join(` `):n?`${r.join(` `)} `:r.join(` `)},bc=e=>e.trim().split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length===3,xc=()=>{let e=localStorage.getItem(lc);return e||(e=typeof crypto<`u`&&crypto.randomUUID?crypto.randomUUID():`user-`+Date.now()+`-`+Math.random().toString(36).slice(2),localStorage.setItem(lc,e)),e},Sc=()=>{try{let e=Number(localStorage.getItem(uc));if(e&&e>=1500&&e<=6e4)return e}catch{}return dc},Cc=e=>{try{let t=Math.max(1500,Math.min(6e4,Math.round(e)));localStorage.setItem(uc,String(t))}catch{}},wc=e=>new Promise((t,n)=>{let r=new FileReader;r.onloadend=()=>t(r.result),r.onerror=()=>n(Error(`تعذر قراءة الصورة`)),r.readAsDataURL(e)}),Tc=async(e,t)=>{let n=xc(),r=t?await wc(t):``,i={userId:n,name:e.trim(),imageData:r,invitationType:`volunteer`};await fetch(cc,{method:`POST`,mode:`no-cors`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify(i)})},Ec=(e=30)=>new Promise(t=>{setTimeout(t,e)});function Dc(){let e=Ct(),t=(0,v.useRef)(null),n=(0,v.useRef)(null),r=(0,v.useRef)(null),i=(0,v.useRef)(null),a=(0,v.useRef)(!1),o=(0,v.useRef)(null),s=(0,v.useRef)(0),c=(0,v.useRef)(null),l=(0,v.useRef)(null),u=(0,v.useRef)(null),d=(0,v.useRef)(!1),f=(0,v.useRef)(new Map),p=(0,v.useRef)(0),[m,h]=(0,v.useState)(!1),[g,_]=(0,v.useState)(null),[y,b]=(0,v.useState)(``),[x,ee]=(0,v.useState)(!1),[te,ne]=(0,v.useState)(0),[S,C]=(0,v.useState)(!1),[w,re]=(0,v.useState)(!1),ie=e=>{let t=Math.max(0,Math.min(100,Math.round(e)));s.current=t,ne(t)},ae=()=>{if(d.current)return null;if(l.current)return l.current;try{let e=URL.createObjectURL(new Blob([hc],{type:`text/javascript`}));u.current=e;let t=new Worker(e,{type:`module`});return t.onmessage=e=>{let{id:t,ok:n,blob:r,error:i}=e.data||{},a=f.current.get(t);a&&(f.current.delete(t),n?a.resolve(r):a.reject(Error(i||`Worker error`)))},t.onerror=e=>{console.warn(`Worker error, falling back to main thread:`,e),d.current=!0,l.current=null,f.current.forEach(e=>e.reject(Error(`Worker crashed`))),f.current.clear()},l.current=t,t}catch(e){return console.warn(`Worker not available:`,e),d.current=!0,null}},oe=(e,t)=>new Promise((n,r)=>{let i=ae();if(!i){r(Error(`No worker`));return}let a=++p.current;f.current.set(a,{resolve:n,reject:r}),i.postMessage({id:a,type:e,blob:t,config:mc})}),se=()=>(i.current||=oe(`preload`).catch(e=>(console.warn(`Worker preload failed, using main thread:`,e),d.current=!0,ac(mc))).catch(e=>{console.warn(`Model preload:`,e),i.current=null}),i.current),ce=async e=>{if(!d.current)try{let t=await oe(`remove`,e);if(t&&t.size>0)return t}catch(e){console.warn(`Worker removal failed, using main thread:`,e),d.current=!0}return oc(e,mc)},le=()=>{o.current&&=(clearTimeout(o.current),null)},ue=()=>{le();let e=Sc(),t=Math.max(fc,e*pc)/95;ie(1);let n=e=>e<95?t:t*(1.4+(e-95)*.6),r=()=>{let e=s.current;if(e<99){let t=e+1;ie(t),o.current=setTimeout(r,n(t))}else if(e===99){if(c.current){ie(100);let e=c.current;c.current=null,o.current=setTimeout(()=>{o.current=null,e()},150)}else o.current=setTimeout(r,100)}};o.current=setTimeout(r,t)};(0,v.useEffect)(()=>{let e=!0;se();let t=new Image;t.src=sc;let n=()=>{t.decode?t.decode().catch(()=>{}).finally(()=>{e&&h(!0)}):e&&h(!0)};return t.complete?n():(t.onload=n,t.onerror=()=>{e&&h(!0)}),()=>{e=!1,c.current=null,le(),r.current&&URL.revokeObjectURL(r.current),l.current&&=(l.current.terminate(),null),u.current&&=(URL.revokeObjectURL(u.current),null)}},[]);let de=e=>new Promise((t,n)=>{let r=new Image,i=URL.createObjectURL(e);r.onload=()=>{URL.revokeObjectURL(i);let e=typeof window<`u`&&window.innerWidth<=599?448:768,a=r.naturalWidth||r.width,o=r.naturalHeight||r.height;if(a>e||o>e){let t=Math.min(e/a,e/o);a=Math.max(1,Math.round(a*t)),o=Math.max(1,Math.round(o*t))}let s=document.createElement(`canvas`);s.width=a,s.height=o;let c=s.getContext(`2d`);c.clearRect(0,0,a,o),c.drawImage(r,0,0,a,o),s.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز الصورة`))},`image/png`,.9)},r.onerror=()=>{URL.revokeObjectURL(i),n(Error(`تعذر قراءة الصورة`))},r.src=i}),fe=async e=>{let n=e.target.files?.[0];if(!n||a.current)return;if(!n.type.startsWith(`image/`)){alert(`من فضلك اختاري صورة صحيحة.`),e.target.value=``;return}a.current=!0,c.current=null,ee(!0),ue();let i=Date.now(),o=!1,s=null;try{await Ec(30);let e=await de(n);await Ec(30),await se();let t=await ce(e);if(!t||t.size===0)throw Error(`Empty background removal result`);r.current&&URL.revokeObjectURL(r.current),s=URL.createObjectURL(t),r.current=s,o=!0,Cc(Date.now()-i)}catch(e){console.error(`Photo processing error:`,e),alert(`حصلت مشكلة أثناء معالجة الصورة. حاولي مرة تانية.`)}finally{t.current&&(t.current.value=``),o&&s?c.current=()=>{_(s),a.current=!1,ee(!1),setTimeout(()=>ie(0),120)}:(c.current=null,le(),ie(0),a.current=!1,ee(!1))}},pe=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`تعذر تحميل الصورة`)),r.src=e}),me=(e,t,n,r)=>{let i=n*gc.left,a=r*gc.top,o=n*gc.width,s=r*gc.height,c=t.naturalWidth||t.width,l=t.naturalHeight||t.height,u=Math.max(o/c,s/l),d=c*u,f=l*u,p=i+(o-d)/2,m=a,h=n/500*14;e.save(),e.beginPath(),e.roundRect(i,a,o,s,h),e.clip(),e.drawImage(t,p,m,d,f),e.restore()},he=async()=>{let e=y.trim().replace(/\s+/g,` `);if(!r.current)return alert(`من فضلك ارفعي صورتك أولًا.`),null;if(!e)return alert(`من فضلك اكتبي اسمك ثلاثي.`),n.current?.focus(),null;if(!bc(e))return alert(`من فضلك اكتبي الاسم ثلاثي (ثلاث كلمات).`),n.current?.focus(),null;let t=await pe(sc),i=document.createElement(`canvas`);i.width=t.naturalWidth,i.height=t.naturalHeight;let a=i.getContext(`2d`);a.drawImage(t,0,0,i.width,i.height);let o=await pe(r.current);me(a,o,i.width,i.height);let s=i.width*(_c.left+_c.width/2),c=i.height*(_c.top+_c.height/2),l=i.width*_c.width*.94,u=i.width*.056;for(a.save(),a.direction=`rtl`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#FFFFFF`,a.shadowColor=`rgba(0,0,0,0.32)`,a.shadowBlur=3,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;a.measureText(e).width>l&&u>i.width*.025;)--u,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;return a.fillText(e,s,c,l),a.restore(),i},ge=e=>new Promise((t,n)=>{e.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز صورة الدعوة`))},`image/png`)});return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`style`,{children:`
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
          top: ${gc.top*100}%;
          left: ${gc.left*100}%;
          width: ${gc.width*100}%;
          height: ${gc.height*100}%;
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
          top: ${_c.top*100}%;
          left: ${_c.left*100}%;
          width: ${_c.width*100}%;
          height: ${_c.height*100}%;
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
      `}),(0,k.jsxs)(`div`,{className:`volunteer-page`,children:[(0,k.jsx)(`div`,{className:`initial-loader ${m?`is-hidden`:``}`,children:(0,k.jsx)(`span`,{children:`جاري تحميل الصفحة...`})}),(0,k.jsxs)(`div`,{className:`page`,children:[(0,k.jsxs)(`div`,{className:`background-art`,"aria-hidden":`true`,children:[(0,k.jsx)(`div`,{className:`art-glow art-glow-one`}),(0,k.jsx)(`div`,{className:`art-glow art-glow-two`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-one`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-two`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-three`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-four`}),(0,k.jsx)(`div`,{className:`art-ribbon art-ribbon-one`}),(0,k.jsx)(`div`,{className:`art-ribbon art-ribbon-two`})]}),(0,k.jsx)(`main`,{className:`main-content`,children:(0,k.jsxs)(`div`,{className:`content-reveal ${m?`is-ready`:``}`,children:[(0,k.jsxs)(`div`,{className:`page-header`,children:[(0,k.jsxs)(`button`,{type:`button`,className:`home-btn`,onClick:()=>e(`/`),children:[(0,k.jsxs)(`svg`,{className:`home-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`m3 10 9-7 9 7`}),(0,k.jsx)(`path`,{d:`M5 9v11h14V9`}),(0,k.jsx)(`path`,{d:`M9 20v-6h6v6`})]}),(0,k.jsx)(`span`,{children:`الرئيسية`})]}),(0,k.jsxs)(`div`,{className:`page-title-group`,children:[(0,k.jsxs)(`h1`,{className:`page-title`,children:[(0,k.jsx)(`span`,{className:`title-line`,children:`دعوة اليوم العالمي`}),` `,(0,k.jsx)(`span`,{className:`title-line`,children:`للتطوع`})]}),(0,k.jsx)(`p`,{className:`page-subtitle`,children:`ارفع صورتك واكتب اسمك ثلاثي`})]})]}),(0,k.jsxs)(`div`,{className:`card-container`,children:[(0,k.jsxs)(`div`,{className:`invitation`,children:[(0,k.jsx)(`img`,{className:`invitation-background`,src:sc,alt:`دعوة اليوم العالمي للتطوع`}),(0,k.jsxs)(`div`,{className:`photo-area`,children:[!g&&!x&&(0,k.jsxs)(`button`,{type:`button`,className:`photo-placeholder`,onClick:()=>t.current?.click(),children:[(0,k.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,k.jsx)(`span`,{children:`اضغط لرفع الصورة`})]}),g&&!x&&(0,k.jsx)(`img`,{className:`user-photo`,src:g,alt:`صورتك`}),x&&(0,k.jsxs)(`div`,{className:`photo-loading`,children:[(0,k.jsxs)(`svg`,{className:`loading-camera`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,k.jsx)(`span`,{children:`جاري تجهيز الصورة`}),(0,k.jsxs)(`span`,{className:`loading-percent`,children:[te,`%`]})]})]}),(0,k.jsx)(`div`,{className:`name-area`,children:(0,k.jsx)(`input`,{ref:n,className:`name-input`,type:`text`,maxLength:50,placeholder:`اكتب اسمك هنا`,value:y,onChange:e=>b(yc(e.target.value)),"aria-label":`الاسم على الدعوة`})})]}),(0,k.jsx)(`input`,{ref:t,type:`file`,accept:`image/*`,hidden:!0,onChange:fe})]}),(0,k.jsxs)(`div`,{className:`action-buttons`,children:[(0,k.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(S||w||a.current)){C(!0);try{let e=await he();if(!e)return;let t=await ge(e),n=URL.createObjectURL(t),i=document.createElement(`a`);i.href=n,i.download=`دعوة-اليوم-العالمي-للتطوع.png`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3);let a=await fetch(r.current).then(e=>e.blob());await Tc(y,a)}catch(e){console.error(`Download or registration error:`,e),alert(`حصلت مشكلة أثناء تجهيز الدعوة أو إرسال بيانات التسجيل.`)}finally{C(!1)}}},disabled:!g||x||S||w,children:S?`جاري التحميل...`:`تنزيل الدعوة`}),(0,k.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(S||w||a.current)){if(!navigator.share)alert(`المشاركة المباشرة غير متاحة على هذا المتصفح. يمكنك تنزيل الدعوة ومشاركتها من جهازك.`);else{re(!0);try{let e=await he();if(!e)return;let t=await ge(e),n=new File([t],`دعوة-اليوم-العالمي-للتطوع.png`,{type:`image/png`});if(navigator.canShare&&!navigator.canShare({files:[n]})){alert(`هذا الجهاز لا يدعم مشاركة الصورة مباشرة. يمكنك تنزيل الدعوة أولًا.`);return}await navigator.share({title:`دعوة اليوم العالمي للتطوع`,text:`الدعوة الخاصة بي`,files:[n]});let i=await fetch(r.current).then(e=>e.blob());await Tc(y,i)}catch(e){e.name!==`AbortError`&&(console.error(`Share error:`,e),alert(`تعذرت مشاركة الدعوة. يمكنك تنزيلها بدلًا من ذلك.`))}finally{re(!1)}}}},disabled:!g||x||S||w,children:w?`جاري المشاركة...`:`مشاركة الدعوة`})]})]})})]})]})]})}var Oc=`/national/assets/Corruption-iRDvBm4k.jpeg`,kc=`https://script.google.com/macros/s/AKfycbwpKDWxuE7yq5sK7rRna8syUKWsK7sJgJAndDo-OqScHoMxFZMXnE7oVF-zFyXzqFykiQ/exec`,Ac=`invitation_user_id`,jc=`invitation_bg_removal_ms`,Mc=9e3,Nc=11e3,Pc=1.25,Fc={model:`isnet_quint8`,device:`cpu`,output:{format:`image/png`}},Ic=`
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
`,Lc={left:.06,top:.21,width:.41,height:.4},Rc={left:.055,top:.615,width:.405,height:.065},zc=3,Bc=e=>{let t=e.replace(/\s+/g,` `),n=/\s$/.test(t),r=t.trim().split(` `).filter(Boolean);return r.length===0?n?``:t.trimStart():r.length>zc?r.slice(0,zc).join(` `):r.length===zc&&n?r.join(` `):n?`${r.join(` `)} `:r.join(` `)},Vc=e=>e.trim().split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length===3,Hc=()=>{let e=localStorage.getItem(Ac);return e||(e=typeof crypto<`u`&&crypto.randomUUID?crypto.randomUUID():`user-`+Date.now()+`-`+Math.random().toString(36).slice(2),localStorage.setItem(Ac,e)),e},Uc=()=>{try{let e=Number(localStorage.getItem(jc));if(e&&e>=1500&&e<=6e4)return e}catch{}return Mc},Wc=e=>{try{let t=Math.max(1500,Math.min(6e4,Math.round(e)));localStorage.setItem(jc,String(t))}catch{}},Gc=e=>new Promise((t,n)=>{let r=new FileReader;r.onloadend=()=>t(r.result),r.onerror=()=>n(Error(`تعذر قراءة الصورة`)),r.readAsDataURL(e)}),Kc=async(e,t)=>{let n=Hc(),r=t?await Gc(t):``,i={userId:n,name:e.trim(),imageData:r,invitationType:`corruption`};await fetch(kc,{method:`POST`,mode:`no-cors`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify(i)})},qc=(e=30)=>new Promise(t=>{setTimeout(t,e)});function Jc(){let e=Ct(),t=(0,v.useRef)(null),n=(0,v.useRef)(null),r=(0,v.useRef)(null),i=(0,v.useRef)(null),a=(0,v.useRef)(!1),o=(0,v.useRef)(null),s=(0,v.useRef)(0),c=(0,v.useRef)(null),l=(0,v.useRef)(null),u=(0,v.useRef)(null),d=(0,v.useRef)(!1),f=(0,v.useRef)(new Map),p=(0,v.useRef)(0),[m,h]=(0,v.useState)(!1),[g,_]=(0,v.useState)(null),[y,b]=(0,v.useState)(``),[x,ee]=(0,v.useState)(!1),[te,ne]=(0,v.useState)(0),[S,C]=(0,v.useState)(!1),[w,re]=(0,v.useState)(!1),ie=e=>{let t=Math.max(0,Math.min(100,Math.round(e)));s.current=t,ne(t)},ae=()=>{if(d.current)return null;if(l.current)return l.current;try{let e=URL.createObjectURL(new Blob([Ic],{type:`text/javascript`}));u.current=e;let t=new Worker(e,{type:`module`});return t.onmessage=e=>{let{id:t,ok:n,blob:r,error:i}=e.data||{},a=f.current.get(t);a&&(f.current.delete(t),n?a.resolve(r):a.reject(Error(i||`Worker error`)))},t.onerror=e=>{console.warn(`Worker error, falling back to main thread:`,e),d.current=!0,l.current=null,f.current.forEach(e=>e.reject(Error(`Worker crashed`))),f.current.clear()},l.current=t,t}catch(e){return console.warn(`Worker not available:`,e),d.current=!0,null}},oe=(e,t)=>new Promise((n,r)=>{let i=ae();if(!i){r(Error(`No worker`));return}let a=++p.current;f.current.set(a,{resolve:n,reject:r}),i.postMessage({id:a,type:e,blob:t,config:Fc})}),se=()=>(i.current||=oe(`preload`).catch(e=>(console.warn(`Worker preload failed, using main thread:`,e),d.current=!0,ac(Fc))).catch(e=>{console.warn(`Model preload:`,e),i.current=null}),i.current),ce=async e=>{if(!d.current)try{let t=await oe(`remove`,e);if(t&&t.size>0)return t}catch(e){console.warn(`Worker removal failed, using main thread:`,e),d.current=!0}return oc(e,Fc)},le=()=>{o.current&&=(clearTimeout(o.current),null)},ue=()=>{le();let e=Uc(),t=Math.max(Nc,e*Pc)/95;ie(1);let n=e=>e<95?t:t*(1.4+(e-95)*.6),r=()=>{let e=s.current;if(e<99){let t=e+1;ie(t),o.current=setTimeout(r,n(t))}else if(e===99){if(c.current){ie(100);let e=c.current;c.current=null,o.current=setTimeout(()=>{o.current=null,e()},150)}else o.current=setTimeout(r,100)}};o.current=setTimeout(r,t)};(0,v.useEffect)(()=>{let e=!0;se();let t=new Image;t.src=Oc;let n=()=>{t.decode?t.decode().catch(()=>{}).finally(()=>{e&&h(!0)}):e&&h(!0)};return t.complete?n():(t.onload=n,t.onerror=()=>{e&&h(!0)}),()=>{e=!1,c.current=null,le(),r.current&&URL.revokeObjectURL(r.current),l.current&&=(l.current.terminate(),null),u.current&&=(URL.revokeObjectURL(u.current),null)}},[]);let de=e=>new Promise((t,n)=>{let r=new Image,i=URL.createObjectURL(e);r.onload=()=>{URL.revokeObjectURL(i);let e=typeof window<`u`&&window.innerWidth<=599?448:768,a=r.naturalWidth||r.width,o=r.naturalHeight||r.height;if(a>e||o>e){let t=Math.min(e/a,e/o);a=Math.max(1,Math.round(a*t)),o=Math.max(1,Math.round(o*t))}let s=document.createElement(`canvas`);s.width=a,s.height=o;let c=s.getContext(`2d`);c.clearRect(0,0,a,o),c.drawImage(r,0,0,a,o),s.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز الصورة`))},`image/png`,.9)},r.onerror=()=>{URL.revokeObjectURL(i),n(Error(`تعذر قراءة الصورة`))},r.src=i}),fe=async e=>{let n=e.target.files?.[0];if(!n||a.current)return;if(!n.type.startsWith(`image/`)){alert(`من فضلك اختاري صورة صحيحة.`),e.target.value=``;return}a.current=!0,c.current=null,ee(!0),ue();let i=Date.now(),o=!1,s=null;try{await qc(30);let e=await de(n);await qc(30),await se();let t=await ce(e);if(!t||t.size===0)throw Error(`Empty background removal result`);r.current&&URL.revokeObjectURL(r.current),s=URL.createObjectURL(t),r.current=s,o=!0,Wc(Date.now()-i)}catch(e){console.error(`Photo processing error:`,e),alert(`حصلت مشكلة أثناء معالجة الصورة. حاولي مرة تانية.`)}finally{t.current&&(t.current.value=``),o&&s?c.current=()=>{_(s),a.current=!1,ee(!1),setTimeout(()=>ie(0),120)}:(c.current=null,le(),ie(0),a.current=!1,ee(!1))}},pe=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`تعذر تحميل الصورة`)),r.src=e}),me=(e,t,n,r)=>{let i=n*Lc.left,a=r*Lc.top,o=n*Lc.width,s=r*Lc.height,c=t.naturalWidth||t.width,l=t.naturalHeight||t.height,u=Math.max(o/c,s/l),d=c*u,f=l*u,p=i+(o-d)/2,m=a,h=n/500*14;e.save(),e.beginPath(),e.roundRect(i,a,o,s,h),e.clip(),e.drawImage(t,p,m,d,f),e.restore()},he=async()=>{let e=y.trim().replace(/\s+/g,` `);if(!r.current)return alert(`من فضلك ارفعي صورتك أولًا.`),null;if(!e)return alert(`من فضلك اكتبي اسمك ثلاثي.`),n.current?.focus(),null;if(!Vc(e))return alert(`من فضلك اكتبي الاسم ثلاثي (ثلاث كلمات).`),n.current?.focus(),null;let t=await pe(Oc),i=document.createElement(`canvas`);i.width=t.naturalWidth,i.height=t.naturalHeight;let a=i.getContext(`2d`);a.drawImage(t,0,0,i.width,i.height);let o=await pe(r.current);me(a,o,i.width,i.height);let s=i.width*(Rc.left+Rc.width/2),c=i.height*(Rc.top+Rc.height/2),l=i.width*Rc.width*.94,u=i.width*.056;for(a.save(),a.direction=`rtl`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#FFFFFF`,a.shadowColor=`rgba(0,0,0,0.32)`,a.shadowBlur=3,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;a.measureText(e).width>l&&u>i.width*.025;)--u,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;return a.fillText(e,s,c,l),a.restore(),i},ge=e=>new Promise((t,n)=>{e.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز صورة الدعوة`))},`image/png`)});return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`style`,{children:`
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
          top: ${Lc.top*100}%;
          left: ${Lc.left*100}%;
          width: ${Lc.width*100}%;
          height: ${Lc.height*100}%;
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
          top: ${Rc.top*100}%;
          left: ${Rc.left*100}%;
          width: ${Rc.width*100}%;
          height: ${Rc.height*100}%;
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
      `}),(0,k.jsxs)(`div`,{className:`corruption-page`,children:[(0,k.jsx)(`div`,{className:`initial-loader ${m?`is-hidden`:``}`,children:(0,k.jsx)(`span`,{children:`جاري تحميل الصفحة...`})}),(0,k.jsxs)(`div`,{className:`page`,children:[(0,k.jsxs)(`div`,{className:`background-art`,"aria-hidden":`true`,children:[(0,k.jsx)(`div`,{className:`art-glow art-glow-one`}),(0,k.jsx)(`div`,{className:`art-glow art-glow-two`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-one`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-two`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-three`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-four`}),(0,k.jsx)(`div`,{className:`art-ribbon art-ribbon-one`}),(0,k.jsx)(`div`,{className:`art-ribbon art-ribbon-two`})]}),(0,k.jsx)(`main`,{className:`main-content`,children:(0,k.jsxs)(`div`,{className:`content-reveal ${m?`is-ready`:``}`,children:[(0,k.jsxs)(`div`,{className:`page-header`,children:[(0,k.jsxs)(`button`,{type:`button`,className:`home-btn`,onClick:()=>e(`/`),children:[(0,k.jsxs)(`svg`,{className:`home-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`m3 10 9-7 9 7`}),(0,k.jsx)(`path`,{d:`M5 9v11h14V9`}),(0,k.jsx)(`path`,{d:`M9 20v-6h6v6`})]}),(0,k.jsx)(`span`,{children:`الرئيسية`})]}),(0,k.jsxs)(`div`,{className:`page-title-group`,children:[(0,k.jsxs)(`h1`,{className:`page-title`,children:[(0,k.jsx)(`span`,{className:`title-line`,children:`دعوة اليوم العالمي`}),` `,(0,k.jsx)(`span`,{className:`title-line`,children:`لمكافحة الفساد`})]}),(0,k.jsx)(`p`,{className:`page-subtitle`,children:`ارفع صورتك واكتب اسمك ثلاثي`})]})]}),(0,k.jsxs)(`div`,{className:`card-container`,children:[(0,k.jsxs)(`div`,{className:`invitation`,children:[(0,k.jsx)(`img`,{className:`invitation-background`,src:Oc,alt:`دعوة اليوم العالمي لمكافحة الفساد`}),(0,k.jsxs)(`div`,{className:`photo-area`,children:[!g&&!x&&(0,k.jsxs)(`button`,{type:`button`,className:`photo-placeholder`,onClick:()=>t.current?.click(),children:[(0,k.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,k.jsx)(`span`,{children:`اضغط لرفع الصورة`})]}),g&&!x&&(0,k.jsx)(`img`,{className:`user-photo`,src:g,alt:`صورتك`}),x&&(0,k.jsxs)(`div`,{className:`photo-loading`,children:[(0,k.jsxs)(`svg`,{className:`loading-camera`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,k.jsx)(`span`,{children:`جاري تجهيز الصورة`}),(0,k.jsxs)(`span`,{className:`loading-percent`,children:[te,`%`]})]})]}),(0,k.jsx)(`div`,{className:`name-area`,children:(0,k.jsx)(`input`,{ref:n,className:`name-input`,type:`text`,maxLength:50,placeholder:`اكتب اسمك هنا`,value:y,onChange:e=>b(Bc(e.target.value)),"aria-label":`الاسم على الدعوة`})})]}),(0,k.jsx)(`input`,{ref:t,type:`file`,accept:`image/*`,hidden:!0,onChange:fe})]}),(0,k.jsxs)(`div`,{className:`action-buttons`,children:[(0,k.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(S||w||a.current)){C(!0);try{let e=await he();if(!e)return;let t=await ge(e),n=URL.createObjectURL(t),i=document.createElement(`a`);i.href=n,i.download=`دعوة-مكافحة-الفساد.png`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3);let a=await fetch(r.current).then(e=>e.blob());await Kc(y,a)}catch(e){console.error(`Download or registration error:`,e),alert(`حصلت مشكلة أثناء تجهيز الدعوة أو إرسال بيانات التسجيل.`)}finally{C(!1)}}},disabled:!g||x||S||w,children:S?`جاري التحميل...`:`تنزيل الدعوة`}),(0,k.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(S||w||a.current)){if(!navigator.share)alert(`المشاركة المباشرة غير متاحة على هذا المتصفح. يمكنك تنزيل الدعوة ومشاركتها من جهازك.`);else{re(!0);try{let e=await he();if(!e)return;let t=await ge(e),n=new File([t],`دعوة-مكافحة-الفساد.png`,{type:`image/png`});if(navigator.canShare&&!navigator.canShare({files:[n]})){alert(`هذا الجهاز لا يدعم مشاركة الصورة مباشرة. يمكنك تنزيل الدعوة أولًا.`);return}await navigator.share({title:`دعوة اليوم العالمي لمكافحة الفساد`,text:`الدعوة الخاصة بي`,files:[n]});let i=await fetch(r.current).then(e=>e.blob());await Kc(y,i)}catch(e){e.name!==`AbortError`&&(console.error(`Share error:`,e),alert(`تعذرت مشاركة الدعوة. يمكنك تنزيلها بدلًا من ذلك.`))}finally{re(!1)}}}},disabled:!g||x||S||w,children:w?`جاري المشاركة...`:`مشاركة الدعوة`})]})]})})]})]})]})}var Yc=`/national/assets/Disability-CBuX6rTJ.jpeg`,Xc=`https://script.google.com/macros/s/AKfycbwpKDWxuE7yq5sK7rRna8syUKWsK7sJgJAndDo-OqScHoMxFZMXnE7oVF-zFyXzqFykiQ/exec`,Zc=`invitation_user_id`,Qc=`invitation_bg_removal_ms`,$c=9e3,el=11e3,tl=1.25,nl={model:`isnet_quint8`,device:`cpu`,output:{format:`image/png`}},rl=`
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
`,il={left:.07,top:.212,width:.368,height:.485},al={left:.039,top:.72,width:.45,height:.095},ol=3,sl=e=>{let t=e.replace(/\s+/g,` `),n=/\s$/.test(t),r=t.trim().split(` `).filter(Boolean);return r.length===0?n?``:t.trimStart():r.length>ol?r.slice(0,ol).join(` `):r.length===ol&&n?r.join(` `):n?`${r.join(` `)} `:r.join(` `)},cl=e=>e.trim().split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length===3,ll=()=>{let e=localStorage.getItem(Zc);return e||(e=typeof crypto<`u`&&crypto.randomUUID?crypto.randomUUID():`user-`+Date.now()+`-`+Math.random().toString(36).slice(2),localStorage.setItem(Zc,e)),e},ul=()=>{try{let e=Number(localStorage.getItem(Qc));if(e&&e>=1500&&e<=6e4)return e}catch{}return $c},dl=e=>{try{let t=Math.max(1500,Math.min(6e4,Math.round(e)));localStorage.setItem(Qc,String(t))}catch{}},fl=e=>new Promise((t,n)=>{let r=new FileReader;r.onloadend=()=>t(r.result),r.onerror=()=>n(Error(`تعذر قراءة الصورة`)),r.readAsDataURL(e)}),pl=async(e,t)=>{let n=ll(),r=await fl(t),i={userId:n,name:e.trim(),imageData:r,invitationType:`disability`};await fetch(Xc,{method:`POST`,mode:`no-cors`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify(i)})},ml=(e=30)=>new Promise(t=>{setTimeout(t,e)});function hl(){let e=Ct(),t=(0,v.useRef)(null),n=(0,v.useRef)(null),r=(0,v.useRef)(null),i=(0,v.useRef)(null),a=(0,v.useRef)(!1),o=(0,v.useRef)(null),s=(0,v.useRef)(0),c=(0,v.useRef)(null),l=(0,v.useRef)(null),u=(0,v.useRef)(null),d=(0,v.useRef)(!1),f=(0,v.useRef)(new Map),p=(0,v.useRef)(0),[m,h]=(0,v.useState)(!1),[g,_]=(0,v.useState)(null),[y,b]=(0,v.useState)(``),[x,ee]=(0,v.useState)(!1),[te,ne]=(0,v.useState)(0),[S,C]=(0,v.useState)(!1),[w,re]=(0,v.useState)(!1),ie=e=>{let t=Math.max(0,Math.min(100,Math.round(e)));s.current=t,ne(t)},ae=()=>{if(d.current)return null;if(l.current)return l.current;try{let e=URL.createObjectURL(new Blob([rl],{type:`text/javascript`}));u.current=e;let t=new Worker(e,{type:`module`});return t.onmessage=e=>{let{id:t,ok:n,blob:r,error:i}=e.data||{},a=f.current.get(t);a&&(f.current.delete(t),n?a.resolve(r):a.reject(Error(i||`Worker error`)))},t.onerror=e=>{console.warn(`Worker error, falling back to main thread:`,e),d.current=!0,l.current=null,f.current.forEach(e=>e.reject(Error(`Worker crashed`))),f.current.clear()},l.current=t,t}catch(e){return console.warn(`Worker not available:`,e),d.current=!0,null}},oe=(e,t)=>new Promise((n,r)=>{let i=ae();if(!i){r(Error(`No worker`));return}let a=++p.current;f.current.set(a,{resolve:n,reject:r}),i.postMessage({id:a,type:e,blob:t,config:nl})}),se=()=>(i.current||=oe(`preload`).catch(e=>(console.warn(`Worker preload failed, using main thread:`,e),d.current=!0,ac(nl))).catch(e=>{console.warn(`Model preload:`,e),i.current=null}),i.current),ce=async e=>{if(!d.current)try{let t=await oe(`remove`,e);if(t&&t.size>0)return t}catch(e){console.warn(`Worker removal failed, using main thread:`,e),d.current=!0}return oc(e,nl)},le=()=>{o.current&&=(clearTimeout(o.current),null)},ue=()=>{le();let e=ul(),t=Math.max(el,e*tl)/95;ie(1);let n=e=>e<95?t:t*(1.4+(e-95)*.6),r=()=>{let e=s.current;if(e<99){let t=e+1;ie(t),o.current=setTimeout(r,n(t))}else if(e===99){if(c.current){ie(100);let e=c.current;c.current=null,o.current=setTimeout(()=>{o.current=null,e()},150)}else o.current=setTimeout(r,100)}};o.current=setTimeout(r,t)};(0,v.useEffect)(()=>{let e=!0;se();let t=new Image;t.src=Yc;let n=()=>{t.decode?t.decode().catch(()=>{}).finally(()=>{e&&h(!0)}):e&&h(!0)};return t.complete?n():(t.onload=n,t.onerror=()=>{e&&h(!0)}),()=>{e=!1,c.current=null,le(),r.current&&URL.revokeObjectURL(r.current),l.current&&=(l.current.terminate(),null),u.current&&=(URL.revokeObjectURL(u.current),null)}},[]);let de=e=>new Promise((t,n)=>{let r=new Image,i=URL.createObjectURL(e);r.onload=()=>{URL.revokeObjectURL(i);let e=typeof window<`u`&&window.innerWidth<=599?448:768,a=r.naturalWidth||r.width,o=r.naturalHeight||r.height;if(a>e||o>e){let t=Math.min(e/a,e/o);a=Math.max(1,Math.round(a*t)),o=Math.max(1,Math.round(o*t))}let s=document.createElement(`canvas`);s.width=a,s.height=o;let c=s.getContext(`2d`);c.clearRect(0,0,a,o),c.drawImage(r,0,0,a,o),s.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز الصورة`))},`image/png`,.9)},r.onerror=()=>{URL.revokeObjectURL(i),n(Error(`تعذر قراءة الصورة`))},r.src=i}),fe=async e=>{let n=e.target.files?.[0];if(!n||a.current)return;if(!n.type.startsWith(`image/`)){alert(`من فضلك اختاري صورة صحيحة.`),e.target.value=``;return}a.current=!0,c.current=null,ee(!0),ue();let i=Date.now(),o=!1,s=null;try{await ml(30);let e=await de(n);await ml(30),await se();let t=await ce(e);if(!t||t.size===0)throw Error(`Empty background removal result`);r.current&&URL.revokeObjectURL(r.current),s=URL.createObjectURL(t),r.current=s,o=!0,dl(Date.now()-i)}catch(e){console.error(`Photo processing error:`,e),alert(`حصلت مشكلة أثناء معالجة الصورة. حاولي مرة تانية.`)}finally{t.current&&(t.current.value=``),o&&s?c.current=()=>{_(s),a.current=!1,ee(!1),setTimeout(()=>ie(0),120)}:(c.current=null,le(),ie(0),a.current=!1,ee(!1))}},pe=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`تعذر تحميل الصورة`)),r.src=e}),me=(e,t,n,r)=>{let i=n*il.left,a=r*il.top,o=n*il.width,s=r*il.height,c=t.naturalWidth||t.width,l=t.naturalHeight||t.height,u=Math.max(o/c,s/l),d=c*u,f=l*u,p=i+(o-d)/2,m=a,h=n/500*14;e.save(),e.beginPath(),e.roundRect(i,a,o,s,h),e.clip(),e.drawImage(t,p,m,d,f),e.restore()},he=async()=>{let e=y.trim().replace(/\s+/g,` `);if(!r.current)return alert(`من فضلك ارفعي صورتك أولًا.`),null;if(!e)return alert(`من فضلك اكتبي اسمك ثلاثي.`),n.current?.focus(),null;if(!cl(e))return alert(`من فضلك اكتبي الاسم ثلاثي (ثلاث كلمات).`),n.current?.focus(),null;let t=await pe(Yc),i=document.createElement(`canvas`);i.width=t.naturalWidth,i.height=t.naturalHeight;let a=i.getContext(`2d`);a.drawImage(t,0,0,i.width,i.height);let o=await pe(r.current);me(a,o,i.width,i.height);let s=i.width*(al.left+al.width/2),c=i.height*(al.top+al.height/2),l=i.width*al.width*.94,u=i.width*.056;for(a.save(),a.direction=`rtl`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#FFFFFF`,a.shadowColor=`rgba(0,0,0,0.32)`,a.shadowBlur=3,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;a.measureText(e).width>l&&u>i.width*.025;)--u,a.font=`900 ${u}px Arial, Tahoma, sans-serif`;return a.fillText(e,s,c,l),a.restore(),i},ge=e=>new Promise((t,n)=>{e.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز صورة الدعوة`))},`image/png`)});return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`style`,{children:`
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
          top: ${il.top*100}%;
          left: ${il.left*100}%;
          width: ${il.width*100}%;
          height: ${il.height*100}%;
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
          top: ${al.top*100}%;
          left: ${al.left*100}%;
          width: ${al.width*100}%;
          height: ${al.height*100}%;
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
      `}),(0,k.jsxs)(`div`,{className:`disability-page`,children:[(0,k.jsx)(`div`,{className:`initial-loader ${m?`is-hidden`:``}`,children:(0,k.jsx)(`span`,{children:`جاري تحميل الصفحة...`})}),(0,k.jsxs)(`div`,{className:`page`,children:[(0,k.jsxs)(`div`,{className:`background-art`,"aria-hidden":`true`,children:[(0,k.jsx)(`div`,{className:`art-glow art-glow-one`}),(0,k.jsx)(`div`,{className:`art-glow art-glow-two`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-one`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-two`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-three`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-four`}),(0,k.jsx)(`div`,{className:`art-ribbon art-ribbon-one`}),(0,k.jsx)(`div`,{className:`art-ribbon art-ribbon-two`})]}),(0,k.jsx)(`main`,{className:`main-content`,children:(0,k.jsxs)(`div`,{className:`content-reveal ${m?`is-ready`:``}`,children:[(0,k.jsxs)(`div`,{className:`page-header`,children:[(0,k.jsxs)(`button`,{type:`button`,className:`home-btn`,onClick:()=>e(`/`),children:[(0,k.jsxs)(`svg`,{className:`home-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`m3 10 9-7 9 7`}),(0,k.jsx)(`path`,{d:`M5 9v11h14V9`}),(0,k.jsx)(`path`,{d:`M9 20v-6h6v6`})]}),(0,k.jsx)(`span`,{children:`الرئيسية`})]}),(0,k.jsxs)(`div`,{className:`page-title-group`,children:[(0,k.jsxs)(`h1`,{className:`page-title`,children:[(0,k.jsx)(`span`,{className:`title-line`,children:`دعوة اليوم العالمي`}),` `,(0,k.jsx)(`span`,{className:`title-line`,children:`للأشخاص ذوي الإعاقة`})]}),(0,k.jsx)(`p`,{className:`page-subtitle`,children:`ارفع صورتك واكتب اسمك ثلاثي`})]})]}),(0,k.jsxs)(`div`,{className:`card-container`,children:[(0,k.jsxs)(`div`,{className:`invitation`,children:[(0,k.jsx)(`img`,{className:`invitation-background`,src:Yc,alt:`دعوة اليوم العالمي للأشخاص ذوي الإعاقة`}),(0,k.jsxs)(`div`,{className:`photo-area`,children:[!g&&!x&&(0,k.jsxs)(`button`,{type:`button`,className:`photo-placeholder`,onClick:()=>t.current?.click(),children:[(0,k.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,k.jsx)(`span`,{children:`اضغط لرفع الصورة`})]}),g&&!x&&(0,k.jsx)(`img`,{className:`user-photo`,src:g,alt:`صورتك`}),x&&(0,k.jsxs)(`div`,{className:`photo-loading`,children:[(0,k.jsxs)(`svg`,{className:`loading-camera`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,k.jsx)(`span`,{children:`جاري تجهيز الصورة`}),(0,k.jsxs)(`span`,{className:`loading-percent`,children:[te,`%`]})]})]}),(0,k.jsx)(`div`,{className:`name-area`,children:(0,k.jsx)(`input`,{ref:n,className:`name-input`,type:`text`,maxLength:50,placeholder:`اكتب اسمك هنا`,value:y,onChange:e=>b(sl(e.target.value)),"aria-label":`الاسم على الدعوة`})})]}),(0,k.jsx)(`input`,{ref:t,type:`file`,accept:`image/*`,hidden:!0,onChange:fe})]}),(0,k.jsxs)(`div`,{className:`action-buttons`,children:[(0,k.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(S||w||a.current)){C(!0);try{let e=await he();if(!e)return;let t=await ge(e),n=URL.createObjectURL(t),i=document.createElement(`a`);i.href=n,i.download=`دعوة-اليوم-العالمي-لذوي-الإعاقة.png`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3);let a=await fetch(r.current).then(e=>e.blob());await pl(y,a)}catch(e){console.error(`Download or registration error:`,e),alert(`حصلت مشكلة أثناء تجهيز الدعوة أو إرسال بيانات التسجيل.`)}finally{C(!1)}}},disabled:!g||x||S||w,children:S?`جاري التحميل...`:`تنزيل الدعوة`}),(0,k.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(S||w||a.current)){if(!navigator.share)alert(`المشاركة المباشرة غير متاحة على هذا المتصفح. يمكنك تنزيل الدعوة ومشاركتها من جهازك.`);else{re(!0);try{let e=await he();if(!e)return;let t=await ge(e),n=new File([t],`دعوة-اليوم-العالمي-لذوي-الإعاقة.png`,{type:`image/png`});if(navigator.canShare&&!navigator.canShare({files:[n]})){alert(`هذا الجهاز لا يدعم مشاركة الصورة مباشرة. يمكنك تنزيل الدعوة أولًا.`);return}await navigator.share({title:`دعوة اليوم العالمي للأشخاص ذوي الإعاقة`,text:`الدعوة الخاصة بي`,files:[n]});let i=await fetch(r.current).then(e=>e.blob());await pl(y,i)}catch(e){e.name!==`AbortError`&&(console.error(`Share error:`,e),alert(`تعذرت مشاركة الدعوة. يمكنك تنزيلها بدلًا من ذلك.`))}finally{re(!1)}}}},disabled:!g||x||S||w,children:w?`جاري المشاركة...`:`مشاركة الدعوة`})]})]})})]})]})]})}var gl=`/national/assets/HumanRights-veTNG10V.jpeg`,_l=`https://script.google.com/macros/s/AKfycbwpKDWxuE7yq5sK7rRna8syUKWsK7sJgJAndDo-OqScHoMxFZMXnE7oVF-zFyXzqFykiQ/exec`,W=`invitation_user_id`,vl={left:.06,top:.192,width:.408,height:.39},yl={left:.045,top:.593,width:.43,height:.055},bl=3,xl=e=>{let t=e.replace(/\s+/g,` `),n=/\s$/.test(t),r=t.trim().split(` `).filter(Boolean);return r.length===0?n?``:t.trimStart():r.length>bl?r.slice(0,bl).join(` `):r.length===bl&&n?r.join(` `):n?`${r.join(` `)} `:r.join(` `)},Sl=e=>e.trim().split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length===3,Cl=()=>{let e=localStorage.getItem(W);return e||(e=typeof crypto<`u`&&crypto.randomUUID?crypto.randomUUID():`user-`+Date.now()+`-`+Math.random().toString(36).slice(2),localStorage.setItem(W,e)),e},wl=e=>new Promise((t,n)=>{let r=new FileReader;r.onloadend=()=>t(r.result),r.onerror=()=>n(Error(`تعذر قراءة الصورة`)),r.readAsDataURL(e)}),Tl=async(e,t)=>{let n=Cl(),r=t?await wl(t):``,i={userId:n,name:e.trim(),imageData:r,invitationType:`human_rights`};await fetch(_l,{method:`POST`,mode:`no-cors`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify(i)})},El=async e=>{try{let t=new Image;t.src=e,t.decode&&await t.decode()}catch{}},Dl=`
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
    top: ${vl.top*100}%;
    left: ${vl.left*100}%;
    width: ${vl.width*100}%;
    height: ${vl.height*100}%;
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
    top: ${yl.top*100}%;
    left: ${yl.left*100}%;
    width: ${yl.width*100}%;
    height: ${yl.height*100}%;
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
`;function Ol(){let e=Ct(),t=(0,v.useRef)(null),n=(0,v.useRef)(null),r=(0,v.useRef)(null),[i,a]=(0,v.useState)(!1),[o,s]=(0,v.useState)(null),[c,l]=(0,v.useState)(``),[u,d]=(0,v.useState)(!1),[f,p]=(0,v.useState)(!1);(0,v.useEffect)(()=>{let e=!0,t=new Image;t.src=gl;let n=()=>{t.decode?t.decode().catch(()=>{}).finally(()=>{e&&a(!0)}):e&&a(!0)};return t.complete?n():(t.onload=n,t.onerror=()=>{e&&a(!0)}),()=>{e=!1,r.current&&URL.revokeObjectURL(r.current)}},[]);let m=async e=>{let t=null,n=null,r=0,i=0;if(typeof createImageBitmap==`function`)try{t=await createImageBitmap(e),r=t.width,i=t.height}catch{t=null}if(!t){n=URL.createObjectURL(e);try{t=await new Promise((e,t)=>{let r=new Image;r.onload=()=>e(r),r.onerror=()=>t(Error(`تعذر قراءة الصورة`)),r.src=n})}finally{URL.revokeObjectURL(n)}r=t.naturalWidth||t.width,i=t.naturalHeight||t.height}let a=typeof window<`u`&&window.innerWidth<=599?600:1024,o=r,s=i;if(o>a||s>a){let e=Math.min(a/o,a/s);o=Math.max(1,Math.round(o*e)),s=Math.max(1,Math.round(s*e))}let c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`);l.clearRect(0,0,o,s),l.drawImage(t,0,0,o,s),typeof t.close==`function`&&t.close();let u=await new Promise(e=>{c.toBlob(e,`image/png`,.92)});if(u||=await new Promise(e=>{c.toBlob(e,`image/jpeg`,.88)}),c.width=0,c.height=0,!u)throw Error(`تعذر تجهيز الصورة`);return u},h=async e=>{let n=e.target.files?.[0];if(n){if(!n.type.startsWith(`image/`))alert(`من فضلك اختاري صورة صحيحة.`),e.target.value=``;else try{let e=await m(n);r.current&&URL.revokeObjectURL(r.current);let t=URL.createObjectURL(e);r.current=t,await El(t),s(t)}catch(e){console.error(`Photo upload error:`,e),alert(`حصلت مشكلة أثناء تحميل الصورة. حاولي مرة تانية.`)}finally{t.current&&(t.current.value=``)}}},g=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`تعذر تحميل الصورة`)),r.src=e}),_=(e,t,n,r)=>{let i=n*vl.left,a=r*vl.top,o=n*vl.width,s=r*vl.height,c=t.naturalWidth||t.width,l=t.naturalHeight||t.height,u=Math.max(o/c,s/l),d=c*u,f=l*u,p=i+(o-d)/2,m=a,h=n/500*14;e.save(),e.beginPath(),e.roundRect(i,a,o,s,h),e.clip(),e.drawImage(t,p,m,d,f),e.restore()},y=async()=>{let e=c.trim().replace(/\s+/g,` `);if(!r.current)return alert(`من فضلك ارفعي صورتك أولًا.`),null;if(!e)return alert(`من فضلك اكتبي اسمك ثلاثي.`),n.current?.focus(),null;if(!Sl(e))return alert(`من فضلك اكتبي الاسم ثلاثي (ثلاث كلمات).`),n.current?.focus(),null;let t=await g(gl),i=document.createElement(`canvas`);i.width=t.naturalWidth,i.height=t.naturalHeight;let a=i.getContext(`2d`);a.drawImage(t,0,0,i.width,i.height);let o=await g(r.current);_(a,o,i.width,i.height);let s=i.width*(yl.left+yl.width/2),l=i.height*(yl.top+yl.height/2),u=i.width*yl.width*.94,d=i.width*.056;for(a.save(),a.direction=`rtl`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#FFFFFF`,a.shadowColor=`rgba(0,0,0,0.32)`,a.shadowBlur=3,a.font=`900 ${d}px Arial, Tahoma, sans-serif`;a.measureText(e).width>u&&d>i.width*.025;)--d,a.font=`900 ${d}px Arial, Tahoma, sans-serif`;return a.fillText(e,s,l,u),a.restore(),i},b=e=>new Promise((t,n)=>{e.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز صورة الدعوة`))},`image/png`)});return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`style`,{children:Dl}),(0,k.jsxs)(`div`,{className:`corruption-page`,children:[(0,k.jsx)(`div`,{className:`initial-loader ${i?`is-hidden`:``}`,children:(0,k.jsx)(`span`,{children:`جاري تحميل الصفحة...`})}),(0,k.jsxs)(`div`,{className:`page`,children:[(0,k.jsxs)(`div`,{className:`background-art`,"aria-hidden":`true`,children:[(0,k.jsx)(`div`,{className:`art-glow art-glow-one`}),(0,k.jsx)(`div`,{className:`art-glow art-glow-two`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-one`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-two`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-three`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-four`}),(0,k.jsx)(`div`,{className:`art-ribbon art-ribbon-one`}),(0,k.jsx)(`div`,{className:`art-ribbon art-ribbon-two`})]}),(0,k.jsx)(`main`,{className:`main-content`,children:(0,k.jsxs)(`div`,{className:`content-reveal ${i?`is-ready`:``}`,children:[(0,k.jsxs)(`div`,{className:`page-header`,children:[(0,k.jsxs)(`button`,{type:`button`,className:`home-btn`,onClick:()=>e(`/`),children:[(0,k.jsxs)(`svg`,{className:`home-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`m3 10 9-7 9 7`}),(0,k.jsx)(`path`,{d:`M5 9v11h14V9`}),(0,k.jsx)(`path`,{d:`M9 20v-6h6v6`})]}),(0,k.jsx)(`span`,{children:`الرئيسية`})]}),(0,k.jsxs)(`div`,{className:`page-title-group`,children:[(0,k.jsxs)(`h1`,{className:`page-title`,children:[(0,k.jsx)(`span`,{className:`title-line`,children:`دعوة اليوم العالمي`}),` `,(0,k.jsx)(`span`,{className:`title-line`,children:`لحقوق الإنسان`})]}),(0,k.jsx)(`p`,{className:`page-subtitle`,children:`ارفع صورتك بخلفية بيضاء واكتب اسمك ثلاثي`})]})]}),(0,k.jsxs)(`div`,{className:`card-container`,children:[(0,k.jsxs)(`div`,{className:`invitation`,children:[(0,k.jsx)(`img`,{className:`invitation-background`,src:gl,alt:`دعوة اليوم العالمي لحقوق الإنسان`}),(0,k.jsxs)(`div`,{className:`photo-area`,children:[!o&&(0,k.jsxs)(`button`,{type:`button`,className:`photo-placeholder`,onClick:()=>t.current?.click(),children:[(0,k.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,k.jsx)(`span`,{children:`اضغط لرفع الصورة`})]}),o&&(0,k.jsx)(`img`,{className:`user-photo`,src:o,alt:`صورتك`,onClick:()=>t.current?.click()})]}),(0,k.jsx)(`div`,{className:`name-area`,children:(0,k.jsx)(`input`,{ref:n,className:`name-input`,type:`text`,maxLength:50,placeholder:`اكتب اسمك هنا`,value:c,onChange:e=>l(xl(e.target.value)),"aria-label":`الاسم على الدعوة`})})]}),(0,k.jsx)(`input`,{ref:t,type:`file`,accept:`image/*`,hidden:!0,onChange:h})]}),(0,k.jsxs)(`div`,{className:`action-buttons`,children:[(0,k.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(u||f)){d(!0);try{let e=await y();if(!e)return;let t=await b(e),n=URL.createObjectURL(t),i=document.createElement(`a`);i.href=n,i.download=`دعوة-اليوم-العالمي-لحقوق-الإنسان.png`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3);let a=await fetch(r.current).then(e=>e.blob());await Tl(c,a)}catch(e){console.error(`Download or registration error:`,e),alert(`حصلت مشكلة أثناء تجهيز الدعوة أو إرسال بيانات التسجيل.`)}finally{d(!1)}}},disabled:!o||u||f,children:u?`جاري التحميل...`:`تنزيل الدعوة`}),(0,k.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(u||f)){if(!navigator.share)alert(`المشاركة المباشرة غير متاحة على هذا المتصفح. يمكنك تنزيل الدعوة ومشاركتها من جهازك.`);else{p(!0);try{let e=await y();if(!e)return;let t=await b(e),n=new File([t],`دعوة-اليوم-العالمي-لحقوق-الإنسان.png`,{type:`image/png`});if(navigator.canShare&&!navigator.canShare({files:[n]})){alert(`هذا الجهاز لا يدعم مشاركة الصورة مباشرة. يمكنك تنزيل الدعوة أولًا.`);return}await navigator.share({title:`دعوة اليوم العالمي لحقوق الإنسان`,text:`الدعوة الخاصة بي`,files:[n]});let i=await fetch(r.current).then(e=>e.blob());await Tl(c,i)}catch(e){e.name!==`AbortError`&&(console.error(`Share error:`,e),alert(`تعذرت مشاركة الدعوة. يمكنك تنزيلها بدلًا من ذلك.`))}finally{p(!1)}}}},disabled:!o||u||f,children:f?`جاري المشاركة...`:`مشاركة الدعوة`})]})]})})]})]})]})}var kl=`/national/assets/Lecture-Dk_WTDbg.png`,Al=3,jl={left:.037,top:.284,width:.21,height:.373},Ml={left:.286,top:.516,width:.556,height:.078},Nl=7,Pl=.92,Fl=e=>{let t=e.replace(/\s+/g,` `),n=/\s$/.test(t),r=t.trim().split(` `).filter(Boolean);return r.length>Al?r.slice(0,Al).join(` `):r.length?n&&r.length<Al?r.join(` `)+` `:r.join(` `):``},Il=e=>e.trim().split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length===3;function Ll(){let e=Ct(),t=(0,v.useRef)(null),n=(0,v.useRef)(null),r=(0,v.useRef)(null),i=(0,v.useRef)(null),a=(0,v.useRef)(null),[o,s]=(0,v.useState)(!1),[c,l]=(0,v.useState)(null),[u,d]=(0,v.useState)(``),[f,p]=(0,v.useState)(!1),[m,h]=(0,v.useState)(!1);(0,v.useEffect)(()=>{let e=!0,t=new Image;t.src=kl;let n=()=>{t.decode?t.decode().catch(()=>{}).finally(()=>{e&&s(!0)}):e&&s(!0)};return t.complete?n():(t.onload=n,t.onerror=()=>{e&&s(!0)}),()=>{e=!1,a.current&&=(URL.revokeObjectURL(a.current),null)}},[]);let g=e=>{let t=e.target.files?.[0];if(!t)return;if(!t.type.startsWith(`image/`)){alert(`من فضلك اختاري صورة صحيحة.`),e.target.value=``;return}a.current&&URL.revokeObjectURL(a.current);let n=URL.createObjectURL(t);a.current=n,l(n),e.target.value=``},_=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`تعذر تحميل الصورة`)),r.src=e}),y=(e,t,n,r)=>{let a=n*jl.left,o=r*jl.top,s=n*jl.width,c=r*jl.height,l=t.naturalWidth||t.width,u=t.naturalHeight||t.height,d=Math.max(s/l,c/u),f=l*d,p=u*d,m=a+(s-f)/2,h=o+(c-p)/2,g=Nl*(n/(i.current?.clientWidth||390));e.save(),e.beginPath(),e.roundRect(a,o,s,c,g),e.clip(),e.drawImage(t,m,h,f,p),e.restore()},b=async()=>{let e=u.trim().replace(/\s+/g,` `);if(!a.current)return alert(`من فضلك ارفعي صورتك أولًا.`),null;if(!e)return alert(`من فضلك اكتبي اسمك ثلاثي.`),n.current?.focus(),null;if(!Il(e))return alert(`من فضلك اكتبي الاسم ثلاثي (ثلاث كلمات).`),n.current?.focus(),null;let t=await _(kl),r=document.createElement(`canvas`);r.width=t.naturalWidth,r.height=t.naturalHeight;let o=r.getContext(`2d`);if(!o)throw Error(`تعذر تجهيز الدعوة`);o.drawImage(t,0,0,r.width,r.height);let s=await _(a.current);y(o,s,r.width,r.height);let c=r.width*(Ml.left+Ml.width/2),l=r.height*(Ml.top+Ml.height/2),d=r.width*Ml.width*.94,f=i.current?.clientWidth||390,p=r.width/f,m=(n.current?parseFloat(window.getComputedStyle(n.current).fontSize):16)*p*Pl;for(o.save(),o.direction=`rtl`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillStyle=`#17366D`,o.font=`900 ${m}px Arial, Tahoma, sans-serif`;o.measureText(e).width>d&&m>10;)--m,o.font=`900 ${m}px Arial, Tahoma, sans-serif`;return o.fillText(e,c,l,d),o.restore(),r},x=e=>new Promise((t,n)=>{e.toBlob(e=>{e?t(e):n(Error(`تعذر تجهيز صورة الدعوة`))},`image/png`)});return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`style`,{children:`

        html,
        body {
          overflow-y: auto !important;
          overflow-x: hidden !important;
          -webkit-overflow-scrolling: touch;
          touch-action: pan-y;
        }

        .lecture-page,
        .lecture-page *,
        .lecture-page *::before,
        .lecture-page *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .lecture-page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: clip;
          color: #fff;
          font-family: Arial, Tahoma, sans-serif;
          direction: rtl;
          background: #102B50;
          isolation: isolate;
        }

        .lecture-page .page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: clip;
          padding-bottom: 40px;

          background: linear-gradient(
            135deg,
            #102945 0%,
            #17395d 38%,
            #1c4268 65%,
            #102945 100%
          );
        }

        .lecture-page .initial-loader {
          position: fixed;
          inset: 0;
          z-index: 20;

          display: flex;
          align-items: center;
          justify-content: center;

          background: #102945;
          color: #E8C779;

          font-size: 15px;
          font-weight: 800;

          transition: opacity .25s ease;
        }

        .lecture-page .initial-loader.is-hidden {
          opacity: 0;
          pointer-events: none;
        }

        .lecture-page .content-reveal {
          width: 100%;

          display: flex;
          flex-direction: column;
          align-items: center;

          opacity: 0;
          visibility: hidden;

          transition: opacity .25s ease;
        }

        .lecture-page .content-reveal.is-ready {
          opacity: 1;
          visibility: visible;
        }

        .lecture-page .background-art {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .lecture-page .art-wave {
          position: absolute;
          width: 150%;
          height: 280px;
          left: -25%;
          border-radius: 48% 52% 0 0 / 35% 40% 0 0;
          transform: rotate(-9deg);
        }

        .lecture-page .art-wave-one {
          top: -190px;

          background: linear-gradient(
            120deg,
            rgba(64,104,145,.34),
            rgba(24,58,91,.08)
          );

          border-bottom: 2px solid rgba(222,185,112,.42);
        }

        .lecture-page .art-wave-two {
          top: -155px;
          left: -30%;
          transform: rotate(-5deg);
          border-bottom: 1px solid rgba(255,255,255,.17);
        }

        .lecture-page .art-wave-three {
          bottom: -215px;
          transform: rotate(8deg);

          border-top: 2px solid rgba(218,177,99,.40);

          background: linear-gradient(
            130deg,
            rgba(45,83,121,.16),
            rgba(13,36,62,.32)
          );
        }

        .lecture-page .art-wave-four {
          bottom: -205px;
          transform: rotate(4deg);
          border-top: 1px solid rgba(255,255,255,.18);
        }

        .lecture-page .art-glow {
          position: absolute;
          width: 600px;
          height: 400px;
          border-radius: 50%;
          filter: blur(75px);
          opacity: .16;
        }

        .lecture-page .art-glow-one {
          top: 10%;
          left: -350px;
          background: #426b91;
        }

        .lecture-page .art-glow-two {
          bottom: 5%;
          right: -350px;
          background: #b18a48;
          opacity: .12;
        }

        .lecture-page .main-content {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;

          padding: 30px 15px;

          position: relative;
          z-index: 1;
        }

        .lecture-page .page-header {
          width: 100%;
          max-width: 820px;

          min-height: 55px;

          display: flex;
          align-items: center;
          justify-content: center;

          position: relative;

          margin-bottom: 28px;
        }

        .lecture-page .home-btn {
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

          background: linear-gradient(
            135deg,
            #1c4268,
            #102945
          );

          box-shadow: 0 5px 14px rgba(3,12,27,.25);

          font-size: 12px;
          font-weight: 800;

          cursor: pointer;
          white-space: nowrap;

          transition: all .25s ease;
        }

        .lecture-page .home-btn:hover {
          background: linear-gradient(
            135deg,
            #edce83,
            #d2a33e
          );

          color: #142e4d;

          transform: translateY(
            calc(-50% - 2px)
          );
        }

        .lecture-page .home-icon {
          width: 17px;
          height: 17px;
          flex-shrink: 0;
        }

        .lecture-page .page-title-group {
          width: 100%;

          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .lecture-page .page-title {
          width: 100%;
          padding: 0 135px;

          color: #E8C779;

          font-size: clamp(19px, 2.5vw, 24px);
          font-weight: 800;

          line-height: 1.6;
          text-align: center;

          text-shadow: 0 2px 7px rgba(3,12,27,.35);
        }

        .lecture-page .page-subtitle {
          width: 100%;
          padding: 0 135px;

          color: #f3e2b3;

          font-size: clamp(13px, 1.5vw, 15.5px);
          font-weight: 700;

          line-height: 1.5;
          text-align: center;
        }

        .lecture-page .card-container {
          width: min(100%, 390px);

          position: relative;
          margin: 0 auto;

          overflow: hidden;
          border-radius: 15px;

          box-shadow:
            0 12px 28px rgba(3,12,27,.28),
            0 3px 8px rgba(3,12,27,.16);
        }

        .lecture-page .invitation {
          width: 100%;
          position: relative;

          overflow: hidden;
          border-radius: 14px;

          background: #fff;
          isolation: isolate;
        }

        .lecture-page .invitation-background {
          width: 100%;
          height: auto;

          display: block;
          object-fit: contain;
        }

        /* مربع الصورة */

        .lecture-page .photo-area {
          position: absolute;

          top: ${jl.top*100}%;
          left: ${jl.left*100}%;

          width: ${jl.width*100}%;
          height: ${jl.height*100}%;

          overflow: hidden;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: ${Nl}px;

          isolation: isolate;
        }

        .lecture-page .photo-placeholder {
          width: 100%;
          height: 100%;

          display: flex;
          flex-direction: column;

          align-items: center;
          justify-content: center;

          gap: 9px;

          cursor: pointer;

          color: #17366d;

          background: rgba(255,255,255,.15);

          border: none;
          outline: none;

          text-align: center;

          padding: 8px;

          font-size: clamp(11px, 2.2vw, 15px);
          font-weight: 800;
        }

        .lecture-page .photo-placeholder:hover {
          background: rgba(255,255,255,.45);
        }

        .lecture-page .photo-placeholder svg {
          width: 35px;
          height: 35px;
        }

        .lecture-page .user-photo {
          position: absolute;
          inset: 0;

          width: 100%;
          height: 100%;

          object-fit: cover;
          object-position: center;

          display: block;

          border-radius: inherit;

          max-width: 100%;
          max-height: 100%;
        }

        /* الاسم داخل المستطيل الذهبي */

        .lecture-page .name-area {
          position: absolute;

          top: ${Ml.top*100}%;
          left: ${Ml.left*100}%;

          width: ${Ml.width*100}%;
          height: ${Ml.height*100}%;

          display: flex;
          align-items: center;
          justify-content: center;

          overflow: hidden;
        }

        .lecture-page .name-input {
          width: 100%;
          height: 100%;

          border: 0;
          outline: none;

          background: transparent;

          color: #17366d;

          text-align: center;

          font-family: Arial, Tahoma, sans-serif;

          font-size: clamp(12px, 2.2vw, 17px);
          font-weight: 900;

          padding: 0 8px;

          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .lecture-page .name-input::placeholder {
          color: rgba(23,54,109,.65);
          font-size: clamp(12px, 2.1vw, 16px);
          opacity: 1;
        }

        /* الأزرار */

        .lecture-page .action-buttons {
          width: 100%;

          display: flex;
          justify-content: center;
          align-items: center;

          gap: 14px;
          flex-wrap: wrap;

          margin-top: 42px;
        }

        .lecture-page .action-btn {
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

          box-shadow: 0 4px 10px rgba(3,12,27,.16);

          font-size: 15px;
          font-weight: 800;

          cursor: pointer;

          transition: all .25s ease;
        }

        .lecture-page .action-btn:hover:not(:disabled) {
          transform: translateY(-3px);

          box-shadow: 0 7px 15px rgba(3,12,27,.25);
        }

        .lecture-page .action-btn:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        @media (min-width: 901px) {

          .lecture-page .main-content {
            padding-top: 35px;
          }

          .lecture-page .card-container {
            width: min(100%, 390px);
          }

          .lecture-page .name-input {
            font-size: 16.5px;
          }

        }

        @media (min-width: 600px) and (max-width: 900px) {

          .lecture-page .main-content {
            padding: 30px 18px;
          }

          .lecture-page .page-header {
            max-width: 720px;
          }

          .lecture-page .page-title {
            padding: 0 125px;
            font-size: 21px;
          }

          .lecture-page .page-subtitle {
            padding: 0 125px;
            font-size: 14px;
          }

          .lecture-page .card-container {
            width: min(88%, 350px);
          }

          .lecture-page .name-input {
            font-size: clamp(10.5px, 1.9vw, 14px);
            padding: 0 5px;
          }

        }

        /* الموبايل */

        @media (max-width: 599px) {

          .lecture-page .initial-loader {
            font-size: 20px;
            font-weight: 900;
          }

          .lecture-page .main-content {
            padding: 34px 10px 48px;
          }

          .lecture-page .page-header {
            width: 100%;
            min-height: auto;

            display: flex;
            flex-direction: column;
            align-items: stretch;

            margin-bottom: 36px;
            gap: 20px;
          }

          .lecture-page .home-btn {
            order: 1;

            position: relative;
            top: auto;
            right: auto;

            align-self: flex-start;

            transform: none;

            min-width: 106px;
            width: fit-content;

            padding: 5px 9px;

            font-size: 14px;
          }

          .lecture-page .home-btn:hover {
            transform: translateY(-2px);
          }

          .lecture-page .page-title-group {
            order: 2;
            gap: 8px;
          }

          .lecture-page .page-title {
            width: 100%;
            padding: 0 2px;

            margin: 10px auto 0;

            font-size: clamp(22px, 5.6vw, 26px);
            font-weight: 900;

            line-height: 1.4;
            text-align: center;
          }

          .lecture-page .page-subtitle {
            width: 100%;
            padding: 0 4px;

            margin: 0 auto;

            font-size: 15px;
            font-weight: 800;

            line-height: 1.4;
            text-align: center;
          }

          .lecture-page .card-container {
            width: calc(min(90%, 324px) + 2px);

            margin-top: 16px;

            border-radius: 13px;
          }

          .lecture-page .invitation {
            border-radius: 12px;
          }

          .lecture-page .invitation-background {
            width: 100%;
            height: auto;
          }

          .lecture-page .photo-area {
            border-radius: ${Nl}px;
          }

          .lecture-page .photo-placeholder {
            gap: 6px;
            font-size: clamp(10.5px, 2.8vw, 13px);
            padding: 6px;
          }

          .lecture-page .photo-placeholder svg {
            width: 28px;
            height: 28px;
          }

          .lecture-page .name-input {
            font-size: 17px;
            font-weight: 900;
            padding: 0 3px;
          }

          .lecture-page .name-input::placeholder {
            font-size: 17px;
            font-weight: 900;
            color: rgba(23,54,109,.7);
          }

          .lecture-page .action-buttons {
            gap: 12px;
            margin-top: 79px;
          }

          .lecture-page .action-btn {
            min-width: 142px;
            padding: 12px 17px;
            font-size: 15.5px;
            font-weight: 900;
          }

        }

        @media (max-width: 380px) {

          .lecture-page .main-content {
            padding: 28px 8px 44px;
          }

          .lecture-page .page-header {
            margin-bottom: 32px;
            gap: 18px;
          }

          .lecture-page .home-btn {
            min-width: 100px;
            font-size: 13px;
            padding: 5px 8px;
          }

          .lecture-page .page-title {
            font-size: 21.5px;
            font-weight: 900;
            margin-top: 8px;
          }

          .lecture-page .page-subtitle {
            font-size: 14px;
          }

          .lecture-page .card-container {
            width: calc(min(92%, 298px) + 2px);
            margin-top: 14px;
          }

          .lecture-page .name-input {
            font-size: 15.5px;
            font-weight: 900;
            padding: 0 2px;
          }

          .lecture-page .name-input::placeholder {
            font-size: 15.5px;
          }

          .lecture-page .action-buttons {
            gap: 10px;
            margin-top: 71px;
          }

          .lecture-page .action-btn {
            min-width: 132px;
            font-size: 14.5px;
            padding: 11px 14px;
          }

        }

      `}),(0,k.jsxs)(`div`,{className:`lecture-page`,children:[(0,k.jsx)(`div`,{className:`initial-loader ${o?`is-hidden`:``}`,children:(0,k.jsx)(`span`,{children:`جاري تحميل الصفحة...`})}),(0,k.jsxs)(`div`,{className:`page`,children:[(0,k.jsxs)(`div`,{className:`background-art`,"aria-hidden":`true`,children:[(0,k.jsx)(`div`,{className:`art-glow art-glow-one`}),(0,k.jsx)(`div`,{className:`art-glow art-glow-two`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-one`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-two`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-three`}),(0,k.jsx)(`div`,{className:`art-wave art-wave-four`})]}),(0,k.jsx)(`main`,{className:`main-content`,children:(0,k.jsxs)(`div`,{className:`content-reveal ${o?`is-ready`:``}`,children:[(0,k.jsxs)(`div`,{className:`page-header`,children:[(0,k.jsxs)(`button`,{type:`button`,className:`home-btn`,onClick:()=>e(`/Invitations`),children:[(0,k.jsxs)(`svg`,{className:`home-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,k.jsx)(`path`,{d:`m3 10 9-7 9 7`}),(0,k.jsx)(`path`,{d:`M5 9v11h14V9`}),(0,k.jsx)(`path`,{d:`M9 20v-6h6v6`})]}),(0,k.jsx)(`span`,{children:`العودة للدعوات`})]}),(0,k.jsxs)(`div`,{className:`page-title-group`,children:[(0,k.jsx)(`h1`,{className:`page-title`,children:`دعوة محاضرة تحديات الأمن القومي ومستقبل الشباب`}),(0,k.jsx)(`p`,{className:`page-subtitle`,children:`ارفع صورتك واكتب اسمك ثلاثي`})]})]}),(0,k.jsxs)(`div`,{className:`card-container`,ref:i,children:[(0,k.jsxs)(`div`,{className:`invitation`,children:[(0,k.jsx)(`img`,{className:`invitation-background`,src:kl,alt:`دعوة محاضرة تحديات الأمن القومي ومستقبل الشباب`}),(0,k.jsxs)(`div`,{className:`photo-area`,ref:r,children:[!c&&(0,k.jsxs)(`button`,{type:`button`,className:`photo-placeholder`,onClick:()=>t.current?.click(),children:[(0,k.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`13`,r:`3.5`})]}),(0,k.jsx)(`span`,{children:`اضغط لرفع الصورة`})]}),c&&(0,k.jsx)(`img`,{className:`user-photo`,src:c,alt:`صورتك داخل الدعوة`})]}),(0,k.jsx)(`div`,{className:`name-area`,children:(0,k.jsx)(`input`,{ref:n,className:`name-input`,type:`text`,maxLength:50,placeholder:`اكتب اسمك هنا`,value:u,onChange:e=>d(Fl(e.target.value)),"aria-label":`الاسم الثلاثي على الدعوة`})})]}),(0,k.jsx)(`input`,{ref:t,type:`file`,accept:`image/*`,hidden:!0,onChange:g})]}),(0,k.jsxs)(`div`,{className:`action-buttons`,children:[(0,k.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(f||m)){p(!0);try{let e=await b();if(!e)return;let t=await x(e),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`دعوة-محاضرة-تحديات-الأمن-القومي.png`,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{URL.revokeObjectURL(n)},3e3)}catch(e){console.error(e),alert(`حدثت مشكلة أثناء تجهيز الدعوة.`)}finally{p(!1)}}},disabled:!c||f||m,children:f?`جاري التحميل...`:`تنزيل الدعوة`}),(0,k.jsx)(`button`,{type:`button`,className:`action-btn`,onClick:async()=>{if(!(f||m)){if(!navigator.share)alert(`المشاركة المباشرة غير متاحة على هذا المتصفح. يمكنك تنزيل الدعوة ومشاركتها من جهازك.`);else{h(!0);try{let e=await b();if(!e)return;let t=await x(e),n=new File([t],`دعوة-محاضرة-تحديات-الأمن-القومي.png`,{type:`image/png`});if(navigator.canShare&&!navigator.canShare({files:[n]})){alert(`هذا الجهاز لا يدعم مشاركة الصورة مباشرة. يمكنك تنزيل الدعوة أولًا.`);return}await navigator.share({title:`دعوة محاضرة تحديات الأمن القومي ومستقبل الشباب`,text:`دعوتي لحضور المحاضرة`,files:[n]})}catch(e){e.name!==`AbortError`&&(console.error(e),alert(`تعذرت مشاركة الدعوة. يمكنك تنزيلها بدلًا من ذلك.`))}finally{h(!1)}}}},disabled:!c||f||m,children:m?`جاري المشاركة...`:`مشاركة الدعوة`})]})]})})]})]})]})}function Rl(){return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Yn,{}),(0,k.jsx)(`main`,{children:(0,k.jsx)(Jt,{})}),(0,k.jsx)(Xn,{})]})}function zl(){return(0,k.jsx)(Fn,{children:(0,k.jsx)(Zt,{children:(0,k.jsxs)(Yt,{element:(0,k.jsx)(Rl,{}),children:[(0,k.jsx)(Yt,{path:`/`,element:(0,k.jsx)(tr,{})}),(0,k.jsx)(Yt,{path:`/volunteer`,element:(0,k.jsx)(Dc,{})}),(0,k.jsx)(Yt,{path:`/corruption`,element:(0,k.jsx)(Jc,{})}),(0,k.jsx)(Yt,{path:`/disability`,element:(0,k.jsx)(hl,{})}),(0,k.jsx)(Yt,{path:`/humanrights`,element:(0,k.jsx)(Ol,{})}),(0,k.jsx)(Yt,{path:`/lecture`,element:(0,k.jsx)(Ll,{})})]})})})}(0,y.createRoot)(document.getElementById(`root`)).render((0,k.jsx)(v.StrictMode,{children:(0,k.jsx)(zl,{})}));export{l as t};