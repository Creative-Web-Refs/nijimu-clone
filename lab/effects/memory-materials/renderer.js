const clamp = (x) => Math.max(0, Math.min(1, x));
const mix = (a, b, f) => a + (b - a) * f;

function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function noiseAt(i, salt) {
  const hash = Math.imul(i ^ salt, 0x45d9f3b);
  return ((Math.imul(hash ^ (hash >>> 16), 0x45d9f3b) >>> 0) / 4294967295) * 2 - 1;
}

function blur(values, width, height, radius) {
  const result = new Float32Array(values.length);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sum = 0;
      for (const dy of [-radius, 0, radius]) {
        for (const dx of [-radius, 0, radius]) {
          const sx = Math.min(width - 1, Math.max(0, x + dx));
          const sy = Math.min(height - 1, Math.max(0, y + dy));
          sum += values[sy * width + sx];
        }
      }
      result[y * width + x] = sum / 9;
    }
  }
  return result;
}

export function makePlate(image, width, height) {
  const plate = document.createElement("canvas");
  plate.width = width;
  plate.height = height;
  const ctx = plate.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("需要 Canvas 2D。");

  const crop = Math.min(image.naturalWidth, image.naturalHeight * width / height);
  const cropHeight = crop * height / width;
  const cropX = (image.naturalWidth - crop) / 2;
  const cropY = (image.naturalHeight - cropHeight) / 2;
  ctx.drawImage(image, cropX, cropY, crop, cropHeight, 0, 0, width, height);
  const { data } = ctx.getImageData(0, 0, width, height);
  const luminance = new Float32Array(width * height);
  for (let i = 0; i < luminance.length; i++) {
    luminance[i] = (data[i * 4] * .2126 + data[i * 4 + 1] * .7152 + data[i * 4 + 2] * .0722) / 255;
  }
  const near = blur(luminance, width, height, 2);
  const broad = blur(blur(near, width, height, 5), width, height, 15);
  const heightMap = near.map((v, i) => Math.pow(mix(broad[i], v, .64), .75));
  const map = {
    width, height, luminance, broad, heightMap,
    dx: new Float32Array(luminance.length),
    dy: new Float32Array(luminance.length),
    field: new Float32Array(luminance.length),
    grain: new Float32Array(luminance.length),
    edge: new Float32Array(luminance.length),
  };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const u = x / width;
      const v = y / height;
      map.dx[i] = heightMap[y * width + Math.min(x + 1, width - 1)] - heightMap[y * width + Math.max(x - 1, 0)];
      map.dy[i] = heightMap[Math.min(y + 1, height - 1) * width + x] - heightMap[Math.max(y - 1, 0) * width + x];
      map.field[i] = mix(broad[i], near[i], .4) * .69 +
        v * .48 + Math.sin(u * 7 + v * 3) * .075 + Math.sin(u * 16 - v * 11) * .016;
      map.grain[i] = noiseAt(i, 823);
      map.edge[i] = Math.min(u, 1 - u, v, 1 - v);
    }
  }
  return map;
}

function develop(output, map, progress, point) {
  const { width, height, luminance, grain, edge, broad } = map;
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i++) {
      const u = x / width;
      const v = y / height;
      const beam = Math.max(0, 1 - ((u - point.x) * 1.8) ** 2 - ((v - point.y) * 1.5) ** 2) ** 4;
      const time = smooth(.09 + broad[i] * .19, .84 + broad[i] * .14, progress + beam * .16);
      const emulsion = smooth(.13, .93, luminance[i] * .92 + beam * .085);
      const fog = (1 - time) * beam * 32;
      const vignette = Math.max(0, 1 - ((u - .5) ** 2 + (v - .52) ** 2) * .78);
      const rim = edge[i] > .038 && edge[i] < .041 ? 21 : 0;
      const tone = edge[i] > .041
        ? (12 + (emulsion * 220 + 6) * time) * vignette + fog + grain[i] * (5 + 11 * time)
        : 16 + rim + grain[i] * 4;
      output[i * 4] = tone + 3;
      output[i * 4 + 1] = tone + 2;
      output[i * 4 + 2] = tone;
    }
  }
}

function soundings(output, map, progress, point) {
  const { width, height, field, grain, edge, broad } = map;
  const count = 16;
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i++) {
      const u = x / width;
      const v = y / height;
      const distance = Math.hypot((u - point.x) * 1.3, v - point.y);
      const pressure = Math.max(0, 1 - distance * 2.7);
      const wake = pressure > 0 ? Math.sin(distance * 43 - progress * 10) * pressure ** 3 * .058 : 0;
      const standing = field[i] + wake;
      const band = standing * count;
      const gap = Math.abs(band - Math.round(band));
      const ridge = 1 - smooth(.02, .105, gap);
      const envelope = smooth(.01, .1, edge[i]);
      const reveal = smooth(v * .54, .41 + v * .58, progress + pressure * .15);
      const light = envelope * reveal * (ridge * (44 + broad[i] * 64 + pressure * 40) + 18 * broad[i]);
      const axis = x % 35 === 0 && y % 35 === 0 ? 12 : 0;
      const i4 = i * 4;
      output[i4] = 8 + light * .31 + grain[i] * 2 + axis * .5;
      output[i4 + 1] = 21 + light * .92 + grain[i] * 3 + axis;
      output[i4 + 2] = 29 + light + grain[i] * 4 + axis;
    }
  }
}

function impression(output, map, progress, point) {
  const { width, height, heightMap, dx, dy, grain, edge } = map;
  const bearing = (point.x - .5) * Math.PI * 1.6;
  const lightX = Math.cos(bearing + .65);
  const lightY = Math.sin(bearing + .65);
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i++) {
      const u = x / width;
      const v = y / height;
      const press = smooth(.01 + u * .45, .44 + u * .5, progress) * smooth(.095, .15, edge[i]);
      const shadow = (dx[i] * lightX + dy[i] * lightY) * 490 * press;
      const tooth = grain[i] * 8 + Math.sin(x * .8 + Math.sin(y * .16)) * 1.7;
      const imprint = (1 - heightMap[i]) * press;
      const falloff = (u - .26) * 10 + (v - point.y) ** 2 * 16;
      const frame = edge[i] > .076 && edge[i] < .079 ? 8 : 0;
      const base = 229 + shadow - falloff + tooth - frame;
      const i4 = i * 4;
      output[i4] = base + 6 - imprint * 20;
      output[i4 + 1] = base - imprint * 43;
      output[i4 + 2] = base - 18 - imprint * 53;
    }
  }
}

const materials = { silver: develop, depth: soundings, paper: impression };

export function connectPlate(canvas, map, material) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) throw new Error("需要 Canvas 2D。");
  const image = ctx.createImageData(map.width, map.height);
  image.data.fill(255);
  return (progress, point) => {
    materials[material](image.data, map, progress, point);
    ctx.putImageData(image, 0, 0);
  };
}
