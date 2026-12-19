const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/initialFX-DQlXBNlu.js","assets/Navbar-Ddxf6r-G.js","assets/react-vendor-F9Y4d3HK.js","assets/ScrollTrigger-D1XJUMov.js","assets/gsap-vendor-Bt4V-43y.js","assets/Navbar-wB6fHtnG.css","assets/index-VFQO2E_j.js","assets/three-core-VUtVnaB6.js","assets/MainContainer-C8Q5WToE.js","assets/MainContainer-B0Q0xQdx.css"])))=>i.map(i=>d[i]);
import{r as f,a as ee}from"./react-vendor-F9Y4d3HK.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function l(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(r){if(r.ep)return;r.ep=!0;const a=l(r);fetch(r.href,a)}})();var G={exports:{}},L={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var te=f,ne=Symbol.for("react.element"),re=Symbol.for("react.fragment"),ae=Object.prototype.hasOwnProperty,oe=te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,se={key:!0,ref:!0,__self:!0,__source:!0};function W(n,e,l){var o,r={},a=null,s=null;l!==void 0&&(a=""+l),e.key!==void 0&&(a=""+e.key),e.ref!==void 0&&(s=e.ref);for(o in e)ae.call(e,o)&&!se.hasOwnProperty(o)&&(r[o]=e[o]);if(n&&n.defaultProps)for(o in e=n.defaultProps,e)r[o]===void 0&&(r[o]=e[o]);return{$$typeof:ne,type:n,key:a,ref:s,props:r,_owner:oe.current}}L.Fragment=re;L.jsx=W;L.jsxs=W;G.exports=L;var t=G.exports,B,A=ee;B=A.createRoot,A.hydrateRoot;const ie="modulepreload",le=function(n){return"/"+n},D={},I=function(e,l,o){let r=Promise.resolve();if(l&&l.length>0){document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),i=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));r=Promise.allSettled(l.map(u=>{if(u=le(u),u in D)return;D[u]=!0;const c=u.endsWith(".css"),m=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${m}`))return;const h=document.createElement("link");if(h.rel=c?"stylesheet":ie,c||(h.as="script"),h.crossOrigin="",h.href=u,i&&h.setAttribute("nonce",i),document.head.appendChild(h),c)return new Promise((b,p)=>{h.addEventListener("load",b),h.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${u}`)))})}))}function a(s){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=s,window.dispatchEvent(i),!i.defaultPrevented)throw s}return r.then(s=>{for(const i of s||[])i.status==="rejected"&&a(i.reason);return e().catch(a)})};var z={};function ce(n){if(typeof window>"u")return;const e=document.createElement("style");return e.setAttribute("type","text/css"),e.innerHTML=n,document.head.appendChild(e),n}Object.defineProperty(z,"__esModule",{value:!0});var d=f;function de(n){return n&&typeof n=="object"&&"default"in n?n:{default:n}}var g=de(d);ce(`.rfm-marquee-container {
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
}`);const ue=d.forwardRef(function({style:e={},className:l="",autoFill:o=!1,play:r=!0,pauseOnHover:a=!1,pauseOnClick:s=!1,direction:i="left",speed:u=50,delay:c=0,loop:m=0,gradient:h=!1,gradientColor:b="white",gradientWidth:p=200,onFinish:U,onCycleComplete:X,onMount:q,children:_},Y){const[R,V]=d.useState(0),[S,J]=d.useState(0),[N,O]=d.useState(1),[P,K]=d.useState(!1),Z=d.useRef(null),y=Y||Z,E=d.useRef(null),j=d.useCallback(()=>{if(E.current&&y.current){const v=y.current.getBoundingClientRect(),M=E.current.getBoundingClientRect();let x=v.width,w=M.width;(i==="up"||i==="down")&&(x=v.height,w=M.height),O(o&&x&&w&&w<x?Math.ceil(x/w):1),V(x),J(w)}},[o,y,i]);d.useEffect(()=>{if(P&&(j(),E.current&&y.current)){const v=new ResizeObserver(()=>j());return v.observe(y.current),v.observe(E.current),()=>{v&&v.disconnect()}}},[j,y,P]),d.useEffect(()=>{j()},[j,_]),d.useEffect(()=>{K(!0)},[]),d.useEffect(()=>{typeof q=="function"&&q()},[]);const T=d.useMemo(()=>o?S*N/u:S<R?R/u:S/u,[o,R,S,N,u]),H=d.useMemo(()=>Object.assign(Object.assign({},e),{"--pause-on-hover":!r||a?"paused":"running","--pause-on-click":!r||a&&!s||s?"paused":"running","--width":i==="up"||i==="down"?"100vh":"100%","--transform":i==="up"?"rotate(-90deg)":i==="down"?"rotate(90deg)":"none"}),[e,r,a,s,i]),Q=d.useMemo(()=>({"--gradient-color":b,"--gradient-width":typeof p=="number"?`${p}px`:p}),[b,p]),k=d.useMemo(()=>({"--play":r?"running":"paused","--direction":i==="left"?"normal":"reverse","--duration":`${T}s`,"--delay":`${c}s`,"--iteration-count":m?`${m}`:"infinite","--min-width":o?"auto":"100%"}),[r,i,T,c,m,o]),C=d.useMemo(()=>({"--transform":i==="up"?"rotate(90deg)":i==="down"?"rotate(-90deg)":"none"}),[i]),$=d.useCallback(v=>[...Array(Number.isFinite(v)&&v>=0?v:0)].map((M,x)=>g.default.createElement(d.Fragment,{key:x},d.Children.map(_,w=>g.default.createElement("div",{style:C,className:"rfm-child"},w)))),[C,_]);return P?g.default.createElement("div",{ref:y,style:H,className:"rfm-marquee-container "+l},h&&g.default.createElement("div",{style:Q,className:"rfm-overlay"}),g.default.createElement("div",{className:"rfm-marquee",style:k,onAnimationIteration:X,onAnimationEnd:U},g.default.createElement("div",{className:"rfm-initial-child-container",ref:E},d.Children.map(_,v=>g.default.createElement("div",{style:C,className:"rfm-child"},v))),$(N-1)),g.default.createElement("div",{className:"rfm-marquee",style:k},$(N))):null});var fe=z.default=ue;const me=({percent:n})=>{const{setIsLoading:e}=pe(),[l,o]=f.useState(!1),[r,a]=f.useState(!1),[s,i]=f.useState(!1);f.useEffect(()=>{if(n<100)return;const c=setTimeout(()=>{o(!0)},600),m=setTimeout(()=>{a(!0)},1600);return()=>{clearTimeout(c),clearTimeout(m)}},[n]),f.useEffect(()=>{I(()=>import("./initialFX-DQlXBNlu.js"),__vite__mapDeps([0,1,2,3,4,5])).then(c=>{r&&(i(!0),setTimeout(()=>{c.initialFX&&c.initialFX(),e(!1)},900))})},[r,e]);function u(c){const{currentTarget:m}=c,h=m.getBoundingClientRect(),b=c.clientX-h.left,p=c.clientY-h.top;m.style.setProperty("--mouse-x",`${b}px`),m.style.setProperty("--mouse-y",`${p}px`)}return t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"loading-header",children:[t.jsx("a",{href:"#landingDiv",className:"loader-title","aria-label":"Sanket Ghorai Home","data-cursor":"disable",children:"SG"}),t.jsx("div",{className:`loaderGame ${s&&"loader-out"}`,children:t.jsxs("div",{className:"loaderGame-container",children:[t.jsx("div",{className:"loaderGame-in",children:[...Array(27)].map((c,m)=>t.jsx("div",{className:"loaderGame-line"},m))}),t.jsx("div",{className:"loaderGame-ball"})]})})]}),t.jsxs("div",{className:"loading-screen",children:[t.jsx("div",{className:"loading-marquee",children:t.jsxs(fe,{children:[t.jsx("span",{children:" Full Stack Developer"})," ",t.jsx("span",{children:"Software Engineer"}),t.jsx("span",{children:" Full Stack Developer"})," ",t.jsx("span",{children:"Software Engineer"})]})}),t.jsxs("div",{className:`loading-wrap ${s&&"loading-clicked"}`,onMouseMove:c=>u(c),children:[t.jsx("div",{className:"loading-hover"}),t.jsxs("div",{className:`loading-button ${l&&"loading-complete"}`,children:[t.jsxs("div",{className:"loading-container",children:[t.jsx("div",{className:"loading-content",children:t.jsxs("div",{className:"loading-content-in",children:["Loading ",t.jsxs("span",{children:[n,"%"]})]})}),t.jsx("div",{className:"loading-box"})]}),t.jsx("div",{className:"loading-content2",children:t.jsx("span",{children:"Welcome"})})]})]})]})]})},be=n=>{let e=0,l=setInterval(()=>{if(e<=50){let a=Math.round(Math.random()*5);e=e+a,n(e)}else clearInterval(l),l=setInterval(()=>{e=e+Math.round(Math.random()),n(e),e>91&&clearInterval(l)},2e3)},100);function o(){clearInterval(l),n(100)}function r(){return new Promise(a=>{clearInterval(l),l=setInterval(()=>{e<100?(e++,n(e)):(a(e),clearInterval(l))},2)})}return{loaded:r,percent:e,clear:o}},he=()=>typeof navigator>"u"?!1:/bot|googlebot|google-inspectiontool|storebot-google|adsbot-google|crawler|spider|bingbot|applebot|duckduckbot|yandex|baiduspider|slurp|lighthouse|pagespeed|headlesschrome|prerender/i.test(navigator.userAgent),Ee=()=>{if(typeof document>"u")return!1;try{const n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl")||n.getContext("experimental-webgl")))}catch{return!1}},F=f.createContext(null),ve=({children:n})=>{const e=he(),[l,o]=f.useState(!e),[r,a]=f.useState(e?100:0),s={isLoading:l,setIsLoading:o,setLoading:a};return f.useEffect(()=>{var u;if(e){document.body.style.overflowY="auto",(u=document.getElementsByTagName("main")[0])==null||u.classList.add("main-active");return}const i=setTimeout(()=>{var c;document.body.style.overflowY="auto",(c=document.getElementsByTagName("main")[0])==null||c.classList.add("main-active"),o(!1)},8e3);return()=>clearTimeout(i)},[e]),t.jsxs(F.Provider,{value:s,children:[l&&t.jsx(me,{percent:r}),t.jsx("main",{className:"main-body",children:n})]})},pe=()=>{const n=f.useContext(F);if(!n)throw new Error("useLoading must be used within a LoadingProvider");return n},ge=f.lazy(()=>I(()=>import("./index-VFQO2E_j.js"),__vite__mapDeps([6,2,7,4,3]))),ye=f.lazy(()=>I(()=>import("./MainContainer-C8Q5WToE.js").then(n=>n.e),__vite__mapDeps([8,2,1,3,4,5,9]))),xe=()=>t.jsx(t.Fragment,{children:t.jsx(ve,{children:t.jsx(f.Suspense,{children:t.jsx(ye,{children:t.jsx(f.Suspense,{children:t.jsx(ge,{})})})})})});B(document.getElementById("root")).render(t.jsx(f.StrictMode,{children:t.jsx(xe,{})}));export{I as _,Ee as h,he as i,t as j,be as s,pe as u};
