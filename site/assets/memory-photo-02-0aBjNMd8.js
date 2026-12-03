import{x as p,L as v,y as g,V as w,b as r}from"./react-three-fiber.esm-BLZFuKJB.js";const c={amount:1,exposure:.1,lift:.1,contrast:.82,shoulder:.65,saturation:.88,lean:-.35,split:.6,soft:.5,bloom:.5,halation:.15,grain:.035,grainSize:2.2,vignette:.1,mottle:.35,leak:.4,cool:0},u=Object.keys(c);function f(e){return`uFilm${e[0].toUpperCase()}${e.slice(1)}`}function S(e=c){const a={uFilmSeed:{value:Math.random()*10}};for(const i of u)a[f(i)]={value:e[i]};return a}function y(e,a){for(const i of u){const t=e[f(i)];t&&(t.value=a[i])}}function T(e){return e.generateMipmaps=!0,e.minFilter=p,e.magFilter=v,e.anisotropy=8,e.needsUpdate=!0,e}const L=`
  uniform float uFilmAmount;
  uniform float uFilmExposure;
  uniform float uFilmLift;
  uniform float uFilmContrast;
  uniform float uFilmShoulder;
  uniform float uFilmSaturation;
  uniform float uFilmLean;
  uniform float uFilmSplit;
  uniform float uFilmSoft;
  uniform float uFilmBloom;
  uniform float uFilmHalation;
  uniform float uFilmGrain;
  uniform float uFilmGrainSize;
  uniform float uFilmVignette;
  uniform float uFilmMottle;
  uniform float uFilmLeak;
  uniform float uFilmCool;
  uniform float uFilmSeed;

  float filmHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float filmNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(filmHash(i), filmHash(i + vec2(1, 0)), f.x),
               mix(filmHash(i + vec2(0, 1)), filmHash(i + vec2(1, 1)), f.x), f.y);
  }
  float filmLuma(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
  vec3 filmScreen(vec3 under, vec3 light) { return 1.0 - (1.0 - under) * (1.0 - clamp(light, 0.0, 1.0)); }

  /* bias is added to every mip level sampled — 0 is the look as tuned; a positive
     bias is the same image seen through something (the far side of a sheet). */
  vec3 filmLook(sampler2D photo, vec2 uv, float bias) {
    vec3 shot = texture2D(photo, uv, bias).rgb;
    // diffusion: the lens and the emulsion both soften; the mip chain is the blur,
    // the wide one taken four times a little apart so its blocks do not show
    vec3 soft = texture2D(photo, uv, 2.2 + bias).rgb;
    vec2 o = vec2(.006, .009);
    vec3 wide = (texture2D(photo, uv + o, 4.0 + bias).rgb + texture2D(photo, uv - o, 4.0 + bias).rgb
      + texture2D(photo, uv + vec2(o.x, -o.y), 4.0 + bias).rgb + texture2D(photo, uv + vec2(-o.x, o.y), 4.0 + bias).rgb) * .25;
    vec3 c = mix(shot, soft, uFilmSoft);
    c *= exp2(uFilmExposure);

    // tone: flattened around middle grey, the highlights rolled onto a shoulder, the toe lifted
    // by a veil that is not quite neutral
    c = mix(vec3(.46), c, uFilmContrast);
    vec3 over = smoothstep(vec3(.55), vec3(1.15), c);
    c = mix(c, .55 + (c - .55) * .58, over * uFilmShoulder);
    c = uFilmLift * vec3(.95, .99, 1.04) + c * (1.0 - uFilmLift);

    // colour: a little less of it; the midtones lean; the crossover is cool in the shadows and
    // cream in the light — the light in these pictures is always warmer than what it falls on
    float l = filmLuma(c);
    c = mix(vec3(l), c, uFilmSaturation);
    float mid = 1.0 - smoothstep(0.0, .5, abs(l - .5));
    vec3 lean = mix(vec3(.92, 1.01, 1.04), vec3(1.06, 1.0, .91), step(0.0, uFilmLean));
    c *= mix(vec3(1.0), lean, abs(uFilmLean) * (.35 + .65 * mid));
    float shadow = 1.0 - smoothstep(0.0, .42, l);
    vec3 dull = mix(vec3(l), c, .65) + vec3(-.012, -.006, .02);
    c = mix(c, dull, shadow * uFilmSplit);
    float high = smoothstep(.6, 1.0, l);
    c = mix(c, mix(vec3(l), c, .5) + vec3(.022, .004, -.03) * (1.0 - uFilmCool), high * uFilmSplit);

    // the brights spill, wide and a little cream; a thinner orange fringe where they are hottest
    vec3 glow = max(wide - .42, 0.0) * 1.7;
    c = filmScreen(c, glow * mix(vec3(1.0, .96, .88), vec3(.95), uFilmCool) * uFilmBloom);
    float bright = smoothstep(.6, 1.0, filmLuma(wide));
    c = filmScreen(c, mix(vec3(1.0, .62, .38), vec3(.67), uFilmCool) * bright * uFilmHalation * .45);

    // the emulsion: unevenly developed, and grainy — most in the shadows, least in the highlights
    float mottle = filmNoise(uv * vec2(5.0, 7.0) + uFilmSeed) * .65 + filmNoise(uv * vec2(13.0, 17.0) - uFilmSeed) * .35;
    c *= 1.0 + (mottle - .5) * uFilmMottle * .16;
    // grain belongs to the frame, not to the photo's pixels: a 36×24 frame holds ~1200 grains across at size 1
    vec2 cell = floor(uv * vec2(1200.0, 800.0) / uFilmGrainSize);
    float g = (filmHash(cell + uFilmSeed) + filmHash(cell * 1.31 + uFilmSeed + 3.7) + filmHash(cell * .77 + 9.1 - uFilmSeed) - 1.5) * .82;
    float weight = mix(1.0, .3, smoothstep(.45, .95, l)) * (1.0 + .6 * shadow);
    vec3 colourGrain = vec3(filmHash(cell + 1.3), filmHash(cell + 2.9), filmHash(cell + 4.1)) - .5;
    c += (g + colourGrain * .25) * uFilmGrain * weight;

    // the corners fall off a little
    vec2 q = uv - .5;
    c *= 1.0 - uFilmVignette * .5 * smoothstep(.15, 1.0, dot(q, q) * 2.0);

    // the leak: light got in. A broad lobe from one side (the seed picks which), its edge wandering,
    // orange-cream where it is thickest and pink where it thins; and a hot spot near its heart that
    // goes nearly white and eats what is under it
    float angle = uFilmSeed * 2.39996;
    vec2 dir = vec2(cos(angle), sin(angle));
    float along = dot(q, dir);
    float across = dot(q, vec2(-dir.y, dir.x));
    float wander = filmNoise(vec2(across * 3.0 + uFilmSeed, along * 2.0 - uFilmSeed)) - .5;
    float lobe = smoothstep(.0, .6, along + wander * .3 - abs(across) * .3 + .1);
    vec3 leakColor = mix(vec3(1.0, .6, .68), vec3(1.0, .82, .58), smoothstep(.25, 1.0, lobe));
    leakColor = mix(leakColor, vec3(dot(leakColor, vec3(.333))), uFilmCool);
    c = filmScreen(c, leakColor * lobe * uFilmLeak);
    vec2 heart = dir * .36 + vec2(-dir.y, dir.x) * (filmHash(vec2(uFilmSeed)) - .5) * .3;
    vec2 h = (q - heart) * vec2(1.0, 1.4);
    float spot = exp(-dot(h, h) * 14.0);
    c = filmScreen(c, mix(vec3(1.0, .95, .86), vec3(.94), uFilmCool) * spot * uFilmLeak * 1.1);

    return mix(shot, clamp(c, 0.0, 1.0), uFilmAmount);
  }
  vec3 filmLook(sampler2D photo, vec2 uv) { return filmLook(photo, uv, 0.0); }
`,m={length:46,width:35},H=`
  const vec2 STRIP = vec2(${m.length.toFixed(1)}, ${m.width.toFixed(1)});
  const vec2 WINDOW = vec2(18.0, 12.0);
  const float PITCH = 4.75;
  const float HOLE_Y = 14.1;
  const vec2 HOLE = vec2(.99, 1.395);
  /* The perforations can be made less of: uHoleShrink takes that fraction off each
     side (x across the strip's length, y its width; 1 and they are gone), uHoleFade
     is how far the cut stops short of going through (1 and it is only a mark).
     Both are 0 unless set, so a shader that does not carry them draws true 35mm. */
  uniform vec2 uHoleShrink;
  uniform float uHoleFade;
  float stripRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  /** Signed distance to the nearest perforation, mm; far away once they are gone. */
  float stripHole(vec2 mm) {
    vec2 b = HOLE * clamp(1.0 - uHoleShrink, 0.0, 1.0);
    if (min(b.x, b.y) < .02) return 1e3;
    float hx = mod(mm.x + PITCH * .5, PITCH) - PITCH * .5;
    return stripRoundedBox(vec2(hx, abs(mm.y) - HOLE_Y), b, min(.42, min(b.x, b.y)));
  }
`,x=[{name:"grey-pink",base:[.815,.822,.83],low:[.77,.8,.83],high:[.845,.775,.76],stain:[.82,.72,.7]},{name:"grey",base:[.805,.81,.815],low:[.76,.775,.8],high:[.83,.815,.795],stain:[.77,.75,.735]},{name:"grey-green",base:[.816,.824,.831],low:[.776,.788,.804],high:[.804,.855,.82],stain:[.827,.796,.773]}],b=2,A=[{key:"low",label:"cool end"},{key:"base",label:"base"},{key:"high",label:"warm end"},{key:"stain",label:"stain"}];function N(e){return"#"+e.map(a=>Math.round(Math.min(1,Math.max(0,a))*255).toString(16).padStart(2,"0")).join("")}function C(e){const a=parseInt(e.slice(1),16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]}const s={photoOpacity:.68,edgeFade:2.5,stockThick:.88,stockThin:.6,holeRim:1,holeShrink:[0,0],holeFade:0,mono:0,negative:0},O=`
  uniform vec3 uStockBase;
  uniform vec3 uStockLow;
  uniform vec3 uStockHigh;
  uniform vec3 uStockStain;
  uniform float uPhotoOpacity;
  uniform float uEdgeFade;
  uniform float uStockThick;
  uniform float uStockThin;
  uniform float uHoleRim;
  /* The photo after its film look: uMono drains its colour to grey, uNegative turns
     it into the negative (both 0…1, 0 unless set — the positive print as developed). */
  uniform float uMono;
  uniform float uNegative;

  /* The stock: an even base with a slow drift between two tints across the strip, a stain
     or two, a little darker toward the long edges. Then its thickness, which is not even —
     slow patches with a finer weave inside — so it reads lighter and passes more light
     where it is thin, and a broad wash of light lies across it. */
  void sheetStock(vec2 mm, float seed, out vec3 base, out float stockAlpha) {
    vec3 evenBase = uStockBase + (filmNoise(mm * .35 + seed) - .5) * .03;
    float drift = filmNoise(vec2(mm.x * .035, mm.y * .05) + seed * 3.0) * .8 + (mm.x / STRIP.x + .5) * .2;
    base = mix(evenBase, uStockLow, (1.0 - smoothstep(.2, .5, drift)) * .5);
    base = mix(base, uStockHigh, smoothstep(.5, .85, drift) * .55);
    float stain = smoothstep(.6, .9, filmNoise(vec2(mm.x * .12, mm.y * .09) + seed * 5.0));
    base = mix(base, uStockStain, stain * .35);
    base = mix(base, base * .96, smoothstep(15.5, 17.5, abs(mm.y)) * .5);
    float thick = filmNoise(mm * vec2(.07, .11) + seed * 2.0) * .6 + filmNoise(mm * vec2(.28, .42) - seed) * .4;
    float thin = smoothstep(.3, .75, thick);
    float wash = smoothstep(-.3, 1.1, dot(mm / STRIP, vec2(.55, .85)) + (filmNoise(mm * .04 + seed) - .5) * .6);
    base = mix(base, base * 1.05 + .025, thin * .6 + wash * .3);
    stockAlpha = mix(uStockThick, uStockThin, thin) - wash * .08;
  }

  /* The window has no hard frame: the dye thins out over uEdgeFade mm around its edge,
     unevenly, and a little of it bleeds past the edge into the stock. */
  float sheetWindow(vec2 mm, float seed) {
    float dw = stripRoundedBox(mm, WINDOW, .4);
    float bleed = (filmNoise(mm * .5 + seed * 6.0) - .5) * uEdgeFade * .7
      + (filmNoise(mm * 1.7 - seed) - .5) * uEdgeFade * .25;
    return 1.0 - smoothstep(-uEdgeFade * .7, uEdgeFade * .3 + fwidth(dw), dw + bleed);
  }

  /* The image is dye: dense where it is dark, and in its lights what is behind comes through. */
  float sheetDyeAlpha(float luma) {
    return mix(.58, .97, smoothstep(.95, .3, luma));
  }

  /* The cut edge has a thickness: it catches a hair of light, is denser seen through, and a
     faint shade lies just inside it. The perforations are cut the same way. d and dh are the
     signed distances to the outline and to the nearest perforation, mm. */
  void sheetEdge(float d, float dh, inout vec3 color, inout float a) {
    float inside = -d;
    float rim = smoothstep(0.0, .22, inside) * (1.0 - smoothstep(.22, .8, inside));
    float shade = smoothstep(.8, 1.5, inside) * (1.0 - smoothstep(1.5, 2.8, inside));
    float holeRim = smoothstep(0.0, .18, dh) * (1.0 - smoothstep(.18, .6, dh)) * uHoleRim * (1.0 - uHoleFade);
    color += rim * .07 + holeRim * .06 - shade * .022;
    a += (1.0 - smoothstep(0.0, .9, inside)) * .22 + holeRim * .18;
  }
`,P=`
  float stripHash1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
  float stripNoise1(float x) {
    float i = floor(x), f = fract(x);
    return mix(stripHash1(i), stripHash1(i + 1.0), f * f * (3.0 - 2.0 * f));
  }
  /* The outline: a rounded box whose short ends are torn. Signed distance, mm. */
  // how deep the torn ends bite, × the built 1.4 mm; a material without these uniforms reads 0 for both and keeps the built tear
  uniform float uTorn;
  uniform float uTornOn;
  float stripTornOutline(vec2 mm, float seed) {
    float side = sign(mm.x) * 13.0;
    float torn = (stripNoise1(mm.y * .32 + side + seed * 7.0) * .75
      + stripNoise1(mm.y * 1.3 + side + seed) * .2
      + stripNoise1(mm.y * 6.0 + side) * .05) * 1.4 * mix(1.0, uTorn, uTornOn);
    return stripRoundedBox(mm, vec2(STRIP.x * .5 - torn, STRIP.y * .5), .35);
  }
  /* Coverage at mm: the edge is worn — it blurs out over a fraction of a millimetre, more where
     it has been handled; wear scales that feather (1 = .35–1.6 mm) — thinned along the long
     edges in scuffs where the base shows through, and the perforations are cut. */
  float stripCoverage(vec2 mm, float seed, float d, float dh, float wear) {
    float aa = fwidth(d);
    float along = mm.x * .7 + mm.y * .25;
    float feather = (.35 + .9 * stripNoise1(along * .9 + seed * 3.0) + .35 * stripNoise1(along * 5.0 + seed)) * wear;
    float alpha = 1.0 - smoothstep(-feather - aa, aa, d);
    float scuff = filmNoise(vec2(mm.x * .45, mm.y * 2.0) + seed * 4.0);
    alpha *= 1.0 - smoothstep(13.0, 17.0, abs(mm.y)) * smoothstep(.45, .85, scuff) * .35;
    // the perforation: cut through, or with uHoleFade only part way — a thinner place in the stock
    float cut = smoothstep(-fwidth(dh) - .12, fwidth(dh), dh);
    alpha *= mix(cut, mix(.55, 1.0, cut), uHoleFade);
    return alpha;
  }
  /* The face: the stock, and in its window the photo developed through filmLook and laid in as
     dye at less than full cover; the cut edge; the edge print. inFrame is the window's extent
     (sheetWindow, or wider where the caller lets the dye bleed); develop 0…1.45 brings the image
     up darks first; bias blurs the photo (the far face). color and a are the face's colour and
     its translucency — the outline's coverage is stripCoverage, kept apart. */
  void stripFace(vec2 mm, float seed, float d, float dh, float inFrame, sampler2D photo, float imageAspect, float bias,
      sampler2D edgePrint, float develop, out vec3 color, out float a) {
    vec3 base;
    float stockAlpha;
    sheetStock(mm, seed, base, stockAlpha);

    // the window: the photo covers the 36×24 frame, cropped to it
    vec2 q = mm / (WINDOW * 2.0);
    float boxAspect = WINDOW.x / WINDOW.y;
    vec2 uv = q;
    if (boxAspect > imageAspect) uv.y *= imageAspect / boxAspect;
    else uv.x *= boxAspect / imageAspect;
    vec3 image = filmLook(photo, uv + .5, bias);
    // grey, then the negative; the dye's density follows what is left
    image = mix(image, vec3(filmLuma(image)), uMono);
    image = mix(image, 1.0 - image, uNegative);
    float luma = filmLuma(image);
    float windowAlpha = sheetDyeAlpha(luma);
    // the stock's own tint shows through the dye a little
    image = mix(image, image * base * 1.15, .18);
    // the empty window: clear stock, a shade lighter than the rest and thinner. The photo
    // develops into it unevenly, its darks first, the way an image comes up in the tray,
    // and even developed covers it only in part, so the stock shows through the picture
    vec3 blank = base * vec3(1.02, 1.025, 1.03);
    float comesUp = luma * .6 + filmNoise(mm * 1.1 + seed * 2.0) * .4;
    float up = smoothstep(comesUp, comesUp + .45, develop);
    float cover = inFrame * uPhotoOpacity * up;
    color = mix(mix(base, blank, inFrame), image, cover);
    a = mix(mix(stockAlpha, stockAlpha * .55, inFrame), windowAlpha, cover);
    sheetEdge(d, dh, color, a);

    vec4 print = texture2D(edgePrint, mm / STRIP + .5);
    color = mix(color, vec3(.40, .42, .47), print.a * .5);
  }
`;function E(e=x[b]){const a={uStockBase:{value:new r},uStockLow:{value:new r},uStockHigh:{value:new r},uStockStain:{value:new r},uPhotoOpacity:{value:s.photoOpacity},uEdgeFade:{value:s.edgeFade},uStockThick:{value:s.stockThick},uStockThin:{value:s.stockThin},uHoleRim:{value:s.holeRim},uHoleShrink:{value:new w(...s.holeShrink)},uHoleFade:{value:s.holeFade},uMono:{value:s.mono},uNegative:{value:s.negative}};return k(a,e),a}function k(e,a){e.uStockBase.value.fromArray(a.base),e.uStockLow.value.fromArray(a.low),e.uStockHigh.value.fromArray(a.high),e.uStockStain.value.fromArray(a.stain)}function I(e){const i=document.createElement("canvas");i.width=m.length*40,i.height=m.width*40;const t=i.getContext("2d"),o=l=>l*40;if(t){const l="'SF Mono', ui-monospace, Menlo, monospace";t.fillStyle="#000",t.strokeStyle="#000",t.textBaseline="alphabetic",t.font=`300 ${o(1.4)}px ${l}`,t.fillText("NIJIMU 100",o(5),o(1.65)),t.fillText("NIJIMU 100",o(33),o(1.65)),t.font=`300 ${o(1.5)}px ${l}`,t.fillText(String(e),o(7.5),o(34.6)),t.fillText(`${e}A`,o(36),o(34.6)),t.lineWidth=o(.12),t.beginPath(),t.moveTo(o(12.5),o(33.3)),t.lineTo(o(13.7),o(33.9)),t.lineTo(o(12.5),o(34.5)),t.closePath(),t.stroke();for(let n=0;n<=12;n++){const d=n%4===0?1.1:.6;t.fillRect(o(16+n*1.2),o(33.2),o(.14),o(d))}}const h=new g(i);return h.anisotropy=4,h}const M="/assets/memory-photo-vo9o5TBk.jpg",R="/assets/memory-photo-02-B3Fq_pz1.jpg";export{L as F,H as S,R as a,T as b,O as c,P as d,I as e,S as f,m as g,c as h,x as i,b as j,s as k,N as l,A as m,y as n,k as o,M as p,C as q,E as s};
