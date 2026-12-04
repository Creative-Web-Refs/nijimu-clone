import {
  AmbientLight, BackSide, CanvasTexture, CylinderGeometry, DirectionalLight, FrontSide, GridHelper,
  Group, LatheGeometry, MathUtils, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial,
  OrthographicCamera, PlaneGeometry, Raycaster, Scene, SphereGeometry, SRGBColorSpace, TextureLoader,
  Vector2, WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const toyProfiles = [
  [[.69,-.93],[.87,-.87],[.96,-.67],[1,-.18],[.94,.59],[.84,.81],[.68,.86]],
  [[.70,-.93],[.83,-.86],[.88,-.66],[.88,.49],[.82,.69],[.65,.75]],
  [[.62,-.93],[.87,-.80],[1.04,-.45],[1.05,.12],[.96,.58],[.69,.78]],
  [[.72,-.93],[.83,-.83],[.91,-.54],[.93,.39],[.85,.7],[.72,.81]],
  [[.61,-.93],[.75,-.87],[.88,-.61],[.96,.16],[.99,.55],[.87,.81],[.69,.89]],
];
const pastel = [0xe88e67, 0x8a93ed, 0xe58ca5, 0x6ebca2, 0xe9b24e];
const neon = [0xffa483, 0x8fa2ff, 0xf3a0fa, 0x98ffdc, 0xffe3a0];
const box = (w,h,d,r=.08) => new RoundedBoxGeometry(w,h,d,3,r);
const matte = color => new MeshStandardMaterial({ color, roughness: .32 });
const light = color => new MeshBasicMaterial({ color });
const glass = (color, side, opacity) => new MeshPhysicalMaterial({
  color, side, transparent: true, opacity, depthWrite: false,
  roughness: .18, clearcoat: .9, clearcoatRoughness: .14,
});

function part(parent, geometry, material, x=0, y=0, z=0) {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x,y,z);
  parent.add(mesh);
  return mesh;
}

function photoCard(parent, texture, cyber) {
  const card = new Group();
  card.position.set(0,-.08,.23);
  card.rotation.z = cyber ? 0 : -.055;
  parent.add(card);
  part(card, box(1.57,1.10,.064,.044), matte(cyber ? 0x1e253e : 0xfff4dc));
  part(card, new PlaneGeometry(1.45,.94), new MeshBasicMaterial({ map: texture, color: 0xffffff }),0,.025,.034);
}

function toy(index, texture) {
  const group = new Group();
  const plastic = matte(pastel[index]);
  const cream = matte(0xffefd2);
  const shell = new LatheGeometry(toyProfiles[index].map(([r,y])=>new Vector2(r,y)),48);
  part(group,shell,glass(pastel[index],BackSide,.6));
  const front = part(group,shell,glass(0xfff7ee,FrontSide,.16));
  front.renderOrder = 3;

  const top = toyProfiles[index].at(-1)[1];
  const neck = toyProfiles[index].at(-1)[0];
  part(group,new CylinderGeometry(neck+.09,neck+.12,.20,48),plastic,0,top+.09);
  part(group,new CylinderGeometry(neck+.02,neck+.08,.075,48),cream,0,top+.213);
  part(group,new SphereGeometry(.20,24,12),plastic,0,top+.31).scale.set(1.45,.65,1);
  part(group,new CylinderGeometry(.80,.86,.19,48),plastic,0,-.93);
  part(group,new CylinderGeometry(.825,.83,.038,48),cream,0,-.84);

  for (const side of [-1,1]) {
    const shine = part(group,new SphereGeometry(1,16,12),glass(0xffffff,FrontSide,.54),side*.78,.14,.55);
    shine.scale.set(.033,.31,.018);
    shine.rotation.z = side*.19;
    shine.renderOrder=4;
  }
  photoCard(group,texture,false);
  return group;
}

function cyberPod(index, texture) {
  const group = new Group();
  const width = [1.91,1.95,1.99,1.87,1.88][index];
  const height = [2.13,2.36,2.23,2.46,2.15][index];
  const base = -.99;
  const top = base + height;
  const mid = (base + top)/2;
  const frame = new MeshStandardMaterial({color: 0x425176,metalness:.46,roughness:.37});
  const accent = light(neon[index]);
  const border = box(width,height,1.1,.18);
  part(group,border,glass(0x4a588e,BackSide,.76),0,mid);
  const front = part(group,border,glass(0x939fe7,FrontSide,.16),0,mid);
  front.renderOrder=3;
  for (const level of [base,top]) {
    part(group,box(width+.13,.215,1.17,.08),frame,0,level);
    part(group,box(width*.80,.032,.037,.012),accent,0,level,.595);
  }
  for (const side of [-1,1]) {
    part(group,box(.13,height-.17,.23,.05),frame,side*(width-.12)/2,mid,.49);
    part(group,box(.030,height*.54,.04,.012),accent,side*(width-.12)/2,mid,.618);
    for (let i=0;i<3;i++) {
      part(group,box(.081,.024,.025,.009),accent,side*(width/2-i*.12-.14),top-.25,.568);
    }
  }
  part(group,box(.59,.12,.075,.04),frame,0,base+.28,.52);
  part(group,box(.19,.024,.021,.009),accent,0,base+.28,.572);
  photoCard(group,texture,true);
  return group;
}

function shadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(32,32,1,32,32,32);
  gradient.addColorStop(0,"#fff");
  gradient.addColorStop(.55,"rgba(255,255,255,.36)");
  gradient.addColorStop(1,"rgba(255,255,255,0)");
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,64,64);
  return new CanvasTexture(canvas);
}

function loadPhotos(entries, display, invalidate) {
  const loader = new TextureLoader();
  let loaded = 0;
  return entries.map(entry => {
    const texture=loader.load(entry.image, loadedTexture => {
      const aspect = loadedTexture.image.width/loadedTexture.image.height;
      const target = 1.45/.94;
      loadedTexture.repeat.set(Math.min(1,target/aspect),Math.min(1,aspect/target));
      loadedTexture.offset.set((1-loadedTexture.repeat.x)/2,(1-loadedTexture.repeat.y)/2);
      display.dataset.textures=String(++loaded);
      invalidate();
    });
    texture.colorSpace=SRGBColorSpace;
    return texture;
  });
}

export function makeGallery(canvas, entries, onSelect, onStep) {
  const display = canvas.parentElement;
  const renderer = new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"low-power"});
  renderer.setClearColor(0x000000,0);
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
  const scene = new Scene();
  const camera = new OrthographicCamera(-6,6,2.2,-2.2,.1,50);
  camera.position.set(0,3.15,10.5);
  camera.lookAt(0,.08,0);
  const ambient = new AmbientLight(0xffffff,1.58);
  const key = new DirectionalLight(0xfff1db,2.22);
  key.position.set(-4,7,6);
  const rim = new DirectionalLight(0xffffff,2.1);
  rim.position.set(4,3,-5);
  scene.add(ambient,key,rim);

  let renderUntil=0;
  const invalidate = () => { renderUntil=performance.now()+650; };
  const textures=loadPhotos(entries,display,invalidate);
  const batches = {
    cartoon: entries.map((_,index)=>toy(index,textures[index])),
    cyber: entries.map((_,index)=>cyberPod(index,textures[index])),
  };
  const shade = shadowTexture();
  const shadows = entries.map(() => {
    const mesh = part(scene,new PlaneGeometry(2.65,2.05),new MeshBasicMaterial({
      map:shade,color:0x653121,transparent:true,opacity:.31,depthWrite:false,
    }),0,-1.07,0);
    mesh.rotation.x=-Math.PI/2;
    return mesh;
  });
  const grid = new GridHelper(45,48,0x7890cf,0x4b4b87);
  grid.position.set(0,-1.08,-6);
  grid.material.transparent=true;
  grid.material.opacity=.28;
  scene.add(grid);

  let style;
  let focus = 0;
  let last = 0;
  let aim = 0;
  let mounted = [];
  const pointer = new Vector2();
  const ray = new Raycaster();
  let press;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const resize = () => {
    const {width,height} = display.getBoundingClientRect();
    const aspect = width / Math.max(height,1);
    const halfHeight = Math.max(1.89, Math.min(2.65, 6.42/aspect));
    camera.left=-halfHeight*aspect;
    camera.right=halfHeight*aspect;
    camera.top=halfHeight;
    camera.bottom=-halfHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);
    invalidate();
  };
  new ResizeObserver(resize).observe(display);
  resize();

  function update(theme,index) {
    focus=index;
    invalidate();
    if (style===theme) return;
    style=theme;
    scene.remove(...mounted);
    mounted=batches[style];
    for (const [i,object] of mounted.entries()) {
      object.userData.index=i;
      object.position.set((i-focus)*2.31,0,-Math.abs(i-focus)*.47);
      scene.add(object);
    }
    const isCyber=style==="cyber";
    grid.visible=isCyber;
    ambient.color.set(isCyber ? 0xc9c7ff : 0xffffff);
    key.color.set(isCyber ? 0xa5ceff : 0xfff1db);
    rim.color.set(isCyber ? 0xf89ce9 : 0xffffff);
    for (const shadow of shadows) {
      shadow.material.color.set(isCyber ? 0x0b102d : 0x704428);
    }
  }

  function render(time) {
    const dt=Math.min((time-last)/1000,.06);
    last=time;
    if (document.hidden || time>renderUntil) return;
    for (const [i,object] of mounted.entries()) {
      const span=i-focus;
      const distance=Math.abs(span);
      const settle=(from,to)=>reduce.matches ? to : MathUtils.damp(from,to,9,dt);
      object.position.x=settle(object.position.x,span*2.31);
      object.position.z=settle(object.position.z,-distance*.48);
      const scale=settle(object.scale.x,1.08-Math.min(distance,3)*.127);
      object.scale.setScalar(scale);
      object.position.y=-1.06+1.06*scale;
      object.rotation.y=settle(object.rotation.y,span===0 ? (reduce.matches ? 0 : aim*.19) : -Math.sign(span)*.19);
      shadows[i].position.x=object.position.x;
      shadows[i].position.z=object.position.z;
      shadows[i].scale.setScalar(scale);
    }
    renderer.render(scene,camera);
  }
  function hit(event) {
    const bounds=canvas.getBoundingClientRect();
    pointer.set((event.clientX-bounds.left)/bounds.width*2-1,-(event.clientY-bounds.top)/bounds.height*2+1);
    ray.setFromCamera(pointer,camera);
    const part = ray.intersectObjects(mounted,true)[0]?.object;
    let group=part;
    while(group && group.userData.index===undefined) group=group.parent;
    return group?.userData.index;
  }
  canvas.addEventListener("pointerdown",event => {
    press={x:event.clientX,y:event.clientY,id:event.pointerId};
  });
  canvas.addEventListener("pointermove",event => {
    const {left,width}=canvas.getBoundingClientRect();
    aim=(event.clientX-left)/width*2-1;
    invalidate();
  });
  canvas.addEventListener("pointerleave",()=>{ aim=0; press=null; invalidate(); });
  canvas.addEventListener("pointercancel",()=>{ press=null; });
  canvas.addEventListener("pointerup",event=>{
    if (!press || event.pointerId!==press.id) return;
    const dx=event.clientX-press.x;
    const dy=event.clientY-press.y;
    press=null;
    if (Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)) onStep(-Math.sign(dx));
    else if (Math.hypot(dx,dy)<10) {
      const index=hit(event);
      if(index!==undefined) onSelect(index);
    }
  });
  reduce.addEventListener("change",invalidate);
  document.addEventListener("visibilitychange",invalidate);
  renderer.setAnimationLoop(render);
  return update;
}
