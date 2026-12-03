var Ln=Object.defineProperty;var Dn=(e,t,n)=>t in e?Ln(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var It=(e,t,n)=>Dn(e,typeof t!="symbol"?t+"":t,n);import{r as o,aj as Ke,d as Rn,b6 as vt,b7 as tn,b8 as kn,b9 as Mn,ba as On,bb as nn,bc as on,bd as an,_ as zn,be as Lt,bf as xt,ay as Fn,j as i,Y as Hn,a8 as Cn,ai as Dt,F as ye,az as $n,aD as Un,J as Qe,X as jn,y as Wn,h as Gn,i as Rt,s as qn,t as kt,v as Kn,A as Bn,c as pt,b as Yn,u as Tt,O as rn,Z as sn,a1 as Vn,aw as Xn,a9 as ln,C as He,ab as Zn,e as Qn,S as yt,R as Jn,l as Mt,I as St,n as eo,Q as Ot,aY as to,bg as no,bh as oo,af as ao,a7 as ro,am as so,bi as io,ae as lo,z as cn,bj as co,V as uo}from"./index-BlnYIBSr.js";import{P as Ge,c as zt,u as ho,b as fo,p as po}from"./transcribe-DR6bu08K.js";import{b as B,r as S,u as je,V as Re,P as mo,c as un,m as go,R as wo,o as vo,D as xo}from"./react-three-fiber.esm-BLZFuKJB.js";import{n as To,o as nt,p as hn,g as yo,v as So,w as _o,q as bo,t as Ft,x as Eo,C as Ht,y as No,z as Ao,c as Po,M as Io,A as Lo}from"./MemoryCarouselPage-kBnWmPoV.js";import{P as Do}from"./PillButton-BXikoTva.js";import{T as Ct}from"./TextButton-Cgh6WfaR.js";import{q as Ro}from"./VesselPreview-CkCeo9k_.js";function ko(e,t){const[n,a]=o.useState(0),s=o.useRef(0),l=o.useRef(!1),h=o.useRef(!1),d=o.useRef(e);d.current=e;const u=o.useCallback(()=>{l.current=!1,cancelAnimationFrame(s.current),a(0)},[]),m=o.useCallback(()=>{h.current=!1,u()},[u]),g=o.useCallback(()=>{if(!t||l.current||h.current)return;l.current=!0;const _=performance.now(),b=Y=>{if(!l.current)return;const te=Math.min(1,(Y-_)/2e3);a(te),te===1?(l.current=!1,h.current=!0,d.current()):s.current=requestAnimationFrame(b)};s.current=requestAnimationFrame(b)},[t]);return o.useEffect(()=>{t||u()},[t,u]),o.useEffect(()=>{const _=()=>{document.hidden&&u()};return window.addEventListener("blur",u),document.addEventListener("visibilitychange",_),()=>{cancelAnimationFrame(s.current),window.removeEventListener("blur",u),document.removeEventListener("visibilitychange",_)}},[u]),{progress:n,start:g,cancel:u,reset:m}}let dn=!1;const Mo=()=>dn,Oo=()=>{dn=!0},Pe=[{text:"When was the last time your heart felt heavy?",x:-2.4,z:-4},{text:"Who made an ordinary day feel different?",x:2.6,z:-7.2},{text:"What is a small moment you wish you could return to?",x:-1.6,z:-10.4}],mt=8.4,ot=e=>Math.max(0,Math.min(1,e));function $t(e){if(e<0)return{index:0,cycle:0,age:e,opacity:0,lift:9,ripple:0};const t=Math.floor(e/mt),n=e%mt,a=ot(Ke(n,.55,1.45));return{index:t%Pe.length,cycle:t,age:n,opacity:ot(a*(1-Ke(n,5.7,7))),lift:(1-a)*9,ripple:ot(Ke(n,0,.1)*(1-Ke(n,6.6,8)))}}const gt=["rose","sand","mist","sky","sage","ocean","slate","purple","night"],Ut=e=>Math.max(0,Math.min(1,e));function zo(e){const t=u=>{const m=parseInt(e.slice(u,u+2),16)/255;return m<=.04045?m/12.92:((m+.055)/1.055)**2.4},n=t(1),a=t(3),s=t(5),l=Math.cbrt(.4122214708*n+.5363325363*a+.0514459929*s),h=Math.cbrt(.2119034982*n+.6806995451*a+.1073969566*s),d=Math.cbrt(.0883024619*n+.2817188376*a+.6299787005*s);return{l:.2104542553*l+.793617785*h-.0040720468*d,a:1.9779984951*l-2.428592205*h+.4505937099*d,b:.0259040371*l+.7827717662*h-.808675766*d}}const Be=gt.map(e=>{const t=Rn.find(h=>h.id===(e==="purple"?"slate":e)),n=zo(t.color),a=e==="purple"?3.6:1.65,s={l:Math.max(.25,n.l-.045),a:n.a*a,b:n.b*a};return{top:{l:Math.min(.9,s.l+.15),a:s.a*.72,b:s.b*.72},bottom:s}}),at=(e,t,n)=>e+(t-e)*n;function fn(e,t){const n=Ut(e)*(Be.length-1),a=Ut(t),s=Math.min(Be.length-2,Math.floor(n)),l=n-s,h=Be[s],d=Be[s+1],u=b=>at(at(h.top[b],d.top[b],l),at(h.bottom[b],d.bottom[b],l),a),m=u("l"),g=u("a"),_=u("b");return{l:m,c:Math.hypot(g,_),h:(Math.atan2(_,g)*180/Math.PI+360)%360}}function rr(e){const t=e.c*Math.cos(e.h*Math.PI/180),n=e.c*Math.sin(e.h*Math.PI/180);let a={u:.5,v:.5},s=1/0;for(let l=0;l<=64;l++)for(let h=0;h<=256;h++){const d=h/256,u=l/64,m=fn(d,u),g=(m.l-e.l)**2+(m.c*Math.cos(m.h*Math.PI/180)-t)**2+(m.c*Math.sin(m.h*Math.PI/180)-n)**2;g<s&&(a={u:d,v:u},s=g)}return a}const Fo=[{stop:"slate",v:1,chroma:1},{stop:"mist",v:0,chroma:1},{stop:"mist",v:1,chroma:1},{stop:"sand",v:1,chroma:1},{stop:"sky",v:1,chroma:1},{stop:"rose",v:1,chroma:1},{stop:"sage",v:1,chroma:1},{stop:"ocean",v:1,chroma:1},{stop:"purple",v:1,chroma:.8},{stop:"night",v:1,chroma:1}];function Ho(e){const t=fn(gt.indexOf(e.stop)/(gt.length-1),e.v);return{...t,c:t.c*e.chroma}}const Le={prompts:{words:!1,ripples:!0},sky:{top:an,middle:on,bottom:nn,middleAt:.42,glow:On,glowAmount:.08,glowX:.5,glowY:.5,glowWidth:.68,glowHeight:.22},light:{shoulder:.85,cap:.975,warm:Mn,warmth:.55,cool:kn,coolness:.35,ringWarm:.4},surface:{paper:tn,shade:.45,clarity:.55,sharpness:.92,natural:vt,naturalAmount:1,hazeFrom:36,hazeRate:.011,sun:.7,sunGlow:1.63,sunSharp:147,pathWidth:8,pathLength:28.5,ribbons:.022,fibres:.006,clouds:.132,grain:0},waves:{swell:1,chop:1,wrinkle:1,wind:1,holdSpeed:.6,holdLength:.34,holdHeight:.032,slowPace:.65,press:.7},rings:{glow:.76,shade:.16,glints:.6,bloom:.5},sphere:{radius:.05,sit:.62,pressed:-.4,glow:.7,halo:.45,haloWidth:3.2,reach:7,pressedGlow:.55,soft:1.6},drops:{show:!1,angle:-18,radius:.085,opacity:.94,length:2.6,shutter:.025,sinkS:1.1},ink:{show:!1,scale:2.5,hang:1.6,lifeS:20,fadeFrom:1.3,fadeTo:2.15,strength:1,grain:2.2,grainPx:.62,clear:.22,bend:2.2,film:1,pale:.4,lighter:.2,quieter:.7},tone:{show:!1,stain:.18,reach:.55,deepUntil:.4,deep:.8,delayS:2.6,crossS:3}};let _t=Le;const jt=new Set,pe=()=>_t,ze=(e,t)=>{const n=e.replace("#",""),a=parseInt(n.length===3?n.split("").map(s=>s+s).join(""):n,16)||0;return t.set((a>>16&255)/255,(a>>8&255)/255,(a&255)/255)},bt={uTuneOn:{value:1},uTuneWave:{value:new S},uTuneHold:{value:new S},uTuneSurf:{value:new S},uTunePaper:{value:new B},uTuneNatural:{value:new B},uTuneHaze:{value:new S},uTuneSun:{value:new S},uTuneLight:{value:new S},uTuneWarm:{value:new B},uTuneCool:{value:new B},uTuneTex:{value:new S},uTuneRing:{value:new S},uTuneInk:{value:new S},uTuneInk2:{value:new S},uTuneInk3:{value:new S},uTuneTone:{value:new S}};function Co(e){const t=bt,{surface:n,waves:a,rings:s,ink:l,tone:h}=e;t.uTuneWave.value.set(a.swell,a.chop,a.wrinkle,a.wind),t.uTuneHold.value.set(a.holdSpeed,a.holdLength,a.holdHeight,a.slowPace),t.uTuneSurf.value.set(n.shade,n.clarity,n.sharpness,n.naturalAmount),ze(n.paper,t.uTunePaper.value),ze(n.natural,t.uTuneNatural.value),t.uTuneHaze.value.set(n.hazeFrom,n.hazeRate,n.sun,n.sunGlow),t.uTuneSun.value.set(Math.max(2,n.sunSharp),Math.max(.2,n.pathWidth),Math.max(1,n.pathLength),e.light.ringWarm),t.uTuneLight.value.set(e.light.shoulder,e.light.cap,e.light.warmth,e.light.coolness),ze(e.light.warm,t.uTuneWarm.value),ze(e.light.cool,t.uTuneCool.value),t.uTuneTex.value.set(n.ribbons,n.fibres,n.clouds,n.grain),t.uTuneRing.value.set(s.glow,s.shade,s.glints,s.bloom),t.uTuneInk.value.set(l.scale,l.hang,l.lifeS,l.show?l.strength:0),t.uTuneInk2.value.set(l.fadeFrom,Math.max(l.fadeFrom+.01,l.fadeTo),l.grain,Math.max(.05,l.grainPx)),t.uTuneInk3.value.set(l.clear,l.bend,l.film,l.pale),t.uTuneTone.value.set(h.show?h.stain:0,Math.max(.01,h.reach),Math.max(.01,h.deepUntil),h.deep)}Co(_t);function $o(e){return jt.add(e),()=>{jt.delete(e)}}function Uo(){return o.useSyncExternalStore($o,pe,pe)}const pn=(e=_t.sky)=>{const t=`linear-gradient(${e.top}, ${e.middle} ${(e.middleAt*100).toFixed(1)}%, ${e.bottom})`;if(e.glowAmount<=0)return t;const n=ze(e.glow,new B).multiplyScalar(255),a=h=>`rgba(${n.x.toFixed(0)},${n.y.toFixed(0)},${n.z.toFixed(0)},${h.toFixed(3)})`,s=Math.min(1,e.glowAmount);return`${`radial-gradient(ellipse ${(e.glowWidth*100).toFixed(1)}% ${(e.glowHeight*100).toFixed(1)}% at ${(e.glowX*100).toFixed(1)}% ${(e.glowY*100).toFixed(1)}%, ${a(s)} 0%, ${a(s*.62)} 28%, ${a(s*.28)} 56%, ${a(s*.08)} 80%, ${a(0)} 100%)`}, ${t}`},Ye=e=>{const t=ze(e,new B);return`vec3(${t.x.toFixed(4)}, ${t.y.toFixed(4)}, ${t.z.toFixed(4)})`},Ve=Le.surface,Wt=Le.light,jo=`
  uniform float uTuneOn;
  uniform vec4 uTuneWave;
  uniform vec4 uTuneHold;
  uniform vec4 uTuneSurf;
  uniform vec3 uTunePaper;
  uniform vec3 uTuneNatural;
  uniform vec4 uTuneHaze;
  uniform vec4 uTuneSun;
  uniform vec4 uTuneLight;
  uniform vec3 uTuneWarm;
  uniform vec3 uTuneCool;
  uniform vec4 uTuneTex;
  uniform vec4 uTuneRing;
  uniform vec4 uTuneInk;
  uniform vec4 uTuneInk2;
  uniform vec4 uTuneInk3;
  uniform vec4 uTuneTone;
  #define TUNE(b, k) mix(b, k, uTuneOn)
  #define T_SWELL TUNE(1.0, uTuneWave.x)
  #define T_CHOP TUNE(1.0, uTuneWave.y)
  #define T_WRINKLE TUNE(1.0, uTuneWave.z)
  #define T_WIND TUNE(1.0, uTuneWave.w)
  #define T_HOLD_SPEED TUNE(${Le.waves.holdSpeed.toFixed(3)}, uTuneHold.x)
  #define T_HOLD_LENGTH TUNE(${Le.waves.holdLength.toFixed(3)}, uTuneHold.y)
  #define T_HOLD_HEIGHT TUNE(${Le.waves.holdHeight.toFixed(3)}, uTuneHold.z)
  #define T_SLOW_PACE TUNE(${Le.waves.slowPace.toFixed(3)}, uTuneHold.w)
  #define T_SHADE TUNE(.45, uTuneSurf.x)
  #define T_CLARITY TUNE(.42, uTuneSurf.y)
  #define T_SHARP TUNE(1.25, uTuneSurf.z)
  #define T_NATURAL_AMOUNT TUNE(1.0, uTuneSurf.w)
  #define T_PAPER TUNE(${Ye(Ve.paper)}, uTunePaper)
  #define T_NATURAL TUNE(${Ye(Ve.natural)}, uTuneNatural)
  #define T_HAZE_FROM TUNE(18.0, uTuneHaze.x)
  #define T_HAZE_RATE TUNE(.011, uTuneHaze.y)
  #define T_SUN TUNE(${Ve.sun.toFixed(3)}, uTuneHaze.z)
  #define T_SUN_GLOW TUNE(${Ve.sunGlow.toFixed(3)}, uTuneHaze.w)
  #define T_SUN_SHARP TUNE(147.0, uTuneSun.x)
  #define T_PATH_WIDTH TUNE(8.0, uTuneSun.y)
  #define T_PATH_LENGTH TUNE(28.5, uTuneSun.z)
  #define T_RING_WARM TUNE(.4, uTuneSun.w)
  #define T_SHOULDER TUNE(.85, uTuneLight.x)
  #define T_LIGHT_CAP TUNE(.975, uTuneLight.y)
  #define T_WARMTH TUNE(.55, uTuneLight.z)
  #define T_COOLNESS TUNE(.35, uTuneLight.w)
  #define T_WARM TUNE(${Ye(Wt.warm)}, uTuneWarm)
  #define T_COOL TUNE(${Ye(Wt.cool)}, uTuneCool)
  #define T_RIBBONS TUNE(.022, uTuneTex.x)
  #define T_FIBRES TUNE(.006, uTuneTex.y)
  #define T_CLOUDS TUNE(.06, uTuneTex.z)
  #define T_GRAIN TUNE(0.0, uTuneTex.w)
  #define T_RING_GLOW TUNE(.76, uTuneRing.x)
  #define T_RING_SHADE TUNE(.16, uTuneRing.y)
  #define T_GLINTS TUNE(.6, uTuneRing.z)
  #define T_BLOOM TUNE(.5, uTuneRing.w)
  #define T_INK_SCALE TUNE(2.5, uTuneInk.x)
  #define T_INK_HANG TUNE(1.6, uTuneInk.y)
  #define T_INK_LIFE TUNE(20.0, uTuneInk.z)
  #define T_INK_STRENGTH TUNE(1.0, uTuneInk.w)
  #define T_INK_FADE_FROM TUNE(1.3, uTuneInk2.x)
  #define T_INK_FADE_TO TUNE(2.15, uTuneInk2.y)
  #define T_INK_GRAIN TUNE(2.2, uTuneInk2.z)
  #define T_INK_GRAIN_PX TUNE(.62, uTuneInk2.w)
  #define T_INK_CLEAR TUNE(.22, uTuneInk3.x)
  #define T_INK_BEND TUNE(2.2, uTuneInk3.y)
  #define T_INK_FILM TUNE(1.0, uTuneInk3.z)
  #define T_INK_PALE TUNE(.4, uTuneInk3.w)
  #define T_TONE_STAIN TUNE(.18, uTuneTone.x)
  #define T_TONE_REACH TUNE(.55, uTuneTone.y)
  #define T_TONE_DEEP_UNTIL TUNE(.4, uTuneTone.z)
  #define T_TONE_DEEP TUNE(.8, uTuneTone.w)
`,Ce=1.5,Fe=4,mn=14,gn=1.3,wn=1.8,Wo=e=>pe().ink.hang*Math.min(wn,Math.max(1,Math.pow(e/mn,gn))),ue={start:.05,plunge:.2,plungeS:.3,settle:.62,settleS:3.6,sink:.068},Ue={start:.04,bloom:.08,bloomS:.7,open:.62,openS:7},Go=e=>ue.start+ue.plunge*(1-Math.exp(-e/ue.plungeS))+ue.settle*(1-Math.exp(-e/ue.settleS))+ue.sink*e,De=10,qo=.62,Ko=1.1,Je=e=>{const t=zn(e),n=a=>parseInt(t.slice(a,a+2),16)/255;return new B(n(1),n(3),n(5))},et=Fo.filter(e=>e.v>0).map(Ho),We=et.map(Je),Bo=et.map(e=>Je({...e,l:Math.max(0,e.l-.1),c:e.c*1.25})),Et=(e,t)=>((e*5+t)%We.length+We.length)%We.length,Yo=(e,t)=>We[Et(e,t)],Gt=(e,t)=>Bo[Et(e,t)],Vo=et.map(e=>Je({...e,l:Math.min(.95,e.l+.2),c:e.c*.7}));let qt="",Kt=Vo;const Xo=(e,t)=>{const{lighter:n,quieter:a}=pe().ink,s=`${n}|${a}`;return s!==qt&&(qt=s,Kt=et.map(l=>Je({...l,l:Math.min(.95,l.l+n),c:l.c*a}))),Kt[Et(e,t)]};function Zo(e,t){return t*Math.max(0,Math.min(1,e/Ce))}const Qo=e=>e/Ce;function Jo(e){const{delayS:t,crossS:n}=pe().tone,a=Math.max(0,Math.min(1,(e-t)/Math.max(.05,n)));return a*a*(3-2*a)}const ea=()=>({uInk:{value:Array.from({length:Fe},()=>new S(0,0,-99,0))},uInkTint:{value:Array.from({length:Fe},()=>new S(.3,.35,.45,0))},uPondLife:{value:0},uPondTone:{value:new S(1,1,1,0)},uPondToneDeep:{value:new S(1,1,1,1)},uHold:{value:new S(0,0,0,0)},...bt}),ta=`
  uniform vec4 uInk[${Fe}];
  uniform vec4 uInkTint[${Fe}];
  uniform float uPondLife;
  uniform vec4 uPondTone;
  uniform vec4 uPondToneDeep;
  float inkHash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float noise3(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(inkHash(i), inkHash(i + vec3(1,0,0)), f.x), mix(inkHash(i + vec3(0,1,0)), inkHash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(inkHash(i + vec3(0,0,1)), inkHash(i + vec3(1,0,1)), f.x), mix(inkHash(i + vec3(0,1,1)), inkHash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }
  // How deep the ink's leading head has gone: the drop's own way carries it
  // down at first, then it slows and sinks on its weight.
  // Once in the water it goes slowly: most of the drop's way is spent in the
  // first few seconds, then it sinks on its weight.
  float inkHead(float age) {
    return ${ue.start} + ${ue.plunge} * (1.0 - exp(-age / ${ue.plungeS})) + ${ue.settle} * (1.0 - exp(-age / ${ue.settleS}))
      + ${ue.sink} * age;
  }
  // How wide it has opened: from the drop's own size.
  float inkSpread(float age) {
    return ${Ue.start} + ${Ue.bloom} * (1.0 - exp(-age / ${Ue.bloomS})) + ${Ue.open} * (1.0 - exp(-age / ${Ue.openS}.0));
  }
  // One upright slice through the ink, \`across\` from its axis toward the eye
  // (q.x across, q.y depth below the surface, model units). A head that rolls
  // into two curls as it sinks, the thin column it pulls down behind it and
  // tendrils hanging from it, all carried by one slow flow and drawn into
  // threads by a ridged noise, as ink in still water is. Two strands of
  // threads, each drifted its own way by the flow, so within one plume the
  // trace folds over itself; the pond multiplies them, and where they cross
  // the ink is deeper.
  // \`soften\` (0–1) is how far it has blurred into the water: its shapes
  // widen, keeping their weight, and its threads lose their contrast.
  // \`stretch\` is how much longer than the nearest this plume is let hang:
  // its threads are drawn that much finer down the slice, so the longer hang
  // shows more of them instead of the same ones smeared.
  vec2 inkSlice(vec2 q, float across, float age, float seed, float soften, float stretch) {
    float wb = 1.0 + 1.6 * soften;
    float head = inkHead(age);
    float spread = inkSpread(age);
    float grown = min(1.0, age / 5.5);
    vec2 w = q * 2.1 + vec2(seed + across * 3.0, -age * .09);
    vec2 warp = vec2(noise(w), noise(w + 7.3)) - .5;
    warp += (vec2(noise(w * 2.4 + 3.1), noise(w * 2.4 + 9.4)) - .5) * .5;
    vec2 r = q + warp * (.14 + .3 * grown) * (spread + .3);
    // the head's two curls: the water turns round each side of it
    for (int side = 0; side < 2; side++) {
      float sgn = side == 0 ? -1.0 : 1.0;
      vec2 core = vec2(sgn * spread * .72, head);
      vec2 v = r - core;
      float reach = spread * .5 + .05;
      float turn = sgn * 2.6 * exp(-dot(v, v) / (reach * reach)) * min(1.0, age / 2.6);
      float c = cos(turn), s = sin(turn);
      r = core + vec2(c * v.x - s * v.y, s * v.x + c * v.y);
    }
    float rho = length(vec2(r.x, across));
    float body = exp(-pow((rho - spread * .62) / ((spread * .3 + .03) * wb), 2.0)) * exp(-pow((r.y - head) / ((spread * .38 + .04) * wb), 2.0));
    body += exp(-rho * rho / ((spread * spread * .25 + .002) * wb * wb)) * exp(-pow((r.y - head) / ((spread * .3 + .03) * wb), 2.0)) * .5;
    float along = clamp(r.y / max(head, .01), 0.0, 1.0);
    float column = exp(-rho * rho / ((.006 + spread * spread * .07 * along) * wb * wb)) * (.35 + .65 * along) * (1.0 - smoothstep(head - .05 * wb, head + .1 * wb, r.y)) * .7;
    float lobes = pow(.5 + .5 * cos(r.x / max(spread, .05) * 4.2 + seed * 3.0 + across * 5.0), 3.0);
    float below = max(0.0, r.y - head);
    float hang = spread * (.35 + 1.15 * lobes) * (.3 + .7 * grown);
    float tendril = lobes * exp(-pow((rho - spread * .55) / ((spread * .35 + .03) * wb), 2.0))
      * exp(-below / max(hang, .02)) * smoothstep(head - .1, head + .05, r.y) * .8;
    // threads: the noise's own contours, drawn out down the slice more than
    // across it and bent by the same flow, so they curl where the head does
    // spread wider, the same ink is thinner
    float shape = (body + column + tendril) / wb;
    vec2 rs = vec2(r.x, r.y * stretch);
    float ridge = 1.0 - abs(noise(rs * vec2(3.2, 1.4) + seed * 3.1 + across * 7.0) * 2.0 - 1.0);
    float fine = 1.0 - abs(noise(rs * vec2(7.5, 3.2) - seed + across * 3.0) * 2.0 - 1.0);
    float thread = mix(.1, 1.0, pow(ridge, 4.0)) + pow(fine, 6.0) * .4;
    // the second strand: the same ink carried a little apart and turned, so
    // its threads run across the first one's
    vec2 drift = (vec2(noise(w * 1.3 + 17.0), noise(w * 1.3 + 23.0)) - .5) * (.3 + .4 * grown) * (spread + .2);
    vec2 r2 = rs + drift;
    float ridge2 = 1.0 - abs(noise(vec2(r2.x * 1.6 + r2.y * 2.4, r2.y * 1.9 - r2.x * .9) + seed * 5.3 + across * 4.0 + 31.0) * 2.0 - 1.0);
    float thread2 = mix(.04, 1.0, pow(ridge2, 5.0));
    // blurred, the threads run together into an even haze
    thread = mix(thread, .5, soften * .85);
    thread2 = mix(thread2, .4, soften * .85);
    return shape * vec2(thread, thread2 * .85);
  }
  // The ink's colour as a multiply layer: deeper, more water lies over it
  // and it pales toward clear.
  vec3 inkDepthTone(vec3 tint, float depth) {
    return mix(tint, vec3(1.0), (1.0 - exp(-depth * .5)) * T_INK_PALE);
  }
  vec3 pondInk(vec2 p, vec3 n, vec3 eye, vec3 color) {
    if (uPondLife < .001) return color;
    // Down through the surface as it is drawn, so each wave bends what is under it.
    vec3 ray = refract(-eye, n, 1.0 / 1.333);
    vec2 lateral = ray.xz / max(.3, -ray.y);
    float away = min(-.05, lateral.y);
    // How much of the body the surface lets through, against what it mirrors:
    // the water is let be clearer than its own shading over the ink, so the
    // trace can be followed down into it.
    float fresnel = pow(1.0 - max(0.0, dot(n, eye)), 3.0);
    float clear = 1.0 - fresnel * T_INK_CLEAR;
    // The surface's slope also bends what is under it, more the deeper it lies.
    vec2 bend = n.xz * T_INK_BEND;
    float SCALE = max(.1, T_INK_SCALE);
    float LIFE = max(1.0, T_INK_LIFE);
    float FADE0 = T_INK_FADE_FROM, FADE1 = T_INK_FADE_TO;
    // Seen this low over the water a true depth all but vanishes; the ink is
    // let hang deeper on screen than it would, so it reads falling, and the
    // farther plumes longer (inkHang); it thins away by POND_INK_FADE, so
    // that never carries it past the foot of the screen.
    const int SLICES = 5;
    // The paper's tooth, as the landing's washes have it (WatercolorField's
    // look): value noise laid in screen pixels at ${qo} px, three
    // octaves turned against each other, lifting and thinning the paint's cover.
    vec2 gp = gl_FragCoord.xy / T_INK_GRAIN_PX;
    float tooth = noise(gp) * .45 + noise(mat2(.8, -.6, .6, .8) * gp * .43 + 7.7) * .35
      + noise(mat2(.28, -.96, .96, .28) * gp * .16 + 3.1) * .2;
    float grain = 1.0 + .28 * T_INK_GRAIN * (tooth - .5);
    for (int i = 0; i < ${Fe}; i++) {
      float strength = uInk[i].w * T_INK_STRENGTH;
      float age = uTime - uInk[i].z;
      if (strength < .001 || age < 0.0 || age > LIFE) continue;
      float spread = inkSpread(age);
      float stretch = clamp(pow(length(cameraPosition.xz - uInk[i].xy) / ${mn.toFixed(1)}, ${gn}), 1.0, ${wn});
      float HANG = T_INK_HANG * stretch;
      vec2 o = (p - uInk[i].xy) / SCALE;
      // (generous: the flow's curls and the late blur's widening reach well
      // past the plume's spread, and a bound any nearer cut its edges straight)
      if (abs(o.x) > spread * 3.8 + 1.0 || o.y < -.9 || o.y > FADE1 * -away * HANG + 1.0) continue;
      // it comes up round the drop as the drop dissolves into it
      float life = smoothstep(.05, ${(Ko*.75).toFixed(2)}, age) * (1.0 - smoothstep(LIFE * .45, LIFE, age))
        / (1.0 + age * .07);
      vec3 tint = uInkTint[i].rgb;
      float seed = uInkTint[i].w;
      // only late in its life, as it fades, does it blur into the water
      float fading = smoothstep(LIFE * .5, LIFE * .92, age);
      float late = smoothstep(LIFE * .4, LIFE * .65, age);
      // the pigment that stays on the surface and opens there
      vec2 fw = o * 2.4 + seed + bend * .15;
      vec2 fo = o + (vec2(noise(fw), noise(fw + 4.1)) - .5) * (spread + .2) * .8;
      float film = exp(-dot(fo, fo) / (spread * spread * 1.2 + .01)) * (.35 + .65 * noise(fo * 7.0 + seed));
      // Every strand of every slice, and every plume, is laid over the water
      // as multiply: overlaps go deeper and mix, as layered washes do.
      vec3 layer = vec3(1.0);
      for (int k = 0; k < SLICES; k++) {
        float across = (2.0 - float(k)) * .18;
        float run = o.y - across;
        if (run < 0.0) continue;
        float depth = run / (-away * HANG);
        if (depth > FADE1 + .1) continue;
        vec2 q = vec2(o.x + lateral.x * run / -away, depth) + bend * (.25 + depth) / SCALE;
        // past a certain depth it has thinned into the water
        float reach = 1.0 - smoothstep(FADE0, FADE1, depth);
        // and, by then, where it has gone down to where it thins away
        float soften = max(fading, smoothstep(FADE0 - .15, FADE1, depth) * late);
        vec2 a = 1.0 - exp(-inkSlice(q, across, age, seed, soften, stretch) * life * strength * reach * 2.6);
        a = clamp(a * grain, 0.0, 1.0);
        vec3 tone = inkDepthTone(tint, depth);
        layer *= mix(vec3(1.0), tone, a.x) * mix(vec3(1.0), tone, a.y);
      }
      float a = clamp((1.0 - exp(-film * life * strength * .9 * T_INK_FILM)) * grain, 0.0, 1.0);
      layer *= mix(vec3(1.0), tint, a);
      color *= mix(vec3(1.0), layer, clear);
    }
    return color;
  }
  // The rings' own light: white, gathered on each crest and broken into
  // glints along it, brightest while a ring is young and near where it began.
  // Follows rippleField's front (see there) without its wobble detail.
  vec2 rippleLight(vec2 p) {
    vec2 light = vec2(0.0);
    vec2 wob = breath(p);
    for (int i = 0; i < ${Ge}; i++) {
      float mag = abs(uDrops[i].w);
      float slow = step(${De.toFixed(1)}, mag);
      float strength = min(mag - slow * ${De.toFixed(1)}, 1.5);
      float soft = uDrops[i].w < 0.0 ? 1.0 : 0.0;
      if (strength < .001 || uTime < uDrops[i].z) continue;
      // on the same clock as the train itself (rippleField)
      float age = (uTime - uDrops[i].z) * mix(1.0, T_SLOW_PACE, slow);
      if (age > 7.0) continue;
      vec2 delta = p - uDrops[i].xy;
      float rd = length(delta);
      delta += wob * min(.07, .012 + rd * .022);
      float d = length(delta);
      float ang = atan(delta.y, delta.x);
      float seed = hash(uDrops[i].xy) * 6.2831853;
      float quickRadius = age * 1.02 + .42 * (1.0 - exp(-age * 6.5));
      float gentleRadius = 1.02 * (age - .35 * (1.0 - exp(-age / .35)));
      float radius = mix(quickRadius, gentleRadius, soft);
      float front = d - radius;
      float trail = max(0.0, -front);
      float wavelength = (.30 + age * .10) * (.9 + .2 * hash(uDrops[i].xy + 3.7));
      float wave = cos(trail / wavelength * 6.2831853);
      float decay = exp(-trail * 3.6 / (1.0 + age * .55));
      float crest = pow(max(0.0, wave), 3.0) * decay;
      // the water between the crests a shade darker, so the light has something to rise against
      float trough = pow(max(0.0, -wave), 1.5) * decay;
      float gate = exp(-pow(max(0.0, front) / (.05 + age * .015), 2.0));
      // light gathered unevenly along the ring: broad, soft swells round it,
      // never broken into chips
      float glints = noise(vec2(ang * (2.0 + d * .6) + seed, trail * 1.6 - age * .5 + seed));
      glints = smoothstep(.15, .9, glints);
      // a soft light under the touch, there at once and soon spent
      float bloom = exp(-d * d / .09) * exp(-age * 2.6);
      float life = smoothstep(0.0, mix(.03, .6, soft), age) * exp(-age * .55) / (1.0 + d * .7);
      float weight = life * strength * mix(1.0, .45, soft);
      light.x += (crest * gate * (.45 + T_GLINTS * glints) + bloom * T_BLOOM) * weight;
      light.y += trough * gate * weight;
    }
    // the held sphere's train, lit the same way
    vec2 heldDir;
    vec2 held = holdWave(p, heldDir);
    light.x += pow(max(0.0, held.x), 3.0) * held.y * .5;
    light.y += pow(max(0.0, -held.x), 1.5) * held.y * .6;
    return light;
  }
  // The pond's pigment and the rings' light, over the surface's own colour.
  vec3 pondPigment(vec2 p, vec3 n, vec3 eye, vec3 color) {
    if (uPondLife < .001) return color;
    // the whole water turned a little toward the latest drop, its lightness kept
    // The latest drop's stain, rising from the foot of the screen as the
    // vessels' does from theirs: a filter over the water (its pale ground reads
    // as the tone), clear from half-way up.
    if (uPondTone.w > .001) {
      const float GROUND = .87;
      float up = clamp(gl_FragCoord.y / max(1.0, uPondToneDeep.w), 0.0, 1.0);
      // one gradient, no edge in it: full at the foot, gone by 55% of the height
      float rise = 1.0 - smoothstep(0.0, T_TONE_REACH, up);
      // the deeper tone low down, giving way to the tone itself as it rises
      vec3 tone = mix(uPondTone.rgb, uPondToneDeep.rgb, (1.0 - smoothstep(0.0, T_TONE_DEEP_UNTIL, up)) * T_TONE_DEEP);
      float k = uPondTone.w * uPondLife;
      color *= mix(vec3(1.0), min(tone / GROUND, vec3(1.1)), rise * T_TONE_STAIN * k);
    }
    color = pondInk(p, n, eye, color);
    vec2 light = rippleLight(p);
    color *= 1.0 - (1.0 - exp(-light.y * 2.0)) * T_RING_SHADE * uPondLife;
    float glow = 1.0 - exp(-light.x * 3.2);
    // the rings' light a little warm, as the sun's is (T_WARM, its luma kept under white)
    vec3 warm = T_WARM / max(T_WARM.r, max(T_WARM.g, T_WARM.b));
    vec3 white = mix(vec3(1.0), warm, T_RING_WARM);
    return mix(color, white, clamp(glow * T_RING_GLOW, 0.0, 1.0) * uPondLife);
  }
`,na=`
  uniform vec2 uCenter;
  uniform vec2 uViewport;
  uniform vec2 uDir;
  uniform float uSize;
  uniform float uLength;
  uniform float uBlur;
  uniform float uSoft;
  varying vec2 vLocal;
  void main() {
    // the quad covers the foot, the point uLength behind it and the smear
    // (plus room for the soft edge)
    float pad = uSoft / uSize;
    vLocal = vec2(position.x * (.9 + pad), mix(-1.0 - pad, uLength + uBlur + .4 + pad, position.y * .5 + .5));
    vec2 side = vec2(-uDir.y, uDir.x);
    vec2 px = uCenter + (side * vLocal.x + uDir * vLocal.y) * uSize;
    gl_Position = vec4(px.x / uViewport.x * 2.0 - 1.0, 1.0 - px.y / uViewport.y * 2.0, 0.0, 1.0);
  }
`,oa=`
  uniform vec3 uTint;
  uniform float uOpacity;
  uniform float uSize;
  uniform float uLength;
  uniform float uBlur;
  uniform float uSoft;
  uniform float uSeed;
  varying vec2 vLocal;
  // a narrow foot drawn straight to a fine point (after Inigo Quilez's uneven capsule)
  float teardrop(vec2 p, float r1, float r2, float h) {
    p.x = abs(p.x);
    float b = (r1 - r2) / h;
    float a = sqrt(1.0 - b * b);
    float k = dot(p, vec2(-b, a));
    if (k < 0.0) return length(p) - r1;
    if (k > a * h) return length(p - vec2(0.0, h)) - r2;
    return dot(p, vec2(a, b)) - r1;
  }
  float cover(vec2 p) {
    float ang = atan(p.y, p.x);
    float wander = (sin(ang * 3.0 + uSeed) * .5 + sin(ang * 5.0 - uSeed * 1.7) * .3) * .025;
    // the foot a little longer than it is wide, so it is less round
    float d = (teardrop(vec2(p.x, p.y * .8), .52, .03, uLength * .8) + wander) * uSize;
    // out of focus as it falls: the edge spread over uSoft px either side
    return 1.0 - smoothstep(-uSoft, uSoft, d);
  }
  void main() {
    // Where it was over the last instant, back along its way.
    const int TAPS = 12;
    float alpha = 0.0;
    for (int i = 0; i < TAPS; i++) {
      float t = (float(i) + .5) / float(TAPS);
      alpha += cover(vLocal - vec2(0.0, t * uBlur)) * (1.25 - t * .5);
    }
    alpha /= float(TAPS);
    // the smear thins the paint, not the drop out of sight: a soft gain keeps
    // its body nearly whole and lets the tail fade
    alpha = (1.0 - exp(-alpha * 2.6)) / (1.0 - exp(-2.6));
    gl_FragColor = vec4(uTint, min(1.0, alpha) * uOpacity);
  }
`,vn=`
  #ifndef NIJIMU_POND_SUN
  #define NIJIMU_POND_SUN
  vec3 pondSunDirection() { return normalize(vec3(0.0, .24, -1.0)); }
  vec3 pondTransmittedLight() {
    return -refract(-pondSunDirection(), vec3(0.0, 1.0, 0.0), 1.0 / 1.333);
  }
  #endif
`,Ie=10,rt=.9,aa=.1;function ra(e,t){if(!t)return{anchor:null,segment:null};if(!e||t.time-e.time>.25)return{anchor:t,segment:null};const n=Math.hypot(t.x-e.x,t.z-e.z);if(n>12)return{anchor:t,segment:null};if(t.time-e.time<aa||n<.035)return{anchor:e,segment:null};const a={x:(e.x+t.x)/2,z:(e.z+t.z)/2,time:(e.time+t.time)/2};return{anchor:{...t,curveStart:a},segment:{from:e.curveStart??e,control:e,to:a,strength:Math.min(1,.35+n*.6)}}}const sa={fov:48,near:.1,far:2400},ia=2.35,la=10,Me=new B(0,.05,-32),Ze={durationMs:2800,washStart:.58,washFull:.9},ca=1e3,xn=e=>{const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function ua(e,t,n,a,s,l=0,h=0){const d={x:0,y:ia-e*.15+l,z:la+(1-e)*.4};if(t<=0){a.set(d.x,d.y,d.z),s.copy(Me),s.y+=h;return}const u=xn(t),m=n??{x:0,z:2};a.set(d.x+(m.x*.5-d.x)*u,d.y+(-.55-d.y)*u,d.z+(m.z+2.6-d.z)*u);const g=Me.y+h;s.set(Me.x+(m.x-Me.x)*u,g+(-1.4-g)*u,Me.z+(m.z-1-Me.z)*u)}function Bt(e){const t=(e-Ze.washStart)/(Ze.washFull-Ze.washStart);return xn(t)}const Tn=.8;function ha(e,t=Tn){return e>=t?1:Math.max(.2,e/t)}function sr(e){return Math.tan(e.fov*Math.PI/360)/(e.zoom||1)}function da({fit:e=Tn}){const t=je(s=>s.camera),n=je(s=>s.size.width),a=je(s=>s.size.height);return o.useLayoutEffect(()=>{t.isPerspectiveCamera&&(t.zoom=ha(n/Math.max(1,a),e),t.updateProjectionMatrix())},[t,n,a,e]),null}const Se={uNameTint:{value:new S(1,1,1,0)},uNameTintAt:{value:new S(.5,.3,.4,.15)},uNameTintShape:{value:new S(1.4,0,1,1)},uNameSpot:{value:new S(1,1,1,0)},uNameSpotShape:{value:new S(.1,.03,1.5,.02)}},fa=`
  uniform vec4 uNameTint;
  uniform vec4 uNameTintAt;
  uniform vec4 uNameTintShape;
  uniform vec4 uNameSpot;
  uniform vec4 uNameSpotShape;
  // n: the water's normal there, so the spot and the ring lie on the moving surface
  vec3 namingLake(vec3 color, vec3 n) {
    if (uNameTint.w <= .0005 && uNameSpot.w <= .0005) return color;
    vec2 res = max(uNameTintShape.zw, vec2(1.0));
    vec2 q = gl_FragCoord.xy / res - uNameTintAt.xy;
    q.x *= res.x / res.y;
    q += n.xz * uNameSpotShape.w;
    const vec3 LUMA = vec3(.299, .587, .114);
    // the ring: the memory's hue spread round the landing, the water's lightness kept
    if (uNameTint.w > .0005) {
      float r = length(q / max(uNameTintAt.zw, vec2(.001)));
      float near = pow(1.0 - smoothstep(0.0, 1.0, r), uNameTintShape.x);
      float w = uNameTint.w * max(near, uNameTintShape.y * (1.0 - smoothstep(0.0, 3.0, r)));
      vec3 filt = uNameTint.rgb / max(.01, dot(uNameTint.rgb, LUMA));
      color = mix(color, color * filt, w);
    }
    // the landing spot: the foot's own tone, laid into the water as a dye (multiply) where the reflection falls
    if (uNameSpot.w > .0005) {
      float rs = length(q / max(uNameSpotShape.xy, vec2(.001)));
      float spot = pow(1.0 - smoothstep(0.0, 1.0, rs), uNameSpotShape.z);
      vec3 dye = clamp(uNameSpot.rgb / .92, 0.0, 1.0);
      color = mix(color, color * dye, spot * uNameSpot.w);
    }
    return color;
  }
`,pa=(()=>{const[e,t,n]=xt(vt);return Fn(e,t,n).h})(),ma=(e,t)=>{const n=Math.abs(((e-t)%360+360)%360);return Math.min(n,360-n)},Yt=(e,t,n)=>{const a=Math.min(1,Math.max(0,(n-e)/Math.max(1e-6,t-e)));return a*a*(3-2*a)};function ga(e,t){return e?Yt(t.minChroma,t.minChroma+.015,e.c)*Yt(t.guard,t.guard+t.guardSoft,ma(e.h,pa)):0}function wa(e,t){const n=Se;n.uNameTintShape.value.x=Math.max(.1,t.falloff),n.uNameTintShape.value.y=Math.max(0,t.wash),n.uNameSpotShape.value.set(Math.max(.001,t.spotRadiusX),Math.max(.001,t.spotRadiusY),Math.max(.1,t.spotFalloff),t.spotRipple);const a=e?Lt({l:e.l-.1,c:e.c*1.25,h:e.h}):xt(vt);n.uNameSpot.value.set(a[0],a[1],a[2],Math.max(0,t.spot));const s=ga(e,t);if(!e||s<=0||t.amount<=0){n.uNameTint.value.w=0;return}const[l,h,d]=Lt({l:.82,c:Math.min(.14,e.c*t.boost),h:e.h});n.uNameTint.value.set(l,h,d,t.amount*s)}function va(e,t,n,a,s){const l=Se.uNameTintAt.value,h=(t==null?void 0:t.x)??e.left+e.width/2,d=((t==null?void 0:t.y)??e.bottom)+e.height*s.offsetY,u=Math.max(1,a);l.set(h/Math.max(1,n),1-d/u,e.width*s.radiusX/u,e.height*s.radiusY/u);const m=Se.uNameSpotShape.value;m.x=e.width*Math.max(.001,s.spotRadiusX)/u,m.y=e.height*Math.max(.001,s.spotRadiusY)/u}function xa(e){Se.uNameTint.value.w*=e,Se.uNameSpot.value.w*=e}function Ta(){Se.uNameTint.value.w=0,Se.uNameSpot.value.w=0}let yn=null;const wt=new Set;function Vt(e){yn=e,wt.forEach(t=>t())}const Xt=()=>yn;function ya(e){return wt.add(e),()=>{wt.delete(e)}}const fe=new Re(0,-1),st=9;function Sa({waves:e,cueRef:t,active:n,narrow:a}){const{camera:s,size:l,gl:h}=je(),d=o.useMemo(()=>new Re,[]),u=o.useMemo(()=>new mo(2,2),[]);o.useEffect(()=>()=>u.dispose(),[u]);const m=o.useMemo(()=>Math.floor(Math.random()*We.length),[]),g=o.useRef([]),_=o.useMemo(()=>[0,1].map(()=>({uTint:{value:new B},uOpacity:{value:.94},uCenter:{value:new Re},uViewport:{value:new Re(1,1)},uDir:{value:fe.clone()},uSize:{value:6},uLength:{value:2.6},uBlur:{value:0},uSoft:{value:2},uSeed:{value:0}})),[]),b=o.useMemo(()=>new B,[]),Y=o.useMemo(()=>new B,[]),te=o.useMemo(()=>new B,[]),K=o.useRef({at:-1e9,slot:-1}),R=o.useRef(0),p=o.useMemo(()=>({tone:new S(1,1,1,0),deep:new B(1,1,1)}),[]),W=$=>{const T=Pe[$%Pe.length];return{x:a?0:T.x,z:T.z}};return o.useEffect(()=>()=>{e.uPondLife.value=0,e.uPondTone.value.w=0},[e]),un(($,T)=>{const Q=e.uTime.value,F=t.current,k=pe(),{opacity:j,shutter:E,sinkS:O}=k.drops,V=k.drops.length,H=V+.6,re=k.ink.scale,N=k.drops.angle*Math.PI/180;fe.set(Math.sin(N),-Math.cos(N));const w=Math.min(T,.05);e.uPondLife.value=Math.min(1,e.uPondLife.value+w/.6);const M=Q-F.age,z=e.uPondTone.value;if(n){if(Math.abs(M-K.current.at)>.5){K.current={at:M,slot:R.current++%Fe},p.tone.copy(z);const U=e.uPondToneDeep.value;p.deep.set(U.x,U.y,U.z)}K.current.at=M;const{x:A,z:v}=W(F.cycle),G=Yo(F.cycle,m);e.uInk.value[K.current.slot].set(A,v,M,1);const q=Xo(F.cycle,m);e.uInkTint.value[K.current.slot].set(q.x,q.y,q.z,(F.cycle*7.31+m)%10);const r=Gt(F.cycle,m),c=p.tone.w<.01,x=Jo(F.age),y=(U,C)=>c?C:U+(C-U)*x;z.set(y(p.tone.x,G.x),y(p.tone.y,G.y),y(p.tone.z,G.z),p.tone.w+(1-p.tone.w)*x),h.getDrawingBufferSize(d),e.uPondToneDeep.value.set(y(p.deep.x,r.x),y(p.deep.y,r.y),y(p.deep.z,r.z),d.y)}else K.current.slot>=0&&e.uInk.value[K.current.slot].z>Q&&(e.uInk.value[K.current.slot].w=0),z.w*=Math.exp(-w/.8);for(let A=0;A<2;A++){const v=g.current[A];if(!v)continue;const G=M+A*mt-Q,q=n&&k.drops.show&&G>0&&G<Ce,r=n&&k.drops.show&&A===0&&G<=0&&-G<O;if(v.visible=q||r,!q&&!r)continue;const c=F.cycle+A,{x,z:y}=W(c);b.set(x,0,y).project(s),te.set(x,k.drops.radius,y).project(s);const U=(b.x*.5+.5)*l.width,C=(-b.y*.5+.5)*l.height,X=Math.max(3.5,Math.hypot(te.x-b.x,te.y-b.y)*.5*l.height*1.15),we=fe.x>.001?(l.width-U)/fe.x:fe.x<-.001?U/-fe.x:1/0,le=fe.y<-.001?C/-fe.y:1/0,J=Math.min(we,le)+X*(H+st+2),se=Qo(J),I=_[A];I.uViewport.value.set(l.width,l.height),I.uDir.value.copy(fe),I.uTint.value.copy(Gt(c,m));const ve=(.8+X*.22)*(1+.2*Math.min(1,Math.max(0,G)/Ce));if(q){const ee=Zo(G,J);I.uCenter.value.set(U+fe.x*ee,C+fe.y*ee),I.uSize.value=X,I.uLength.value=Math.min(H,V+se/Math.max(1,l.height)*.3),I.uBlur.value=Math.min(st,se*E/X),I.uSoft.value=ve,I.uOpacity.value=j}else{const ee=-G,ae=ee/O;Y.set(x,0,y).sub(s.position).normalize();const he=-Y.y,ie=1/1.333,xe=1-ie*ie*(1-he*he),_e=ie*Y.y+(ie*he-Math.sqrt(Math.max(0,xe))),be=Math.min(-.05,ie*Y.z/Math.max(.3,-_e)),me=Wo(Math.hypot(s.position.x-x,s.position.z-y));b.set(x,0,y+Go(ee)*-be*me*re).project(s),I.uCenter.value.set((b.x*.5+.5)*l.width,(-b.y*.5+.5)*l.height);const L=1-Math.exp(-ee/.12);I.uSize.value=X*(1+.6*ae),I.uLength.value=V+(.75-V)*L,I.uBlur.value=Math.min(st,se*E/X)*Math.exp(-ee/.06),I.uSoft.value=ve*(1+2.5*ae),I.uOpacity.value=j*Math.pow(1-ae,1.6)}I.uSeed.value=c*2.7%6.28}}),i.jsx(i.Fragment,{children:[0,1].map($=>i.jsx("mesh",{ref:T=>{g.current[$]=T},geometry:u,visible:!1,renderOrder:5,frustumCulled:!1,children:i.jsx("shaderMaterial",{transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:na,fragmentShader:oa,uniforms:_[$]})},$))})}xt(tn);pn();const tt=`
  ${jo}
  uniform float uTime;
  // negative strength selects the gentle transcription envelope; a magnitude
  // of ${De} or more (strength + ${De}) runs the train on a slower clock
  uniform vec4 uDrops[${Ge}];
  uniform vec4 uSheetDrop;   // centre x, z, time laid down, strength
  uniform vec4 uSheetShape;  // half width, half height, cos yaw, sin yaw
  uniform vec4 uTrails[${Ie}];
  uniform vec4 uTrailControls[${Ie}];
  uniform vec2 uTrailTimes[${Ie}];
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
  }
  // A slow wandering of the whole surface. Deliberately cheap — it is sampled
  // per pixel, and at this amplitude incommensurate drifts read as moving air
  // rather than as a pattern.
  vec2 breath(vec2 p) {
    return vec2(
      sin(p.x * .73 + uTime * .3) + sin(p.y * .52 - uTime * .24),
      sin(p.y * .68 - uTime * .27) + sin(p.x * .44 + uTime * .33)
    ) * .5;
  }
  // The held sphere's waves: one continuous train from where it rests, for as
  // long as it is held (uHold: x, z, when the hold began, when it was let go —
  // far ahead while it is still held). Each place on the water carries the
  // wave the sphere sent out when that water was reached, so there are no
  // separate rings, only an even, slow spreading, which goes on outward
  // after it is let go. x: the wave (−1…1), y: its weight there.
  uniform vec4 uHold;
  vec2 holdWave(vec2 p, out vec2 dir) {
    dir = vec2(0.0);
    if (uHold.w <= uHold.z) return vec2(0.0);
    vec2 delta = p - uHold.xy;
    float rd = length(delta);
    delta += breath(p) * min(.05, .01 + rd * .02);
    float d = length(delta);
    dir = delta / max(d, .025);
    // when the water here was reached by what the sphere sent out
    float sent = uTime - d / max(.05, T_HOLD_SPEED);
    float on = smoothstep(uHold.z, uHold.z + .5, sent) * (1.0 - smoothstep(uHold.w, uHold.w + .6, sent));
    if (on <= 0.0) return vec2(0.0);
    float wave = sin((sent - uHold.z) * 6.2831853 * T_HOLD_SPEED / max(.02, T_HOLD_LENGTH));
    float weight = on * exp(-d * .5) / (1.0 + d * .8) * smoothstep(0.0, .08, d);
    return vec2(wave, weight);
  }
  // One dispersive wave train per touch: a leading crest, a trough behind it,
  // then smaller crests falling back — rather than three separate rings that
  // each have to be born and grow. Height plus the horizontal displacement
  // that the waves and reflections share.
  vec3 rippleField(vec2 p) {
    vec3 field = vec3(0.0);
    vec2 wob = breath(p);
    for (int i = 0; i < ${Ge}; i++) {
      float strength = abs(uDrops[i].w);
      float slow = step(${De.toFixed(1)}, strength);
      strength -= slow * ${De.toFixed(1)};
      float soft = uDrops[i].w < 0.0 ? 1.0 : 0.0;
      if (strength < .001 || uTime < uDrops[i].z) continue;
      // a slow train lives on its own, slower clock (POND_SLOW_PACE): it
      // spreads more gently and takes as much longer to settle
      float age = (uTime - uDrops[i].z) * mix(1.0, T_SLOW_PACE, slow);
      // Long spent: nothing left to add, and the slot is usually still filled.
      if (age > 14.0) continue;
      vec2 raw = p - uDrops[i].xy;
      float rd = length(raw);
      // Disturbance accumulates with the distance a ring has travelled, so it
      // is crisp where it is born and increasingly bent by the chop it crosses.
      vec2 delta = raw + wob * min(.07, .012 + rd * .022);
      float d = length(delta);
      vec2 dir = delta / max(d, .025);
      // No two touches ring alike. Each is seeded by where it landed: the front
      // runs a little ahead on some sides and behind on others — more so the
      // farther it travels — and the crest is stronger where it runs ahead, so
      // a ring breaks up as it spreads instead of staying a drawn circle.
      float seed = hash(uDrops[i].xy) * 6.2831853;
      float ang = atan(dir.y, dir.x);
      float uneven = sin(ang * 3.0 + seed) * .55
        + sin(ang * 5.0 - seed * 1.7 + age * .35) * .3
        + sin(ang * 2.0 + seed * 2.3 - age * .2) * .15;
      // The front sprints away from the touch and then settles into a glide,
      // so the ripple reads on the next frame instead of creeping out of a dot.
      float quickRadius = age * 1.02 + .42 * (1.0 - exp(-age * 6.5));
      float gentleRadius = 1.02 * (age - .35 * (1.0 - exp(-age / .35)));
      float radius = mix(quickRadius, gentleRadius, soft) * (1.0 + uneven * (.015 + age * .025));
      float front = d - radius;
      float trail = max(0.0, -front);
      // The train lengthens behind the front as the slower waves fall back,
      // and fades quickly enough that three or four rings carry the whole
      // event and the centre settles back to calm. Its spacing is the touch's
      // own, within a tenth either way.
      float wavelength = (.30 + age * .10) * (.9 + .2 * hash(uDrops[i].xy + 3.7));
      float train = cos(trail / wavelength * 6.2831853) * exp(-trail * 3.2 / (1.0 + age * .55));
      // Still water ahead of the front.
      float gate = exp(-pow(max(0.0, front) / (.045 + age * .015), 2.0));
      float birth = smoothstep(0.0, mix(.03, .65, soft), age);
      float release = mix(1.0, 1.0 - smoothstep(7.0, 13.5, age), soft);
      // Energy shared over a growing circumference, and lost to the water.
      float amp = train * gate * birth * release * exp(-age * .33) / (1.0 + d * .55);
      amp *= .8 + .3 * uneven;
      // The touch itself: a dimple under the finger, present on the same frame
      // and gone before the first ring has travelled far.
      float dimple = -exp(-pow(d / .15, 2.0)) * exp(-age * 8.0) * birth;
      field.x += (amp * .075 + dimple * .05) * strength;
      // Push the water's material coordinates along with the wave. This bends
      // existing currents and light ribbons instead of drawing atop them.
      field.yz += dir * (amp * .8 + dimple * .3) * strength;
    }
    {
      vec2 dir;
      vec2 held = holdWave(p, dir);
      field.x += held.x * held.y * T_HOLD_HEIGHT;
      field.yz += dir * held.x * held.y * T_HOLD_HEIGHT * 10.0;
    }
    // A sheet laid on the water. The wave leaves from the whole edge at once,
    // so the front keeps the sheet's outline — a rounded rectangle easing to a
    // circle as it travels — and is gentler than a touch: broad, low, soon spent.
    if (uSheetDrop.w > .001 && uTime >= uSheetDrop.z) {
      float age = uTime - uSheetDrop.z;
      if (age < 12.0) {
        vec2 raw = p - uSheetDrop.xy;
        vec2 wobble = breath(p) * .03;
        vec2 local = vec2(
          raw.x * uSheetShape.z - raw.y * uSheetShape.w,
          raw.x * uSheetShape.w + raw.y * uSheetShape.z) + wobble;
        float corner = .18;
        vec2 q = abs(local) - uSheetShape.xy + corner;
        float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
        vec2 gLocal = q.x > 0.0 || q.y > 0.0 ? normalize(max(q, 0.0)) * sign(local) : sign(local) * step(q.yx, q.xy);
        vec2 dir = vec2(gLocal.x * uSheetShape.z + gLocal.y * uSheetShape.w, -gLocal.x * uSheetShape.w + gLocal.y * uSheetShape.z);
        float radius = age * .7 + .25 * (1.0 - exp(-age * 5.0));
        float front = sd - radius;
        float trail = max(0.0, -front);
        float wavelength = .55 + age * .14;
        float train = cos(trail / wavelength * 6.2831853) * exp(-trail * 2.0 / (1.0 + age * .5));
        float gate = exp(-pow(max(0.0, front) / (.08 + age * .02), 2.0));
        float birth = smoothstep(0.0, .05, age);
        float amp = train * gate * birth * exp(-age * .42) / (1.0 + max(sd, 0.0) * .4);
        // The water gives under the sheet as it settles, then comes back.
        float press = -smoothstep(.25, -.15, sd) * exp(-age * 2.2) * birth;
        field.x += (amp * .048 + press * .03) * uSheetDrop.w;
        field.yz += dir * (amp * .45 + press * .2) * uSheetDrop.w;
      }
    }
    // Treat the joined curves as ONE wake. Summing individual strokes made
    // their end caps brighten into short mechanical streaks.
    vec2 wakePoint = p + wob * .085;
    float wakeDistance = 10000.0;
    float wakeAge = 0.0;
    vec2 wakeDelta = vec2(0.0);
    for (int i = 0; i < ${Ie}; i++) {
      float age = uTime - uTrailControls[i].w;
      if (uTrailTimes[i].y < .001 || age < 0.0 || age > ${rt.toFixed(2)}) continue;
      vec2 a = uTrails[i].xy;
      vec2 b = uTrailControls[i].xy;
      vec2 c = uTrails[i].zw;
      vec2 chord = c - a;
      vec2 bend = a - 2.0 * b + c;
      float along = clamp(dot(wakePoint - a, chord) / max(dot(chord, chord), .0001), 0.0, 1.0);
      // Closest point on the quadratic, not a polygonal approximation.
      for (int step = 0; step < 3; step++) {
        vec2 q = a + 2.0 * along * (b - a) + along * along * bend;
        vec2 tangent = 2.0 * (b - a) + 2.0 * along * bend;
        float denominator = dot(tangent, tangent) + dot(q - wakePoint, 2.0 * bend);
        along = clamp(along - dot(q - wakePoint, tangent) / max(denominator, .0001), 0.0, 1.0);
      }
      vec2 delta = wakePoint - (a + 2.0 * along * (b - a) + along * along * bend);
      float d = length(delta);
      if (d < wakeDistance) {
        wakeDistance = d;
        wakeDelta = delta;
        // Age varies continuously along the path, including across joins.
        wakeAge = uTime - mix(uTrailControls[i].z, uTrailControls[i].w, along);
      }
    }
    if (wakeDistance < 1000.0 && wakeAge < ${rt.toFixed(2)}) {
      float d = wakeDistance;
      float radius = .035 + wakeAge * .32;
      float crest = exp(-pow((d - radius) / (.06 + wakeAge * .05), 2.0));
      float trough = exp(-pow(d / max(radius * .7, .025), 2.0));
      float life = max(0.0, 1.0 - wakeAge / ${rt.toFixed(2)});
      float energy = life * life * smoothstep(0.0, .035, wakeAge) * .8;
      field.x += (crest * .014 - trough * .008) * energy;
      field.yz += wakeDelta / max(d, .025) * crest * .12 * energy;
    }
    return field;
  }
  // The slow swell, with the ripple crests left out. Split from waterHeight so
  // a floating body can weigh the two apart; the water itself still takes both.
  // One wind over the whole pond. Every scale of the surface — swell, chop,
  // grain, the ribbons of light — is carried on the same flow coordinate in
  // this direction, finer waves running a little faster than broad ones, so
  // the water and whatever it reflects move as one body.
  const vec2 WIND = vec2(.5435, .8399);
  vec2 flowAt(vec3 ripple, vec2 p) {
    // A passing ripple drags the surface along with it; otherwise the surface
    // drifts downwind even when nothing has touched it. The drift is not
    // rigid: the slow breath of the whole pond bends the flow, so the broad
    // folds of the water shift and squeeze as they go rather than sliding
    // past as one printed sheet.
    return p - ripple.yz * 1.8 + WIND * uTime * .14 * T_WIND + breath(p) * .3;
  }
  float swellFrom(vec3 ripple, vec2 p) {
    vec2 flow = flowAt(ripple, p);
    float h = (sin(flow.x * 1.2 + flow.y * .55 + uTime * .48) * .014
      + sin(flow.y * 1.9 - flow.x * .31 - uTime * .33) * .008) * T_SWELL;
    // A light wandering chop. The pond is never glass, and this is the water a
    // new ripple has to spread across. Two octaves, so the surface never
    // settles into one repeating texture.
    h += (noise(flow * 1.9 * T_WRINKLE + WIND * uTime * .12) - .5) * .011 * T_CHOP;
    h += (noise(flow * 3.8 * T_WRINKLE + WIND * uTime * .2 + 11.0) - .5) * .0045 * T_CHOP;
    return h;
  }
  float waterHeight(vec2 p) {
    vec3 ripple = rippleField(p);
    return swellFrom(ripple, p) + ripple.x;
  }
  // The finest grain of the same surface: too small for the ring to feel and
  // too small to survive the horizon, so the fragment adds it on top of the
  // swell where it can fade it with distance. Same flow, same wind.
  float grainAt(vec2 flow) {
    return ((noise(flow * 7.0 * T_WRINKLE + WIND * uTime * .35) - .5) * .0009
      + (noise(flow * 14.0 * T_WRINKLE + WIND * uTime * .55 + 7.0) - .5) * .00035) * T_CHOP;
  }
`,Sn=`
  ${vn}
  vec3 pondSurfaceNormal(vec2 p, out vec2 flow) {
    vec3 ripple = rippleField(p);
    flow = flowAt(ripple, p);
    // One surface, one normal. Swell, ripples and grain are a single height
    // field, and everything the light does — the shading, the sun's
    // reflection — follows from its shape. The grain fades before the horizon
    // can turn it into shimmer, and a ripple crest stirs it up while the
    // trough behind smooths it, so a ripple changes the texture it crosses.
    float detail = 1.0 - smoothstep(.3, 1.1, length(fwidth(flow * 7.0 * T_WRINKLE)));
    float stir = 1.0 + clamp(ripple.x * 40.0, -.7, 1.5);
    float grain = detail * stir;
    float h = swellFrom(ripple, p) + ripple.x + grainAt(flow) * grain;
    float hx = waterHeight(p + vec2(.02, 0)) + grainAt(flow + vec2(.02, 0)) * grain;
    float hz = waterHeight(p + vec2(0, .02)) + grainAt(flow + vec2(0, .02)) * grain;
    return normalize(vec3((h - hx) / .02, 1.0, (h - hz) / .02));
  }
  vec3 pondSurfaceColor(vec2 p, vec2 flow, vec3 n, vec3 eye) {
    vec3 reflection = reflect(-eye, n);
    float fresnel = pow(1.0 - max(0.0, dot(n, eye)), 3.0);
    // The page's own paper tone, and the water a shade below it: the pond is
    // lit by the same sky it sits under, only deeper, never a colour of its own.
    vec3 sky = ${Dt};
    vec3 deep = sky * vec3(.76, .80, .80);
    vec3 color = mix(deep, sky, .24 + fresnel * .66);
    float clouds = noise(reflection.xz * 3.0 + WIND * uTime * .04);
    color += (clouds - .5) * T_CLOUDS;
    color += (n.x * .6 + n.z) * .14;
    // Sunlight. A sun just risen, low ahead of the viewer, is mirrored in the
    // surface wherever it tilts toward the light. The lobe is wide enough that
    // the light gathers into patches the size of the swell rather than
    // breaking into points, so the reflection has the same grain as the water
    // and moves and breaks only as a ripple reshapes the surface beneath it.
    // The path is brightest at its centre, where the sun itself sits, and the
    // glow around it is the same reflection seen through the haze.
    vec3 sunDir = pondSunDirection();
    float toSun = max(0.0, dot(reflection, sunDir));
    float light = pow(toSun, T_SUN_SHARP);
    float glow = pow(toSun, 12.0);
    // A long path: from the viewer's feet out to where the haze takes it.
    float centre = exp(-(p.x * p.x / (T_PATH_WIDTH * T_PATH_WIDTH) + pow((p.y + 5.0) / T_PATH_LENGTH, 2.0)));
    float reach = (1.0 - smoothstep(45.0, 150.0, -p.y)) * (.25 + .75 * centre);
    color += glow * reach * vec3(.05, .046, .036) * T_SUN_GLOW;
    color += light * reach * (.45 + .55 * fresnel) * vec3(.38, .36, .32) * T_SUN;
    // Subtle, water-anchored ribbons of reflected light and shadow — the broad
    // folds of the body of water, carried on the same flow as everything
    // else. Warping breaks up parallel bands; fine striations soften before
    // they can alias at the horizon. Keep the existing gray-green palette,
    // not the reference hue.
    vec2 drift = flow * vec2(.38, .65) + WIND * uTime * .06;
    float bend = noise(drift * .7) * 2.0 - 1.0;
    float ribbons = noise(vec2(drift.x * .7, drift.y * 2.4 + bend * 1.3));
    vec2 fibersUV = vec2(flow.x * 1.1, flow.y * 14.0 + bend * 5.0 + WIND.y * uTime * .6);
    float fiberAA = 1.0 - smoothstep(.3, 1.3, length(fwidth(fibersUV)));
    float fibers = (noise(fibersUV) - .5) * fiberAA;
    // Constant scene-wide contrast. Ripples affect lighting only through
    // local normals and displaced coordinates, never a global exposure pulse.
    float surfaceTone = (ribbons - .5) * T_RIBBONS + fibers * T_FIBRES;
    color += vec3(surfaceTone);
    return color;
  }
  // The pond seen from above it: clear water. Where the eye looks down into
  // it rather than across it, the surface lets the body through — a little
  // deeper — and the shading of the swell reads sharper there; the haze takes
  // only the far water, late and thin, so the folds stay legible out toward
  // the horizon. All of it in the page's own grey (POND_PAPER, the
  // ground): the water keeps its light and shade, never a hue of its own.
  vec3 pondAboveColor(vec2 p, vec3 color, vec3 n, vec3 eye) {
    vec3 sky = ${Dt};
    float into = smoothstep(.04, .45, dot(n, eye));
    vec3 body = sky * vec3(.80, .85, .845);
    color = mix(color, body + (color - sky) * T_SHARP, into * T_CLARITY);
    float haze = 1.0 - exp(-max(0.0, -p.y - T_HAZE_FROM) * T_HAZE_RATE);
    color = mix(color, sky, haze);
    vec3 paper = T_PAPER;
    const vec3 LUMA = vec3(.299, .587, .114);
    // The water's own shade held close to the page: whatever falls below the
    // paper keeps only T_SHADE (.45) of its depth; the light on it stays whole.
    float l = dot(color, LUMA), lp = dot(paper, LUMA);
    l = l < lp ? lp - (lp - l) * T_SHADE : l;
    // The light above it eases toward T_LIGHT_CAP rather than running into
    // white: a shoulder, so the sun's path has no clipped edge (T_SHOULDER 0
    // keeps it whole, as it was).
    float lit = l - lp;
    if (lit > 0.0) {
      float room = max(.001, T_LIGHT_CAP - lp);
      l = mix(l, lp + room * (1.0 - exp(-lit / room)), T_SHOULDER);
    }
    color = l * paper / lp;
    // Light and shade take back a little colour: warm where the sun lights
    // the water, cool where it falls into shade. Each tint is evened to its
    // own luma, so it turns the hue and leaves the value.
    vec3 warm = T_WARM / max(.01, dot(T_WARM, LUMA));
    vec3 cool = T_COOL / max(.01, dot(T_COOL, LUMA));
    float hi = smoothstep(0.0, max(.001, T_LIGHT_CAP - lp), l - lp);
    float lo = smoothstep(0.0, lp * .12, lp - l);
    color = mix(color, color * warm, hi * T_WARMTH);
    color = mix(color, color * cool, lo * T_COOLNESS);
    // The water's own colour, faint: where the eye looks down into it, near at
    // hand, the body shows a cool blue-green; out where it only mirrors the
    // sky it is the page's grey. Read from the eye's angle alone, so it lies
    // still under the waves, a gradient from the foot of the view to clear.
    float down = smoothstep(.05, .42, eye.y);
    return color * mix(vec3(1.0), T_NATURAL, down * T_NATURAL_AMOUNT);
  }
`,_a=`
  varying vec3 vWorld;
  void main() {
    // An uninterrupted water plane. Fine wave normals are evaluated per pixel,
    // so expanding the lake cannot make its ripple detail coarser.
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ba=`
  ${tt}
  ${Sn}
  ${ta}
  ${fa}
  varying vec3 vWorld;
  void main() {
    vec2 p = vWorld.xz;
    vec2 flow;
    vec3 n = pondSurfaceNormal(p, flow);
    vec3 eye = normalize(cameraPosition - vWorld);
    // Keep distant folds legible long enough to establish scale, then lose
    // them gradually into the sky instead of ending the water nearby.
    vec3 color = pondAboveColor(p, pondSurfaceColor(p, flow, n, eye), n, eye);
    color = pondPigment(p, n, eye, color);
    // naming: the memory's colour round its reflection (0 elsewhere)
    color = namingLake(color, n);
    // Screen-space paper grain stays fine at the horizon as well as nearby.
    color += (hash(gl_FragCoord.xy) - .5) * T_GRAIN;
    // Dissolve into the sky at the horizon as the recording's water does
    // (DescentPrototype's waterFragment, 140–400; was 600–1400, 2026-11-01),
    // so naming's horizon is the same soft meeting with the backdrop.
    gl_FragColor = vec4(color, 1.0 - smoothstep(140.0, 400.0, -p.y));
  }
`,Zt=e=>e.z>-100&&e.z<18,Ea=.72,Na=.94,Qt=(e,t,n)=>{const a=Math.max(0,Math.min(1,(n-e)/(t-e)));return a*a*(3-2*a)},_n=1.5,bn=.12,Ne=.07,it=.025,Aa=.34,Pa=`
  ${tt}
  uniform vec4 uSphere;
  uniform vec3 uCenter;
  uniform float uTap;
  uniform float uProgress;
  varying vec3 vNormal;
  varying vec3 vWorld;
  void main() {
    // the water under its centre, read once, so it moves as one body
    vec3 centre = rippleField(uCenter.xz);
    vec2 at = uCenter.xz + centre.yz * ${bn};
    float water = swellFrom(centre, uCenter.xz) + centre.x;
    // sits a little into the water; pressed, it is held most of the way under
    float sit = uSphere.x * mix(uSphere.y, uSphere.z, uTap);
    vec3 world = vec3(at.x, water * ${_n} + sit, at.y) + position * uSphere.x;
    vNormal = normalize(position);
    vWorld = world;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`,Ia=`
  uniform float uOpacity;
  uniform float uSphereSoft;
  varying vec3 vNormal;
  varying vec3 vWorld;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(cameraPosition - vWorld);
    // its own light: evenly white, no shading on it. Out of focus: it thins toward its silhouette as
    // the surface turns from the eye — up to 1, uSphereSoft is how much of the way in that reaches;
    // past 1 the fall-off itself flattens (raised to uSphereSoft), so the dot reads as a blurred light
    float facing = clamp(dot(n, v), 0.0, 1.0);
    float soft = uSphereSoft <= 0.0 ? 1.0
      : uSphereSoft <= 1.0 ? smoothstep(0.0, uSphereSoft, facing)
      : pow(smoothstep(0.0, 1.0, facing), uSphereSoft);
    gl_FragColor = vec4(vec3(1.0), uOpacity * soft);
  }
`,La=`
  ${tt}
  uniform vec4 uSphere;
  uniform vec3 uCenter;
  uniform float uTap;
  varying vec2 vLocal;
  void main() {
    // a unit disc, drawn out to the glow's reach
    vLocal = position.xy * uSphere.x * uSphere.w;
    vec3 centre = rippleField(uCenter.xz);
    vec2 at = uCenter.xz + centre.yz * ${bn};
    float water = swellFrom(centre, uCenter.xz) + centre.x;
    float sit = uSphere.x * mix(uSphere.y, uSphere.z, uTap);
    vec4 view = viewMatrix * vec4(at.x, water * ${_n} + sit, at.y, 1.0);
    view.xy += vLocal;
    gl_Position = projectionMatrix * view;
  }
`,Da=`
  uniform vec4 uSphere;
  uniform vec4 uGlow;
  uniform float uOpacity;
  uniform float uTap;
  uniform float uTime;
  varying vec2 vLocal;
  void main() {
    float r = length(vLocal);
    float radius = uSphere.x, reach = uSphere.x * uSphere.w;
    float haloWidth = uGlow.w > 0.0 ? uGlow.w : 3.6;
    float glow = exp(-pow(r / (radius * 1.7), 2.0)) * uGlow.x + exp(-pow(r / (radius * haloWidth), 2.0)) * uGlow.y;
    float edge = 1.0 - smoothstep(reach * .7, reach, r);
    float breath = .94 + .06 * sin(uTime * 1.4);
    gl_FragColor = vec4(vec3(1.0), glow * edge * breath * mix(1.0, uGlow.z, uTap) * uOpacity);
  }
`;function Ra({arrival:e,reducedMotion:t,touch:n,cursorRef:a,holdRef:s,hintRef:l,hintRevealRef:h,promptRefs:d,cueRef:u,onReady:m,lifeReady:g=!0,promptRipples:_=!0,sinkRef:b,sinkTargetRef:Y,cameraLift:te=0,lookLift:K=0,sharedWaves:R}){const{camera:p,size:W,gl:$}=je(),T=o.useRef(0),Q=o.useRef(!1),F=o.useRef(0),k=o.useRef(0),j=o.useRef(null),E=o.useRef(-1),O=o.useRef(null),V=o.useRef(null),H=o.useRef(0),re=o.useRef(-99),N=o.useMemo(()=>new B(0,.03,-4),[]),w=o.useMemo(()=>new B,[]),M=o.useMemo(()=>new wo,[]),z=o.useMemo(()=>new Re,[]),A=o.useMemo(()=>new vo(new B(0,1,0),0),[]),v=o.useMemo(()=>new B,[]),G=o.useMemo(()=>new B,[]),q=o.useMemo(()=>({uTime:{value:0},uDrops:{value:Array.from({length:Ge},()=>new S(0,0,0,0))},uTrails:{value:Array.from({length:Ie},()=>new S)},uTrailControls:{value:Array.from({length:Ie},()=>new S)},uTrailTimes:{value:Array.from({length:Ie},()=>new Re(-99,0))},uSheetDrop:{value:new S(0,0,0,0)},uSheetShape:{value:new S(1,1,1,0)},...ea(),...Se}),[]),r=R??q,c=o.useMemo(()=>({uProgress:{value:0},uOpacity:{value:0},uTime:r.uTime,uDrops:r.uDrops,uTrails:r.uTrails,uTrailControls:r.uTrailControls,uTrailTimes:r.uTrailTimes,uSheetDrop:r.uSheetDrop,uSheetShape:r.uSheetShape,uHold:r.uHold,uCenter:{value:new B},uTap:{value:0},uSphereSoft:{value:0},uSphere:{value:new S},uGlow:{value:new S},...bt}),[r]);return o.useEffect(()=>{if(!R)return Vt({glsl:`${tt}
${Sn}`,uniforms:r,camera:p,canvas:$.domElement}),()=>Vt(null)},[R,r,p,$]),o.useEffect(()=>{const x=y=>{y.preventDefault(),m()};return $.domElement.addEventListener("webglcontextlost",x),()=>$.domElement.removeEventListener("webglcontextlost",x)},[$,m]),un((x,y)=>{if(R?T.current=R.uTime.value:(!document.hidden&&!t&&(T.current+=Math.min(y,.05)),r.uTime.value=T.current),R||(ua(t?1:e,(b==null?void 0:b.current)??0,(Y==null?void 0:Y.current)??null,p.position,G,te,K),p.lookAt(G),p.updateMatrixWorld()),Q.current||(Q.current=!0,m()),!R){const L=Se.uNameTintShape.value;L.z=$.domElement.width,L.w=$.domElement.height}const C=u.current,X=Pe[C.index];if(_&&r.uDrops.value[0].set(W.width<600?0:X.x,X.z,t?-1.5:T.current-C.age,g&&pe().prompts.ripples?C.ripple:0),n&&n.serial!==E.current&&(E.current=n.serial,re.current=T.current,M.setFromCamera(new Re(n.x*2-1,1-n.y*2),p),M.ray.intersectPlane(A,v)&&Zt(v))){const L=(n.strength??1.5)+(n.slow?De:0);r.uDrops.value[1+F.current++%(Ge-1)].set(v.x,v.z,T.current,L*(n.soft?-1:1))}const we=W.width<600?0:Pe[0].x,le=Math.hypot(p.position.x-we,p.position.y-.12,p.position.z-Pe[0].z);Pe.forEach((L,ce)=>{const ne=d.current[ce];if(!ne)return;const Te=W.width<600?0:L.x;w.set(Te,.12,L.z).project(p);const oe=(w.x*.5+.5)*W.width,f=(-w.y*.5+.5)*W.height,P=Math.min(1,le/Math.hypot(p.position.x-Te,p.position.y-.12,p.position.z-L.z));ne.style.transform=`translate(-50%, -100%) translate(${oe}px, ${f}px) scale(${P})`});const J=pe().sphere;c.uSphere.value.set(J.radius,J.sit,J.pressed,J.reach),c.uGlow.value.set(J.glow,J.halo,J.pressedGlow,J.haloWidth??3.6),c.uSphereSoft.value=J.soft??0;const se=a==null?void 0:a.current,I=l==null?void 0:l.current,ve=(s==null?void 0:s.current)??0;c.uProgress.value=ve,ve>0&&T.current-re.current>Ne&&(re.current=T.current-Ne);const ee=r.uHold.value;ve>0&&!t?(ee.w<T.current&&(ee.z=T.current),ee.set(N.x,N.z,ee.z,1e6)):ee.w>T.current+1e3&&(ee.w=T.current);const ae=T.current-re.current;let he=0;if(ae>=0&&ae<Ne){const L=ae/Ne;he=L*(2-L)}else ae>=Ne&&ae<Ne+it?he=1:ae>=0&&(he=1-Qt(Ne+it,Ne+it+Aa,ae));c.uTap.value=t?ve>0?1:0:he;let ie=0,xe=0,_e=null;if(se&&(z.set(se.x*2-1,1-se.y*2),M.setFromCamera(z,p),M.ray.intersectPlane(A,v)&&Zt(v))){N.set(v.x,.03,v.z);const L=Math.hypot(p.position.x-v.x,p.position.y-.03,p.position.z-v.z);xe=Math.min(1,le/L),ie=g?Qt(Ea,Na,xe):0,!t&&e===1&&ie>.05&&(_e={x:v.x,z:v.z,time:T.current})}const be=ra(j.current,_e);if(j.current=be.anchor,be.segment){const L=k.current++%Ie,{from:ce,control:ne,to:Te,strength:oe}=be.segment;r.uTrails.value[L].set(ce.x,ce.z,Te.x,Te.z),r.uTrailControls.value[L].set(ne.x,ne.z,ce.time,Te.time),r.uTrailTimes.value[L].set(T.current,oe)}H.current+=(ie-H.current)*(1-Math.exp(-(t?18:7)*Math.min(y,.05)));const me=H.current;if(c.uOpacity.value=me,c.uCenter.value.copy(N),O.current&&(O.current.visible=me>.01),V.current&&(V.current.visible=me>.01),I){const L=(h==null?void 0:h.current)??0,ce=e*L*me;if(ce<=.01)I.style.opacity="0",I.style.filter="blur(6px)";else{const ne=N,Te=Math.hypot(p.position.x-ne.x,p.position.y-ne.y,p.position.z-ne.z),oe=xe||Math.min(1,le/Te),f=.07+.26*oe;w.set(ne.x+f,.03,ne.z+f*.7).project(p),I.style.opacity=String(ce),I.style.filter=t||L===1?"none":`blur(${(1-L)*6}px)`,I.style.transform=`translate(${(w.x*.5+.5)*W.width}px, ${(-w.y*.5+.5)*W.height}px) scale(${oe})`}}}),i.jsxs(i.Fragment,{children:[i.jsx(Sa,{waves:r,cueRef:u,active:_&&g&&!t,narrow:W.width<600}),!R&&i.jsxs("mesh",{rotation:[-Math.PI/2,0,0],position:[0,0,-900],children:[i.jsx("planeGeometry",{args:[2e3,2e3]}),i.jsx("shaderMaterial",{transparent:!0,vertexShader:_a,fragmentShader:ba,uniforms:r})]}),i.jsxs("mesh",{ref:O,visible:!1,renderOrder:2,frustumCulled:!1,children:[i.jsx("circleGeometry",{args:[1,40]}),i.jsx("shaderMaterial",{transparent:!0,depthTest:!1,depthWrite:!1,side:xo,vertexShader:La,fragmentShader:Da,uniforms:c})]}),i.jsxs("mesh",{ref:V,visible:!1,renderOrder:3,frustumCulled:!1,children:[i.jsx("sphereGeometry",{args:[1,32,16]}),i.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,vertexShader:Pa,fragmentShader:Ia,uniforms:c})]})]})}class ka extends o.Component{constructor(){super(...arguments);It(this,"state",{failed:!1})}static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?this.props.fallback:this.props.children}}function Ma({onReady:e,cueRef:t}){const n=o.useRef(null);return o.useEffect(e,[e]),o.useEffect(()=>{let a=0;const s=()=>{if(n.current){const l=t.current,h=Math.max(0,l.age);n.current.style.opacity=String(l.ripple*Math.exp(-h*.23)),n.current.style.transform=`perspective(500px) rotateX(68deg) scale(${.005+h*.16})`}a=requestAnimationFrame(s)};return a=requestAnimationFrame(s),()=>cancelAnimationFrame(a)},[t]),i.jsx("div",{"aria-hidden":!0,style:{position:"absolute",inset:0,background:`linear-gradient(${an} 28%, ${on} 49%, ${nn} 100%)`},children:i.jsx("div",{ref:n,style:{position:"absolute",inset:"38% -30% -50%",transformOrigin:"50% 30%",transform:"perspective(500px) rotateX(68deg) scale(.005)",background:"radial-gradient(ellipse at 50% 30%, transparent 26%, #e6edeb22 29%, transparent 32%, transparent 35%, #e6edeb33 38%, transparent 41%, transparent 44%, #e6edeb55 47%, transparent 50%)"}})})}function Oa(e){const t=i.jsx(Ma,{onReady:e.onReady,cueRef:e.cueRef});return i.jsx(ka,{fallback:t,children:i.jsxs(go,{camera:{...sa,position:[0,2.2,10]},dpr:[1,Hn],gl:{antialias:!0,alpha:!0},fallback:t,onCreated:({gl:n})=>{n.debug.checkShaderErrors=Cn},style:{position:"absolute",inset:0},children:[i.jsx(da,{}),i.jsx(Ra,{...e})]})})}function En({heading:e,scene:t,actions:n,headingRef:a,headingStyle:s,actionsStyle:l,style:h,headingTop:d=ye.headingTop,actionBottom:u=ye.actionBottom}){return i.jsxs("div",{"data-flow-grid":!0,style:{position:"absolute",inset:0,display:"grid",gridTemplateColumns:"var(--chrome-inset, 20px) minmax(0, 1fr) var(--chrome-inset, 20px)",gridTemplateRows:`[navigation] ${ye.navigationHeight}px [space] calc(${d} - ${ye.navigationHeight}px) [heading] max-content [scene] minmax(0, 1fr) [actions] max-content [footer] ${u}`,pointerEvents:"none",zIndex:30,...h},children:[i.jsx("div",{ref:a,"data-flow-heading":!0,style:{gridColumn:2,gridRow:"heading",justifySelf:"center",alignSelf:"start",width:"100%",maxWidth:ye.headingWidth,textAlign:"center",...s},children:e}),t&&i.jsx("div",{"data-flow-scene":!0,style:{gridColumn:2,gridRow:"scene",position:"relative",minHeight:0},children:t}),i.jsx("div",{"data-flow-actions":!0,style:{gridColumn:2,gridRow:"actions",justifySelf:"center",alignSelf:"end",display:"flex",justifyContent:"center",minHeight:ye.actionHeight,pointerEvents:n?"auto":"none",...l},children:n})]})}function za(e){if(!e.vesselId)return;const t=$n.findIndex(a=>a.id===e.vesselId),n=t>=0?Un()[t]:void 0;return n?{form:n.form,morph:n.morph}:void 0}const Nn=[{title:"designX 24!",year:"2024",transcript:["24年的夏天，我在XA认识了几个特有意思的朋友。","我们当时一起做助教，还住同一个宿舍。","那两周特别开心。","我们经常聊设计，我总能学到新的东西。","现在想起来，觉得那段时间给了我很多动力。","后来我们还一起做了一些项目，包括现在这个作品。","太神奇了，没想到后来还能一起做这么多事情，希望以后也能一直这样啊。"].join(" ")},{title:"that midnight parking lot",year:"",vesselId:"8",transcript:"I remember this one night last spring when him and I went for a drive around LA. It was midnight, and we didn't really have anywhere to go. We stopped at this parking lot overlooking the city, listening to music with the windows down. We were talking how weird it felt that everyone was figuring out what to do next. I don't remember how long we stayed, but I still think about that night sometimes."},{title:"東京で創った日",year:"2026",vesselId:"7",transcript:["先月、ずっと憧れていたデザイナーに会うために、東京まで行きました。","東京の街を歩きながら、アイデアを話したり、一緒に撮影をしたりして、忘れられない一日になりました。","こんなに自然にアイデアが生まれるなんて、すごく不思議でした。","やっぱり、クリエイティブな人たちはもっと会って、一緒に何かを作るべきだなって思いました。"].join(" ")}];function Fa({busy:e,error:t,onStart:n,onSkip:a,onMemory:s,onClose:l}){const[h,d]=o.useState(!0),u=Qe();return i.jsxs(jn,{open:h,onClose:()=>{e||d(!1)},onExited:l,labelledBy:"recording-instructions-title",closeDisabled:e,align:"start",children:[i.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:Wn},children:[i.jsx("h2",{id:"recording-instructions-title",style:Gn,children:u.hearTitle}),i.jsxs("div",{id:"recording-instructions-body",className:"nijimuPaneBody",style:Rt,children:[i.jsx("p",{children:u.hearBody1}),i.jsx("p",{children:u.hearBody2})]}),t&&i.jsx("p",{role:"alert",style:Rt,children:t})]}),i.jsxs(qn,{children:[i.jsx(kt,{primary:!0,mark:i.jsx(Kn,{}),label:e?u.openingMic:u.allowMic,onClick:n,disabled:e}),i.jsxs("div",{style:{position:"relative"},children:[i.jsx(kt,{mark:i.jsx(Bn,{}),label:u.skipToSample,onClick:()=>a(),disabled:e}),s&&i.jsx("span",{style:{position:"absolute",right:30,top:"50%",transform:"translateY(-50%)",display:"flex",gap:2},children:Nn.map((m,g)=>i.jsx("button",{type:"button",className:"nijimuDemoPick",disabled:e,"aria-label":u.beginWith(m.title),title:m.title,onClick:()=>s(g),children:g+1},g))})]})]}),i.jsx("style",{children:`
        .nijimuDemoPick {
          border: 0; background: transparent; padding: 4px 5px; cursor: pointer;
          font-family: ${pt}; font-size: 10px; line-height: 1; color: ${Yn.body};
          opacity: .45; transition: opacity 160ms ease;
          font-variant-numeric: tabular-nums;
        }
        .nijimuDemoPick:disabled { cursor: default; opacity: .2; }
        @media (hover: hover) { .nijimuDemoPick:not(:disabled):hover { opacity: 1; } }
        .nijimuDemoPick:focus { outline: none; }
        .nijimuDemoPick:focus-visible { opacity: 1; box-shadow: 0 0 0 1px rgba(123, 123, 135, 0.35); }
      `})]})}const Ha=typeof window<"u"&&new URLSearchParams(window.location.search).has("demo"),Ca=.35,$a=.5,Jt=.9,lt=.7,Ua=1900,Xe=500,en={margin:0,fontFamily:yt,fontSize:eo,lineHeight:1.45,color:He};function ja({reducedMotion:e=!1,onVoicePulse:t}){const n=Qe(),a=Tt(),s=rn(),l=sn(),h=s.state??null,d=h==null?void 0:h.focus,[u,m]=o.useState(e),[g,_]=o.useState(!1),[b,Y]=o.useState(!1),[te,K]=o.useState(!1),[R,p]=o.useState(!1),[W]=o.useState(()=>Vn(h)??Xn()),$=o.useRef(null),T=o.useRef(zt()),Q=o.useRef(new Set),F=o.useRef(!1),k=o.useRef(t);k.current=t;const j=o.useCallback(()=>{F.current=!1,Q.current.forEach(w=>window.clearTimeout(w)),Q.current.clear()},[]),E=ho({onVoicePeak:w=>{if(F.current)for(const M of T.current(w,performance.now())){const z=()=>{var v;if(!F.current)return;const A={...po($.current),strength:M.strength};$.current=A,(v=k.current)==null||v.call(k,A)};if(M.delayMs===0)z();else{const A=window.setTimeout(()=>{Q.current.delete(A),z()},M.delayMs);Q.current.add(A)}}},onStop:w=>{if(j(),!w){K(!0);return}const M=fo(w);_(!0),setTimeout(()=>{a(Ot+s.search,{state:{transcriptionId:M,shape:{form:W},...d?{focus:d}:{}}})},Xe)}});F.current=E.isRecording&&!e&&!g,o.useEffect(()=>{(!E.isRecording||e||g)&&j()},[E.isRecording,e,g,j]),o.useEffect(()=>j,[j]);const O=te?n.recordFailed:E.error==="not-allowed"?n.micOff:E.error==="unsupported"?n.micUnsupported:E.error==="failed"?n.micFailed:null;o.useEffect(()=>{if(e)return;const w=setTimeout(()=>m(!0),Ua);return()=>clearTimeout(w)},[e]);const V=async()=>{if(!(R||g)){K(!1),p(!0),m(!0),T.current=zt();try{await E.start()}finally{p(!1)}}},H=w=>{if(g)return;Y(!0),_(!0);const M=w?za(w):void 0;setTimeout(()=>{a(Ot+s.search,{state:{shape:{form:W},...d?{focus:d}:{},...w?{transcript:w.transcript,suggestedTitle:w.title,...w.year?{suggestedYear:w.year}:{},...M?{fixedShape:M}:{}}:{}}})},Xe)},re=w=>({opacity:w&&!g?1:0,transition:"opacity 0.9s ease"}),N={opacity:g?0:1,transition:`opacity ${Xe}ms ease`};return!E.isRecording&&(!g||b)?i.jsx("div",{style:{opacity:g?0:1,transition:`opacity ${Xe}ms ease`,pointerEvents:g?"none":void 0},children:i.jsx(Fa,{busy:R,error:O,onStart:V,onSkip:()=>H(),onMemory:Ha?w=>H(Nn[w]):void 0,onClose:()=>a(ln,{state:h})})}):i.jsxs("div",{className:"absolute inset-0 pointer-events-none",style:{zIndex:30},children:[i.jsx("style",{children:`
        ${To}
        @keyframes puddleRecIn {
          from { opacity: 0; filter: blur(4px); }
          to { opacity: 1; filter: none; }
        }
      `}),i.jsx(En,{headingStyle:{maxWidth:"none"},heading:i.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:28,...N},children:[i.jsx("div",{style:{margin:0,width:"100%",textAlign:"center",color:He,fontFamily:yt,fontSize:l?Zn.labelSize:Qn.fontSize,lineHeight:1.45},children:i.jsx(nt,{text:n.speakAboutMemory,seed:41,animate:!e,delay:Ca,sweep:$a,wrap:!0,soft:!0},n.speakAboutMemory)}),i.jsx("div",{style:{fontFamily:Mt.fontFamily,fontSize:Mt.fontSize,width:Jn},children:i.jsxs("div",{style:{...en,fontSize:St,lineHeight:1.6,textAlign:"center"},children:[i.jsx(nt,{text:n.recordNote1,seed:53,animate:!e,delay:Jt,sweep:lt,wrap:!0,soft:!0},n.recordNote1),i.jsx(nt,{text:n.recordNote2,seed:59,animate:!e,delay:Jt+lt,sweep:lt,wrap:!0,soft:!0},n.recordNote2)]})})]}),actionBottom:ye.surfaceActionBottom,actionsStyle:{pointerEvents:u&&!g?"auto":"none",...re(u)},actions:!E.isRecording&&!g?i.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",gap:22},children:[i.jsx(Ct,{label:te?n.recordAgain:n.record,onClick:V,style:{width:"9em",justifyContent:"center"}}),i.jsx("span",{"aria-hidden":!0,style:{width:1,height:"1em",background:"rgba(123, 123, 135, 0.45)",flexShrink:0}}),i.jsx(Ct,{label:n.sampleStory,onClick:()=>H(),style:{width:"9em",justifyContent:"center"}})]}):i.jsx(Do,{label:n.stop,icon:i.jsx("svg",{width:"14",height:"14",viewBox:"0 0 20 20",fill:"none","aria-hidden":!0,children:i.jsx("rect",{x:"4",y:"4",width:"12",height:"12",rx:"2",fill:He})}),onClick:()=>{j(),E.stop()}})}),(E.isRecording||O)&&i.jsx("p",{role:O?"alert":"timer","aria-label":O?void 0:n.recordingDuration,style:{...en,position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",width:"min(28em, calc(100% - 40px))",textAlign:"center",fontVariantNumeric:"tabular-nums",opacity:!u||g?0:1,transition:"opacity 0.4s ease",pointerEvents:"none",animation:e?"none":"puddleRecIn 700ms ease backwards"},children:O??n.recordingTimer(`${Math.floor(E.duration/60)}:${String(E.duration%60).padStart(2,"0")}`,E.secondsLeft)})]})}const ge=(e,t,n)=>{const a=Math.max(0,Math.min(1,(n-e)/(t-e)));return a*a*(3-2*a)};function ir(e){const t=Number.isFinite(e)?e:0,n=ge(.04,.46,t),a=Math.max(0,Math.min(1,(t-.52)/.48));return{incident:n,shafts:ge(0,.4,t),radiance:n*.7*a**4,atmosphere:.55*(.18*ge(.22,.58,t)+.82*a**2),blur:12*ge(.58,.98,t)**1.3,ray:ge(.52,.66,t),rayFill:ge(.52,.84,t),bloom:ge(.64,1,t)**2,exposure:ge(.52,1,t),handoff:ge(.96,1,t)}}function Wa(e){return 22*ge(.74,.9,Number.isFinite(e)?e:0)}const lr=`
  ${vn}
  uniform float uAscentIncident;
  uniform float uAscentRadiance;
  uniform float uAscentAtmosphere;
  uniform vec3 uMemoryPosition;
  float ascentIllumination(vec3 p, vec3 normal) {
    vec3 light = pondTransmittedLight();
    float facing = max(0.0, dot(normal, light));
    // Refracted light catches the crown first, then transmits through the body.
    // Broad normal shading preserves the folds instead of painting a white disk.
    float crown = smoothstep(-.6, .65, p.y - uMemoryPosition.y);
    float transmission = .12 + .24 * uAscentIncident;
    return (transmission + facing * .85) * (.4 + .6 * crown);
  }
`,cr=`
  uniform float uAscentRay;
  uniform float uAscentRayFill;
  uniform float uMemoryRadius;
  float ascentInterior(vec3 world, vec3 normal) {
    if (uAscentRay < .001 || dot(normal, cameraPosition - world) <= 0.0) return 0.0;
    float radius = max(.1, uMemoryRadius);
    vec3 direction = normalize(world - cameraPosition);
    vec3 entry = (world - uMemoryPosition) / radius;
    float travel = max(0.0, -2.0 * dot(entry, direction));
    vec3 light = pondTransmittedLight();
    float width = .045 + .50 * pow(uAscentRayFill, 3.0);
    float tip = 1.05 - 2.2 * uAscentRayFill;
    float gathered = 0.0;
    for (int i = 0; i < 16; i++) {
      vec3 q = entry + direction * travel * (float(i) + .5) / 16.0;
      float along = dot(q, light);
      vec3 across = q - light * along;
      float core = exp(-dot(across, across) / (2.0 * width * width));
      float filling = smoothstep(tip - .16, tip + .12, along);
      float inside = 1.0 - smoothstep(.72, 1.0, length(q));
      gathered += core * filling * inside;
    }
    return gathered * travel / 16.0 * uAscentRay * .45;
  }
`,Ga=null,qa=null,ct=420,ut=22,ht=.3,dt=22,ft=3;function Ka(e,t,n){const a=Ae(e/Ro),s={...t};for(const l of Object.keys(s))s[l]=t[l]+(n[l]-t[l])*a;return s}const Ae=e=>Math.min(1,Math.max(0,e)),Oe=e=>{const t=Ae(e);return t*t*(3-2*t)};function Ba(){const[e,t]=o.useState(()=>({w:window.innerWidth,h:window.innerHeight}));return o.useEffect(()=>{const n=()=>t({w:window.innerWidth,h:window.innerHeight});return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)},[]),e}function Ya({session:e,reducedMotion:t=!1,sinkRef:n,onSaved:a,backRef:s}){const l=Qe(),h=Tt(),d=hn(),{artifactLift:u,artifactScale:m,textLift:g,fieldGap:_,passageGap:b}=d.layout,Y=`${u}vh`,te=`${g}vh`,K=o.useRef(Y);K.current=Y;const R=Ba(),p=to(R.w,R.h),W=`max(24px, calc(50% - ${p.size/2}px - ${ye.namingArtifactRaise}))`,[$,T]=o.useState(0),{state:Q}=e,F=o.useRef(null),k=o.useRef(null),j=o.useRef(null),E=o.useRef(null),O=o.useRef(null),V=o.useRef(null),H=(Q.transcript??"").trim(),re=sn(),N="",[w,M]=o.useState(!1),z=o.useMemo(()=>w?{id:e.draftId,transcript:H}:null,[w,e.draftId,H]),A=re&&H?()=>M(!0):void 0,v=o.useRef(null),G=o.useRef(!1),[q]=o.useState(()=>Q.rise===!0&&!t&&!!n),r=o.useRef(!1),c=o.useMemo(()=>yo(no(e)),[e]),x=o.useMemo(()=>So(c.form,c.tune.morph),[c]),y=o.useMemo(()=>Ka(c.tune.haze,d.light,d.lightFar),[c,d.light,d.lightFar]),U=d.room,C=d.layout.viewPitch,X=o.useMemo(()=>_o({...c.tune,...y,pitch:C}),[c,y,C]),we=o.useSyncExternalStore(ya,Xt,Xt),le=o.useMemo(()=>{if(!we)return;const f=d.reflection;return{strength:f.strength,fall:f.fall,gap:f.gap,soft:f.soft,room:f.room,water:{smear:f.smear,ripple:f.ripple,stretch:f.stretch,fresnel:f.fresnel,smooth:f.smooth,tint:f.tint,darken:f.darken,color:pe().surface.paper,surface:we,contact:f.contact,contactSharp:f.contactSharp,contactStrength:f.contactStrength,onContact:(P,D)=>{ae.current={x:P,y:D}}}}},[d.reflection,we]),J=o.useSyncExternalStore(bo,Ft,Ft),se=o.useMemo(()=>J?Eo(e):null,[J,e]),I=o.useRef(null),[ve,ee]=o.useState(void 0);o.useEffect(()=>{var de;if(!J){I.current=null,ee(void 0);return}const f=((de=ie.current)==null?void 0:de.offsetWidth)||Ht;ee(Math.min(8,No*Ht/f));let P=0,D=0;const Z=()=>{if(++P<5){D=requestAnimationFrame(Z);return}I.current=Lo};return D=requestAnimationFrame(Z),()=>cancelAnimationFrame(D)},[J]);const ae=o.useRef(null),he=o.useMemo(()=>c.tune.memoryTintAmount>0?{l:c.tune.memoryTintLight,c:c.tune.memoryTintChroma,h:c.tune.memoryTintHue}:null,[c]),ie=o.useRef(null),xe=o.useRef(0),_e=o.useRef(q?0:1),be=o.useRef(0),me=f=>{const P=Bt(f);F.current&&(F.current.style.opacity=String(P)),O.current&&(O.current.style.opacity=String(1-Oe(f/.4)))},L=f=>{V.current&&(V.current.style.opacity=String(f))},ce=(f,P,D=0)=>{xe.current=f,_e.current=P,be.current=D;const Z=j.current;Z&&(Z.style.transform=`translateY(calc(${f*ut}vh - ${K.current}))`,Z.style.opacity=String(Ae(P)),Z.style.filter=D>.02?`blur(${D.toFixed(2)}px)`:"")},ne=f=>{const P=k.current;if(!P)return;P.style.opacity=String(Ae(f));const D=f>.002?`blur(${(dt*f).toFixed(1)}px)`:"";P.style.backdropFilter=D,P.style.setProperty("-webkit-backdrop-filter",D)};o.useEffect(()=>{const f=d.lake;let P=0;const D=()=>{const Z=ie.current;wa(he,f),xa(Ae(_e.current)*(1-Ae(xe.current))),Z&&va(Z.getBoundingClientRect(),ae.current,window.innerWidth,window.innerHeight,f),P=requestAnimationFrame(D)};return D(),()=>{cancelAnimationFrame(P),Ta()}},[he,d.lake]),o.useLayoutEffect(()=>{const f=()=>{const P=O.current,D=E.current,Z=D==null?void 0:D.offsetParent;if(!P||!D||!Z)return;const de=Z.offsetTop+D.offsetTop,Ee=P.offsetTop+P.offsetHeight;T(Math.max(0,de-_-Ee))};return f(),window.addEventListener("resize",f),()=>window.removeEventListener("resize",f)},[p.size,R.w,R.h,_,m]),o.useLayoutEffect(()=>{if(!q||!n)return;n.current=ht,me(ht),ne(1),L(0),ce(ft/ut,0,dt*.4);let f=performance.now(),P=0;const D=Z=>{!document.hidden&&r.current&&(P+=Math.min(50,Z-f)),f=Z;const de=Math.min(1,P/ca),Ee=Oe(de),$e=ht*(1-Ee);if(n.current=$e,me($e),ne(1-Ee),ce((1-Ee)*ft/ut,Oe(de/.7),dt*.4*(1-Ee)),L(Oe(de)),de>=1){v.current=null;return}v.current=requestAnimationFrame(D)};v.current=requestAnimationFrame(D)},[q,n]),o.useEffect(()=>()=>{v.current&&cancelAnimationFrame(v.current),n&&(n.current=0)},[n]);const oe=Ao(e,t,{actionsInGrid:!0,onSaved:f=>{G.current=!0,a(f)},onExit:f=>{if(G.current)return;G.current=!0;const P=()=>h(so.color,{state:io({...f,memoryId:f.memoryId??e.draftId})});if(t||!n){P();return}v.current&&cancelAnimationFrame(v.current);const D=n.current,Z=xe.current,de=_e.current,Ee=be.current;ne(0);let $e=performance.now(),qe=0;const Nt=At=>{document.hidden||(qe+=Math.min(50,At-$e)),$e=At;const ke=D+(1-D)*Ae((qe-ct)/Ze.durationMs);n.current=ke,me(ke);const In=Oe(ke),Pt=1-Ae(qe/ct);if(ce(Math.max(Z,In),de*(1-Bt(ke)),Math.max(Ee*(1-Oe(qe/ct)),Wa(ke))),O.current&&(O.current.style.opacity=String(Pt)),L(Pt),ke>=1){v.current=null,P();return}v.current=requestAnimationFrame(Nt)};v.current=requestAnimationFrame(Nt)}});return o.useEffect(()=>{if(s)return s.current=()=>oe==null?void 0:oe.exit(),()=>{s.current=null}}),oe?i.jsxs("div",{className:"absolute inset-0 select-none",style:{zIndex:30,pointerEvents:"none"},children:[Ga,qa,q&&i.jsx("div",{ref:k,"aria-hidden":!0,style:{position:"fixed",inset:0,zIndex:2,pointerEvents:"none",background:oo,opacity:1}}),i.jsx(En,{headingRef:O,heading:oe.caption,scene:i.jsxs("div",{ref:E,style:{position:"absolute",top:W,bottom:12,left:0,right:0,display:"flex",flexDirection:"column",alignItems:"center",gap:0},children:[N,i.jsx("div",{style:{flex:"1 1 0",minHeight:0,width:"100%"},children:i.jsx("div",{ref:j,...A?{role:"button",tabIndex:0,"aria-label":l.beingMadeRead,onKeyDown:f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),A())}}:{role:"img","aria-label":l.beingMade},style:{position:"relative",height:"100%",maxHeight:p.size*m,maxWidth:"100%",aspectRatio:"1",margin:"0 auto",transform:q?`translateY(calc(${ft}vh - ${Y}))`:`translateY(${-u}vh)`,opacity:q?0:1,willChange:"transform, opacity, filter",pointerEvents:"auto",zIndex:1},children:i.jsx("div",{ref:ie,style:{position:"absolute",inset:`${(1-x)*50}%`},children:i.jsx(Po,{cacheKey:`${e.draftId}|naming|${ao(c.form)}|${c.tune.morph}`,form:c.form,morph:c.tune.morph,photoUrl:c.url||void 0,seed:c.seed,tune:se?se.tune:X,room:se?se.room:U,glassMode:c.mode,sheetMode:c.sheetMode,face:c.face,sheetSize:c.tune.sheetSize,onReady:()=>{r.current=!0},focused:!0,still:!1,frameloop:"always",reflection:se?void 0:le,dpr:ve,capture:I,onPick:A})})})})]}),actions:oe.actions,actionsStyle:{transform:`translateY(-${ye.surfaceActionLift})`,position:"relative",zIndex:2},headingStyle:{opacity:q?0:1,display:"flex",justifyContent:"center",position:"relative",zIndex:3,transform:`translateY(calc(${$}px - ${te}))`,"--naming-field":"min(40em, calc(100vw - 40px))"},style:{zIndex:1,opacity:oe.saveDialogOpen?0:1,pointerEvents:oe.saveDialogOpen?"none":void 0,transition:t?void 0:"opacity 600ms ease"}}),re&&H&&i.jsx("div",{style:{pointerEvents:"auto"},children:i.jsx(Io,{memory:z,onClose:()=>M(!1)})}),i.jsx("div",{ref:F,"aria-hidden":!0,style:{position:"fixed",inset:0,zIndex:0,background:ro,opacity:0,pointerEvents:"none"}})]}):null}const Va=null;function Xa({arrival:e=1,active:t=!0,reducedMotion:n=!1,recording:a=!1,naming:s=null,onReady:l,onLeave:h,onNamingSaved:d,namingBackRef:u,covered:m=!1,renderScene:g}){const _=Qe(),b=Tt(),Y=rn(),te=Uo(),K=hn().layout,R=m||a||!!s,p=o.useRef(0),[W,$]=o.useState(null),T=o.useRef([]),Q=o.useRef($t(-Ce)),F=o.useRef(null),k=o.useRef(null),j=o.useRef(null),E=o.useRef(null),O=o.useRef(0),V=o.useRef(0),[H,re]=o.useState(()=>R||Mo()),N=t&&e===1&&!R,w=o.useCallback(()=>l==null?void 0:l(),[l]),M=o.useRef(W);M.current=W;const z=ko(()=>{const r=M.current;b(uo,{state:{...Y.state,focus:[(r==null?void 0:r.x)??.5,(r==null?void 0:r.y)??.65]}})},N);V.current=z.progress;const A=o.useCallback(()=>(h??(()=>b(lo)))(),[b,h]),v=r=>{const c=r.currentTarget.getBoundingClientRect();j.current={x:(r.clientX-c.left)/c.width,y:(r.clientY-c.top)/c.height}};o.useEffect(()=>{if(!N||H)return;const r=window.setTimeout(()=>{Oo(),re(!0)},n?0:An+cn);return()=>window.clearTimeout(r)},[N,H,n]),o.useEffect(()=>{let r=0,c=n?0:-Ce,x=performance.now();const y=U=>{N&&H&&!document.hidden&&(c+=Math.min(50,U-x)/1e3),x=U;const C=$t(c);Q.current=C,T.current.forEach((X,we)=>{if(!X)return;const le=N&&pe().prompts.words&&we===C.index?C.opacity:0;X.style.opacity=String(le),X.style.translate=`0 ${n?0:C.lift}px`,X.style.filter=n?"none":`blur(${(1-le)*3}px)`,X.setAttribute("aria-hidden",String(le<.01)),X.dataset.active=String(le>.01)}),r=requestAnimationFrame(y)};return r=requestAnimationFrame(y),()=>cancelAnimationFrame(r)},[N,H,n]),o.useEffect(()=>{if(!N||!H){j.current=null,O.current=0,E.current&&(E.current.style.opacity="0",E.current.style.filter="blur(6px)");return}let r=0,c=0,x=performance.now();const y=U=>{if(document.hidden||(c+=Math.min(50,U-x)),x=U,c<1500)O.current=0;else{const C=Math.min(1,(c-1500)/(n?1:720));O.current=C*C*(3-2*C)}r=requestAnimationFrame(y)};return r=requestAnimationFrame(y),()=>cancelAnimationFrame(r)},[N,H,n]),o.useEffect(()=>{R||z.reset()},[R,z.reset]),o.useEffect(()=>{if(!t)return;const r=c=>{var x;c.key!=="Escape"&&c.key!=="ArrowUp"||(s?(x=u==null?void 0:u.current)==null||x.call(u):a?b(ln):A())};return window.addEventListener("keydown",r),()=>window.removeEventListener("keydown",r)},[t,a,s,u,A,b]),o.useEffect(()=>{var r;N&&((r=F.current)==null||r.focus({preventScroll:!0}))},[N]),o.useEffect(()=>{const r=F.current;if(!r)return;const c=x=>{x.cancelable&&x.preventDefault()};return r.addEventListener("touchstart",c,{passive:!1}),()=>r.removeEventListener("touchstart",c)},[R]),o.useEffect(()=>{if(!N)return;let r=0,c=0;const x=y=>{if(V.current>0)return;y.preventDefault();const U=performance.now();if(U<c)return;const C=y.deltaMode===1?16:y.deltaMode===2?window.innerHeight:1;r+=y.deltaY*C,r>0&&(r=0),!(r>-72)&&(r=0,c=U+(n?80:140),A())};return window.addEventListener("wheel",x,{passive:!1}),()=>window.removeEventListener("wheel",x)},[N,n,A]);const G=o.useCallback(r=>{$({...r,serial:performance.now()})},[]),q={arrival:e,reducedMotion:n,touch:W,cursorRef:j,holdRef:V,hintRef:E,hintRevealRef:O,promptRefs:T,cueRef:Q,onReady:w,lifeReady:H,promptRipples:!R&&t,sinkRef:p,cameraLift:s?K.cameraLift:0,lookLift:s?K.lookLift:0};return i.jsxs("section",{"aria-label":s?_.pondNaming:a?_.pondRecording:_.pondPlain,"data-pond-page":!0,"data-pond-ready":N,style:{position:"absolute",inset:0,overflow:"hidden",background:pn(te.sky),WebkitTouchCallout:"none",WebkitUserSelect:"none",userSelect:"none"},children:[g?g(q):i.jsx(Oa,{...q}),Pe.map((r,c)=>i.jsx("div",{ref:x=>{T.current[c]=x},"data-pond-prompt":c,"aria-hidden":"true",style:{position:"absolute",top:0,left:0,width:"min(148px, 42vw)",textAlign:"center",pointerEvents:"none",opacity:0,transform:"translate(-50%, -100%) translate(50vw, 58vh)",transformOrigin:"center bottom",color:He,fontFamily:pt,fontWeight:400,fontSynthesis:"none",fontSize:co,lineHeight:1.45,textShadow:"0 1px 16px #f3f4ece6",paddingBottom:52},children:_.pondThoughts[c]??r.text},r.text)),i.jsx(Pn,{visible:N,reducedMotion:n,children:_.pondHeading}),!R&&i.jsx("button",{ref:F,"aria-label":_.holdToBegin,"aria-describedby":"pond-hold-help",disabled:!N,onPointerDown:r=>{if(r.button!==0)return;r.currentTarget.setPointerCapture(r.pointerId),k.current={x:r.clientX,y:r.clientY},v(r);const c=r.currentTarget.getBoundingClientRect();$({x:(r.clientX-c.left)/c.width,y:(r.clientY-c.top)/c.height,serial:performance.now(),strength:pe().waves.press,slow:!0}),z.start()},onPointerMove:r=>{if(v(r),!k.current)return;const c=r.clientX-k.current.x,x=r.clientY-k.current.y;(Math.abs(c)>16||Math.abs(x)>16)&&z.cancel(),x<-70&&(k.current=null,z.cancel(),A())},onPointerLeave:()=>{j.current=null},onPointerUp:()=>{k.current=null,z.cancel()},onPointerCancel:()=>{k.current=null,j.current=null,z.cancel()},onLostPointerCapture:()=>{k.current=null,z.cancel()},onBlur:z.cancel,onContextMenu:r=>r.preventDefault(),onKeyDown:r=>{(r.key===" "||r.key==="Enter")&&!r.repeat&&(r.preventDefault(),z.start())},onKeyUp:r=>{(r.key===" "||r.key==="Enter")&&(r.preventDefault(),z.cancel())},style:{position:"absolute",inset:0,width:"100%",height:"100%",border:"none",outline:"none",background:"transparent",touchAction:"none",cursor:"default",zIndex:10,WebkitTouchCallout:"none",WebkitUserSelect:"none",userSelect:"none"},children:i.jsx("span",{className:"sr-only",children:_.holdHelp})}),i.jsx("div",{ref:E,id:"pond-hold-help","aria-hidden":!0,style:{position:"absolute",top:0,left:0,pointerEvents:"none",zIndex:20,opacity:0,filter:"blur(6px)",whiteSpace:"nowrap",fontFamily:pt,fontSize:St,letterSpacing:"0.01em",color:He,transformOrigin:"left top"},children:_.holdToBegin}),a&&i.jsx(ja,{reducedMotion:n,onVoicePulse:G}),s&&d&&i.jsx(Ya,{session:s,reducedMotion:n,sinkRef:p,onSaved:d,backRef:u},s.draftId),i.jsx("span",{className:"sr-only",role:"status",children:a?_.readyToRecord:""}),Va]})}const An=300;function Pn({visible:e,reducedMotion:t=!1,children:n}){return i.jsx("p",{"aria-hidden":!0,style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%) translateY(-20vh)",margin:0,width:"min(28em, 86vw)",textAlign:"center",pointerEvents:"none",zIndex:8,color:He,fontFamily:yt,fontWeight:400,fontSynthesis:"none",fontSize:St,lineHeight:1.45,opacity:e?1:0,transition:t?"opacity 200ms ease":e?`opacity ${cn}ms ease ${An}ms`:"opacity 400ms ease"},children:n})}const ur=Object.freeze(Object.defineProperty({__proto__:null,MemoryPondPage:Xa,PondHeading:Pn},Symbol.toStringTag,{value:"Module"}));export{lr as A,En as F,Xa as M,da as P,rr as a,ja as b,Pn as c,ua as d,ir as e,Ra as f,tt as g,Sn as h,ta as i,ia as j,la as k,ea as l,Ie as m,Me as n,cr as o,pn as p,ur as q,fn as s,Uo as u,sr as v};
