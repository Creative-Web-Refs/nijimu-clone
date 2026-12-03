import{r as T,ca as Ca,aw as At,j as r,Y as Ha,P as Wa,C as _,M as Lt,n as j,c as X,au as It,cb as Nt,cc as Ue,af as Rt,ao as xt,ah as Ct,a2 as Oa,_ as qe}from"./index-BlnYIBSr.js";import{m as Da,T as ja,u as Ea,C as Fe,W as Ve,S as Xe,N as Ia,V as Ge,M as Pa,P as Ga,a as Ba,O as Ua,c as Ht,j as Pt,k as he,b as oe,r as _a,B as Ka,D as $a,F as Gt,n as wt,d as Ya,s as Bt,t as Ut,H as _t,v as qa,w as Va,L as Xa}from"./react-three-fiber.esm-BLZFuKJB.js";import{T as ke}from"./TextButton-Cgh6WfaR.js";import{p as Ja,a as Qa,i as We,l as Pe,g as xe,e as Za,b as eo,S as to,F as ao,c as oo,d as no,s as ro,f as so,n as lo,o as io,h as ho}from"./memory-photo-02-0aBjNMd8.js";import{c as uo}from"./useArtifactGeometry-B5HureYC.js";const Kt=.6,co=.62;function an(e){return{memoryTintHue:(e==null?void 0:e.h)??0,memoryTintChroma:(e==null?void 0:e.c)??0,memoryTintLight:(e==null?void 0:e.l)??.66,memoryTintAmount:e?Kt:0,memoryTintDepth:e?co:0,memoryFlash:e?1:0}}const fo=["memoryTintHue","memoryTintChroma","memoryTintLight","memoryTintAmount","memoryTintDepth","memoryFlash"];function on(e){return Object.fromEntries(fo.map(a=>[a,e[a]]))}const mo={leak:1,cool:0,halation:.16,split:.6,bloom:1};let st=mo;const lt=new Set,it=()=>st;function nn(e){JSON.stringify(e)!==JSON.stringify(st)&&(st=e,lt.forEach(a=>a()))}function po(e){return lt.add(e),()=>{lt.delete(e)}}function rn(){return T.useSyncExternalStore(po,it,it)}const vo=`
  bool nonFinite(vec4 c) {
    return any(equal(floatBitsToUint(c) & 0x7f800000u, uvec4(0x7f800000u)));
  }
  vec4 finite4(vec4 c) { return nonFinite(c) ? vec4(0.0) : c; }
`,go=[Ja,Qa],K=new URLSearchParams(window.location.search),ht=(e,a)=>{const t=Number(K.get(e));return K.has(e)&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):a},yo=ht("morph",.6),Wt=K.get("form")??"vessel",xo=It.includes(K.get("category")??"")?K.get("category"):void 0,wo=(Number(K.get("yaw"))||0)*Math.PI/180,bo=K.has("turn")&&Number.isFinite(Number(K.get("turn")))?Math.max(0,Number(K.get("turn"))):.06,et=-35,tt=85,$t=5,Yt=16,So=K.has("pitch")&&Number.isFinite(Number(K.get("pitch")))?Math.min(tt,Math.max(et,Number(K.get("pitch")))):4,ut=K.get("glass")==="frost"?"frost":"refract",ko=K.get("show")==="glass"||K.get("show")==="sheet"?K.get("show"):"both",Ot=K.get("sheet")==="pressed"?"pressed":"draped",Dt=K.get("face")==="glass"?"glass":"inside",Oe={morph:yo,frostPatches:2,frostSize:1.25,frostStrength:ht("frost",ut==="refract"?.15:.4),rim:.38,thickness:.3,inset:.92,arc:211,band:1.2,lift:.048,foldScale:1.7,stock:0,stockThick:.6,stockThin:.4,wear:2.2,backFace:.44,holeRim:.55,edgeFade:5.5,tornDepth:1,holeSize:1,holeWidth:1,holeFade:0,sheetSize:2.26,anchorAngle:180,anchorHeight:1,tilt:2,contact:30.5,sag:21,peel:69,curl:.35,twist:15,gap:.03,soft:.7,gather:0,float:.5,sheer:.92,softRim:.35,sheen:.31,gloss:.43,grain:.04,dyeLift:.06,dyeContrast:.96,dyeShoulder:.5,dyeSaturation:.9,dyeGrain:.03,dyeSoft:.45,dyeExposure:.01,dyeLeak:.72,photoOpacity:.83,bleed:.53,mono:0,negative:0,envAbove:1,envBelow:.84,horizon:.06,horizonSoft:.35,bend:.75,glassSoft:.64,bodyAlpha:.85,thickDark:.21,highlight:.34,memoryTintHue:0,memoryTintChroma:0,memoryTintLight:.66,memoryTintAmount:0,memoryTintDepth:0,memoryFlash:0,flashEvery:4.5,flashGain:1.1,tintFill:.5,tintFillSoft:.7,tintFillChroma:.2,whiteLight:.7,whiteSharp:.6,keyAzimuth:-32,keyElevation:64,keyIntensity:1.08,flowGain:1.21,flowSpeed:.8,flowSoft:.3,flowLift:.49,flowRise:.35,flowApart:2.15,flowFeather:.75,flowSheer:.3,flowStock:1,flowTint:.25,texKind:0,texAmount:0,texScale:.3,texMatte:0,pitch:So,distance:9,turn:bo,ground:.5,warmth:.4,haze:ht("haze",0),hazeBlur:7,hazePhoto:2.6,hazeMist:.5,hazeSpread:.16,hazeWash:.5,hazeEdge:.85,hazeGlow:.5,hazeBloom:.6,hazeMove:.6,hazeFrost:0,hazeGrain:1,hazeTone:.5,hazeShade:0,glowBase:.5,streakN:3,streakGain:1.6,streakSpeed:.35,streakTail:1.4,streakHead:.18,streakLife:9,streakDuty:.6,streakRound:.3,streakUp:.4,streakFlicker:.35},Mo=.5,Fo={hazeFrost:1.3,hazeGrain:2.6,hazeShade:1.35,hazeTone:1,hazePhoto:2.7,hazeWash:.22,hazeEdge:0,hazeMist:.14,hazeSpread:0,hazeGlow:.35},rt=(e,a,t)=>{const f=parseInt(e.slice(1),16),u=parseInt(a.slice(1),16),d=c=>Math.round((f>>c&255)*(1-t)+(u>>c&255)*t);return[d(16),d(8),d(0)]},Qe=e=>`rgb(${e[0]}, ${e[1]}, ${e[2]})`,zo=e=>{const a=parseInt(e.slice(1),16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]},qt={above:"#b3b3b3",below:"#ffffff"},bt="nijimu.vessel.defaults",To=[["morph","morph"],["frostStrength","frost"],["pitch","pitch"],["turn","turn"],["haze","haze"]];function Ao(){try{const e=window.localStorage.getItem(bt);return e?JSON.parse(e):null}catch{return null}}let Z=typeof window>"u"?null:Ao();function Ze(){const e={...Oe};if(Z!=null&&Z.tune){for(const a of Object.keys(Oe)){const t=Z.tune[a];typeof t=="number"&&Number.isFinite(t)&&(e[a]=t)}for(const[a,t]of To)K.has(t)&&(e[a]=Oe[a])}return{tune:e,mode:K.has("glass")?ut:(Z==null?void 0:Z.mode)??ut,sheetMode:K.has("sheet")?Ot:(Z==null?void 0:Z.sheetMode)??Ot,face:K.has("face")?Dt:(Z==null?void 0:Z.face)??Dt,room:(Z==null?void 0:Z.room)??qt}}function Vt(e){Z=e;try{window.localStorage.setItem(bt,JSON.stringify(e))}catch{}}function Xt(){Z=null;try{window.localStorage.removeItem(bt)}catch{}}const Jt=()=>Z!==null,ct=(e,a,t)=>{const f=[.975+.045*t,1,1.02-.045*t],u=zo(e);return[0,1,2].map(d=>Math.round(Math.min(1,u[d]*a*f[d])*255))},ft=-.05,St=18,jt=Math.tan(St/2*(Math.PI/180));function kt(e,a,t){if(a==="refract"){const u=ct(t.above,e.envAbove,e.warmth),d=ct(t.below,e.envBelow,e.warmth),c=.5-(Math.asin(Math.max(-1,Math.min(1,e.horizon)))+e.pitch*Math.PI/180)/(2*jt),v=e.horizonSoft/(2*jt);return{stops:[u,u,d],at:[Math.max(0,c-v),Math.min(1,c+v)]}}const f=e.warmth;return{stops:[rt("#ededE8","#efebe6",f),rt("#e4e6e3","#e8e4df",f),rt("#d6dcd9","#ddd8d2",f)],at:[.5,1]}}const Lo=({stops:e,at:a})=>`linear-gradient(${Qe(e[0])}, ${Qe(e[1])} ${(a[0]*100).toFixed(1)}%, ${Qe(e[2])} ${(a[1]*100).toFixed(1)}%)`;function Mt({stops:e}){return[0,1,2].map(a=>(e[0][a]+e[1][a])/510)}const No=(e,a,t)=>Mt(kt(e,a,t));function Qt(e){const a=Math.min(1,e.haze*e.hazePhoto/2),t=e.haze*e.hazeTone,f=it();return{...ho,bloom:(.3+e.haze*.3)*f.bloom,halation:f.halation,mottle:.25,vignette:.1,split:f.split,cool:f.cool,lift:e.dyeLift+t*.1,contrast:e.dyeContrast*(1-t*.35),shoulder:e.dyeShoulder,saturation:e.dyeSaturation*(1-t*.4),grain:e.dyeGrain,soft:e.dyeSoft+(1-e.dyeSoft)*a,exposure:e.dyeExposure,leak:e.dyeLeak*f.leak}}const Ro=e=>e*e*(3-2*e),ze=e=>{const a=Math.min(1,Math.max(0,e));return a*a*(3-2*a)},Te=(e,a)=>{const t=Math.sin(e*127.1+a*311.7)*43758.5453;return t-Math.floor(t)};function Co(e,a){const t=Math.floor(e),f=Math.floor(a);let u=e-t,d=a-f;u=u*u*(3-2*u),d=d*d*(3-2*d);const c=Te(t,f),v=Te(t+1,f),i=Te(t,f+1),x=Te(t+1,f+1);return(c+(v-c)*u)*(1-d)+(i+(x-i)*u)*d}function Zt(e,a,t=Ca){const{geometry:f,rest:u}=uo(e,void 0,t),d=f.getAttribute("position"),c=d.array,v=Ro(a);for(let F=0;F<c.length;F++)c[F]=u.sphere[F]+(u.positions[F]-u.sphere[F])*v;d.needsUpdate=!0;const i=f.getAttribute("normal"),x=i.array;xt(c,u.index,x),i.needsUpdate=!0;let k=1/0,b=-1/0;for(let F=1;F<c.length;F+=3)k=Math.min(k,c[F]),b=Math.max(b,c[F]);return{geometry:f,positions:c,normals:x,index:u.index,lo:k,hi:b}}function _e(e,a,t,f){const u=Co(e*.055*t+f*1.7,a*.08*t-f),d=ze((u-.58)/.42),c=e*(Te(f,2.3)<.5?1:-1),v=ze((c-9)/14),i=.45+.55*ze((a+6)/23.5);return Math.min(1,d*.55+v*v*i)}const Ke=96,Je=48;function Ho(e){const a=new Uint16Array(Ke*Je);for(let f=0;f<Je;f++){const u=-Math.PI/2+(f+.5)/Je*Math.PI,d=Math.sin(u),c=Math.cos(u);for(let v=0;v<Ke;v++){const i=-Math.PI+(v+.5)/Ke*Math.PI*2;a[v+f*Ke]=Bt.toHalfFloat(e(Math.sin(i)*c,d,Math.cos(i)*c))}}const t=new wt(a,Ke,Je,Ut,_t);return t.wrapS=qa,t.wrapT=Va,t.magFilter=t.minFilter=Xa,t.generateMipmaps=!1,t.needsUpdate=!0,t}const ea=(()=>{const e=new wt(new Uint16Array([Bt.toHalfFloat(1)]),1,1,Ut,_t);return e.needsUpdate=!0,e})();function ta(e,a){const u=1-(1-Math.min(1,Math.max(0,a)))*Math.min(1,Wo/Math.max(1e-6,aa(e)));if(u<=0)return e;const d=96,c=192,v=new Float64Array(d);for(let i=0;i<d;i++){const x=-Math.PI/2+(i+.5)/d*Math.PI,k=Math.sin(x),b=Math.cos(x);let F=1/0;for(let L=0;L<c;L++){const N=L/c*Math.PI*2;F=Math.min(F,e(Math.sin(N)*b,k,Math.cos(N)*b))}v[i]=F}return(i,x,k)=>{const b=e(i,x,k),F=Math.hypot(i,x,k)||1,L=Math.min(d-1,Math.max(0,(Math.asin(Math.max(-1,Math.min(1,x/F)))+Math.PI/2)/Math.PI*d-.5)),N=Math.floor(L),R=Math.min(d-1,N+1),$=Math.min(b,v[N]+(v[R]-v[N])*(L-N));return b+($-b)*u}}function aa(e){const u=Math.PI*2/192,d=new Float64Array(192),c=new Float64Array(192),v=new Float64Array(192),i=new Float64Array(192),x=new Float64Array(192);let k=0;for(let b=0;b<9;b++){const F=(-.25+b/8*.5)*Math.PI,L=Math.sin(F),N=Math.cos(F);for(let w=0;w<192;w++){const W=w*u;d[w]=e(Math.sin(W)*N,L,Math.cos(W)*N)}for(let w=0;w<192;w++)c[w]=(d[(w+192-1)%192]+2*d[w]+d[(w+1)%192])/4;for(let w=0;w<192;w++)i[w]=c[w]*Math.sin(w*u),x[w]=c[w]*Math.cos(w*u);for(let w=0;w<192;w++){const W=(w+192-1)%192,p=(w+1)%192;let ee=Math.atan2(x[p]-x[w],i[p]-i[w])-Math.atan2(x[w]-x[W],i[w]-i[W]);for(;ee>Math.PI;)ee-=Math.PI*2;for(;ee<-Math.PI;)ee+=Math.PI*2;v[w]=Math.abs(ee)}const R=w=>{let W=0;for(let p=-3;p<=3;p++)W+=v[(w+p+192)%192];return W};let $=0;for(let w=0;w<192;w++){const W=R(w);W>=R((w+192-1)%192)&&W>R((w+1)%192)&&($+=Math.min(1,Math.max(0,(W-7*u)/(Math.PI/9))))}k+=$}return k/9}const Wo=5,Oo=new Ya;function Do(e,a,t){return!e.floats||!Number.isFinite(a)?t.identity():t.copy(Oo.makeRotationY(a))}function oa(e,a,t,f,u,d,c){const{positions:v,normals:i,index:x}=e,k=v.length,b=new Float32Array(k),F=new Float32Array(k),L=new Float32Array(k/3),N=new Float32Array(k/3),R=t*Math.PI/180,$=(e.lo+e.hi)*.5,w=(e.hi-e.lo)*a;let W=0,p=0;for(let Q=0;Q<k;Q+=3)Math.abs(v[Q+1]*a-$)<w*.2&&(W+=Math.hypot(v[Q],v[Q+2])*a,p++);const ee=p?W/p:1,re=xe.length/R,te=re/ee/f,E=.6;for(let Q=0,I=0;I<k;Q++,I+=3){const ue=v[I]*a,B=v[I+1]*a,se=v[I+2]*a;F[I]=ue,F[I+1]=B,F[I+2]=se;const ne=Math.atan2(ue,se)*re,ce=B*te,J=_e(ne,ce,d,c),we=(_e(ne+E,ce,d,c)-_e(ne-E,ce,d,c))/(2*E),C=(_e(ne,ce+E,d,c)-_e(ne,ce-E,d,c))/(2*E);L[Q]=J,N[Q]=Math.min(1,Math.max(0,(Math.hypot(we,C)-.12)*5));const U=u*J;b[I]=ue-i[I]*U,b[I+1]=B-i[I+1]*U,b[I+2]=se-i[I+2]*U}const ae=new Float32Array(k);xt(b,x,ae);const G=new Pt;return G.setIndex(new he(x,1)),G.setAttribute("position",new he(b,3)),G.setAttribute("normal",new he(ae,3)),G.setAttribute("aRest",new he(F,3)),G.setAttribute("aLift",new he(L,1)),G.setAttribute("aCrease",new he(N,1)),G.setAttribute("aMm",new he(new Float32Array(k/3*2),2)),G.boundingSphere=e.geometry.boundingSphere,{geometry:G,arc:R,yScale:te,mmAttr:!1}}function na(e){const f=new Float64Array(4608),u=new Float64Array(4608),d=e.positions;for(let i=0;i<d.length;i+=3){const x=d[i],k=d[i+1],b=d[i+2],F=Math.hypot(x,k,b);if(F<1e-6)continue;const L=Math.min(95,Math.floor((Math.atan2(x,b)+Math.PI)/(2*Math.PI)*96)),N=Math.min(47,Math.floor((Math.asin(Math.max(-1,Math.min(1,k/F)))+Math.PI/2)/Math.PI*48));f[L+N*96]+=F,u[L+N*96]++}const c=new Float64Array(4608);for(let i=0;i<c.length;i++)c[i]=u[i]?f[i]/u[i]:NaN;for(let i=0;i<96;i++){let x=0;for(let k=0;k<48;k++)for(let b=0;b<96;b++){const F=b+k*96;if(!Number.isNaN(c[F]))continue;x++;let L=0,N=0;for(const R of[(b+1)%96+k*96,(b-1+96)%96+k*96,k>0?b+(k-1)*96:-1,k<47?b+(k+1)*96:-1])R>=0&&!Number.isNaN(c[R])&&(L+=c[R],N++);N&&(c[F]=L/N)}if(!x)break}const v=new Float64Array(c.length);for(let i=0;i<2;i++){for(let x=0;x<48;x++)for(let k=0;k<96;k++){let b=0,F=0;for(let L=-1;L<=1;L++){const N=x+L;if(!(N<0||N>=48))for(let R=-1;R<=1;R++)b+=c[(k+R+96)%96+N*96],F++}v[k+x*96]=b/F}c.set(v)}return(i,x,k)=>{const b=Math.hypot(i,x,k)||1,F=(Math.atan2(i,k)+Math.PI)/(2*Math.PI)*96-.5,L=Math.min(47,Math.max(0,(Math.asin(Math.max(-1,Math.min(1,x/b)))+Math.PI/2)/Math.PI*48-.5)),N=Math.floor(F),R=Math.floor(L),$=F-N,w=L-R,W=(N%96+96)%96,p=(W+1)%96,ee=R,re=Math.min(47,R+1),te=c[W+ee*96]*(1-$)+c[p+ee*96]*$,E=c[W+re*96]*(1-$)+c[p+re*96]*$;return te*(1-w)+E*w}}const $e=e=>{const a=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/a,e[1]/a,e[2]/a]},mt=(e,a)=>[e[1]*a[2]-e[2]*a[1],e[2]*a[0]-e[0]*a[2],e[0]*a[1]-e[1]*a[0]],jo=(e,a)=>e[0]*a[0]+e[1]*a[1]+e[2]*a[2],Eo=(e,a,t)=>{const f=Math.cos(t),u=Math.sin(t),d=mt(a,e);return[e[0]*f+d[0]*u,e[1]*f+d[1]*u,e[2]*f+d[2]*u]};function ra(e,a,t){const f=Math.min(1,Math.max(0,t.float??0)),u=ta(na(e),f),d=(s,l,h)=>u(s,l,h)*a,c=t.sheetSize/xe.length,v=t.tilt*Math.PI/180,i=Math.cos(v),x=Math.sin(v),k=xe.length/2,b=xe.width/2,F=b*Math.abs(i)+k*Math.abs(x),L=k*Math.abs(i)+b*Math.abs(x),N=2*F,R=t.anchorAngle*Math.PI/180,$=Math.sin(R),w=Math.cos(R),W=e.lo*a,p=e.hi*a,ee=W+t.anchorHeight*(p-W),re=s=>{const l=Math.min(p-.001,Math.max(W+.001,s));let h=0,o=4;for(let m=0;m<30;m++){const g=(h+o)/2;Math.hypot(g,l)<d(g*$,l,g*w)?h=g:o=g}return[h*$,l,h*w]},te=.5,E=Math.ceil(N/te)+2,ae=Math.min(t.contact,N),G=[],Q=[],I=[],ue=[];let B=0;for(;B<E&&B*te<=ae;B++)G.push(re(ee-B*te*c));for(let s=0;s<B;s++){const l=G[Math.max(0,s-1)],h=G[Math.min(B-1,s+1)];let o=B>1?$e([h[0]-l[0],h[1]-l[1],h[2]-l[2]]):[0,-1,0];if(B===1){const S=re(ee-c);o=$e([S[0]-G[0][0],S[1]-G[0][1],S[2]-G[0][2]])}const m=[-$,0,-w],g=jo(m,o),y=$e([m[0]-o[0]*g,m[1]-o[1]*g,m[2]-o[2]*g]);Q.push(o),I.push(y),ue.push(mt(y,o))}const se=Q[B-1],ne=I[B-1],ce=t.peel*Math.PI/180,J=t.twist*Math.PI/180,we=Math.max(.001,N-ae);for(let s=B;s<E;s++){const l=s*te-ae,h=ce*ze(l/Math.max(.001,t.sag)),o=Math.cos(h),m=Math.sin(h),g=[se[0]*o+ne[0]*m,se[1]*o+ne[1]*m,se[2]*o+ne[2]*m];let y=[-se[0]*m+ne[0]*o,-se[1]*m+ne[1]*o,-se[2]*m+ne[2]*o];const S=G[s-1];G.push([S[0]+g[0]*te*c,S[1]+g[1]*te*c,S[2]+g[2]*te*c]);const A=J*ze(l/we);y=Eo(y,g,A),Q.push(g),I.push(y),ue.push(mt(y,g))}const C=96,U=48,Y=C*U,z=new Float32Array(Y*3),de=new Float32Array(Y*2),Ae=new Float32Array(Y);for(let s=0,l=0;s<U;s++){const h=-b+s/(U-1)*xe.width;for(let o=0;o<C;o++,l++){const m=-k+o/(C-1)*xe.length,g=-h*i+m*x+F,y=m*i+h*x;de[l*2]=m,de[l*2+1]=h,Ae[l]=g;const S=Math.min(E-1.001,Math.max(0,g/te)),A=Math.floor(S),V=S-A,He=Me=>[Me[A][0]+(Me[A+1][0]-Me[A][0])*V,Me[A][1]+(Me[A+1][1]-Me[A][1])*V,Me[A][2]+(Me[A+1][2]-Me[A][2])*V],Be=He(G),at=$e(He(ue)),ot=$e(He(I)),Ra=Math.max(0,g-ae),nt=t.curl*(y/L)*(y/L)*L*c*ze(Ra/Math.max(.001,t.sag));z[l*3]=Be[0]+at[0]*y*c+ot[0]*nt,z[l*3+1]=Be[1]+at[1]*y*c+ot[1]*nt,z[l*3+2]=Be[2]+at[2]*y*c+ot[2]*nt}}const Le=xe.length/(C-1)*c,pe=xe.width/(U-1)*c,be=Math.hypot(Le,pe),Se=[];for(let s=0;s<U;s++)for(let l=0;l<C;l++){const h=l+s*C;l+1<C&&Se.push([h,h+1,Le]),s+1<U&&Se.push([h,h+C,pe]),l+1<C&&s+1<U&&(Se.push([h,h+C+1,be]),Se.push([h+1,h+C,be]))}const ve=new Float32Array(Y),Ee=Math.max(3,t.sag*.5);for(let s=0;s<Y;s++)ve[s]=1-ze((Ae[s]-ae)/Ee);const Ie=new Float32Array(Y),le=new Float32Array(Y),fe=new Float32Array(Y),me=new Float32Array(Y),Ne=(s,l)=>{for(let h=0;h<U;h++)for(let o=0;o<C;o++){let m=0,g=0;for(let y=-1;y<=1;y++){const S=h+y;if(!(S<0||S>=U))for(let A=-1;A<=1;A++){const V=o+A;V<0||V>=C||(m+=s[V+S*C],g++)}}l[o+h*C]=m/g}},De=(s,l)=>{for(let h=0;h<Y;h++){const o=z[h*3],m=z[h*3+1],g=z[h*3+2],y=Math.hypot(o,m,g)||1e-6,S=d(o,m,g),A=Math.min(y,S-t.gap);le[h]=y,fe[h]=A+(S-A)*ve[h]-y}for(let h=0;h<l;h++)Ne(fe,me),fe.set(me);for(let h=0;h<Y;h++){const o=(le[h]+fe[h]*s)/le[h];z[h*3]*=o,z[h*3+1]*=o,z[h*3+2]*=o}},je=[];for(let s=0;s<U;s++)for(let l=0;l<C;l++){const h=[];l>0&&h.push(l-1+s*C),l+1<C&&h.push(l+1+s*C),s>0&&h.push(l+(s-1)*C),s+1<U&&h.push(l+(s+1)*C),je.push(Int32Array.from(h))}const ge=new Float32Array(Y*3),Re=s=>{for(let l=0;l<Y;l++){const h=je[l];let o=0,m=0,g=0;for(let A=0;A<h.length;A++){const V=h[A];o+=z[V*3],m+=z[V*3+1],g+=z[V*3+2]}const y=1/h.length,S=s*(1-ve[l]*.85);ge[l*3]=z[l*3]+(o*y-z[l*3])*S,ge[l*3+1]=z[l*3+1]+(m*y-z[l*3+1])*S,ge[l*3+2]=z[l*3+2]+(g*y-z[l*3+2])*S}z.set(ge)},ye=Math.min(1,Math.max(0,t.soft)),Ce=.6*ye,M=-(Ce+.03*ye),O=1+Math.round(ye*3),H=1-Math.min(1,Math.max(0,t.gather??0));De(1,O);for(let s=0;s<24;s++){for(const[l,h,o]of Se){const m=z[h*3]-z[l*3],g=z[h*3+1]-z[l*3+1],y=z[h*3+2]-z[l*3+2],S=Math.hypot(m,g,y)||1e-6,A=(S-o)/S*.4*.5*(S<o?H:1);z[l*3]+=m*A,z[l*3+1]+=g*A,z[l*3+2]+=y*A,z[h*3]-=m*A,z[h*3+1]-=g*A,z[h*3+2]-=y*A}Ce>0&&(Re(Ce),Re(M)),De(.7,O)}for(let s=0;s<Y;s++){const l=z[s*3],h=z[s*3+1],o=z[s*3+2],m=Math.hypot(l,h,o)||1e-6,g=d(l,h,o),y=Math.min(m,g-t.gap*(1-ve[s])*.5),S=y/m;z[s*3]=l*S,z[s*3+1]=h*S,z[s*3+2]=o*S,Ie[s]=Math.min(1,Math.max(0,(g-y)/.08))}const P=new Uint16Array((C-1)*(U-1)*6);for(let s=0,l=0;s<U-1;s++)for(let h=0;h<C-1;h++){const o=h+s*C;P[l++]=o,P[l++]=o+1,P[l++]=o+C+1,P[l++]=o,P[l++]=o+C+1,P[l++]=o+C}const q=new Float32Array(Y*3);xt(z,P,q);const n=new Pt;return n.setIndex(new he(P,1)),n.setAttribute("position",new he(z,3)),n.setAttribute("normal",new he(q,3)),n.setAttribute("aRest",new he(z,3)),n.setAttribute("aLift",new he(Ie,1)),n.setAttribute("aCrease",new he(new Float32Array(Y),1)),n.setAttribute("aMm",new he(de,2)),n.boundingSphere=e.geometry.boundingSphere,{geometry:n,arc:1,yScale:1,mmAttr:!0,floats:!0,cavity:Ho(d)}}const sa=`
  uniform float uReflect;
  uniform float uGroundY;
  uniform vec3 uGroundN;
  uniform float uReveal;
  uniform float uReflectFall;
  float reflectFade(vec3 world) {
    // depth under the mirror plane. uGroundN is (0, 1, 0) and uGroundY the plane's
    // height for a level floor (the lab, the lake); the gallery's mirror passes
    // the view's own up, so the fade follows that ground instead of world down.
    float below = uGroundY - dot(uGroundN, world);
    return (uReflect >= 0.0 ? uReflect * (1.0 - smoothstep(0.0, uReflectFall, below)) : 1.0) * uReveal;
  }
`,la=`
  /* the floating strip (see "the floating strip"): turned with the eye by uFloatTurn, then
     fitted to the cavity where it now is */
  uniform sampler2D uCavity;
  uniform float uFloatTurn;
  uniform float uFloatOn;
  float cavityAt(vec3 p) {
    float r = max(length(p), 1e-6);
    vec2 uv = vec2((atan(p.x, p.z) + 3.14159265) / 6.2831853, (asin(clamp(p.y / r, -1.0, 1.0)) + 1.5707963) / 3.14159265);
    return texture2D(uCavity, uv).r;
  }
  attribute vec3 aRest;
  attribute float aLift;
  attribute float aCrease;
  attribute vec2 aMm;
  varying vec3 vRest;
  varying float vLift;
  varying float vCrease;
  varying vec2 vMm;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    vRest = aRest;
    vLift = aLift;
    vCrease = aCrease;
    vMm = aMm;
    vec3 p = position;
    vec3 nrm = normal;
    if (uFloatOn > .5 && uFloatTurn != 0.0) {
      float c = cos(uFloatTurn), s = sin(uFloatTurn);
      vec3 q = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
      p = q * (cavityAt(q) / max(cavityAt(position), 1e-4));
      nrm = vec3(nrm.x * c + nrm.z * s, nrm.y, -nrm.x * s + nrm.z * c);
    }
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    // a degenerate vertex (a pole, a collapsed fold) can carry a zero normal;
    // normalize() of it is NaN, which the post blurs spread into squares
    vec3 normalW = mat3(modelMatrix) * nrm;
    vNormalW = dot(normalW, normalW) > 1e-20 ? normalize(normalW) : vec3(0.0, 1.0, 0.0);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ia=`
  ${to}
  ${ao}
  ${oo}
  ${no}
  ${sa}
  uniform sampler2D uPhoto;
  uniform sampler2D uEdgePrint;
  uniform float uImageAspect;
  uniform float uSeed;
  uniform float uArc;
  uniform float uYScale;
  uniform float uWear;
  uniform float uBackFace;
  uniform float uBleed;
  uniform float uMmAttr;
  uniform float uFlip;
  uniform float uSheer;
  uniform float uSoftRim;
  uniform float uSheen;
  uniform float uGloss;
  uniform float uGrain;
  uniform vec3 uKey;
  uniform float uKeyIntensity;
  /* distance (each already scaled by the haze): the photo seen through that many more
     mip levels, the edges letting go (the cut feathers out over millimetres), and
     the whole sheet fading toward the air's colour */
  uniform float uHazePhoto;
  uniform float uHazeEdge;
  uniform float uHazeWash;
  uniform vec3 uAir;
  /* how far the picture has come up in the window, 0…1.45 (darks first, as the film's
     develop); 1.45 is the developed print, which the lab and the gallery hold */
  uniform float uDevelop;
  varying vec3 vRest;
  varying float vLift;
  varying float vCrease;
  varying vec2 vMm;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    // pressed: the place on the strip from where the fragment sits around the axis;
    // draped: the cloth carries its own mm
    float theta = atan(vRest.x, vRest.z + 1e-6);
    vec2 mm = uMmAttr > .5 ? vMm : vec2(theta * STRIP.x / uArc, vRest.y * uYScale);
    // uFlip turns the strip over: the emulsion faces the other side, so that side
    // gets the near face (sharp, lit) and reads the picture the right way round
    bool facing = gl_FrontFacing != (uFlip > .5);
    if (uFlip > .5) mm.x = -mm.x;
    float d = stripTornOutline(mm, uSeed);
    float dh = stripHole(mm);
    float alpha = stripCoverage(mm, uSeed, d, dh, uWear * (1.0 + uHazeEdge * 4.0));
    if (alpha < .01) discard;

    // the window, and one corner where the dye has bled past it into the stock
    float inFrame = sheetWindow(mm, uSeed);
    vec2 corner = WINDOW * vec2(sign(fract(uSeed * .37) - .5), sign(fract(uSeed * .61) - .5));
    float toCorner = length(mm - corner) + (filmNoise(mm * .45 + uSeed * 8.0) - .5) * 7.0;
    inFrame = max(inFrame, (1.0 - smoothstep(2.0, 9.0, toCorner)) * uBleed);

    float bias = (facing ? 0.0 : 1.6) + uHazePhoto;
    vec3 color;
    float a;
    stripFace(mm, uSeed, d, dh, inFrame, uPhoto, uImageAspect, bias, uEdgePrint, uDevelop, color, a);

    // creases read whiter; where the sheet lies on the wall, a trapped pocket of air is a shade lighter
    color += vCrease * .10;
    a += vCrease * .10;
    float pocket = smoothstep(.72, .92, filmNoise(mm * .3 + uSeed * 9.0)) * (1.0 - smoothstep(0.0, .25, vLift));
    color += pocket * .045;
    a -= pocket * .08;

    // one key, behind-above: the sheet is lit mostly through, so it is brightest where the light comes through it
    vec3 n = normalize(vNormalW);
    vec3 eye = normalize(cameraPosition - vWorld);
    if (dot(n, eye) < 0.0) n = -n;
    float through = max(0.0, dot(-n, uKey));
    float on = max(0.0, dot(n, uKey));
    color *= .9 + (.16 * through + .05 * on) * uKeyIntensity;
    // film has a hard little highlight; gauze has almost none (uGloss), and instead a
    // broad velvet light where the key grazes the weave (uSheen)
    color += pow(max(0.0, dot(reflect(-eye, n), uKey)), 24.0) * .07 * uGloss * uKeyIntensity;
    float graze = 1.0 - abs(dot(n, eye));
    color += uSheen * graze * graze * (.5 + .5 * dot(n, uKey)) * .14 * uKeyIntensity;
    // at a grazing edge the weave thins: lighter, and letting more through, so the
    // outline furs instead of drawing a line
    float fres = graze * graze * graze;
    color = mix(color, vec3(.97, .965, .955), uSoftRim * fres * .6);
    a *= 1.0 - uSoftRim * fres * .55;

    if (!facing) {
      // the far face: the same image mirrored, dimmer, softer (the bias above), a touch cooler
      color = mix(vec3(.80, .82, .84), color, uBackFace) * vec3(.975, .99, 1.015);
      a *= .85;
    }
    // at a distance the sheet recedes into the air: its colour goes toward the air's, its dye thins
    color = mix(color, uAir, uHazeWash * .55);
    a *= 1.0 - uHazeWash * .3;
    // a fine screen-space grain, so the flats are not plastic
    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
    color += grain * uGrain;
    gl_FragColor = vec4(color, alpha * clamp(a * uSheer, 0.0, 1.0) * reflectFade(vWorld));
  }
`,dt=`
  varying vec3 vNormalW;
  varying vec3 vViewW;
  varying vec3 vModel;
  varying vec3 vWorld;
  varying vec3 vCentre;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vModel = position;
    vWorld = world.xyz;
    vCentre = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    // a degenerate vertex (a pole, a collapsed fold) can carry a zero normal;
    // normalize() of it is NaN, which the post blurs spread into squares
    vec3 normalW = mat3(modelMatrix) * normal;
    vNormalW = dot(normalW, normalW) > 1e-20 ? normalize(normalW) : vec3(0.0, 1.0, 0.0);
    vViewW = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Ft=`
  ${sa}
  /* A studio sheen on the facing wall (the gallery's knob; 0 everywhere else):
     a soft lobe of light fixed to the eye, not the form, so the vessel turns
     under it. uSheenAt: x/y on the screen (−1…1) where it sits; uSheenShape:
     x size (radians), y softness (share of the size the gradient spans), z how
     much it gathers toward the silhouette, w how far it wanders; uSheenMotion:
     x speed, y breath (brightness swelling), z the shape's tilt (radians). The
     core is uSheenColor, easing to uSheenEdge at its rim. */
  uniform float uSheen0;
  uniform vec3 uSheenColor;
  uniform vec3 uSheenEdge;
  uniform vec2 uSheenAt;
  uniform vec4 uSheenShape;
  uniform vec3 uSheenMotion;
  uniform float uSheenTime;
  // 0 lays the sheen over the glass as a colour (as built); 1 adds it as light, brightening what is there
  uniform float uSheenAdd;
  vec4 studioSheen(vec3 nWorld, float facing) {
    if (uSheen0 <= 0.0) return vec4(0.0);
    vec3 nv = normalize((viewMatrix * vec4(nWorld, 0.0)).xyz);
    float t = uSheenTime * uSheenMotion.x;
    vec2 at = uSheenAt + uSheenShape.w * vec2(sin(t * .71) + .4 * sin(t * 1.93 + 1.3), cos(t * .53) * .8 + .3 * sin(t * 1.37));
    // the lobe on the screen: where the normal points, against where the light sits, stretched by the tilt
    vec2 d = nv.xy - clamp(at, -1.5, 1.5) * .85;
    float c = cos(uSheenMotion.z), s = sin(uSheenMotion.z);
    d = vec2(c * d.x + s * d.y, -s * d.x + c * d.y);
    d.y *= 1.6;
    float r = length(d);
    float size = max(.02, uSheenShape.x);
    float soft = clamp(uSheenShape.y, .01, 1.0);
    float lobe = 1.0 - smoothstep(size * (1.0 - soft), size * (1.0 + soft * .6), r);
    lobe *= mix(1.0, smoothstep(.0, .9, 1.0 - facing), uSheenShape.z);
    float breath = 1.0 + uSheenMotion.y * .5 * sin(uSheenTime * 1.1 + 0.7);
    float k = clamp(lobe * uSheen0 * breath, 0.0, 1.5);
    vec3 tone = mix(uSheenEdge, uSheenColor, smoothstep(0.0, 1.0, lobe));
    return vec4(tone, k);
  }
  uniform vec3 uKey;
  uniform float uKeyIntensity;
  uniform float uRim;
  uniform float uFrostN;
  uniform float uFrostSize;
  uniform float uFrostStrength;
  uniform float uThickness;
  uniform float uSeed;
  uniform float uWarmth;
  uniform vec3 uMemoryTint;
  uniform float uMemoryTintAmount;
  uniform vec2 uTintSpan;
  uniform vec3 uMemoryTintDeep;
  uniform float uMemoryTintDepth;
  // the stain's shape up the glass: x where the deep foot band holds to, y where it
  // has blended into the tone, z where the tone has thinned to nothing (0–1 of the height)
  uniform vec3 uTintBand;
  uniform vec3 uPatch[3];
  /* distance (each already scaled by the haze): the view through the glass smeared
     further, the rim lines and the gathering of alpha at the silhouette letting go,
     the body fading toward the air; and the mist that stands off the glass. */
  uniform float uHazePhoto;
  uniform float uHazeEdge;
  uniform float uHazeWash;
  uniform float uHazeMist;
  uniform float uHazeSpread;
  uniform float uHazeGlow;
  uniform float uHazeFrost;
  uniform float uHazeGrain;
  uniform float uHazeShade;
  uniform vec3 uAir;
  /* the glow's life: seconds, how much the halo itself moves (0 is still), and
     how much of the halo is there at all under the streaks */
  uniform float uTime;
  uniform float uGlowMove;
  uniform float uGlowBase;
  /* the streaks: runners of light along the form's edges — how many, how bright,
     their speed (rad/s), the tail they leave (rad) and the soft front, how long
     one lives (s) and for what part of that it is lit, the chance one runs round
     the form itself rather than round the silhouette, the chance it runs up or
     down one lobe, and how much it flickers along its length */
  uniform float uStreakN;
  uniform float uStreakGain;
  uniform float uStreakSpeed;
  uniform float uStreakTail;
  uniform float uStreakHead;
  uniform float uStreakLife;
  uniform float uStreakDuty;
  uniform float uStreakRound;
  uniform float uStreakUp;
  uniform float uStreakFlicker;
  /* two highlights set into the room and sliding round it: how bright, how fast
     (rad/s), how wide each one is (rad), the height it travels through and how
     far it climbs and falls around that, and how far apart the two are set (rad) */
  uniform float uFlowGain;
  uniform float uFlowSpeed;
  uniform float uFlowSoft;
  uniform float uFlowLift;
  uniform float uFlowRise;
  uniform float uFlowApart;
  /* how long the light's edge runs out (0 a clean spot, 1 a long soft fall-off),
     how much it asserts over what is behind it, and its colours: the core, and
     the rim of the first light and of the second */
  uniform float uFlowFeather;
  uniform float uFlowSheer;
  uniform vec3 uFlowCore;
  uniform vec3 uFlowEdgeA;
  uniform vec3 uFlowEdgeB;
  /* the memory's colour in the highlights: how much (0 none), that colour at
     full brightness, the beat between flashes (s) and how far a flash lifts them */
  uniform float uFlash;
  uniform vec3 uFlashColor;
  uniform float uFlashEvery;
  uniform float uFlashGain;
  /* two lights set round the memory's colour (both 0 without one): a tint fill —
     broad, soft, above, in a pale tone of the memory's hue — its strength, its
     breadth and its colour; and a neutral white key that shows the glass for
     what it is — its strength and how crisp it is */
  uniform float uFillLight;
  uniform float uFillSoft;
  uniform vec3 uFillColor;
  uniform float uWhiteLight;
  uniform float uWhiteSharp;
  /* the surface's fine texture: which (0 none, 1 satin, 2 sandblast, 3 brushed,
     4 ripple, 5 hammered), how far it tilts the surface, its grain (1 as drawn,
     larger finer), and the matte veil it leaves on the glass */
  uniform float uTexKind;
  uniform float uTexAmount;
  uniform float uTexScale;
  uniform float uTexMatte;
  varying vec3 vNormalW;
  varying vec3 vViewW;
  varying vec3 vModel;
  varying vec3 vWorld;
  varying vec3 vCentre;
  float gHash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float gNoise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(gHash(i), gHash(i + vec3(1, 0, 0)), f.x), mix(gHash(i + vec3(0, 1, 0)), gHash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(gHash(i + vec3(0, 0, 1)), gHash(i + vec3(1, 0, 1)), f.x), mix(gHash(i + vec3(0, 1, 1)), gHash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  /* The illumination at a distance: a pale band of light just inside a surface's
     silhouette — as a long exposure under water leaves a body's edge luminous —
     brighter on the side the key is on, 0…1 before uHazeGlow. The band is a
     bump in facing (dot(n, v)) peaking well inside the silhouette: facing goes
     as the square root of the distance to the edge on screen, so a band set
     near 0 is a one-pixel line and one peaking around .3 is a soft swell some
     way in — wide enough that the mist shells' bands overlap and sum to one
     halo instead of a ring each. width (0…1, the outer shells) pushes the peak
     in and lets it run further.
     It is alive, by uGlowMove: a breath over eight seconds that swells the band
     outward as it brightens; a flow — light moving along the edge, as caustics
     wander over a body under water — from a noise field drifting slowly round
     the form; and a shimmer, finer and quicker and faint, so it flickers
     rather than pulses. All of it is a function of the clock, nothing is
     stored, and at 0 it is the still band.
     Over that, the streaks (streaksAt): the light running along one edge at a
     time and fading behind itself. */
  const float PI2 = 6.2831853;
  float wrapAngle(float a) { return mod(a + 3.14159265, PI2) - 3.14159265; }
  /* A comet along its path: s is the signed distance from the head along the
     path, positive ahead. A short soft front, and behind it a tail that fades
     as it is left — exp, so it never quite ends. */
  float comet(float s) { return s > 0.0 ? exp(-s / max(uStreakHead, .01)) : exp(s / max(uStreakTail, .01)); }
  /* The streaks. Each runner has a life of its own length (uStreakLife, varied),
     lit for uStreakDuty of it and rising and dying softly inside that; every
     life starts from a new place, in a new direction, on a path chosen by the
     seed — round the silhouette as seen (theta, the angle on screen about the
     form's centre, so it is always on the edge), round the form itself (phi,
     the model's azimuth: it goes behind and comes back), or up or down the form
     (psi, the elevation) within a window of azimuth, so one lobe's edge lights
     and not the others. Where a point lies on the path relative to the head
     gives the comet; a slow noise along the length makes it flicker. Nothing
     is stored: all of it is read off the clock. */
  float streaksAt(float theta, float phi, float psi) {
    float sum = 0.0;
    for (int i = 0; i < 8; i++) {
      if (float(i) >= uStreakN) break;
      float fi = float(i) * 3.7 + uSeed * 11.0;
      float period = uStreakLife * (.7 + .6 * gHash(vec3(fi, 1.3, 2.7)));
      float tt = uTime / period + gHash(vec3(fi, 5.1, .4));
      float life = floor(tt), u = fract(tt);
      if (u > uStreakDuty) continue;
      float p = u / max(uStreakDuty, .01);
      float env = smoothstep(0.0, .18, p) * (1.0 - smoothstep(.55, 1.0, p));
      // this life's draw: where it starts, which way, how fast, which path
      float h0 = gHash(vec3(fi, life, 4.4)), h1 = gHash(vec3(fi, life, 8.8)), h2 = gHash(vec3(fi, life, 2.2));
      float h3 = gHash(vec3(fi, life, 6.6)), h4 = gHash(vec3(fi, life, 9.9));
      float dir = h1 < .5 ? -1.0 : 1.0;
      float speed = uStreakSpeed * (.7 + .6 * h2);
      float head = h0 * PI2 + dir * speed * u * period;
      float along, window = 1.0;
      if (h3 < uStreakUp) {
        along = psi;
        // up or down: start from the bottom or the top, and stay on one side of the form
        head = -dir * 3.0 + dir * speed * 2.0 * u * period;
        window = 1.0 - smoothstep(.45, 1.3, abs(wrapAngle(phi - h4 * PI2)));
      } else if (h4 < uStreakRound) {
        along = phi;
      } else {
        along = theta;
      }
      float s = wrapAngle(along - head) * dir;
      float c = comet(s) * env * window;
      // a flicker along the trail, slow and uneven, so the light is not one smooth comet
      c *= 1.0 - uStreakFlicker * .8 * gNoise(vec3(along * 2.5, uTime * .6 + fi, psi * 1.5));
      sum += c;
    }
    return sum;
  }
  float glowAt(float facing, vec3 n, float width) {
    float m = uGlowMove;
    float breath = sin(uTime * 0.785); // 2π / 8 s
    float peak = mix(.3, .45, width) + m * .05 * breath;
    float band = smoothstep(0.0, peak, facing) * (1.0 - smoothstep(peak, mix(.8, 1.0, width) + m * .06 * breath, facing));
    // where the surface is seen nearly edge-on (a flat top from eye level) the band
    // is only a pixel or two wide and the nested shells draw as stacked rings; the
    // derivative of facing says how wide the band is on screen, and it lets go
    // below a few pixels. Measured on the smooth normal: the mist's facing is
    // flat per triangle near the edge, and its derivative would cut the band
    // along every triangle's edge.
    float smoothFacing = max(0.0, dot(n, normalize(vViewW)));
    band *= 1.0 - smoothstep(.06, .2, fwidth(smoothFacing));
    float lit = .6 + .6 * smoothstep(-.4, 1.0, dot(n, uKey)) * uKeyIntensity;
    float flow = gNoise(vModel * 1.9 + vec3(uTime * .09, uTime * .05, -uTime * .07) + uSeed);
    float shimmer = gNoise(vModel * 5.5 + vec3(0.0, uTime * .7, uTime * .4) + uSeed * 3.0);
    float life = 1.0 + m * (.14 * breath + .7 * (flow - .5) + .3 * (shimmer - .5));
    float halo = uGlowBase * max(0.0, life);
    float streak = 0.0;
    if (uStreakN > .5 && uStreakGain > 0.0) {
      // the point's angle on screen about the form's centre, and its azimuth and elevation on the form
      vec3 d = mat3(viewMatrix) * (vWorld - vCentre);
      float theta = atan(d.y, d.x);
      float phi = atan(vModel.z, vModel.x);
      vec3 md = normalize(vModel);
      float psi = asin(clamp(md.y, -1.0, 1.0)) * 2.0;
      streak = streaksAt(theta, phi, psi) * uStreakGain;
    }
    return band * lit * uHazeGlow * (halo + streak);
  }
  /* What the glow is made of: whiter than the air, a touch cool. */
  vec3 glowColor() { return mix(vec3(1.0, 1.0, 1.0), uAir, .25) * vec3(.985, 1.0, 1.01); }
  /* Two catches of light in the room, read off the clock so nothing is stored.
     Each turns, and its height rises and falls on a slower beat than the turn,
     the two out of step — so a light climbs as it comes round instead of
     staying on one line. The glass lights where it reflects that way. */
  /* A flash of the memory's colour in light i: a quick swell and a long fall,
     on its own beat (each light a little slower than the last, and set off by
     the vessel's seed so a gallery of them never flashes together). */
  float flashAt(float i) {
    float period = max(uFlashEvery, .5) * (1.0 + .37 * i);
    float t = mod(uTime + i * 1.9 + uSeed * 3.1, period);
    return t < .22 ? smoothstep(0.0, .22, t) : exp(-(t - .22) / .75);
  }
  vec3 catchLight(vec3 n, vec3 v) {
    if (uFlowGain <= 0.0) return vec3(0.0);
    vec3 refl = normalize(reflect(-v, n));
    // a frosted surface spreads each light wider and lower rather than losing it
    float soft = max(uFlowSoft, 0.02) * (1.0 + 2.5 * uHazeFrost);
    // the feather trades the spot's core for a wide, low tail, so the light has no edge
    float wide = soft * (1.0 + 3.0 * uFlowFeather);
    vec3 sum = vec3(0.0);
    for (int i = 0; i < 2; i++) {
      float phase = uTime * uFlowSpeed + float(i) * uFlowApart;
      // half the turn's rate, so a light is still climbing when it has come back round
      float lift = clamp(uFlowLift + sin(phase * 0.5 + float(i) * 2.2) * uFlowRise, -1.05, 1.15);
      float cl = cos(lift), sl = sin(lift);
      vec3 L = normalize(vec3(sin(phase) * cl, sl, cos(phase) * cl));
      float d = acos(clamp(dot(refl, L), -1.0, 1.0));
      float core = exp(-(d * d) / (soft * soft));
      float tail = exp(-(d * d) / (wide * wide));
      float spot = core * (1.0 - .65 * uFlowFeather) + tail * .45 * uFlowFeather;
      // the core takes the stock's base, the fall-off the light's own end of it
      vec3 rim = i == 0 ? uFlowEdgeA : uFlowEdgeB;
      vec3 tint = mix(rim, uFlowCore, core / max(core + tail * uFlowFeather, 1e-3));
      // the memory's colour: always a little in the light, deepest and brightest at a flash
      float flash = uFlash * flashAt(float(i));
      tint = mix(tint, uFlashColor, uFlash * (.4 + .6 * flashAt(float(i))));
      sum += tint * spot * (1.0 + uFlashGain * flash) * (i == 0 ? 1.0 : .82);
    }
    return sum * uFlowGain * (1.0 - uHazeEdge) / (1.0 + 1.5 * uHazeFrost);
  }
  /* A light laid over the glass without clipping to a flat white disc: screened, so
     it brightens what is there and saturates softly. */
  vec3 addLight(vec3 color, vec3 light) { return 1.0 - (1.0 - color) * (1.0 - clamp(light, 0.0, 1.0)); }

  /* The surface's fine texture, as a height over the form (model space, so it stays
     on the glass as the eye goes round). Each is soft — a matte rather than a pattern. */
  float texCell(vec3 q) {
    vec3 i = floor(q), f = fract(q);
    float best = 8.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 o = vec3(float(x), float(y), float(z));
      vec3 c = o + vec3(gHash(i + o), gHash(i + o + 17.3), gHash(i + o + 31.7)) - f;
      best = min(best, dot(c, c));
    }
    return best;
  }
  float texHeight(vec3 p) {
    float s = uTexScale;
    if (uTexKind < 1.5) {
      vec3 q = p * 14.0 * s;
      return gNoise(q) * .65 + gNoise(q * 2.03 + 7.1) * .35;
    }
    if (uTexKind < 2.5) return gNoise(p * 120.0 * s);
    if (uTexKind < 3.5) return gNoise(vec3(p.x * 55.0, p.y * 2.5, p.z * 55.0) * s);
    if (uTexKind < 4.5) return .5 + .5 * sin(p.y * 16.0 * s + gNoise(p * 3.0) * 2.5);
    return smoothstep(0.0, .8, texCell(p * 9.0 * s));
  }
  /* The normal the texture tilts the light by; the smooth normal carries the rim and
     the silhouette, so the outline stays clean. */
  float texFreq() {
    float f = uTexKind < 1.5 ? 14.0 : uTexKind < 2.5 ? 120.0 : uTexKind < 3.5 ? 55.0 : uTexKind < 4.5 ? 16.0 : 9.0;
    return f * max(uTexScale, .1);
  }
  vec3 texNormal(vec3 n) {
    if (uTexKind < .5 || uTexAmount <= 0.0) return n;
    float freq = texFreq();
    float e = .15 / freq;
    float h = texHeight(vModel);
    vec3 grad = vec3(texHeight(vModel + vec3(e, 0.0, 0.0)) - h, texHeight(vModel + vec3(0.0, e, 0.0)) - h, texHeight(vModel + vec3(0.0, 0.0, e)) - h) / e;
    // a slope per unit of the pattern, not of the form, so the knob means the same at every grain
    grad /= freq;
    grad -= n * dot(grad, n);
    return normalize(n - grad * uTexAmount * .9);
  }
  /* The distance's frost: a fine sandblast over the surface, on top of any texture. */
  vec3 hazeFrostNormal(vec3 n) {
    if (uHazeFrost <= 0.0) return n;
    vec3 p = vModel * 90.0 * max(uHazeGrain, .1);
    float h = gNoise(p) * .6 + gNoise(p * 2.3 + 5.1) * .4;
    vec3 grad = vec3(
      gNoise(p + vec3(.2, 0.0, 0.0)) * .6 + gNoise((p + vec3(.2, 0.0, 0.0)) * 2.3 + 5.1) * .4 - h,
      gNoise(p + vec3(0.0, .2, 0.0)) * .6 + gNoise((p + vec3(0.0, .2, 0.0)) * 2.3 + 5.1) * .4 - h,
      gNoise(p + vec3(0.0, 0.0, .2)) * .6 + gNoise((p + vec3(0.0, 0.0, .2)) * 2.3 + 5.1) * .4 - h) / .2;
    grad -= n * dot(grad, n);
    return normalize(n - grad * uHazeFrost * .5);
  }
  // how much frost sits here, 0–1
  float frostAt(vec3 dir) {
    float breath = 0.0;
    for (int i = 0; i < 3; i++) {
      if (float(i) < uFrostN - .5) {
        float dd = length(dir - uPatch[i]) + (gNoise(vModel * 3.0 + float(i) * 7.0 + uSeed) - .5) * .35;
        breath += 1.0 - smoothstep(uFrostSize * .25, uFrostSize * .6, dd);
      }
    }
    return clamp(breath, 0.0, 1.0) * uFrostStrength * (.7 + .3 * gNoise(vModel * 9.0 - uSeed));
  }
  // A stain fixed to the glass that rises from its foot, in the memory's landing
  // tone (uMemoryTint): a narrow deeper band of that tone (uMemoryTintDeep) held
  // over the lowest 3% of the height, blending into the tone itself by 16%, and
  // the tone thinning in a straight line to nothing half-way up. uTintSpan is
  // the glass's lowest and highest y in model space. The tone is laid as a filter
  // over what the glass shows (a pale ground becomes the tone), and tintAssert
  // lifts the glass's alpha so it reads through the thin face.
  float tintUp() {
    return clamp((vModel.y - uTintSpan.x) / max(1e-3, uTintSpan.y - uTintSpan.x), 0.0, 1.0);
  }
  float tintRise() {
    return clamp((uTintBand.z - tintUp()) / max(1e-3, uTintBand.z - uTintBand.x), 0.0, 1.0);
  }
  float tintFoot() {
    if (uMemoryTintAmount <= 0.0) return 0.0;
    return (1.0 - smoothstep(uTintBand.x, max(uTintBand.x + 1e-3, uTintBand.y), tintUp())) * uMemoryTintDepth;
  }
  float tintAssert() {
    if (uMemoryTintAmount <= 0.0) return 0.0;
    return max(tintFoot() * .6, tintRise() * uMemoryTintAmount * .3);
  }
  vec3 feelingTint(vec3 color, float facing) {
    if (uMemoryTintAmount <= 0.0) return color;
    // the pale ground the palette's tones are seen on (linear)
    const float GROUND = .83;
    color *= mix(vec3(1.0), min(uMemoryTint / GROUND, vec3(1.1)), tintRise() * uMemoryTintAmount);
    return mix(color, color * uMemoryTintDeep / GROUND, tintFoot());
  }
  /* The tint fill: a broad soft light in the memory's hue, high above the glass and
     a little to the left and in front. It reaches the wall through the glass, wrapped
     wide so it spreads round the form, and nearer the top (it is above, so the upper
     glass is nearer it); off the surface it is a very wide, low reflection, stronger
     toward the grazing edge. What it gives is how much of it falls there; the glass's
     own colour is not touched. */
  float fillLight(vec3 n, vec3 v, float back) {
    if (uFillLight <= 0.0) return 0.0;
    vec3 L = normalize(vec3(-.35, 1.0, .45));
    float wrap = mix(.35, .8, uFillSoft);
    float through = clamp((dot(n, L) + wrap) / (1.0 + wrap), 0.0, 1.0);
    // little of it gets down to the foot, where the stain's own deep colour is
    float reach = mix(.12, 1.0, smoothstep(.04, .6, tintUp()));
    through *= through * reach;
    vec3 r = reflect(-v, n);
    float spread = mix(.6, 1.3, uFillSoft);
    float d = acos(clamp(dot(r, L), -1.0, 1.0));
    float sheen = exp(-(d * d) / (spread * spread)) * (.25 + .75 * pow(1.0 - max(dot(n, v), 0.0), 2.0)) * reach;
    return uFillLight * (.6 * through + .4 * sheen) * mix(1.0, .5, back) * (1.0 - uHazeEdge * .5);
  }
  /* Where the fill falls, the light the glass passes and reflects is the fill's colour
     (taken at unit brightness, so it colours without darkening), and a little brighter.
     Laid over pale glass as light alone, a pale light would only whiten it. */
  vec3 lightByFill(vec3 color, float w) {
    vec3 hue = uFillColor / max(dot(uFillColor, vec3(.2126, .7152, .0722)), 1e-3);
    color = mix(color, color * hue, clamp(w * 2.5, 0.0, 1.0));
    return addLight(color, uFillColor * w * .3);
  }
  /* The neutral white key, from the room's key direction: a crisp highlight with a
     narrow soft shoulder, on the facing wall and, weaker, on the far wall seen
     through it (so the two layers part), and a clean bright line just inside the
     silhouette on the side it lights (the wall's thickness, edge-on). White: it
     takes nothing of the memory's colour. 0…1+, laid over the glass by the caller. */
  float whiteLight(vec3 n, vec3 v, float back, float g) {
    if (uWhiteLight <= 0.0) return 0.0;
    vec3 h = normalize(uKey + v);
    float nh = max(dot(n, h), 0.0);
    float shine = mix(60.0, 420.0, uWhiteSharp);
    float spot = pow(nh, shine) + .18 * pow(nh, shine * .12);
    float lit = smoothstep(-.2, .8, dot(n, uKey));
    float edge = pow(g, mix(5.0, 9.0, uWhiteSharp)) * (1.0 - smoothstep(.95, 1.0, g)) * lit;
    return uWhiteLight * uKeyIntensity * (spot + .45 * edge) * mix(1.0, .4, back) * (1.0 - uHazeEdge);
  }
`,pt=`
  ${Ft}
  void main() {
    vec3 n = normalize(vNormalW);
    vec3 v = normalize(vViewW);
    if (dot(n, v) < 0.0) n = -n;
    float facing = max(0.0, dot(n, v));
    float fresnel = pow(1.0 - facing, 2.4);
    float thickness = mix(1.0, .55 + .9 * gNoise(vModel * 1.6 + uSeed), uThickness);
    // against the paper the rim is a cool grey, as the landing blobs are; the body a paler one
    vec3 rimColor = mix(vec3(.64, .69, .72), vec3(.70, .68, .66), uWarmth);
    vec3 body = mix(vec3(.84, .87, .88), vec3(.87, .86, .85), uWarmth);
    vec3 color = feelingTint(mix(body, rimColor, fresnel), facing);
    float alpha = (.09 + .6 * fresnel * uRim) * thickness;
    alpha = mix(alpha, 1.0, tintAssert());
    // at a distance the edge lets go: the alpha no longer gathers at the silhouette
    alpha = mix(alpha, .2 * thickness, uHazeEdge * .6);

    vec3 dir = normalize(vModel);
    float frost = frostAt(dir);
    vec3 milk = vec3(.885, .90, .905) * (.95 + .07 * n.y);
    color = mix(color, milk, frost * .85);
    alpha = mix(alpha, .5 + .3 * fresnel, frost);
    // the surface's fine texture: a matte veil, and the light caught by its tilt
    vec3 nt = hazeFrostNormal(texNormal(n));
    color = mix(color, milk, uTexMatte * .35);
    alpha += uTexMatte * .15;

    float spec = pow(max(0.0, dot(reflect(-v, nt), uKey)), 28.0) * .28 * uKeyIntensity * (1.0 - uHazeEdge);
    color += spec;
    alpha += spec * .7;
    vec3 flow = catchLight(nt, v);
    color = addLight(color, flow);
    alpha += max(flow.r, max(flow.g, flow.b)) * .65 * uFlowSheer;
    float fill = fillLight(nt, v, 0.0);
    color = lightByFill(color, fill);
    alpha += fill * .1;
    float white = whiteLight(nt, v, 0.0, 1.0 - facing);
    color = addLight(color, vec3(white));
    alpha += white * .6;
    color *= mix(1.0, .74 + .38 * smoothstep(-.7, .9, dot(n, uKey)), uHazeShade);
    alpha += uHazeShade * .14;
    color = mix(color, uAir, uHazeWash * .5);
    alpha *= 1.0 - uHazeWash * .25;
    // the luminous edge
    float glow = glowAt(facing, n, 0.0);
    color = mix(color, glowColor(), clamp(glow * .6, 0.0, 1.0));
    alpha += glow * .4;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0) * reflectFade(vWorld));
  }
`,vt=`
  ${Ft}
  uniform sampler2D tScene;
  ${vo}
  uniform vec2 uResolution;
  uniform float uEnvAbove;
  uniform float uEnvBelow;
  uniform vec3 uAboveColor;
  uniform vec3 uBelowColor;
  uniform float uHorizon;
  uniform float uHorizonSoft;
  uniform float uBend;
  uniform float uGlassSoft;
  uniform float uBodyAlpha;
  uniform float uThickDark;
  uniform float uHighlight;
  // the room as the shader knows it, for what the surface reflects at a grazing angle
  vec3 env(float y) {
    float t = smoothstep(uHorizon - uHorizonSoft, uHorizon + uHorizonSoft, y);
    vec3 tint = mix(vec3(.975, 1.0, 1.02), vec3(1.02, 1.0, .975), uWarmth);
    return mix(uBelowColor * uEnvBelow, uAboveColor * uEnvAbove, t) * tint;
  }
  // the frame behind, smeared over a small radius. Carries the frame's alpha too:
  // where the frame is empty (a transparent canvas, no backdrop drawn) the glass
  // shows the room instead of black
  vec4 behind(vec2 uv, float radius) {
    vec2 r = vec2(radius * uResolution.y / uResolution.x, radius);
    vec4 c = finite4(texture2D(tScene, uv)) * 2.0;
    c += finite4(texture2D(tScene, uv + vec2(r.x, 0.0)));
    c += finite4(texture2D(tScene, uv - vec2(r.x, 0.0)));
    c += finite4(texture2D(tScene, uv + vec2(0.0, r.y)));
    c += finite4(texture2D(tScene, uv - vec2(0.0, r.y)));
    c += finite4(texture2D(tScene, uv + r * .7));
    c += finite4(texture2D(tScene, uv - r * .7));
    c += finite4(texture2D(tScene, uv + vec2(r.x, -r.y) * .7));
    c += finite4(texture2D(tScene, uv - vec2(r.x, -r.y) * .7));
    return c / 10.0;
  }
  void main() {
    // the far wall is drawn too, quieter; the view leaves the glass there and
    // bends back the other way
    // (not gl_FrontFacing: three flips the winding for a BackSide material,
    // so the far wall would pass as facing)
    vec3 n = normalize(vNormalW);
    vec3 v = normalize(vViewW);
    float back = dot(n, v) < 0.0 ? 1.0 : 0.0;
    if (back > .5) n = -n;
    float facing = max(0.0, dot(n, v));
    float g = 1.0 - facing;
    float fresnel = pow(g, 2.4);
    float uneven = mix(1.0, .55 + .9 * gNoise(vModel * 1.6 + uSeed), uThickness);
    // a walled vessel: the eye looks through the most glass at the silhouette,
    // where the wall turns edge-on, and low down where the glass gathers to stand
    float low = smoothstep(.3, -.6, vModel.y);
    float thick = clamp(mix(g, 1.0, .6 * low), 0.0, 1.0) * uneven;

    // where this fragment sits on the frame, and where the glass bends the view to:
    // along the surface normal as the eye sees it, hardly at all face-on, more
    // toward the edge, so what is behind is drawn in toward the axis
    vec2 suv = gl_FragCoord.xy / uResolution;
    vec3 nv = normalize((viewMatrix * vec4(n, 0.0)).xyz);
    vec2 aspect = vec2(uResolution.y / uResolution.x, 1.0);
    vec2 shift = -nv.xy * uBend * (.004 + .05 * g * g) * aspect;
    // the surface's fine texture tilts the view a hair wherever it is, face-on too,
    // so what is behind reads through it as through a satin or a hammered pane
    vec3 nt = hazeFrostNormal(texNormal(n));
    vec3 nvt = normalize((viewMatrix * vec4(nt, 0.0)).xyz);
    shift -= (nvt.xy - nv.xy) * (.025 + .04 * uHazeFrost) * aspect;
    // the far wall sits behind the sheet, so it must not bend the sheet: no shift there
    shift *= 1.0 - back;
    // at a distance the view through the glass is smeared a little further everywhere,
    // and a matte surface scatters it a little too
    float smear = uGlassSoft * (.002 + .05 * thick * thick) + uHazePhoto * .004 + uTexMatte * .012 + uHazeFrost * .016;
    vec4 frame = behind(clamp(suv + shift, .002, .998), smear);
    vec3 body = mix(env(0.0), frame.rgb / max(frame.a, 1e-3), frame.a);
    // the feet: the glass is thickest low down where it stands
    float foot = smoothstep(.25, 1.0, thick) * (.35 + .65 * low) * mix(1.0, .5, back);
    body *= 1.0 - uThickDark * .7 * foot * (1.0 - uHazeWash);
    // at a grazing angle the surface reflects the room instead
    vec3 refl = env(reflect(-v, nt).y);
    float mirror = pow(g, 4.0) * uRim * .6 * (1.0 - uHazeEdge * .7);
    vec3 color = mix(body, refl, mirror);
    // the live bubble's rim: a dark line just inside the silhouette (its rimPower
    // 3.3) — here the frame itself, darkened, so it still reads as glass.
    // the stain comes after it, so it is not mixed back out to the untinted body
    float rimLine = pow(g, 3.3) * uRim * (1.0 - uHazeEdge * .85);
    color = mix(color, body * .55, rimLine * .5);
    color = feelingTint(color, facing);
    // the view is fully through the glass; what the alpha carries is how much the
    // glass itself asserts over the frame — more toward the edge, and in the feet
    float alpha = uBodyAlpha * mix(.35, 1.0, g * g) * uneven + uThickDark * .25 * foot + rimLine * .35 + mirror * .5;
    alpha = mix(alpha, 1.0, tintAssert());
    // at a distance the edge lets go: the alpha no longer gathers at the silhouette,
    // so the outline is left to the mist outside it
    alpha = mix(alpha, uBodyAlpha * .5 * uneven, uHazeEdge * .6);

    vec3 dir = normalize(vModel);
    float frost = frostAt(dir);
    vec3 milk = vec3(.885, .90, .905) * (.95 + .07 * n.y);
    color = mix(color, milk, frost * .85);
    alpha = mix(alpha, .5 + .3 * fresnel, frost);
    // a matte surface: the room's own pale veil over the glass
    color = mix(color, mix(milk, env(0.0), .5), uTexMatte * .25 * (1.0 - back));
    alpha += uTexMatte * .12 * (1.0 - back);

    // the bubble's film ring: a thin bright line just inside the silhouette (its
    // filmPower 20), where the surface turns toward a large soft key
    float film = pow(g, 20.0) * (1.0 - smoothstep(.93, 1.0, g));
    float toward = smoothstep(-.4, .8, dot(n, uKey));
    float line = film * toward * uHighlight * uKeyIntensity * mix(1.0, .3, back) * (1.0 - uHazeEdge);
    color += line * .9;
    alpha += line * .6;
    // the two catches of the room, quieter through the far wall
    vec3 flow = catchLight(nt, v) * mix(1.0, .35, back);
    color = addLight(color, flow);
    alpha += max(flow.r, max(flow.g, flow.b)) * .55 * uFlowSheer;
    // the tint fill, then the white key over it, so the brightest light is white
    float fill = fillLight(nt, v, back);
    color = lightByFill(color, fill);
    alpha += fill * .1;
    float white = whiteLight(nt, v, back, g);
    color = addLight(color, vec3(white));
    alpha += white * .6;
    // a frosted body takes the key as a soft volume: a lit shoulder, a shaded side
    float shade = uHazeShade * (1.0 - back);
    color *= mix(1.0, .74 + .38 * smoothstep(-.7, .9, dot(n, uKey)), shade);
    alpha += shade * .14;
    alpha *= mix(1.0, .55, back);
    // and the body fades toward the air
    color = mix(color, uAir, uHazeWash * .5);
    alpha *= 1.0 - uHazeWash * .25;
    // the luminous edge, on the facing wall
    float glow = glowAt(1.0 - g, n, 0.0) * (1.0 - back);
    color = mix(color, glowColor(), clamp(glow * .6, 0.0, 1.0));
    alpha += glow * .4;
    // the studio sheen, on the facing wall only: laid on as light, and it asserts the glass under it
    vec4 sheen = studioSheen(n, facing) * (1.0 - back);
    vec3 sheenOver = mix(color, sheen.rgb, clamp(sheen.a, 0.0, 1.0));
    vec3 sheenLight = color + sheen.rgb * sheen.a * .6;
    color = mix(sheenOver, sheenLight, uSheenAdd);
    alpha += sheen.a * mix(.7, .25, uSheenAdd);
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0) * reflectFade(vWorld));
  }
`,ha=`
  uniform float uHazeSpread;
  uniform float uShell;
  varying vec3 vNormalW;
  varying vec3 vViewW;
  varying vec3 vModel;
  varying vec3 vWorld;
  varying vec3 vCentre;
  void main() {
    vec3 p = position + normal * uHazeSpread * mix(.2, 1.0, uShell);
    vec4 world = modelMatrix * vec4(p, 1.0);
    vModel = position;
    vWorld = world.xyz;
    vCentre = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    // a degenerate vertex (a pole, a collapsed fold) can carry a zero normal;
    // normalize() of it is NaN, which the post blurs spread into squares
    vec3 normalW = mat3(modelMatrix) * normal;
    vNormalW = dot(normalW, normalW) > 1e-20 ? normalize(normalW) : vec3(0.0, 1.0, 0.0);
    vViewW = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ua=`
  ${Ft}
  uniform float uShell;
  void main() {
    vec3 n = normalize(vNormalW);
    vec3 v = normalize(vViewW);
    // A shell swollen along smooth normals is not quite parallel to the glass where
    // the form creases, so its real silhouette falls where the smooth normal still
    // faces the eye a little — and the band, cut there, drew a hard contour round
    // every shell. Near the edge the facing is taken from the surface as drawn
    // (its screen-space derivatives), which does reach 0 at the silhouette.
    // Where the derivatives collapse (a sliver or a pole) the cross product is
    // zero and normalize() is NaN — a dark pixel the distance blur grew into a
    // black square. Fall back to the smooth normal there.
    vec3 flatCross = cross(dFdx(vWorld), dFdy(vWorld));
    float flatLen2 = dot(flatCross, flatCross);
    float smoothFacing = max(0.0, dot(n, v));
    float flatFacing = flatLen2 > 1e-30 ? abs(dot(flatCross, v)) * inversesqrt(flatLen2) : smoothFacing;
    float facing = mix(flatFacing, smoothFacing, smoothstep(.1, .4, flatFacing));
    // flat through the middle, thinning to nothing toward the shell's own edge; the outer shells thin sooner
    float body = pow(smoothstep(0.0, .75, facing), 1.0 + uShell);
    // the fog drifts slowly round the form with the glow's movement
    vec3 drift = vec3(uTime * .03, uTime * .02, 0.0) * uGlowMove;
    float uneven = .6 + .64 * (gNoise(vModel * 1.3 + uSeed + uShell * 5.0 + drift) * .7 + gNoise(vModel * 3.6 - uSeed - drift) * .3);
    vec3 milk = uAir * (.97 + .05 * max(0.0, dot(n, uKey)) * uKeyIntensity) + .015;
    float alpha = uHazeMist * .2 * body * uneven * mix(1.0, .5, uShell);
    // each shell carries the luminous band toward its own edge — wider and fainter on
    // the outer shells — so together they are a halo graded outward from the glass
    float glow = glowAt(facing, n, uShell) * .5 * pow(1.0 - uShell * .92, 1.3) * (.8 + .2 * uneven);
    vec3 color = mix(milk, glowColor(), clamp(glow * 1.2, 0.0, 1.0));
    alpha += glow * .55;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0) * reflectFade(vWorld));
  }
`,ca=[0,.2,.4,.6,.8,1],gt=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`,Io=`
  uniform vec3 uStop0;
  uniform vec3 uStop1;
  uniform vec3 uStop2;
  uniform float uAt1;
  uniform float uAt2;
  varying vec2 vUv;
  void main() {
    float t = 1.0 - vUv.y;
    vec3 c = t < uAt1
      ? mix(uStop0, uStop1, clamp(t / max(uAt1, 1e-4), 0.0, 1.0))
      : mix(uStop1, uStop2, clamp((t - uAt1) / max(uAt2 - uAt1, 1e-4), 0.0, 1.0));
    gl_FragColor = vec4(c, 1.0);
  }
`,fa=`
  uniform sampler2D tScene;
  varying vec2 vUv;
  void main() { gl_FragColor = texture2D(tScene, vUv); }
`,zt=`
  uniform sampler2D tScene;
  uniform vec2 uStep;
  varying vec2 vUv;
  const float W0 = .161, W1 = .1486, W2 = .1169, W3 = .0784, W4 = .0448, W5 = .0217, W6 = .0090;
  vec4 blur13(vec2 uv) {
    vec4 c = texture2D(tScene, uv) * W0;
    c += (texture2D(tScene, uv + uStep) + texture2D(tScene, uv - uStep)) * W1;
    c += (texture2D(tScene, uv + uStep * 2.0) + texture2D(tScene, uv - uStep * 2.0)) * W2;
    c += (texture2D(tScene, uv + uStep * 3.0) + texture2D(tScene, uv - uStep * 3.0)) * W3;
    c += (texture2D(tScene, uv + uStep * 4.0) + texture2D(tScene, uv - uStep * 4.0)) * W4;
    c += (texture2D(tScene, uv + uStep * 5.0) + texture2D(tScene, uv - uStep * 5.0)) * W5;
    c += (texture2D(tScene, uv + uStep * 6.0) + texture2D(tScene, uv - uStep * 6.0)) * W6;
    return c;
  }
`,ma=`
  ${zt}
  void main() { gl_FragColor = blur13(vUv); }
`,Po=`
  ${zt}
  uniform vec3 uStop0;
  uniform vec3 uStop1;
  uniform vec3 uStop2;
  uniform float uAt1;
  uniform float uAt2;
  vec3 backdropAt(vec2 uv) {
    float t = 1.0 - uv.y;
    return t < uAt1
      ? mix(uStop0, uStop1, clamp(t / max(uAt1, 1e-4), 0.0, 1.0))
      : mix(uStop1, uStop2, clamp((t - uAt1) / max(uAt2 - uAt1, 1e-4), 0.0, 1.0));
  }
  vec3 excess(vec2 uv) {
    vec3 c = texture2D(tScene, uv).rgb, b = backdropAt(uv);
    float over = dot(c - b, vec3(.2126, .7152, .0722));
    // a soft knee, so only what is clearly lighter than the air behind it bleeds
    return max(c - b, 0.0) * smoothstep(.02, .12, over);
  }
  void main() {
    vec3 c = excess(vUv) * W0;
    c += (excess(vUv + uStep) + excess(vUv - uStep)) * W1;
    c += (excess(vUv + uStep * 2.0) + excess(vUv - uStep * 2.0)) * W2;
    c += (excess(vUv + uStep * 3.0) + excess(vUv - uStep * 3.0)) * W3;
    c += (excess(vUv + uStep * 4.0) + excess(vUv - uStep * 4.0)) * W4;
    c += (excess(vUv + uStep * 5.0) + excess(vUv - uStep * 5.0)) * W5;
    c += (excess(vUv + uStep * 6.0) + excess(vUv - uStep * 6.0)) * W6;
    gl_FragColor = vec4(c, 1.0);
  }
`,Go=`
  ${zt}
  uniform sampler2D tBase;
  uniform float uBloom;
  void main() {
    vec4 base = texture2D(tBase, vUv);
    vec3 bleed = blur13(vUv).rgb * vec3(.985, 1.0, 1.01);
    // screened in, not added: the lights go toward white and do not clip
    gl_FragColor = vec4(1.0 - (1.0 - base.rgb) * (1.0 - clamp(bleed * uBloom, 0.0, 1.0)), base.a);
  }
`,Bo=`
  varying vec2 vLocal;
  uniform float uSize;
  void main() {
    vLocal = position.xy * uSize;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Uo=`
  uniform float uGround;
  uniform float uWarmth;
  uniform float uRadius;
  varying vec2 vLocal;
  void main() {
    float r = length(vLocal / (uRadius * vec2(1.1, .85)));
    float shadow = (1.0 - smoothstep(.3, 1.5, r)) * .16;
    float table = (1.0 - smoothstep(1.0, 4.5, length(vLocal))) * .035;
    vec3 shade = mix(vec3(.60, .63, .66), vec3(.66, .63, .60), uWarmth);
    gl_FragColor = vec4(shade, (shadow + table) * uGround);
  }
`,da=new ja,pa=(()=>{const e=new wt(new Uint8Array([236,239,239,255]),1,1);return e.needsUpdate=!0,e})();function va(e,a,t){return Array.from({length:a},(f,u)=>{const d=Te(e*3.1+u,t),c=Te(e*1.7-u,t+4.2),v=d*Math.PI*2,i=(c-.5)*1.5,x=Math.sqrt(Math.max(0,1-i*i));return new oe(Math.sin(v)*x,i,Math.cos(v)*x)})}function ga(e,a){const t=e*Math.PI/180,f=a*Math.PI/180;return new oe(Math.sin(t)*Math.cos(f),Math.sin(f),-Math.cos(t)*Math.cos(f)).normalize()}function ya(e){return{...so(),uFilmSeed:{value:0},...ro(),uPhoto:{value:pa},uEdgePrint:{value:e},uImageAspect:{value:1.5},uSeed:{value:0},uArc:{value:1},uYScale:{value:1},uWear:{value:1},uTorn:{value:1},uCavity:{value:ea},uFloatTurn:{value:0},uFloatOn:{value:0},uTornOn:{value:1},uBackFace:{value:1},uBleed:{value:0},uMmAttr:{value:0},uFlip:{value:0},uSheer:{value:1},uSoftRim:{value:0},uSheen:{value:0},uGloss:{value:1},uGrain:{value:0},uKey:{value:new oe},uKeyIntensity:{value:1},uReflect:{value:0},uGroundY:{value:0},uGroundN:{value:new oe(0,1,0)},uReveal:{value:1},uReflectFall:{value:1.3},uDevelop:{value:1.45},uHazePhoto:{value:0},uHazeEdge:{value:0},uHazeWash:{value:0},uAir:{value:new oe(.9,.9,.9)}}}function xa(e){return{uKey:{value:new oe},uKeyIntensity:{value:1},uRim:{value:1},uFrostN:{value:0},uFrostSize:{value:1},uFrostStrength:{value:0},uThickness:{value:0},uSeed:{value:0},uWarmth:{value:0},uPatch:{value:[new oe,new oe,new oe]},uEnvAbove:{value:0},uEnvBelow:{value:1},uAboveColor:{value:new Fe(1,1,1)},uBelowColor:{value:new Fe(1,1,1)},uHorizon:{value:0},uHorizonSoft:{value:.1},uBend:{value:0},uGlassSoft:{value:0},uBodyAlpha:{value:0},uThickDark:{value:0},uHighlight:{value:0},tScene:{value:e},uResolution:{value:new Ge(1,1)},uReflect:{value:0},uGroundY:{value:0},uGroundN:{value:new oe(0,1,0)},uReveal:{value:1},uReflectFall:{value:1.3},uSheen0:{value:0},uSheenColor:{value:new Fe(1,1,1)},uSheenEdge:{value:new Fe(1,1,1)},uSheenAt:{value:new Ge(-.5,.5)},uSheenShape:{value:new _a(.5,.5,0,0)},uSheenMotion:{value:new oe(0,0,0)},uSheenTime:{value:0},uSheenAdd:{value:0},uMemoryTint:{value:new Fe("#ffffff")},uMemoryTintAmount:{value:0},uTintSpan:{value:new Ge(-1,1)},uMemoryTintDeep:{value:new Fe("#ffffff")},uMemoryTintDepth:{value:0},uTintBand:{value:new oe(.03,.16,.5)},uHazePhoto:{value:0},uHazeEdge:{value:0},uHazeWash:{value:0},uHazeMist:{value:0},uHazeSpread:{value:0},uHazeGlow:{value:0},uHazeFrost:{value:0},uHazeGrain:{value:1},uHazeShade:{value:0},uAir:{value:new oe(.9,.9,.9)},uTime:{value:0},uGlowMove:{value:0},uGlowBase:{value:1},uStreakN:{value:0},uStreakGain:{value:0},uStreakSpeed:{value:0},uStreakTail:{value:1},uStreakHead:{value:.1},uStreakLife:{value:8},uStreakDuty:{value:.5},uStreakRound:{value:0},uStreakUp:{value:0},uStreakFlicker:{value:0},uFlowGain:{value:0},uFlowSpeed:{value:0},uFlowSoft:{value:.4},uFlowLift:{value:.49},uFlowRise:{value:.35},uFlowApart:{value:2.15},uFlowFeather:{value:0},uFlowSheer:{value:1},uFlowCore:{value:new oe(1,1,1)},uFlowEdgeA:{value:new oe(1,1,1)},uFlowEdgeB:{value:new oe(1,1,1)},uFlash:{value:0},uFlashColor:{value:new oe(1,1,1)},uFlashEvery:{value:4.5},uFlashGain:{value:1.1},uFillLight:{value:0},uFillSoft:{value:.7},uFillColor:{value:new oe(1,1,1)},uWhiteLight:{value:0},uWhiteSharp:{value:.6},uTexKind:{value:0},uTexAmount:{value:0},uTexScale:{value:1},uTexMatte:{value:0}}}function wa(e,a){const{tune:t,seed:f,sheet:u}=a,d=We[Math.min(We.length-1,Math.max(0,Math.round(t.stock)))],c=t.haze*t.hazeEdge;lo(e,Qt(t)),io(e,d),e.uFilmSeed.value=f,e.uSeed.value=f,e.uPhotoOpacity.value=t.photoOpacity,e.uStockThick.value=t.stockThick,e.uStockThin.value=t.stockThin,e.uHoleRim.value=t.holeRim*(1-c),e.uHoleShrink.value.set(1-t.holeSize*t.holeWidth,1-t.holeSize),e.uHoleFade.value=t.holeFade+(1-t.holeFade)*c,e.uMono.value=t.mono,e.uNegative.value=t.negative,e.uArc.value=u.arc,e.uYScale.value=u.yScale,e.uWear.value=t.wear/1.6,e.uTorn.value=t.tornDepth??1,e.uEdgeFade.value=t.edgeFade??2.5,e.uBackFace.value=t.backFace,e.uBleed.value=t.bleed,e.uMmAttr.value=u.mmAttr?1:0,e.uFloatOn.value=u.floats&&u.cavity?1:0,e.uCavity.value=u.cavity??ea,e.uFlip.value=a.face==="glass"?1:0;const v=a.sheetMode==="draped",i=v?t.softRim:0;e.uSheer.value=v?t.sheer:1,e.uSoftRim.value=i+(1-i)*c*.6,e.uSheen.value=v?t.sheen:0,e.uGloss.value=(v?t.gloss:1)*(1-c),e.uGrain.value=v?t.grain:0,e.uKey.value.copy(a.key),e.uKeyIntensity.value=t.keyIntensity,e.uReflect.value=a.reflect,e.uGroundY.value=a.groundY,e.uEdgePrint.value=a.edgePrint,e.uHazePhoto.value=t.haze*t.hazePhoto,e.uHazeEdge.value=c,e.uHazeWash.value=t.haze*t.hazeWash,e.uAir.value.set(a.air[0],a.air[1],a.air[2])}function Tt(e,a){const t=We[Math.round(e)-1];if(!t)return{core:[1,1,1],a:[1,1,1],b:[1,1,1]};const f=(u,d)=>{const c=Math.max(u[0],u[1],u[2]),v=1+6*a*d,i=x=>Math.max(0,1-(1-x/c)*v);return[i(u[0]),i(u[1]),i(u[2])]};return{core:f(t.base,.5),a:f(t.low,1),b:f(t.high,1)}}function ba(e,a){const t=qe({l:.86,c:Math.min(.13,Math.max(.06,a*1.6)),h:e}),f=[1,3,5].map(d=>parseInt(t.slice(d,d+2),16)/255),u=Math.max(f[0],f[1],f[2],.001);return[f[0]/u,f[1]/u,f[2]/u]}function Sa(e,a,t){const f=qe({l:.95,c:Math.min(.06,Math.max(0,a)*t),h:e});return[1,3,5].map(u=>parseInt(f.slice(u,u+2),16)/255)}function ka(e,a){const{tune:t}=a;e.uMemoryTintAmount.value=t.memoryTintAmount??0;const f=Math.min(1,Math.max(0,(t.memoryTintAmount??0)/Kt));e.uFillLight.value=f*(t.tintFill??0),e.uFillSoft.value=t.tintFillSoft??Oe.tintFillSoft,e.uFillColor.value.fromArray(Sa(t.memoryTintHue??0,t.memoryTintChroma??0,t.tintFillChroma??Oe.tintFillChroma)),e.uWhiteLight.value=f*(t.whiteLight??0),e.uWhiteSharp.value=t.whiteSharp??Oe.whiteSharp,e.uTintSpan.value.set(a.span.lo,a.span.hi),e.uMemoryTintDepth.value=t.memoryTintDepth??0,e.uTintBand.value.set(t.memoryTintFootTop??.03,t.memoryTintFootBlend??.16,t.memoryTintReach??.5);const u={l:t.memoryTintLight??.66,c:t.memoryTintChroma??0,h:t.memoryTintHue??0};e.uMemoryTint.value.set(qe(u));const d=t.memoryTintFootLight!==void 0?qe({l:t.memoryTintFootLight,c:t.memoryTintFootChroma??0,h:t.memoryTintFootHue??0}):qe({l:Math.max(.2,u.l-(t.memoryTintDeepL??.06)),c:Math.min(.2,u.c*(t.memoryTintDeepC??1.1)),h:u.h});e.uMemoryTintDeep.value.set(d),e.uHazePhoto.value=t.haze*t.hazePhoto,e.uHazeEdge.value=t.haze*t.hazeEdge,e.uHazeWash.value=t.haze*t.hazeWash,e.uHazeMist.value=t.haze*t.hazeMist,e.uHazeSpread.value=t.hazeSpread,e.uHazeGlow.value=t.haze*t.hazeGlow,e.uHazeFrost.value=t.haze*(t.hazeFrost??0),e.uHazeGrain.value=t.hazeGrain??1,e.uHazeShade.value=t.haze*(t.hazeShade??0),e.uGlowMove.value=t.hazeMove,e.uGlowBase.value=t.glowBase,e.uStreakN.value=Math.round(t.streakN),e.uStreakGain.value=t.streakGain,e.uStreakSpeed.value=t.streakSpeed,e.uStreakTail.value=t.streakTail,e.uStreakHead.value=t.streakHead,e.uStreakLife.value=t.streakLife,e.uStreakDuty.value=t.streakDuty,e.uStreakRound.value=t.streakRound,e.uStreakUp.value=t.streakUp,e.uStreakFlicker.value=t.streakFlicker,e.uFlowGain.value=t.flowGain,e.uFlowSpeed.value=t.flowSpeed,e.uFlowSoft.value=t.flowSoft,e.uFlowLift.value=t.flowLift,e.uFlowRise.value=t.flowRise,e.uFlowApart.value=t.flowApart,e.uFlowFeather.value=t.flowFeather,e.uFlowSheer.value=t.flowSheer;const c=Tt(t.flowStock,t.flowTint);e.uFlowCore.value.fromArray(c.core),e.uFlowEdgeA.value.fromArray(c.a),e.uFlowEdgeB.value.fromArray(c.b),e.uFlash.value=t.memoryFlash??0,e.uFlashColor.value.fromArray(ba(t.memoryTintHue??0,t.memoryTintChroma??0)),e.uFlashEvery.value=t.flashEvery??4.5,e.uFlashGain.value=t.flashGain??1.1,e.uTexKind.value=Math.round(t.texKind),e.uTexAmount.value=t.texAmount,e.uTexScale.value=t.texScale,e.uTexMatte.value=t.texMatte,e.uAir.value.set(a.air[0],a.air[1],a.air[2]),e.uKey.value.copy(a.key),e.uKeyIntensity.value=t.keyIntensity,e.uRim.value=t.rim,e.uFrostN.value=t.frostPatches,e.uFrostSize.value=t.frostSize,e.uFrostStrength.value=t.frostStrength,e.uThickness.value=t.thickness,e.uSeed.value=a.seed,e.uWarmth.value=t.warmth,e.uPatch.value.forEach((v,i)=>v.copy(a.patches[i])),e.uEnvAbove.value=t.envAbove,e.uEnvBelow.value=t.envBelow,e.uAboveColor.value.set(a.room.above),e.uBelowColor.value.set(a.room.below),e.uHorizon.value=t.horizon,e.uHorizonSoft.value=t.horizonSoft,e.uBend.value=t.bend,e.uGlassSoft.value=t.glassSoft,e.uBodyAlpha.value=t.bodyAlpha,e.uThickDark.value=t.thickDark,e.uHighlight.value=t.highlight,e.uReflect.value=a.reflect,e.uGroundY.value=a.groundY}function _o(e){let a=0,t=0;const f=e.positions;for(let i=0;i<f.length;i+=3)Math.abs(f[i+1])>.45||(a+=Math.hypot(f[i],f[i+1],f[i+2]),t++);const u=t?a/t:1,c=(e.hi-e.lo)/xe.width,v=1.15*Math.PI*u/xe.length;return Math.min(c,v)*xe.length}function Ma({geometry:e,uniforms:a,layer:t,renderOrder:f,on:u}){const d=T.useMemo(()=>ca.map(c=>({...a,uShell:{value:c}})),[a]);return r.jsx(r.Fragment,{children:d.map((c,v)=>r.jsx("mesh",{geometry:e,renderOrder:f+v,frustumCulled:!1,layers:t,visible:u,children:r.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,side:Gt,vertexShader:ha,fragmentShader:ua,uniforms:c})},v))})}const Ye=1;function Ko({tune:e,mode:a,sheetMode:t,face:f,show:u,backdrop:d,room:c,url:v,seed:i,form:x,held:k,drag:b,yaw0:F=wo}){const{camera:L,gl:N,size:R}=Ea(),$=T.useRef(F),w=T.useRef(1),W=T.useMemo(()=>({uStop0:{value:new Fe},uStop1:{value:new Fe},uStop2:{value:new Fe},uAt1:{value:.5},uAt2:{value:1}}),[]),p=T.useMemo(()=>{const M=new Ve(1,1,{samples:Ct,depthBuffer:!0,stencilBuffer:!1}),O=new Ve(1,1,{samples:Ct,depthBuffer:!0,stencilBuffer:!1}),H=new Ve(1,1,{depthBuffer:!1,stencilBuffer:!1}),P=new Ve(1,1,{depthBuffer:!1,stencilBuffer:!1}),q={depthTest:!1,depthWrite:!1,blending:Ia,vertexShader:gt},n=new Xe({...q,fragmentShader:fa,uniforms:{tScene:{value:M.texture}}}),s=new Xe({...q,fragmentShader:ma,uniforms:{tScene:{value:O.texture},uStep:{value:new Ge}}}),l=new Xe({...q,fragmentShader:Po,uniforms:{...W,tScene:{value:O.texture},uStep:{value:new Ge}}}),h=new Xe({...q,fragmentShader:Go,uniforms:{tScene:{value:H.texture},tBase:{value:O.texture},uStep:{value:new Ge},uBloom:{value:0}}}),o=new Pa(new Ga(2,2),n);o.frustumCulled=!1;const m=new Ba;m.add(o);const g=new Ua(-1,1,1,-1,0,1);return{target:M,frame:O,pong:H,soft:P,blit:n,blur:s,extract:l,composite:h,quad:o,scene:m,ortho:g}},[W]);T.useEffect(()=>()=>{p.target.dispose(),p.frame.dispose(),p.pong.dispose(),p.soft.dispose(),p.blit.dispose(),p.blur.dispose(),p.extract.dispose(),p.composite.dispose(),p.quad.geometry.dispose()},[p]),T.useEffect(()=>{const M=N.getPixelRatio(),O=Math.round(R.width*M),H=Math.round(R.height*M);p.target.setSize(O,H),p.frame.setSize(O,H),p.pong.setSize(O,H),p.soft.setSize(O,H)},[p,N,R]);const ee=e.haze*e.hazeBlur,re=e.haze*e.hazeBloom;Ht(({gl:M,scene:O,camera:H})=>{const P=M.getPixelRatio(),q=ee*P,n=q>.25,s=re>.005,l=n||s?p.frame:null;if(a!=="refract")H.layers.enableAll(),M.setRenderTarget(l),M.render(O,H);else{for(const g of fe)g.uResolution.value.set(p.target.width,p.target.height);H.layers.set(0),M.setRenderTarget(p.target),M.render(O,H),M.setRenderTarget(l),p.quad.material=p.blit,M.render(p.scene,p.ortho),M.clearDepth(),H.layers.set(Ye),M.autoClear=!1,M.render(O,H),M.autoClear=!0,H.layers.enableAll()}const h=p.frame.width,o=p.frame.height;let m=p.frame.texture;if(n){const g=q/6;p.quad.material=p.blur,p.blur.uniforms.tScene.value=p.frame.texture,p.blur.uniforms.uStep.value.set(g/h,0),M.setRenderTarget(p.pong),M.render(p.scene,p.ortho),p.blur.uniforms.tScene.value=p.pong.texture,p.blur.uniforms.uStep.value.set(0,g/o),M.setRenderTarget(s?p.soft:null),M.render(p.scene,p.ortho),m=p.soft.texture}if(s){const g=Math.max(q,4*P)*3/6;p.quad.material=p.extract,p.extract.uniforms.tScene.value=m,p.extract.uniforms.uStep.value.set(g/h,0),M.setRenderTarget(p.pong),M.render(p.scene,p.ortho),p.quad.material=p.composite,p.composite.uniforms.tScene.value=p.pong.texture,p.composite.uniforms.tBase.value=m,p.composite.uniforms.uStep.value.set(0,g/o),p.composite.uniforms.uBloom.value=re,M.setRenderTarget(null),M.render(p.scene,p.ortho)}p.quad.material=p.blit,M.setRenderTarget(null)},1),d.stops.forEach((M,O)=>W[`uStop${O}`].value.setRGB(M[0]/255,M[1]/255,M[2]/255)),W.uAt1.value=d.at[0],W.uAt2.value=d.at[1];const te=e.morph,E=T.useMemo(()=>Zt(x,te),[x,te]);T.useEffect(()=>()=>E.geometry.dispose(),[E]);const{inset:ae,arc:G,band:Q,lift:I,foldScale:ue}=e,{sheetSize:B,anchorAngle:se,anchorHeight:ne,tilt:ce,contact:J,sag:we,peel:C,curl:U,twist:Y,gap:z,soft:de,gather:Ae}=e,Le=e.float??.5,pe=T.useMemo(()=>t==="draped"?ra(E,ae,{sheetSize:B,anchorAngle:se,anchorHeight:ne,tilt:ce,contact:J,sag:we,peel:C,curl:U,twist:Y,gap:z,soft:de,gather:Ae,float:Le}):oa(E,ae,G,Q,I,ue,i),[E,t,ae,G,Q,I,ue,i,B,se,ne,ce,J,we,C,U,Y,z,de,Ae,Le]);T.useEffect(()=>()=>{var M;pe.geometry.dispose(),(M=pe.cavity)==null||M.dispose()},[pe]);const be=E.lo-.02,Se=(E.hi-E.lo)*.5,ve=T.useMemo(()=>Za(1+Math.floor(Te(i,7.7)*36)),[i]),Ee=ga(e.keyAzimuth,e.keyElevation),Ie=T.useMemo(()=>va(i,3,1.1),[i]),le=T.useMemo(()=>[0,1].map(()=>ya(ve)),[ve]),fe=T.useMemo(()=>[0,1].map(()=>xa(p.target.texture)),[p]),me=T.useMemo(()=>({uGround:{value:0},uWarmth:{value:0},uRadius:{value:1},uSize:{value:12}}),[]),Ne=Mt(d);le.forEach((M,O)=>wa(M,{tune:e,seed:i,sheet:pe,sheetMode:t,face:f,key:Ee,edgePrint:ve,groundY:be,reflect:O===0?-1:.22*e.ground*w.current,air:Ne})),fe.forEach((M,O)=>ka(M,{tune:e,seed:i,key:Ee,patches:Ie,room:c,groundY:be,reflect:O===0?-1:.22*e.ground*w.current,air:Ne,span:E})),me.uGround.value=e.ground*w.current,me.uWarmth.value=e.warmth,me.uRadius.value=Se,T.useEffect(()=>{let M=!0,O=null;return da.loadAsync(v).then(H=>{if(!M){H.dispose();return}O=H;const P=H.image,q=eo(H);for(const n of le)n.uPhoto.value=q,n.uImageAspect.value=P.width/P.height}).catch(()=>{}),()=>{M=!1,O==null||O.dispose()}},[v,le]);const{turn:De,pitch:je,distance:ge,ground:Re}=e;Ht(({clock:M},O)=>{for(const n of fe)n.uTime.value=M.elapsedTime;let H=$.current;k.current||(H+=De*Math.min(O,.1)),H+=b.current??0,b.current=0,$.current=H;const P=je*Math.PI/180;L.position.set(-Math.sin(H)*Math.cos(P)*ge,ft+Math.sin(P)*ge,Math.cos(H)*Math.cos(P)*ge),L.lookAt(0,ft,0);for(const n of le)n.uFloatTurn.value=F-H;const q=ze((L.position.y-be+.45)/.7);q!==w.current&&(w.current=q,le[1].uReflect.value=.22*Re*q,fe[1].uReflect.value=.22*Re*q,me.uGround.value=Re*q)});const ye=a==="refract",Ce=M=>{const O=le[M?1:0],H=fe[M?1:0],P=M?-3:0;return r.jsxs(r.Fragment,{children:[u!=="sheet"&&r.jsx("mesh",{geometry:E.geometry,renderOrder:P,frustumCulled:!1,layers:ye?Ye:0,children:r.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,side:Ka,vertexShader:dt,fragmentShader:ye?vt:pt,uniforms:H},a)}),u!=="glass"&&r.jsx("mesh",{geometry:pe.geometry,renderOrder:P+1,frustumCulled:!1,children:r.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,side:$a,vertexShader:la,fragmentShader:ia,uniforms:O})}),u!=="sheet"&&r.jsx("mesh",{geometry:E.geometry,renderOrder:P+2,frustumCulled:!1,layers:ye?Ye:0,children:r.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,side:Gt,vertexShader:dt,fragmentShader:ye?vt:pt,uniforms:H},a)}),u!=="sheet"&&r.jsx(Ma,{geometry:E.geometry,uniforms:H,layer:ye?Ye:0,renderOrder:P+3,on:e.haze*(e.hazeMist+e.hazeGlow)>0})]})};return r.jsxs(r.Fragment,{children:[r.jsxs("mesh",{renderOrder:-10,frustumCulled:!1,children:[r.jsx("planeGeometry",{args:[2,2]}),r.jsx("shaderMaterial",{depthTest:!1,depthWrite:!1,vertexShader:gt,fragmentShader:Io,uniforms:W})]}),r.jsxs("mesh",{rotation:[-Math.PI/2,0,0],position:[0,be,0],renderOrder:-4,children:[r.jsx("planeGeometry",{args:[1,1]}),r.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,vertexShader:Bo,fragmentShader:Uo,uniforms:me})]}),r.jsx("group",{scale:[1,-1,1],position:[0,2*be,0],children:Ce(!0)}),r.jsx("group",{children:Ce(!1)})]})}const Fa=["clear","satin","sandblast","brushed","ripple","hammered"],za=[{group:"form",knobs:[{key:"morph",label:"grown from the sphere  (the shape step's morph)",min:0,max:1,step:.01}]},{group:"distance",knobs:[{key:"haze",label:"haze  (the distance step's signal; 0 is clear)",min:0,max:1,step:.01},{key:"hazeBlur",label:"softness  px  (the frame, blurred)",min:0,max:24,step:.5},{key:"hazePhoto",label:"photo blur  (mip levels)",min:0,max:5,step:.1},{key:"hazeMist",label:"mist  (the outline fogs)",min:0,max:1,step:.01},{key:"hazeSpread",label:"mist reach",min:0,max:.5,step:.005},{key:"hazeWash",label:"fades into the air",min:0,max:1,step:.01},{key:"hazeEdge",label:"edges let go  (rim lines, cuts, gloss)",min:0,max:1,step:.01},{key:"hazeFrost",label:"frost  (the surface diffuses)",min:0,max:3,step:.05},{key:"hazeGrain",label:"frost grain  (larger is finer)",min:0,max:3,step:.05},{key:"hazeShade",label:"soft shading  (lit / shaded side)",min:0,max:2,step:.05},{key:"hazeTone",label:"photo flattens  (blacks lift)",min:0,max:1,step:.01}]},{group:"glow",knobs:[{key:"hazeGlow",label:"glow  (the light at the edges; 0 is none)",min:0,max:1,step:.01},{key:"glowBase",label:"halo  (the steady band under the streaks)",min:0,max:1,step:.01},{key:"hazeMove",label:"halo moves  (breath, flow, shimmer; 0 is still)",min:0,max:1,step:.01},{key:"hazeBloom",label:"bleed  (the lights spill past the edge)",min:0,max:2,step:.01},{key:"streakN",label:"streaks  (runners of light along the edges)",min:0,max:8,step:1},{key:"streakGain",label:"streak brightness",min:0,max:4,step:.05},{key:"streakSpeed",label:"streak speed  rad/s",min:.05,max:2,step:.01},{key:"streakTail",label:"tail  rad  (how far behind it the light lingers)",min:.1,max:3.2,step:.02},{key:"streakHead",label:"front  rad  (how soft its leading edge is)",min:.02,max:.8,step:.01},{key:"streakLife",label:"one life  s",min:2,max:24,step:.5},{key:"streakDuty",label:"lit for  (the part of a life it is seen; the rest is dark)",min:.1,max:1,step:.01},{key:"streakUp",label:"runs up or down one lobe  (chance)",min:0,max:1,step:.01},{key:"streakRound",label:"else runs round the form, not the silhouette  (chance)",min:0,max:1,step:.01},{key:"streakFlicker",label:"flicker along the trail",min:0,max:1,step:.01}]},{group:"glass",knobs:[{key:"frostPatches",label:"frost patches",min:0,max:3,step:1},{key:"frostSize",label:"frost size",min:.4,max:2.5,step:.05},{key:"frostStrength",label:"frost strength",min:0,max:1,step:.01},{key:"rim",label:"rim",min:0,max:1.5,step:.01},{key:"thickness",label:"thickness variation",min:0,max:1,step:.01}]},{group:"surface",knobs:[{key:"texAmount",label:"texture  (how far it tilts the light)",min:0,max:1,step:.01},{key:"texScale",label:"grain  (larger is finer)",min:.3,max:3,step:.01},{key:"texMatte",label:"matte  (a pale veil, softens what is behind)",min:0,max:1,step:.01}]},{group:"refraction",knobs:[{key:"envAbove",label:"lightness  above the horizon",min:0,max:1,step:.01},{key:"envBelow",label:"lightness  below it",min:0,max:1,step:.01},{key:"horizon",label:"horizon  (0 is eye level)",min:-.5,max:.3,step:.005},{key:"horizonSoft",label:"horizon softness",min:.01,max:.6,step:.005},{key:"bend",label:"bend  (pulls the view in)",min:0,max:2,step:.01},{key:"glassSoft",label:"smear by thickness",min:0,max:2,step:.01},{key:"bodyAlpha",label:"body",min:0,max:1,step:.01},{key:"thickDark",label:"thick parts darken",min:0,max:1,step:.01},{key:"highlight",label:"silhouette highlight",min:0,max:1.5,step:.01}]},{group:"sheet",knobs:[{key:"inset",label:"inset",min:.8,max:.98,step:.005},{key:"arc",label:"arc °",min:60,max:220,step:1,only:"pressed"},{key:"band",label:"band  (1 = true scale)",min:.5,max:1.6,step:.01,only:"pressed"},{key:"lift",label:"lift",min:0,max:.15,step:.002,only:"pressed"},{key:"foldScale",label:"fold scale",min:.4,max:3,step:.05,only:"pressed"},{key:"stockThick",label:"stock alpha  thick",min:.2,max:1,step:.01},{key:"stockThin",label:"stock alpha  thin",min:.1,max:.95,step:.01},{key:"wear",label:"edge wear  mm",min:.05,max:3,step:.01},{key:"tornDepth",label:"torn ends  (× 1.4 mm; 0 is a clean cut)",min:0,max:4,step:.01},{key:"edgeFade",label:"photo edge fade  mm  (the picture thins into the stock)",min:0,max:10,step:.1},{key:"holeSize",label:"perforations  size  (0 is none)",min:0,max:1,step:.01},{key:"holeWidth",label:"perforations  width",min:0,max:1,step:.01},{key:"holeFade",label:"perforations  fade  (1 is a mark, not a cut)",min:0,max:1,step:.01},{key:"holeRim",label:"perforations  rim",min:0,max:1,step:.01},{key:"backFace",label:"far face",min:0,max:1,step:.01}]},{group:"drape",only:"draped",knobs:[{key:"sheetSize",label:"size  (strip length)",min:.6,max:3,step:.02},{key:"anchorAngle",label:"hung from  around °",min:-180,max:180,step:1},{key:"anchorHeight",label:"hung from  height",min:.3,max:1,step:.01},{key:"tilt",label:"tilt °  (90 hangs from one end)",min:-90,max:90,step:1},{key:"contact",label:"pressed for  mm",min:0,max:46,step:.5},{key:"sag",label:"peels over  mm",min:2,max:46,step:.5},{key:"peel",label:"peels away °",min:-40,max:160,step:1},{key:"curl",label:"curl across",min:-1,max:1,step:.01},{key:"twist",label:"twist °",min:-90,max:90,step:1},{key:"gap",label:"air from the wall",min:0,max:.15,step:.002},{key:"soft",label:"softness  (0 is crisp)",min:0,max:1,step:.01},{key:"gather",label:"gathers, not pleats  (0 buckles where the wall narrows)",min:0,max:1,step:.01},{key:"float",label:"off the wall  (1 round, 0 on the facets)",min:0,max:1,step:.01}]},{group:"feel",only:"draped",knobs:[{key:"sheer",label:"sheer  (how much shows through)",min:.3,max:1,step:.01},{key:"softRim",label:"furred edge",min:0,max:1,step:.01},{key:"sheen",label:"sheen",min:0,max:1,step:.01},{key:"gloss",label:"gloss  (1 is film)",min:0,max:1,step:.01},{key:"grain",label:"grain",min:0,max:.15,step:.005}]},{group:"dye",knobs:[{key:"dyeLift",label:"black lift",min:0,max:.25,step:.005},{key:"dyeContrast",label:"contrast",min:.5,max:1.2,step:.01},{key:"dyeShoulder",label:"shoulder",min:0,max:1,step:.01},{key:"dyeExposure",label:"exposure",min:-1,max:1,step:.01},{key:"dyeSaturation",label:"saturation",min:0,max:1.2,step:.01},{key:"dyeSoft",label:"softness",min:0,max:1,step:.01},{key:"dyeGrain",label:"grain",min:0,max:.1,step:.001},{key:"dyeLeak",label:"light leak",min:0,max:1,step:.01},{key:"photoOpacity",label:"photo opacity",min:.3,max:1,step:.01},{key:"bleed",label:"bled corner",min:0,max:1,step:.01},{key:"mono",label:"drained to grey",min:0,max:1,step:.01},{key:"negative",label:"negative  (1 is the inverted film)",min:0,max:1,step:.01}]},{group:"light",knobs:[{key:"keyAzimuth",label:"key azimuth °",min:-180,max:180,step:1},{key:"keyElevation",label:"key elevation °",min:0,max:90,step:1},{key:"keyIntensity",label:"intensity",min:0,max:2,step:.01}]},{group:"flow",knobs:[{key:"flowGain",label:"highlights  (0 is none)",min:0,max:2,step:.01},{key:"flowSpeed",label:"flow  rad/s  (0 holds them)",min:0,max:.8,step:.01},{key:"flowSoft",label:"size  rad",min:.08,max:1.2,step:.01},{key:"flowLift",label:"height  (the middle it travels through)",min:-.4,max:1.1,step:.01},{key:"flowRise",label:"rise  (how far the height travels; 0 holds it)",min:0,max:.9,step:.01},{key:"flowApart",label:"apart  rad",min:.3,max:3.14,step:.01},{key:"flowFeather",label:"feather  (0 a clean spot, 1 no edge)",min:0,max:1,step:.01},{key:"flowSheer",label:"sheer  (0 only lights what is behind)",min:0,max:1,step:.01},{key:"flowTint",label:"colour depth",min:0,max:1,step:.01}]},{group:"memory colour",knobs:[{key:"memoryTintHue",label:"hue °",min:0,max:360,step:1},{key:"memoryTintChroma",label:"chroma",min:0,max:.15,step:.001},{key:"memoryTintLight",label:"lightness",min:.2,max:.95,step:.01},{key:"memoryTintAmount",label:"stain  (0 none)",min:0,max:1,step:.01},{key:"memoryTintDepth",label:"deeper at the foot  (0 none)",min:0,max:1,step:.01},{key:"memoryFlash",label:"in the highlights  (0 none)",min:0,max:1,step:.01},{key:"flashEvery",label:"flash every  s",min:1,max:12,step:.1},{key:"flashGain",label:"flash strength",min:0,max:3,step:.01}]},{group:"colour lights",knobs:[{key:"tintFill",label:"tint fill  (0 none)",min:0,max:1,step:.01},{key:"tintFillSoft",label:"tint fill breadth",min:0,max:1,step:.01},{key:"tintFillChroma",label:"tint fill colour  (share of the pick)",min:0,max:1,step:.01},{key:"whiteLight",label:"white key  (0 none)",min:0,max:1.5,step:.01},{key:"whiteSharp",label:"white key crispness",min:0,max:1,step:.01}]},{group:"camera",knobs:[{key:"pitch",label:"pitch °  (down on it … up at it)",min:et,max:tt,step:.5},{key:"distance",label:"distance",min:$t,max:Yt,step:.1},{key:"turn",label:"turn  rad/s",min:0,max:.4,step:.005}]},{group:"scene",knobs:[{key:"ground",label:"ground",min:0,max:1,step:.01},{key:"warmth",label:"background warmth",min:0,max:1,step:.01}]}],Ta=[{key:"m",label:"m  symmetry",min:0,max:24,step:.05},{key:"n1",label:"n1  pinch",min:.1,max:60,log:!0},{key:"n2",label:"n2  one half",min:.1,max:60,log:!0},{key:"n3",label:"n3  the other",min:.1,max:60,log:!0},{key:"a",label:"a",min:.4,max:2,step:.05},{key:"b",label:"b",min:.4,max:2,step:.05}],$o=(e,a,t,f)=>{if(!f)return Math.min(t,Math.max(a,e));const u=Math.min(t,Math.max(a,e)),d=Math.log(a),c=Math.log(t);return(Math.log(u)-d)/(c-d)},Yo=(e,a,t,f)=>{const u=f?Math.exp(Math.log(a)+e*(Math.log(t)-Math.log(a))):e;return Math.round(Math.min(t,Math.max(a,u))*1e3)/1e3},Aa="nijimu.lab.form.library",D=(e,a,t,f,u,d)=>({m:e,n1:a,n2:t,n3:f,a:u,b:d}),ie=(e,a,t,f="hybrid")=>({id:`y-${String(e).padStart(2,"0")}`,name:`Y-${String(e).padStart(2,"0")}`,morph:1,form:{category:f,top:a,side:t}}),La=[ie(1,D(8,1.7,6.4,1.3,1.2,.5),D(0,.1,3.3,.1,1.25,1.05)),ie(2,D(6,4.1,7.3,7.3,1,1),D(5,.789,.2,.2,1,1)),ie(3,D(10,1.506,1.033,.88,1.55,.95),D(3.95,.969,.573,2.197,1,1)),ie(4,D(8,1,1,1,1,1),D(4.3,1,1,1,1,1)),ie(5,D(8,.3,1.6,2.3,1.1,1),D(0,.3,5,2.3,1.1,1.2)),ie(6,D(8,20,6.3,9.5,1.35,.55),D(7.8,1.5,.2,.6,1.3,.7)),ie(7,D(0,.1,.1,1,.95,.95),D(13.3,1.6,.5,8.3,1.35,1.4)),ie(8,D(16,20,6.3,3.3,1.45,.75),D(2.6,.7,.1,.7,.85,1.25)),ie(9,D(.4,1.7,.1,5.5,.9,.9),D(1.4,.6,.3,.4,.5,.5)),ie(10,D(6,3,.9,1.9,1,1.1),D(12.2,7.9,17.3,2.4,1.3,.85)),ie(11,D(7,.2,1.7,1.7,1,1),D(9.2,4.8,20,1.9,1.3,.8)),ie(12,D(20.9,4.034,6.4,1.3,1.2,.5),D(20.3,.805,.994,9.386,1.5,.65)),ie(13,D(20.9,4.034,6.4,1.3,1.2,.5),D(4.3,.805,.994,9.386,1.5,.65)),ie(14,D(7.9,4.734,8.975,1.377,1.15,.5),D(7.75,3.309,2.645,1.933,1.3,.65)),ie(20,D(0,.47,1.734,.95,1.1,1),D(0,.915,1.825,1.825,1,1),"flower")],Na=e=>La.some(a=>a.name===e),Et=e=>({category:e.category,top:{...e.top},side:{...e.side},...e.hybridOf?{hybridOf:[e.hybridOf[0],e.hybridOf[1]]}:{},...e.proportion?{proportion:{...e.proportion}}:{}}),qo=e=>{const a=e;return!!a&&typeof a.id=="string"&&typeof a.name=="string"&&Oa(a.form)&&typeof a.morph=="number"&&Number.isFinite(a.morph)},Vo=()=>{let e=[];try{const t=JSON.parse(localStorage.getItem(Aa)??"[]");Array.isArray(t)&&(e=t.filter(qo))}catch{}const a=e.filter(t=>!Na(t.name)&&!t.id.startsWith("y-")&&!t.id.startsWith("preset-"));return a.length!==e.length&&yt(a),a},yt=e=>{localStorage.setItem(Aa,JSON.stringify(e))};function Xo({initial:e,onChange:a,onBack:t,backLabel:f="back",yaw:u,photos:d=go}={}){const[c]=T.useState(Ze),[v,i]=T.useState((e==null?void 0:e.tune)??c.tune),[x,k]=T.useState((e==null?void 0:e.mode)??c.mode),[b,F]=T.useState((e==null?void 0:e.sheetMode)??c.sheetMode),[L,N]=T.useState((e==null?void 0:e.face)??c.face),[R,$]=T.useState((e==null?void 0:e.room)??c.room),[w,W]=T.useState(Jt),[p,ee]=T.useState(!1),[re,te]=T.useState(ko),E=x==="refract",ae=kt(v,x,R),G=(.2126*ae.stops[0][0]+.7152*ae.stops[0][1]+.0722*ae.stops[0][2])/255,Q=G<.55?"rgba(226, 228, 228, 0.82)":_,[I,ue]=T.useState(()=>{if(e!=null&&e.url)return e.url;const n=K.get("photo")??"";return/^\d+$/.test(n)?d[Math.min(d.length-1,Number(n))]:n||d[0]}),[B,se]=T.useState(()=>(e==null?void 0:e.seed)??3.7),[ne,ce]=T.useState(!1),[J,we]=T.useState(()=>(e==null?void 0:e.form)??At({seed:Wt,category:xo})),C=T.useRef(a);C.current=a,T.useEffect(()=>{var n;(n=C.current)==null||n.call(C,{tune:v,mode:x,sheetMode:b,face:L,room:R,url:I,seed:B,form:J})},[v,x,b,L,R,I,B,J]);const U=T.useRef(0),Y=n=>{U.current++,we(At({seed:`${Wt}|${n}|${U.current}`,category:n}))},z=(n,s,l)=>{we(h=>({...h,[n]:{...h[n],[s]:l}}))},[de,Ae]=T.useState(Vo),[Le,pe]=T.useState(""),[be,Se]=T.useState(!1),ve=()=>{const n=Le.trim()||Nt[J.category];if(Na(n))return;const s=new Set(de.map(o=>o.name));let l=n;for(let o=2;s.has(l);o++)l=`${n} ${o}`;const h=[{id:`${Date.now()}`,name:l,form:Et(J),morph:v.morph},...de];Ae(h),yt(h),pe(""),Se(!0),window.setTimeout(()=>Se(!1),1600)},Ee=n=>{we(Et(n.form)),i(s=>({...s,morph:n.morph}))},Ie=n=>{const s=de.filter(l=>l.id!==n);Ae(s),yt(s)},le=T.useRef(!1),fe=T.useRef(0),me=T.useRef(0),Ne=T.useRef(0),De=T.useRef(null),je=T.useRef(null),ge=n=>{!n||!n.type.startsWith("image/")||ue(URL.createObjectURL(n))},Re=n=>{var s;n.preventDefault(),ge((s=n.dataTransfer.files)==null?void 0:s[0])},ye=async()=>{var s;const n=Object.keys(Oe).map(l=>`  ${l}: ${Number(v[l].toFixed(3))},`);try{await navigator.clipboard.writeText(`{
${n.join(`
`)}
}
// form: ${Ue(J)}
// glass: ${x}, sheet: ${b}, face: ${L}, room: ${R.above} / ${R.below}, show: ${re}, stock: ${((s=We[v.stock])==null?void 0:s.name)??v.stock}, seed: ${B.toFixed(3)}`),ce(!0),window.setTimeout(()=>ce(!1),1600)}catch{}},Ce=()=>{Vt({tune:v,mode:x,sheetMode:b,face:L,room:R}),W(!0),ee(!0),window.setTimeout(()=>ee(!1),1600)},M=()=>{Xt(),W(!1);const n=Ze();i(n.tune),k(n.mode),F(n.sheetMode),N(n.face),$(n.room)},O=()=>{const n=Ze();i(n.tune),$(n.room)},H=()=>{le.current=!1},P=n=>{if(n.button===0){try{n.currentTarget.setPointerCapture(n.pointerId)}catch{}le.current=!0,me.current=n.clientX,Ne.current=n.clientY}},q=n=>{if(!le.current)return;fe.current+=(n.clientX-me.current)*.008;const s=n.clientY-Ne.current;me.current=n.clientX,Ne.current=n.clientY,s!==0&&i(l=>({...l,pitch:Math.min(tt,Math.max(et,l.pitch-s*.25))}))};return T.useEffect(()=>{const n=De.current;if(!n)return;const s=y=>{i(S=>({...S,distance:Math.min(Yt,Math.max($t,S.distance+y*.012))}))},l=y=>{if(!(y.ctrlKey||y.metaKey)&&Math.abs(y.deltaX)>Math.abs(y.deltaY))return;y.preventDefault();const A=y.deltaMode===1?16:y.deltaMode===2?n.clientHeight:1;s(y.deltaY*A)};let h=0;const o=y=>{const S=y[0].clientX-y[1].clientX,A=y[0].clientY-y[1].clientY;return Math.hypot(S,A)},m=y=>{y.touches.length===2&&(h=o(y.touches))},g=y=>{if(y.touches.length!==2)return;y.preventDefault();const S=o(y.touches);s(-(S-h)*.35),h=S};return n.addEventListener("wheel",l,{passive:!1}),n.addEventListener("touchstart",m,{passive:!0}),n.addEventListener("touchmove",g,{passive:!1}),()=>{n.removeEventListener("wheel",l),n.removeEventListener("touchstart",m),n.removeEventListener("touchmove",g)}},[]),r.jsxs("main",{onDragOver:n=>n.preventDefault(),onDrop:Re,style:{position:"relative",width:"100%",height:"100dvh",overflow:"hidden",background:Lo(ae)},children:[r.jsx(Da,{camera:{position:[0,.6,9],fov:St,near:.1,far:50},dpr:[1,Ha],gl:{antialias:!0,alpha:!0},style:{position:"absolute",top:0,left:0,bottom:0,width:"calc(100% - 260px)"},children:r.jsx(Ko,{tune:v,mode:x,sheetMode:b,face:L,show:re,backdrop:ae,room:R,url:I,seed:B,form:J,held:le,drag:fe,yaw0:u===void 0?void 0:u*Math.PI/180})}),r.jsx(Wa,{layout:"absolute",carousel:!1,tone:G<.55?"dark":"light"}),t?r.jsx(ke,{label:`← ${f}`,onClick:t,style:{position:"absolute",top:22,left:28,zIndex:20,color:Q}}):r.jsx("p",{style:{...Lt,position:"absolute",top:26,left:28,margin:0,zIndex:20,color:Q},children:"lab — vessel"}),r.jsx("button",{type:"button",ref:De,"aria-label":"hold to stop the turn, drag to look round the form, two fingers to zoom",onPointerDown:P,onPointerMove:q,onPointerUp:H,onPointerCancel:H,onLostPointerCapture:H,onContextMenu:n=>n.preventDefault(),style:{position:"absolute",left:0,top:0,bottom:0,right:260,border:"none",outline:"none",background:"transparent",touchAction:"none",cursor:"default",zIndex:5}}),r.jsxs("div",{style:{position:"absolute",left:"calc(50% - 130px)",bottom:34,transform:"translateX(-50%)",display:"flex",alignItems:"center",gap:14,zIndex:10},children:[r.jsx(ke,{label:"choose a photo",onClick:()=>{var n;return(n=je.current)==null?void 0:n.click()}}),r.jsx("span",{style:{fontFamily:X,fontSize:j,color:_,opacity:.6,marginLeft:10},children:"or one of these"}),d.map(n=>r.jsx("button",{type:"button","aria-label":"select photo","aria-pressed":I===n,onClick:()=>ue(n),style:{width:44,height:44,flex:"0 0 44px",padding:0,overflow:"hidden",borderRadius:"50%",border:`1px solid rgba(123, 123, 135, ${I===n?.6:.25})`,background:"#e7e7e8",boxShadow:"0 6px 18px rgba(40, 36, 48, 0.1)",cursor:"pointer",opacity:.85},children:r.jsx("img",{src:n,alt:"",style:{display:"block",width:"100%",height:"100%",objectFit:"cover"}})},n))]}),r.jsx("input",{ref:je,type:"file",accept:"image/*","aria-label":"choose a photo",style:{display:"none"},onChange:n=>{var s;return ge((s=n.target.files)==null?void 0:s[0])}}),r.jsxs("aside",{"aria-label":"vessel knobs",style:{position:"absolute",top:0,right:0,bottom:0,width:260,padding:"64px 28px 28px 24px",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:8,zIndex:10,overflowY:"auto",borderLeft:"1px solid rgba(123, 123, 135, 0.14)",background:`rgba(236, 237, 236, ${E?.88:.5})`,backdropFilter:"blur(6px)"},children:[za.filter(({group:n,only:s})=>(n!=="refraction"||E)&&(!s||s===b)).map(({group:n,knobs:s})=>{var l,h;return r.jsxs("section",{style:{display:"flex",flexDirection:"column",gap:6,marginTop:8},children:[r.jsx("p",{style:{...Lt,margin:"0 0 2px",color:_},children:n}),n==="form"&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,marginBottom:4},children:[r.jsx("div",{role:"radiogroup","aria-label":"category",style:{display:"flex",flexWrap:"wrap",gap:"4px 12px"},children:It.map(o=>{const m=o===J.category;return r.jsx("button",{type:"button",role:"radio","aria-checked":m,onClick:()=>Y(o),style:{padding:0,border:"none",background:"transparent",cursor:"pointer",fontFamily:X,fontSize:j,color:_,opacity:m?1:.5,textDecoration:m?"underline":"none",textUnderlineOffset:4},children:Nt[o]},o)})}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:8},children:[r.jsx("span",{style:{fontFamily:X,fontSize:j,color:_,opacity:.6,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:Ue(J),children:Ue(J)}),r.jsx(ke,{label:"another form",onClick:()=>Y(J.category),style:{fontSize:j,flexShrink:0}})]}),["top","side"].map(o=>r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,marginTop:4},children:[r.jsx("span",{style:{fontFamily:X,fontSize:j,color:_,opacity:.5},children:o==="top"?"cross-section":"profile"}),Ta.map(({key:m,label:g,min:y,max:S,step:A,log:V})=>{const He=J[o][m]??1;return r.jsxs("label",{style:{display:"block"},children:[r.jsxs("span",{style:{display:"flex",justifyContent:"space-between",fontFamily:X,fontSize:j,color:_},children:[r.jsx("span",{children:g}),r.jsx("span",{style:{opacity:.6,fontVariantNumeric:"tabular-nums"},children:He>=10?He.toFixed(1):He.toFixed(2)})]}),r.jsx("input",{type:"range",className:"vessel-range","aria-label":`${o} ${m}`,min:V?0:y,max:V?1:S,step:V?.001:A??.05,value:$o(He,y,S,V),onChange:Be=>z(o,m,Yo(Number(Be.target.value),y,S,V))})]},m)})]},o)),r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,marginTop:8},children:[r.jsx("span",{style:{fontFamily:X,fontSize:j,color:_,opacity:.5},children:"library"}),r.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:10},children:[r.jsx("input",{"aria-label":"shape name",placeholder:"name this shape",value:Le,onChange:o=>pe(o.target.value),onKeyDown:o=>{o.key==="Enter"&&ve()},style:{flex:1,minWidth:0,border:"none",borderBottom:"1px solid rgba(123, 123, 135, 0.35)",background:"transparent",fontFamily:X,fontSize:j,color:_,padding:"2px 0",outline:"none"}}),r.jsx(ke,{label:be?"saved":"save",onClick:ve,style:{fontSize:j,flexShrink:0}})]}),[...La,...de].map(o=>{const m=o.id.startsWith("y-"),g=Rt(o.form)===Rt(J)&&Math.abs(o.morph-v.morph)<.001;return r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:2},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:8},children:[r.jsx("button",{type:"button","aria-pressed":g,onClick:()=>Ee(o),style:{padding:0,border:"none",background:"transparent",cursor:"pointer",textAlign:"left",fontFamily:X,fontSize:j,color:_,opacity:g?1:.7,textDecoration:g?"underline":"none",textUnderlineOffset:4,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:o.name}),m?r.jsx("span",{style:{fontFamily:X,fontSize:j,color:_,opacity:.35,flexShrink:0},children:"kept"}):r.jsx(ke,{label:"remove",onClick:()=>Ie(o.id),style:{fontSize:j,flexShrink:0,opacity:.55}})]}),r.jsx("span",{style:{fontFamily:X,fontSize:j,color:_,opacity:.45,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:Ue(o.form),children:Ue(o.form)})]},o.id)})]})]}),n==="refraction"&&r.jsx("div",{style:{display:"flex",gap:18,marginBottom:4},children:["above","below"].map(o=>{const m=Qe(ct(R[o],v[o==="above"?"envAbove":"envBelow"],v.warmth));return r.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,fontFamily:X,fontSize:j,color:_,cursor:"pointer",whiteSpace:"nowrap"},children:[r.jsx("span",{style:{position:"relative",width:22,height:22,borderRadius:11,background:m,border:"1px solid rgba(123,123,135,.3)",overflow:"hidden"},children:r.jsx("input",{type:"color","aria-label":`room colour ${o} the horizon`,value:R[o],onChange:g=>{const y=g.target.value;$(S=>({...S,[o]:y})),i(S=>({...S,[o==="above"?"envAbove":"envBelow"]:1}))},style:{position:"absolute",inset:-8,width:40,height:40,opacity:0,cursor:"pointer",border:"none",padding:0}})}),o==="above"?"above the horizon":"below"]},o)})}),n==="sheet"&&r.jsx("div",{role:"radiogroup","aria-label":"sheet",style:{display:"flex",gap:16,marginBottom:4},children:["pressed","draped"].map(o=>{const m=o===b;return r.jsx("button",{type:"button",role:"radio","aria-checked":m,onClick:()=>F(o),style:{padding:0,border:"none",background:"transparent",cursor:"pointer",fontFamily:X,fontSize:j,color:_,opacity:m?1:.5,textDecoration:m?"underline":"none",textUnderlineOffset:4},children:o==="pressed"?"pressed to the wall":"draped"},o)})}),n==="sheet"&&r.jsxs("div",{role:"radiogroup","aria-label":"picture faces",style:{display:"flex",gap:16,alignItems:"baseline",marginBottom:4},children:[r.jsx("span",{style:{fontFamily:X,fontSize:j,color:_,opacity:.5},children:"picture faces"}),["inside","glass"].map(o=>{const m=o===L;return r.jsx("button",{type:"button",role:"radio","aria-checked":m,onClick:()=>N(o),style:{padding:0,border:"none",background:"transparent",cursor:"pointer",fontFamily:X,fontSize:j,color:_,opacity:m?1:.5,textDecoration:m?"underline":"none",textUnderlineOffset:4},children:o==="inside"?"the inside":"the glass"},o)})]}),n==="glass"&&r.jsx("div",{role:"radiogroup","aria-label":"glass look",style:{display:"flex",gap:16,marginBottom:4},children:["frost","refract"].map(o=>{const m=o===x;return r.jsx("button",{type:"button",role:"radio","aria-checked":m,onClick:()=>k(o),style:{padding:0,border:"none",background:"transparent",cursor:"pointer",fontFamily:X,fontSize:j,color:_,opacity:m?1:.5,textDecoration:m?"underline":"none",textUnderlineOffset:4},children:o==="frost"?"frost":"refraction"},o)})}),n==="surface"&&r.jsx("div",{role:"radiogroup","aria-label":"surface texture",style:{display:"flex",flexWrap:"wrap",columnGap:16,rowGap:6,marginBottom:4},children:Fa.map((o,m)=>{const g=m===Math.round(v.texKind);return r.jsx("button",{type:"button",role:"radio","aria-checked":g,onClick:()=>i(y=>({...y,texKind:m})),style:{padding:0,border:"none",background:"transparent",cursor:"pointer",fontFamily:X,fontSize:j,color:_,opacity:g?1:.5,textDecoration:g?"underline":"none",textUnderlineOffset:4},children:o},o)})}),n==="flow"&&r.jsxs("div",{style:{marginBottom:4},children:[r.jsxs("span",{style:{display:"flex",justifyContent:"space-between",fontFamily:X,fontSize:j,color:_},children:[r.jsx("span",{children:"light"}),r.jsx("span",{style:{opacity:.6},children:((l=We[Math.round(v.flowStock)-1])==null?void 0:l.name)??"white"})]}),r.jsx("div",{role:"radiogroup","aria-label":"light colour",style:{display:"flex",flexWrap:"wrap",gap:8,marginTop:6},children:[null,...We].map((o,m)=>{const g=m===Math.round(v.flowStock),{core:y,a:S,b:A}=Tt(m,v.flowTint);return r.jsx("button",{type:"button",role:"radio","aria-checked":g,"aria-label":(o==null?void 0:o.name)??"white",onClick:()=>i(V=>({...V,flowStock:m})),style:{width:44,height:22,padding:0,borderRadius:3,cursor:"pointer",border:`1px solid rgba(123, 123, 135, ${g?.7:.22})`,boxShadow:g?"0 0 0 2px rgba(236, 237, 236, 1), 0 0 0 3px rgba(123, 123, 135, 0.35)":"none",background:`linear-gradient(100deg, ${Pe(S)}, ${Pe(y)} 50%, ${Pe(A)})`}},(o==null?void 0:o.name)??"white")})})]}),n==="scene"&&r.jsx("div",{role:"radiogroup","aria-label":"layers shown",style:{display:"flex",gap:16,marginBottom:4},children:["both","glass","sheet"].map(o=>{const m=o===re;return r.jsx("button",{type:"button",role:"radio","aria-checked":m,onClick:()=>te(o),style:{padding:0,border:"none",background:"transparent",cursor:"pointer",fontFamily:X,fontSize:j,color:_,opacity:m?1:.5,textDecoration:m?"underline":"none",textUnderlineOffset:4},children:o==="both"?"both":o==="glass"?"glass only":"sheet only"},o)})}),n==="sheet"&&r.jsxs("div",{style:{marginBottom:4},children:[r.jsxs("span",{style:{display:"flex",justifyContent:"space-between",fontFamily:X,fontSize:j,color:_},children:[r.jsx("span",{children:"stock"}),r.jsx("span",{style:{opacity:.6},children:(h=We[v.stock])==null?void 0:h.name})]}),r.jsx("div",{role:"radiogroup","aria-label":"stock",style:{display:"flex",flexWrap:"wrap",gap:8,marginTop:6},children:We.map((o,m)=>{const g=m===v.stock;return r.jsx("button",{type:"button",role:"radio","aria-checked":g,"aria-label":o.name,onClick:()=>i(y=>({...y,stock:m})),style:{width:44,height:22,padding:0,borderRadius:3,cursor:"pointer",border:`1px solid rgba(123, 123, 135, ${g?.7:.22})`,boxShadow:g?"0 0 0 2px rgba(236, 237, 236, 1), 0 0 0 3px rgba(123, 123, 135, 0.35)":"none",background:`linear-gradient(100deg, ${Pe(o.low)}, ${Pe(o.base)} 45%, ${Pe(o.high)})`}},o.name)})})]}),s.filter(({only:o})=>!o||o===b).map(({key:o,label:m,min:g,max:y,step:S})=>r.jsxs("label",{style:{display:"block"},children:[r.jsxs("span",{style:{display:"flex",justifyContent:"space-between",fontFamily:X,fontSize:j,color:_},children:[r.jsx("span",{children:m}),r.jsx("span",{style:{opacity:.6,fontVariantNumeric:"tabular-nums"},children:v[o].toFixed(S>=1?0:S<.01?3:2)})]}),r.jsx("input",{type:"range",className:"vessel-range",min:g,max:y,step:S,value:v[o],onChange:A=>i(V=>({...V,[o]:Number(A.target.value)}))})]},o))]},n)}),r.jsxs("div",{style:{display:"flex",gap:18,marginTop:14,flexWrap:"wrap"},children:[r.jsx(ke,{label:"another strip",onClick:()=>se(Math.random()*10),style:{fontSize:j}}),r.jsx(ke,{label:"reset",onClick:O,style:{fontSize:j}}),r.jsx(ke,{label:ne?"copied":"copy values",onClick:()=>void ye(),style:{fontSize:j}}),r.jsx(ke,{label:p?"the default now":"make this the default",onClick:Ce,style:{fontSize:j}}),w&&r.jsx(ke,{label:"back to the built-in default",onClick:M,style:{fontSize:j}})]}),w&&!e&&r.jsx("p",{style:{margin:"10px 0 0",fontFamily:X,fontSize:j,color:_,opacity:.6,lineHeight:1.5},children:"opens with your default, kept on this machine"})]}),r.jsx("style",{children:`
        .vessel-range { -webkit-appearance: none; appearance: none; width: 100%; height: 18px; margin: 0; background: transparent; cursor: pointer; display: block; }
        .vessel-range::-webkit-slider-runnable-track { height: 1px; background: rgba(123, 123, 135, 0.4); }
        .vessel-range::-moz-range-track { height: 1px; background: rgba(123, 123, 135, 0.4); }
        .vessel-range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 9px; height: 9px; border-radius: 50%; margin-top: -4px; background: #7b7b87; border: none; }
        .vessel-range::-moz-range-thumb { width: 9px; height: 9px; border-radius: 50%; background: #7b7b87; border: none; }
        .vessel-range:focus-visible { outline: none; }
        .vessel-range:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 3px rgba(123, 123, 135, 0.25); }
      `})]})}const sn=Object.freeze(Object.defineProperty({__proto__:null,BLANK_PHOTO:pa,DISTANCE_FADE:Fo,DISTANCE_FAR:Mo,FORM_SLIDERS:Ta,FOV:St,FRONT_LAYER:Ye,KNOBS:za,LOOK_Y:ft,MIST_SHELLS:ca,Mist:Ma,PITCH_MAX:tt,PITCH_MIN:et,ROOM_DEFAULT:qt,TEXTURES:Fa,VESSEL_TUNE_DEFAULT:Oe,VesselPreview:Xo,airFor:No,airOf:Mt,backdropFor:kt,backdropVertex:gt,blitFragment:fa,blurFragment:ma,buildDrapedSheet:ra,buildGlass:Zt,buildSheet:oa,buildWallMap:na,createGlassUniformSet:xa,createSheetUniformSet:ya,fillLightColor:Sa,fitSheetSize:_o,flashColor:ba,floatWall:ta,flowColors:Tt,forgetVesselDefaults:Xt,glassFragment:pt,glassRefractFragment:vt,glassVertex:dt,hasKeptDefaults:Jt,hash2:Te,keepVesselDefaults:Vt,keyFrom:ga,lookFor:Qt,mistFragment:ua,mistVertex:ha,photoLoader:da,seedDirections:va,sheetFloatMatrix:Do,sheetFragment:ia,sheetVertex:la,smooth01:ze,vesselDefaults:Ze,wallCreases:aa,writeGlassUniforms:ka,writeSheetUniforms:wa},Symbol.toStringTag,{value:"Module"}));export{da as A,pa as B,rn as C,Fo as D,Te as E,vo as F,No as G,Do as H,pt as I,ma as J,za as K,ft as L,Ma as M,Xo as N,on as O,tt as P,ze as Q,sn as R,Fa as T,Oe as V,ya as a,wa as b,xa as c,Ye as d,dt as e,ia as f,vt as g,la as h,Zt as i,_o as j,ga as k,ra as l,ta as m,na as n,fa as o,gt as p,Mo as q,St as r,va as s,Ta as t,mo as u,an as v,ka as w,et as x,nn as y,oa as z};
