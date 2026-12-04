import { BackSide, FrontSide, LatheGeometry, MathUtils, Mesh, ShaderMaterial, Vector2, Vector3 } from "three";
import { cartoonShell } from "./cartoon-shell.js";

// 母线的宽度、收口位置和横向褶数共同决定器形。
const cyberProfiles = [
  [[.37,-1.16],[.72,-1.03],[1.01,-.72],[1.17,-.23],[1.10,.35],[.76,.81],[.46,1.19]],
  [[.26,-1.15],[.61,-1.02],[.95,-.62],[1.04,-.16],[1.04,.36],[.91,.82],[.75,1.10]],
  [[.43,-1.15],[.77,-1.01],[1.04,-.62],[1.16,-.17],[1.12,.42],[.82,.91],[.51,1.21]],
  [[.25,-1.26],[.51,-1.07],[.86,-.49],[1.02,.06],[.90,.63],[.61,.99],[.39,1.22]],
  [[.52,-1.08],[.84,-.93],[1.12,-.49],[1.24,.03],[1.14,.45],[.91,.83],[.68,1.03]],
];
const neon = [
  [.90,.55,.32], [.75,.44,.72], [.22,.81,.85], [.46,.63,.98], [.44,.88,.67],
];
const vertex = `
  varying vec3 local;
  varying vec3 normalV;
  varying vec3 eye;
  void main(){
    local=position;
    vec4 p=modelViewMatrix*vec4(position,1.);
    normalV=normalMatrix*normal;
    eye=-p.xyz;
    gl_Position=projectionMatrix*p;
  }
`;
const cyberFragment = `
  uniform sampler2D photo;
  uniform vec3 tint;
  uniform float rear;
  uniform float haze;
  uniform float clock;
  uniform float lipHeight;
  uniform float presence;
  uniform float development;
  uniform float photoReady;
  uniform bool emissionPass;
  varying vec3 local;
  varying vec3 normalV;
  varying vec3 eye;

  float grain(vec2 p){
    return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);
  }

  float boxDistance(vec2 p,vec2 bounds){
    vec2 d=abs(p)-bounds;
    return max(d.x,d.y);
  }

  float codeGlyph(vec2 p,float bit){
    float zero=max(boxDistance(p,vec2(.22,.33)),-boxDistance(p,vec2(.105,.205)));
    float stem=boxDistance(p-vec2(.047,0.),vec2(.052,.33));
    float flag=boxDistance(p-vec2(-.044,.21),vec2(.112,.054));
    float one=min(stem,flag);
    float glyph=mix(zero,one,bit);
    return 1.-smoothstep(-.045,.045+fwidth(glyph)*.25,glyph);
  }

  void main(){
    vec3 n=normalize(normalV);
    float facing=abs(dot(n,normalize(eye)));
    float rim=pow(1.-facing,2.3);
    float foot=1.-smoothstep(-1.16,-.48,local.y);
    float lip=exp(-abs(local.y-lipHeight)*31.);
    float tooth=grain(floor(local.xy*280.));
    vec3 light=normalize(vec3(-.65,.85,.36));
    float gloss=pow(max(0.,dot(n,light)),9.);
    float glint=pow(max(0.,dot(n,normalize(vec3(.86,.26,.39)))),25.);
    float edgeLight=pow(1.-facing,4.4);
    vec3 filament=mix(tint,vec3(.76,.94,1.),.30);
    vec3 paper=vec3(.052,.089,.146);
    vec3 dye=mix(paper,tint,(.09+.43*foot+.17*rim));
    if(rear>.5){
      if(emissionPass){
        gl_FragColor=vec4(tint,(.30*rim+.14*foot+.14*lip)*presence);
        return;
      }
      gl_FragColor=vec4(dye+glint*.06, (.09+.28*rim+.25*foot+.28*lip)*(1.-haze*.52)*presence);
      return;
    }

    // 外壳读取同一份影像。曲率使照片在侧面拉伸，高密度的边缘逐渐消失在器壁中。
    vec2 p=vec2(local.x*.51,(local.y+.07)*.43);
    p.x*=1.+.39*(1.-facing);
    p+=n.xy*(.056+.043*sin(local.y*12.))*(1.-facing);
    vec2 uv=p+.5;
    float trace=length(p*vec2(1.86,1.98))+.015*sin(local.y*23.+local.x*13.);
    float mask=(1.-smoothstep(.67,1.05,trace))*smoothstep(.12,.47,facing);

    // 像素包在不同位置同时解码。每列的光标纵向移动，照片的解码时钟与行高无关。
    const vec2 grid=vec2(31.,39.);
    vec2 cell=floor(uv*grid);
    vec2 pixel=fract(uv*grid)-.5;
    float seed=grain(cell+vec2(tint.r*13.,tint.b*23.));
    float column=grain(vec2(cell.x,17.23));
    float packet=grain(floor(cell/vec2(3.,4.))+4.71);
    float arrival=.08+.79*(.48*seed+.30*column+.22*packet);
    float decoded=smoothstep(arrival-.035,arrival+.09,development);
    float precise=smoothstep(.38,.99,development);
    float activity=1.-smoothstep(.73,.995,development);
    float glyph=codeGlyph(pixel,step(.50,seed));
    float flow=1.-fract(cell.y/grid.y*1.8+clock*(.79+.67*column)+column);
    float cursor=smoothstep(.59,.99,flow);
    float update=1.-smoothstep(.017,.135,abs(development-arrival));
    float tile=1.-smoothstep(.33,.5,max(abs(pixel.x),abs(pixel.y)));
    float dataLight=mask*activity*(glyph*(.24+.75*cursor)*(.35+.65*seed)+tile*update*.32);
    float shellLight=(.16*rim+.74*edgeLight+.35*lip+.23*glint+.09*foot)*(1.-haze*.30);
    if(emissionPass){
      gl_FragColor=vec4(tint,clamp(shellLight+dataLight*.28,0.,.96)*presence);
      return;
    }

    vec2 sampleUv=mix((cell+.5)/grid,uv,precise);
    vec3 image=texture2D(photo,sampleUv,-.28+haze*3.1).rgb;
    vec3 soft=texture2D(photo,sampleUv+n.xy*.013,.68+haze*3.1).rgb;
    image=pow(mix(image,soft,.10+.24*rim),vec3(.81));
    float luma=dot(image,vec3(.21,.72,.07));
    vec3 deep=vec3(.025,.066,.117);
    vec3 mid=vec3(.17,.51,.67);
    vec3 hot=mix(tint,vec3(.70,.91,.88),.49);
    float exposure=pow(luma,.38);
    vec3 negative=mix(mix(deep,mid,smoothstep(.025,.53,exposure)),hot,smoothstep(.47,.96,exposure));
    negative=mix(negative,image,.14);
    float scan=.972+.028*sin(local.y*320.+clock*3.);
    float filled=mask*(.94-.42*haze)*decoded*mix(.69+.31*tile,1.,precise)*photoReady;
    vec3 patina=dye+.012*(tooth-.5);
    vec3 color=mix(patina,negative*scan,filled);
    color+=tint*.52*(gloss*.28+glint*.33+rim*.17)*(1.-haze);
    float etched=pow(.5+.5*cos(local.y*34.+local.x*4.),17.)*rim*rim*(.2+.8*foot);
    color+=tint*(.23*rim+.14*etched);
    color+=filament*(.47*edgeLight+.16*lip+.16*glint);
    color+=mix(tint,filament,.45)*dataLight*.98;
    color=mix(color,tint*.55,lip*.63);
    float alpha=max(filled,.16+rim*.32+foot*.27+glint*.23+gloss*.13+lip*.36+dataLight*.63);
    alpha*=1.-haze*.47;
    gl_FragColor=vec4(color,alpha*presence);
  }
`;

function shape(index, profile) {
  const [footRadius,footHeight]=profile[0];
  const [lipRadius,lipHeight]=profile.at(-1);
  const points=[new Vector2(.04,footHeight-.018),new Vector2(footRadius*.87,footHeight-.018)];
  for(let segment=0;segment<profile.length-1;segment++) {
    const a=profile[segment], b=profile[segment+1];
    const before=profile[Math.max(0,segment-1)], after=profile[Math.min(profile.length-1,segment+2)];
    for(let k=0;k<7;k++) {
      const t=k/7;
      const m0=(b[0]-before[0])*.5, m1=(after[0]-a[0])*.5;
      const delta=b[0]-a[0];
      const rounded=a[0]+(m0+(3*delta-2*m0-m1+(m0+m1-2*delta)*t)*t)*t;
      const radius=MathUtils.lerp(rounded,MathUtils.lerp(a[0],b[0],t),.78);
      points.push(new Vector2(radius,MathUtils.lerp(a[1],b[1],t)));
    }
  }
  points.push(new Vector2(lipRadius,lipHeight),new Vector2(lipRadius-.05,lipHeight-.017));
  const geometry=new LatheGeometry(points,64);
  const positions=geometry.getAttribute("position");
  for(let i=0;i<positions.count;i++) {
    const x=positions.getX(i), y=positions.getY(i), z=positions.getZ(i);
    const a=Math.atan2(x,z);
    const folds=5+index%3;
    const frequency=Math.cos(a*folds);
    const band=Math.tanh(frequency*3)*.073;
    const r=1+band*(.75+Math.cos(y*2.2)*.25);
    const twist=.10*y;
    positions.setXYZ(i,
      (x*Math.cos(twist)-z*Math.sin(twist))*r+Math.sin(y*2.)*.06,
      y+.034*Math.sin(a*folds), (z*Math.cos(twist)+x*Math.sin(twist))*r*.79);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function vessel(index, theme, texture, emissionPass) {
  if(theme==="cartoon") return cartoonShell(index,texture);
  const profile=cyberProfiles[index];
  const uniforms={
    photo:{ value:texture },
    emissionPass,
    tint:{ value:new Vector3(...neon[index]) },
    haze:{ value:0 },
    clock:{ value:0 },
    lipHeight:{ value:profile.at(-1)[1]-.015 },
    presence:{ value:1 },
    development:{ value:1 },
    photoReady:{ value:0 },
  };
  const geometry=shape(index,profile);
  const layer=(side,rear)=>new ShaderMaterial({
    uniforms:{...uniforms,rear:{value:rear}},
    vertexShader:vertex,fragmentShader:cyberFragment,
    transparent:true, side, depthTest:true, depthWrite:side===FrontSide, toneMapped:false,
  });
  const body=new Mesh(geometry,layer(FrontSide,0));
  const back=new Mesh(geometry,layer(BackSide,1));
  body.add(back);
  body.userData={ index, uniforms, layers:[back,body] };
  return body;
}
