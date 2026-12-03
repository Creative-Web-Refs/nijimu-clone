import { connectPlate, makePlate } from "./renderer.js";

const plates = document.querySelector("#plates");
const progress = document.querySelector("#progress");
const readout = document.querySelector("#readout");
const replay = document.querySelector("#replay");
const compare = document.querySelector("#compare");
const hint = document.querySelector("#hint");
const status = document.querySelector("#status");
const options = [...document.querySelectorAll('[name="material"]')];
const figures = [...plates.querySelectorAll("figure")];
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const instructions = {
  silver: "移动光斑，看雪地与人物的边缘如何显影。",
  depth: "划过画面，看等深线被波纹局部推开。",
  paper: "左右移动侧光，看压痕的亮边与暗边换位。",
};

let selected = "silver";
let isComparing = false;
let playingSince = null;
let scheduled = 0;
let renderers = {};
const center = { x: .48, y: .5 };
let point = center;

function updateView() {
  plates.classList.toggle("is-comparing", isComparing);
  plates.dataset.selected = selected;
  for (const figure of figures) {
    figure.hidden = !isComparing && figure.dataset.material !== selected;
  }
  options.find((option) => option.value === selected).checked = true;
  compare.setAttribute("aria-pressed", String(isComparing));
  compare.textContent = isComparing ? "回到单幅" : "并排对照";
  hint.textContent = (isComparing ? "拖动进度条，比较同一阶段的三种材料。" : instructions[selected]) + " 聚焦画面后可用方向键移动。";
  queueFrame();
}

function frame(time) {
  scheduled = 0;
  if (playingSince !== null) {
    const elapsed = Math.min(1, (time - playingSince) / 3200);
    progress.value = String(Math.round(elapsed * 100));
    if (elapsed === 1) {
      playingSince = null;
      replay.textContent = "从头播放";
    }
  }
  readout.value = progress.value + "%";
  const value = Number(progress.value) / 100;
  for (const material of isComparing ? Object.keys(renderers) : [selected]) {
    renderers[material]?.(value, point);
  }
  if (playingSince !== null) queueFrame();
}

function queueFrame() {
  if (!scheduled) scheduled = requestAnimationFrame(frame);
}

function stopPlayback() {
  playingSince = null;
  replay.textContent = "从头播放";
}

function syncUrl() {
  const url = new URL(location.href);
  url.searchParams.set("material", selected);
  if (isComparing) url.searchParams.set("view", "compare");
  else url.searchParams.delete("view");
  history.replaceState(null, "", url);
}

for (const option of options) {
  option.addEventListener("change", () => {
    selected = option.value;
    isComparing = false;
    point = center;
    syncUrl();
    updateView();
  });
}

compare.addEventListener("click", () => {
  isComparing = !isComparing;
  point = center;
  syncUrl();
  updateView();
});

replay.addEventListener("click", () => {
  if (playingSince !== null) {
    stopPlayback();
  } else if (motion.matches) {
    progress.value = progress.value === "100" ? "0" : "100";
  } else {
    playingSince = performance.now();
    replay.textContent = "暂停";
  }
  queueFrame();
});

motion.addEventListener("change", () => {
  if (motion.matches) stopPlayback();
});
progress.addEventListener("input", () => {
  stopPlayback();
  queueFrame();
});

for (const figure of figures) {
  const canvas = figure.querySelector("canvas");
  function aim(x, y) {
    point = {
      x: Math.max(0, Math.min(1, x)),
      y: Math.max(0, Math.min(1, y)),
    };
    queueFrame();
  }
  function aimPointer(event) {
    const rect = canvas.getBoundingClientRect();
    aim((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  }
  canvas.addEventListener("pointermove", aimPointer);
  canvas.addEventListener("pointerdown", aimPointer);
  canvas.addEventListener("keydown", event => {
    if (!event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const step = .07;
    aim(
      point.x + (event.key === "ArrowRight" ? step : event.key === "ArrowLeft" ? -step : 0),
      point.y + (event.key === "ArrowDown" ? step : event.key === "ArrowUp" ? -step : 0),
    );
  });
}

async function start() {
  const params = new URL(location.href).searchParams;
  const initial = params.get("material");
  isComparing = params.get("view") === "compare";
  if (options.some((option) => option.value === initial)) selected = initial;
  try {
    const image = new Image();
    image.src = new URL("./snow.jpg", import.meta.url);
    await image.decode();
    const { width, height } = figures[0].querySelector("canvas");
    const plate = makePlate(image, width, height);
    renderers = Object.fromEntries(figures.map((figure) => [
      figure.dataset.material,
      connectPlate(figure.querySelector("canvas"), plate, figure.dataset.material),
    ]));
    for (const control of [progress, replay, compare]) control.disabled = false;
    plates.setAttribute("aria-busy", "false");
    updateView();
  } catch {
    plates.setAttribute("aria-busy", "false");
    status.hidden = false;
    status.textContent = "材质实验加载失败，请重新加载页面。";
  }
}

start();
