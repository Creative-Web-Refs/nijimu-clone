import {
  Color, DepthTexture, LinearFilter, Mesh, OrthographicCamera, PerspectiveCamera, PlaneGeometry, Raycaster,
  Scene, ShaderMaterial, SRGBColorSpace, TextureLoader, Vector2, WebGLRenderer, WebGLRenderTarget,
} from "three";
import { vessel } from "./vessel.js";

const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const screenVertex=`
  varying vec2 point;
  void main(){point=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
const screenFragment=`
  varying vec2 point;
  uniform sampler2D objects;
  uniform sampler2D distanceMap;
  uniform vec2 resolution;
  uniform vec3 base;
  uniform vec3 glow;
  uniform float focus;
  uniform float nearPlane;
  uniform float farPlane;
  uniform float dark;

  float depth(float raw){
    return nearPlane*farPlane/(farPlane-raw*(farPlane-nearPlane));
  }
  float coc(float raw){
    return raw>.99999?0.:smoothstep(.53,3.0,abs(depth(raw)-focus));
  }
  vec4 sampleLayer(vec2 uv){
    return texture2D(objects,uv);
  }
  void main(){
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
      bleed+=sampleLayer(at)*w;
      W+=w;
    }
    vec4 sharp=sampleLayer(point);
    vec4 layer=mix(sharp,bleed/W,.80*own+.18);
    float pool=exp(-5.3*pow(length((point-vec2(.51,.51))*vec2(1.,1.24)),2.));
    float fade=pow(length((point-.5)*vec2(1.,1.15)),1.60);
    vec3 space=mix(base,glow,pool*.75);
    space-=dark*.05*fade;
    float grain=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453)-.5;
    vec3 picture=space*(1.-layer.a)+layer.rgb;
    gl_FragColor=vec4(picture+grain*mix(.027,.019,dark),1.);
  }
`;

export function makeGallery(canvas, entries, onSelect) {
  const display=canvas.parentElement;
  const renderer=new WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:"low-power"});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
  renderer.setClearColor(0x000000,0);
  const scene=new Scene();
  const view=new PerspectiveCamera(31,1,.1,50);
  view.position.set(0,.13,8.7);
  view.lookAt(0,.08,0);

  const target=new WebGLRenderTarget(1,1,{
    minFilter:LinearFilter,magFilter:LinearFilter,depthTexture:new DepthTexture(1,1),
  });
  const composite=new ShaderMaterial({
    uniforms:{
      objects:{ value:target.texture },distanceMap:{ value:target.depthTexture },
      resolution:{ value:new Vector2(1,1) },
      focus:{ value:8.55 }, nearPlane:{ value:view.near }, farPlane:{ value:view.far }, dark:{ value:0 },
      base:{ value:new Color() }, glow:{ value:new Color() },
    }, vertexShader:screenVertex,fragmentShader:screenFragment,depthWrite:false,depthTest:false,toneMapped:false,
  });
  const screen=new Scene();
  screen.add(new Mesh(new PlaneGeometry(2,2),composite));
  const screenCam=new OrthographicCamera(-1,1,1,-1,0,1);
  const uniforms=composite.uniforms;

  let cursor=0, goal=0, velocity=0, drag, last=0, renderUntil=0, theme, group=[], wheelAt=0, wheelSpeed=0;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const invalidate=()=>{ renderUntil=performance.now()+1050; };
  const loader=new TextureLoader();
  const sets={};
  const loaded={};
  function createSet(style){
    loaded[style]=0;
    return entries.map((entry,index)=>{
      const texture=loader.load(style==="cartoon"?entry.art:entry.image,()=>{
        loaded[style]++;
        if(theme===style) display.dataset.textures=String(loaded[style]);
        invalidate();
      });
      texture.colorSpace=SRGBColorSpace;
      return vessel(index,style,texture);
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
    renderer.setSize(width,height,false);
    renderer.getDrawingBufferSize(uniforms.resolution.value);
    target.setSize(uniforms.resolution.value.x,uniforms.resolution.value.y);
    invalidate();
  }
  new ResizeObserver(resize).observe(display);
  resize();

  function update(style,index){
    if(!theme || reduce.matches) cursor=index;
    goal=index;
    if(theme!==style){
      theme=style;
      for(const object of group) scene.remove(object);
      group=sets[theme]??(sets[theme]=createSet(theme));
      for(const object of group) scene.add(object);
      display.dataset.textures=String(loaded[theme]);
      uniforms.dark.value=theme==="cyber"?1:0;
      uniforms.base.value.setRGB(...(theme==="cyber"?[.039,.070,.122]:[.852,.831,.812]));
      uniforms.glow.value.setRGB(...(theme==="cyber"?[.10,.237,.30]:[.984,.972,.945]));
    }
    invalidate();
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
    if(document.hidden || time>renderUntil) return;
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
    for(const [i,object] of group.entries()){
      const d=i-cursor;
      const distance=Math.abs(d);
      object.position.set(d*2.57+Math.sin(d*.73)*.14,
        .05-Math.sin(d*.72)*.29+Math.min(distance,3)*.085,
        -distance*1.18-distance*distance*.16);
      object.scale.setScalar(1+.075*Math.exp(-distance*distance*1.8));
      object.rotation.set(d*.052,-Math.tanh(d*.65)*.48,Math.tanh(d*.64)*.115);
      const depth=clamp(distance*.33,0,.82);
      object.userData.uniforms.haze.value=depth;
      object.userData.uniforms.clock.value=reduce.matches?0:time/1000;
      const order=50-Math.round(distance*10);
      object.userData.back.renderOrder=order;
      object.renderOrder=order+.5;
    }
    display.dataset.position=cursor.toFixed(3);
    renderer.setRenderTarget(target);
    renderer.render(scene,view);
    renderer.setRenderTarget(null);
    renderer.render(screen,screenCam);
  }

  const ray=new Raycaster();
  const pointer=new Vector2();
  function hit(event){
    const bounds=canvas.getBoundingClientRect();
    pointer.set((event.clientX-bounds.left)/bounds.width*2-1,1-(event.clientY-bounds.top)/bounds.height*2);
    ray.setFromCamera(pointer,view);
    return ray.intersectObjects(group,false)[0]?.object.userData.index;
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
