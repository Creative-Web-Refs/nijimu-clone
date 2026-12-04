import { BackSide, FrontSide, LatheGeometry, MathUtils, Mesh, ShaderMaterial, Vector2, Vector3 } from "three";

// 母线的宽度、收口位置和横向褶数共同决定器形。
const cyberProfiles = [
  [[.37,-1.16],[.72,-1.03],[1.01,-.72],[1.17,-.23],[1.10,.35],[.76,.81],[.46,1.19]],
  [[.26,-1.15],[.61,-1.02],[.95,-.62],[1.04,-.16],[1.04,.36],[.91,.82],[.75,1.10]],
  [[.43,-1.15],[.77,-1.01],[1.04,-.62],[1.16,-.17],[1.12,.42],[.82,.91],[.51,1.21]],
  [[.25,-1.26],[.51,-1.07],[.86,-.49],[1.02,.06],[.90,.63],[.61,.99],[.39,1.22]],
  [[.52,-1.08],[.84,-.93],[1.12,-.49],[1.24,.03],[1.14,.45],[.91,.83],[.68,1.03]],
];
const cartoonProfiles = [
  [[.63,-1.09],[.99,-.94],[1.18,-.57],[1.19,.19],[1.05,.77],[.79,1.03],[.56,1.08]],
  [[.57,-1.01],[.92,-.92],[1.13,-.63],[1.23,-.02],[1.14,.57],[.84,.93],[.52,1.06]],
  [[.56,-1.11],[.86,-1.01],[1.08,-.64],[1.18,-.03],[1.14,.49],[.86,1.00],[.46,1.14]],
  [[.38,-1.16],[.68,-1.05],[1.02,-.64],[1.09,.08],[.97,.63],[.66,1.02],[.33,1.14]],
  [[.57,-.98],[.93,-.82],[1.18,-.50],[1.27,.02],[1.13,.52],[.84,.84],[.46,.94]],
];
const enamel = [
  [.98,.58,.28], [.94,.42,.47], [.39,.57,.92], [.53,.76,.90], [.29,.74,.60],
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
  varying vec3 local;
  varying vec3 normalV;
  varying vec3 eye;

  float grain(vec2 p){
    return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);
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
    vec3 paper=vec3(.052,.089,.146);
    vec3 dye=mix(paper,tint,(.09+.43*foot+.17*rim));
    if(rear>.5){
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
    vec3 image=texture2D(photo,uv,-.25+haze*4.4).rgb;
    vec3 soft=texture2D(photo,uv+n.xy*.017,.89+haze*4.).rgb;
    image=pow(mix(image,soft,.10+.24*rim),vec3(.81));
    float luma=dot(image,vec3(.21,.72,.07));
    vec3 deep=vec3(.025,.066,.117);
    vec3 mid=vec3(.17,.51,.67);
    vec3 hot=mix(tint,vec3(.70,.91,.88),.49);
    float exposure=pow(luma,.38);
    vec3 negative=mix(mix(deep,mid,smoothstep(.025,.53,exposure)),hot,smoothstep(.47,.96,exposure));
    negative=mix(negative,image,.14);
    float scan=.94+.06*sin(local.y*320.+clock*3.);
    float boundary=mix(-.24,1.24,development);
    float scanEdge=uv.y+local.x*.09;
    float sweep=1.-smoothstep(boundary-.035,boundary+.035,scanEdge);
    float filled=mask*(.94-.42*haze)*sweep*photoReady;
    vec3 patina=dye+.012*(tooth-.5);
    vec3 color=mix(patina,negative*scan,filled);
    color+=tint*.52*(gloss*.28+glint*.33+rim*.17)*(1.-haze);
    float etched=pow(.5+.5*cos(local.y*34.+local.x*4.),17.)*rim*rim*(.2+.8*foot);
    color+=tint*(.23*rim+.14*etched);
    color+=tint*.25*mask*photoReady*exp(-abs(scanEdge-boundary)*85.);
    color=mix(color,tint*.55,lip*.63);
    float alpha=max(filled,.16+rim*.32+foot*.27+glint*.23+gloss*.13+lip*.36);
    alpha*=1.-haze*.47;
    gl_FragColor=vec4(color,alpha*presence);
  }
`;

const cartoonVertex = `
  uniform float rear;
  varying vec3 local;
  varying vec3 normalV;
  varying vec3 eye;
  void main(){
    local=position;
    vec4 p=modelViewMatrix*vec4(position+normal*(.031*rear),1.);
    normalV=normalMatrix*normal;
    eye=-p.xyz;
    gl_Position=projectionMatrix*p;
  }
`;

const cartoonFragment = `
  uniform sampler2D photo;
  uniform vec3 tint;
  uniform float rear;
  uniform float haze;
  uniform float presence;
  uniform float development;
  uniform float photoReady;
  varying vec3 local;
  varying vec3 normalV;
  varying vec3 eye;

  void main(){
    vec3 ink=mix(vec3(.13,.12,.21),tint,.25);
    if(rear>.5){
      gl_FragColor=vec4(ink,presence);
      return;
    }

    vec3 n=normalize(normalV);
    float facing=abs(dot(n,normalize(eye)));
    float lambert=dot(n,normalize(vec3(-.63,.78,.47)));
    vec3 cream=vec3(1.,.95,.80);
    vec3 shade=mix(ink,tint,.64);
    vec3 paint=mix(shade,tint,smoothstep(.05,.12,lambert));
    paint=mix(paint,mix(tint,cream,.45),smoothstep(.56,.63,lambert));
    float heel=1.-smoothstep(-.90,-.85,local.y+.065*n.z);
    paint=mix(paint,shade,heel*.73);
    float shine=smoothstep(.84,.9,dot(n,normalize(vec3(-.75,.44,.49))));
    paint=mix(paint,cream,shine*.78);

    // 让画面铺到器壁的圆边，留下随曲面转动的描边和釉色。
    vec2 p=vec2(local.x*.47,(local.y+.06)*.45);
    p.x+=.07*n.x*(1.-facing);
    vec2 uv=p+.5;
    float contour=max(length(p*vec2(2.03,2.14)),1.08-.45*facing);
    float edge=1.-smoothstep(.977,1.010,contour);
    float window=1.-smoothstep(.932,.96,contour);
    float level=mix(-.18,1.21,development);
    float waterline=uv.y+.045*sin(local.x*5.5);
    float reveal=1.-smoothstep(level-.06,level+.035,waterline);
    vec3 picture=pow(max(texture2D(photo,uv,-.20+haze*1.65).rgb,0.),vec3(.55));
    vec3 base=mix(paint,mix(ink,shade,.30),edge*.92);
    vec3 inner=mix(mix(tint,cream,.58),picture,reveal*photoReady);
    vec3 color=mix(base,inner,window);
    gl_FragColor=vec4(color,presence*(1.-haze*.30));
  }
`;

function shape(index, cyber, profile) {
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
      const radius=cyber ? MathUtils.lerp(rounded,MathUtils.lerp(a[0],b[0],t),.78) : rounded;
      points.push(new Vector2(radius,MathUtils.lerp(a[1],b[1],t)));
    }
  }
  points.push(new Vector2(lipRadius,lipHeight));
  if(cyber) points.push(new Vector2(lipRadius-.05,lipHeight-.017));
  else points.push(new Vector2(lipRadius*.80,lipHeight+.018),new Vector2(.02,lipHeight+.022));
  const geometry=new LatheGeometry(points,cyber?64:84);
  const positions=geometry.getAttribute("position");
  for(let i=0;i<positions.count;i++) {
    const x=positions.getX(i), y=positions.getY(i), z=positions.getZ(i);
    const a=Math.atan2(x,z);
    const folds=cyber ? 5+index%3 : 2+index%4;
    const frequency=cyber ? Math.cos(a*folds) : Math.sin(a*folds+y*.84);
    const band=cyber ? Math.tanh(frequency*3)*.073 : frequency*(.028+index*.007);
    const r=1+band*(.75+Math.cos(y*2.2)*.25);
    const twist=(cyber ? .10 : .055)*y;
    positions.setXYZ(i,
      (x*Math.cos(twist)-z*Math.sin(twist))*r+Math.sin(y*2.)*.06,
      y+.034*Math.sin(a*folds), (z*Math.cos(twist)+x*Math.sin(twist))*r*.79);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function vessel(index, theme, texture) {
  const cyber=theme==="cyber";
  const profile=(cyber?cyberProfiles:cartoonProfiles)[index];
  const uniforms={
    photo:{ value:texture },
    tint:{ value:new Vector3(...(cyber?neon:enamel)[index]) },
    haze:{ value:0 },
    clock:{ value:0 },
    lipHeight:{ value:profile.at(-1)[1]-.015 },
    presence:{ value:1 },
    development:{ value:1 },
    photoReady:{ value:0 },
  };
  const geometry=shape(index,cyber,profile);
  const layer=(side,rear)=>new ShaderMaterial({
    uniforms:{...uniforms,rear:{value:rear}},
    vertexShader:cyber?vertex:cartoonVertex,fragmentShader:cyber?cyberFragment:cartoonFragment,
    transparent:true, side, depthTest:true, depthWrite:side===FrontSide, toneMapped:false,
  });
  const body=new Mesh(geometry,layer(FrontSide,0));
  const back=new Mesh(geometry,layer(BackSide,1));
  body.add(back);
  body.userData={ index, uniforms, back };
  return body;
}
