import{r as i,j as t,P as Z,M as J,C as c,g as Q,n,S as ee,c as f}from"./index-BlnYIBSr.js";import{m as te,u as oe,T as ae,n as se}from"./react-three-fiber.esm-BLZFuKJB.js";import{T as S}from"./TextButton-Cgh6WfaR.js";import{h as N,p as ne,a as ie,i as P,j as re,k as A,l as j,m as D,e as le,s as ce,f as pe,n as de,o as me,b as he,g as y,S as U,F as ue,c as fe,q as xe}from"./memory-photo-02-0aBjNMd8.js";const R=[ne,ie],_=`
  varying vec2 vMm;
  void main() {
    vMm = position.xy * vec2(${y.length.toFixed(1)}, ${y.width.toFixed(1)});
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,W=`
  uniform float uSeed;
  varying vec2 vMm;
  float hash1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
  float noise1(float x) {
    float i = floor(x), f = fract(x);
    return mix(hash1(i), hash1(i + 1.0), f * f * (3.0 - 2.0 * f));
  }
  float stripOutline(vec2 mm) {
    float side = sign(mm.x) * 13.0;
    float torn = (noise1(mm.y * .32 + side + uSeed * 7.0) * .75
      + noise1(mm.y * 1.3 + side + uSeed) * .2
      + noise1(mm.y * 6.0 + side) * .05) * 1.4;
    return stripRoundedBox(mm, vec2(STRIP.x * .5 - torn, STRIP.y * .5), .35);
  }
`,ge=`
  ${U}
  ${W}
  void main() {
    vec2 mm = vMm;
    float d = stripOutline(mm);
    // a blur, not an outline: the falloff is 8 mm wide and most of it lies under the sheet,
    // so only its far side shows. The perforations are not cut out — at this blur they would
    // read as a second row of holes, a second sheet
    float a = 1.0 - smoothstep(-6.0, 2.0, d);
    vec2 q = abs(mm) / WINDOW;
    float window = (1.0 - smoothstep(.7, 1.1, q.x)) * (1.0 - smoothstep(.7, 1.1, q.y));
    gl_FragColor = vec4(vec3(.58, .60, .62), a * mix(.14, .07, window));
  }
`,be=`
  ${U}
  ${ue}
  ${W}
  ${fe}
  uniform sampler2D uPhoto;
  uniform sampler2D uEdgePrint;
  uniform float uImageAspect;
  void main() {
    vec2 mm = vMm;
    float d = stripOutline(mm);
    float aa = fwidth(d);
    float along = mm.x * .7 + mm.y * .25;
    float wear = .35 + .9 * filmNoise(vec2(along * .9 + uSeed * 3.0, 0.0)) + .35 * noise1(along * 5.0 + uSeed);
    float alpha = 1.0 - smoothstep(-wear - aa, aa, d);
    float scuff = filmNoise(vec2(mm.x * .45, mm.y * 2.0) + uSeed * 4.0);
    alpha *= 1.0 - smoothstep(13.0, 17.0, abs(mm.y)) * smoothstep(.45, .85, scuff) * .35;
    float dh = stripHole(mm);
    alpha *= smoothstep(-fwidth(dh) - .12, fwidth(dh), dh);
    if (alpha < .01) discard;

    vec3 base;
    float stockAlpha;
    sheetStock(mm, uSeed, base, stockAlpha);

    // the window: the photo covers the 36×24 frame, cropped to it
    vec2 q = mm / (WINDOW * 2.0);
    float boxAspect = WINDOW.x / WINDOW.y;
    vec2 uv = q;
    if (boxAspect > uImageAspect) uv.y *= uImageAspect / boxAspect;
    else uv.x *= boxAspect / uImageAspect;
    vec3 photo = filmLook(uPhoto, uv + .5);
    float inFrame = sheetWindow(mm, uSeed);
    float windowAlpha = sheetDyeAlpha(filmLuma(photo));
    // the stock's own tint shows through the dye a little
    photo = mix(photo, photo * base * 1.15, .18);
    // the image is a layer of dye on the stock, not full cover: at less than full opacity the
    // stock's drift and stains come through it, so the photo changes with the strip
    float cover = inFrame * uPhotoOpacity;
    vec3 color = mix(base, photo, cover);
    float a = mix(stockAlpha, windowAlpha, cover);
    sheetEdge(d, dh, color, a);

    vec4 print = texture2D(uEdgePrint, mm / STRIP + .5);
    color = mix(color, vec3(.40, .42, .47), print.a * .5);

    gl_FragColor = vec4(color, alpha * clamp(a, 0.0, 1.0));
  }
`,ye=new ae,ve=(()=>{const r=new se(new Uint8Array([236,239,239,255]),1,1);return r.needsUpdate=!0,r})();function we({url:r,look:F,stock:v,photoOpacity:T,edgeFade:w,seed:l}){const{size:L}=oe(),s=i.useMemo(()=>({...pe(),...ce(),uPhoto:{value:ve},uEdgePrint:{value:le(1+Math.floor(Math.random()*36))},uImageAspect:{value:1.5},uSeed:{value:0}}),[]),O=i.useMemo(()=>({uSeed:{value:0}}),[]);de(s,F),me(s,v),s.uPhotoOpacity.value=T,s.uEdgeFade.value=w,s.uSeed.value=l,s.uFilmSeed.value=l,O.uSeed.value=l,i.useEffect(()=>{let p=!0,h=null;return ye.loadAsync(r).then(d=>{if(!p){d.dispose();return}h=d;const k=d.image;s.uPhoto.value=he(d),s.uImageAspect.value=k.width/k.height}).catch(()=>{}),()=>{p=!1,h==null||h.dispose()}},[r,s]);const x=Math.min((L.width-300)*.86,y.length*18),m=x*y.width/y.length,g=x/y.length;return t.jsxs(t.Fragment,{children:[t.jsxs("mesh",{scale:[x,m,1],position:[-130+2.6*g,-3.6*g,-1],renderOrder:0,children:[t.jsx("planeGeometry",{args:[1,1]}),t.jsx("shaderMaterial",{transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:_,fragmentShader:ge,uniforms:O})]}),t.jsxs("mesh",{scale:[x,m,1],position:[-130,0,0],renderOrder:1,children:[t.jsx("planeGeometry",{args:[1,1]}),t.jsx("shaderMaterial",{transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:_,fragmentShader:be,uniforms:s})]})]})}const ke=[{key:"soft",label:"softness",min:0,max:1,step:.01},{key:"bloom",label:"bloom",min:0,max:1,step:.01},{key:"halation",label:"halation",min:0,max:1,step:.01},{key:"exposure",label:"exposure",min:-1,max:1,step:.01},{key:"lift",label:"black lift",min:0,max:.25,step:.005},{key:"contrast",label:"contrast",min:.5,max:1.2,step:.01},{key:"shoulder",label:"shoulder",min:0,max:1,step:.01},{key:"saturation",label:"saturation",min:0,max:1.2,step:.01},{key:"lean",label:"lean  cool · warm",min:-1,max:1,step:.01},{key:"split",label:"crossover",min:0,max:1,step:.01},{key:"grain",label:"grain",min:0,max:.1,step:.001},{key:"grainSize",label:"grain size",min:1,max:4,step:.1},{key:"mottle",label:"mottle",min:0,max:1,step:.01},{key:"vignette",label:"vignette",min:0,max:1,step:.01},{key:"leak",label:"light leak",min:0,max:1,step:.01}];function Oe(){const[r,F]=i.useState(N),[v,T]=i.useState(R[0]),[w,l]=i.useState(!1),[L,s]=i.useState(!1),[O,x]=i.useState(()=>Math.random()*10),[m,g]=i.useState(P),[p,h]=i.useState(re),[d,k]=i.useState(A.photoOpacity),[C,E]=i.useState(A.edgeFade),u=m[p]??m[0],$=p>=P.length,z=i.useRef(null),H=()=>{const e=m.length-P.length+1;g(o=>[...o,{...u,name:`own ${e}`}]),h(m.length)},K=()=>{g(e=>e.filter((o,a)=>a!==p)),h(Math.max(0,p-1))},B=(e,o)=>g(a=>a.map((b,I)=>I===p?{...b,[e]:xe(o)}:b)),M=e=>{!e||!e.type.startsWith("image/")||T(URL.createObjectURL(e))},G=e=>{var o;e.preventDefault(),M((o=e.dataTransfer.files)==null?void 0:o[0])},q=w?{...r,amount:0}:r,V=async()=>{const e=Object.keys(r).map(o=>`  ${o}: ${Number(r[o].toFixed(3))},`);try{const o=$?`
{ name: "${u.name}", ${D.map(({key:a})=>`${a}: [${u[a].map(b=>Number(b.toFixed(3))).join(", ")}]`).join(", ")} }`:` ${u.name}`;await navigator.clipboard.writeText(`{
${e.join(`
`)}
}
// stock:${o}
// photo opacity: ${d.toFixed(2)}, edge fade: ${C.toFixed(1)} mm`),s(!0),window.setTimeout(()=>s(!1),1600)}catch{}};return t.jsxs("main",{onDragOver:e=>e.preventDefault(),onDrop:G,style:{position:"relative",width:"100%",height:"100dvh",overflow:"hidden",background:"linear-gradient(#ededE8, #e4e6e3 50%, #d6dcd9)"},children:[t.jsx(te,{orthographic:!0,camera:{position:[0,0,10],zoom:1,near:.1,far:100},dpr:[1,2],gl:{antialias:!0,alpha:!0},style:{position:"absolute",inset:0},children:t.jsx(we,{url:v,look:q,stock:u,photoOpacity:d,edgeFade:C,seed:O})}),t.jsx(Z,{layout:"absolute",carousel:!1}),t.jsx("p",{style:{...J,position:"absolute",top:26,left:28,margin:0,zIndex:20},children:"lab — film"}),t.jsxs("div",{style:{position:"absolute",left:"calc(50% - 130px)",top:56,transform:"translateX(-50%)",width:"min(30em, 70vw)",textAlign:"center",pointerEvents:"none"},children:[t.jsx("p",{style:{...Q,margin:0,color:c},children:"the photo, developed"}),t.jsx("p",{style:{margin:"8px 0 0",fontFamily:ee,fontSize:n,lineHeight:1.45,color:c},children:"drop a photo anywhere, or choose one below. hold the strip to see the photo as it was."})]}),t.jsx("button",{type:"button","aria-label":"hold to see the photo as it was","aria-pressed":w,onPointerDown:e=>{if(e.button===0){try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}l(!0)}},onPointerUp:()=>l(!1),onPointerCancel:()=>l(!1),onLostPointerCapture:()=>l(!1),onKeyDown:e=>{(e.key===" "||e.key==="Enter")&&!e.repeat&&(e.preventDefault(),l(!0))},onKeyUp:e=>{(e.key===" "||e.key==="Enter")&&(e.preventDefault(),l(!1))},onContextMenu:e=>e.preventDefault(),style:{position:"absolute",left:0,top:0,bottom:0,right:300,border:"none",outline:"none",background:"transparent",touchAction:"none",cursor:"default",zIndex:5}}),t.jsxs("div",{style:{position:"absolute",left:"calc(50% - 130px)",bottom:34,transform:"translateX(-50%)",display:"flex",alignItems:"center",gap:14,zIndex:10},children:[t.jsx(S,{label:"choose a photo",onClick:()=>{var e;return(e=z.current)==null?void 0:e.click()}}),t.jsx("span",{style:{fontFamily:f,fontSize:n,color:c,opacity:.6,marginLeft:10},children:"or one of these"}),R.map(e=>t.jsx("button",{type:"button","aria-label":"select photo","aria-pressed":v===e,onClick:()=>T(e),style:{width:44,height:44,flex:"0 0 44px",padding:0,overflow:"hidden",borderRadius:"50%",border:`1px solid rgba(123, 123, 135, ${v===e?.6:.25})`,background:"#e7e7e8",boxShadow:"0 6px 18px rgba(40, 36, 48, 0.1)",cursor:"pointer",opacity:.85},children:t.jsx("img",{src:e,alt:"",style:{display:"block",width:"100%",height:"100%",objectFit:"cover"}})},e)),t.jsx("span",{"aria-live":"polite",style:{fontFamily:f,fontSize:n,color:c,opacity:w?.7:0,transition:"opacity 300ms ease",marginLeft:10},children:"as uploaded"})]}),t.jsx("input",{ref:z,type:"file",accept:"image/*","aria-label":"choose a photo",style:{display:"none"},onChange:e=>{var o;return M((o=e.target.files)==null?void 0:o[0])}}),t.jsxs("aside",{"aria-label":"film look",style:{position:"absolute",top:0,right:0,bottom:0,width:260,padding:"64px 28px 28px 24px",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:10,zIndex:10,overflowY:"auto",borderLeft:"1px solid rgba(123, 123, 135, 0.14)",background:"rgba(236, 237, 236, 0.5)",backdropFilter:"blur(6px)"},children:[t.jsxs("div",{style:{marginBottom:8},children:[t.jsxs("span",{style:{display:"flex",justifyContent:"space-between",fontFamily:f,fontSize:n,color:c},children:[t.jsx("span",{children:"stock"}),t.jsx("span",{style:{opacity:.6},children:u.name})]}),t.jsxs("div",{role:"radiogroup","aria-label":"stock",style:{display:"flex",flexWrap:"wrap",gap:8,marginTop:8},children:[m.map((e,o)=>{const a=o===p;return t.jsx("button",{type:"button",role:"radio","aria-checked":a,"aria-label":e.name,onClick:()=>h(o),style:{width:44,height:22,padding:0,borderRadius:3,cursor:"pointer",border:`1px solid rgba(123, 123, 135, ${a?.7:.22})`,boxShadow:a?"0 0 0 2px rgba(236, 237, 236, 1), 0 0 0 3px rgba(123, 123, 135, 0.35)":"none",background:`linear-gradient(100deg, ${j(e.low)}, ${j(e.base)} 45%, ${j(e.high)})`}},o)}),t.jsx("button",{type:"button","aria-label":"add a stock from this one",onClick:H,style:{width:44,height:22,padding:0,borderRadius:3,cursor:"pointer",border:"1px dashed rgba(123, 123, 135, 0.4)",background:"transparent",color:c,fontFamily:f,fontSize:n,lineHeight:1,opacity:.7},children:"+"})]}),$&&t.jsxs("div",{style:{marginTop:10,display:"flex",flexDirection:"column",gap:6},children:[D.map(({key:e,label:o})=>t.jsxs("label",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",fontFamily:f,fontSize:n,color:c,cursor:"pointer"},children:[t.jsx("span",{children:o}),t.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:[t.jsx("span",{style:{opacity:.6,fontVariantNumeric:"tabular-nums"},children:j(u[e])}),t.jsx("input",{type:"color",className:"film-color","aria-label":`${o} colour`,value:j(u[e]),onChange:a=>B(e,a.target.value)})]})]},e)),t.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:2},children:t.jsx(S,{label:"remove this stock",onClick:K,style:{fontSize:n}})})]})]}),t.jsxs("label",{style:{display:"block",marginBottom:4},children:[t.jsxs("span",{style:{display:"flex",justifyContent:"space-between",fontFamily:f,fontSize:n,color:c},children:[t.jsx("span",{children:"photo opacity"}),t.jsx("span",{style:{opacity:.6,fontVariantNumeric:"tabular-nums"},children:d.toFixed(2)})]}),t.jsx("input",{type:"range",className:"film-range",min:.3,max:1,step:.01,value:d,onChange:e=>k(Number(e.target.value))})]}),t.jsxs("label",{style:{display:"block",marginBottom:4},children:[t.jsxs("span",{style:{display:"flex",justifyContent:"space-between",fontFamily:f,fontSize:n,color:c},children:[t.jsx("span",{children:"edge fade"}),t.jsxs("span",{style:{opacity:.6,fontVariantNumeric:"tabular-nums"},children:[C.toFixed(1)," mm"]})]}),t.jsx("input",{type:"range",className:"film-range",min:.3,max:8,step:.1,value:C,onChange:e=>E(Number(e.target.value))})]}),ke.map(({key:e,label:o,min:a,max:b,step:I})=>t.jsxs("label",{style:{display:"block"},children:[t.jsxs("span",{style:{display:"flex",justifyContent:"space-between",fontFamily:f,fontSize:n,color:c},children:[t.jsx("span",{children:o}),t.jsx("span",{style:{opacity:.6,fontVariantNumeric:"tabular-nums"},children:r[e].toFixed(I<.01?3:2)})]}),t.jsx("input",{type:"range",className:"film-range",min:a,max:b,step:I,value:r[e],onChange:X=>F(Y=>({...Y,[e]:Number(X.target.value)}))})]},e)),t.jsxs("div",{style:{display:"flex",gap:18,marginTop:10},children:[t.jsx(S,{label:"another strip",onClick:()=>x(Math.random()*10),style:{fontSize:n}}),t.jsx(S,{label:"reset",onClick:()=>{F(N),k(A.photoOpacity),E(A.edgeFade)},style:{fontSize:n}}),t.jsx(S,{label:L?"copied":"copy values",onClick:()=>void V(),style:{fontSize:n}})]})]}),t.jsx("style",{children:`
        .film-range { -webkit-appearance: none; appearance: none; width: 100%; height: 18px; margin: 0; background: transparent; cursor: pointer; display: block; }
        .film-range::-webkit-slider-runnable-track { height: 1px; background: rgba(123, 123, 135, 0.4); }
        .film-range::-moz-range-track { height: 1px; background: rgba(123, 123, 135, 0.4); }
        .film-range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 9px; height: 9px; border-radius: 50%; margin-top: -4px; background: #7b7b87; border: none; }
        .film-range::-moz-range-thumb { width: 9px; height: 9px; border-radius: 50%; background: #7b7b87; border: none; }
        .film-range:focus-visible { outline: none; }
        .film-range:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 3px rgba(123, 123, 135, 0.25); }
        .film-color { -webkit-appearance: none; appearance: none; width: 28px; height: 18px; padding: 0; border: 1px solid rgba(123, 123, 135, 0.35); border-radius: 3px; background: transparent; cursor: pointer; }
        .film-color::-webkit-color-swatch-wrapper { padding: 0; }
        .film-color::-webkit-color-swatch { border: none; border-radius: 2px; }
        .film-color::-moz-color-swatch { border: none; border-radius: 2px; }
      `})]})}export{Oe as FilmPreview};
