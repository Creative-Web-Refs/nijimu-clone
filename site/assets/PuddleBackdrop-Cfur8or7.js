import{r as n,bT as bn,j as i,q as xn,S as Bt,C as Xt,f as Vt,J as Ut,aY as Rn,bU as Sn,bV as Tn,Z as vn,bW as Te,br as Xe,bx as Mn,d as ve,bX as _n,bY as En,bZ as kt,b_ as kn,b$ as Cn,c0 as Ln,c1 as $n,ak as Ve,c2 as Pn,c3 as An,ac as In,c4 as jn,c5 as Nn,B as Yn,aa as Fn,c as On,c6 as zn,aC as Gn,c7 as Je,c8 as Ct,c9 as Wn,z as Lt,ad as Hn,G as qt}from"./index-BlnYIBSr.js";import{S as Dn}from"./SceneViewer-BQ80f4RC.js";import{w as Bn}from"./useArtifactGeometry-B5HureYC.js";const Xn=n.createContext(null),Kt="nijimu.galleryVariant";function ks(){try{if(sessionStorage.getItem(Kt)==="morph")return"morph"}catch{}return"dive"}function Cs(r){try{sessionStorage.setItem(Kt,r)}catch{}}function Vn(r){return r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2}const Ls={diveMs:850,zoom:0,blur:.0085,wash:.3},W={diveMs:1700,surfaceMs:1300,reducedMs:700,ease:Vn,zoom:.8,blur:.028,wash:.5,gallerySimTimeScale:.35,arrowRippleStrength:.3,artifactWashOpacity:.42,artifactWashLift:.22,artifactWashFadeMs:1100,artifactResolveMs:1800};let $t=!1;const Un=new Set;function qn(r){r!==$t&&($t=r,Un.forEach(o=>o()))}const Zt=1600,Jt=260,Kn=150,Me=[.32,.85],Pt=1.1,At=[50,60];function Qt(r,o){const s=[1,3,5].map(C=>parseInt(o.slice(C,C+2),16)).join(", "),c=bn(),h=typeof window>"u"?1:Math.max(1,window.devicePixelRatio||1),m=`${(256/h).toFixed(2)}px ${(256/h).toFixed(2)}px`,w=`linear-gradient(90deg, #000 ${At[0]}%, transparent ${At[1]}%)`,b=C=>`
    -webkit-mask-image: ${w}, url(${c}); mask-image: ${w}, url(${c});
    -webkit-mask-size: 220% 100%, ${m}; mask-size: 220% 100%, ${m};
    -webkit-mask-repeat: no-repeat, repeat; mask-repeat: no-repeat, repeat;
    -webkit-mask-position: ${C} 0, 0 0; mask-position: ${C} 0, 0 0;
    -webkit-mask-composite: source-over; mask-composite: add;`;return`
    @keyframes ${r} {
      from {
        opacity: 0; color: rgba(${s}, .45); filter: blur(${Pt}px);
        text-shadow: 0 0 ${Me[0]}em rgba(${s}, .45), 0 0 ${Me[1]}em rgba(${s}, .22);
        ${b("100%")}
      }
      35% { opacity: .9; }
      /* the halo draws back into the letters ahead of the front, so the ink the front
         fills reads as the word, not as a smudge round it */
      55% {
        color: rgba(${s}, .8); filter: blur(${(Pt*.25).toFixed(2)}px);
        text-shadow: 0 0 ${(Me[0]*.35).toFixed(2)}em rgba(${s}, .18), 0 0 ${(Me[1]*.35).toFixed(2)}em rgba(${s}, .06);
      }
      to {
        opacity: 1; color: rgba(${s}, 1); filter: blur(0px);
        text-shadow: 0 0 0 rgba(${s}, 0), 0 0 0 rgba(${s}, 0);
        ${b("0%")}
      }
    }`}function Zn(r,o,s,c,h){var w;const m=typeof window<"u"&&!!((w=window.matchMedia)!=null&&w.call(window,"(prefers-reduced-motion: reduce)").matches);return{display:"block",padding:"0.5em 0",marginTop:o===0?"-0.5em":"-1em",marginBottom:o===s-1?"-0.5em":0,opacity:c||m?void 0:0,animation:c&&!m?`${r} ${Zt}ms ease-in-out ${h+o*Jt}ms backwards`:"none"}}function $s({lines:r,ink:o,name:s,play:c,delayMs:h=0}){const m=n.useMemo(()=>Qt(s,o),[s,o]);return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:m}),r.map((w,b)=>i.jsx("span",{style:Zn(s,b,r.length,c,h),children:w},b))]})}const _e=Je,Jn=900,It=2600,Ue=950,jt=110,qe=80,Nt=720,Qn=80,Yt=5e3,es=450,ts=.62,ns=.075,ss=.02,as=36,rs=54;function en(r){return r.w<=600?rs:r.h*ss+as}function os(){const[r,o]=n.useState(()=>({w:window.innerWidth,h:window.innerHeight}));return n.useEffect(()=>{const s=()=>o({w:window.innerWidth,h:window.innerHeight});return window.addEventListener("resize",s),()=>window.removeEventListener("resize",s)},[]),r}function is(r){const o=C=>parseInt(r.slice(C,C+2),16),[s,c,h]=[o(1),o(3),o(5)],m=.299*s+.587*c+.114*h,w=W.artifactWashLift,b=C=>{const P=Math.min(Math.max(m+(C-m)*2.2,0),255);return Math.round(P+(255-P)*w)};return`rgb(${b(s)}, ${b(c)}, ${b(h)})`}const cs=1200,Ke=new Set,ls={color:Xt,margin:0,fontFamily:Bt,fontStyle:"italic",fontWeight:400,fontSize:"clamp(12.5px, 1.015vw, 15.5px)",letterSpacing:xn,lineHeight:1.35,textAlign:"center"},us={color:"#999",margin:0,fontFamily:Vt,fontStyle:"normal",fontWeight:400,fontSize:"clamp(11px, 0.9vw, 14px)",lineHeight:1.35,textAlign:"center"},Ft=24,fs=()=>Gn().timing.transcriptDwellMs,Ot={...qt,margin:"1.6em auto 0",maxWidth:"60ch",lineHeight:1.45,letterSpacing:Hn,textAlign:"center",textWrap:"pretty",transition:`opacity ${Lt}ms ease, filter ${Lt}ms ease`},ds={6:"64ch"},hs=72,zt=350,Gt=200,ms=3;function ps(r){var c;const o=[];let s="";for(const h of r){const m=s?`${s} ${h}`:h;(((c=h.match(/[\p{L}\p{N}]/gu))==null?void 0:c.length)??0)<ms?s=m:(o.push(m),s="")}return s&&(o.length?o[o.length-1]+=` ${s}`:o.push(s)),o}function ys({text:r,visible:o,floorY:s,width:c}){var I;const h=n.useRef(null),m=n.useRef(null),[w,b]=n.useState(null),C=n.useMemo(()=>ps(r.split(/\s+/).filter(Boolean)),[r]),[P,J]=n.useState([r]);n.useLayoutEffect(()=>{const x=m.current;if(!x)return;const y=()=>{var d;const A=[];let j=null;for(const l of x.children){const k=((d=l.textContent)==null?void 0:d.trim())??"";j===null||Math.abs(l.offsetTop-j)>2?(A.push(k),j=l.offsetTop):A[A.length-1]+=` ${k}`}J(l=>l.length===A.length&&l.every((k,K)=>k===A[K])?l:A)};y();const g=new ResizeObserver(y);return g.observe(x),()=>g.disconnect()},[C]),n.useLayoutEffect(()=>{var j;const x=h.current;if(!x)return;const y=x.getBoundingClientRect().top,g=Math.max(0,s-y),A=((j=m.current)==null?void 0:j.offsetHeight)??x.scrollHeight;b(A>g+1?g:null)},[P,s,o]);const B="linear-gradient(to bottom, #000 calc(100% - 3.2em), transparent)",N=typeof window<"u"&&((I=window.matchMedia)==null?void 0:I.call(window,"(prefers-reduced-motion: reduce)").matches),S=n.useMemo(()=>Qt("transcriptInkLine",qt.color),[]);return i.jsxs("div",{"data-trail-ignore":!0,style:{position:"relative"},children:[i.jsx("style",{children:S}),i.jsx("p",{ref:m,"aria-hidden":!0,style:{...Ot,...c?{maxWidth:c}:{},position:"absolute",left:0,right:0,top:0,visibility:"hidden",pointerEvents:"none"},children:C.map((x,y)=>i.jsxs(n.Fragment,{children:[i.jsx("span",{style:{whiteSpace:"nowrap"},children:x}),y<C.length-1?" ":""]},y))}),i.jsx("p",{ref:h,style:{...Ot,...c?{maxWidth:c}:{},display:"flow-root",opacity:o?1:0,...w!==null?{maxHeight:w,overflow:"hidden",maskImage:B,WebkitMaskImage:B}:{}},children:P.map((x,y,g)=>i.jsx("span",{style:{display:"block",textAlign:"center",padding:"0.5em 0",marginTop:y===0?"-0.5em":"-1em",marginBottom:y===g.length-1?"-0.5em":0,animation:o&&!N?`transcriptInkLine ${Zt}ms ease-in-out ${Kn+y*Jt}ms backwards`:"none"},children:x},y))})]})}const Ps="0.8em",gs="0.56em";function ws({title:r,year:o}){return i.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center"},children:[i.jsx("div",{style:{marginBottom:gs},children:i.jsx("span",{style:{...ls,display:"inline-block",whiteSpace:"pre-line"},children:r})}),i.jsx("span",{style:{...us,display:"inline-block"},children:o})]})}function As({items:r,activeIdx:o,phase:s,reducedMotion:c,onNavigate:h,onExit:m,onOverscrollExit:w,caption:b,exitOnBackdropClick:C=!1,onToggleGrid:P,toggleIcon:J="view",showTimeScale:B=!0,showArrows:N=!0,waterEffect:S=!0,neighborsVisible:I=!0,arrival:x="resolve",inkArrival:y,pondDeparture:g=0,hideHeader:A=!1}){var gt;const j=Ut(),d=n.useContext(Xn),l=d==null?void 0:d.field,k=!!l&&(l.on||l.progress>0),K=!l||!l.on&&l.progress<.35,X=o>0,D=o<r.length-1,_=os(),O=Rn(_.w,_.h),T=y?Sn(y):1,f=!!y&&T<1,R=y?Tn(y):1,[v,L]=n.useState(o),H=n.useRef(o),Z=n.useRef(null),ce=n.useRef(o);ce.current=o;const E=(gt=r[o])==null?void 0:gt.id,Q=n.useRef({id:E,moved:!1});E!==Q.current.id&&(s==="gallery"&&S&&T>=1&&(Q.current.moved=!0),Q.current.id=E);const se=n.useRef({id:E,idx:o});let Y=v;E&&E===se.current.id&&o!==se.current.idx&&(Y=v+(o-se.current.idx),Y!==v&&(H.current=Y,L(Y))),se.current={id:E,idx:o},n.useEffect(()=>{if(c){H.current=o,L(o);return}let e=0,t=performance.now();const a=p=>{const u=Math.min(.05,(p-t)/1e3);t=p;const M=ce.current,G=H.current+(M-H.current)*(1-Math.exp(-5.2*u));if(Math.abs(M-G)<.001){H.current=M,L(M);return}H.current=G,L(G),e=requestAnimationFrame(a)};return e=requestAnimationFrame(a),()=>cancelAnimationFrame(e)},[o,c]);const $=Math.round(Y),ae=r[$]??r[o],ee=l!=null&&l.on?r.find(e=>e.id===l.hovered)??null:r[o]??ae,Qe=n.useRef(ee);ee&&(Qe.current=ee);const V=ee??Qe.current,F=Math.abs(Y-o)<.04,[Ee,et]=n.useState(x==="carried"),[tn,tt]=n.useState(null),nt=vn(),ke=s==="gallery"&&T>=1&&g===0&&Ee&&!k&&!b&&!nt&&F;n.useEffect(()=>{if(tt(null),!ke||!E)return;const e=window.setTimeout(()=>tt(E),fs());return()=>window.clearTimeout(e)},[E,ke]),n.useEffect(()=>()=>qn(!1),[]);const ye=n.useRef(F);ye.current=F;const[Ce,nn]=n.useState(null);n.useEffect(()=>{if(!F||s==="diving"||f)return;let e=!0;const t=()=>{e&&nn(o)},a=window.requestIdleCallback;if(typeof a=="function"){const u=a(t,{timeout:500});return()=>{e=!1,window.cancelIdleCallback(u)}}const p=window.setTimeout(t,200);return()=>{e=!1,window.clearTimeout(p)}},[F,o,s,f]);const[sn,an]=n.useState(E);n.useEffect(()=>{if(!F||!E||f)return;let e=!0;const t=()=>{e&&an(E)},a=window.requestIdleCallback;if(typeof a=="function"){const u=a(t,{timeout:700});return()=>{e=!1,window.cancelIdleCallback(u)}}const p=window.setTimeout(t,280);return()=>{e=!1,window.clearTimeout(p)}},[F,E,f]);const ge=n.useRef(0),re=n.useRef(0),rn=()=>{var e;g>0||w==null||w(k||(e=r[o])==null?void 0:e.id)};n.useEffect(()=>{const e=t=>{if(s!=="gallery"||T<1||g>0)return;const a=t.target;if(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable)||document.querySelector('[role="dialog"][aria-modal="true"]'))return;if(t.key==="Escape"){m==null||m();return}if(k||t.key!=="ArrowLeft"&&t.key!=="ArrowRight")return;const p=performance.now();p<ge.current||(ge.current=p+(c?Gt:zt),t.key==="ArrowLeft"?X&&h(-1):D?h(1):!t.repeat&&ye.current&&(w==null||w()))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[s,T,g,k,X,D,h,m,w,c]),n.useEffect(()=>{const e=t=>{if(Math.abs(t.deltaX)<=Math.abs(t.deltaY))return;const a=t.target;a!=null&&a.closest("input, textarea, [contenteditable=true]")||t.preventDefault()};return window.addEventListener("wheel",e,{passive:!1}),()=>window.removeEventListener("wheel",e)},[]),n.useEffect(()=>{if(!N)return;const e=w??m,t=a=>{if(s!=="gallery"||T<1||g>0||k)return;const p=a.target;if(p&&(p.tagName==="INPUT"||p.tagName==="TEXTAREA"||p.isContentEditable)||p!=null&&p.closest('[role="dialog"]'))return;a.preventDefault();const u=performance.now();if(u<ge.current)return;const M=a.deltaMode===1?16:a.deltaMode===2?window.innerHeight:1,G=(Math.abs(a.deltaX)>Math.abs(a.deltaY)?a.deltaX:a.deltaY)*M;if(re.current+=G,Math.abs(re.current)<hs)return;const q=re.current>0?1:-1;re.current=0,ge.current=u+(c?Gt:zt),q<0&&!X?re.current=0:q>0&&!D?(ye.current&&(e==null||e()),re.current=0):h(q)};return window.addEventListener("wheel",t,{passive:!1}),()=>window.removeEventListener("wheel",t)},[N,s,T,g,k,c,X,D,h,m,w]),n.useEffect(()=>{if(!N||s!=="gallery"||T<1||g>0||k)return;let e=null;const t=u=>{const M=u.target;if(u.touches.length!==1||M.closest('button, input, textarea, canvas, [role="dialog"]')){e=null;return}e={x:u.touches[0].clientX,y:u.touches[0].clientY}},a=u=>{var Se;if(!e)return;const M=e.x-u.changedTouches[0].clientX,G=e.y-u.changedTouches[0].clientY;e=null;const q=Math.abs(M)>Math.abs(G)?M:G;if(Math.abs(q)<70)return;const te=q>0?1:-1;te<0&&!X||(te>0&&!D?ye.current&&((Se=w??m)==null||Se()):h(te))},p=()=>{e=null};return window.addEventListener("touchstart",t,{passive:!0}),window.addEventListener("touchend",a),window.addEventListener("touchcancel",p),()=>{window.removeEventListener("touchstart",t),window.removeEventListener("touchend",a),window.removeEventListener("touchcancel",p)}},[N,s,T,g,k,X,D,h,w,m]),n.useEffect(()=>Bn([-Je-1,Te+1].map(e=>{var t;return(t=r[o+e])==null?void 0:t.shape.form}).filter(e=>e!==void 0)),[r,o]);const[st,we]=n.useState(!1);n.useEffect(()=>{if(!S||s==="diving"||c||y||(d==null?void 0:d.arrival)==="plain"){we(!1);return}if(x==="carried"&&s==="gallery"){we(!1);return}we(!0);const e=s==="surfacing"?W.surfaceMs*.6:W.artifactResolveMs,t=setTimeout(()=>we(!1),e);return()=>clearTimeout(t)},[x,s,c,S,!!y,d==null?void 0:d.arrival]);const[le,at]=n.useState(I);I&&!le&&at(!0),n.useEffect(()=>{if(I)return;const e=setTimeout(()=>at(!1),c?0:Ue+_e*qe);return()=>clearTimeout(e)},[I,c]);const[Le,$e]=n.useState(Ke),Pe=n.useRef(Le);Pe.current=Le,n.useEffect(()=>{if(!le){Pe.current.size&&$e(Ke);return}const e=[];for(let a=0;a<r.length;a++){const p=r[a];!p||Math.abs(a-Y)<=.5||!Xe(a-Y)||Pe.current.has(p.id)||e.push(p.id)}if(!e.length)return;if(c){$e(a=>{const p=new Set(a);for(const u of e)p.add(u);return p});return}let t=requestAnimationFrame(()=>{t=requestAnimationFrame(()=>{$e(a=>{const p=new Set(a);for(const u of e)p.add(u);return p})})});return()=>cancelAnimationFrame(t)},[le,r,Y,c]);const Ae=n.useRef(null),[Ie,on]=n.useState(x!=="carried");n.useEffect(()=>{if(Ie)return;let e=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>on(!0))});return()=>cancelAnimationFrame(e)},[Ie]);const[rt,ot]=n.useState(!1);n.useEffect(()=>{if(s!=="gallery"){ot(!1);return}if(y&&T<1)return;const e=setTimeout(()=>ot(!0),c?0:W.artifactResolveMs);return()=>clearTimeout(e)},[s,c,!!y,T<1]);const ue=n.useRef(s==="gallery"&&x==="resolve"&&!y&&!(l!=null&&l.on)),be=n.useRef(!!y&&!(l!=null&&l.on)),it=n.useRef(T);it.current=T;const oe=n.useRef(null),fe=n.useRef(new Set),ct=n.useRef(new Map),xe=n.useRef(!1),[cn,je]=n.useState(0),lt=n.useRef(new Set),ut=n.useRef(!1),Ne=n.useRef(()=>{});Ne.current=()=>{if(ut.current)return;const e=oe.current??(E?new Set([E]):null);if(e){for(const t of e)if(!lt.current.has(t))return;ut.current=!0,window.setTimeout(()=>et(!0),c?0:es)}},n.useEffect(()=>{Ne.current()}),n.useEffect(()=>{const e=window.setTimeout(()=>et(!0),Yt);return()=>window.clearTimeout(e)},[]);const ft=n.useRef(()=>{});ft.current=e=>{const t=oe.current;if(!(ue.current||be.current)||!(t!=null&&t.has(e))||fe.current.has(e)||(fe.current.add(e),ct.current.set(e,it.current),be.current&&je(u=>u+1),!ue.current))return;let p=!0;for(const u of t)if(!fe.current.has(u)){p=!1;break}!p&&!xe.current||(xe.current=!0,je(u=>u+1))},n.useEffect(()=>{if(!ue.current)return;const e=window.setTimeout(()=>{xe.current=!0,je(t=>t+1)},Yt);return()=>window.clearTimeout(e)},[]);const ln=Mn();if(!ae)return null;const Ye=c?W.reducedMs:W.artifactResolveMs,Fe=Math.round((c?W.reducedMs:W.surfaceMs)*.6),dt=(d==null?void 0:d.arrival)==="plain",un=S?s==="diving"?"none":s==="surfacing"?`${c?"diveDissolveReduced":dt?"diveDissolvePlain":"diveDissolve"} ${Fe}ms ease forwards`:rt?"none":`${c?"diveResolveReduced":dt?"diveResolvePlain":"diveResolve"} ${Math.round(Ye)}ms cubic-bezier(0.22, 1, 0.36, 1) backwards`:"none",Oe=x==="carried"?`diveChromeIn ${cs}ms ease backwards`:void 0,Re=s==="surfacing"?{dur:Fe,scale:"0;16;44"}:{dur:Math.round(Ye),scale:"42;14;0"},z=s==="gallery"&&T>=1&&g===0,U=z&&K,fn=ve[ae.colorIndex%ve.length],dn=c?0:Jn,hn="cubic-bezier(0.33, 0.02, 0.2, 1)",mn=s==="surfacing"?Fe:Math.round(Ye),ht=n.useRef(null),ze=n.useRef([]);ze.current=[];const mt=n.useRef(new Map),pn=e=>{let t=mt.current.get(e);return t||(t=a=>{Wn(e,a),ft.current(e),lt.current.add(e),Ne.current()},mt.current.set(e,t)),t},ie=!!y&&!y.reducedMotion;n.useLayoutEffect(()=>{ie&&_n()},[]),n.useLayoutEffect(()=>{var t;if(!ie)return;const e=(t=ht.current)==null?void 0:t.getBoundingClientRect();if(e)for(const a of ze.current)En(a.id,{x:e.left+a.x,y:e.top+a.y,size:a.size,opacity:a.opacity})});const de=[];for(let e=0;e<r.length;e++){const t=e-Y;if(s==="diving"&&Math.abs(t)>.01||!le&&Math.abs(t)>.01)continue;const a=Ce!==null&&e>=Ce-Je-1&&e<=Ce+Te+1;if(!l&&!Xe(t)&&!a)continue;const p=r[e];p&&de.push({offset:t,item:p})}if((ue.current||be.current)&&oe.current===null&&d&&de.length){const e=new Set;for(const{offset:t,item:a}of de)Xe(t)&&(kt(_.w,_.h,t).opacity<.12||e.add(a.id));e.size&&(oe.current=e)}const yn=ue.current&&cn>=0,he=le&&!I,gn=e=>{const t=Math.abs(e);if(c)return he?"none":"diveNeighborInReduced 1.1s ease forwards";if(he){const a=(_e-t)*qe;return`diveNeighborOut ${Ue}ms ease-in-out ${a}ms both`}return`diveNeighborIn ${It}ms ease-in-out ${t*jt}ms both`};!Ae.current&&x==="carried"&&(Ae.current=new Set(de.map(({item:e})=>e.id)));const pt=Ae.current??Ke,yt=e=>({position:"absolute",top:O.apexY,[e]:"var(--gallery-arrow-inset)",width:"var(--gallery-arrow-width)",display:"flex",alignItems:"center",justifyContent:"center",transform:"translateY(-50%)",background:"none",border:"none",padding:"16px 0",cursor:"pointer",color:"#4a4a4a",opacity:U?.35:0,transition:"opacity 0.6s ease",animation:Oe,pointerEvents:U?"auto":"none"});return i.jsxs("div",{className:"absolute inset-0 select-none",inert:g>0,style:{zIndex:30,pointerEvents:T<1||g>0?"none":void 0},onPointerDownCapture:e=>{Z.current={x:e.clientX,y:e.clientY}},onClick:e=>{const t=Z.current;Z.current=null,!(t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>6)&&z&&C&&(m==null||m())},children:[i.jsx("div",{"aria-hidden":!0,className:"absolute pointer-events-none",style:{left:O.cx,top:O.apexY,transform:"translate(-50%, -50%)",width:"clamp(700px, 78vw, 1000px)",height:"clamp(700px, 78vw, 1000px)",borderRadius:"50%",backgroundColor:is(fn.color),opacity:(d==null?void 0:d.wash)===!1?0:y?W.artifactWashOpacity*R:z||!S?S&&Ie?W.artifactWashOpacity:Math.min(1,W.artifactWashOpacity/.62):0,maskImage:"radial-gradient(closest-side, #000 10%, rgba(0,0,0,0.5) 50%, transparent 82%)",WebkitMaskImage:"radial-gradient(closest-side, #000 10%, rgba(0,0,0,0.5) 50%, transparent 82%)",transition:y?"none":S?`background-color ${W.artifactWashFadeMs}ms ease, opacity ${mn}ms ease`:"none",willChange:S?"background-color, opacity":void 0}}),st&&i.jsx("svg",{width:"0",height:"0",style:{position:"absolute"},"aria-hidden":!0,children:i.jsx("defs",{children:i.jsxs("filter",{id:"dive-refraction",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[i.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.014 0.028",numOctaves:"2",seed:"7",result:"water",children:i.jsx("animate",{attributeName:"baseFrequency",values:"0.014 0.028;0.011 0.023;0.016 0.031",keyTimes:"0;0.6;1",dur:`${Re.dur}ms`,fill:"freeze"})}),i.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"water",scale:Re.scale.split(";")[0],xChannelSelector:"R",yChannelSelector:"G",children:i.jsx("animate",{attributeName:"scale",values:Re.scale,keyTimes:"0;0.55;1",dur:`${Re.dur}ms`,fill:"freeze"})})]})})}),i.jsx("div",{ref:ht,className:"absolute inset-0","data-pond-departure":g,"data-pond-tilt":An(g,!!c).tilt*180/Math.PI,style:{opacity:1,isolation:"isolate"},children:de.map(({offset:e,item:t})=>{var _t,Et;const a=Math.abs(e)<.5&&!(l!=null&&l.on),p=kt(_.w,_.h,e),u=d!=null&&d.adjustSeat?d.adjustSeat(p,e,_,t):p,M=k?kn(u.x,u.y,O.size*u.scale,u.depth??4/Math.max(.01,u.scale),_.h,g,!!c):Cn(u.x,u.y,O.cx,O.apexY,_.h,g,!!c),G=g>0&&!c,q=G?k?Math.max(0,u.y-M.y)*Ln:$n(_.h,g,!!c):0,te=ve[t.colorIndex%ve.length],Se=pt.has(t.id)&&s==="gallery",wt=ie?Ct+(1-Ct)*T:1;ie&&ze.current.push({id:t.id,x:M.x,y:M.y,size:O.size*u.scale*M.scale,opacity:u.opacity});const ne=!a&&!S&&!y,Ge=ne&&(!Le.has(t.id)||he),bt=Math.min(Math.round(Math.abs(e)),_e),We=he?(_e-bt)*qe:bt*jt,He=he?Ue:It,xt=!l&&e>Te?Math.max(0,Te+1-e):1,me=yn&&!!((_t=oe.current)!=null&&_t.has(t.id)),Rt=me&&xe.current&&fe.current.has(t.id),St=c?0:Math.round(Math.abs(e))*Qn,Tt=be.current&&!!((Et=oe.current)!=null&&Et.has(t.id)),vt=Tt&&fe.current.has(t.id),Mt=ie?Ve(T,0,.75):Ve(wt,.4,.72),wn=vt&&(!ie||Ve(ct.current.get(t.id)??1,0,.75)>.08);return i.jsxs("div",{className:"dive-artifact","data-memory-id":t.id,"data-carousel-offset":e,onClick:De=>{if(De.stopPropagation(),!!z){if(l!=null&&l.on){const Be=Z.current;if(Be&&Math.hypot(De.clientX-Be.x,De.clientY-Be.y)>6)return;l.onPick(t);return}a||h(Math.round(e))}},onPointerEnter:l!=null&&l.on?()=>l.onHover(t.id):void 0,onPointerLeave:l!=null&&l.on?()=>l.onHover(null):void 0,style:{position:"absolute",left:0,top:0,width:O.size,height:O.size,transform:`translate(-50%, -50%) translate(${M.x.toFixed(2)}px, ${M.y.toFixed(2)}px) scale(${u.scale*M.scale})${u.rotate?` rotate(${u.rotate.toFixed(2)}deg)`:""}`,...G?{"--vessel-lift":`${(q/Math.max(.01,u.scale*M.scale)).toFixed(2)}px`,"--reflection-fade":Pn(q,_.h).toFixed(3)}:null,zIndex:1e5+Math.round((u.order??e*100)+M.z),cursor:a?"default":"pointer",pointerEvents:(!me||Rt)&&z&&u.opacity*xt>.02?"auto":"none"},children:[i.jsx("div",{style:{width:"100%",height:"100%",opacity:Tt?vt?Mt:0:me?Rt?1:0:ne?Ge?0:1:y?Mt:s==="diving"?0:void 0,filter:ne?Ge?"blur(24px)":"blur(0px)":void 0,transform:ne?Ge?"translateY(22px) scale(0.94)":"translateY(0) scale(1)":y?`scale(${wt})`:void 0,transition:wn?`opacity ${c?180:Nt}ms ease ${St}ms`:me?`opacity ${c?180:Nt}ms ease ${St}ms`:ne&&!c?`opacity ${He}ms ease ${We}ms, filter ${He}ms ease ${We}ms, transform ${He}ms ease ${We}ms`:void 0,animation:me||g>0||ne||y||s==="gallery"&&S&&Q.current.moved?"none":Se?a?"none":gn(e):un,willChange:ne||!d&&u.blurPx>.2?"filter, opacity, transform":"transform, opacity"},children:i.jsx("div",{style:{width:"100%",height:"100%",opacity:u.opacity*xt,filter:[!d&&u.blurPx?`blur(${u.blurPx}px)`:"",S&&a&&st?"url(#dive-refraction)":""].filter(Boolean).join(" ")||void 0,transition:"none"},children:d?d.renderArtifact(t,{focused:a,still:!a&&F,frameloop:a&&F&&!f?"always":"demand",rest:F?Math.round(e):void 0,sharp:t.id===sn,haze:u.haze,blurPx:u.blurPx,offset:e,departing:G,onFrame:pn(t.id)}):i.jsx(Dn,{measureUnscaled:!0,form:t.shape.form,fluidity:t.shape.fluidity,evolve:t.shape.evolve,bumpAmount:t.shape.bumpAmount,autoRotate:a,floatAmplitude:.04,recenterFloat:!a||!F||g>0,ready:!0,frameMargin:1.12,frameloop:a&&F&&!f?"always":"demand",still:!a&&F,sharedClock:a,canvasBlurPx:0,enableZoom:!1,enablePan:!1,rectAreaLightColors:{color1:te.light1,color2:te.light2,matColor:te.color},style:{width:"100%",height:"100%"}})})}),!a&&i.jsx("div",{style:{position:"absolute",inset:0,zIndex:20}})]},t.id)})}),B&&i.jsx(vs,{items:r,activeIdx:Y,viewport:_,visible:U&&!k,travelMs:0,travelEase:hn,enterAnimation:Oe,onSeek:e=>{if(k||g>0)return;const t=Math.max(0,Math.min(r.length-1,e));t!==o&&h(t-o)}}),i.jsx("div",{className:"absolute left-0 right-0 text-center",style:{top:(ts+ns-jn(_.w,_.h)+(b?0:.02))*_.h,padding:"0 clamp(24px, 6vw, 80px)",fontFamily:Bt,opacity:z&&(Ee||b)&&(l!=null&&l.on?ee:K)?1:0,transition:l!=null&&l.on?"opacity 0.45s ease":"opacity 0.8s ease",zIndex:30,pointerEvents:b?"auto":"none"},children:V&&(Ee||!!b)&&i.jsxs("div",{style:{animation:b||c?void 0:rt||pt.has(V.id)?In():`diveCaptionIn ${dn}ms ease both`,pointerEvents:b?"auto":"none"},children:[b??i.jsx(ws,{title:V.event,year:V.year}),!b&&!(l!=null&&l.on)&&!nt&&V.transcript&&i.jsx(ys,{text:V.transcript,visible:ke&&tn===V.id,width:ds[V.id],floorY:_.h-(B?en(_)+Ft:Ft)})]},V.id)}),N&&!b&&!A&&i.jsx(Nn,{visible:U,settled:F,atNewest:!D,leaving:g>0}),N&&X&&i.jsx("button",{"aria-label":j.olderMemory,style:yt("left"),onClick:e=>{e.stopPropagation(),h(-1)},onPointerEnter:e=>{e.pointerType==="mouse"&&(e.currentTarget.style.opacity=U?"0.7":"0")},onPointerLeave:e=>e.currentTarget.style.opacity=U?"0.35":"0",children:i.jsx("svg",{width:"18",height:"24",viewBox:"0 0 18 24",fill:"currentColor","aria-hidden":!0,style:{transform:"scale(var(--gallery-arrow-scale))"},children:i.jsx("path",{d:"M16 2 L2 12 L16 22 Z"})})}),N&&D&&i.jsx("button",{"aria-label":j.newerMemory,style:yt("right"),onClick:e=>{e.stopPropagation(),h(1)},onPointerEnter:e=>{e.pointerType==="mouse"&&(e.currentTarget.style.opacity=U?"0.7":"0")},onPointerLeave:e=>e.currentTarget.style.opacity=U?"0.35":"0",children:i.jsx("svg",{width:"18",height:"24",viewBox:"0 0 18 24",fill:"currentColor","aria-hidden":!0,style:{transform:"scale(var(--gallery-arrow-scale))"},children:i.jsx("path",{d:"M2 2 L16 12 L2 22 Z"})})}),!A&&i.jsxs("div",{style:{opacity:z?1:0,transition:"opacity 0.8s ease",pointerEvents:z?"auto":"none"},children:[m&&i.jsx(Yn,{onClick:m}),!d&&i.jsx(Fn,{to:"/lab/gallery","aria-label":j.seeAsVessels,style:{position:"absolute",top:36,left:70,zIndex:100,fontFamily:On,fontSize:12,letterSpacing:"0.04em",color:Xt,opacity:.55,textDecoration:"none"},children:"vessels"})]}),i.jsx(zn,{view:"carousel",icon:J,onToggle:J==="plus"?rn:P??(()=>{}),visible:!A&&(J==="plus"?z&&!!w:U&&!!P),enterAnimation:Oe}),(d==null?void 0:d.chrome)&&!A&&(!ln.list||z)&&i.jsx("div",{style:{opacity:z?1:0,transition:"opacity 0.8s ease",pointerEvents:z?"auto":"none"},children:d.chrome}),i.jsx("style",{children:`
        /* The slots are scaled with a CSS transform, and r3f sizes its canvas
           from getBoundingClientRect — which already includes that scale, so
           three.js writes back a px style smaller than the box and the artifact
           ends up shrunken and off-centre inside it. Pinning the canvas to its
           container leaves the scale to CSS alone; the measured size then only
           decides render resolution, which is what a scaled-down neighbour
           wants anyway. */
        .dive-artifact canvas {
          width: 100% !important;
          height: 100% !important;
        }
        /* Rising out of the deep, the way a thing resolves as you swim down
           to it: it drifts UP toward you (translateY), murky and cool at
           first — sepia rotated to teal reads as water colour, not gray —
           then the haze clears and its own warm hues arrive last.
           Every keyframe lists the same filter chain so the browser can
           interpolate smoothly. The refraction wobble is a separate SVG
           displacement layer, calming on its own clock. */
        @keyframes diveResolve {
          0% {
            opacity: 0;
            filter: blur(28px) sepia(0.5) hue-rotate(150deg) saturate(0.55) brightness(1.08) contrast(0.88);
            transform: translateY(30px) scale(0.93);
          }
          30% {
            opacity: 1;
            filter: blur(13px) sepia(0.45) hue-rotate(148deg) saturate(0.6) brightness(1.06) contrast(0.92);
            transform: translateY(18px) scale(0.955);
          }
          60% {
            filter: blur(4.5px) sepia(0.3) hue-rotate(120deg) saturate(0.75) brightness(1.03) contrast(0.96);
            transform: translateY(7px) scale(0.98);
          }
          85% {
            filter: blur(1px) sepia(0.12) hue-rotate(60deg) saturate(0.9) brightness(1.01) contrast(0.99);
            transform: translateY(1px) scale(0.996);
          }
          100% {
            opacity: 1;
            filter: blur(0) sepia(0) hue-rotate(0deg) saturate(1) brightness(1) contrast(1);
            transform: translateY(0) scale(1);
          }
        }
        /* Sinking back down and away: colour drains to water first, then the
           shape drops out of focus into the murk below. */
        @keyframes diveDissolve {
          0% {
            opacity: 1;
            filter: blur(0) sepia(0) hue-rotate(0deg) saturate(1) brightness(1) contrast(1);
            transform: translateY(0) scale(1);
          }
          40% {
            opacity: 1;
            filter: blur(4px) sepia(0.3) hue-rotate(130deg) saturate(0.6) brightness(1.05) contrast(0.94);
            transform: translateY(10px) scale(0.985);
          }
          100% {
            opacity: 0;
            filter: blur(22px) sepia(0.5) hue-rotate(150deg) saturate(0.4) brightness(1.1) contrast(0.87);
            transform: translateY(34px) scale(0.94);
          }
        }
        /* The plain arrival a preview may ask for: the same rise, nothing
           done to the colour and no blur — the thing is seen whole from its
           first frame, only faint and a little low. Leaving, the reverse. */
        @keyframes diveResolvePlain {
          0% { opacity: 0; transform: translateY(22px) scale(0.96); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes diveDissolvePlain {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(26px) scale(0.95); }
        }
        /* the settled artifact's slow buoyant drift */
        @keyframes diveFloat {
          from { transform: translateY(0); }
          to   { transform: translateY(-7px); }
        }
        /* the words arrive after the memory they belong to */
        @keyframes diveCaptionIn {
          0%, 45% { opacity: 0; filter: blur(4px); }
          100%    { opacity: 1; filter: none; }
        }
        @keyframes diveResolveReduced {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes diveDissolveReduced {
          from { opacity: 1; }
          to   { opacity: 0; }
        }
        /* A rim that gathers instead of being dived to. Same surfacing as
           diveResolve — deep blur clearing as the memory rises — but with no
           water to tint, and it doesn't arrive straight onto its seat: it
           floats up past it, hangs there while the blur lets go, and only then
           lowers into place. */
        @keyframes diveNeighborIn {
          0% {
            opacity: 0;
            filter: blur(26px);
            transform: translateY(30px) scale(0.93);
          }
          20% {
            opacity: 0.85;
            filter: blur(14px);
            transform: translateY(-4px) scale(0.98);
          }
          38% {
            opacity: 1;
            filter: blur(6px);
            transform: translateY(-13px) scale(1.012);
          }
          60% {
            opacity: 1;
            filter: blur(2.5px);
            transform: translateY(-15px) scale(1.015);
          }
          80% {
            opacity: 1;
            filter: blur(0.8px);
            transform: translateY(-11px) scale(1.008);
          }
          100% {
            opacity: 1;
            filter: blur(0);
            transform: translateY(0) scale(1);
          }
        }
        /* Letting go: one small lift, as if it had been held up, then back down
           into the blur it came out of. */
        @keyframes diveNeighborOut {
          0% {
            opacity: 1;
            filter: blur(0);
            transform: translateY(0) scale(1);
          }
          26% {
            opacity: 0.92;
            filter: blur(3px);
            transform: translateY(-6px) scale(1.006);
          }
          100% {
            opacity: 0;
            filter: blur(22px);
            transform: translateY(26px) scale(0.94);
          }
        }
        @keyframes diveNeighborInReduced {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        /* Chrome that is new to a carried arrival: it focuses in out of a soft
           blur. Only the 'from' is written: with backwards fill the element
           travels from nothing to whatever opacity it styles for itself, and
           keeps it afterwards — so hover states still work once it has arrived. */
        @keyframes diveChromeIn {
          from { opacity: 0; filter: blur(6px); }
        }
        @keyframes tsMagnet {
          0% { transform: scale(1); }
          42% { transform: scale(1.14); }
          100% { transform: scale(1); }
        }
      `})]})}const bs=.07,xs=44,Rs=.011,Wt=4,Ze=9,Ss=22,pe=5,Ht=34;function Ts(r,o){let s=0,c=1/0;for(let h=0;h<o.length;h++){const m=Math.abs((o[h]??0)-r);m<c&&(c=m,s=h)}return s}function Dt(r,o,s){const c=Ts(r,o),h=o[c]??r,m=Math.abs(h-r)*s,w=m>=Ht?0:1-m/Ht,b=w*w;return{i:c,displayT:r+(h-r)*b*.88,pull:b}}function vs({items:r,activeIdx:o,viewport:s,visible:c,travelMs:h,travelEase:m,enterAnimation:w,onSeek:b}){const C=Ut(),{positions:P,yearTicks:J}=n.useMemo(()=>{const f=r.map($=>parseInt($.year)||0),R=Math.min(...f),v=Math.max(...f),L=Math.floor(R/pe)*pe,H=Math.ceil(v/pe)*pe,Z=H-L||1,ce=$=>($-L)/Z,E=new Map;for(const $ of f)E.set($,(E.get($)??0)+1);const Q=new Map,se=f.map($=>{const ae=Q.get($)??0;Q.set($,ae+1);const ee=E.get($)??1;return ce($)+(ae-(ee-1)/2)*Rs}),Y=[];for(let $=L;$<=H;$+=pe)Y.push({year:$,t:ce($)});return{positions:se,yearTicks:Y}},[r]),B=Math.max(xs,bs*s.w),N=Math.max(1,s.w-B*2),S=s.h-en(s),I=f=>B+f*N,[x,y]=n.useState(null),[g,A]=n.useState(0),j=n.useRef(null),d=Math.round(Math.max(0,Math.min(P.length-1,o))),l=n.useRef(d);n.useEffect(()=>{x===null&&l.current!==d&&(l.current=d,A(f=>f+1))},[d,x]);const k=f=>Math.max(0,Math.min(1,(f-B)/N)),K=(f,R)=>{const v=k(f),{i:L,displayT:H,pull:Z}=Dt(v,P,N);return y(H),(R||Z>.42)&&(b==null||b(L)),L},X=f=>{if(!(!c||!b||f.button!==0&&f.pointerType==="mouse")){f.stopPropagation(),f.preventDefault(),j.current={id:f.pointerId,x:f.clientX,travelled:0,last:d};try{f.currentTarget.setPointerCapture(f.pointerId)}catch{}K(f.clientX,!1)}},D=f=>{const R=j.current;if(!R||f.pointerId!==R.id)return;R.travelled+=Math.abs(f.clientX-R.x),R.x=f.clientX;const v=K(f.clientX,!1);R.last=v},_=f=>{const R=j.current;if(!R||f.pointerId!==R.id)return;j.current=null;const v=K(f.clientX,!0);y(null),v!==l.current&&(l.current=v,A(L=>L+1))},O=(()=>{if(x!==null)return x;const f=Math.max(0,Math.min(P.length-1,o)),R=Math.floor(f),v=P[R]??0,L=P[Math.min(R+1,P.length-1)]??v;return v+(L-v)*(f-R)})(),T=Dt(O,P,N);return i.jsxs("svg",{className:"absolute inset-0",width:"100%",height:"100%",style:{opacity:c?1:0,transition:"opacity 0.8s ease",animation:w,pointerEvents:"none"},children:[i.jsx("defs",{children:i.jsxs("linearGradient",{id:"dive-timescale-fade",gradientUnits:"userSpaceOnUse",x1:0,y1:S,x2:s.w,y2:S,children:[i.jsx("stop",{offset:"0",stopColor:"#4a4a4a",stopOpacity:"0"}),i.jsx("stop",{offset:"0.1",stopColor:"#4a4a4a",stopOpacity:"0.24"}),i.jsx("stop",{offset:"0.9",stopColor:"#4a4a4a",stopOpacity:"0.24"}),i.jsx("stop",{offset:"1",stopColor:"#4a4a4a",stopOpacity:"0"})]})}),i.jsx("line",{x1:0,y1:S,x2:s.w,y2:S,stroke:"url(#dive-timescale-fade)",strokeWidth:1}),P.map((f,R)=>{const v=R===d,L=v?1+T.pull*.55:1;return i.jsx("line",{x1:I(f),y1:S-Wt/2*L-(v?1.6:0),x2:I(f),y2:S+Wt/2*L+(v?1.6:0),stroke:"#4a4a4a",strokeOpacity:v?.42+T.pull*.22:.28,strokeWidth:v?1.25:1},`m-${r[R].id}`)}),J.map(({year:f,t:R})=>i.jsxs("g",{children:[i.jsx("line",{x1:I(R),y1:S-Ze/2,x2:I(R),y2:S+Ze/2,stroke:"#4a4a4a",strokeOpacity:.38,strokeWidth:1}),i.jsx("text",{x:I(R),y:S+Ss,textAnchor:"middle",dominantBaseline:"middle",fill:"#4a4a4a",fillOpacity:.4,style:{fontFamily:Vt,fontSize:10,letterSpacing:"0.06em"},children:f})]},f)),i.jsx("g",{style:{transform:`translate(${I(O).toFixed(2)}px, ${S}px)`,transition:x!==null||!h?"none":`transform ${h}ms ${m}`},children:i.jsx("circle",{r:Ze/2,fill:"#f7f7f8",stroke:"#4a4a4a",strokeWidth:.3,style:{filter:`drop-shadow(0 1px ${11+T.pull*6}px rgba(45, 45, 45, ${.38+T.pull*.16}))`,transform:`scale(${1+T.pull*.06})`,transformOrigin:"center",transformBox:"fill-box",animation:g&&x===null?"tsMagnet 720ms ease":"none"}},g)}),i.jsx("rect",{x:0,y:S-32,width:s.w,height:68,fill:"transparent",role:"slider","aria-label":C.memoriesInTime,"aria-valuemin":0,"aria-valuemax":Math.max(0,r.length-1),"aria-valuenow":d,"aria-valuetext":r[d]?`${r[d].year} ${r[d].event.replace(/\n/g," ")}`:void 0,style:{pointerEvents:c&&b?"auto":"none",cursor:x!==null?"grabbing":"ew-resize",touchAction:"none"},onPointerDown:X,onPointerMove:D,onPointerUp:_,onPointerCancel:_})]})}const Is="#ededee";export{Ps as C,W as D,Xn as G,$s as I,Is as P,Ls as R,ls as a,us as b,As as c,ks as r,qn as s,Cs as w};
