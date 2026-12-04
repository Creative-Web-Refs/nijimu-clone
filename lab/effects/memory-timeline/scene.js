import {
  Color, DepthTexture, LinearFilter, Mesh, OrthographicCamera, PerspectiveCamera, PlaneGeometry, Raycaster,
  Scene, ShaderMaterial, SRGBColorSpace, TextureLoader, Vector2, WebGLRenderer, WebGLRenderTarget,
} from "three";
import { makeCyberGlow } from "./cyber-glow.js";
import { vessel } from "./vessel.js";

const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function smooth(n){
  const t=clamp(n,0,1);
  return t*t*(3-2*t);
}
const paperBase=new Color(.944,.849,.713), paperGlow=new Color(1.,.973,.874);
const nightBase=new Color(.039,.070,.122), nightGlow=new Color(.10,.237,.30);
const styleEntranceTime=style=>style==="cyber"?740:225;

function crystalDelay(index,focusIndex){
  const offset=index-focusIndex;
  if(offset===0) return 0;
  // 两侧都有晶体时，左右各自接上上一颗的动作，避免对称地一起亮起。
  const rightDelay=offset>0 && focusIndex>0 ? .085 : 0;
  return .16+(Math.abs(offset)-1)*.15+rightDelay;
}
const screenVertex=`
  varying vec2 point;
  void main(){point=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
const screenFragment=`
  varying vec2 point;
  uniform sampler2D objects;
  uniform sampler2D distanceMap;
  uniform sampler2D glowMap;
  uniform vec2 resolution;
  uniform vec3 base;
  uniform vec3 glow;
  uniform float focus;
  uniform float nearPlane;
  uniform float farPlane;
  uniform float dark;
  uniform bool depthOfField;

  float depth(float raw){
    return nearPlane*farPlane/(farPlane-raw*(farPlane-nearPlane));
  }
  float coc(float raw){
    return raw>.99999?0.:smoothstep(.53,3.0,abs(depth(raw)-focus));
  }
  vec4 defocus(vec4 sharp){
    float own=coc(texture2D(distanceMap,point).r);
    vec2 pixel=1./resolution;
    float spread=mix(2.3,13.5,own);
    vec4 bleed=vec4(0.);
    float W=0.;
    for(int i=0;i<18;i++){
      float fi=float(i);
      float phi=fi*2.39996323;
      vec2 d=vec2(cos(phi),sin(phi))*sqrt((fi+.5)/18.);
      vec2 at=point+d*pixel*spread;
      float w=.35+.65*coc(texture2D(distanceMap,at).r);
      bleed+=texture2D(objects,at)*w;
      W+=w;
    }
    return mix(sharp,bleed/W,.80*own+.18);
  }
  void main(){
    vec4 layer=texture2D(objects,point);
    if(depthOfField) layer=defocus(layer);
    float pool=exp(-5.3*pow(length((point-vec2(.51,.51))*vec2(1.,1.24)),2.));
    float fade=pow(length((point-.5)*vec2(1.,1.15)),1.60);
    vec3 space=mix(base,glow,pool*.75);
    space-=dark*.05*fade;
    float grain=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453)-.5;
    vec3 picture=space*(1.-layer.a)+layer.rgb;
    if(depthOfField) picture+=texture2D(glowMap,point).rgb*1.08;
    gl_FragColor=vec4(picture+grain*mix(.003,.019,dark),1.);
  }
`;

export function makeGallery(canvas, entries, onSelect) {
  const display=canvas.parentElement;
  const renderer=new WebGLRenderer({canvas,alpha:true,powerPreference:"low-power"});
  renderer.setClearColor(0x000000,0);
  const scene=new Scene();
  const view=new PerspectiveCamera(31,1,.1,50);
  view.position.set(0,.13,8.7);
  view.lookAt(0,.08,0);

  let target, cyberGlow;
  const emissionPass={value:false};
  const composite=new ShaderMaterial({
    uniforms:{
      objects:{ value:null },distanceMap:{ value:null },glowMap:{ value:null },depthOfField:{ value:false },
      resolution:{ value:new Vector2(1,1) },
      focus:{ value:8.55 }, nearPlane:{ value:view.near }, farPlane:{ value:view.far }, dark:{ value:0 },
      base:{ value:new Color() }, glow:{ value:new Color() },
    }, vertexShader:screenVertex,fragmentShader:screenFragment,depthWrite:false,depthTest:false,toneMapped:false,
  });
  const screen=new Scene();
  screen.add(new Mesh(new PlaneGeometry(2,2),composite));
  const screenCam=new OrthographicCamera(-1,1,1,-1,0,1);
  const uniforms=composite.uniforms;

  let cursor=0, goal=0, velocity=0, drag, last=0, renderUntil=0, wheelAt=0, wheelSpeed=0;
  let theme, requestedTheme, group=[], entrance, opening=0, entranceIndex=0, ambient=0;
  let selectedIndex, decoding;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const invalidate=()=>{ renderUntil=performance.now()+1050; };
  const loader=new TextureLoader();
  const sets={};
  const loaded={};
  function createSet(style){
    loaded[style]=0;
    return entries.map((entry,index)=>{
      const texture=loader.load(style==="cartoon"?entry.art:entry.image,()=>{
        object.userData.loadedAt=performance.now();
        loaded[style]++;
        if(theme===style) display.dataset.textures=String(loaded[style]);
        invalidate();
      });
      texture.colorSpace=SRGBColorSpace;
      if(style==="cartoon") texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
      const object=vessel(index,style,texture,emissionPass);
      return object;
    });
  }

  let pixelsPerItem=180;
  function resize(){
    const {width,height}=display.getBoundingClientRect();
    view.aspect=width/Math.max(height,1);
    // 手机保留侧面容器的边缘作为可滑动线索。
    view.position.z=view.aspect<1.05?9.35:8.15;
    view.updateProjectionMatrix();
    uniforms.focus.value=view.position.z-.49;
    pixelsPerItem=2.5*height/(2*Math.tan(view.fov*Math.PI/360)*view.position.z);
    // 留出高分屏的原生像素。多重采样只用于卡通的几何边缘。
    const ratio=theme==="cartoon"
      ? Math.min(devicePixelRatio,2.5,Math.sqrt(4200000/Math.max(width*height,1)))
      : Math.min(devicePixelRatio,1.6);
    if(renderer.getPixelRatio()!==ratio) renderer.setPixelRatio(ratio);
    renderer.setSize(width,height,false);
    renderer.getDrawingBufferSize(uniforms.resolution.value);
    target?.setSize(uniforms.resolution.value.x,uniforms.resolution.value.y);
    cyberGlow?.resize(uniforms.resolution.value.x,uniforms.resolution.value.y);
    invalidate();
  }
  new ResizeObserver(resize).observe(display);
  resize();

  function showStyle(style){
    theme=style;
    const cartoon=style==="cartoon";
    target?.dispose();
    cyberGlow?.dispose();
    cyberGlow=cartoon?undefined:makeCyberGlow(renderer);
    decoding=undefined;
    target=new WebGLRenderTarget(1,1,{
      minFilter:LinearFilter,magFilter:LinearFilter,
      samples:cartoon?4:0,
      depthTexture:cartoon?null:new DepthTexture(1,1),
      resolveDepthBuffer:!cartoon,
    });
    uniforms.objects.value=target.texture;
    uniforms.distanceMap.value=target.depthTexture;
    uniforms.glowMap.value=cyberGlow?.light.texture??null;
    uniforms.depthOfField.value=!cartoon;
    resize();
    for(const object of group) scene.remove(object);
    group=sets[style]??(sets[style]=createSet(style));
    for(const object of group) scene.add(object);
    display.dataset.sceneStyle=style;
    display.dataset.textures=String(loaded[style]);
    entranceIndex=goal;
  }

  function moveInDepth(to,duration,waitUntil=0){
    entrance={from:opening,to,duration:Math.max(1,duration*Math.abs(to-opening)),waitUntil,elapsed:0};
  }

  function update(style,index){
    const first=!theme;
    if(theme==="cyber" && style===theme && requestedTheme===theme && index!==selectedIndex && !reduce.matches){
      decoding={index,elapsed:0};
    }
    selectedIndex=index;
    if(first || reduce.matches) cursor=index;
    goal=index;
    if(requestedTheme!==style){
      requestedTheme=style;
      if(first){
        ambient=Number(style==="cyber");
        showStyle(style);
        moveInDepth(1,style==="cyber"?980:800,performance.now()+360);
        // 先给当前版的图像下载留出带宽，另一组可在用户切换前准备好。
        const other=style==="cyber"?"cartoon":"cyber";
        window.setTimeout(()=>{sets[other]??=createSet(other);},650);
      }else if(opening===0 && theme!==style){
        showStyle(style);
        moveInDepth(1,styleEntranceTime(style));
      }else{
        if(theme!==style) sets[style]??=createSet(style);
        moveInDepth(theme===style?1:0,theme===style?styleEntranceTime(style):105);
      }
    }
    invalidate();
  }

  function advanceEntrance(time,dt){
    const destination=Number(requestedTheme==="cyber");
    if(reduce.matches){
      if(theme!==requestedTheme) showStyle(requestedTheme);
      opening=1;
      ambient=destination;
      entrance=undefined;
      decoding=undefined;
    }else{
      ambient+=(destination-ambient)*(1-Math.exp(-dt*16));
      if(Math.abs(destination-ambient)<.002) ambient=destination;
      if(entrance && (time>=entrance.waitUntil || group[goal]?.userData.loadedAt!==undefined)){
        // 编译着色器或者从后台回来时，限制单帧跨度，保留入场中的位移。
        entrance.elapsed+=dt*1000;
        const progress=clamp(entrance.elapsed/entrance.duration,0,1);
        opening=entrance.from+(entrance.to-entrance.from)*progress;
        if(progress===1){
          if(entrance.to===0){
            showStyle(requestedTheme);
            moveInDepth(1,styleEntranceTime(theme));
          }else entrance=undefined;
        }
      }
    }
    display.dataset.entrance=opening.toFixed(3);
    uniforms.dark.value=ambient;
    uniforms.base.value.lerpColors(paperBase,nightBase,ambient);
    uniforms.glow.value.lerpColors(paperGlow,nightGlow,ambient);
  }

  function settle(index,carry=0) {
    goal=clamp(index,0,entries.length-1);
    velocity=reduce.matches?0:clamp(carry,-8,8);
    if(reduce.matches) cursor=goal;
    onSelect(goal);
    invalidate();
  }

  function render(time){
    const dt=clamp((time-last)/1000,0,.033);
    last=time;
    const settling=!drag && (cursor!==goal || velocity!==0 || wheelAt!==0);
    if(!theme || document.hidden || (time>renderUntil && !entrance && !settling && !decoding)) return;
    advanceEntrance(time,dt);
    if(wheelAt && time-wheelAt>100){
      wheelAt=0;
      settle(Math.round(cursor+wheelSpeed*.15),wheelSpeed);
    }
    if(!drag && !wheelAt) {
      if(reduce.matches) cursor=goal;
      else {
        velocity+=(128*(goal-cursor)-22*velocity)*dt;
        cursor+=velocity*dt;
        if(Math.abs(goal-cursor)<.0008 && Math.abs(velocity)<.01){cursor=goal;velocity=0;}
      }
    }
    const cyber=theme==="cyber";
    let focusDevelopment=1;
    if(decoding){
      decoding.elapsed+=dt*1000;
      // 选中的晶体在靠近时短暂收回旧信号，再拼回完整画面。
      focusDevelopment=decoding.elapsed<100
        ? 1-.89*smooth(decoding.elapsed/100)
        : .11+.89*smooth((decoding.elapsed-100)/570);
      if(decoding.elapsed>=670) decoding=undefined;
    }
    for(const [i,object] of group.entries()){
      const d=i-cursor;
      const distance=Math.abs(d);
      const focal=i===entranceIndex;
      const stagger=cyber?crystalDelay(i,entranceIndex):Math.abs(i-entranceIndex)*.035;
      const reveal=clamp((opening-stagger)/(1-stagger),0,1);
      const retreat=(1-reveal)**2;
      object.visible=reveal>0;
      const spacing=cyber ? 2.57 : 2.93;
      object.position.set(d*spacing+Math.sin(d*.73)*.14+Math.sign(i-entranceIndex)*.46*retreat,
        .05-Math.sin(d*.72)*.29+Math.min(distance,3)*.085+(cyber ? .16 : -.82)*retreat,
        -distance*1.18-distance*distance*.16-(cyber ? 3.8 : 2.9)*retreat);
      object.scale.setScalar(1+(cyber ? .075 : .19)*Math.exp(-distance*distance*1.8));
      object.rotation.set(d*.052-(cyber ? .20 : .31)*retreat,-Math.tanh(d*.65)*.48+.28*retreat,Math.tanh(d*.64)*.115);
      const depth=clamp(distance*.33,0,.82);
      const material=object.userData.uniforms;
      material.haze.value=depth+(1-depth)*retreat*.52;
      material.clock.value=reduce.matches?0:time/1000;
      material.presence.value=smooth(reveal*(cyber && focal ? 2.05 : 1.45));
      const imageStart=cyber ? (focal ? .17 : .34) : .24;
      const development=smooth((reveal-imageStart)/(1-imageStart));
      material.development.value=decoding?.index===i?Math.min(development,focusDevelopment):development;
      const loadedAt=object.userData.loadedAt;
      material.photoReady.value=loadedAt===undefined?0:reduce.matches?1:smooth((time-loadedAt)/135);
      const order=50-Math.round(distance*10);
      const layers=object.userData.layers;
      if(object.isGroup) object.renderOrder=order;
      for(const [layerIndex,layer] of layers.entries()){
        layer.renderOrder=order+layerIndex*.5/(layers.length-1);
      }
    }
    display.dataset.position=cursor.toFixed(3);
    renderer.setRenderTarget(target);
    renderer.render(scene,view);
    if(cyberGlow){
      emissionPass.value=true;
      renderer.setRenderTarget(cyberGlow.light);
      renderer.render(scene,view);
      emissionPass.value=false;
      cyberGlow.blur();
    }
    renderer.setRenderTarget(null);
    renderer.render(screen,screenCam);
  }

  const ray=new Raycaster();
  const pointer=new Vector2();
  function hit(event){
    const bounds=canvas.getBoundingClientRect();
    pointer.set((event.clientX-bounds.left)/bounds.width*2-1,1-(event.clientY-bounds.top)/bounds.height*2);
    ray.setFromCamera(pointer,view);
    const match=ray.intersectObjects(group.filter(object=>object.visible),true)[0]?.object;
    return match?.userData.index??match?.parent?.userData.index;
  }
  const rubber=n=>n<0?n*.29:n>entries.length-1?(entries.length-1)+(n-entries.length+1)*.29:n;
  canvas.addEventListener("pointerdown",event=>{
    if(!event.isPrimary || event.button!==0) return;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,origin:cursor,samples:[[event.timeStamp,cursor]],moving:false};
    wheelAt=0;
    invalidate();
  });
  canvas.addEventListener("pointermove",event=>{
    if(!drag || drag.id!==event.pointerId) return;
    const dx=event.clientX-drag.x, dy=event.clientY-drag.y;
    if(!drag.moving && (Math.abs(dx)<5 || Math.abs(dx)<=Math.abs(dy))) return;
    if(!drag.moving){
      canvas.setPointerCapture(event.pointerId);
      // 以按下时的画面为起点，让正在回弹的展柜也能随时抓住。
      drag.moving=true;
      display.classList.add("dragging");
    }
    if(!reduce.matches) cursor=rubber(drag.origin-dx/pixelsPerItem);
    drag.samples=drag.samples.filter(([time])=>event.timeStamp-time<105);
    drag.samples.push([event.timeStamp,cursor]);
    invalidate();
  });
  function end(event,cancelled){
    if(!drag || drag.id!==event.pointerId) return;
    const gesture=drag;
    drag=undefined;
    display.classList.remove("dragging");
    if(cancelled){settle(Math.round(cursor));return;}
    if(!gesture.moving){
      const index=hit(event);
      if(index!==undefined) settle(index);
      else invalidate();
      return;
    }
    const sample=gesture.samples[0];
    const speed=(cursor-sample[1])/Math.max(.016,(event.timeStamp-sample[0])/1000);
    const dx=event.clientX-gesture.x;
    const snap=reduce.matches ? goal+(Math.abs(dx)>25?-Math.sign(dx):0) : Math.round(cursor+clamp(speed,-6,6)*.16);
    settle(snap,speed);
  }
  canvas.addEventListener("pointerup",event=>end(event,false));
  canvas.addEventListener("pointercancel",event=>end(event,true));
  canvas.addEventListener("pointerleave",event=>{
    if(!drag?.moving) end(event,true);
  });
  canvas.addEventListener("lostpointercapture",event=>end(event,true));
  canvas.addEventListener("wheel",event=>{
    if(drag || Math.abs(event.deltaX)<=Math.abs(event.deltaY) || event.ctrlKey) return;
    const direction=Math.sign(event.deltaX);
    if((direction<0 && cursor<=0)||(direction>0 && cursor>=entries.length-1)) return;
    event.preventDefault();
    if(reduce.matches){
      if(!wheelAt) settle(goal+direction);
      wheelAt=performance.now();
      wheelSpeed=0;
    }else{
      const delta=event.deltaX*(event.deltaMode===1?16:1)/pixelsPerItem;
      cursor=rubber(cursor+delta);
      const now=performance.now();
      wheelSpeed=wheelAt?clamp(delta/Math.max(.016,(now-wheelAt)/1000),-5,5):0;
      wheelAt=now;
    }
    invalidate();
  },{passive:false});
  reduce.addEventListener("change",invalidate);
  document.addEventListener("visibilitychange",invalidate);
  renderer.setAnimationLoop(render);
  return update;
}
