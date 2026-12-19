const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/initialFX-DAvyf1Ob.js","assets/Navbar-DxlbakrK.js","assets/react-vendor-F9Y4d3HK.js","assets/ScrollTrigger-D1XJUMov.js","assets/gsap-vendor-Bt4V-43y.js","assets/Navbar-wB6fHtnG.css","assets/index-CtO935ZO.js","assets/three-core-VUtVnaB6.js","assets/MainContainer-CymOt9Gl.js","assets/MainContainer-BAiTUFtq.css"])))=>i.map(i=>d[i]);
import{r as f,a as te}from"./react-vendor-F9Y4d3HK.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function l(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(r){if(r.ep)return;r.ep=!0;const o=l(r);fetch(r.href,o)}})();var G={exports:{}},L={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ne=f,re=Symbol.for("react.element"),ae=Symbol.for("react.fragment"),oe=Object.prototype.hasOwnProperty,se=ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ie={key:!0,ref:!0,__self:!0,__source:!0};function W(t,e,l){var a,r={},o=null,s=null;l!==void 0&&(o=""+l),e.key!==void 0&&(o=""+e.key),e.ref!==void 0&&(s=e.ref);for(a in e)oe.call(e,a)&&!ie.hasOwnProperty(a)&&(r[a]=e[a]);if(t&&t.defaultProps)for(a in e=t.defaultProps,e)r[a]===void 0&&(r[a]=e[a]);return{$$typeof:re,type:t,key:o,ref:s,props:r,_owner:se.current}}L.Fragment=ae;L.jsx=W;L.jsxs=W;G.exports=L;var n=G.exports,B,$=te;B=$.createRoot,$.hydrateRoot;const le="modulepreload",ce=function(t){return"/"+t},D={},I=function(e,l,a){let r=Promise.resolve();if(l&&l.length>0){document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),i=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));r=Promise.allSettled(l.map(u=>{if(u=ce(u),u in D)return;D[u]=!0;const c=u.endsWith(".css"),m=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${m}`))return;const h=document.createElement("link");if(h.rel=c?"stylesheet":le,c||(h.as="script"),h.crossOrigin="",h.href=u,i&&h.setAttribute("nonce",i),document.head.appendChild(h),c)return new Promise((b,p)=>{h.addEventListener("load",b),h.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${u}`)))})}))}function o(s){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=s,window.dispatchEvent(i),!i.defaultPrevented)throw s}return r.then(s=>{for(const i of s||[])i.status==="rejected"&&o(i.reason);return e().catch(o)})};var z={};function de(t){if(typeof window>"u")return;const e=document.createElement("style");return e.setAttribute("type","text/css"),e.innerHTML=t,document.head.appendChild(e),t}Object.defineProperty(z,"__esModule",{value:!0});var d=f;function ue(t){return t&&typeof t=="object"&&"default"in t?t:{default:t}}var g=ue(d);de(`.rfm-marquee-container {
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  position: relative;
  width: var(--width);
  transform: var(--transform);
}
.rfm-marquee-container:hover div {
  animation-play-state: var(--pause-on-hover);
}
.rfm-marquee-container:active div {
  animation-play-state: var(--pause-on-click);
}

.rfm-overlay {
  position: absolute;
  width: 100%;
  height: 100%;
}
.rfm-overlay::before, .rfm-overlay::after {
  background: linear-gradient(to right, var(--gradient-color), rgba(255, 255, 255, 0));
  content: "";
  height: 100%;
  position: absolute;
  width: var(--gradient-width);
  z-index: 2;
  pointer-events: none;
  touch-action: none;
}
.rfm-overlay::after {
  right: 0;
  top: 0;
  transform: rotateZ(180deg);
}
.rfm-overlay::before {
  left: 0;
  top: 0;
}

.rfm-marquee {
  flex: 0 0 auto;
  min-width: var(--min-width);
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);
  animation-play-state: var(--play);
  animation-delay: var(--delay);
  animation-direction: var(--direction);
}
@keyframes scroll {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-100%);
  }
}

.rfm-initial-child-container {
  flex: 0 0 auto;
  display: flex;
  min-width: auto;
  flex-direction: row;
  align-items: center;
}

.rfm-child {
  transform: var(--transform);
}`);const fe=d.forwardRef(function({style:e={},className:l="",autoFill:a=!1,play:r=!0,pauseOnHover:o=!1,pauseOnClick:s=!1,direction:i="left",speed:u=50,delay:c=0,loop:m=0,gradient:h=!1,gradientColor:b="white",gradientWidth:p=200,onFinish:X,onCycleComplete:Y,onMount:q,children:_},V){const[R,J]=d.useState(0),[S,K]=d.useState(0),[N,T]=d.useState(1),[P,Z]=d.useState(!1),H=d.useRef(null),y=V||H,E=d.useRef(null),j=d.useCallback(()=>{if(E.current&&y.current){const v=y.current.getBoundingClientRect(),C=E.current.getBoundingClientRect();let x=v.width,w=C.width;(i==="up"||i==="down")&&(x=v.height,w=C.height),T(a&&x&&w&&w<x?Math.ceil(x/w):1),J(x),K(w)}},[a,y,i]);d.useEffect(()=>{if(P&&(j(),E.current&&y.current)){const v=new ResizeObserver(()=>j());return v.observe(y.current),v.observe(E.current),()=>{v&&v.disconnect()}}},[j,y,P]),d.useEffect(()=>{j()},[j,_]),d.useEffect(()=>{Z(!0)},[]),d.useEffect(()=>{typeof q=="function"&&q()},[]);const O=d.useMemo(()=>a?S*N/u:S<R?R/u:S/u,[a,R,S,N,u]),Q=d.useMemo(()=>Object.assign(Object.assign({},e),{"--pause-on-hover":!r||o?"paused":"running","--pause-on-click":!r||o&&!s||s?"paused":"running","--width":i==="up"||i==="down"?"100vh":"100%","--transform":i==="up"?"rotate(-90deg)":i==="down"?"rotate(90deg)":"none"}),[e,r,o,s,i]),ee=d.useMemo(()=>({"--gradient-color":b,"--gradient-width":typeof p=="number"?`${p}px`:p}),[b,p]),A=d.useMemo(()=>({"--play":r?"running":"paused","--direction":i==="left"?"normal":"reverse","--duration":`${O}s`,"--delay":`${c}s`,"--iteration-count":m?`${m}`:"infinite","--min-width":a?"auto":"100%"}),[r,i,O,c,m,a]),M=d.useMemo(()=>({"--transform":i==="up"?"rotate(90deg)":i==="down"?"rotate(-90deg)":"none"}),[i]),k=d.useCallback(v=>[...Array(Number.isFinite(v)&&v>=0?v:0)].map((C,x)=>g.default.createElement(d.Fragment,{key:x},d.Children.map(_,w=>g.default.createElement("div",{style:M,className:"rfm-child"},w)))),[M,_]);return P?g.default.createElement("div",{ref:y,style:Q,className:"rfm-marquee-container "+l},h&&g.default.createElement("div",{style:ee,className:"rfm-overlay"}),g.default.createElement("div",{className:"rfm-marquee",style:A,onAnimationIteration:Y,onAnimationEnd:X},g.default.createElement("div",{className:"rfm-initial-child-container",ref:E},d.Children.map(_,v=>g.default.createElement("div",{style:M,className:"rfm-child"},v))),k(N-1)),g.default.createElement("div",{className:"rfm-marquee",style:A},k(N))):null});var me=z.default=fe;const he=({percent:t})=>{const{setIsLoading:e}=ge(),[l,a]=f.useState(!1),[r,o]=f.useState(!1),[s,i]=f.useState(!1);f.useEffect(()=>{if(t<100)return;const c=setTimeout(()=>{a(!0)},600),m=setTimeout(()=>{o(!0)},1600);return()=>{clearTimeout(c),clearTimeout(m)}},[t]),f.useEffect(()=>{I(()=>import("./initialFX-DAvyf1Ob.js"),__vite__mapDeps([0,1,2,3,4,5])).then(c=>{r&&(i(!0),setTimeout(()=>{c.initialFX&&c.initialFX(),e(!1)},900))})},[r,e]);function u(c){const{currentTarget:m}=c,h=m.getBoundingClientRect(),b=c.clientX-h.left,p=c.clientY-h.top;m.style.setProperty("--mouse-x",`${b}px`),m.style.setProperty("--mouse-y",`${p}px`)}return n.jsxs(n.Fragment,{children:[n.jsxs("div",{className:"loading-header",children:[n.jsx("a",{href:"#landingDiv",className:"loader-title","aria-label":"Sanket Ghorai Home","data-cursor":"disable",children:"SG"}),n.jsx("div",{className:`loaderGame ${s&&"loader-out"}`,children:n.jsxs("div",{className:"loaderGame-container",children:[n.jsx("div",{className:"loaderGame-in",children:[...Array(27)].map((c,m)=>n.jsx("div",{className:"loaderGame-line"},m))}),n.jsx("div",{className:"loaderGame-ball"})]})})]}),n.jsxs("div",{className:"loading-screen",children:[n.jsx("div",{className:"loading-marquee",children:n.jsxs(me,{children:[n.jsx("span",{children:" Full Stack Developer"})," ",n.jsx("span",{children:"Software Engineer"}),n.jsx("span",{children:" Full Stack Developer"})," ",n.jsx("span",{children:"Software Engineer"})]})}),n.jsxs("div",{className:`loading-wrap ${s&&"loading-clicked"}`,onMouseMove:c=>u(c),children:[n.jsx("div",{className:"loading-hover"}),n.jsxs("div",{className:`loading-button ${l&&"loading-complete"}`,children:[n.jsxs("div",{className:"loading-container",children:[n.jsx("div",{className:"loading-content",children:n.jsxs("div",{className:"loading-content-in",children:["Loading ",n.jsxs("span",{children:[t,"%"]})]})}),n.jsx("div",{className:"loading-box"})]}),n.jsx("div",{className:"loading-content2",children:n.jsx("span",{children:"Welcome"})})]})]})]})]})},Ee=t=>{let e=0,l=setInterval(()=>{if(e<=50){let o=Math.round(Math.random()*5);e=e+o,t(e)}else clearInterval(l),l=setInterval(()=>{e=e+Math.round(Math.random()),t(e),e>91&&clearInterval(l)},2e3)},100);function a(){clearInterval(l),t(100)}function r(){return new Promise(o=>{clearInterval(l),l=setInterval(()=>{e<100?(e++,t(e)):(o(e),clearInterval(l))},2)})}return{loaded:r,percent:e,clear:a}},F=()=>typeof navigator>"u"?!1:/bot|googlebot|google-inspectiontool|storebot-google|adsbot-google|crawler|spider|bingbot|applebot|duckduckbot|yandex|baiduspider|slurp|lighthouse|pagespeed|headlesschrome|prerender/i.test(navigator.userAgent),ve=()=>{if(typeof document>"u")return!1;try{const t=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(t.getContext("webgl")||t.getContext("experimental-webgl")))}catch{return!1}},je=()=>{var a;if(typeof window>"u"||F()||!ve()||(a=window.matchMedia)!=null&&a.call(window,"(prefers-reduced-motion: reduce)").matches)return"lite";const t=navigator.hardwareConcurrency??4,e=navigator.deviceMemory??4;return/iPhone|iPad|iPod/i.test(navigator.userAgent)||t>=4&&e>=3?"full":"lite"},U=f.createContext(null),pe=({children:t})=>{const e=F(),[l,a]=f.useState(!e),[r,o]=f.useState(e?100:0),s={isLoading:l,setIsLoading:a,setLoading:o};return f.useEffect(()=>{var u;if(e){document.body.style.overflowY="auto",(u=document.getElementsByTagName("main")[0])==null||u.classList.add("main-active");return}const i=setTimeout(()=>{var c;document.body.style.overflowY="auto",(c=document.getElementsByTagName("main")[0])==null||c.classList.add("main-active"),a(!1)},8e3);return()=>clearTimeout(i)},[e]),n.jsxs(U.Provider,{value:s,children:[l&&n.jsx(he,{percent:r}),n.jsx("main",{className:"main-body",children:t})]})},ge=()=>{const t=f.useContext(U);if(!t)throw new Error("useLoading must be used within a LoadingProvider");return t},ye=f.lazy(()=>I(()=>import("./index-CtO935ZO.js"),__vite__mapDeps([6,2,7,4,3]))),xe=f.lazy(()=>I(()=>import("./MainContainer-CymOt9Gl.js").then(t=>t.e),__vite__mapDeps([8,2,1,3,4,5,9]))),we=()=>n.jsx(n.Fragment,{children:n.jsx(pe,{children:n.jsx(f.Suspense,{children:n.jsx(xe,{children:n.jsx(f.Suspense,{children:n.jsx(ye,{})})})})})});B(document.getElementById("root")).render(n.jsx(f.StrictMode,{children:n.jsx(we,{})}));export{I as _,je as g,ve as h,F as i,n as j,Ee as s,ge as u};
