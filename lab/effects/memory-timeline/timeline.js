import { makeGallery } from "./scene.js";

const memories = [
  { id:"home", year:"2016", name:"午后空屋", toy:"琥珀瓷釉", pod:"琥珀光谱" },
  { id:"friends", year:"2018", name:"散席之前", toy:"胭脂玻璃", pod:"紫罗兰光谱" },
  { id:"rain", year:"2020", name:"车窗雨夜", toy:"雾蓝玻璃", pod:"青蓝光谱" },
  { id:"snow", year:"2022", name:"原站雪线", toy:"青瓷晶体", pod:"冰蓝光谱" },
  { id:"shore", year:"2025", name:"雾里堤岸", toy:"海盐玻璃", pod:"碧绿光谱" },
].map(memory=>({
  ...memory,
  art: new URL("./art/"+memory.id+".webp",document.baseURI).href,
  image: new URL(memory.id==="snow" ? "../memory-materials/snow.jpg" :
    "../memory-materials/photos/"+memory.id+".webp",document.baseURI).href,
}));

const params = new URLSearchParams(location.search);
let style = params.get("style")==="cyber" ? "cyber" : "cartoon";
const deepLink = memories.findIndex(memory=>memory.id===params.get("memory"));
let active = deepLink < 0 ? 2 : deepLink;
const year = document.querySelector("#year");
const title = document.querySelector("#title");
const container = document.querySelector("#container");
const display = document.querySelector("#display");
const canvas = document.querySelector("#gallery");
const fallback = document.querySelector("#fallback");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const choices = [...document.querySelectorAll("[data-theme]")];
const timeline = document.querySelector("#timeline");
const moments = memories.map(({year,name},index)=>{
  const item=document.createElement("li");
  const button=document.createElement("button");
  button.type="button";
  const time=document.createElement("time");
  time.dateTime=time.textContent=year;
  const label=document.createElement("span");
  label.className="event";
  label.textContent=name;
  button.append(time,label);
  button.addEventListener("click",()=>select(index));
  item.append(button);
  timeline.append(item);
  return button;
});

let updateGallery;
try {
  updateGallery=makeGallery(canvas,memories,select);
  display.dataset.renderer="webgl";
} catch {
  canvas.hidden=true;
  fallback.hidden=false;
  document.querySelector("#fallback-note").hidden=false;
  display.dataset.renderer="photo";
}

function update() {
  const memory=memories[active];
  document.body.dataset.style=style;
  display.dataset.memory=memory.id;
  year.textContent=memory.year;
  title.textContent=memory.name;
  container.textContent=style==="cyber" ? memory.pod : memory.toy;
  previous.disabled=active===0;
  next.disabled=active===memories.length-1;
  for (const choice of choices) choice.setAttribute("aria-pressed",String(choice.dataset.theme===style));
  for (const [i,button] of moments.entries()) {
    if(i===active) button.setAttribute("aria-current","date");
    else button.removeAttribute("aria-current");
  }
  if(updateGallery) updateGallery(style,active);
  else {
    fallback.src=style==="cartoon"?memory.art:memory.image;
    fallback.alt=memory.name;
  }
}

function syncUrl() {
  const url=new URL(location.href);
  url.searchParams.set("style",style);
  url.searchParams.set("memory",memories[active].id);
  history.replaceState(null,"",url);
}

function select(index) {
  if(index<0 || index>=memories.length || index===active) return;
  active=index;
  syncUrl();
  update();
}

for (const choice of choices) choice.addEventListener("click",()=>{
  style=choice.dataset.theme;
  syncUrl();
  update();
});
previous.addEventListener("click",()=>select(active-1));
next.addEventListener("click",()=>select(active+1));
timeline.addEventListener("keydown",event=>{
  const step={ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:memories.length-1}[event.key];
  if (step===undefined) return;
  event.preventDefault();
  select(step);
  moments[active].focus();
});

update();
