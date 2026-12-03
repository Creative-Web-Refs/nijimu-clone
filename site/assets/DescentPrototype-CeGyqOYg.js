import{r as o,H as ds,j as r,J as cr,K as ba,O as Sa,u as Ma,Q as Lr,F as vn,C as bt,n as on,S as xn,R as fs,l as Ea,U as ms,V as er,W as Aa,X as ps,y as gs,h as vs,i as To,s as xs,t as Ro,w as ys,x as ws,Y as ka,Z as Ta,_ as Ra,$ as bs,a0 as Ss,a1 as Ms,a2 as Es,a3 as As,a4 as gr,a5 as vr,a6 as ks,a7 as Ts,a8 as Rs,P as _s,B as Gn,a9 as Ps,M as Or,aa as Fs,I as _o,c as Yr,ab as Xe,f as Cs,g as js,e as xr,b as Is,ac as Ds,z as Nr,ad as Ls,ae as Os,af as Ns,ag as zs,ah as Po,ai as ln,aj as we,ak as $n,al as Hs,am as Us,an as Bs,ao as Fo,ap as Ws,aq as Gs,ar as $s,as as Vs}from"./index-BlnYIBSr.js";import{F as Kr,c as _a,a as Pa,k as Fa,w as Ca,s as ja,b as Ia,B as qs,d as qt,g as zr,e as rr,f as Da,h as La,i as Xs,j as Ys,l as Ks,m as Co,n as jo,o as Zs,p as Qs,D as Js,V as ei,M as ti,q as ni,v as ri,r as oi}from"./VesselPreview-CkCeo9k_.js";import{W as Mn,H as or,V as Ye,S as Dn,N as ar,M as bn,P as sr,a as ir,O as Zr,u as Qr,b as ue,c as Hr,B as Oa,D as tr,F as Na,C as At,d as Ur,e as ai,Z as Io,f as si,A as ii,g as za,h as li,i as ci,j as Ha,k as wt,l as ui,T as hi,m as di,n as fi,R as mi,o as pi,E as Do,Q as yr,p as Jr,q as rn,r as _n}from"./react-three-fiber.esm-BLZFuKJB.js";import{v as Ln,u as gi,a as vi,M as xi,P as yi,b as wi,c as bi,F as Lo,s as Oo,p as Si,d as Mi,e as Ei,f as Ai,g as eo,h as Ua,i as ki,j as Ti,k as Ri,l as _i,m as wr,n as Pi,A as Fi,o as Ci}from"./MemoryPondPage-DK-OFGvz.js";import{m as ji,g as Ii,d as Br,u as Di,F as Sn,l as Li,a as Oi,r as Ni}from"./MemoryCarouselPage-kBnWmPoV.js";import{S as to,s as zi,r as Hi}from"./assessMemory-Cuah_syy.js";import{g as Ba,P as No}from"./transcribe-DR6bu08K.js";import{P as Wa}from"./PillButton-BXikoTva.js";import{T as It}from"./TextButton-Cgh6WfaR.js";import{c as zo,p as Ui,u as Bi,h as br,l as Ho}from"./useHandTracking-1EqobBnF.js";import{M as Vn,b as Wi,a as Gi}from"./SceneViewer-BQ80f4RC.js";import{C as $i,a as Uo,b as Sr,I as Vi}from"./PuddleBackdrop-Cfur8or7.js";import{S as Mr}from"./SpectrumSlider-BJki4rwx.js";import{c as qi}from"./useArtifactGeometry-B5HureYC.js";import{p as Xi,a as Yi,b as Bo,S as Ki,F as Zi,c as Qi,d as Ji,f as el,e as tl,s as nl,g as Wo}from"./memory-photo-02-0aBjNMd8.js";import"./OrbitControls-CfFFk4P1.js";const Ga=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,rl=`
  uniform sampler2D uImage;
  uniform vec2 uStep;
  uniform float uExtract;
  varying vec2 vUv;
  ${Kr}
  vec3 sampleLight(vec2 uv) { return finite4(texture2D(uImage, clamp(uv, 0.0, 1.0))).rgb; }
  void main() {
    if (uExtract > .5) {
      vec3 c = (sampleLight(vUv + uStep * vec2(-1, -1))
        + sampleLight(vUv + uStep * vec2(1, -1))
        + sampleLight(vUv + uStep * vec2(-1, 1))
        + sampleLight(vUv + uStep * vec2(1, 1))) * .25;
      // Ordinary pale water remains below threshold. Only real HDR highlights
      // on the vessel seed the glow, retaining its silhouette and lit folds.
      gl_FragColor = vec4(max(c - vec3(1.0), 0.0), 1.0);
      return;
    }
    vec3 c = vec3(0.0);
    float weight = 0.0;
    for (int i = -6; i <= 6; i++) {
      float w = exp(-float(i * i) / 8.0);
      c += sampleLight(vUv + uStep * float(i)) * w;
      weight += w;
    }
    c /= weight;
    gl_FragColor = vec4(c, 1.0);
  }
`;function ol(){const e={type:or,depthBuffer:!1,stencilBuffer:!1},n=new Mn(1,1,e),t=new Mn(1,1,e),f={uImage:{value:n.texture},uStep:{value:new Ye},uExtract:{value:0}},s=new Dn({vertexShader:Ga,fragmentShader:rl,uniforms:f,depthTest:!1,depthWrite:!1,blending:ar}),a=new bn(new sr(2,2),s);a.frustumCulled=!1;const i=new ir;i.add(a);const h=new Zr(-1,1,1,-1,0,1);return{texture:n.texture,resize(g,d){n.setSize(Math.max(1,Math.ceil(g/4)),Math.max(1,Math.ceil(d/4))),t.setSize(n.width,n.height)},render(g,d,m){f.uImage.value=d,f.uExtract.value=1,f.uStep.value.set(.25/n.width,.25/n.height),g.setRenderTarget(n),g.render(i,h),f.uExtract.value=0;for(let p=0;p<4;p++){const S=1+m*.5;f.uImage.value=n.texture,f.uStep.value.set(S/n.width,0),g.setRenderTarget(t),g.render(i,h),f.uImage.value=t.texture,f.uStep.value.set(0,S/n.height),g.setRenderTarget(n),g.render(i,h)}},dispose(){n.dispose(),t.dispose(),s.dispose(),a.geometry.dispose()}}}function al(){const e={type:or,depthBuffer:!1,stencilBuffer:!1},n=new Mn(1,1,e),t=new Mn(1,1,e),f={uImage:{value:n.texture},uStep:{value:new Ye}},s=new Dn({vertexShader:Ga,uniforms:f,fragmentShader:`
      uniform sampler2D uImage;
      uniform vec2 uStep;
      varying vec2 vUv;
      ${Kr}
      void main() {
        vec4 sum = vec4(0.0);
        float total = 0.0;
        for (int i = -16; i <= 16; i++) {
          float w = exp(-float(i * i) / 64.0);
          // a non-finite tap is left out rather than spread over all 33
          vec4 tap = texture2D(uImage, clamp(vUv + uStep * float(i), 0.0, 1.0));
          if (nonFinite(tap)) continue;
          sum += tap * w;
          total += w;
        }
        gl_FragColor = total > 0.0 ? sum / total : vec4(0.0);
      }
    `,depthTest:!1,depthWrite:!1,blending:ar}),a=new bn(new sr(2,2),s);a.frustumCulled=!1;const i=new ir;i.add(a);const h=new Zr(-1,1,1,-1,0,1);let g=1,d=1;return{texture:t.texture,resize(m,p){g=m,d=p,n.setSize(Math.max(1,Math.ceil(m/2)),Math.max(1,Math.ceil(p/2))),t.setSize(n.width,n.height)},render(m,p,S){f.uImage.value=p,f.uStep.value.set(S/(16*g),0),m.setRenderTarget(n),m.render(i,h),f.uImage.value=n.texture,f.uStep.value.set(0,S/(16*d)),m.setRenderTarget(t),m.render(i,h)},dispose(){n.dispose(),t.dispose(),s.dispose(),a.geometry.dispose()}}}let Go=null;function sl(e,n){if(Go=null,!!e)try{Go={url:e.toDataURL("image/png"),artifactOnly:n}}catch{}}function il(e){const{size:n}=Qr(),t=n.width<=600&&n.width<n.height,f=o.useMemo(()=>{const s=ds().map((g,d)=>{var m;return{id:g.id,index:d,state:Ii(g),place:ji(d,(m=g.look)==null?void 0:m.vividness)}});if(!t)return s;const a={w:n.width,h:n.height},i=g=>Br(g.index,g.place,Sn,a).size;return s.slice(0,$o.length).sort((g,d)=>i(d)-i(g)).map((g,d)=>({...g,place:{...g.place,...$o[ll[d]]}}))},[t]);return r.jsx(r.Fragment,{children:f.map(s=>r.jsx(cl,{...e,...s},s.id))})}const $o=[{sx:-.3,sy:-.175},{sx:.05,sy:-.19},{sx:.33,sy:-.16},{sx:-.4,sy:-.01},{sx:.4,sy:.04},{sx:-.25,sy:.17},{sx:.08,sy:.195},{sx:.32,sy:.16}],ll=[5,0,7,2,6,1,3,4],Vo=48;function cl(e){const{state:n}=e,t=Di({form:n.form,morph:n.tune.morph,tune:n.tune,sheetMode:n.sheetMode,seed:n.seed,sheetSize:n.tune.sheetSize},20+e.index);return t?r.jsx(ul,{...e,parts:t}):null}function ul({index:e,state:n,place:t,stage:f,anchor:s,depth:a,shift:i,sceneTexture:h,edgePrint:g,parts:d}){const m=o.useRef(null),{camera:p,size:S,gl:j}=Qr(),C=o.useMemo(()=>{const{glass:b,sheet:T}=d;b.geometry.computeBoundingBox();const te=b.geometry.boundingBox,E=te.getCenter(new ue);let v=0;for(let Q=0;Q<b.positions.length;Q+=3)v+=Math.hypot(b.positions[Q],b.positions[Q+2]);v/=Math.max(1,b.positions.length/3);const z=Math.max(.5,(te.max.y-te.min.y)/2,v*1.45);return b.geometry.computeBoundingSphere(),{glass:b,sheet:T,center:E,height:2*z*1.12,radius:b.geometry.boundingSphere.radius}},[d]),V=o.useMemo(()=>{const b=_a(h),T=Pa(g),te=Fa(n.tune.keyAzimuth,n.tune.keyElevation),E=Br(e,t,Sn,{w:1e3,h:800}).haze,v={...n.tune,haze:1-(1-n.tune.haze)*(1-E*.38),ground:0},z=[.8,.82,.82];return Ca(b,{tune:v,seed:n.seed,key:te,patches:ja(n.seed,3,1.1),room:n.room,groundY:-100,reflect:-1,air:z,span:{lo:C.glass.lo,hi:C.glass.hi}}),Ia(T,{tune:v,seed:n.seed,key:te,sheet:C.sheet,sheetMode:n.sheetMode,face:n.face,edgePrint:g,groundY:-100,reflect:-1,air:z}),T.uPhoto.value=qs,T.uDevelop.value=1.45,{g:b,s:T}},[n,C,h,g,t,e]);o.useEffect(()=>{let b=!0;return n.url&&Li(n.url).then(T=>{b&&(V.s.uPhoto.value=T.texture,V.s.uImageAspect.value=T.aspect)}).catch(()=>{}),()=>{b=!1}},[n.url,V]);const q=o.useMemo(()=>new ue,[]);return Hr((b,T)=>{if(!m.current||(m.current.visible=f.current.step==="distance",!m.current.visible))return;const te=p,E=te.position.distanceTo(s.current),v=f.current.foregroundBounds,z=Br(e,t,a.current,{w:S.width,h:S.height},v?{bounds:v,shift:i.current??0,radiusRatio:C.radius/C.height}:void 0);if(m.current.visible=z.opacity>.001,!m.current.visible)return;const Q=E*z.depth/Sn,ne=Ln(te)*Q,w=z.y+(i.current??0)*S.height;q.set((z.x/S.width-.5)*2*ne*te.aspect,(.5-w/S.height)*2*ne,-Q),m.current.position.copy(q.applyQuaternion(te.quaternion).add(te.position)),m.current.quaternion.copy(te.quaternion),m.current.rotateY(-n.tune.anchorAngle*Math.PI/180);const u=E*Math.max(.3,z.depth)/Sn,A=z.size/S.height*2*Ln(te)*u/C.height;m.current.scale.setScalar(A),m.current.traverse(J=>{J instanceof bn&&J.layers.isEnabled(qt)&&(J.renderOrder=100-z.depth*2)});const D=S.width<=600&&S.width<S.height?v==null?void 0:v.top:void 0,Y=D===void 0?1:Math.min(1,Math.max(0,(w-z.size/2-(D-Vo))/Vo));V.g.uReveal.value=V.s.uReveal.value=z.opacity*Y,V.g.uTime.value+=T,j.getDrawingBufferSize(V.g.uResolution.value)}),r.jsx("group",{ref:m,visible:!1,children:r.jsxs("group",{position:[-C.center.x,-C.center.y,-C.center.z],children:[r.jsx("mesh",{geometry:C.glass.geometry,layers:qt,renderOrder:100-t.z*2,children:r.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,side:Oa,vertexShader:rr,fragmentShader:zr,uniforms:V.g})}),r.jsx("mesh",{geometry:C.sheet.geometry,renderOrder:4,children:r.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,side:tr,vertexShader:La,fragmentShader:Da,uniforms:V.s})}),r.jsx("mesh",{geometry:C.glass.geometry,layers:qt,renderOrder:100-t.z*2,children:r.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,side:Na,vertexShader:rr,fragmentShader:zr,uniforms:V.g})})]})})}const ht=16,In=e=>Math.round(Math.max(0,Math.min(ht,Number.isFinite(e)?e:0))*4)/4,hl=.05,dl=e=>{const n=Math.min(1,Math.max(0,Number.isFinite(e)?e:0));return n<hl?.6:n};function fl(e,n){return{...e,side:{...e.side,m:In(n)}}}const jt={closed:.08,open:1.35,smoothMs:160,updateMs:200,settleMs:200,reverseMs:300,deadband:.18,maxStep:2};function qo(e,n=1){const t=[e[0],e[9],e[4],e[8]];if(!Number.isFinite(n)||n<=0||t.some(i=>!i||!Number.isFinite(i.x)||!Number.isFinite(i.y)))return null;const f=(i,h)=>Math.hypot((i.x-h.x)*n,i.y-h.y),s=f(e[0],e[9]);if(s<.025)return null;const a=f(e[4],e[8])/s;return Math.max(0,Math.min(1,(a-jt.closed)/(jt.open-jt.closed)))*ht}function ml(){let e=null,n=0,t=0,f=0,s=0,a=0,i=0;const h=()=>{e=null,n=0,s=0,i=0},g=(d,m)=>{const p=qo(d,m);return p===null?null:Math.max(0,Math.min(ht,p+n))};return{reset:h,live:(d,m)=>e===null?null:g(d,m),update(d,m,p,S){const j=qo(d,m);if(j===null||!Number.isFinite(p))return h(),null;if(e===null)return e=In(S),n=e-j,t=f=p,null;const C=Math.max(0,Math.min(ht,j+n)),V=Math.max(0,Math.min(100,p-t));t=p,e+=(C-e)*(1-Math.exp(-V/jt.smoothMs));const q=In(e),b=Math.sign(e-S);if(q===S||Math.abs(e-S)<jt.deadband||Math.abs(C-S)<jt.deadband||Math.sign(C-S)!==b)return s=0,null;s!==b&&(s=b,a=p);const T=i!==0&&b!==i?jt.reverseMs:jt.settleMs;return p-a<T||p-f<jt.updateMs?null:(f=p,i=b,s=0,In(S+Math.max(-2,Math.min(jt.maxStep,q-S))))}}}function pl(e,n=1){const t=[0,5,9,13,17,6,8,10,12,14,16,18,20];if(!e||!Number.isFinite(n)||n<=0||t.some(h=>{const g=e[h];return!g||!Number.isFinite(g.x)||!Number.isFinite(g.y)||g.x<0||g.x>1||g.y<0||g.y>1}))return null;const f=(h,g)=>Math.hypot((e[h].x-e[g].x)*n,e[h].y-e[g].y),s=f(0,9),a=f(5,17);return s<.025||a/s<.42||a/s>1.8||[8,12,16,20].filter(h=>f(0,h)>f(0,h-2)+s*.18).length<3?null:Math.sqrt(a*s)}const gl=e=>Math.max(0,Math.min(1,e));function vl(){let e=null,n=0,t=0,f=0,s=0;const a=()=>{e=null};return{reset:a,update(i,h,g,d){const m=pl(i,h);if(m===null||!Number.isFinite(g)||!Number.isFinite(d))return a(),null;const p=Math.log(m)/Math.log(1.65);if(e===null)return e=n=p,t=f=d,s=g,null;const S=Math.max(0,Math.min(100,g-s));s=g,e+=(p-e)*(1-Math.exp(-S/150));const j=e-n;return Math.abs(d-f)>1e-4&&Math.abs(d-t)>.02&&(t=d),Math.abs(j)>=.006&&(n=e,t=gl(t+j)),f=d,Math.abs(t-d)<1e-6?null:t}}}const qn={stillBand:.04,stillMs:520,breakBand:.08,breakMs:560};function xl(e={}){const n=e.stillBand??qn.stillBand,t=e.stillMs??qn.stillMs,f=e.breakBand??qn.breakBand,s=e.breakMs??qn.breakMs;let a=!1,i=0,h=0,g=!1,d=!1,m=null,p=null;return{reset:()=>{a=!1,g=!1,d=!1,m=null,p=null},idle:()=>{p=null},sync:q=>{Number.isFinite(q)&&(i=h=q)},update:(q,b,T)=>!Number.isFinite(q)||!Number.isFinite(b)||!Number.isFinite(T)?{apply:null,locked:!1}:d?a?Math.abs(q-i)<f?(p=null,{apply:null,locked:!1}):(p===null&&(p=b),b-p<s?{apply:null,locked:!1}:(a=!1,g=!0,m=null,p=null,h=q,{apply:q,locked:!1})):Math.abs(q-h)>=n?(g=!0,m=null,h=q,{apply:q,locked:!1}):g?(m===null&&(m=b),b-m>=t?(a=!0,i=T,m=null,{apply:null,locked:!0}):{apply:null,locked:!1}):{apply:null,locked:!1}:(d=!0,h=T,{apply:null,locked:!1}),get engaged(){return a},get held(){return i}}}function yl(e,n,t,f,s=!1){if(e.length!==n.positions.length)throw new Error("Artifact pose topology changed");const a=Math.max(0,Math.min(1,t)),i=a*a*(3-2*a),h=s?1:1-Math.exp(-Math.max(0,Math.min(.05,f))/.14);if(h===0)return!1;let g=0;for(let d=0;d<e.length;d++){const m=n.sphere[d]+(n.positions[d]-n.sphere[d])*i,p=m-e[d];e[d]=Math.abs(p)<1e-4?m:e[d]+p*h,g=Math.max(g,Math.abs(m-e[d]))}return g<1e-6}function Xo(e){const n=new Intl.Segmenter(void 0,{granularity:"grapheme"});return Array.from(n.segment(e),t=>t.segment)}function $a(e,n){const t=(n*17+e.codePointAt(0))%11/10;return/[.!?。！？]/u.test(e)?280+t*140:/[,;:，；：—]/u.test(e)?150+t*90:/\s/u.test(e)?85+t*55:18+t*20}const Yo=8e3;function wl(e){let n=0;return e.forEach((t,f)=>{n+=$a(t,f)}),n>Yo?Yo/n:1}const bl=8,Sl=Ea.lineHeight,Ko=`calc(${bl} * ${Sl}em)`,Xn="0.9em",Er=12;function Ar(e,n){if(!(!e&&!n))return e&&n?`linear-gradient(to bottom, transparent, #000 ${Xn}, #000 calc(100% - ${Xn}), transparent)`:n?`linear-gradient(to bottom, #000 calc(100% - ${Xn}), transparent)`:`linear-gradient(to bottom, transparent, #000 ${Xn})`}const Ml={x:.5,y:.75,strength:.7,soft:!0},El=400,Al=.3,kl=14.6,kr=e=>e.replace(/\s+/g," ").trim();function Tl({reducedMotion:e=!1,onTranscribingPulse:n}){const t=cr(),f=ba(),s=Sa(),a=Ma(),i=s.state??null,h=i==null?void 0:i.focus,g=i==null?void 0:i.transcriptionId,d=Ba(g),[m,p]=o.useState(()=>{var l,R,x;return(l=i==null?void 0:i.transcript)!=null&&l.trim()?i.transcript:(x=(R=d==null?void 0:d.result)==null?void 0:R.transcript)!=null&&x.trim()?d.result.transcript:g?"":to}),[S,j]=o.useState(()=>{var l,R,x;return(l=i==null?void 0:i.transcript)!=null&&l.trim()?null:d!=null&&d.result&&!((R=d.result.transcript)!=null&&R.trim())?{kind:"failed",detail:d.result.error}:g&&!d&&!((x=i==null?void 0:i.transcript)!=null&&x.trim())?{kind:"lost"}:null}),[C,V]=o.useState(()=>{var l;return!((l=i==null?void 0:i.transcript)!=null&&l.trim())&&!!d&&d.result===null}),q=m.split(/\s+/),b=o.useMemo(()=>{let l=0;return{parts:m.split(/\s+/).map(x=>{const me=Xo(x),Te={characters:me,start:l};return l+=me.length+1,Te}),characters:Xo(m.split(/\s+/).join(" "))}},[m]),T=!!(i!=null&&i.transcriptReady)&&!!m.trim(),[te,E]=o.useState(()=>T?b.characters.length:0),[v,z]=o.useState(!T),[Q,ne]=o.useState(T),[w,u]=o.useState(!1),A=o.useRef(null);o.useEffect(()=>()=>{A.current!==null&&window.clearTimeout(A.current)},[]);const D=o.useRef(null),Y=o.useRef(null),J=o.useRef(n);J.current=n;const ye=!S&&(C||v);o.useEffect(()=>{if(!ye||e)return;let l;const R=()=>{var x;(x=J.current)==null||x.call(J,{...Ml,strength:.6+Math.random()*.16}),l=window.setTimeout(R,1250+Math.random()*450)};return R(),()=>window.clearTimeout(l)},[ye,e]);const he=o.useRef(null),H=o.useRef(!0),B=o.useRef(0),[K,ee]=o.useState({top:!1,bottom:!1}),X=o.useRef(T),[G]=o.useState(()=>(i==null?void 0:i.memoryId)??crypto.randomUUID());o.useEffect(()=>{C||S||!m.trim()||(i==null?void 0:i.transcript)===m&&(i==null?void 0:i.memoryId)===G&&(i==null?void 0:i.transcriptReady)===!v||a(Lr+s.search,{replace:!0,state:{...i,memoryId:G,transcript:m,transcriptReady:!v}})},[m,C,S,v,G,i,s.search,a]),o.useEffect(()=>{if(!d||!C)return;let l=!0;return d.promise.then(R=>{var x;l&&((x=R.transcript)!=null&&x.trim()?p(R.transcript):j({kind:"failed",detail:R.error}),V(!1))}),()=>{l=!1}},[d,C]),o.useEffect(()=>{if(C||S||!m.trim())return;if(X.current||e){E(b.characters.length),X.current=!0,H.current=!1,z(!1),ne(!0);return}let l=0;const R=wl(b.characters);E(0);const x=()=>{if(l++,E(l),l>=b.characters.length){X.current=!0,z(!1),Y.current=window.setTimeout(()=>ne(!0),300);return}D.current=window.setTimeout(x,$a(b.characters[l-1],l-1)*R)};return D.current=window.setTimeout(x,180),()=>{D.current!==null&&window.clearTimeout(D.current),Y.current!==null&&window.clearTimeout(Y.current)}},[b,C,S,m,e]),o.useEffect(()=>{if(!v||C||S)return;const l=R=>{if(R.button!==0)return;const x=R.target;x instanceof Element&&x.closest("button, a, input, textarea, [data-transcript-viewport]")||(D.current!==null&&(clearTimeout(D.current),D.current=null),X.current=!0,H.current=!1,E(b.characters.length),z(!1),ne(!0))};return window.addEventListener("pointerdown",l),()=>window.removeEventListener("pointerdown",l)},[v,C,S,b]);const le=()=>{a(er+s.search,{state:{...h?{focus:h}:{},...i!=null&&i.shape?{shape:i.shape}:{}}})},I=()=>{var R;if(w||!Q||C||S)return;const l=ae?L():m;l.trim()&&((R=ce.current)==null||R.blur(),u(!0),A.current=window.setTimeout(()=>{a(Aa+s.search,{state:{...i,transcript:l,memoryId:G,transcriptReady:!0,focus:h}})},e?0:1e3))},ae=!v&&!C&&!S,ce=o.useRef(null),ke=o.useRef(null),[Ke,Tt]=o.useState(void 0),[Je,Oe]=o.useState(!1),Ie=o.useMemo(()=>kr(m),[ae]);o.useLayoutEffect(()=>{const l=ce.current;if(!ae||!l)return;const R=getComputedStyle(l),x=document.createElement("canvas").getContext("2d"),me=parseFloat(R.fontSize)||16;if(x){x.font=`${R.fontStyle} ${R.fontWeight} ${R.fontSize} ${R.fontFamily}`;const Te=x.measureText(" ").width/me,pe=(parseFloat(R.letterSpacing)||0)/me;Tt(`${(Al-Te-pe).toFixed(4)}em`)}},[ae]),o.useEffect(()=>()=>{ke.current!==null&&window.clearTimeout(ke.current)},[]);const De=()=>ce.current?kr(ce.current.textContent??""):kr(m),L=()=>{ke.current!==null&&window.clearTimeout(ke.current),ke.current=null;const l=De();return l&&l!==m&&p(l),l},rt=()=>{Oe(!De()),ke.current!==null&&window.clearTimeout(ke.current),ke.current=window.setTimeout(L,El)},Rt=Q&&!S,[Ze,Ve]=o.useState(null),St=o.useRef(null),Dt=l=>{const R=l.scrollHeight-l.clientHeight-l.scrollTop,x=l.scrollHeight-l.clientHeight,me=l.scrollTop>8,Te=R>Er;if(ee(pe=>pe.top===me&&pe.bottom===Te?pe:{top:me,bottom:Te}),x<=1)Ve(pe=>pe===null?pe:null);else{const pe=l.clientHeight,Ne=Math.max(16,pe*(l.clientHeight/l.scrollHeight)),ge=Math.max(1,pe-Ne),_t=l.scrollTop/x*ge;Ve(Bt=>Bt&&Math.abs(Bt.top-_t)<.5&&Math.abs(Bt.height-Ne)<.5?Bt:{top:_t,height:Ne})}return R};o.useEffect(()=>{const l=he.current;if(!l)return;let R=!1;const x=()=>{R=!0;const ge=l.scrollTop;l.scrollTop=ge,requestAnimationFrame(()=>{l.scrollTop===ge&&(R=!1)})},me=()=>{const ge=Dt(l);R&&(H.current=ge<=Er,R=!1),B.current=ge},Te=new Set,pe=()=>{const ge=l.firstElementChild;ge&&!Te.has(ge)&&(Te.add(ge),Ne.observe(ge))},Ne=new ResizeObserver(()=>{if(pe(),Dt(l),!H.current)return;const ge=l.scrollHeight-l.clientHeight;ge-l.scrollTop<=1||(B.current=ge-l.scrollTop,l.scrollTo({top:ge,behavior:e||!v?"auto":"smooth"}))});return Ne.observe(l),pe(),l.addEventListener("scroll",me),l.addEventListener("wheel",x,{passive:!0}),l.addEventListener("touchmove",x,{passive:!0}),me(),()=>{Ne.disconnect(),l.removeEventListener("scroll",me),l.removeEventListener("wheel",x),l.removeEventListener("touchmove",x)}},[q.length,Rt,S,v,ae,e]);const ot=l=>{const R=he.current,x=l.currentTarget;if(!R)return;l.preventDefault(),l.stopPropagation(),H.current=!1;const me=R.scrollHeight-R.clientHeight,Te=x.getBoundingClientRect(),pe=(Ze==null?void 0:Ze.height)??16,Ne=Math.max(1,Te.height-pe),_t=(l.clientY-Te.top-pe/2)/Ne*me;l.target===x&&(R.scrollTop=_t),St.current={y:l.clientY,top:R.scrollTop},x.setPointerCapture(l.pointerId)},Ut=l=>{const R=St.current,x=he.current;if(!R||!x)return;const me=x.scrollHeight-x.clientHeight,Te=l.currentTarget.getBoundingClientRect().height,pe=(Ze==null?void 0:Ze.height)??16,Ne=Math.max(1,Te-pe);x.scrollTop=R.top+(l.clientY-R.y)/Ne*me},Xt=()=>{St.current=null;const l=he.current;l&&(H.current=l.scrollHeight-l.clientHeight-l.scrollTop<=Er)};o.useLayoutEffect(()=>{const l=he.current;if(!l||!v||!H.current)return;const R=l.scrollHeight-l.clientHeight,x=R-l.scrollTop;x<=1||(B.current=x,l.scrollTo({top:R,behavior:e?"auto":"smooth"}))},[te,v,e]);const ft=o.useRef(v);return o.useLayoutEffect(()=>{const l=ft.current;ft.current=v;const R=he.current;if(!R||!l||v||!H.current)return;const x=R.scrollHeight-R.clientHeight;x<=1||(B.current=0,R.scrollTop=x,Dt(R))},[v]),r.jsxs("div",{className:"absolute inset-0","data-transcript-screen":!0,style:{userSelect:"text",opacity:w?0:1,transition:"opacity 1s ease",pointerEvents:"none"},children:[r.jsxs("div",{className:"overflow-hidden",style:{position:"absolute",left:"50%",transform:"translateX(-50%)",top:`calc(${vn.headingTop} + 96px)`,bottom:`calc(${vn.surfaceActionBottom} + ${vn.actionHeight+24}px)`,width:"100%",display:"flex",flexDirection:"column",alignItems:"center",gap:24,paddingLeft:"clamp(20px, 5vw, 40px)",paddingRight:"clamp(20px, 5vw, 40px)",pointerEvents:w?"none":"auto"},children:[r.jsx("p",{role:S?"alert":void 0,style:{margin:0,flexShrink:0,minHeight:"1.45em",textAlign:"center",fontFamily:xn,fontSize:on,lineHeight:1.45,color:bt,visibility:S?"visible":"hidden"},children:S?t.couldntHear(S.kind==="lost"?t.transcriptLost:f==="en"&&S.detail?S.detail:t.transcriptFailed):""}),r.jsxs("div",{style:{width:fs,flex:"0 1 auto",minHeight:0,maxHeight:"100%",display:"flex",flexDirection:"column",justifyContent:"flex-start",alignItems:"center",gap:48,cursor:v&&!C?"pointer":void 0},children:[r.jsx("style",{children:`
              .nijimu-transcript-scroll { scrollbar-width: none; }
              .nijimu-transcript-scroll::-webkit-scrollbar { width: 0; height: 0; display: none; }
            `}),r.jsxs("div",{"data-transcript-viewport":!0,style:{position:"relative",width:"100%",maxWidth:"80ch",flex:"0 1 auto",minHeight:0,maxHeight:Ko},children:[r.jsx("div",{ref:he,className:"nijimu-transcript-scroll overflow-y-auto overflow-x-hidden",style:{...Ea,width:"100%",minHeight:0,maxHeight:Ko,color:bt,textAlign:"center",position:"relative",zIndex:0,overflowAnchor:"none",paddingRight:Ze?12:0,...Ar(K.top,K.bottom)?{maskImage:Ar(K.top,K.bottom),WebkitMaskImage:Ar(K.top,K.bottom)}:{}},children:ae?r.jsx("div",{ref:ce,contentEditable:"plaintext-only",suppressContentEditableWarning:!0,role:"textbox","aria-multiline":"true","aria-label":t.transcriptBox,spellCheck:!1,autoCorrect:"off",autoCapitalize:"off",onInput:rt,onBlur:()=>{L()},onKeyDown:l=>{l.stopPropagation(),l.key==="Escape"&&l.currentTarget.blur(),l.key==="Enter"&&l.preventDefault()},style:{outline:"none",caretColor:bt,cursor:"text",wordSpacing:Ke,whiteSpace:"break-spaces",overflowWrap:"break-word",minHeight:"1.45em"},children:Ie}):r.jsxs(r.Fragment,{children:[v&&r.jsx("span",{className:"sr-only",children:m}),q.map((l,R)=>{const x=b.parts[R];if(!x||v&&te<=x.start)return null;const me=te>x.start;return r.jsx("span",{"aria-hidden":v||!me,style:{position:"relative",display:"inline-block",opacity:me?1:0,marginRight:R<q.length-1?"0.3em":0},children:r.jsx("span",{style:{position:"relative",zIndex:1},children:v?x.characters.map((Te,pe)=>r.jsx("span",{style:{opacity:x.start+pe<te?1:0},children:Te},pe)):l})},R)})]})}),Ze&&r.jsx("div",{"aria-hidden":!0,onPointerDown:ot,onPointerMove:Ut,onPointerUp:Xt,onPointerCancel:Xt,style:{position:"absolute",top:3,bottom:3,right:1,width:4,borderRadius:999,background:"rgba(126, 126, 134, .16)",touchAction:"none"},children:r.jsx("div",{style:{position:"absolute",left:0,right:0,top:Ze.top,height:Ze.height,borderRadius:999,background:"rgba(126, 126, 134, .55)"}})})]})]})]}),r.jsx(ms,{ready:ae&&!w,top:`calc(${vn.headingTop} + 121px - ${kl}vh)`}),(!C||S)&&r.jsx("div",{style:{position:"absolute",left:0,right:0,marginInline:"auto",width:"fit-content",bottom:vn.surfaceActionBottom,minHeight:vn.actionHeight,display:"flex",alignItems:"center",justifyContent:"center",gap:22,pointerEvents:"auto"},children:S?r.jsx(It,{label:t.recordAgain,onClick:le,style:{width:"9em",justifyContent:"center",mixBlendMode:"multiply"}}):r.jsxs(r.Fragment,{children:[r.jsx(It,{label:t.recordAgain,onClick:le,style:{width:"9em",justifyContent:"center",mixBlendMode:"multiply",visibility:g||Rt?"visible":"hidden"}}),r.jsx(Wa,{label:t.continue,trailing:"›",surface:"glass",textBlend:"multiply",onClick:I,disabled:w||Je,style:{visibility:Rt&&!Je?"visible":"hidden"}})]})})]})}const Zo="/assets/gesture-shape-palm-BHBsNaoU.png",Rl="/assets/gesture-shape-prayer-CxjAmVL9.png",_l="/assets/gesture-feeling-horizontal-DHRaVRNx.png",Pl="/assets/gesture-distance-open-CtyPBJ0m.png",Fl="/assets/gesture-color-pinch-Cub7sfLj.png",Cl="/assets/gesture-rhythm-pinch-Cp9nz1io.gif",jl="/assets/gesture-rhythm-pinch-still-DgeGc1EQ.png",Il=.17,Dl=1.2,Qo={shape:{w:128,h:80},rhythm:{w:70,h:84},feeling:{w:84,h:58},distance:{w:74*1.06,h:74*1.06},color:{w:94,h:58}};function Jo({kind:e,active:n,style:t}){return r.jsxs("div",{className:"nijimu-gesture-hint","aria-hidden":!0,"data-kind":e,style:{position:"absolute",top:210,left:"50%",transform:"translateX(-50%)",zIndex:20,pointerEvents:"none",display:"block",width:e==="shape"?180:96,height:88,opacity:n?0:.92,transition:"opacity 0.9s ease",...t},children:[r.jsx("svg",{width:"0",height:"0","aria-hidden":!0,style:{position:"absolute"},children:r.jsxs("filter",{id:"nijimu-gesture-thicken",x:"-10%",y:"-10%",width:"120%",height:"120%",colorInterpolationFilters:"sRGB",children:[r.jsx("feGaussianBlur",{in:"SourceGraphic",stdDeviation:Il,result:"spread"}),r.jsx("feComponentTransfer",{in:"spread",result:"firm",children:r.jsx("feFuncA",{type:"linear",slope:Dl})}),r.jsxs("feMerge",{children:[r.jsx("feMergeNode",{in:"firm"}),r.jsx("feMergeNode",{in:"SourceGraphic"})]})]})}),r.jsx("div",{className:"nijimu-gesture-hint-stage",style:{filter:"url(#nijimu-gesture-thicken)"},children:e==="shape"?r.jsxs(r.Fragment,{children:[r.jsx("img",{className:"nijimu-gesture-shape-prayer",src:Rl,alt:""}),r.jsx("img",{className:"nijimu-gesture-shape-left",src:Zo,alt:""}),r.jsx("img",{className:"nijimu-gesture-shape-right",src:Zo,alt:""})]}):e==="rhythm"?r.jsxs("picture",{children:[r.jsx("source",{media:"(prefers-reduced-motion: reduce)",srcSet:jl}),r.jsx("img",{className:"nijimu-gesture-rhythm",src:Cl,alt:"",width:320,height:384})]}):e==="feeling"?r.jsx("img",{className:"nijimu-gesture-feeling",src:_l,alt:""}):e==="color"?r.jsx("img",{className:"nijimu-gesture-color",src:Fl,alt:""}):r.jsx("img",{className:"nijimu-gesture-distance-open",src:Pl,alt:""})},e),r.jsx("style",{children:`
        .nijimu-gesture-hint-stage {
          position: relative;
          width: 100%;
          height: 100%;
        }
        .nijimu-gesture-rhythm { width: 70px; height: 84px; }
        .nijimu-gesture-hint img {
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          bottom: 0;
          margin: auto;
          display: block;
          object-fit: contain;
          max-width: none;
        }
        /* Sized so stroke weight matches feeling (~84px wide). */
        .nijimu-gesture-shape-prayer {
          width: 64px;
          height: 80px;
          animation: nijimuGesturePrayer 2.8s ease-in-out infinite;
        }
        .nijimu-gesture-shape-left,
        .nijimu-gesture-shape-right {
          width: 56px;
          height: 78px;
        }
        .nijimu-gesture-shape-left {
          animation: nijimuGestureShapeLeft 2.8s ease-in-out infinite;
        }
        .nijimu-gesture-shape-right {
          animation: nijimuGestureShapeRight 2.8s ease-in-out infinite;
        }
        .nijimu-gesture-feeling {
          width: 84px;
          height: 42px;
          opacity: 1;
          animation: nijimuGestureLift 2.4s ease-in-out infinite;
        }
        .nijimu-gesture-color {
          width: 58px;
          height: 58px;
          opacity: 1;
          animation: nijimuGestureColorSweep 2.8s ease-in-out infinite;
        }
        .nijimu-gesture-distance-open {
          width: 74px;
          height: 74px;
          /* slow and soft: a hand drifting toward the camera, not shoving */
          animation: nijimuGesturePalm 4.6s cubic-bezier(.45, 0, .55, 1) infinite;
        }

        /* Prayer fades out; two upright palms slide apart in parallel. */
        @keyframes nijimuGesturePrayer {
          0%, 18% { opacity: 1; transform: translateY(2px); }
          40%, 70% { opacity: 0; transform: translateY(0); }
          92%, 100% { opacity: 1; transform: translateY(2px); }
        }
        @keyframes nijimuGestureShapeLeft {
          0%, 18% { opacity: 0; transform: translateX(-6px) scaleX(-1); }
          40%, 70% { opacity: 1; transform: translateX(-36px) scaleX(-1); }
          92%, 100% { opacity: 0; transform: translateX(-6px) scaleX(-1); }
        }
        @keyframes nijimuGestureShapeRight {
          0%, 18% { opacity: 0; transform: translateX(6px); }
          40%, 70% { opacity: 1; transform: translateX(36px); }
          92%, 100% { opacity: 0; transform: translateX(6px); }
        }
        @keyframes nijimuGestureLift {
          0%, 14% { transform: translateY(8px); }
          50%, 64% { transform: translateY(-8px); }
          100% { transform: translateY(8px); }
        }
        @keyframes nijimuGestureColorSweep {
          0%, 12% { transform: translateX(-18px); }
          50%, 62% { transform: translateX(18px); }
          100% { transform: translateX(-18px); }
        }
        @keyframes nijimuGesturePalm {
          0%, 14%, 100% { opacity: .6; transform: scale(.72); }
          52%, 72% { opacity: 1; transform: scale(1.06); }
        }

        @media (prefers-reduced-motion: reduce) {
          .nijimu-gesture-hint img {
            animation: none !important;
          }
          .nijimu-gesture-shape-prayer { opacity: 0; }
          .nijimu-gesture-shape-left { opacity: 1; transform: translateX(-36px) scaleX(-1); }
          .nijimu-gesture-shape-right { opacity: 1; transform: translateX(36px); }
          .nijimu-gesture-feeling { opacity: 1; transform: none; }
          .nijimu-gesture-color { opacity: 1; transform: none; }
          .nijimu-gesture-distance-open { opacity: 1; transform: none; }
        }
      `})]})}function Ll(e,n){if(e.length!==n.length||!n.length)return 0;const t=n.length/4,f=(h,g)=>(h[g]*77+h[g+1]*150+h[g+2]*29)/256;let s=0;for(let h=0;h<n.length;h+=4)s+=f(n,h)-f(e,h);s/=t;let a=0;for(let h=0;h<n.length;h+=4)a+=Math.max(0,Math.abs(f(n,h)-f(e,h)-s)-4);const i=Math.min(1,a/t/7);return i*i*(3-2*i)}function Ol(e,n,t){return e+(n-e)*(1-Math.exp(-Math.max(0,t)/(n>e?.09:.4)))}function Nl(e){const n=Math.max(0,Math.min(1,e));return{shutter:.045+(.28-.045)*n,blur:.12+(.6-.12)*n}}const zl=8,Hl=.2,ea=1,Wr=6,Ul=[[0,"#56565a"],[1,"#f2f2f2"]];function Bl(){const e=Ul.map(([t,f])=>[t,parseInt(f.slice(1,3),16),parseInt(f.slice(3,5),16),parseInt(f.slice(5,7),16)]),n=new Uint8ClampedArray(256*3);for(let t=0;t<256;t++){const f=t/255;let s=0;for(;s<e.length-2&&f>e[s+1][0];)s++;const[a,...i]=e[s],[h,...g]=e[s+1],d=Math.min(1,Math.max(0,(f-a)/(h-a)));for(let m=0;m<3;m++)n[t*3+m]=i[m]+(g[m]-i[m])*d}return n}function Wl(e,n){const t=Math.max(1,Math.round(e/ea)),f=Math.max(1,Math.round(n/ea));return Array.from({length:Wr},()=>{const s=document.createElement("canvas");s.width=t,s.height=f;const a=s.getContext("2d"),i=a.createImageData(t,f);for(let d=0;d<i.data.length;d+=4){const m=128+(Math.random()+Math.random()-1)*150;i.data[d]=i.data[d+1]=i.data[d+2]=m,i.data[d+3]=255}a.putImageData(i,0,0);const h=document.createElement("canvas");h.width=e,h.height=n;const g=h.getContext("2d");return g.imageSmoothingEnabled=!0,g.drawImage(s,0,0,e,n),h})}function ta({video:e,active:n,style:t}){const f=o.useRef(null);return o.useEffect(()=>{const s=f.current;if(!n||!s)return;const a=Math.min(2,window.devicePixelRatio||1),i=Math.max(1,Math.round(s.clientWidth*a)),h=Math.max(1,Math.round(s.clientHeight*a));s.width=i,s.height=h;const g=s.getContext("2d",{willReadFrequently:!0}),d=Bl(),m=document.createElement("canvas");m.width=i,m.height=h;const p=m.getContext("2d"),S=Wl(i,h),j=document.createElement("canvas");j.width=32,j.height=24;const C=j.getContext("2d",{willReadFrequently:!0});let V=null,q=-1/0,b=0,T=0,te=0,E=0,v=-1/0,z=!1,Q=0;const ne=w=>{te=requestAnimationFrame(ne);const u=e.current;if(!u||u.readyState<2||!u.videoWidth)return;const A=Math.max(i/u.videoWidth,h/u.videoHeight),D=i/A,Y=h/A,J=z?Math.min(.1,(w-E)/1e3):0;if(E=w,w-q>=1e3/16){C.drawImage(u,(u.videoWidth-D)/2,(u.videoHeight-Y)/2,D,Y,0,0,32,24);const B=C.getImageData(0,0,32,24).data;b=V?Ll(V,B):0,V=B,q=w}T=Ol(T,b,J);const ye=Nl(T);if(s.style.filter=`blur(${ye.blur.toFixed(3)}px)`,p.globalAlpha=z?1-Math.exp(-J/ye.shutter):1,p.drawImage(u,(u.videoWidth-D)/2,(u.videoHeight-Y)/2,D,Y,0,0,i,h),z=!0,w-v<1e3/zl)return;v=w,g.globalCompositeOperation="source-over",g.globalAlpha=1,g.drawImage(m,0,0),Q=(Q+1+Math.floor(Math.random()*(Wr-1)))%Wr,g.globalCompositeOperation="overlay",g.globalAlpha=Hl,g.drawImage(S[Q],0,0);const he=g.getImageData(0,0,i,h),H=he.data;for(let B=0;B<H.length;B+=4){const K=(H[B]*77+H[B+1]*150+H[B+2]*29>>8)*3;H[B]=d[K],H[B+1]=d[K+1],H[B+2]=d[K+2]}g.putImageData(he,0,0)};return te=requestAnimationFrame(ne),()=>cancelAnimationFrame(te)},[n,e]),r.jsx("canvas",{ref:f,"aria-hidden":!0,style:t})}function Gl({open:e,busy:n,error:t,onAllow:f,onManual:s,entrance:a}){const i=cr();return r.jsxs(ps,{open:e,onClose:s,closeDisabled:n,labelledBy:"hand-tracking-title",align:"start",entrance:a,children:[r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:gs},children:[r.jsx("h2",{id:"hand-tracking-title",style:vs,children:i.cameraTitle}),r.jsx("div",{className:"nijimuPaneBody",style:To,children:r.jsx("p",{children:i.cameraBody})}),t&&r.jsx("p",{role:"alert",style:To,children:i.cameraError})]}),r.jsxs(xs,{children:[r.jsx(Ro,{primary:!0,mark:r.jsx(ys,{}),disabled:n,onClick:f,label:n?i.startingTracking:t?i.tryCameraAgain:i.allowCamera}),r.jsx(Ro,{mark:r.jsx(ws,{}),ring:!0,label:i.maybeLater,disabled:n,onClick:s})]})]})}const $l=`#version 300 es
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`,Vl=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_src;
uniform vec2 u_point;
uniform float u_radius;
uniform vec4 u_value;
uniform float u_aspect;
uniform float u_ring;
void main() {
  vec4 base = texture(u_src, v_uv);
  vec2 d = v_uv - u_point;
  d.x *= u_aspect;
  float r2 = dot(d, d) / max(u_radius * u_radius, 1e-6);
  float g = exp(-r2);
  o = base + u_value * mix(g, (1.0 - r2) * g, u_ring);
}`,ql=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_height;
uniform vec2 u_texel;
uniform float u_waveSpeed;
uniform float u_velDamp;
uniform float u_heightDamp;
void main() {
  vec2 hv = texture(u_height, v_uv).rg;
  float hL = texture(u_height, v_uv - vec2(u_texel.x, 0.0)).r;
  float hR = texture(u_height, v_uv + vec2(u_texel.x, 0.0)).r;
  float hB = texture(u_height, v_uv - vec2(0.0, u_texel.y)).r;
  float hT = texture(u_height, v_uv + vec2(0.0, u_texel.y)).r;
  float lap = hL + hR + hB + hT - 4.0 * hv.x;
  float vel = (hv.y + u_waveSpeed * lap) * u_velDamp;
  float h = (hv.x + vel) * u_heightDamp;
  o = vec4(h, vel, 0.0, 0.0);
}`,Xl=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_height;
uniform sampler2D u_wash;
uniform vec2 u_texel;
uniform vec2 u_flow;
void main() {
  float hL = texture(u_height, v_uv - vec2(u_texel.x, 0.0)).r;
  float hR = texture(u_height, v_uv + vec2(u_texel.x, 0.0)).r;
  float hB = texture(u_height, v_uv - vec2(0.0, u_texel.y)).r;
  float hT = texture(u_height, v_uv + vec2(0.0, u_texel.y)).r;
  vec2 grad = vec2(hR - hL, hT - hB);
  float h = texture(u_height, v_uv).r;
  vec2 warp = grad * 22.0 + u_flow * 0.07;
  vec4 wash = texture(u_wash, clamp(v_uv + warp, 0.0, 1.0));
  float slope = length(grad);
  float shine = min(slope * 7.13, 0.345) + max(h, 0.0) * 0.092;
  float shade = min(max(-h, 0.0) * 0.138, 0.115);
  float a = clamp(abs(h) * 2.415 + slope * 4.14, 0.0, 0.575);
  vec3 hi = mix(vec3(0.98, 0.99, 1.0), wash.rgb, 0.28);
  o = vec4(hi * a * (1.0 + shine - shade), a);
}`;function Va(e,n,t){const f=e.createShader(n);return f?(e.shaderSource(f,t),e.compileShader(f),e.getShaderParameter(f,e.COMPILE_STATUS)?f:(e.deleteShader(f),null)):null}function Tr(e,n,t,f){const s=Va(e,e.FRAGMENT_SHADER,t);if(!s)return null;const a=e.createProgram();if(!a)return null;if(e.attachShader(a,n),e.attachShader(a,s),e.linkProgram(a),e.deleteShader(s),!e.getProgramParameter(a,e.LINK_STATUS))return e.deleteProgram(a),null;const i={};for(const h of f)i[h]=e.getUniformLocation(a,h);return{program:a,uniforms:i}}function na(e,n,t){const f=e.createTexture(),s=e.createFramebuffer();return!f||!s?null:(e.bindTexture(e.TEXTURE_2D,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RG16F,n,t,0,e.RG,e.HALF_FLOAT,null),e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,f,0),{tex:f,fbo:s})}function Yl(e,n){const t=e.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!t||!t.getExtension("EXT_color_buffer_float"))return null;const f=Va(t,t.VERTEX_SHADER,$l);if(!f)return null;const s=Tr(t,f,Vl,["u_src","u_point","u_radius","u_value","u_aspect","u_ring"]),a=Tr(t,f,ql,["u_height","u_texel","u_waveSpeed","u_velDamp","u_heightDamp"]),i=Tr(t,f,Xl,["u_height","u_wash","u_texel","u_flow"]);if(!s||!a||!i)return null;const h=t.createVertexArray(),g=t.createBuffer();if(!h||!g)return null;t.bindVertexArray(h),t.bindBuffer(t.ARRAY_BUFFER,g),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let d=Math.max(e.clientWidth,64),m=Math.max(e.clientHeight,48);const p=280/Math.max(d,m),S=Math.max(Math.round(d*Math.min(p,1)),48),j=Math.max(Math.round(m*Math.min(p,1)),32),C=[1/S,1/j],V=S/j,q=na(t,S,j),b=na(t,S,j);if(!q||!b)return null;const T={read:q.tex,write:b.tex,readFbo:q.fbo,writeFbo:b.fbo},te=t.createTexture();if(!te)return null;t.bindTexture(t.TEXTURE_2D,te),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,n);const E=[];let v=0,z=0,Q=.5,ne=.5,w=!1,u=0;const A=()=>{const B=Math.min(window.devicePixelRatio||1,ka),K=Math.max(Math.round(e.clientWidth*B),1),ee=Math.max(Math.round(e.clientHeight*B),1);(e.width!==K||e.height!==ee)&&(e.width=K,e.height=ee)};A();const D=()=>{const B=T.read;T.read=T.write,T.write=B;const K=T.readFbo;T.readFbo=T.writeFbo,T.writeFbo=K},Y=()=>{t.bindVertexArray(h),t.drawArrays(t.TRIANGLE_STRIP,0,4)},J=(B,K,ee,X,G)=>{t.useProgram(s.program),t.viewport(0,0,S,j),t.bindFramebuffer(t.FRAMEBUFFER,T.writeFbo),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,T.read),t.uniform1i(s.uniforms.u_src,0),t.uniform2f(s.uniforms.u_point,B,1-K),t.uniform1f(s.uniforms.u_radius,ee),t.uniform4f(s.uniforms.u_value,-X,0,0,0),t.uniform1f(s.uniforms.u_aspect,V),t.uniform1f(s.uniforms.u_ring,G),Y(),D()},ye=()=>{t.useProgram(a.program),t.viewport(0,0,S,j),t.bindFramebuffer(t.FRAMEBUFFER,T.writeFbo),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,T.read),t.uniform1i(a.uniforms.u_height,0),t.uniform2f(a.uniforms.u_texel,C[0],C[1]),t.uniform1f(a.uniforms.u_waveSpeed,.22),t.uniform1f(a.uniforms.u_velDamp,.972),t.uniform1f(a.uniforms.u_heightDamp,.9974),Y(),D()},he=()=>{A(),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,e.width,e.height),t.useProgram(i.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,T.read),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,te),t.uniform1i(i.uniforms.u_height,0),t.uniform1i(i.uniforms.u_wash,1),t.uniform2f(i.uniforms.u_texel,C[0],C[1]),t.uniform2f(i.uniforms.u_flow,-v,z),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),Y(),t.disable(t.BLEND)},H=()=>{if(!w){for(const B of E)J(B.x,B.y,B.radius,B.strength,B.ring);E.length=0,v*=.9,z*=.9,ye(),ye(),he(),u=requestAnimationFrame(H)}};return u=requestAnimationFrame(H),{stir(B,K,ee=0){if(w)return;const X=B-Q,G=K-ne;Q=B,ne=K;const le=Math.hypot(X,G);if(le<4e-4&&ee<.02)return;v+=X*2.4,z+=G*2.4;const I=Math.min(.11,.028+le*1.8+Math.min(ee,2.4)*.018);E.push({x:B,y:K,radius:.055+Math.min(le,.08)*.4,strength:I,ring:0})},ripple(B,K){w||(Q=B,ne=K,E.push({x:B,y:K,radius:.126,strength:.414,ring:1}))},resize(){A()},dispose(){w||(w=!0,cancelAnimationFrame(u),t.deleteProgram(s.program),t.deleteProgram(a.program),t.deleteProgram(i.program),t.deleteShader(f),t.deleteTexture(T.read),t.deleteTexture(T.write),t.deleteTexture(te),t.deleteFramebuffer(T.readFbo),t.deleteFramebuffer(T.writeFbo),t.deleteBuffer(g),t.deleteVertexArray(h))}}}const Pn=196,Yn=72,Kl="25vh",Zl=134,no=512,ro=108,oo=268,Gr=1-(ro*.25+oo*.75)/no;function Ql(){if(typeof document>"u")return"none";const e=1024,n=no,t=ro,f=oo,s=document.createElement("canvas");s.width=e,s.height=n;const a=s.getContext("2d");if(!a)return"none";a.fillStyle="#fff",a.beginPath(),a.moveTo(0,t),a.bezierCurveTo(e*.22,f,e*.78,f,e,t),a.lineTo(e,n),a.lineTo(0,n),a.closePath(),a.fill();const i=document.createElement("canvas");i.width=e,i.height=n;const h=i.getContext("2d");return h?(h.filter="blur(42px)",h.drawImage(s,0,0),`url(${i.toDataURL("image/png")})`):"none"}function Jl(){if(typeof document>"u")return!1;const e=document.createElement("canvas");e.width=9,e.height=9;const n=e.getContext("2d",{willReadFrequently:!0});return n?(n.filter="blur(2px)",n.fillRect(4,4,1,1),n.getImageData(1,4,1,1).data[3]>0):!1}function Kn(e,n){const t=e/(n*Math.SQRT2),f=1/(1+.3275911*Math.abs(t)),s=1-((((1.061405429*f-1.453152027)*f+1.421413741)*f-.284496736)*f+.254829592)*f*Math.exp(-t*t);return .5*(1+(t<0?-s:s))}function qa({w:e,h:n,endY:t,controlY:f,edge:s,sides:a,foot:i}){const h=document.createElement("canvas");h.width=e,h.height=n;const g=h.getContext("2d");if(!g)return"none";const d=new Float32Array(e),m=new Float32Array(e),p=e*4;let S=0,j=t,C=0;for(let b=1;b<=p&&C<e;b++){const T=b/p,te=3*(1-T)*(1-T)*T,E=3*(1-T)*T*T,v=te*.22*e+E*.78*e+T*T*T*e,z=(1-T)**3*t+(te+E)*f+T*T*T*t;for(;C<e&&C+.5<=v;){const Q=v>S?(C+.5-S)/(v-S):0;d[C]=j+(z-j)*Q,m[C]=v>S?(z-j)/(v-S):0,C++}S=v,j=z}const V=g.createImageData(e,n),q=V.data;for(let b=0;b<e;b++){const T=1/Math.sqrt(1+m[b]*m[b]),te=a>0?Kn(b+.5,a)*Kn(e-b-.5,a):1;for(let E=0;E<n;E++){const v=i>0?Kn(n-E-.5,i):1,z=Kn((E+.5-d[b])*T,s)*te*v,Q=(E*e+b)*4;q[Q]=q[Q+1]=q[Q+2]=255,q[Q+3]=Math.round(255*z)}}return g.putImageData(V,0,0),`url(${h.toDataURL("image/png")})`}const ec=Jl()?Ql():qa({w:1024,h:no,endY:ro,controlY:oo,edge:42,sides:42,foot:42}),tc=.07,nc=40,rc=16,oc=30;function ac(e,n){const t=Math.max(8,Math.round(e/2)),f=Math.max(8,Math.round(n/2)),s=f*(1-Gr),a=s-tc*t;return qa({w:t,h:f,endY:a,controlY:(s-.25*a)/.75,edge:nc/2,sides:rc/2,foot:oc/2})}function sc({u:e,v:n,held:t=!1,onPick:f,sample:s=bs,opacity:a=.6}){const i=cr(),h=o.useRef(null),g=o.useRef(null),d=o.useRef(null),m=o.useRef(null),p=o.useRef(!1),S=o.useRef(t),j=o.useRef({u:e,v:n,t:0}),C=o.useRef({u:e,v:n,t:0}),V=o.useRef({x:0,y:0}),[q,b]=o.useState(!1),T=Ta(),[te,E]=o.useState(null);o.useLayoutEffect(()=>{const u=d.current;if(!T||!u){E(null);return}let A="";const D=()=>{const J=`${u.offsetWidth}x${u.offsetHeight}`;J===A||!u.offsetWidth||!u.offsetHeight||(A=J,E(ac(u.offsetWidth,u.offsetHeight)))};D();const Y=new ResizeObserver(D);return Y.observe(u),()=>Y.disconnect()},[T]);const v=T?te??"none":ec,z=(u,A)=>{const D=h.current;D&&(V.current.x=V.current.x*.72+u*46,V.current.y=V.current.y*.72+A*32,D.style.transform=`translate(${V.current.x}px, ${V.current.y}px) scale(1.04, 1.12)`)};o.useEffect(()=>{const u=h.current;if(!u)return;u.width=Pn,u.height=Yn;const A=u.getContext("2d",{alpha:!0});if(!A)return;const D=A.createImageData(Pn,Yn),Y=D.data;for(let ee=0;ee<Yn;ee++)for(let X=0;X<Pn;X++){const G=ee/(Yn-1),le=Ra(s(X/(Pn-1),G)),I=(ee*Pn+X)*4;Y[I]=parseInt(le.slice(1,3),16),Y[I+1]=parseInt(le.slice(3,5),16),Y[I+2]=parseInt(le.slice(5,7),16);const ae=G<.16?(G/.16)**1.35:1;Y[I+3]=Math.round(255*ae)}A.putImageData(D,0,0);const J=g.current,ye=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(!J||ye)return;const he=Yl(J,u);m.current=he,b(!!he);const H=()=>he==null?void 0:he.resize();window.addEventListener("resize",H);let B=0;const K=()=>{const ee=V.current;ee.x*=.9,ee.y*=.9,u.style.transform=`translate(${ee.x}px, ${ee.y}px) scale(1.04, 1.12)`,B=requestAnimationFrame(K)};return B=requestAnimationFrame(K),()=>{window.removeEventListener("resize",H),cancelAnimationFrame(B),he==null||he.dispose(),m.current=null,b(!1)}},[s]),o.useEffect(()=>{var A;const u=S.current;S.current=t,t&&!u&&((A=m.current)==null||A.ripple(e,n))},[t,e,n]),o.useEffect(()=>{var J;if(S.current){j.current={u:e,v:n,t:performance.now()};return}const u=performance.now(),A=j.current,D=Math.max(u-(A.t||u),8),Y=Math.hypot(e-A.u,n-A.v)/(D/1e3);j.current={u:e,v:n,t:u},z(e-A.u,n-A.v),(J=m.current)==null||J.stir(e,n,Y)},[e,n]);const Q=(u,A)=>{const D=d.current;if(!D)return null;const Y=D.getBoundingClientRect();return{u:ra((u-Y.left)/Y.width),v:ra((A-Y.top)/Y.height)}},ne=(u,A)=>{const D=Q(u,A);D&&f({u:D.u,v:D.v,color:s(D.u,D.v)})},w=(u,A)=>{var H;const D=Q(u,A);if(!D||S.current)return;const Y=performance.now(),J=C.current,ye=Math.max(Y-(J.t||Y),8),he=Math.hypot(D.u-J.u,D.v-J.v)/(ye/1e3);C.current={...D,t:Y},z(D.u-J.u,D.v-J.v),(H=m.current)==null||H.stir(D.u,D.v,he)};return r.jsxs("div",{ref:d,role:"slider","aria-label":i.colorField,"aria-valuetext":"oklch wash",onPointerDown:u=>{var D;p.current=!0,u.currentTarget.setPointerCapture(u.pointerId);const A=Q(u.clientX,u.clientY);ne(u.clientX,u.clientY),A&&((D=m.current)==null||D.ripple(A.u,A.v))},onPointerMove:u=>{w(u.clientX,u.clientY),p.current&&ne(u.clientX,u.clientY)},onPointerUp:()=>{p.current=!1},onPointerCancel:()=>{p.current=!1},style:{position:"absolute",left:0,right:0,bottom:0,height:`calc(${Kl} / ${Gr})`,minHeight:Zl/Gr,zIndex:10,cursor:"crosshair",touchAction:"none",WebkitMaskImage:v,maskImage:v,WebkitMaskSize:"100% 100%",maskSize:"100% 100%",WebkitMaskRepeat:"no-repeat",maskRepeat:"no-repeat"},children:[r.jsx("canvas",{ref:h,style:{width:"100%",height:"100%",display:"block",filter:"blur(18px) saturate(0.92)",transform:"scale(1.04, 1.12)",transformOrigin:"center bottom",opacity:a,pointerEvents:"none",transition:"transform 80ms linear"}}),r.jsx("canvas",{ref:g,"aria-hidden":!0,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",visibility:q?"visible":"hidden",filter:"blur(6px)",transform:"scale(1.04, 1.12)",transformOrigin:"center bottom",opacity:q?.85:0,mixBlendMode:"soft-light",pointerEvents:"none"}}),r.jsx("div",{"aria-hidden":!0,style:{position:"absolute",left:0,right:0,top:0,height:"42%",pointerEvents:"none",background:"linear-gradient(to bottom, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 60%, transparent 100%)",filter:"blur(16px)",opacity:.6}}),r.jsx("div",{"aria-hidden":!0,style:{position:"absolute",left:`${e*100}%`,top:`${n*100}%`,width:t?14:18,height:t?14:18,borderRadius:"50%",border:"1.5px solid rgba(255,255,255,0.92)",boxShadow:"0 0 0 1px rgba(70,70,78,0.28), 0 2px 10px rgba(40,40,48,0.18)",background:t?"rgba(255,255,255,0.55)":"transparent",transform:"translate(-50%, -50%)",pointerEvents:"none"}})]})}function ra(e){return Math.min(1,Math.max(0,e))}const Xa=2e5,Ya={landAt:2.8,landOver:2.6,landEase:1.2,cloudCount:9e4,pointPx:1.5,pointAlpha:.12,blend:2,fieldScale:.5,fieldAmp:.7,fieldDetail:.5,evolve:.4,sink:.7,current:.6,calmAfter:1.4,calmOver:1.8,grain:.2,mode:0,neckDrop:.9,neckRadius:.12,gatherS:1.6,pourS:3,spread:2,twist:.6,colorMix:0,colorSat:.45,grainDark:.2,grainBright:.9,melt:.8},ic=[{group:"cloud",knobs:[{key:"cloudCount",label:"how many points (on again)",min:5e3,max:Xa,step:5e3},{key:"pointPx",label:"point size (px)",min:.5,max:4,step:.1},{key:"pointAlpha",label:"weight on screen",min:.01,max:1,step:.01},{key:"blend",label:"light (0) · ink (1) · tones (2)",min:0,max:2,step:1},{key:"grain",label:"grain (0 whole sheet)",min:0,max:1,step:.01},{key:"melt",label:"point gone by (of its glide)",min:.1,max:1,step:.01},{key:"landAt",label:"landing begins",min:0,max:10,step:.1},{key:"landOver",label:"landing sweeps over",min:0,max:8,step:.1},{key:"landEase",label:"each point glides in over",min:.1,max:4,step:.1}]},{group:"field",knobs:[{key:"fieldScale",label:"fold size (smaller is broader)",min:.1,max:2,step:.01},{key:"fieldAmp",label:"flow strength",min:0,max:3,step:.01},{key:"fieldDetail",label:"fine turbulence",min:0,max:1,step:.01},{key:"evolve",label:"field drifts over time",min:0,max:2,step:.01},{key:"sink",label:"sink",min:0,max:2,step:.01},{key:"current",label:"pull toward the form",min:0,max:1,step:.01},{key:"calmAfter",label:"swirl eases after (s of a point's age)",min:0,max:8,step:.1},{key:"calmOver",label:"eases over",min:.1,max:6,step:.1}]},{group:"hourglass",knobs:[{key:"mode",label:"sheet in the field (0) · hourglass (1)",min:0,max:1,step:1},{key:"neckDrop",label:"neck below the film",min:.1,max:3,step:.05},{key:"neckRadius",label:"neck width",min:.01,max:1,step:.01},{key:"gatherS",label:"gathers to the neck over (s)",min:.2,max:5,step:.1},{key:"pourS",label:"pours over (s)",min:.3,max:8,step:.1},{key:"spread",label:"opens late (curve)",min:.3,max:5,step:.05},{key:"twist",label:"twist",min:0,max:3,step:.05}]},{group:"colour",knobs:[{key:"colorMix",label:"photo's own colour",min:0,max:1,step:.01},{key:"colorSat",label:"its saturation",min:0,max:1,step:.01},{key:"grainDark",label:"a black pixel's value",min:0,max:1.4,step:.01},{key:"grainBright",label:"a white pixel's value",min:0,max:1.4,step:.01}]}],lc=["cloud","swirl","gather","pour","lands"];function cc(e,n){const t=n+e.landAt,f=(s,a)=>({landAt:a-n});return e.mode>=.5?[{track:"gather",label:"the sheet funnels to the neck",from:n,to:n+e.gatherS,group:"hourglass",setTo:(s,a)=>({gatherS:a-n})},{track:"pour",label:"pours · opens over the form · melts",from:n+e.gatherS,to:n+e.gatherS+e.pourS,group:"hourglass",setFrom:(s,a)=>({gatherS:a-n}),setTo:(s,a)=>({pourS:a-n-s.gatherS})}]:[{track:"cloud",label:"the sheet flows",from:n,to:t,group:"field",setTo:f},{track:"swirl",label:"full swirl",from:n,to:n+e.calmAfter,group:"field",setTo:(s,a)=>({calmAfter:a-n})},{track:"swirl",label:"eases to a quarter",from:n+e.calmAfter,to:n+e.calmAfter+e.calmOver,group:"field",setFrom:(s,a)=>({calmAfter:a-n}),setTo:(s,a)=>({calmOver:a-n-s.calmAfter})},{track:"lands",label:"landing sweeps the sheet · points melt",from:t,to:t+e.landOver+e.landEase,group:"cloud",setFrom:f,setTo:(s,a)=>({landOver:a-n-s.landAt-s.landEase})}]}const uc=`
  attribute vec3 aStart;
  attribute vec3 aEnd;
  attribute vec3 aColor;
  attribute float aLuma;
  attribute float aDelay;
  attribute vec2 aSheet;
  attribute float aSeed;
  attribute float aLands;
  attribute vec3 aTop;
  uniform float uMode;
  uniform vec3 uNeck;
  uniform float uNeckRadius;
  uniform float uGatherS;
  uniform float uPourS;
  uniform float uSpread;
  uniform float uTwist;
  uniform float uClock;
  uniform float uDpr;
  uniform float uPx;
  uniform mat4 uForm;
  uniform vec3 uFormAt;
  uniform float uScale;
  uniform float uAmp;
  uniform float uDetail;
  uniform float uEvolve;
  uniform float uSink;
  uniform float uCurrent;
  uniform float uCalmAfter;
  uniform float uCalmOver;
  uniform float uGrain;
  uniform float uLandAt;
  uniform float uLandOver;
  uniform float uLandEase;
  uniform float uMelt;
  uniform float uBlend;
  uniform vec3 uInkColor;
  uniform float uColorMix;
  uniform float uColorSat;
  uniform vec2 uRange;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSize;
  float hash3(vec3 p) {
    p = fract(p * .3183099 + .1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  // value noise with its analytic gradient (quintic, so the gradient is smooth)
  vec3 noiseGrad(vec3 x) {
    vec3 i = floor(x), w = fract(x);
    vec3 u = w * w * w * (w * (w * 6.0 - 15.0) + 10.0);
    vec3 du = 30.0 * w * w * (w * (w - 2.0) + 1.0);
    float a = hash3(i), b = hash3(i + vec3(1, 0, 0)), c = hash3(i + vec3(0, 1, 0)), d = hash3(i + vec3(1, 1, 0));
    float e = hash3(i + vec3(0, 0, 1)), f = hash3(i + vec3(1, 0, 1)), g = hash3(i + vec3(0, 1, 1)), h = hash3(i + vec3(1, 1, 1));
    float k1 = b - a, k2 = c - a, k3 = e - a, k4 = a - b - c + d, k5 = a - c - e + g, k6 = a - b - e + f, k7 = -a + b + c - d + e - f - g + h;
    return 2.0 * du * vec3(k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z,
                           k2 + k5 * u.z + k4 * u.x + k7 * u.z * u.x,
                           k3 + k6 * u.x + k5 * u.y + k7 * u.x * u.y);
  }
  // the curl of three noise potentials: divergence-free, so the sheet folds without tearing or bunching
  vec3 curlAt(vec3 p) {
    vec3 g1 = noiseGrad(p);
    vec3 g2 = noiseGrad(p + vec3(31.4, 17.2, 9.1));
    vec3 g3 = noiseGrad(p + vec3(-12.7, 44.3, 27.9));
    return vec3(g3.y - g2.z, g1.z - g3.x, g2.x - g1.y);
  }
  // tm is the cloud clock (the field itself drifts with it); own is the point's age since its release —
  // the swirl is full at first and eases to a quarter, so the way on is mostly down and toward the form
  vec3 field(vec3 q, float tm, float own) {
    vec3 p = q * uScale + uEvolve * tm * vec3(.07, .05, .09);
    vec3 v = curlAt(p) + curlAt(p * 2.3 + vec3(7.1, -3.3, 5.7) + uEvolve * tm * vec3(.11, -.08, .06)) * uDetail * .5;
    float calm = mix(1.0, .25, smoothstep(uCalmAfter, uCalmAfter + uCalmOver, own));
    v *= uAmp * .35 * calm;
    v.y -= uSink;
    v.xz += (uFormAt.xz - q.xz) * uCurrent * .25;
    return v;
  }
  const int STEPS = 10;
  const float STEP = .5;
  void main() {
    // the sheet lets go from its top edge; uGrain lets single points lag behind their neighbours
    float age = uClock - aDelay - aSeed * uGrain * .8;
    vec3 p;
    float k;
    float lands;
    float landStart;
    if (uMode > .5) {
      // the hourglass. gather: the sheet funnels to the neck, each point to its own spot within the neck's width
      float g = smoothstep(0.0, uGatherS, age);
      g = g * g * (3.0 - 2.0 * g);
      float ang = aSeed * 6.283;
      vec3 neck = uNeck + vec3(cos(ang), 0.0, sin(ang)) * uNeckRadius * sqrt(fract(aSeed * 7.31));
      vec3 gathered = mix(aStart, neck, g);
      // pour: down from the neck; narrow at first, opening across the form's top; a twist that unwinds on the way
      vec3 end = (uForm * vec4(aTop, 1.0)).xyz;
      float s = clamp((age - uGatherS) / uPourS, 0.0, 1.0);
      float open = pow(s, uSpread);
      vec2 lateral = end.xz - neck.xz;
      float tw = uTwist * (1.0 - s) * 2.5;
      lateral = vec2(lateral.x * cos(tw) - lateral.y * sin(tw), lateral.x * sin(tw) + lateral.y * cos(tw));
      float ys = mix(s, s * s, .35);
      vec3 poured = vec3(neck.x + lateral.x * open, mix(neck.y, end.y, ys), neck.z + lateral.y * open);
      p = age < uGatherS ? gathered : poured;
      k = smoothstep(.6, 1.0, s);
      lands = 1.0;
      landStart = uGatherS + uPourS * .6;
    } else {
      vec3 q = aStart;
      // the path: the field integrated from the release, in steps of half a second
      for (int i = 0; i < STEPS; i++) {
        float s = clamp(age - float(i) * STEP, 0.0, STEP);
        if (s <= 0.0) break;
        q += field(q, aDelay + float(i) * STEP, float(i) * STEP + .25) * s;
      }
      float beyond = max(0.0, age - float(STEPS) * STEP);
      if (beyond > 0.0) q += field(q, aDelay + float(STEPS) * STEP, float(STEPS) * STEP) * beyond * .6;
      // the landing: a sweep across the sheet (down it, with a lean), then each point's own glide
      float sweep = clamp((1.0 - aSheet.y) * .8 + sin(aSheet.x * 5.1 + aSeed * .3) * .1 + .1 + aSeed * uGrain * .5, 0.0, 1.0);
      landStart = uLandAt + sweep * uLandOver;
      k = smoothstep(landStart, landStart + uLandEase, age);
      k = k * k * (3.0 - 2.0 * k);
      vec3 end = (uForm * vec4(aEnd, 1.0)).xyz;
      p = mix(q, end, k * aLands);
      lands = aLands;
    }
    // the melt: on the glide the point shrinks and thins, gone by uMelt of the way
    float melt = smoothstep(0.0, uMelt, k) * lands;
    vec4 view = viewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * view;
    float dist = max(.5, -view.z);
    vSize = uPx * uDpr * clamp(6.0 / dist, .5, 1.5) * (1.0 - .8 * melt);
    gl_PointSize = vSize;
    // the pixel's value, a black pixel at uRange.x and a white one at uRange.y; grey by luma or the photo's own colour
    float val = mix(uRange.x, uRange.y, aLuma);
    vec3 own = mix(vec3(aLuma), aColor, uColorSat);
    vec3 ownAt = min(own * (val / max(aLuma, .06)), vec3(1.2));
    vec3 tone = mix(val * vec3(.96, .975, 1.0), ownAt, uColorMix);
    // ink: what the point takes out of the light behind it
    vec3 absorb = (1.0 - mix(uInkColor, own * .55, uColorMix)) * val;
    vColor = uBlend > 1.5 ? tone : (uBlend > .5 ? absorb : tone);
    // present once it has left the film; melting on the glide; a point with no place thins away in the water
    float born = smoothstep(0.0, .35, age);
    float lost = 1.0 - smoothstep(landStart, landStart + uLandEase + .8, age);
    vAlpha = born * mix(lost, 1.0 - melt, lands);
  }
`,hc=`
  uniform float uAlpha;
  uniform float uBlend;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSize;
  void main() {
    // a point is a square up to about two pixels; larger, it softens to a disc
    float d = length(gl_PointCoord - .5);
    float disc = mix(1.0, 1.0 - smoothstep(.2, .5, d), smoothstep(1.5, 3.0, vSize));
    float a = disc * vAlpha * uAlpha;
    if (a < .002) discard;
    // tones blend normally (colour, coverage); ink and light are premultiplied for their blend functions
    gl_FragColor = uBlend > 1.5 ? vec4(vColor, a) : vec4(vColor * a, a);
  }
`;function dc(e){const n=e.image,t=160,f=160,s=document.createElement("canvas");s.width=t,s.height=f;const a=s.getContext("2d",{willReadFrequently:!0});if(!a)return null;try{return a.drawImage(n,0,0,t,f),{data:a.getImageData(0,0,t,f).data,w:t,h:f}}catch{return null}}function fc(e=Ya){return{uClock:{value:-1},uDpr:{value:1},uPx:{value:e.pointPx},uAlpha:{value:e.pointAlpha},uForm:{value:new Ur},uFormAt:{value:new ue},uScale:{value:e.fieldScale},uAmp:{value:e.fieldAmp},uDetail:{value:e.fieldDetail},uEvolve:{value:e.evolve},uSink:{value:e.sink},uCurrent:{value:e.current},uCalmAfter:{value:e.calmAfter},uCalmOver:{value:e.calmOver},uGrain:{value:e.grain},uMode:{value:e.mode},uNeck:{value:new ue(0,-e.neckDrop,2)},uNeckRadius:{value:e.neckRadius},uGatherS:{value:e.gatherS},uPourS:{value:e.pourS},uSpread:{value:e.spread},uTwist:{value:e.twist},uLandAt:{value:e.landAt},uLandOver:{value:e.landOver},uLandEase:{value:e.landEase},uMelt:{value:e.melt},uBlend:{value:e.blend},uInkColor:{value:new At(.2,.22,.27)},uColorMix:{value:e.colorMix},uColorSat:{value:e.colorSat},uRange:{value:new Ye(e.grainDark,e.grainBright)}}}function mc(e){return new Dn({name:"cloud",vertexShader:uc,fragmentShader:hc,uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,blending:za,blendEquation:ii,blendSrc:Io,blendDst:si,blendSrcAlpha:Io,blendDstAlpha:ai})}function pc(e,n,t,f,s){e.uDpr.value=f,e.uPx.value=t.pointPx,e.uAlpha.value=t.pointAlpha,e.uScale.value=t.fieldScale,e.uAmp.value=t.fieldAmp,e.uDetail.value=t.fieldDetail,e.uEvolve.value=t.evolve,e.uSink.value=t.sink,e.uCurrent.value=t.current,e.uCalmAfter.value=t.calmAfter,e.uCalmOver.value=Math.max(.05,t.calmOver),e.uGrain.value=t.grain,e.uMode.value=t.mode>=.5?1:0,s&&e.uNeck.value.set(s.x,s.y-t.neckDrop,s.z),e.uNeckRadius.value=t.neckRadius,e.uGatherS.value=Math.max(.05,t.gatherS),e.uPourS.value=Math.max(.1,t.pourS),e.uSpread.value=Math.max(.1,t.spread),e.uTwist.value=t.twist,e.uLandAt.value=t.landAt,e.uLandOver.value=t.landOver,e.uLandEase.value=Math.max(.05,t.landEase),e.uMelt.value=Math.max(.05,t.melt),e.uColorMix.value=t.colorMix,e.uColorSat.value=t.colorSat,e.uRange.value.set(t.grainDark,t.grainBright);const a=Math.round(t.blend);e.uBlend.value=a,n.blending=a===2?za:a===1?li:ci}function gc(e){const{sphere:n,vertexCount:t,uv:f,positions:s,filmMesh:a,texture:i,stripSize:h}=e,g=dc(i),d=new ue,m=48,p=X=>{const G=Array.from({length:m*m},()=>[]),le=new Float32Array(t*2);for(let I=0;I<t;I++){const ae=X(I);if(!ae||ae[0]<0||ae[0]>1||ae[1]<0||ae[1]>1){le[I*2]=-9;continue}le[I*2]=ae[0],le[I*2+1]=ae[1],G[Math.min(m-1,Math.floor(ae[0]*m))+Math.min(m-1,Math.floor(ae[1]*m))*m].push(I)}return(I,ae)=>{const ce=Math.floor(I*m),ke=Math.floor(ae*m);let Ke=0;d.set(0,0,0);for(let Tt=-1;Tt<=1;Tt++)for(let Je=-1;Je<=1;Je++){const Oe=ce+Je,Ie=ke+Tt;if(!(Oe<0||Ie<0||Oe>=m||Ie>=m))for(const De of G[Oe+Ie*m]){const rt=1/((le[De*2]-I)**2+(le[De*2+1]-ae)**2+1e-5);d.x+=s[De*3]*rt,d.y+=s[De*3+1]*rt,d.z+=s[De*3+2]*rt,Ke+=rt}}return Ke===0?!1:(d.divideScalar(Ke),!0)}},S=p(X=>n[X*3+2]<.02?null:[f[X*2],f[X*2+1]]);let j=0;for(let X=0;X<t;X++)j=Math.max(j,Math.hypot(s[X*3],s[X*3+2]));const C=p(X=>s[X*3+1]<.02?null:[s[X*3]/j*.5+.5,s[X*3+2]/j*.5+.5]),V=(X,G)=>Math.hypot(X-.5,G-.5)<=.5&&S(X,G),q=(X,G)=>{const le=(X-.5)*.92,I=-(G-.5)*.92,ae=Math.hypot(le,I),ce=ae>.46?.46/ae:1;return C(le*ce+.5,I*ce+.5)},b=[.5,.5,.5],T=(X,G)=>{if(!g)return b[0]=b[1]=b[2]=.5,.5;const le=Math.min(g.w-1,Math.floor(X*g.w)),ae=(Math.min(g.h-1,Math.floor((1-G)*g.h))*g.w+le)*4;return b[0]=g.data[ae]/255,b[1]=g.data[ae+1]/255,b[2]=g.data[ae+2]/255,.2126*b[0]+.7152*b[1]+.0722*b[2]},te=Math.min(Xa,Math.max(100,Math.round(e.count))),E=h.x*.75,v=h.y*.66,z=Math.max(2,Math.round(Math.sqrt(te*v/E))),Q=Math.max(2,Math.round(te/z)),ne=z*Q,w=new Float32Array(ne*3),u=new Float32Array(ne*3),A=new Float32Array(ne*3),D=new Float32Array(ne),Y=new Float32Array(ne),J=new Float32Array(ne*2),ye=new Float32Array(ne),he=new Float32Array(ne),H=new Float32Array(ne*3),B=new ue;a.updateMatrixWorld();let K=0;for(let X=0;X<z;X++)for(let G=0;G<Q;G++){const le=(G+.5+(Math.random()-.5)*.6)/Q,I=(X+.5+(Math.random()-.5)*.6)/z,ae=T(le,I);B.set((le-.5)*E,(I-.5)*v,.02).applyMatrix4(a.matrixWorld),w.set([B.x,B.y,B.z],K*3);const ce=V(le,I);he[K]=ce?1:0,u.set(ce?[d.x,d.y,d.z]:[B.x,B.y,B.z],K*3),H.set(q(le,I)?[d.x,d.y,d.z]:[0,j,0],K*3),A.set(b,K*3),D[K]=ae,J[K*2]=le,J[K*2+1]=I,Y[K]=((1-I)*.85+Math.sin(le*4.7)*.05+.1)*e.releaseS,ye[K]=Math.random(),K++}const ee=new Ha;return ee.setAttribute("position",new wt(w,3)),ee.setAttribute("aStart",new wt(w,3)),ee.setAttribute("aEnd",new wt(u,3)),ee.setAttribute("aColor",new wt(A,3)),ee.setAttribute("aLuma",new wt(D,1)),ee.setAttribute("aDelay",new wt(Y,1)),ee.setAttribute("aSheet",new wt(J,2)),ee.setAttribute("aSeed",new wt(ye,1)),ee.setAttribute("aLands",new wt(he,1)),ee.setAttribute("aTop",new wt(H,3)),ee.setDrawRange(0,K),ee.boundingSphere=new ui(new ue,50),ee}const vc=null,an=ni,xc=10,yc=.5,wc=.75,bc=.9,Sc=1/bc-1,lr=new ue(0,Ti-.15,Ri),$r=Pi.clone(),ut=new ue(0,0,2),Mc=.14,yn=2,Fn=yn*Wo.width/Wo.length,Ec=3.7,oa=[.2,2],Ac=1.4,kc=2.1,aa=3.8,Tc=.45,Rc=.9,_c=1.1,sa=6.2,Vr=new ue(0,-5,-1.2),Rr=[3.9,5.2],Cn=[4.2,8.2],Pc=2.4,_r=Math.PI,Fc=1/(9*Math.tan(oi/2*Math.PI/180)),Ct={...ei,tintFill:0,whiteLight:0,morph:0,frostStrength:.15,holeSize:.6,holeWidth:.75,holeFade:.75,holeRim:.25,mono:0,negative:0,pitch:4,turn:0,ground:0,haze:0,...Js},Cc={above:"#e6e7ea",below:"#ffffff"},ia=1,Pr=[1.8,5.5],jc=.08,kt={...Ya,cameraY:-3,cameraZ:8.6,lookY:-2.35,lookZ:2,formY:-2.8,formZ:2,orbitYaw:0,orbitPitch:0,riseSurfaceAt:.55,riseBob:.14,riseViewUntil:.55,riseViewBack:1,riseAbove:.6,grow:.3,filmBelow:.6,releaseS:2.2,fallS:8,overlayIn:3.2,overlayOut:7},Ic=new ue(0,kt.cameraY,kt.cameraZ),Dc=new ue(0,kt.lookY,kt.lookZ),Ka=new ue(0,kt.formY,kt.formZ),Et=2.2,Za=e=>dt?Et*.5+e.fallS:Et,Qe=9,la=.9;function Lc(e,n,t,f){const s=Math.min(.95,Math.max(.05,n)),a=Math.min(.9,Math.max(.1,t));if(e<a){const m=e/a;return s*(m*m*(3-2*m)+la*(m*m*m-m*m))}const i=Math.min(1,(e-a)/(1-a)),h=Math.max(1.2,s*la*(1-a)/(a*(1-s))),g=Math.sin(Math.PI*i),d=g*g*i*i/.334;return s+(1-s)*(1-Math.pow(1-i,h)+f*d)}const ca=[.05,.9],qr=new ue(0,.95,2),ua=new Jr([Ka.clone(),new ue(0,-1.7,2),new ue(0,-.3,2),qr.clone()],!1,"centripetal"),ha=new Jr([lr.clone(),new ue(0,2,6.2),new ue(0,.9,3.2),new ue(0,.22,2.1),new ue(0,-.7,2),new ue(0,-2.4,2.4),new ue(0,-3.9,3),new ue(0,-4.6,3.4)],!1,"centripetal"),da=new Jr([$r.clone(),new ue(0,-.2,-6),new ue(0,-.1,1.4),new ue(0,-1,1.95),new ue(0,-3,1.7),new ue(0,-4.5,.4),new ue(0,-5,-.6),Vr.clone()],!1,"centripetal"),Xr=[Xi,Yi],cn=new URLSearchParams(window.location.search),Oc=Number(cn.get("speed"))||1,nn=cn.get("camera")!=="off",Zn=cn.get("from")==="wrap"?"wrap":null,dt=cn.get("cloud")==="1",Qa=cn.get("print")!=="wrap",Nc=()=>{const e=new URL(window.location.href);dt?e.searchParams.delete("cloud"):e.searchParams.set("cloud","1"),window.location.assign(e.toString())},Ja=e=>{const n=Number(cn.get(e));return Number.isFinite(n)?Math.min(1,Math.max(0,n)):0},zc=Xr[Math.min(Xr.length-1,Math.max(0,Math.floor(Number(cn.get("photo")??1))||0))],Hc=Ja("morph"),Uc=Ja("frost"),es=`
  uniform float uWash;
  uniform float uDescentShade;
  uniform vec3 uTint;
  uniform float uTintAmount;
  uniform float uClock;
  uniform float uShapePush;
  uniform vec3 uShapeRay;
  float washHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float washNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(washHash(i), washHash(i + vec2(1, 0)), f.x),
               mix(washHash(i + vec2(0, 1)), washHash(i + vec2(1, 1)), f.x), f.y);
  }
  vec3 volumeColor(vec3 dir) {
    // A broad, uneven lens presses the colour field as the form changes.
    // No travelling fronts or light rings: only the existing colour moves.
    vec3 d = dir - uShapeRay;
    float lens = exp(-dot(d * vec3(.85, 1.15, 1.0), d * vec3(.85, 1.15, 1.0)) / .7);
    vec3 drift = vec3(
      washNoise(dir.xz * 2.0 + uClock * .055) - .5,
      washNoise(dir.yz * 2.6 - uClock * .045 + 4.7) - .5,
      0.0);
    dir = normalize(dir + (d * .16 + drift * .10) * lens * uShapePush);
    vec3 sky = ${ln};
    vec3 pond = sky * vec3(.90, .93, .93);
    vec3 high = mix(pond, sky, .35);
    vec3 mid = pond * .97;
    // The floor of the water, only a step under the pond — not a dark well.
    vec3 deep = pond * .92;
    vec3 c = mix(deep, mid, smoothstep(-.9, .1, dir.y));
    c = mix(c, high, smoothstep(.1, .9, dir.y));
    // the paper: #c8c9ce low, #ededee high, as the landing gradient
    vec3 paper = mix(vec3(.784, .788, .808), vec3(.93, .93, .934), smoothstep(-.8, .7, dir.y));
    float cloud = washNoise(dir.xy * 2.4 + vec2(uClock * .012, dir.z * .5)) * .65
                + washNoise(dir.xy * 6.0 - vec2(0.0, uClock * .02)) * .35;
    vec3 washed = mix(paper, c, .08) + (cloud - .5) * .035;
    // only a breath of it: the colour step's water stays the paper of the distance step
    washed = mix(washed, uTint, uTintAmount * (.04 + .07 * cloud));
    return mix(c, washed, uWash) * (1.0 - uDescentShade);
  }
`,ts=`
  uniform float uCeiling;
  uniform float uAtmosphericLight;
  float uwBreath(float t, float phase, float rate) {
    return 0.55 + 0.45 * sin(t * rate + phase) * (0.75 + 0.25 * sin(t * rate * 0.37 + phase * 1.7));
  }
  float uwFolds(vec2 p, float t) {
    p += vec2(sin(t * .12) * .16, cos(t * .09) * .13);
    vec2 q = p + 0.38 * vec2(sin(p.y * 1.25), cos(p.x * 1.05));
    float a = sin(q.x * 2.0 + sin(q.y * 0.9) * 0.8);
    float b = sin(q.y * 1.8 + sin(q.x * 0.75) * 0.9);
    float c = sin((q.x + q.y) * 1.35 + sin((q.x - q.y) * 1.1) * 0.7);
    float la = 1.0 - abs(a), lb = 1.0 - abs(b), lc = 1.0 - abs(c);
    float phase = sin(p.x * 0.6 + p.y * 0.45) * 2.2 + cos(p.x * 0.33 - p.y * 0.7) * 1.6;
    float ba = uwBreath(t, phase, 0.55);
    float bb = uwBreath(t, phase + 2.1, 0.43);
    float bc = uwBreath(t, phase + 4.2, 0.67);
    float lines = pow(la, 3.0) * 0.4 * ba + pow(lb, 3.0) * 0.4 * bb + pow(lc, 2.5) * 0.3 * bc;
    float cells = pow(la * lb, 1.6) * 0.5 * (ba + bb) * 0.5 + pow(lb * lc, 1.6) * 0.35 * (bb + bc) * 0.5;
    return (lines + cells) * 1.25;
  }
  vec3 ceilingSurface(vec2 p, vec3 eye, vec2 flow, vec3 normal) {
    // Mirror only the viewpoint. The overhead water keeps the top surface's
    // actual ripple normals, drifting ribbons and fine grain, at the same
    // world coordinates and clock; no independent tiled caustic texture.
    vec3 mirroredEye = normalize(eye - vec3(p.x, 0.0, p.y));
    return pondSurfaceColor(p, flow, normal, mirroredEye);
  }
  // Shafts: the surface light followed down into the water along the eye's ray,
  // as far as reach, strongest just under the surface and thinning with depth.
  vec3 ceilingRays(vec3 dir, float reach) {
    vec3 lightDir = normalize(vec3(0.42, -1.0, 0.55));
    float jitter = hash(gl_FragCoord.xy);
    vec3 rays = vec3(0.0);
    const int STEPS = 16;
    for (int i = 0; i < STEPS; i++) {
      float f = (float(i) + jitter) / float(STEPS);
      float dist = 0.4 + f * reach;
      vec3 p = cameraPosition + dir * dist;
      vec2 entry = (p - lightDir * (p.y / lightDir.y)).xz;
      float depth = max(0.0, -p.y);
      float folds = pow(uwFolds(entry * 0.55, uTime), 1.5);
      rays += folds * exp(-depth * 0.24) * exp(-dist * 0.06);
    }
    rays /= float(STEPS);
    float band = smoothstep(-0.7, 0.05, dir.y);
    return rays * vec3(.95, .97, .96) * 1.12 * band;
  }
  // A shared background for the plane and the full-frame water. As the eye
  // rises, a broad gradient picks up the surface's pale reflected sky. The
  // same colour must sit behind the plane wherever it fades or clips away.
  vec3 underwaterBodyColor(vec3 dir) {
    vec3 color = volumeColor(dir);
    vec3 sky = ${ln};
    vec3 surfaceTone = mix(sky * vec3(.76, .80, .80), sky, .9);
    float nearSurface = 1.0 - smoothstep(.25, 3.5, max(0.0, -cameraPosition.y));
    float skyGradient = smoothstep(-.38, .28, dir.y);
    color = mix(color, surfaceTone, nearSurface * skyGradient * uCeiling * .78);
    vec2 s = dir.xz / max(.25, dir.y + .45);
    float shaft = pow(noise(vec2(s.x * 3.0 + uTime * .05, s.y * .6)), 3.0);
    color += shaft * smoothstep(-.2, .5, dir.y) * .08 * (1.0 - uWash * .7) * (1.0 - uCeiling);
    // The former dir.y < .2 cutoff drew a visible horizontal colour band.
    // Ease the shafts into the surface instead, identically in both passes.
    if (uAtmosphericLight > .001) {
      float shaftFade = 1.0 - smoothstep(-.06, .32, dir.y);
      // Lift the water's own hue without adding white and clipping channels.
      float strength = ceilingRays(dir, 9.0).g * uAtmosphericLight * shaftFade;
      float peak = max(max(color.r, color.g), max(color.b, .001));
      vec3 litWater = color / peak * min(.94, peak + .16);
      color = mix(color, litWater, 1.0 - exp(-strength * 3.0));
    }
    return color;
  }
`,Bc=`
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Wc=`
  ${eo}
  ${Ua}
  ${ki}
  ${es}
  ${ts}
  varying vec3 vWorld;
  void main() {
    vec2 p = vWorld.xz;
    vec2 flow;
    vec3 n = pondSurfaceNormal(p, flow);
    vec3 eye = normalize(cameraPosition - vWorld);
    vec3 sky = ${ln};
    vec3 above = pondAboveColor(p, pondSurfaceColor(p, flow, n, eye), n, eye);
    above = pondPigment(p, n, eye, above);
    above += (hash(gl_FragCoord.xy) - .5) * T_GRAIN;
    float aboveAlpha = 1.0 - smoothstep(140.0, 400.0, -p.y);
    // Above the crossing the frame is the pond, and nothing else.
    if (cameraPosition.y > .12) {
      gl_FragColor = vec4(above, aboveAlpha);
      return;
    }
    vec3 up = -eye;
    float cosUp = max(0.0, dot(up, n));
    float window = smoothstep(.60, .74, cosUp);
    float belowClouds = noise((p + n.xz * 3.0) * .35 + vec2(uTime * .02, 0.0));
    vec3 through = sky * 1.04 + (belowClouds - .5) * .06;
    vec3 mirrored = volumeColor(vec3(up.x, -up.y, up.z)) * .98;
    vec3 below = mix(mirrored, through, window);
    below += smoothstep(.56, .66, cosUp) * (1.0 - smoothstep(.66, .78, cosUp)) * .05;
    float dist = length(cameraPosition - vWorld);
    float ceilingOn = smoothstep(0.0, 0.3, uCeiling);
    if (uCeiling > 0.001) {
      vec3 mirrorEye = vec3(cameraPosition.x, -cameraPosition.y, cameraPosition.z);
      below = mix(below, ceilingSurface(p, mirrorEye, flow, n), ceilingOn);
    }
    // the surface runs out into the body of the water, so its far edge is never a line; as it
    // comes in it is close-hazed, so it is seen first where it is nearest — over the top of the
    // frame — and reaches out toward the horizon as the eye rises to it
    float hazeRate = mix(.045, mix(.16, .018, uCeiling), ceilingOn);
    // Feather the overhead texture into the shared colour gradient well
    // before the geometric horizon; no separately coloured strip beneath it.
    float horizonBlend = mix(1.0, smoothstep(0.0, .38, up.y), ceilingOn);
    float surfaceVisibility = exp(-dist * hazeRate) * horizonBlend;
    below = mix(underwaterBodyColor(up), below, surfaceVisibility);
    // Still the pond as the eye meets the surface; the quieter body only once it is under.
    // The ascent ends below the surface. Keep the underwater treatment until
    // the white handoff; mixing the above-water colour here created a slab.
    float submerge = mix(1.0 - smoothstep(-1.15, .12, cameraPosition.y), 1.0, ceilingOn);
    // The near plane must never cut a hard colour boundary through the view.
    // Let the continuous full-frame volume take over before the surface clips.
    float nearCover = smoothstep(.15, .75, dist);
    gl_FragColor = vec4(mix(above, below, submerge),
      mix(aboveAlpha, 1.0, submerge) * nearCover);
  }
`,Gc=`
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,$c=`
  ${eo}
  ${Ua}
  ${es}
  ${ts}
  uniform mat4 uInvProjection;
  uniform mat4 uCameraWorld;
  uniform float uUnder;
  varying vec2 vNdc;
  void main() {
    vec4 v = uInvProjection * vec4(vNdc, 1.0, 1.0);
    vec3 dir = normalize((uCameraWorld * vec4(v.xyz / v.w, 0.0)).xyz);
    vec3 color = underwaterBodyColor(dir);
    gl_FragColor = vec4(color, uUnder);
  }
`,Vc=`
  ${eo}
  uniform vec2 uSize;
  uniform float uFloat;
  uniform float uSink;
  uniform float uCurl;
  uniform float uFlex;
  uniform float uSeed;
  varying vec2 vLocal;
  varying vec3 vWorld;
  varying vec3 vNormal;
  vec3 sheet(vec2 local) {
    vec2 n = local / (uSize * .5);
    float w = uSize.y;
    float z = uCurl * w * (
        .11 * n.y * n.y
      + .035 * n.x * n.x
      + .025 * sin(n.x * 2.2 + n.y * .8 + uSeed)
      + .02 * smoothstep(.6, 1.0, abs(n.x)) * sin(n.y * 4.0 + uSeed * 2.0))
      + uFlex * w * .12 * (n.x * n.x - .33);
    vec4 world = modelMatrix * vec4(local, z, 1.0);
    if (uFloat > 0.0) {
      vec3 field = rippleField(world.xz);
      float h = swellFrom(field, world.xz) + field.x;
      world.y += (h * 1.3 + .012 - uSink * .06) * uFloat;
      world.xz += field.yz * .08 * uFloat;
    }
    return world.xyz;
  }
  void main() {
    vLocal = position.xy * uSize;
    vec3 p = sheet(vLocal);
    vec2 e = uSize * .01;
    vNormal = normalize(cross(sheet(vLocal + vec2(e.x, 0.0)) - p, sheet(vLocal + vec2(0.0, e.y)) - p));
    vWorld = p;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }
`,qc=`
  ${Ki}
  ${Zi}
  ${Qi}
  ${Ji}
  uniform sampler2D uPhoto;
  uniform sampler2D uEdgePrint;
  uniform vec2 uSize;
  uniform float uImageAspect;
  uniform float uFloat;
  uniform float uSeed;
  uniform float uDissolve;
  uniform float uBelow;
  uniform float uDevelop;
  uniform float uFade;
  varying vec2 vLocal;
  varying vec3 vWorld;
  varying vec3 vNormal;
  void main() {
    vec2 toWorld = uSize / STRIP;
    vec2 mm = vLocal / toWorld;

    // the torn outline, worn and scuffed, the perforations cut (filmStrip.ts)
    float d = stripTornOutline(mm, uSeed);
    float dh = stripHole(mm);
    float alpha = stripCoverage(mm, uSeed, d, dh, 1.0);
    // the dissolve: the emulsion lets go in a drifting grain, image first
    float grain = filmNoise(mm * vec2(.9, 1.6) + uSeed * 5.0) * .7 + filmNoise(mm * 4.0) * .3;
    float gone = 1.0 - smoothstep(uDissolve - .3, uDissolve, grain * .8 + .1);
    alpha *= (1.0 - gone) * uFade;
    if (alpha < .01) discard;

    // the face: stock, the photo developing into the window as dye, the cut edge, the edge print
    vec3 color;
    float a;
    stripFace(mm, uSeed, d, dh, sheetWindow(mm, uSeed), uPhoto, uImageAspect, 0.0, uEdgePrint, uDevelop, color, a);

    // a soft sheen where the curl catches the sky, nothing glossy
    vec3 n = normalize(vNormal);
    vec3 eye = normalize(cameraPosition - vWorld);
    if (dot(n, eye) < 0.0) n = -n;
    float sheen = pow(max(0.0, dot(reflect(-eye, n), normalize(vec3(-.3, .8, -.5)))), 18.0);
    color = color * (.92 + .08 * n.y) + sheen * .16;
    color *= mix(1.0, .965, uFloat);
    if (!gl_FrontFacing) {
      // from under the water the film is backlit, light coming through it; uBelow is how much of the image survives that
      color = mix(vec3(.92, .95, .94), color * 1.05, uBelow);
    }
    gl_FragColor = vec4(color, alpha * clamp(a, 0.0, 1.0));
  }
`,Xc=`
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixel;
  varying float vFade;
  void main() {
    vec3 p = position;
    p.x += sin(uTime * .17 + aSeed * 12.0) * .1;
    p.y += sin(uTime * .3 + aSeed * 6.283) * .08;
    vec4 view = viewMatrix * modelMatrix * vec4(p, 1.0);
    float dist = -view.z;
    gl_Position = projectionMatrix * view;
    gl_PointSize = clamp(uPixel * 16.0 / dist, 1.0, 6.0) * (.5 + aSeed);
    vFade = smoothstep(.3, 1.2, dist) * (1.0 - smoothstep(6.0, 14.0, dist));
  }
`,Yc=`
  uniform float uUnder;
  uniform float uWash;
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - .5);
    float a = (1.0 - smoothstep(.15, .5, d)) * vFade * uUnder * .5 * (1.0 - uWash * .75);
    if (a < .004) discard;
    gl_FragColor = vec4(.93, .96, .95, a);
  }
`,ao=new At(...Ws),ns=ao.clone().multiply(new At(.9,.93,.93)),Kc=ns.clone().lerp(ao,.35),Zc=ns.clone().multiplyScalar(.97),Qc=new At(.93,.93,.934),Jc=new At(.784,.788,.808),eu=new At(.86,.89,.88),rs={radiusScale:.7,intensity:.55},tu=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,nu=`
  uniform sampler2D tScene;
  uniform sampler2D tSoftScene;
  uniform vec2 uHand[2];
  uniform vec2 uWake[2];
  uniform float uPress[2];
  uniform float uAspect;
  uniform float uTime;
  uniform float uAmount;
  uniform float uArrivalBlur;
  uniform vec2 uViewport;
  uniform vec2 uArrivalCenter;
  uniform sampler2D tAscentBloom;
  uniform float uAscentBloom;
  uniform float uAscentExposure;
  uniform float uAscentHandoff;
  uniform float uAscentAtmosphere;
  varying vec2 vUv;
  ${Kr}
  float touchHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float touchNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(touchHash(i), touchHash(i + vec2(1, 0)), f.x),
               mix(touchHash(i + vec2(0, 1)), touchHash(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 aspect = vec2(uAspect, 1.0);
    vec2 shift = vec2(0.0);
    float near = 0.0;
    for (int i = 0; i < 2; i++) {
      float press = uPress[i];
      if (press < .002) continue;
      vec2 d = (vUv - uHand[i]) * aspect;
      float r2 = dot(d, d) / ${Math.pow(rs.radiusScale,2).toFixed(4)};
      // the lens: strongest a hand's width out from the centre, where the water is pushed aside
      float lens = exp(-r2 / .034);
      shift -= d * lens * .18 * press;
      // the wake: wider and softer, trailing the hand's motion
      float wake = exp(-r2 / .09);
      shift -= uWake[i] * wake * press;
      // the surface of the disturbance is never still
      vec2 shimmer = vec2(
        touchNoise(d * 5.0 + vec2(uTime * .7, -uTime * .5)),
        touchNoise(d * 5.0 + 3.1 - uTime * .6)) - .5;
      shift += shimmer * lens * .012 * press;
      near = max(near, lens * press);
    }
    shift = shift / aspect * uAmount;
    near *= uAmount;
    // Fade displacement at the frame edge instead of stretching its last texel.
    vec2 edge = smoothstep(vec2(0.0), vec2(.04), vUv) * smoothstep(vec2(0.0), vec2(.04), 1.0 - vUv);
    shift *= edge.x * edge.y;
    vec4 c = finite4(texture2D(tScene, vUv + shift));
    // the light splits by a hair where the water is thickest
    float split = near * .1;
    c.r = finite4(texture2D(tScene, vUv + shift * (1.0 + split))).r;
    c.b = finite4(texture2D(tScene, vUv + shift * (1.0 - split))).b;
    // and the gathered water catches a touch more light
    c.rgb += near * .02;
    // Water softens the approaching memory, and growing light diffuses its
    // silhouette during ascent. The page chrome stays crisp in both cases.
    if (uArrivalBlur > .05 && length((vUv - uArrivalCenter) * aspect) < .65) {
      vec4 soft = finite4(texture2D(tSoftScene, vUv + shift));
      float mask = 1.0 - smoothstep(.38, .65, length((vUv - uArrivalCenter) * aspect));
      c = mix(c, soft, mask);
    }
    // A smooth highlight shoulder retains gradients instead of clipping HDR
    // faces to a flat white cutout. Begin adapting before emission is visible.
    vec3 white = vec3(.956863, .964706, .960784);
    // Leave the environmental shafts' mid/high tones intact; compress only
    // the upper highlights, where the luminous vessel exceeds display range.
    vec3 knee = white - .06;
    vec3 excess = max(c.rgb - knee, 0.0);
    vec3 rolled = c.rgb - excess + .06 * (1.0 - exp(-excess / .06));
    c.rgb = mix(c.rgb, rolled, smoothstep(0.0, .08, uAscentAtmosphere));
    // Real HDR light from the glass diffuses into the surrounding water.
    // Keep the source's lit contours visible before the whole eye adapts.
    if (uAscentBloom > .001) {
      vec3 glow = finite4(texture2D(tAscentBloom, vUv + shift)).rgb;
      vec3 spill = vec3(1.0) - exp(-glow * (.3 + .5 * uAscentBloom));
      c.rgb = mix(c.rgb, ${ln}, spill);
    }
    // The atmospheric wash begins with the artifact's light, in the water's
    // own (cool grey) palette. Keep it translucent so the contour survives;
    // only the last surface handoff takes the scene to full exposure.
    float wash = .32 * (1.0 - exp(-4.0 * pow(uAscentExposure, 2.0)));
    float exposure = mix(wash, 1.0 - exp(-9.0), uAscentHandoff);
    vec3 atmosphericColor = mix(${ln}, white, uAscentHandoff);
    c.rgb = mix(c.rgb, atmosphericColor, exposure);
    c.a = mix(c.a, 1.0, exposure);
    gl_FragColor = c;
  }
`;function os(e,n=!1){return`${Fi}
${n?Ci:""}
uniform float uSurfaceLight;
${e.replace("void main()","void surfaceBase()")}
    void main() {
      surfaceBase();
      float light = ascentIllumination(vWorld, normalize(vNormalW)) * uAscentRadiance;
      // Transmitted light tints the face toward the surrounding water. Bounded
      // mixing preserves the glass contour instead of clipping it to white.
      vec3 waterLight = ${ln};
      gl_FragColor.rgb = mix(gl_FragColor.rgb, waterLight, 1.0 - exp(-light * .32));
      gl_FragColor.rgb += waterLight * light * .045;
      ${n?`gl_FragColor.rgb += ${ln} * ascentInterior(vWorld, normalize(vNormalW));`:""}
      gl_FragColor.rgb = mix(gl_FragColor.rgb, ${Vs}, uSurfaceLight);
      gl_FragColor.a *= 1.0 - uSurfaceLight;
    }`}const fa=os(zr,!0),ru=os(Da),sn=(()=>{const e=new fi(new Uint8Array([236,239,239,255]),1,1);return e.needsUpdate=!0,e})(),as=6.5,ou=-.8,au=Math.tan(rn.degToRad(24));function su(e){return as*Math.min(1,au/Ln(e))}function Qn(e){const n=o.useRef(null);return n.current===null&&(n.current=e()),n.current}function iu({pond:e,stage:n,form:t,from:f,tune:s,transport:a,crossingRef:i,glowRef:h,pickRef:g,captionRef:d,hintRef:m,haloRef:p,onFallStart:S,onSettled:j,onDescend:C,onUnder:V,onWrapped:q,onRisen:b,onAscended:T,onRewound:te}){const{camera:E,size:v,gl:z,scene:Q}=Qr(),ne=o.useRef(0),w=o.useRef(!1),u=o.useRef(0),A=o.useMemo(()=>new mi,[]),D=o.useMemo(()=>new Ye,[]),Y=o.useMemo(()=>new pi(new ue(0,1,0),0),[]),J=o.useMemo(()=>new ue,[]),ye=o.useRef(null),he=o.useRef(null),H=o.useRef(null),B=o.useRef(!1),K=o.useRef(0),ee=o.useRef(0),X=o.useRef(!1),G=o.useRef(null),le=o.useRef(!1),I=o.useRef(null),ae=o.useRef(!1),ce=o.useRef(null),ke=o.useRef(!1),Ke=o.useRef(null),Tt=o.useRef(as),Je=o.useRef(!1),Oe=o.useRef(!1),Ie=o.useRef(null),De=o.useRef(null),L=o.useRef(null),rt=o.useRef(null),Rt=o.useRef(null),Ze=o.useRef(null),Ve=o.useRef({morph:0,frost:0,wash:0,dye:0,spin:0,ceiling:0,atmospheric:0,stain:0,recede:0}),St=o.useRef(new ue),Dt=o.useRef(Sn),ot=o.useRef(null),Ut=o.useRef(-1),Xt=o.useRef([{at:new Ye(-10,-10),wake:new Ye,press:0},{at:new Ye(-10,-10),wake:new Ye,press:0}]),ft=o.useMemo(()=>new At,[]),l=o.useMemo(()=>({v:new ue,forward:new ue,q:new yr,flutter:new yr,euler:new Do,flat:new yr().setFromEuler(new Do(-Math.PI/2,Mc,0,"YXZ")),cameraAt:new ue,lookAt:new ue,formAt:new ue,wrapCamera:Ic.clone(),wrapLook:Dc.clone(),wrapForm:Ka.clone(),roomAbove:new At,roomBelow:new At,roomAir:new At}),[]),R=Ns({...t,side:{...t.side,m:0}}),x=o.useMemo(()=>zs(t,128),[t]),me=o.useMemo(()=>qi(t,128),[R]),Te=o.useRef(x),pe=o.useRef(t.side.m),Ne=o.useMemo(()=>new Float32Array(me.rest.normals.length),[me]);o.useEffect(()=>{Ut.current=-1},[me]),o.useEffect(()=>()=>me.geometry.dispose(),[me]);const ge=o.useMemo(()=>{const M=Xs(t,0),re=Ys(M),N=Ct,U=Ks(M,N.inset,{sheetSize:re,anchorAngle:N.anchorAngle,anchorHeight:N.anchorHeight,tilt:N.tilt,contact:N.contact,sag:N.sag,peel:N.peel,curl:N.curl,twist:N.twist,gap:N.gap,soft:N.soft,float:N.float??.5}),Z=U.geometry.getAttribute("position").array.slice(),P=Co(jo(M),N.float??.5),Pe=new Float32Array(Z.length/3);for(let k=0;k<Pe.length;k++)Pe[k]=P(Z[k*3],Z[k*3+1],Z[k*3+2]);return{sheet:U,rest:Z,base:Pe,normals:new Float32Array(Z.length),groundY:M.lo-.02,sphere:M}},[R]);o.useEffect(()=>()=>{var M;ge.sheet.geometry.dispose(),(M=ge.sheet.cavity)==null||M.dispose(),ge.sphere.geometry.dispose()},[ge]);const _t=o.useRef({lo:-1,hi:1}),Bt=()=>{const M=me.geometry.getAttribute("position").array;let re=1/0,N=-1/0;for(let de=1;de<M.length;de+=3)re=Math.min(re,M[de]),N=Math.max(N,M[de]);_t.current={lo:re,hi:N};const U=Co(jo({positions:M}),Ct.float??.5),{sheet:Z,rest:P,base:Pe}=ge,k=Z.geometry.getAttribute("position"),Ae=k.array;for(let de=0;de<Pe.length;de++){const vt=P[de*3],$e=P[de*3+1],it=P[de*3+2],lt=U(vt,$e,it)/(Pe[de]||1);Ae[de*3]=vt*lt,Ae[de*3+1]=$e*lt,Ae[de*3+2]=it*lt}k.needsUpdate=!0,Fo(Ae,Z.geometry.index.array,ge.normals);const ze=Z.geometry.getAttribute("normal");ze.array.set(ge.normals),ze.needsUpdate=!0},On=(M,re=0,N=!0)=>{const{rest:U,geometry:Z}=me,P=Z.getAttribute("position"),Pe=P.array,k=yl(Pe,x,M,re,N);k&&(Te.current=x),P.needsUpdate=!0,Fo(Pe,U.index,Ne);const Ae=Z.getAttribute("normal");Ae.array.set(Ne),Ae.needsUpdate=!0,Ut.current=k?M:-1,Bt()},We=Qn(()=>({uTime:{value:0},uDrops:{value:Array.from({length:No},()=>new _n(0,0,0,0))},uTrails:{value:Array.from({length:wr},()=>new _n)},uTrailControls:{value:Array.from({length:wr},()=>new _n)},uTrailTimes:{value:Array.from({length:wr},()=>new Ye(-99,0))},uSheetDrop:{value:new _n(0,0,0,0)},uSheetShape:{value:new _n(1,1,1,0)},..._i()})),be=Qn(()=>({uAscentIncident:{value:0},uAscentRadiance:{value:0},uAscentBloom:{value:0},uAscentExposure:{value:0},uAscentHandoff:{value:0},uAscentAtmosphere:{value:0},uAscentRay:{value:0},uAscentRayFill:{value:0},uMemoryRadius:{value:1},uMemoryPosition:{value:Vr.clone()}})),mt=o.useMemo(()=>({value:0}),[]),Me=o.useMemo(()=>({...be,uWash:{value:0},uDescentShade:{value:0},uCeiling:{value:0},uAtmosphericLight:{value:0},uTint:{value:new At("#a4b6be")},uTintAmount:{value:0},uClock:{value:0},uShapePush:{value:0},uShapeRay:{value:new ue(0,0,-1)}}),[]),En=o.useMemo(()=>({...We,...Me}),[We,Me]),Yt=o.useMemo(()=>({...We,...Me,uUnder:mt,uInvProjection:{value:new Ur},uCameraWorld:{value:new Ur}}),[We,Me,mt]),ie=Qn(()=>{const M=Math.random()*10,re=el();return re.uFilmSeed.value=M,{...We,...re,...nl(),uPhoto:{value:sn},uDevelop:{value:0},uSize:{value:new Ye(yn,Fn)},uImageAspect:{value:1},uEdgePrint:{value:tl(1+Math.floor(Math.random()*36))},uFloat:{value:0},uSink:{value:0},uCurl:{value:1},uFlex:{value:0},uSeed:{value:M},uDissolve:{value:1.2},uBelow:{value:kt.filmBelow},uFade:{value:1}}}),ur=o.useMemo(()=>({uTime:We.uTime,uUnder:mt,uWash:Me.uWash,uPixel:{value:z.getPixelRatio()}}),[We,Me,mt,z]),Ge=o.useMemo(()=>{const M=new Mn(1,1,{samples:Po,type:or,depthBuffer:!0,stencilBuffer:!1}),re=new Dn({vertexShader:Qs,fragmentShader:Zs,uniforms:{tScene:{value:M.texture}},depthTest:!1,depthWrite:!1,blending:ar}),N=new bn(new sr(2,2),re);N.frustumCulled=!1;const U=new ir;return U.add(N),{target:M,blit:re,quad:N,scene:U}},[]);o.useEffect(()=>()=>{Ge.target.dispose(),Ge.blit.dispose(),Ge.quad.geometry.dispose()},[Ge]);const pt=Qn(()=>{const M=Pa(ie.uEdgePrint.value);return M.uReveal.value=0,M.uDevelop.value=Qa?1.45:0,{...M,...be,uSurfaceLight:{value:0}}}),at=o.useMemo(()=>{const M=_a(Ge.target.texture);return M.uReveal.value=0,{...M,...be,uSurfaceLight:{value:0}}},[Ge]),qe=o.useMemo(()=>({...Ct}),[]),Nn=o.useMemo(()=>Fa(Ct.keyAzimuth,Ct.keyElevation),[]),un=o.useMemo(()=>ja(ie.uSeed.value,3,1.1),[ie]),hr=(M,re,N,U,Z)=>{qe.haze=M,qe.hazeGlow=Ct.hazeGlow*(1-Z),qe.hazeFrost=Ct.hazeFrost*(1-Z),qe.hazeShade=Ct.hazeShade*(1-Z),Object.assign(qe,ri(n.current.oklch)),qe.memoryTintAmount*=Ve.current.stain,qe.memoryTintDepth*=Ve.current.stain,qe.memoryFlash*=Ve.current.stain;const P=ie.uSeed.value,Pe=[U.r,U.g,U.b];Ia(pt,{tune:qe,seed:P,sheet:ge.sheet,sheetMode:"draped",face:"glass",key:Nn,edgePrint:ie.uEdgePrint.value,groundY:ge.groundY,reflect:-1,air:Pe}),Ca(at,{tune:qe,seed:P,key:Nn,patches:un,room:Cc,groundY:ge.groundY,reflect:-1,air:Pe,span:_t.current}),at.uAboveColor.value.copy(re),at.uBelowColor.value.copy(N)},gt=o.useMemo(()=>fc(kt),[]),hn=o.useMemo(()=>mc(gt),[gt]);o.useEffect(()=>()=>hn.dispose(),[hn]);const[st,W]=o.useState(null);o.useEffect(()=>()=>st==null?void 0:st.dispose(),[st]);const Lt=o.useMemo(ol,[]),Ee=o.useMemo(al,[]);o.useEffect(()=>()=>Ee.dispose(),[Ee]),o.useEffect(()=>()=>Lt.dispose(),[Lt]);const xe=o.useMemo(()=>{const M=new Mn(1,1,{samples:Po,type:or,depthBuffer:!0,stencilBuffer:!1}),re=new Dn({vertexShader:tu,fragmentShader:nu,uniforms:{...be,tScene:{value:M.texture},tAscentBloom:{value:Lt.texture},tSoftScene:{value:Ee.texture},uHand:{value:[new Ye(-10,-10),new Ye(-10,-10)]},uWake:{value:[new Ye,new Ye]},uPress:{value:[0,0]},uAspect:{value:1},uTime:{value:0},uAmount:{value:0},uArrivalBlur:{value:0},uViewport:{value:new Ye(1,1)},uArrivalCenter:{value:new Ye(.5,.5)}},depthTest:!1,depthWrite:!1,blending:ar}),N=new bn(new sr(2,2),re);N.frustumCulled=!1;const U=new ir;U.add(N);const Z=new Zr(-1,1,1,-1,0,1);return{target:M,material:re,quad:N,scene:U,camera:Z}},[]);o.useEffect(()=>()=>{xe.target.dispose(),xe.material.dispose(),xe.quad.geometry.dispose()},[xe]),o.useEffect(()=>{const M=z.getPixelRatio(),re=Math.max(1,Math.round(v.width*M)),N=Math.max(1,Math.round(v.height*M));xe.target.setSize(re,N),Lt.resize(re,N),Ee.resize(re,N),Ge.target.setSize(re,N),xe.material.uniforms.uAspect.value=v.width/v.height,xe.material.uniforms.uViewport.value.set(v.width,v.height)},[xe,Ge,Lt,Ee,z,v]),o.useEffect(()=>{Q.traverse(M=>{const{material:re}=M;re&&z.properties.remove(re)})},[z,Q]),o.useEffect(()=>{const M=L.current;if(!M)return;const re=M.visible;M.visible=!0,E.layers.enableAll(),z.compileAsync(Q,E).catch(()=>{}),M.visible=re},[z,Q,E]),Hr(({gl:M,scene:re,camera:N})=>{const U=L.current;if(U&&U.visible||n.current.step==="distance"?(at.uResolution.value.set(Ge.target.width,Ge.target.height),N.layers.set(0),M.setRenderTarget(Ge.target),M.render(re,N),M.setRenderTarget(xe.target),M.render(Ge.scene,xe.camera),M.clearDepth(),N.layers.set(qt),M.autoClear=!1,M.render(re,N),M.autoClear=!0,N.layers.enableAll()):(N.layers.enableAll(),M.setRenderTarget(xe.target),M.render(re,N)),xe.material.uniforms.uArrivalBlur.value>.05&&Ee.render(M,xe.target.texture,xe.material.uniforms.uArrivalBlur.value*M.getPixelRatio()),be.uAscentBloom.value>.001&&Lt.render(M,xe.target.texture,be.uAscentBloom.value),M.setRenderTarget(null),M.render(xe.scene,xe.camera),n.current.captureSurface){const Z=n.current.captureSurface;n.current.captureSurface=void 0,sl(M.domElement,!1),Z()}},1);const dr=(M,re,N)=>{if(!dt)return;const{rest:U}=me;W(gc({sphere:U.sphere,vertexCount:U.vertexCount,uv:Wi(U.sphere,Gi),positions:me.geometry.getAttribute("position").array,filmMesh:M,texture:re,stripSize:N,count:s.current.cloudCount,releaseS:s.current.releaseS}))},An=o.useMemo(()=>{const re=new Float32Array(2100),N=new Float32Array(700);for(let Z=0;Z<700;Z++)re[Z*3]=(Math.random()-.5)*12,re[Z*3+1]=-.3-Math.random()*9,re[Z*3+2]=-7+Math.random()*13,N[Z]=Math.random();const U=new Ha;return U.setAttribute("position",new wt(re,3)),U.setAttribute("aSeed",new wt(N,1)),U},[]),et=(M,re,N,U)=>{We.uDrops.value[u.current++%No].set(M,re,N,U)};return Hr((M,re)=>{var Tn;const N=a.current,U=s.current,Z=N.paused?0:Math.min(re,.05)*N.speed;document.hidden||(ne.current+=Z);const P=n.current,Pe=Za(U);if(N.length=Pe+Qe+.5,N.active=I.current!==null,N.seek!==null&&I.current!==null){const y=Math.min(N.length,Math.max(0,N.seek));if(N.seek=null,ne.current=I.current+y,y<Pe)ae.current&&(ae.current=!1,ce.current=null,ke.current=!1,Oe.current=!1,P.rise=!1,te("wrapping"));else{ae.current||(ae.current=!0,P.rise=!0,q()),ce.current=I.current+Pe;const _=(y-Pe)/Qe;Oe.current=_>=1,_<1&&ke.current&&(ke.current=!1,te("rising"))}}const k=ne.current;if(We.uTime.value=k,N.shot=I.current===null?0:k-I.current,P.request&&(P.request.restore||f!==null&&!w.current)&&Ie.current&&L.current){w.current=!0;const y=k-60,_=P.request;P.request=null;const $=_.texture.image;ie.uPhoto.value=Bo(_.texture),ie.uImageAspect.value=$.width/$.height,pt.uPhoto.value=ie.uPhoto.value,pt.uImageAspect.value=ie.uImageAspect.value,ie.uDevelop.value=1.45,ie.uDissolve.value=0,ie.uFloat.value=1,ie.uCurl.value=.7,ie.uSink.value=1,he.current=y,ye.current={at:y,pos:ut.clone(),quat:l.flat.clone(),right:new ue(1,0,0),width:yn,height:Fn,flex:0,rippled:!0},H.current=y,B.current=!0,K.current=1,ee.current=1,G.current=y,le.current=!0,Ve.current.wash=ia,Ve.current.dye=1,Ve.current.morph=P.morph,Ve.current.frost=P.frost,On(P.morph),Me.uTintAmount.value=1,P.wrap=!_.restore&&f==="wrap"}P.view!==null&&(P.view!=="underwater"?(G.current=null,le.current=!1,ee.current=0,X.current=!1,P.holding=!1,K.current=0,ie.uFade.value=1,ie.uSink.value=0,I.current=null,ae.current=!1,ce.current=null,ke.current=!1,Oe.current=!1,P.wrap=!1,P.rise=!1,P.view==="choose"&&(w.current=!0,De.current=null,he.current=null,ye.current=null,H.current=null,B.current=!1,ie.uPhoto.value=sn,pt.uPhoto.value=sn,ie.uDevelop.value=0,ie.uFloat.value=0,ie.uCurl.value=1,Ve.current.wash=0,Ve.current.dye=0)):(G.current??(G.current=k-60),le.current=!0,K.current=1,ee.current=1,ie.uSink.value=1),P.view=null);const{cameraAt:Ae,lookAt:ze,formAt:de}=l;if(de.copy(Vr),G.current!==null&&I.current===null&&ce.current===null){const y=we(k-G.current,Cn[0],Cn[1]);de.y-=(1-y)*Pc}if(ie.uBelow.value=U.filmBelow,l.wrapCamera.set(0,U.cameraY,U.cameraZ),l.wrapLook.set(0,U.lookY,U.lookZ),l.wrapForm.set(0,U.formY,U.formZ),ce.current===null&&ua.points[0].copy(l.wrapForm),ce.current!==null){const y=Math.min(1,(k-ce.current)/Qe),_=qr.y-l.wrapForm.y,$=-l.wrapForm.y/_,_e=Lc(y,$,U.riseSurfaceAt,U.riseBob/Math.max(.2,qr.y));de.copy(ua.getPoint(Math.min(1,_e))),_e>1&&(de.y+=(_e-1)*_);const He=we(y,0,.35),Be=U.riseAbove*we(y,.1,U.riseViewUntil);Ae.copy(l.wrapCamera).sub(l.wrapForm).add(de),Ae.y+=Be,ze.copy(l.wrapLook).sub(l.wrapForm).multiplyScalar(1-He).add(de);const Le=we(y,U.riseViewUntil,Math.max(U.riseViewUntil+.05,U.riseViewBack));Ae.lerp(lr,Le),ze.lerp($r,Le),y>=1&&!ke.current&&(ke.current=!0,b())}else if(I.current!==null){const y=$n(k-I.current,0,Et);Ae.copy(ha.getPoint(1)).lerp(l.wrapCamera,y),ze.copy(da.getPoint(1)).lerp(l.wrapLook,y),de.lerp(l.wrapForm,y)}else if(G.current===null)e?Mi(e.arrival,0,null,Ae,ze):(Ae.copy(lr),ze.copy($r));else{const y=Math.min(1,(k-G.current)/sa),_=$n(y,0,1);Ae.copy(ha.getPoint(_)),ze.copy(da.getPoint(_)),k-G.current>=Math.max(sa,Cn[1])&&!le.current&&(le.current=!0,V())}P.ascend&&Ke.current===null&&I.current===null&&ce.current===null&&(Ke.current=k,Tt.current=su(E)),P.ascend||(Ke.current=null,Je.current=!1);let vt=0;if(Ke.current!==null){const y=Math.min(1,(k-Ke.current)/Tt.current),$=y*y*(3-2*y)*Math.max(0,ou-Ae.y);Ae.y+=$,ze.y+=$,de.y+=$,vt=y,y>=1&&!Je.current&&(Je.current=!0,T())}z.domElement.dataset.ascentProgress=vt.toFixed(2);const $e=Ei(vt);be.uAscentIncident.value=$e.incident,be.uAscentRadiance.value=$e.radiance,be.uAscentAtmosphere.value=$e.atmosphere,be.uAscentRay.value=$e.ray,be.uAscentRayFill.value=$e.rayFill,be.uAscentBloom.value=$e.bloom,be.uAscentExposure.value=$e.exposure,be.uAscentHandoff.value=$e.handoff;let it=U.orbitYaw,lt=U.orbitPitch;if(ce.current!==null){const y=Math.min(1,(k-ce.current)/Qe),_=1-we(y,U.riseViewUntil,Math.max(U.riseViewUntil+.05,U.riseViewBack));it*=_,lt*=_}if(I.current!==null&&(it!==0||lt!==0)){const y=l.v.copy(Ae).sub(ze),_=rn.degToRad(it),$=rn.degToRad(lt),_e=Math.hypot(y.x,y.z),He=Math.atan2(y.x,y.z)+_,Be=Math.min(1.45,Math.max(-1.45,Math.atan2(y.y,_e)+$)),Le=y.length();Ae.set(ze.x+Le*Math.cos(Be)*Math.sin(He),ze.y+Le*Math.sin(Be),ze.z+Le*Math.cos(Be)*Math.cos(He))}const Ot=E;Ot.fov+=((P.step==="distance"?72:48)-Ot.fov)*(1-Math.exp(-4*Z)),Math.abs(Ot.fov-48)<.001&&(Ot.fov=48),Ot.updateProjectionMatrix();const Kt=Math.tan(rn.degToRad(24))/Math.tan(rn.degToRad(Ot.fov/2));Ae.sub(ze).multiplyScalar(Kt).add(ze),E.position.copy(Ae),E.lookAt(ze),E.updateMatrixWorld();for(const y of P.voicePulses.splice(0))D.set(y.x*2-1,1-y.y*2),A.setFromCamera(D,E),A.ray.intersectPlane(Y,J)&&J.z>-100&&J.z<18&&et(J.x,J.z,k,y.strength*(y.soft?-1:1));const fe=Ve.current,Re=(y,_,$)=>y+(_-y)*(1-Math.exp(-$*Z)),Wt=G.current===null?0:we(k-G.current,Pr[0],Pr[1]);fe.wash=ce.current!==null||P.release?Re(fe.wash,0,.55):ia*Wt,fe.ceiling=Re(fe.ceiling,P.release?1:0,.7),Me.uCeiling.value=fe.ceiling;const Pt=P.release?.08+.92*$e.shafts:P.step==="color"?.08:0;fe.atmospheric=Re(fe.atmospheric,Pt,2),Me.uAtmosphericLight.value=fe.atmospheric,Me.uWash.value=fe.wash,Me.uDescentShade.value=G.current===null?0:jc*(1-we(k-G.current,Rr[0],Pr[1])),Me.uClock.value=k,at.uSurfaceLight.value=P.surfaceLight,pt.uSurfaceLight.value=P.surfaceLight;const dn=P.step==="color"&&!P.release||I.current!==null;fe.dye=Re(fe.dye,dn?1:0,1.6),ft.set(Ra({l:Math.max(.9,P.oklch.l),c:P.oklch.c*.45,h:P.oklch.h})),Me.uTint.value.lerp(ft,1-Math.exp(-3*Z)),Me.uTintAmount.value=Re(Me.uTintAmount.value,dn?1:0,1.4),fe.stain=Re(fe.stain,dn||P.release?1:0,1.4),Yt.uInvProjection.value.copy(E.projectionMatrixInverse),Yt.uCameraWorld.value.copy(E.matrixWorld);const Zt=E.position.y;mt.value=Math.max(1-we(Zt,-1.15,.12),we(fe.ceiling,0,.3)),Ie.current&&G.current!==null&&(K.current=Math.max(K.current,we(-Zt,ca[0],ca[1])),ie.uFade.value=1-K.current,Ie.current.visible=K.current<.999);const xt=xe.material.uniforms,zn=P.hands.length>1?[...P.hands].sort((y,_)=>y.x-_.x):P.hands;for(let y=0;y<2;y++){const _=Xt.current[y],$=zn[y];if($){_.press<.01&&(_.at.set($.x,$.y),_.wake.set(0,0));const _e=1-Math.exp(-9*Z),He=($.x-_.at.x)*_e,Be=($.y-_.at.y)*_e;if(_.at.x+=He,_.at.y+=Be,Z>0){const Le=1-Math.exp(-4*Z);_.wake.x+=(He/Z*.02-_.wake.x)*Le,_.wake.y+=(Be/Z*.02-_.wake.y)*Le,_.wake.length()>.025&&_.wake.setLength(.025)}_.press=Re(_.press,1,5)}else _.press=Re(_.press,0,3),_.wake.multiplyScalar(Math.exp(-3*Z));xt.uHand.value[y].copy(_.at),xt.uWake.value[y].copy(_.wake),xt.uPress.value[y]=_.press}if(xt.uTime.value=k,xt.uAmount.value=Re(xt.uAmount.value,P.step!==null?mt.value*rs.intensity:0,2.5),h.current&&(h.current.style.opacity=String(1-mt.value)),i.current){const y=G.current===null?0:Math.exp(-((Zt/.28)**2));i.current.style.opacity=String(y),i.current.style.backdropFilter=`blur(${(y*14).toFixed(1)}px)`,i.current.style.setProperty("-webkit-backdrop-filter",`blur(${(y*14).toFixed(1)}px)`)}const Fe=Ie.current;if(P.photoReady?De.current===null&&(De.current=k):De.current=null,Fe&&(Fe.visible=P.photoReady&&K.current<.999),Fe&&P.photoReady&&ye.current===null){ie.uDissolve.value=1.2*(1-we(k-(De.current??k),oa[0],oa[1])),E.getWorldDirection(l.forward),l.v.set(0,1,0).applyQuaternion(E.quaternion),Fe.position.copy(E.position).addScaledVector(l.forward,Ec).addScaledVector(l.v,-.12+.025*Math.sin(k*.7)),l.euler.set(-.08+.05*Math.sin(k*.5),.06*Math.sin(k*.37+1),.03*Math.sin(k*.43),"YXZ"),Fe.quaternion.copy(E.quaternion).multiply(l.flutter.setFromEuler(l.euler)),ie.uFlex.value=.08*Math.sin(k*.8);const y=P.request;if(y){P.request=null;const $=y.texture.image;ie.uPhoto.value=Bo(y.texture),ie.uImageAspect.value=$.width/$.height,pt.uPhoto.value=ie.uPhoto.value,pt.uImageAspect.value=ie.uImageAspect.value,he.current=k}if(he.current!==null){const $=k-he.current;ie.uDevelop.value=1.45*we($,0,Ac),$>=kc&&(ye.current={at:k,pos:Fe.position.clone(),quat:Fe.quaternion.clone(),right:new ue(1,0,0).applyQuaternion(E.quaternion),width:yn,height:Fn,flex:ie.uFlex.value,rippled:!1},S())}const _=g.current;if(_){l.v.copy(Fe.position).project(E);const $=(l.v.x*.5+.5)*v.width,_e=(-l.v.y*.5+.5)*v.height;l.v.set(1,0,0).applyQuaternion(E.quaternion).multiplyScalar(yn*.5).add(Fe.position).project(E);const He=Math.abs((l.v.x*.5+.5)*v.width-$);l.v.set(0,1,0).applyQuaternion(E.quaternion).multiplyScalar(Fn*.5).add(Fe.position).project(E);const Be=Math.abs((-l.v.y*.5+.5)*v.height-_e);_.style.transform=`translate(-50%, -50%) translate(${$.toFixed(1)}px, ${_e.toFixed(1)}px)`,_.style.width=`${(He*2).toFixed(1)}px`,_.style.height=`${(Be*2).toFixed(1)}px`}}const ve=ye.current;if(ve&&Fe){const y=Math.min(1,(k-ve.at)/aa),_=(k-ve.at)*2.7,$=we(y,0,.3)*(1-y)**1.6,_e=y*y*(3-2*y);Fe.position.lerpVectors(ve.pos,ut,we(y,.1,1)),Fe.position.y=rn.lerp(ve.pos.y,ut.y,_e),Fe.position.addScaledVector(ve.right,.26*Math.sin(_)*$),l.q.copy(ve.quat).slerp(l.flat,we(y,.08,.9)),l.euler.set(.5*Math.sin(_+.9)*$,0,.36*Math.sin(_)*$,"XYZ"),Fe.quaternion.copy(l.q).multiply(l.flutter.setFromEuler(l.euler)),ie.uCurl.value=1-.3*ie.uFloat.value,ie.uFlex.value=ve.flex*(1-we(y,0,.25))+.6*Math.sin(_+1.7)*$,!ve.rippled&&k-ve.at>=aa-Tc&&(ve.rippled=!0,et(ut.x,ut.z,k,1.6),et(ut.x-ve.width*.45,ut.z+ve.height*.3,k+.12,.5),et(ut.x+ve.width*.4,ut.z-ve.height*.35,k+.2,.4)),y>=1&&H.current===null&&(H.current=k)}H.current!==null&&(ie.uFloat.value=we(k-H.current,0,.6),!B.current&&k-H.current>Rc&&(B.current=!0,j())),P.photoReady&&B.current&&G.current===null&&(P.holding&&!X.current&&et(ut.x,ut.z,k,.55),X.current=P.holding,ee.current=P.holding?Math.min(1,ee.current+Z/_c):Math.max(0,ee.current-Z/.5),ie.uSink.value=we(ee.current,0,1),ee.current>=1&&(G.current=k,et(ut.x,ut.z,k,1.1),C()));const se=L.current,fn=v.width<=600?Xe.artifactDrop:lu,Hn=ce.current!==null?0:I.current!==null?fn*(1-$n(k-I.current,0,Et)):P.step?fn:0;if(ot.current===null&&(ot.current=P.step?fn:0),I.current===null&&ce.current===null?ot.current+=(Hn-ot.current)*(1-Math.exp(-3*Z)):ot.current=Hn,se&&Math.abs(ot.current)>5e-4){const y=Math.max(.1,E.position.distanceTo(de));l.forward.set(0,-1,0).applyQuaternion(E.quaternion),de.addScaledVector(l.forward,ot.current*2*y*Ln(E))}if(se){const y=G.current===null?0:we(k-G.current,Rr[0],Rr[1]),_=G.current===null||I.current!==null||ce.current!==null?0:1-we(k-G.current,Cn[0],Cn[1]);l.v.copy(de).project(E),xe.material.uniforms.uArrivalCenter.value.set(l.v.x*.5+.5,l.v.y*.5+.5);const $=p.current;if($)if(P.step){const tt=(l.v.x*.5+.5)*v.width,en=(-l.v.y*.5+.5)*v.height;l.forward.set(1,0,0).applyQuaternion(E.quaternion).multiplyScalar(se.scale.x).add(de).project(E);const mr=Math.abs((l.forward.x*.5+.5)*v.width-tt);l.forward.set(0,1,0).applyQuaternion(E.quaternion).multiplyScalar(se.scale.x).add(de).project(E);const pr=Math.abs((-l.forward.y*.5+.5)*v.height-en),Rn=Math.max(mr,pr)*2,tn=Math.min(Math.min(v.width,v.height)*.52,Math.max(200,Rn*1.48));$.style.opacity="1",$.style.width=`${tn.toFixed(1)}px`,$.style.height=`${tn.toFixed(1)}px`,$.style.transform=`translate(${(tt-tn/2).toFixed(1)}px, ${(en-tn/2).toFixed(1)}px)`}else $.style.opacity="0";se.visible=y>.001;const _e=fe.morph;fe.morph=Re(fe.morph,P.morph,7);const He=P.step==="shape"&&Z>0?(fe.morph-_e)/Z:0,Be=P.step==="rhythm"&&Z>0?(t.side.m-pe.current)/Z:0;pe.current=t.side.m,Me.uShapePush.value=Re(Me.uShapePush.value,rn.clamp(He*1.8+Be*.08,-1,1),4),Me.uShapeRay.value.copy(de).sub(E.position).normalize(),fe.frost=Re(fe.frost,P.frost,7);const Le=I.current===null&&ce.current===null?xc*we(Math.min(1,fe.frost/an),yc,1):0;xe.material.uniforms.uArrivalBlur.value=y>.001?Math.max(28*_,$e.blur,Le):0;const Gt=Math.max(fe.frost,_);(Te.current!==x||Math.abs(fe.morph-Ut.current)>.0015)&&On(fe.morph,re,!1);const Mt=1-we(-de.y,-.2,.3),{roomAbove:ct,roomBelow:yt,roomAir:zt}=l;ct.copy(Kc).lerp(Qc,fe.wash).lerp(ao,Mt),yt.copy(Zc).lerp(Jc,fe.wash).lerp(eu,Mt);const Ft=Me.uTintAmount.value*.06;ct.lerp(Me.uTint.value,Ft),yt.lerp(Me.uTint.value,Ft),l.v.copy(de).sub(E.position).normalize(),zt.copy(yt).lerp(ct,we(l.v.y,-.8,.7)).multiplyScalar(1-Me.uDescentShade.value).lerp(ct,1-_);const Qt=E,mn=se.scale.x/(Math.max(.1,Qt.position.distanceTo(se.position))*Ln(Qt)),pn=Math.min(1.5,Math.max(.15,mn/Fc));qe.bend=Ct.bend*pn,qe.glassSoft=Ct.glassSoft*pn,hr(Gt,ct,yt,zt,_),Dt.current=Oi(Math.min(1,fe.frost/an)*wc),pt.uReveal.value=y,at.uReveal.value=y,at.uTime.value=k,Rt.current&&(Rt.current.visible=Gt*(qe.hazeMist+qe.hazeGlow)>.002);const Un=ce.current===null?0:we((k-ce.current)/Qe,.6,1),Jt=Math.sin(k*.6)*(.05-.02*Un);se.position.set(de.x,de.y+Jt,de.z),St.current.copy(se.position);const fr=I.current===null&&ce.current===null&&!P.release;fe.recede=Re(fe.recede,fr?Math.min(1,fe.frost/an):0,3),fe.recede>1e-4&&(l.v.copy(se.position).sub(E.position),se.position.addScaledVector(l.v,Sc*we(fe.recede,0,1))),se.traverse(tt=>{var en;tt instanceof bn&&tt.layers.isEnabled(qt)&&((en=tt.userData).normalOrder??(en.normalOrder=tt.renderOrder),tt.renderOrder=P.step==="distance"?100-Sn*2+(tt===rt.current?-.1:0):tt.userData.normalOrder)});const Bn=I.current===null?0:$n(k-I.current,0,Et);if(se.scale.setScalar(.9*(1+U.grow*Bn)),ke.current)se.rotation.y+=Z*.08;else{const tt=_r+Math.round((se.rotation.y-_r)/(Math.PI*2))*Math.PI*2;se.rotation.y=Re(se.rotation.y,tt,2.2)}se.updateMatrixWorld(),be.uMemoryPosition.value.copy(se.position),be.uMemoryRadius.value=x.radius*se.scale.x}if(P.wrap&&I.current===null&&Fe&&se&&ie.uPhoto.value&&(I.current=k,dr(Fe,ie.uPhoto.value,ie.uSize.value)),I.current!==null){const y=k-I.current-Et*.5;Eu(pt,we(y,U.overlayIn,Math.max(U.overlayIn+.1,U.overlayOut)))}if(I.current!==null&&!ae.current){const y=k-I.current-Et*.5;if(dt){const _=gt;_.uClock.value=y,pc(_,hn,U,z.getPixelRatio(),Fe?Fe.position:null),se&&(_.uForm.value.copy(se.matrixWorld),_.uFormAt.value.copy(se.position))}k-I.current>=Pe&&(ae.current=!0,q())}else se&&dt&&(gt.uForm.value.copy(se.matrixWorld),gt.uFormAt.value.copy(se.position),I.current!==null&&(gt.uClock.value=k-I.current-Et*.5));P.rise&&ce.current===null&&ae.current&&(ce.current=k),ce.current!==null&&!Oe.current&&se&&se.position.y>-.05&&(Oe.current=!0,et(se.position.x,se.position.z,k,1.5),et(se.position.x+.5,se.position.z+.3,k+.25,.5),et(se.position.x-.4,se.position.z-.3,k+.4,.4));const kn=d.current;kn&&se&&(l.v.copy(se.position).add(l.forward.set(0,-.78*se.scale.x-.25,0)).project(E),kn.style.transform=`translate(-50%, 0) translate(${((l.v.x*.5+.5)*v.width).toFixed(1)}px, ${((-l.v.y*.5+.5)*v.height).toFixed(1)}px)`);const Ce=m.current,Nt=Ie.current;if(Ce&&(Nt!=null&&Nt.visible)){Nt.updateMatrixWorld();let y=1/0,_=-1/0,$=1/0,_e=-1/0;for(const[ct,yt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){l.v.set(ct*yn*.5,yt*Fn*.5,0).applyMatrix4(Nt.matrixWorld).project(E);const zt=(l.v.x*.5+.5)*v.width,Ft=(-l.v.y*.5+.5)*v.height;y=Math.min(y,zt),_=Math.max(_,zt),$=Math.min($,Ft),_e=Math.max(_e,Ft)}const He=28,Be=v.width/v.height>=.8;Ce.style.maxWidth=Be?"min(20em, 40vw)":"min(20em, calc(100vw - 48px))";const Le=Ce.offsetWidth,Gt=((Tn=document.querySelector("[data-covers-right]"))==null?void 0:Tn.getBoundingClientRect().left)??v.width,Mt=_+He+Le<=Math.min(v.width,Gt)-24;if(Be){const ct=Mt?_+He:Math.max(24,y-He-Le);Ce.style.transform=`translate(${ct.toFixed(1)}px, ${(($+_e)/2).toFixed(1)}px) translateY(-50%)`,Ce.style.textAlign=Mt?"left":"right"}else{const ct=Math.min(v.width-24-Le,Math.max(24,(y+_)/2-Le/2));Ce.style.transform=`translate(${ct.toFixed(1)}px, ${(_e+He).toFixed(1)}px)`,Ce.style.textAlign="center"}}}),r.jsxs(r.Fragment,{children:[e&&r.jsx(Ai,{...e,sharedWaves:We}),r.jsxs("mesh",{frustumCulled:!1,renderOrder:-10,children:[r.jsx("planeGeometry",{args:[2,2]}),r.jsx("shaderMaterial",{name:"volume",transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:Gc,fragmentShader:$c,uniforms:Yt})]}),r.jsxs("mesh",{rotation:[-Math.PI/2,0,0],position:[0,0,-900],renderOrder:0,children:[r.jsx("planeGeometry",{args:[2e3,2e3]}),r.jsx("shaderMaterial",{name:"surface",transparent:!0,depthTest:!1,depthWrite:!1,side:tr,vertexShader:Bc,fragmentShader:Wc,uniforms:En})]}),r.jsxs("mesh",{ref:Ie,renderOrder:2,frustumCulled:!1,children:[r.jsx("planeGeometry",{args:[1,1,64,48]}),r.jsx("shaderMaterial",{name:"film",transparent:!0,depthTest:!1,depthWrite:!1,side:tr,vertexShader:Vc,fragmentShader:qc,uniforms:ie})]}),r.jsx("points",{geometry:An,renderOrder:3,frustumCulled:!1,children:r.jsx("shaderMaterial",{name:"motes",transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:Xc,fragmentShader:Yc,uniforms:ur})}),r.jsxs("group",{ref:L,visible:!1,rotation:[0,_r,0],children:[r.jsx("mesh",{ref:rt,geometry:me.geometry,renderOrder:4,frustumCulled:!1,layers:qt,children:r.jsx("shaderMaterial",{name:"glass-back",transparent:!0,depthWrite:!1,side:Oa,vertexShader:rr,fragmentShader:fa,uniforms:at})}),r.jsx("mesh",{geometry:ge.sheet.geometry,renderOrder:5,frustumCulled:!1,children:r.jsx("shaderMaterial",{name:"sheet",transparent:!0,depthWrite:!1,side:tr,vertexShader:La,fragmentShader:ru,uniforms:pt})}),r.jsx("mesh",{geometry:me.geometry,renderOrder:6,frustumCulled:!1,layers:qt,children:r.jsx("shaderMaterial",{name:"glass-front",transparent:!0,depthWrite:!1,side:Na,vertexShader:rr,fragmentShader:fa,uniforms:at})}),r.jsx("group",{ref:Rt,visible:!1,children:r.jsx(ti,{geometry:me.geometry,uniforms:at,layer:qt,renderOrder:7,on:!0})})]}),r.jsx(il,{stage:n,anchor:St,depth:Dt,shift:ot,sceneTexture:Ge.target.texture,edgePrint:ie.uEdgePrint.value}),dt&&st&&r.jsx("points",{ref:Ze,geometry:st,material:hn,renderOrder:6,frustumCulled:!1})]})}const jn=bt,ss=Is.secondary,lu=.01,je={right:28,bottom:28,width:160,height:120},ma=je.height,cu=1.25,uu=900,hu=2e3,Jn=2900,pa=10,du=10,fu=.75,mu=.55,pu=2e3,gu=28,vu=3,ga="box-shadow 720ms cubic-bezier(0.22, 0.8, 0.28, 1)",Fr="scale 160ms cubic-bezier(0.23, 1, 0.32, 1)",va=e=>e?`0 0 0 ${vu}px rgba(255, 255, 255, 0.95)`:"0 0 0 0 rgba(255, 255, 255, 0)",is=900,xu=1600,yu=1e3;function wu({lines:e,chromeEnd:n,style:t}){const[f]=o.useState(()=>performance.now()),[s,a]=o.useState(null);return o.useEffect(()=>{if(n===null||s!==null)return;const i=Math.max(n,f+Nr);a(Math.max(0,i-performance.now())+yu)},[n,s,f]),r.jsx("p",{style:{...t,display:"flow-root"},children:r.jsx(Vi,{lines:e,ink:ss,name:"stepInstructionInk",play:s!==null,delayMs:s??0})})}const Cr=e=>`opacity ${e?is:700}ms ease`;function xa({shown:e}){return r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:bt,strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",opacity:e?.7:0,transition:"opacity 700ms ease",pointerEvents:"none"},children:[r.jsx("path",{d:"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.25-3.15a.5.5 0 0 1 .75.43v8.44a.5.5 0 0 1-.75.43L16 13.5"}),r.jsx("path",{d:"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}),r.jsx("path",{d:"M2 2l20 20"})]})}const wn=Xe.rowHeight,bu=e=>Math.min(wn/Qo[e].h,wn/Qo[e].w),nr={shape:{mark:"形",name:"shape",spoken:e=>e.stepShape,lines:e=>[e.shapeLine1,e.shapeLine2]},rhythm:{mark:"律",name:"rhythm",spoken:e=>e.stepRhythm,lines:e=>[e.rhythmLine1,e.rhythmLine2]},distance:{mark:"間",name:"distance",spoken:e=>e.stepDistance,lines:e=>[e.distanceLine1,e.distanceLine2]},color:{mark:"染",name:"color",spoken:e=>e.stepColor,lines:e=>[e.colorLine1,e.colorLine2]}},ya=(e,n,t)=>e==="shape"&&n.trim()===to?[t.shapeLine1Sample,t.shapeLine2]:nr[e].lines(t),Su=(e,n)=>e.join(n==="zh"?"":" ");function Mu(e){return Vt((e-.15)/(.55-.15))}function Vt(e){return Math.min(1,Math.max(0,e))}function wa(e,n,t){return Vt((e-n)/(t-n))}const jr=new hi;function Eu(e,n){if(Qa){e.uDevelop.value=1.45;return}e.uDevelop.value=Math.min(1,Math.max(0,n))*1.45}const ls=[{group:"framing",knobs:[{key:"cameraY",label:"camera height",min:-5,max:0,step:.05},{key:"cameraZ",label:"camera distance",min:3,max:14,step:.05},{key:"lookY",label:"look height",min:-4,max:1.5,step:.05},{key:"lookZ",label:"look depth",min:-3,max:4,step:.05},{key:"formY",label:"form height",min:-5,max:-1,step:.05},{key:"formZ",label:"form depth (film at 2)",min:-2,max:4,step:.05},{key:"orbitYaw",label:"view turned (°)",min:-180,max:180,step:1},{key:"orbitPitch",label:"view raised (°)",min:-80,max:80,step:1},{key:"riseSurfaceAt",label:"rise: reaches the surface at (of rise)",min:.1,max:.9,step:.01},{key:"riseBob",label:"rise: comes up past its seat by",min:0,max:.6,step:.01},{key:"riseViewUntil",label:"rise: follows the form until (of rise)",min:0,max:1,step:.01},{key:"riseViewBack",label:"rise: at the pond view by",min:.05,max:1,step:.01},{key:"riseAbove",label:"rise: eye lifts by",min:-1,max:2,step:.05},{key:"grow",label:"form grows by",min:0,max:1,step:.01}]},{group:"timing",knobs:[...dt?[{key:"releaseS",label:"cloud releases over (on again)",min:.3,max:6,step:.1},{key:"fallS",label:"cloud has fallen by",min:3,max:16,step:.1}]:[]]},{group:"print",knobs:[{key:"overlayIn",label:"print develops from",min:0,max:10,step:.1},{key:"overlayOut",label:"print developed by",min:.5,max:14,step:.1}]},...dt?ic:[]];function Au({tune:e,onChange:n,focus:t}){const[f,s]=o.useState(!0),[a,i]=o.useState(!1),h=o.useRef({});o.useEffect(()=>{if(!t)return;f||s(!0);const d=window.requestAnimationFrame(()=>{var m;return(m=h.current[t])==null?void 0:m.scrollIntoView({behavior:"smooth",block:"start"})});return()=>window.cancelAnimationFrame(d)},[t,f]);const g=async()=>{const d=Object.keys(kt).map(m=>`  ${m}: ${Number(e[m].toFixed(3))},`);try{await navigator.clipboard.writeText(`{
${d.join(`
`)}
}`),i(!0),window.setTimeout(()=>i(!1),1600)}catch{}};return r.jsxs(r.Fragment,{children:[r.jsx(It,{label:f?"hide knobs":"knobs",onClick:()=>s(d=>!d),style:{position:"fixed",right:28,top:22,zIndex:40,fontSize:on}}),f&&r.jsxs("aside",{"aria-label":"wrap knobs","data-covers-right":!0,style:{position:"fixed",top:0,right:0,bottom:0,width:250,padding:"56px 24px 28px 22px",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:8,zIndex:35,overflowY:"auto",borderLeft:"1px solid rgba(123, 123, 135, 0.14)",background:"rgba(236, 237, 236, 0.55)",backdropFilter:"blur(6px)"},children:[ls.filter(d=>d.knobs.length>0).map(({group:d,knobs:m})=>r.jsxs("section",{ref:p=>{h.current[d]=p},style:{display:"flex",flexDirection:"column",gap:6,marginTop:8,scrollMarginTop:56},children:[r.jsx("p",{style:{...Or,margin:"0 0 2px",color:bt,textDecoration:t===d?"underline":"none",textUnderlineOffset:4},children:d}),m.map(({key:p,label:S,min:j,max:C,step:V})=>r.jsxs("label",{style:{display:"block"},children:[r.jsxs("span",{style:{display:"flex",justifyContent:"space-between",fontFamily:Yr,fontSize:on,color:bt},children:[r.jsx("span",{children:S}),r.jsx("span",{style:{opacity:.6,fontVariantNumeric:"tabular-nums"},children:e[p].toFixed(V<.01?3:2)})]}),r.jsx("input",{type:"range",className:"wrap-range",min:j,max:C,step:V,value:e[p],onChange:q=>n({...e,[p]:Number(q.target.value)})})]},p))]},d)),r.jsxs("div",{style:{display:"flex",gap:18,marginTop:14},children:[r.jsx(It,{label:"reset",onClick:()=>n(kt),style:{fontSize:on}}),r.jsx(It,{label:a?"copied":"copy values",onClick:()=>void g(),style:{fontSize:on}})]}),r.jsx(It,{label:dt?"without the point cloud":"with the point cloud",onClick:Nc,style:{fontSize:on,marginTop:6,alignSelf:"flex-start",opacity:.7}})]})]})}const ku=new Map(ls.flatMap(e=>e.knobs.map(n=>[n.key,n])));function Ir(e,n){const t={...e};for(const f of Object.keys(n)){const s=ku.get(f),a=n[f];t[f]=s?Math.round(Math.min(s.max,Math.max(s.min,a))/s.step)*s.step:a}return t}function Tu(e){const n=Et*.5,t=Za(e),f=dt?(i,h)=>({fallS:h-n}):void 0,s=dt?cc(e,n):[],a=t+Qe*e.riseViewUntil;return[{track:"camera",label:"draw back · form grows",from:0,to:Et,group:"framing"},...dt?[{track:"camera",label:"held for the cloud",from:Et,to:t,group:"framing",setTo:f}]:[],{track:"camera",label:"follows the form",from:t,to:a,group:"framing",setTo:(i,h)=>({riseViewUntil:(h-t)/Qe})},{track:"camera",label:"to the pond view",from:a,to:t+Qe*e.riseViewBack,group:"framing",setFrom:(i,h)=>({riseViewUntil:(h-t)/Qe}),setTo:(i,h)=>({riseViewBack:(h-t)/Qe})},...s,{track:"print",label:"print develops",from:n+e.overlayIn,to:n+Math.max(e.overlayIn+.1,e.overlayOut),group:"print",setFrom:(i,h)=>({overlayIn:h-n}),setTo:(i,h)=>({overlayOut:h-n})},{track:"rise",label:"rises · slows",from:t,to:t+Qe*e.riseSurfaceAt,group:"framing",setFrom:f,setTo:(i,h)=>({riseSurfaceAt:(h-t)/Qe})},{track:"rise",label:"surfaces · settles · named",from:t+Qe*e.riseSurfaceAt,to:t+Qe,group:"framing",setFrom:(i,h)=>({riseSurfaceAt:(h-t)/Qe})}]}const Ru=["camera",...dt?lc:[],"print","rise"],Dr={fontFamily:Yr,fontSize:11,fontWeight:300,letterSpacing:"0.1px",color:bt},_u="rgba(85, 85, 95, 0.32)";function Pu({transport:e,tune:n,onChange:t,onFocus:f}){const[,s]=o.useState(0),[a,i]=o.useState(!0),h=o.useRef(null),g=o.useRef(null);o.useEffect(()=>{const w=window.setInterval(()=>s(u=>u+1),80);return()=>window.clearInterval(w)},[]);const d=e.current;if(!d.active)return null;const m=Tu(n),p=Ru.filter(w=>m.some(u=>u.track===w)),S=m.filter(w=>d.shot>=w.from&&d.shot<w.to).map(w=>w.label),j=d.length,C=w=>`${(Math.min(j,Math.max(0,w))/j*100).toFixed(2)}%`,V=w=>{d.seek=w,s(u=>u+1)},q=w=>{var A;const u=(A=h.current)==null?void 0:A.getBoundingClientRect();return u?(w-u.left)/u.width*j:0},b=w=>{var A;const u=(A=h.current)==null?void 0:A.getBoundingClientRect();return u?w/u.width*j:0},T=(w,u)=>{var A;if(w.button===0){w.stopPropagation(),g.current=u;try{(A=h.current)==null||A.setPointerCapture(w.pointerId)}catch{}u.kind==="seek"&&V(q(w.clientX))}},te=w=>{const u=g.current;if(!u)return;if(u.kind==="seek"){V(q(w.clientX));return}const A=b(w.clientX-u.x0);if(u.kind==="edge"){const D=(u.edge==="from"?u.block.from:u.block.to)+A,Y=u.edge==="from"?u.block.setFrom:u.block.setTo;if(!Y)return;t(Ir(u.base,Y(u.base,D))),d.paused&&V(D);return}if(!(Math.abs(w.clientX-u.x0)<3&&!u.moved)&&(u.moved=!0,u.block.setFrom&&u.block.setTo)){const D=Ir(u.base,u.block.setFrom(u.base,u.block.from+A));t(Ir(D,u.block.setTo(D,u.block.to+A))),d.paused&&V(u.block.from+A)}},E=()=>{const w=g.current;g.current=null,(w==null?void 0:w.kind)==="body"&&!w.moved&&(V(w.block.from),f(w.block.group))},v=(w,u,A)=>r.jsx("button",{type:"button",title:u,"aria-label":u,onClick:A,style:{...Dr,border:"none",background:"transparent",padding:"2px 5px",cursor:"pointer"},children:w}),z=Array.from({length:Math.floor(j)+1},(w,u)=>u),Q=22,ne=(w,u)=>r.jsx("span",{role:"presentation",title:u==="from"?"drag to move the start":"drag to move the end",onPointerDown:A=>T(A,{kind:"edge",block:w,edge:u,x0:A.clientX,base:n}),style:{position:"absolute",top:-2,bottom:-2,[u==="from"?"left":"right"]:-4,width:8,cursor:"ew-resize"}});return r.jsxs("div",{role:"group","aria-label":"timeline",style:{...Dr,position:"fixed",left:28,right:290,bottom:22,zIndex:36,padding:"6px 12px 8px",boxSizing:"border-box",background:"rgba(236, 237, 236, 0.58)",backdropFilter:"blur(6px)",borderRadius:8,border:"1px solid rgba(123, 123, 135, 0.12)"},children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,marginBottom:a?8:0},children:[v("‹‹","back one second",()=>V(d.shot-1)),v("‹","back a tenth",()=>V(d.shot-.1)),v(d.paused?"play":"pause",d.paused?"play":"pause",()=>{d.paused=!d.paused,s(w=>w+1)}),v("›","forward a tenth",()=>V(d.shot+.1)),v("››","forward one second",()=>V(d.shot+1)),r.jsxs("span",{style:{fontVariantNumeric:"tabular-nums",minWidth:"4.2em",marginLeft:8},children:[d.shot.toFixed(2)," s"]}),r.jsx("span",{style:{flex:1,opacity:.6,marginLeft:10,overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"},children:S.join(" · ")}),r.jsxs("label",{style:{...Dr,display:"flex",alignItems:"center",gap:8},children:[r.jsxs("span",{style:{fontVariantNumeric:"tabular-nums",opacity:.7},children:["×",d.speed.toFixed(2)]}),r.jsx("input",{type:"range",className:"wrap-range","aria-label":"speed",min:.05,max:2,step:.05,value:d.speed,onChange:w=>{d.speed=Number(w.target.value),s(u=>u+1)},style:{width:80}})]}),v(a?"fold":"phases",a?"hide the phases":"show the phases",()=>i(w=>!w))]}),a&&r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"52px 1fr",columnGap:12},children:[r.jsx("div",{children:p.map(w=>r.jsx("div",{style:{height:Q,lineHeight:`${Q}px`,opacity:.6},children:w},w))}),r.jsxs("div",{ref:h,style:{position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none"},onPointerDown:w=>T(w,{kind:"seek"}),onPointerMove:te,onPointerUp:E,onPointerCancel:E,children:[p.map(w=>r.jsx("div",{style:{position:"relative",height:Q,borderBottom:"1px solid rgba(123, 123, 135, 0.1)"},children:m.filter(u=>u.track===w).map(u=>{const A=d.shot>=u.from&&d.shot<u.to,D=!!(u.setFrom&&u.setTo);return r.jsxs("div",{role:"button",tabIndex:0,"aria-label":`${u.label}, ${u.from.toFixed(1)} to ${u.to.toFixed(1)} seconds`,title:`${u.label} · ${u.from.toFixed(1)}–${u.to.toFixed(1)} s`,onPointerDown:Y=>T(Y,{kind:"body",block:u,x0:Y.clientX,base:n,moved:!1}),onKeyDown:Y=>{(Y.key==="Enter"||Y.key===" ")&&(Y.preventDefault(),V(u.from),f(u.group))},style:{position:"absolute",top:4,bottom:4,left:C(u.from),width:`calc(${C(u.to)} - ${C(u.from)})`,boxSizing:"border-box",border:`1px solid ${_u}`,borderRadius:2,padding:"0 6px",overflow:"visible",whiteSpace:"nowrap",cursor:D?"grab":"pointer",lineHeight:`${Q-10}px`,background:A?"rgba(85, 85, 95, 0.08)":"transparent",opacity:A?1:.72},children:[r.jsx("span",{style:{display:"block",overflow:"hidden",textOverflow:"ellipsis"},children:u.label}),u.setFrom&&ne(u,"from"),u.setTo&&ne(u,"to")]},u.label)})},w)),r.jsx("div",{style:{position:"relative",height:14},children:z.map(w=>r.jsx("span",{style:{position:"absolute",left:C(w),transform:"translateX(-50%)",top:2,opacity:.5,fontVariantNumeric:"tabular-nums"},children:w},w))}),r.jsx("div",{"aria-hidden":!0,style:{position:"absolute",top:0,bottom:14,left:C(d.shot),width:1,background:"rgba(85, 85, 95, 0.7)",pointerEvents:"none"}})]})]})]})}function Fu({lab:e,onAgain:n,tune:t,transport:f,pondEntry:s}){var ho,fo,mo,po,go,vo,xo,yo,wo,bo,So;const a=cr(),i=ba(),h=Ta(),g=gi().sky,d=h?{width:"100%"}:void 0,m=Ma(),p=Sa(),S=e?null:Ss(p.pathname),[j]=o.useState(()=>{var c;return S||((c=p.state)==null?void 0:c.resumeStep)==="color"?p.state??{}:null}),C=j?"color":Zn,V=o.useMemo(()=>j?Ms(j):null,[j]),q=(ho=p.state)==null?void 0:ho.fixedShape,b=o.useMemo(()=>q&&Es(q.form)&&typeof q.morph=="number"?{form:q.form,morph:Vt(q.morph)}:null,[q]),T=!e&&p.pathname===er,te=!e&&p.pathname===Lr,E=!e&&!T&&!te&&!As(p.pathname),v=E||T||te,[z]=o.useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches),Q=typeof((fo=p.state)==null?void 0:fo.transcript)=="string"?p.state.transcript.trim():"",ne=!e&&typeof((mo=p.state)==null?void 0:mo.transcriptionId)=="string"?p.state.transcriptionId:"",[w]=o.useState(()=>crypto.randomUUID()),u=typeof((po=p.state)==null?void 0:po.memoryId)=="string"?p.state.memoryId:w,[A,D]=o.useState(null),Y=o.useRef(ne);Y.current=ne,o.useEffect(()=>{if(v||!ne||Q||(A==null?void 0:A.id)===ne)return;const c=Ba(ne);if(!c){D({id:ne,transcript:"",error:null,lost:!0});return}let F=!0;const O=oe=>{var nt;if(!F||Y.current!==ne)return;const Se=((nt=oe.transcript)==null?void 0:nt.trim())??"";Se?(D({id:ne,transcript:Se,error:null}),m(p.pathname+p.search,{replace:!0,state:{...p.state,memoryId:u,transcript:Se}})):D({id:ne,transcript:"",error:oe.error})};return c.result?O(c.result):c.promise.then(O),()=>{F=!1}},[v,ne,Q,A==null?void 0:A.id,u,m,p.pathname,p.search,p.state]);const J=(A==null?void 0:A.id)===ne?A:null,ye=!!ne&&!Q&&!J,he=J&&!J.transcript?J.lost?a.transcriptLost:i==="en"&&J.error?J.error:a.transcriptFailed:null,H=Q||(J==null?void 0:J.transcript)||(ne?"":to),B=Array.isArray((go=p.state)==null?void 0:go.highlightedWords)?p.state.highlightedWords.filter(c=>typeof c=="string"):[],K=Array.isArray((vo=p.state)==null?void 0:vo.highlightedWordIndices)?p.state.highlightedWordIndices.filter(c=>typeof c=="number"):[],ee=o.useMemo(()=>{var c,F;return gr((c=p.state)==null?void 0:c.memoryAssignment,H)&&p.state.memoryAssignment.source!=="fallback"?p.state.memoryAssignment:zi(H)??(gr((F=p.state)==null?void 0:F.memoryAssignment,H)?p.state.memoryAssignment:null)},[(xo=p.state)==null?void 0:xo.memoryAssignment,H]),[X,G]=o.useState(()=>gr(j==null?void 0:j.assignment,H)?j.assignment:ee??vr(null,u,"fallback",void 0,H)),[le,I]=o.useState(!v&&!ee&&!b&&!!H.trim()),[ae,ce]=o.useState(null),ke=o.useRef(C!==null);o.useEffect(()=>{if(v||ye){I(ye&&!v);return}if(!H.trim()||ke.current){I(!1);return}if(ee){G(ee),I(!1),ce(null);return}if(b){I(!1),ce(null);return}I(!0),ce(null),G(vr(null,u,"fallback",void 0,H));const c=new AbortController;return Hi(H,c.signal).then(F=>{c.signal.aborted||ke.current||(G(vr(F.assessment,u,"api",F.model,H)),ce(F.error),I(!1))}),()=>c.abort()},[v,ye,H,u,ee,b]);const[Ke,Tt]=o.useState(null),Je=V??(b==null?void 0:b.form)??X.form,Oe=o.useMemo(()=>Ke===null?Je:fl(Je,Ke),[Je,Ke]),Ie=Oe.side.m,De=o.useRef(Ie);De.current=Ie;const L=o.useRef({photoReady:!v,view:S?"underwater":null,surfaceLight:0,voicePulses:[],foregroundBounds:null,request:null,holding:!1,step:null,morph:j?Vt(((yo=j.shape)==null?void 0:yo.evolve)??.5):Zn?Hc:(b==null?void 0:b.morph)??0,frost:j?1-Vt(((wo=j.look)==null?void 0:wo.vividness)??1):Zn?Uc:0,oklch:((bo=j==null?void 0:j.look)==null?void 0:bo.oklch)??ks,hands:[],wrap:!1,rise:!1,release:!1,ascend:!1});L.current.photoReady=!v;const rt=o.useRef(null),Rt=o.useRef(null),Ze=o.useRef(null),Ve=o.useRef(null),St=o.useRef(null),Dt=o.useRef(null),ot=o.useRef(null),Ut=o.useRef(null),Xt=o.useRef(null),ft=o.useRef(null),[l,R]=o.useState(j?"color":Zn==="wrap"?"wrapping":"choose"),x=S??l,[me,Te]=o.useState(null),[pe,Ne]=o.useState(((So=j==null?void 0:j.look)==null?void 0:So.photoUrl)??null),[ge,_t]=o.useState(L.current.morph),[Bt,On]=o.useState(L.current.frost),We=Math.min(1,Bt/an),be=o.useRef(0),mt=o.useRef(null);o.useLayoutEffect(()=>{var F,O;if(e)return;const c=++be.current;if(L.current.request=null,Te(null),!S)L.current.view="choose",mt.current=null,Ne(null),R("choose"),ke.current=!1,St.current&&(St.current.value="");else{L.current.view="underwater";const oe=(O=(F=p.state)==null?void 0:F.look)==null?void 0:O.photoUrl;(oe!==mt.current||!oe)&&(Ne(oe??null),oe?jr.loadAsync(oe).then(Se=>{if(be.current!==c){Se.dispose();return}mt.current=oe,L.current.request={texture:Se,restore:!0}}).catch(()=>{be.current===c&&(L.current.request={texture:sn,restore:!0})}):L.current.request={texture:sn,restore:!0})}return()=>{be.current++}},[e,p.pathname]);const[Me,En]=o.useState(!e||C===null);o.useEffect(()=>{var O;if(!e||C===null)return;let c=!0;const F=j?(O=j.look)==null?void 0:O.photoUrl:zc;if(!F){L.current.request={texture:sn},En(!0);return}return jr.loadAsync(F).then(oe=>{c&&(L.current.request={texture:oe},Ne(F),En(!0))}).catch(()=>{c&&(L.current.request={texture:sn},En(!0))}),()=>{c=!1}},[]);const[Yt,ie]=o.useState(()=>vi(L.current.oklch)),[ur,Ge]=o.useState(!1),[pt,at]=o.useState(0),[qe,Nn]=o.useState(!1),[un,hr]=o.useState(""),[gt,hn]=o.useState(""),st=o.useRef(null),W=x==="shape"||x==="rhythm"||x==="distance"||x==="color"?x:null,Lt=o.useRef(null);o.useLayoutEffect(()=>{const c=Lt.current,F=rt.current;if(W!=="distance"||!c||!F){L.current.foregroundBounds=null;return}let O=!0;const oe=()=>{if(!O)return;const nt=document.createRange();nt.selectNodeContents(c);const Ue=nt.getBoundingClientRect(),$t=F.getBoundingClientRect();L.current.foregroundBounds={left:Ue.left-$t.left,right:Ue.right-$t.left,top:Ue.top-$t.top,bottom:Ue.bottom-$t.top}};oe();const Se=new ResizeObserver(oe);return Se.observe(c),Se.observe(F),window.addEventListener("resize",oe),document.fonts.ready.then(oe),()=>{O=!1,Se.disconnect(),window.removeEventListener("resize",oe)}},[W]);const[Ee,xe]=o.useState(nn?"ask":"manual"),[dr,An]=o.useState(null),et=W!==null,[M,re]=o.useState(!1),N=o.useRef(0),[U,Z]=o.useState(!1),P=Ee==="manual"||Ee==="enabled"||Ee==="resuming";o.useEffect(()=>{if(!et){re(!1),Z(!1);return}if(M||!P)return;let c=requestAnimationFrame(()=>{c=requestAnimationFrame(()=>{N.current=performance.now(),re(!0)})});return()=>cancelAnimationFrame(c)},[et,P,M]),o.useEffect(()=>{if(!et||U)return;const c=window.setTimeout(()=>Z(!0),xu);return()=>window.clearTimeout(c)},[et,U]);const Pe=W!==null&&U&&(Ee==="ask"||Ee==="starting");L.current.step=W;const k=o.useRef(W);k.current=W,o.useEffect(()=>{if(W!=="rhythm")return;const c=dl(L.current.morph);L.current.morph=c,_t(c)},[W]),o.useEffect(()=>{var c;x==="naming"&&((c=Xt.current)==null||c.focus())},[x]);const[Ae,ze]=o.useState(0),de=()=>ze(c=>c+1),vt=o.useRef(xl()),$e=c=>{const F=vt.current.update(c,performance.now(),k.current==="shape"?L.current.morph:k.current==="rhythm"?De.current/ht:Math.min(1,L.current.frost/an));F.apply!==null&&(it(F.apply),k.current==="shape"&&Nn(!0)),F.locked&&de()},it=c=>{const F=Vt(c);if(k.current==="shape")L.current.morph=F,_t(F);else if(k.current==="rhythm"){const O=In(F*ht);De.current=O,Tt(O)}else if(k.current==="distance"){const O=F*an;L.current.frost=O,On(O)}vt.current.sync(F)},lt=o.useRef(Yt),Ot=(c,F)=>{const O={u:Vt(c),v:Vt(F)};lt.current=O,ie(O),L.current.oklch=Oo(O.u,O.v)},Kt=o.useRef(!1),fe=o.useRef({u:.5,v:.5}),Re=o.useRef(null),Wt=o.useRef(0),Pt=o.useRef(null),dn=o.useRef(zo(.015)),Zt=o.useRef(vl()),xt=o.useRef(ml());o.useEffect(()=>{dn.current=zo(.015),Zt.current.reset(),xt.current.reset(),vt.current.reset(),Kt.current=!1,Re.current=null,Wt.current=0,Ge(!1),L.current.hands=[],Pt.current=null},[W]);const zn=nn&&(x==="descending"||W!==null);o.useEffect(()=>{zn&&Ui()},[zn]);const Fe=()=>{xt.current.reset(),Zt.current.reset(),at(0),Pt.current==="camera"&&(Pt.current=null,L.current.hands=[]),Wt.current=0,Re.current=null,vt.current.idle()},ve=Bi({enabled:nn&&W!==null&&(Ee==="starting"||Ee==="resuming"||Ee==="enabled"),prepare:nn&&W!==null&&Ee!=="manual",videoRef:ft,numHands:W==="shape"?2:1,onLandmarks:c=>{if(Ee!=="enabled")return;at(c.length),Pt.current="camera",L.current.hands=c.map(O=>{const oe=br(O);return{x:1-oe.x,y:1-oe.y}});const F=k.current;if(F==="shape"){if(c.length<2)return;const O=Ho(br(c[0]),br(c[1]));dn.current.update(O)&&$e(Mu(O))}else if(F==="rhythm"){const O=c[0];if(!O){xt.current.reset();return}const oe=ft.current,Se=oe!=null&&oe.videoHeight?oe.videoWidth/oe.videoHeight:1,nt=xt.current.update(O,Se,performance.now(),De.current),Ue=xt.current.live(O,Se);$e(vt.current.engaged&&Ue!==null?Ue/ht:(nt!==null?nt:De.current)/ht)}else if(F==="distance"){const O=ft.current,oe=Math.min(1,L.current.frost/an),Se=Zt.current.update(c[0],O!=null&&O.videoHeight?O.videoWidth/O.videoHeight:1,performance.now(),oe);$e(Se!==null?Se:oe)}else if(F==="color"){const O=c[0],oe=1-wa(O[8].x,.12,.88),Se=wa(O[8].y,.16,.84);if(Ho(O[4],O[8],!0)<.052?Wt.current+=1:Wt.current=0,!Kt.current&&Wt.current>=8&&Math.hypot(oe-lt.current.u,Se-lt.current.v)<.05&&(Kt.current=!0,fe.current={...lt.current},Re.current=null,Ge(!0),de()),Kt.current){if(Math.hypot(oe-fe.current.u,Se-fe.current.v)<.1){Re.current=null;return}const Wn=performance.now();if(Re.current===null&&(Re.current=Wn),Wn-Re.current<560)return;Kt.current=!1,Re.current=null,Wt.current=0,Ge(!1)}const Ue=lt.current;Ot(Ue.u+(oe-Ue.u)*.24,Ue.v+(Se-Ue.v)*.24)}},onNoHands:()=>Fe()}),se=Ee==="enabled"||Ee==="resuming",fn=()=>{se?(Fe(),xe("manual")):(An(null),xe("resuming"))};o.useEffect(()=>{ve.isTracking&&xe("enabled")},[ve.isTracking]),o.useEffect(()=>{ve.error&&(An(ve.error),xe("ask"))},[ve.error]);const Hn=W==="shape"?2:1,kn=ve.isTracking&&pt>=Hn,[Ce,Nt]=o.useState(!1),Tn=W==="shape"&&!h&&M&&!Ce&&ve.isTracking,[y,_]=o.useState(!1);o.useEffect(()=>{if(!Tn){_(!1);return}const c=window.setTimeout(()=>_(!0),pu);return()=>window.clearTimeout(c)},[Tn]);const $=W==="shape"&&!qe&&(Ee==="resuming"||Ee==="enabled"&&ve.isTracking),_e=o.useRef(null),He=o.useRef(null),Be=o.useRef(null),[Le,Gt]=o.useState(null),Mt=o.useRef(null);o.useEffect(()=>()=>{Mt.current!==null&&window.clearTimeout(Mt.current)},[]),o.useEffect(()=>{$||Gt(null)},[$]);const ct=()=>{var Mo,Eo,Ao,ko;const c=(Mo=Be.current)==null?void 0:Mo.getBoundingClientRect(),F=(Eo=_e.current)==null?void 0:Eo.getBoundingClientRect(),O=(ko=(Ao=He.current)==null?void 0:Ao.querySelector("span"))==null?void 0:ko.getBoundingClientRect();if(!c||!F||!O||z)return;const oe=F.left+F.width/2-c.left,Se=F.bottom+pa-c.top,nt=O.left-pa-c.left,Ue=O.top+O.height/2-c.top,$t=Math.max(0,Math.min(du,Ue-Se,nt-oe)),Wn=Ue>Se&&nt>oe?`M ${oe.toFixed(1)} ${Se.toFixed(1)} V ${(Ue-$t).toFixed(1)} Q ${oe.toFixed(1)} ${Ue.toFixed(1)} ${(oe+$t).toFixed(1)} ${Ue.toFixed(1)} H ${nt.toFixed(1)}`:`M ${oe.toFixed(1)} ${Se.toFixed(1)} L ${nt.toFixed(1)} ${Ue.toFixed(1)}`;Gt({key:performance.now(),d:Wn}),Mt.current!==null&&window.clearTimeout(Mt.current),Mt.current=window.setTimeout(()=>Gt(null),Jn+50)},yt=M&&!Ce&&!ve.isTracking&&(Ee==="manual"||Ee==="enabled"),zt=o.useRef(0),Ft=o.useRef(!1),Qt=o.useRef(!1);o.useEffect(()=>()=>{cancelAnimationFrame(zt.current),L.current.captureSurface=void 0},[]),o.useEffect(()=>{cancelAnimationFrame(zt.current),L.current.captureSurface=void 0,L.current.surfaceLight=0,L.current.release=!1,L.current.ascend=!1,Ft.current=!1,Nt(!1)},[p.pathname]);const mn=()=>({...p.state,memoryId:u,transcript:H,highlightedWords:B,highlightedWordIndices:K,assignment:X,memoryAssignment:X,form:Oe,morphProgress:L.current.morph,look:{...pe?{photoUrl:pe}:{},oklch:L.current.oklch,vividness:1-L.current.frost},shape:{form:Oe,fluidity:0,evolve:L.current.morph,bumpAmount:0}}),pn=o.useRef({routeStep:S,draftState:mn});pn.current={routeStep:S,draftState:mn},o.useEffect(()=>{const c=()=>{pn.current.routeStep&&window.history.replaceState({...window.history.state,usr:pn.current.draftState()},"")};return window.addEventListener("beforeunload",c),window.addEventListener("pagehide",c),()=>{window.removeEventListener("beforeunload",c),window.removeEventListener("pagehide",c)}},[]);const Un=async()=>{const c=mn();return await m(p.pathname+p.search,{replace:!0,state:c}),c},Jt=async c=>{if(e){c===null&&(L.current.view="surface"),R(c??(pe?"floating":"choose"));return}if(!Qt.current){Qt.current=!0;try{const F=await Un();await m((c===null?Aa:Us[c])+p.search,{state:F})}finally{Qt.current=!1}}},fr=()=>{if(!W||Qt.current)return;cancelAnimationFrame(zt.current),L.current.captureSurface=void 0,L.current.surfaceLight=0,Ft.current=!1,Nt(!1),Jt({shape:null,rhythm:"shape",distance:"rhythm",color:"distance"}[W])},Bn=async()=>{Ft.current||(x==="shape"?await Jt("rhythm"):x==="rhythm"?await Jt("distance"):x==="distance"?await Jt("color"):x==="color"&&(Ft.current=!0,e||await Un(),Nt(!0),L.current.release=!0,L.current.ascend=!0))},tt=()=>{var O,oe;const c=L.current.oklch,F=Math.min(Math.round((c.h%360+360)%360/360*(Vn.length-1)),Vn.length-1);return{memoryId:u,transcript:H,highlightedWords:B,assignment:X,form:Oe,morphProgress:L.current.morph,oklch:c,matColor:Gs(c),matPresetIndex:F,rise:!0,look:{...pe?{photoUrl:pe}:{},oklch:c,vividness:1-L.current.frost},shape:{form:Oe,fluidity:0,evolve:L.current.morph,bumpAmount:0},...typeof((O=p.state)==null?void 0:O.suggestedTitle)=="string"?{suggestedTitle:p.state.suggestedTitle}:{},...typeof((oe=p.state)==null?void 0:oe.suggestedYear)=="string"?{suggestedYear:p.state.suggestedYear}:{}}},en=()=>{if(e){R("naming");return}m(Hs,{state:tt()})},mr=new Date().getFullYear(),pr=gt.length===4&&Number(gt)<=mr,Rn=x==="naming"&&un.trim()!==""&&pr,tn=o.useRef(!1),[so,io]=o.useState(null),lo=()=>{if(!Rn||tn.current)return;const c=L.current.oklch,F=Math.min(Math.round((c.h%360+360)%360/360*(Vn.length-1)),Vn.length-1);if(!Bs({id:u,title:un.trim(),year:gt,transcript:H,highlightedWords:B,assignment:X,shape:{form:Oe,matPresetIndex:F,fluidity:0,evolve:L.current.morph,bumpAmount:0},colorIndex:$s(F),look:{...pe?{photoUrl:pe}:{},oklch:c,vividness:1-L.current.frost},createdAt:new Date().toISOString()})){io("Your browser couldn’t save this memory for the session. Storage may be full or disabled.");return}tn.current=!0,io(null),R("saved")},co=async c=>{if(x!=="choose"||me)return;const F=++be.current;Te(typeof c=="string"?c:c.name);try{const O=typeof c=="string"?c:await Ni(c);if(be.current!==F)return;const oe=await jr.loadAsync(O);if(be.current!==F){oe.dispose();return}mt.current=O,L.current.request={texture:oe},Ne(O)}catch{be.current===F&&Te(null)}},gn=c=>{c&&(le||ye||he)||(c&&(ke.current=!0,I(!1)),L.current.holding=c)},Ht=x==="choose"&&!pe&&!me,uo=!v&&!S&&(x==="choose"||x==="falling"||x==="floating"),us=c=>{var O;if(!W||Pt.current==="camera")return;const F=(O=rt.current)==null?void 0:O.getBoundingClientRect();F&&(Pt.current="pointer",L.current.hands=[{x:(c.clientX-F.left)/F.width,y:1-(c.clientY-F.top)/F.height}])},hs=()=>{Pt.current==="pointer"&&(Pt.current=null,L.current.hands=[])};return r.jsxs("main",{ref:rt,style:{position:"relative",width:"100%",height:"100dvh",overflow:"clip",pointerEvents:Ce?"none":void 0,background:j?Ts:Si(g)},onPointerMove:us,onPointerLeave:hs,children:[r.jsx(xi,{...s,active:E&&((s==null?void 0:s.active)??!0),reducedMotion:z,covered:!E,renderScene:c=>Me?r.jsxs(di,{camera:{fov:48,near:.1,far:2400,position:lr.toArray()},onCreated:({gl:F,scene:O})=>{F.domElement.dataset.pondScene=O.uuid,F.debug.checkShaderErrors=Rs},dpr:[1,ka],gl:{antialias:!0,alpha:!0},style:{position:"absolute",inset:0},children:[r.jsx(yi,{}),r.jsx(iu,{pond:c,stage:L,form:Oe,from:C,tune:t,transport:f,crossingRef:Rt,glowRef:Ze,pickRef:Dt,captionRef:Ve,hintRef:ot,haloRef:Ut,onFallStart:()=>R("falling"),onSettled:()=>R("floating"),onDescend:()=>R("descending"),onUnder:()=>{Jt("shape")},onWrapped:()=>{L.current.rise=!0,R("rising")},onRisen:()=>R("naming"),onAscended:en,onRewound:F=>R(F)})]}):null}),r.jsx("div",{ref:Ze,"aria-hidden":!0,style:{position:"absolute",inset:0,pointerEvents:"none",background:"radial-gradient(ellipse at 48% 24%, #fff9, transparent 58%)"}}),r.jsx("div",{ref:Ut,"aria-hidden":!0,style:{position:"absolute",left:0,top:0,pointerEvents:"none",zIndex:7,opacity:0},children:Ae>0&&r.jsx("span",{className:"nijimu-settle-halo"},Ae)}),r.jsx("div",{ref:Rt,"aria-hidden":!0,style:{position:"absolute",inset:0,pointerEvents:"none",opacity:0,background:"rgba(232, 238, 236, 0.35)"}}),!E&&r.jsx(_s,{layout:"absolute",carousel:e?!1:void 0}),r.jsx(Gl,{open:Pe,busy:Ee==="starting",entrance:"spring",error:dr,onAllow:()=>{An(null),xe("starting")},onManual:()=>xe("manual")}),T&&r.jsxs(r.Fragment,{children:[r.jsx(Gn,{onClick:()=>m(Ps,{state:p.state})}),r.jsx(wi,{reducedMotion:z,onVoicePulse:c=>{L.current.voicePulses.push(c)}})]}),te&&r.jsxs(r.Fragment,{children:[r.jsx(Gn,{onClick:()=>m(er+p.search,{state:p.state})}),r.jsx(Tl,{reducedMotion:z,onTranscribingPulse:c=>{L.current.voicePulses.push(c)}})]}),!v&&r.jsxs(r.Fragment,{children:[e&&r.jsx("p",{style:{...Or,position:"absolute",top:26,left:W?76:28,margin:0,zIndex:20},children:"lab — descent"}),W&&r.jsx(Gn,{onClick:fr}),!e&&(x==="choose"||x==="floating")&&r.jsx(Gn,{onClick:()=>{var c;return m(Lr+p.search,{state:{...mn(),transcript:H,memoryId:u,transcriptReady:!0,...!le&&H?{memoryAssignment:X}:{},...(c=p.state)!=null&&c.focus?{focus:p.state.focus}:{}}})}}),(x==="choose"||x==="floating")&&(e||he||le&&x!=="choose"||ae)&&r.jsxs("div",{style:{...Or,position:"absolute",top:e?52:72,left:28,zIndex:20,maxWidth:280},children:[e&&r.jsx(Fs,{to:"/lab/meaning",state:{transcript:H},style:{color:"inherit"},children:H?a.readThisAgain:a.beginWithRecorded}),he&&r.jsx("p",{role:"alert",children:a.couldntHear(he)}),he&&r.jsx(It,{label:a.recordAgain,onClick:()=>{var c;return m(er,{state:(c=p.state)!=null&&c.shape?{shape:p.state.shape,...p.state.focus?{focus:p.state.focus}:{}}:p.state})}}),le&&x!=="choose"&&r.jsx("p",{role:"status",children:a.findingFormWait}),ae&&r.jsx("p",{children:ae})]}),r.jsx("video",{ref:ft,playsInline:!0,muted:!0,"aria-hidden":!0,style:{position:"absolute",right:je.right,bottom:je.bottom,width:je.width,height:je.height,opacity:0,pointerEvents:"none"}}),!h&&r.jsx(ta,{video:ft,active:!!W&&ve.isTracking,style:{position:"absolute",right:je.right,bottom:je.bottom,width:je.width,height:je.height,borderRadius:10,transform:"scaleX(-1)",zIndex:20,pointerEvents:"none",opacity:W&&ve.isTracking&&!Ce&&M?1:0,transition:"opacity 700ms ease"}}),!h&&nn&&W&&!Pe&&r.jsx("button",{type:"button",onClick:fn,className:"nijimu-press","aria-label":se?a.cameraOff:a.cameraOn,"aria-pressed":se,style:{position:"absolute",right:je.right,bottom:je.bottom,width:je.width,height:je.height,borderRadius:10,zIndex:22,border:"none",padding:0,cursor:"pointer",background:ve.isTracking?"rgba(123, 123, 135, 0)":"rgba(123, 123, 135, 0.1)",boxShadow:va(kn),opacity:Ce||!M?0:1,pointerEvents:Ce?"none":"auto",transition:`opacity 700ms ease, background-color 700ms ease, ${ga}, ${Fr}`},children:r.jsx(xa,{shown:!ve.isTracking})}),r.jsx(bi,{visible:!S&&x==="floating",reducedMotion:z,children:a.vesselHeading}),r.jsxs("div",{"data-descent-photo-controls":!0,hidden:!uo,style:{display:uo?"contents":"none"},children:[r.jsx(Lo,{heading:r.jsx("p",{style:{margin:0,fontFamily:xn,fontSize:_o,lineHeight:1.45,color:jn},children:a.photoHeading}),headingStyle:{opacity:Ht?1:0,transition:"opacity 700ms ease",animation:Ht&&!C?"descentFadeIn 1400ms ease 900ms backwards":"none"}}),r.jsx("button",{ref:Dt,type:"button","aria-label":a.choosePhotoForFilm,onClick:()=>{var c;return(c=St.current)==null?void 0:c.click()},disabled:!Ht,style:{position:"absolute",top:0,left:0,border:"none",padding:0,background:"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:Ht?"pointer":"default",zIndex:10,pointerEvents:Ht?"auto":"none"},children:Ht&&r.jsx("svg",{width:"36",height:"36",viewBox:"0 0 36 36",fill:"none","aria-hidden":!0,style:{opacity:.48,animation:C?void 0:"descentFadeIn 1400ms ease 1100ms backwards"},children:r.jsx("path",{d:"M18 7.3V28.7M7.3 18H28.7",stroke:bt,strokeWidth:"1",strokeLinecap:"round"})})}),r.jsx("input",{ref:St,type:"file",accept:"image/*","aria-label":a.choosePhoto,style:{display:"none"},onChange:c=>{var O;const F=(O=c.target.files)==null?void 0:O[0];c.target.value="",F&&co(F)}}),r.jsxs("div",{role:"listbox","aria-label":a.photoLibrary,style:{position:"absolute",left:0,right:0,bottom:34,display:"flex",justifyContent:"center",alignItems:"center",gap:14,opacity:Ht?1:0,transition:"opacity 500ms ease 150ms",animation:Ht&&!C?"descentFadeIn 1400ms ease 1500ms backwards":"none",pointerEvents:Ht?"auto":"none",zIndex:10},children:[r.jsx("span",{style:{fontFamily:Yr,fontSize:on,color:bt,opacity:.6,marginRight:6},children:a.orOneOfThese}),Xr.map(c=>r.jsx("button",{type:"button",role:"option","aria-selected":pe===c,"aria-label":a.selectPhoto,onClick:()=>void co(c),style:{width:48,height:48,flex:"0 0 48px",padding:0,overflow:"hidden",borderRadius:"50%",border:"1px solid rgba(123, 123, 135, 0.25)",background:"#e7e7e8",boxShadow:"0 6px 18px rgba(40, 36, 48, 0.1)",cursor:"pointer",opacity:.85},children:r.jsx("img",{src:c,alt:"",style:{display:"block",width:"100%",height:"100%",objectFit:"cover"}})},c))]}),x==="floating"&&r.jsx("button",{type:"button","aria-label":a.passThrough,"aria-describedby":"descent-hint",disabled:le,onPointerDown:c=>{c.button===0&&(c.currentTarget.setPointerCapture(c.pointerId),gn(!0))},onPointerUp:()=>gn(!1),onPointerCancel:()=>gn(!1),onLostPointerCapture:()=>gn(!1),onKeyDown:c=>{(c.key===" "||c.key==="Enter")&&!c.repeat&&(c.preventDefault(),gn(!0))},onKeyUp:c=>{(c.key===" "||c.key==="Enter")&&(c.preventDefault(),gn(!1))},onContextMenu:c=>c.preventDefault(),autoFocus:!0,style:{position:"absolute",inset:0,border:"none",outline:"none",background:"transparent",touchAction:"none",cursor:"default",zIndex:5}}),r.jsx("p",{ref:ot,id:"descent-hint","aria-hidden":!0,style:{position:"absolute",left:0,top:0,margin:0,width:"max-content",maxWidth:"min(20em, 40vw)",pointerEvents:"none",zIndex:6,color:bt,fontFamily:xn,fontWeight:400,fontSynthesis:"none",fontSize:_o,lineHeight:1.45,opacity:x==="floating"?1:0,filter:x==="floating"?"none":"blur(6px)",transition:"opacity 720ms ease, filter 720ms ease"},children:le?a.findingForm:a.passThrough})]}),W&&W!=="color"&&r.jsx("div",{role:"slider",tabIndex:0,"aria-label":a.dragAcross(nr[W].spoken(a)),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round((W==="shape"?ge:W==="rhythm"?Ie/ht:We)*100),"aria-valuetext":W==="distance"?a.distanceValue(Math.round(We*100)):void 0,onKeyDown:c=>{const F=W==="shape"?ge:W==="rhythm"?Ie/ht:We,O=c.key==="Home"?0:c.key==="End"?1:c.key==="ArrowRight"||c.key==="ArrowUp"?F+.05:c.key==="ArrowLeft"||c.key==="ArrowDown"?F-.05:null;O!==null&&(c.preventDefault(),it(O))},onPointerDown:c=>{if(c.button===0){try{c.currentTarget.setPointerCapture(c.pointerId)}catch{}st.current={x:c.clientX,from:W==="shape"?ge:W==="rhythm"?Ie/ht:We}}},onPointerMove:c=>{st.current&&it(st.current.from+(c.clientX-st.current.x)/(window.innerWidth*.45))},onPointerUp:()=>{st.current=null},onPointerCancel:()=>{st.current=null},style:{position:"absolute",inset:0,zIndex:5,touchAction:"none",cursor:"ew-resize"}}),W&&W!=="color"&&r.jsxs("div",{"aria-hidden":!yt||void 0,inert:!yt||void 0,style:{position:"absolute",zIndex:10,opacity:yt?1:0,transition:Cr(yt),pointerEvents:yt?void 0:"none",...h?{left:"var(--chrome-inset)",right:"var(--chrome-inset)",bottom:`calc(${Xe.rowBottom} + ${Xe.rowHeight+Xe.sliderGap}px)`}:{top:"78%",left:"50%",transform:"translate(-50%, -50%)"}},children:[W==="shape"&&r.jsx(Mr,{value:ge,onChange:it,from:"circle",to:"flower",label:a.shapeSlider,valueText:a.shapeValue(Math.round(ge*100)),style:d}),W==="rhythm"&&r.jsx(Mr,{value:Ie/ht,onChange:it,from:"petals",to:"bloom",label:a.rhythmSlider,valueText:a.rhythmValue(Math.round(Ie*4)/4),keyStep:1/ht,style:d}),W==="distance"&&r.jsx(Mr,{value:We,onChange:it,from:"circle",to:"haze",label:a.distanceSlider,valueText:a.distanceValue(Math.round(We*100)),style:d})]}),W==="color"&&r.jsxs("div",{style:{opacity:Ce||!M?0:1,transition:"opacity 1400ms ease"},children:[r.jsx("div",{"aria-hidden":!0,style:{position:"absolute",left:0,right:0,bottom:0,height:"30vh",zIndex:9,pointerEvents:"none",background:"linear-gradient(to bottom, rgba(236,237,238,0) 0%, rgba(236,237,238,.55) 45%, rgba(236,237,238,.7) 100%)"}}),r.jsx(sc,{opacity:.85,sample:Oo,u:Yt.u,v:Yt.v,held:ur,onPick:({u:c,v:F})=>Ot(c,F)})]}),W&&r.jsxs(r.Fragment,{children:[r.jsx(Lo,{headingRef:Lt,style:{opacity:Ce||!M?0:1,transition:Cr(M)},headingTop:h?Xe.headingTop:void 0,actionBottom:h?void 0:`${je.bottom}px`,headingStyle:{marginTop:h?0:-28},actionsStyle:h?{pointerEvents:Ce?"none":"auto"}:{pointerEvents:Ce?"none":"auto",alignSelf:"start",height:ma,minHeight:ma,alignItems:"flex-start"},heading:r.jsxs("div",{className:"nijimu-text-in",style:{animation:Ds()},children:[r.jsx("p",{style:{...js,margin:0,color:jn,fontFamily:Cs,lineHeight:1},children:nr[W].mark}),r.jsx("p",{style:{margin:"2px 0 0",fontFamily:xn,fontSize:h?Xe.labelSize:xr.fontSize,lineHeight:1.45,color:jn},children:nr[W].name}),r.jsx(wu,{lines:h?[Su(ya(W,H,a),i)]:ya(W,H,a),chromeEnd:M?N.current+is:null,style:{margin:`${h?Xe.instructionGap:28}px auto 0`,...h?{maxWidth:Xe.instructionWidth}:{marginInline:"calc(50% - 50vw + var(--chrome-inset))"},fontFamily:xn,fontSize:h?Xe.instructionSize:xr.fontSize+2,lineHeight:1.45,color:ss,textWrap:"balance"}})]},W),actions:h?void 0:r.jsx("span",{ref:_e,style:{display:"inline-flex"},children:r.jsx(Wa,{label:a.continue,trailing:"›",variant:W==="color"?"dark":"light",continuePill:!0,looksDisabled:$,onClick:$?ct:Bn})})}),!h&&r.jsx("div",{ref:Be,"aria-hidden":!0,style:{position:"absolute",inset:0,zIndex:22,pointerEvents:"none"},children:Le&&r.jsxs("svg",{width:"100%",height:"100%",style:{position:"absolute",inset:0,overflow:"visible"},children:[r.jsx("style",{children:`
              @keyframes continueGuide {
                0% { stroke-dashoffset: 1; animation-timing-function: cubic-bezier(0.22, 0.8, 0.28, 1); }
                ${(uu/Jn*100).toFixed(2)}% { stroke-dashoffset: 0; }
                ${(hu/Jn*100).toFixed(2)}% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
                100% { stroke-dashoffset: -1; }
              }
            `}),r.jsx("path",{d:Le.d,pathLength:1,fill:"none",stroke:jn,strokeWidth:fu,strokeOpacity:mu,strokeLinecap:"round",strokeLinejoin:"round",style:{strokeDasharray:"1 1",strokeDashoffset:1,animation:`continueGuide ${Jn}ms both`}})]},Le.key)}),!h&&r.jsx("div",{style:{position:"absolute",inset:0,zIndex:21,pointerEvents:"none",filter:"brightness(0.82)",opacity:(W==="distance"||ve.isTracking)&&!Ce&&M?.92:0,transition:"opacity 900ms ease"},children:r.jsx(Jo,{kind:W,active:!1,style:{top:"auto",left:"auto",right:je.right+je.width/2,bottom:je.bottom+je.height+12,transform:`translateX(50%) scale(${cu})`,transformOrigin:"50% 100%",...W==="distance"?{opacity:.92}:{}}})}),!h&&r.jsxs("p",{ref:He,"aria-live":"polite",style:{position:"absolute",margin:0,zIndex:21,pointerEvents:"none",right:je.right+je.width+gu,bottom:je.bottom,display:"flex",alignItems:"flex-end",gap:"0.5em",whiteSpace:"nowrap",fontFamily:xn,fontSize:xr.fontSize+2,lineHeight:1,letterSpacing:Ls,color:jn,opacity:y?1:0,filter:y?"none":"blur(4px)",transition:`opacity ${Nr}ms ease, filter ${Nr}ms ease`},children:[r.jsx("span",{children:a.followTip}),r.jsx("svg",{width:"1.1em",height:"1.1em",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,style:{flex:"none",marginBottom:"-0.12em"},children:r.jsx("path",{d:"M4 12h15M14 7l5 5-5 5"})})]}),h&&r.jsxs("div",{style:{position:"absolute",left:"var(--chrome-inset)",right:"var(--chrome-inset)",bottom:Xe.rowBottom,height:Xe.rowHeight,zIndex:21,pointerEvents:"none",display:"grid",gridTemplateColumns:`${wn}px minmax(0, 1fr) ${wn}px`,alignItems:"center",columnGap:14,opacity:Ce||!M?0:1,transition:Cr(M)},children:[r.jsx("div",{style:{position:"relative",height:wn,width:wn,opacity:.8},children:r.jsx(Jo,{kind:W,active:!1,style:{top:"50%",left:"50%",transform:`translate(-50%, -50%) scale(${bu(W)})`,...W==="distance"?{opacity:.92}:{}}})}),r.jsxs("button",{type:"button",onClick:nn&&!Pe?fn:void 0,"aria-label":se?a.cameraOff:a.cameraOn,"aria-pressed":se,className:"nijimu-press",style:{position:"relative",height:Xe.rowHeight,borderRadius:Xe.rowHeight/2,overflow:"hidden",background:"rgba(123, 123, 135, 0.1)",border:"none",padding:0,width:"100%",boxShadow:va(kn),transition:`${ga}, ${Fr}`,cursor:"pointer",pointerEvents:Ce||!nn?"none":"auto"},children:[r.jsx(xa,{shown:!ve.isTracking}),r.jsx(ta,{video:ft,active:ve.isTracking,style:{position:"absolute",inset:0,width:"100%",height:"100%",transform:"scaleX(-1)",pointerEvents:"none",opacity:ve.isTracking?1:0,transition:"opacity 700ms ease"}})]}),r.jsx("button",{type:"button","aria-label":a.continue,"aria-disabled":$||void 0,onClick:$?void 0:Bn,className:$?"nijimu-press nijimu-continue nijimu-continue-held":"nijimu-press nijimu-continue",style:{width:Xe.rowHeight,height:Xe.rowHeight,borderRadius:"50%",border:"none",padding:0,cursor:$?"default":"pointer",display:"flex",alignItems:"center",justifyContent:"center",opacity:$?.5:1,transition:`opacity 300ms ease, background-color 140ms ease-out, ${Fr}`,pointerEvents:Ce?"none":"auto"},children:r.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:bt,strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})})]})]}),r.jsxs("div",{ref:Ve,style:{position:"absolute",top:0,left:0,zIndex:8,display:"flex",flexDirection:"column",alignItems:"center",opacity:x==="naming"||x==="saved"?1:0,transition:"opacity 900ms ease",pointerEvents:x==="naming"?"auto":"none"},children:[r.jsx("div",{style:{marginBottom:$i},children:x==="saved"?r.jsx("p",{style:Uo,children:un}):r.jsx("input",{ref:Xt,value:un,onChange:c=>hr(c.target.value),placeholder:a.namePlaceholder,"aria-label":a.nameAria,className:"descent-field",style:{...Uo,width:"16em"}})}),x==="saved"?r.jsx("p",{style:Sr,children:gt}):r.jsx("input",{value:gt,onChange:c=>hn(c.target.value.replace(/\D/g,"").slice(0,4)),placeholder:a.yearPlaceholder,inputMode:"numeric",maxLength:4,"aria-label":a.yearAria,className:"descent-field",onKeyDown:c=>{c.key==="Enter"&&lo()},style:{...Sr,width:"6em"}}),so&&r.jsx("p",{role:"alert",style:{...Sr,maxWidth:300},children:so}),r.jsx(It,{label:a.saveMemory,onClick:lo,disabled:!Rn,style:{position:"absolute",top:"100%",marginTop:48,opacity:Rn?1:0,transition:"opacity 400ms ease"}})]}),x==="saved"&&r.jsx(It,{label:a.seeAmongOthers,onClick:()=>m(Os,{replace:!0,state:{galleryOpen:!0,galleryFocusId:u,galleryCarried:!0}}),style:{position:"absolute",left:"50%",bottom:40,transform:"translateX(-50%)",zIndex:20,animation:"descentFadeIn 900ms ease 600ms backwards"}}),r.jsx("style",{children:`
        @keyframes descentFadeIn { from { opacity: 0; filter: blur(4px); } to { opacity: 1; filter: none; } }
        .descent-field { background: transparent; border: none; outline: none; padding: 0; }
        .descent-field::placeholder { color: inherit; opacity: .35; font-style: inherit; }
      `}),e&&x!=="choose"&&r.jsx(It,{label:"again",onClick:()=>{m(p.pathname+p.search,{replace:!0,state:{...p.state,transcript:H,memoryId:crypto.randomUUID(),memoryAssignment:X}}),n()},style:{position:"absolute",left:28,bottom:28,zIndex:20,color:x==="descending"?"#e8eeec":"#7b7b87",transition:"color 600ms ease"}})]}),vc]})}function cs({lab:e,pondEntry:n}){const[t,f]=o.useState(0),[s,a]=o.useState(kt),i=o.useRef(s);i.current=s;const h=o.useRef({paused:!1,speed:Oc,seek:null,shot:0,length:1,active:!1}),[g,d]=o.useState(null);return r.jsxs(r.Fragment,{children:[r.jsx(Fu,{lab:e,pondEntry:n,onAgain:()=>{h.current.active=!1,f(m=>m+1)},tune:i,transport:h},t),e&&r.jsxs(r.Fragment,{children:[r.jsx(Au,{tune:s,onChange:a,focus:g}),r.jsx(Pu,{transport:h,tune:s,onChange:a,onFocus:d}),r.jsx("style",{children:`
          .wrap-range { -webkit-appearance: none; appearance: none; width: 100%; height: 16px; margin: 0; background: transparent; cursor: pointer; display: block; }
          .wrap-range::-webkit-slider-runnable-track { height: 1px; background: rgba(123, 123, 135, 0.4); }
          .wrap-range::-moz-range-track { height: 1px; background: rgba(123, 123, 135, 0.4); }
          .wrap-range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 9px; height: 9px; border-radius: 50%; margin-top: -4px; background: #7b7b87; border: none; }
          .wrap-range::-moz-range-thumb { width: 9px; height: 9px; border-radius: 50%; background: #7b7b87; border: none; }
          .wrap-range:focus-visible { outline: none; }
          .wrap-range:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 3px rgba(123, 123, 135, 0.25); }
        `})]})]})}function Xu(){return r.jsx(cs,{lab:!0})}function Yu(e){return r.jsx(cs,{lab:!1,pondEntry:e})}export{Yu as DescentFlow,Xu as DescentPrototype};
