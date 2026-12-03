import { connectPlate, makePlate } from "./renderer.js";

const plates = document.querySelector("#plates");
const progress = document.querySelector("#progress");
const readout = document.querySelector("#readout");
const replay = document.querySelector("#replay");
const compare = document.querySelector("#compare");
const original = document.querySelector("#original");
const originalPlate = document.querySelector("#original-plate");
const originalPhoto = document.querySelector("#original-photo");
const photoNote = document.querySelector("#photo-note");
const hint = document.querySelector("#hint");
const status = document.querySelector("#status");
const options = [...document.querySelectorAll('[name="material"]')];
const photos = [...document.querySelectorAll('[name="photo"]')];
const figures = [...plates.querySelectorAll("figure[data-material]")];
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const instructions = {
  silver: "移动光斑，观察画面的显影。",
  depth: "划过画面，看波纹如何推开等深线。",
  paper: "左右移动侧光，看压痕的亮边与暗边换位。",
};

const params = new URL(location.href).searchParams;
const initialMaterial = params.get("material");
const initialPhoto = params.get("photo");
let selected = options.some(option => option.value === initialMaterial) ? initialMaterial : "silver";
let photo = photos.find(option => option.value === initialPhoto) ?? photos.find(option => option.checked);
let isComparing = params.get("view") === "compare";
let showOriginal = params.get("view") === "photo";
let playingSince = null;
let scheduled = 0;
let renderers = {};
let loadSequence = 0;
const center = { x: .48, y: .5 };
let point = center;

function updateView() {
  plates.classList.toggle("is-comparing", isComparing && !showOriginal);
  plates.dataset.selected = selected;
  plates.dataset.photo = photo.value;
  for (const figure of figures) {
    figure.hidden = showOriginal || (!isComparing && figure.dataset.material !== selected);
  }
  originalPlate.hidden = !showOriginal;
  options.find(option => option.value === selected).checked = true;
  photo.checked = true;
  compare.setAttribute("aria-pressed", String(isComparing && !showOriginal));
  compare.textContent = isComparing && !showOriginal ? "回到单幅" : "并排对照";
  original.setAttribute("aria-pressed", String(showOriginal));
  original.textContent = showOriginal ? "回到材质" : "看原片";
  photoNote.textContent = photo.parentElement.dataset.note;
  hint.textContent = showOriginal ? "" :
    (isComparing ? "拖动进度条，比较同一阶段的三种材料。" : instructions[selected]) + " 聚焦画面后可用方向键移动。";
  hint.hidden = showOriginal;
  const ready = Boolean(renderers[selected]);
  original.disabled = !ready;
  compare.disabled = !ready;
  progress.disabled = !ready || showOriginal;
  replay.disabled = !ready || showOriginal;
  queueFrame();
}

function frame(time) {
  scheduled = 0;
  if (playingSince !== null) {
    const elapsed = Math.min(1, (time - playingSince) / 3200);
    progress.value = String(Math.round(elapsed * 100));
    if (elapsed === 1) stopPlayback();
  }
  readout.value = progress.value + "%";
  const value = Number(progress.value) / 100;
  if (!showOriginal) {
    for (const material of isComparing ? Object.keys(renderers) : [selected]) {
      renderers[material]?.(value, point);
    }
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
  url.searchParams.set("photo", photo.value);
  if (showOriginal) url.searchParams.set("view", "photo");
  else if (isComparing) url.searchParams.set("view", "compare");
  else url.searchParams.delete("view");
  history.replaceState(null, "", url);
}

for (const option of options) {
  option.addEventListener("change", () => {
    selected = option.value;
    isComparing = false;
    showOriginal = false;
    point = center;
    syncUrl();
    updateView();
  });
}

for (const option of photos) {
  option.addEventListener("change", () => {
    photo = option;
    point = center;
    syncUrl();
    loadPhoto();
  });
}

compare.addEventListener("click", () => {
  isComparing = showOriginal || !isComparing;
  showOriginal = false;
  point = center;
  syncUrl();
  updateView();
});

original.addEventListener("click", () => {
  showOriginal = !showOriginal;
  stopPlayback();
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

async function loadPhoto() {
  const sequence = ++loadSequence;
  const photoLabel = photo.parentElement;
  const image = photoLabel.querySelector("img");
  stopPlayback();
  renderers = {};
  status.hidden = true;
  delete plates.dataset.error;
  plates.setAttribute("aria-busy", "true");
  originalPhoto.alt = photoLabel.dataset.alt;
  originalPhoto.src = image.src;
  updateView();
  try {
    await image.decode();
    if (sequence !== loadSequence) return;
    const { width, height } = figures[0].querySelector("canvas");
    const plate = makePlate(image, width, height);
    renderers = Object.fromEntries(figures.map((figure) => {
      const material = figure.dataset.material;
      const canvas = figure.querySelector("canvas");
      canvas.setAttribute("aria-label", photoLabel.dataset.alt + " · " + figure.querySelector("figcaption").textContent);
      return [material, connectPlate(canvas, plate, material)];
    }));
    plates.setAttribute("aria-busy", "false");
    updateView();
  } catch {
    if (sequence !== loadSequence) return;
    plates.setAttribute("aria-busy", "false");
    plates.dataset.error = "photo";
    status.hidden = false;
    status.textContent = "照片加载失败，请切换到另一张照片。";
  }
}

loadPhoto();
