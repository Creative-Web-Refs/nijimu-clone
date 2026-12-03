import{r as $,j as e,a as T,S as N,b as A,C as E}from"./index-BlnYIBSr.js";const r={w:6,h:16,r:3},i={w:7,h:15.3,r:.75},U="cubic-bezier(0.22, 1, 0.36, 1)",u="#AEB0B0",C="#767878",K="#808282",g=74.8,M=53,R=81.2,P=39.5;function S(s,p){return Array.from({length:s},(v,w)=>{const x=p+w*360/s,l=x*Math.PI/180,o=Math.cos(l)*R,f=Math.sin(l)*R,h=Math.cos(l)*g,a=Math.sin(l)*g,d=(n,m)=>`${n.toFixed(2)} ${m.toFixed(2)}`;return`M${d(o+h,f+a)} A${g} ${M} ${x} 1 0 ${d(o-h,f-a)} A${g} ${M} ${x} 1 0 ${d(o+h,f+a)} Z`}).join(" ")}const b=S(6,-90),B=S(6,-60);function D({end:s}){return s==="circle"?e.jsx("svg",{width:22,height:22,viewBox:"0 0 22 22","aria-hidden":!0,children:e.jsx("circle",{cx:11,cy:11,r:11,fill:u})}):s==="flower"?e.jsxs("svg",{width:24,height:26,viewBox:"-143 -156 286 312","aria-hidden":!0,children:[e.jsx("path",{d:b,fill:u}),e.jsx("circle",{r:24,fill:u})]}):s==="petals"?e.jsxs("svg",{width:24,height:26,viewBox:"-143 -156 286 312","aria-hidden":!0,children:[e.jsx("defs",{children:e.jsxs("mask",{id:"spectrum-petals-core",maskUnits:"userSpaceOnUse",x:-160,y:-160,width:320,height:320,children:[e.jsx("rect",{x:-160,y:-160,width:320,height:320,fill:"#fff"}),e.jsx("circle",{r:P,fill:"#000"})]})}),e.jsx("path",{d:b,fill:u,fillRule:"evenodd",mask:"url(#spectrum-petals-core)"})]}):s==="bloom"?e.jsxs("svg",{width:26.3,height:26,viewBox:"-158 -156 316 312","aria-hidden":!0,children:[e.jsxs("defs",{children:[e.jsx("clipPath",{id:"spectrum-bloom-turned",children:e.jsx("path",{d:B,clipRule:"evenodd"})}),e.jsxs("mask",{id:"spectrum-bloom-core",maskUnits:"userSpaceOnUse",x:-160,y:-160,width:320,height:320,children:[e.jsx("rect",{x:-160,y:-160,width:320,height:320,fill:"#fff"}),e.jsx("circle",{r:P,fill:"#000"})]})]}),e.jsxs("g",{mask:"url(#spectrum-bloom-core)",children:[e.jsx("path",{d:b,fill:u,fillRule:"evenodd"}),e.jsx("path",{d:B,fill:C,fillRule:"evenodd"}),e.jsx("path",{d:b,fill:K,fillRule:"evenodd",clipPath:"url(#spectrum-bloom-turned)"})]})]}):e.jsxs("svg",{width:47,height:47,viewBox:"0 0 47 47","aria-hidden":!0,style:{overflow:"visible"},children:[e.jsx("defs",{children:e.jsx("filter",{id:"spectrum-haze",x:"-50%",y:"-50%",width:"200%",height:"200%",children:e.jsx("feGaussianBlur",{stdDeviation:4.2})})}),e.jsx("circle",{cx:23.5,cy:23.5,r:11.5,fill:u,filter:"url(#spectrum-haze)"})]})}const O={flex:"0 0 26px",width:26,minWidth:0,height:26,overflow:"visible",display:"flex",alignItems:"center",justifyContent:"center"};function z({value:s,onChange:p,from:v,to:w,label:x,valueText:l,keyStep:o=.05,style:f}){const h=$.useRef(null),[a,d]=$.useState(!1),n=Math.max(0,Math.min(1,s)),m=t=>{var k;const c=(k=h.current)==null?void 0:k.getBoundingClientRect();return!c||c.width<=0?n:Math.max(0,Math.min(1,(t-c.left)/c.width))},_=t=>{if(t.button===0){t.preventDefault();try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}t.currentTarget.focus({preventScroll:!0}),d(!0),p(m(t.clientX))}},I=t=>{a&&p(m(t.clientX))},y=()=>d(!1),L=t=>{const c=t.key==="Home"?0:t.key==="End"?1:t.key==="ArrowRight"||t.key==="ArrowUp"?n+o:t.key==="ArrowLeft"||t.key==="ArrowDown"?n-o:t.key==="PageUp"?n+o*4:t.key==="PageDown"?n-o*4:null;c!==null&&(t.preventDefault(),p(Math.max(0,Math.min(1,c))))},j={position:"absolute",top:"50%",width:1,height:11,marginTop:-5.5,background:E,opacity:.8};return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,height:32,width:"min(56ch, calc(100vw - 48px))",fontFamily:N,fontSize:T,...f},children:[e.jsx("style",{children:`
        .spectrum-slider { outline: none; }
        /* The resting pill and the held bar are two layers that trade places by
           scale and opacity, so the knob never lays itself out again mid-drag. */
        .spectrum-knob {
          position: relative;
          width: ${Math.max(r.w,i.w)}px; height: ${Math.max(r.h,i.h)}px;
        }
        .spectrum-knob::before, .spectrum-knob::after {
          content: "";
          position: absolute; left: 50%; top: 50%;
          transition: transform 280ms ${U}, opacity 200ms ease;
        }
        .spectrum-knob::before {
          width: ${r.w}px; height: ${r.h}px; border-radius: ${r.r}px;
          margin: ${-16/2}px 0 0 ${-6/2}px;
          background: ${A.secondary};
        }
        .spectrum-knob::after {
          width: ${i.w}px; height: ${i.h}px; border-radius: ${i.r}px;
          margin: ${-15.3/2}px 0 0 ${-7/2}px;
          background: ${A.body};
          opacity: 0;
          transform: scale(${r.w/i.w}, ${r.h/i.h});
        }
        .spectrum-slider[data-dragging] .spectrum-knob::before,
        .spectrum-slider:focus-visible .spectrum-knob::before {
          opacity: 0; transform: scale(${i.w/r.w}, ${i.h/r.h});
        }
        .spectrum-slider[data-dragging] .spectrum-knob::after,
        .spectrum-slider:focus-visible .spectrum-knob::after { opacity: 1; transform: none; }
        @media (hover: hover) {
          .spectrum-grip:hover .spectrum-knob::before {
            opacity: 0; transform: scale(${i.w/r.w}, ${i.h/r.h});
          }
          .spectrum-grip:hover .spectrum-knob::after { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .spectrum-knob::before, .spectrum-knob::after { transition-duration: 120ms; }
        }
      `}),e.jsx("span",{style:O,children:e.jsx(D,{end:v})}),e.jsxs("div",{className:"spectrum-slider",role:"slider",tabIndex:0,"aria-label":x,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n*100),"aria-valuetext":l,"data-dragging":a||void 0,onPointerDown:_,onPointerMove:I,onPointerUp:y,onPointerCancel:y,onLostPointerCapture:y,onKeyDown:L,style:{position:"relative",flex:1,height:32,touchAction:"none",cursor:a?"grabbing":"pointer"},children:[e.jsx("div",{ref:h,style:{position:"absolute",left:0,right:0,top:"50%",height:1,marginTop:-.5,background:E,opacity:.8}}),e.jsx("span",{style:{...j,left:0}}),e.jsx("span",{style:{...j,right:0}}),e.jsx("span",{className:"spectrum-grip",style:{position:"absolute",top:0,bottom:0,width:24,left:`calc(${n*100}% - 12px)`,display:"flex",alignItems:"center",justifyContent:"center",cursor:a?"grabbing":"grab"},children:e.jsx("span",{className:"spectrum-knob"})})]}),e.jsx("span",{style:O,children:e.jsx(D,{end:w})})]})}export{z as S};
