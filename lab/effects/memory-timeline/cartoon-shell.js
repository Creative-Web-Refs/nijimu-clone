import {
  BackSide, CatmullRomCurve3, ExtrudeGeometry, FrontSide, Group, Mesh, Path, ShaderMaterial,
  Shape, ShapeGeometry, TorusGeometry, TubeGeometry, Vector3, Vector4,
} from "three";
import { mergeVertices, toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

const contourSegments=48;

const vertex = `
  uniform float outline;
  varying vec2 point;
  varying vec3 normalV;
  void main(){
    point=position.xy;
    normalV=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*outline,1.);
  }
`;
const finish = `
  uniform vec3 pigment;
  uniform float outline;
  uniform float presence;
  uniform float haze;
  uniform bool buoy;
  varying vec2 point;
  varying vec3 normalV;
  void main(){
    vec3 ink=vec3(.19,.135,.24);
    vec3 n=normalize(normalV);
    float light=dot(n,normalize(vec3(-.48,.72,.85)));
    vec3 paint=pigment;
    if(buoy){
      float stripe=cos(4.*atan(point.y,point.x));
      float edge=fwidth(stripe)*.7;
      paint=mix(paint,vec3(.922,.474,.365),smoothstep(-edge,edge,stripe));
    }
    vec3 shade=mix(paint,ink,.24);
    vec3 warm=mix(paint,vec3(1.,.96,.80),.34);
    vec3 color=mix(shade,paint,smoothstep(.14,.30,light));
    color=mix(color,warm,smoothstep(.78,.89,light));
    color=mix(color,ink,step(.001,outline));
    color=mix(color,vec3(.95,.87,.74),haze*.19);
    gl_FragColor=vec4(color,presence);
  }
`;
const projection = `
  uniform sampler2D photo;
  uniform vec3 pigment;
  uniform vec4 crop;
  uniform float development;
  uniform float photoReady;
  uniform float presence;
  uniform float haze;
  varying vec2 point;
  void main(){
    vec2 xy=point*crop.xy;
    vec2 uv=xy+crop.zw;
    float edge=xy.y+.5+.021*sin(point.x*7.);
    float level=mix(-.06,1.07,development);
    float revealed=1.-smoothstep(level-.035,level+.024,edge);
    vec3 art=pow(max(texture2D(photo,uv).rgb,0.),vec3(.52));
    vec3 color=mix(pigment,art,revealed*photoReady);
    color=mix(color,vec3(.95,.87,.74),haze*.21);
    gl_FragColor=vec4(color,presence);
  }
`;

function color(hex){
  return new Vector3((hex>>16&255)/255,(hex>>8&255)/255,(hex&255)/255);
}

// 每条曲线都定义器物的剪影或零件。挤出后的侧壁随相机旋转可见。
function form(start, ...segments){
  const shape=new Shape();
  shape.moveTo(...start);
  for(const points of segments){
    if(points.length===2) shape.lineTo(...points);
    else if(points.length===4) shape.quadraticCurveTo(...points);
    else shape.bezierCurveTo(...points);
  }
  shape.closePath();
  return shape;
}

function oval(x,y,rx,ry,Type=Shape){
  const shape=new Type();
  shape.absellipse(x,y,rx,ry,0,Math.PI*2,false);
  return shape;
}

function box(x,y,w,h,r){
  const right=x+w, top=y+h;
  return form([x+r,y],[right-r,y],[right,y,right,y+r],[right,top-r],
    [right,top,right-r,top],[x+r,top],[x,top,x,top-r],[x,y+r],[x,y,x+r,y]);
}

function toolsFor(group, uniforms){
  const layers=[];
  function add(geometry, hex, z, {outline=0, art, buoy=false}={}){
    const material=new ShaderMaterial({
      uniforms:{
        ...uniforms, outline:{value:outline}, pigment:{value:color(hex)}, buoy:{value:buoy},
        ...(art&&{crop:{value:new Vector4(...art)}}),
      },
      vertexShader:vertex, fragmentShader:art?projection:finish, transparent:true,
      side:outline?BackSide:FrontSide, depthWrite:!outline, toneMapped:false,
    });
    const part=new Mesh(geometry,material);
    part.position.z=z;
    group.add(part);
    layers.push(part);
    return part;
  }
  function solid(shape, hex, z=0, depth=.10, bevel=.032, outline=.022){
    const geometry=new ExtrudeGeometry(shape,{
      depth, curveSegments:contourSegments, bevelEnabled:bevel>0,
      bevelThickness:bevel, bevelSize:bevel, bevelSegments:4,
    });
    if(outline){
      // 描边顶点共用同一条法线，外扩后连接处仍然闭合。
      const hull=geometry.clone();
      hull.deleteAttribute("normal");
      hull.deleteAttribute("uv");
      const welded=mergeVertices(hull,1e-5);
      welded.computeVertexNormals();
      add(welded,hex,z,{outline});
    }
    return add(bevel?toCreasedNormals(geometry):geometry,hex,z);
  }
  function window(shape,z,mat,art){
    // 釉边和影像共用一条路径，开口会跟着整个器物转动。
    solid(shape,mat,z-.028,.018,.018,0);
    return add(new ShapeGeometry(shape,contourSegments),mat,z+.012,{art});
  }
  function tube(points,r,hex,z,outline=.016){
    const path=new CatmullRomCurve3(points.map(([x,y])=>new Vector3(x,y,0)));
    const geometry=new TubeGeometry(path,64,r,16,false);
    if(outline) add(geometry,hex,z,{outline});
    return add(geometry,hex,z);
  }
  return {add, solid, window, tube, layers};
}

function mug({solid,window,tube}){
  const handle=oval(.74,-.12,.56,.49);
  handle.holes.push(oval(.78,-.12,.345,.292,Path));
  solid(handle,0xe59d38,-.34,.30,.045);
  solid(form([-1.04,.66],[-.99,-.26,-.81,-.75,-.66,-.91],
    [-.44,-1.06,.33,-1.06,.55,-.87],[.78,-.58,.88,.19,.89,.66]),
  0xf0a346,-.29,.56,.075);
  solid(oval(-.075,.68,.97,.20),0xefa741,-.24,.55,.024);
  solid(oval(-.075,.712,.83,.112),0x9a6139,.303,.025,.013,0);
  window(form([-.882,.57],[.73,.57],[.65,-.15,.48,-.72],
    [.35,-.89,-.48,-.87],[-.68,-.80,-.882,.57]),
  .354,0xfde2a0,[.62,.65,.55,.61]);
  tube([[-.43,.86],[-.55,1.00],[-.45,1.12],[-.36,1.22],[-.38,1.32]],.033,0xfff1d0,-.02,.008);
  tube([[.02,.87],[-.03,.97],[.04,1.06],[.08,1.14]],.025,0xfff2da,-.03,.008);
}

function basket({solid,window,tube}){
  const handle=form([-.77,.40],[-.84,1.27,.86,1.30,.78,.37],[.57,.35],
    [.61,1.02,-.56,1.02,-.57,.38],[-.77,.40]);
  solid(handle,0xc9764e,-.27,.22,.042);
  solid(form([-1.13,.37],[1.13,.37],[1.03,-.50,.83,-.82],[.65,-.99,-.66,-.99],
    [-.88,-.83,-1.06,-.40,-1.13,.37]),0xda9a61,-.25,.47,.060);
  solid(box(-1.12,.26,2.24,.24,.10),0xe6af73,-.27,.53,.03);
  window(form([-.96,.29],[.96,.29],[.89,-.34,.73,-.70],
    [.50,-.83,-.55,-.81],[-.84,-.72,-.96,.29]),.305,0x995b46,[.54,.70,.50,.65]);
  for(const x of [-.76,-.51,-.25,0,.25,.51,.76]){
    tube([[x*1.05,-.72],[x,-.86],[x*.97,-.88]],.021,0xf2bf84,.226,0);
  }
  solid(form([.73,.46],[1.07,.46],[1.06,.13],[.94,.20],[.88,.10]),0xf5a3a5,.27,.055,.016,0);
}

function umbrella({solid,window,tube}){
  // 先做弯柄，再做有伞尖和弧形裙边的伞面。
  tube([[.01,.90],[0,.17],[0,-.62],[.04,-1.08],[.25,-1.26],[.49,-1.19],[.55,-1.04]],
    .089,0xe49543,.02,.028);
  const canopy=form([-1.31,-.28],[-1.18,.42,-.71,.97,0,1.11],
    [.67,1.02,1.18,.48,1.33,-.28],[1.13,-.17,.89,-.24,.75,-.43],
    [.51,-.25,.20,-.29,.02,-.50],[-.19,-.30,-.49,-.27,-.71,-.44],
    [-.90,-.26,-1.12,-.18,-1.31,-.28]);
  solid(canopy,0x777bd7,-.27,.51,.042);
  solid(oval(0,1.08,.062,.126),0xffd36c,-.02,.15,.022);
  window(form([-1.17,-.23],[-1.02,.30,-.55,.85,0,.99],
    [.58,.88,1.00,.35,1.18,-.23],[.98,-.17,.84,-.24,.72,-.38],
    [.51,-.22,.20,-.28,.02,-.436],[-.23,-.28,-.47,-.23,-.68,-.38],
    [-.85,-.22,-1.0,-.17,-1.17,-.23]),
  .312,0x4d5598,[.51,.57,.50,.34]);
  tube([[-1.27,-.25],[-1.22,-.22],[-1.18,-.20]],.039,0xffd16d,.20,.008);
  tube([[1.27,-.25],[1.20,-.21],[1.17,-.20]],.039,0xffd16d,.20,.008);
}

function backpack({solid,window,tube}){
  const carry=oval(0,.89,.43,.37);
  carry.holes.push(oval(0,.93,.275,.208,Path));
  solid(carry,0xad715b,-.28,.24,.026);
  solid(box(-1.00,-.96,2.00,1.85,.39),0xc88441,-.33,.60,.054);
  solid(box(-1.09,-.70,.30,.66,.10),0x7b83bc,-.24,.31,.026);
  solid(box(.78,-.68,.30,.66,.10),0x7b83bc,-.24,.31,.026);
  window(box(-.75,-.75,1.50,1.32,.29),.331,0x895945,[.72,.67,.51,.55]);
  solid(box(-.98,.55,1.96,.41,.20),0xe7ab63,-.18,.51,.041,0);
  for(const x of [-.64,.49]){
    solid(box(x,.35,.16,.55,.07),0xb37a50,.36,.036,.015,0);
    solid(box(x-.022,.405,.204,.177,.045),0xf4d691,.402,.023,.010,.007);
    solid(box(x+.036,.441,.088,.093,.022),0x6f5970,.427,.011,0,0);
  }
  tube([[-.31,-.87],[0,-.90],[.30,-.87]],.023,0xffdfab,.294,0);
}

function lifebuoy({add,solid,window,tube}){
  solid(oval(0,0,.94,.90),0x69b7a6,-.26,.38,.034);
  const rim=new TorusGeometry(.89,.178,28,128);
  add(rim,0xffefc9,.16,{outline:.023}).scale.y=.96;
  add(rim,0xffefc9,.16,{buoy:true}).scale.y=.96;
  window(oval(0,0,.731,.70),.227,0x6db9ac,[.72,.72,.50,.53]);
  for(const sign of [-1,1]){
    tube([[sign*.76,.73],[sign*1.00,.61],[sign*1.16,.37],
      [sign*1.17,.05],[sign*1.11,-.35],[sign*.94,-.61]],
    .048,0xf5c783,.12,.014);
  }
}

const buildShell=[mug,basket,umbrella,backpack,lifebuoy];

export function cartoonShell(index,texture){
  const group=new Group();
  const uniforms={
    photo:{value:texture}, haze:{value:0}, clock:{value:0},
    presence:{value:1}, development:{value:1}, photoReady:{value:0},
  };
  const parts=toolsFor(group,uniforms);
  buildShell[index](parts);
  group.userData={index,uniforms,layers:parts.layers};
  return group;
}
