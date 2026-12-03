import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { DialRoot, useDialKit } from "dialkit";
import "dialkit/styles.css";
import { WatercolorField } from "./original/components/WatercolorField";
import { LANDING_LOOK_DEFAULT, landingFilterCss, landingPaperCss, landingVignetteCss } from "./original/lib/landingLook";
import { washToneHex } from "./original/lib/washColors";
import { WASH_TUNE_DEFAULT, type WashTune } from "./original/lib/washTune";

// 固定布点便于比较渲染参数。颜料色和明暗差取自上游的色板。
const samples = [
  { x: 26, y: 29, size: 365, tone: 8, comp: .9, seed: 1.1, opacity: .78 },
  { x: 54, y: 23, size: 391, tone: 2, comp: .4, seed: 3.5, opacity: .70 },
  { x: 78, y: 45, size: 407, tone: 5, comp: .82, seed: 4.6, opacity: .73 },
  { x: 43, y: 56, size: 512, tone: 4, comp: .45, seed: 8.3, opacity: .80 },
  { x: 22, y: 76, size: 405, tone: 3, comp: .77, seed: 2.9, opacity: .71 },
  { x: 65, y: 80, size: 359, tone: 1, comp: .57, seed: 5.2, opacity: .64 },
];
const rgb = (hex: string): [number, number, number] => [1, 3, 5].map(index =>
  parseInt(hex.slice(index, index + 2), 16) / 255) as [number, number, number];

const blobs = samples.map(({ tone, seed, opacity, comp }) => {
  const { lit, deep } = washToneHex(tone);
  return { color: rgb(lit), deep: rgb(deep), seed, opacity, comp };
});

const presets: Record<string, Partial<WashTune>> = {
  "原版参数": {},
  "黑白墨迹": { saturation: 0, edgeDark: .31, grain: 2.8 },
  "潮水": { curl: 22, grip: .32, brushPx: 66, relaxS: 3.2 },
  "残影": { fieldOpacity: .59, softness: 2.2, gaps: .72, bloom: .73 },
};

function Field({ preset, revision }: { preset: string; revision: number }) {
  const initial = { ...WASH_TUNE_DEFAULT, ...presets[preset] };
  const dial = useDialKit("纸面水彩", {
    "饱和度": [initial.saturation, 0, 2.5, .01],
    "笔触宽度": [initial.brushPx, 8, 120, 1],
    "卷曲": [initial.curl, 0, 45, 1],
    "回流时间": [initial.relaxS, .2, 6, .1],
  });
  const containerRef = useRef<HTMLDivElement>(null);
  const blobEls = useRef<(HTMLDivElement | null)[]>([]);
  const [viewport, setViewport] = useState(() => ({ width: innerWidth, height: innerHeight }));
  const [ready, setReady] = useState<boolean | null>(null);
  useEffect(() => {
    const resize = () => setViewport({ width: innerWidth, height: innerHeight });
    addEventListener("resize", resize);
    return () => removeEventListener("resize", resize);
  }, []);

  const tune = {
    ...initial,
    saturation: dial["饱和度"],
    brushPx: dial["笔触宽度"],
    curl: dial["卷曲"],
    relaxS: dial["回流时间"],
  };
  const look = LANDING_LOOK_DEFAULT;
  const scale = viewport.width <= 480 ? .62 : viewport.width <= 768 ? .6 : viewport.width <= 1024 ? .7 : 1;
  const resolution = Math.min(tune.sharpness * devicePixelRatio,
    Math.sqrt((viewport.width <= 768 ? 3e6 : 7.5e6) / (viewport.width * viewport.height)));
  return <div className="stage" data-field-ready={ready ?? undefined}
    style={{ background: landingPaperCss(look.paper), filter: landingFilterCss(look.filter) }}>
    <div ref={containerRef} className="stage" style={{ opacity: tune.fieldOpacity }}>
      {samples.map(({ x, y, size, tone }, index) => <div key={index}
        className="wash" ref={element => { blobEls.current[index] = element; }}
        style={{ left: `${x}%`, top: `${y}%`, width: size * scale, height: size * scale,
          background: ready === false ? `radial-gradient(${washToneHex(tone).lit}, transparent 72%)` : "transparent" }} />)}
      <WatercolorField key={revision} {...viewport} blobs={blobs} blobEls={blobEls}
        containerRef={containerRef} tune={tune} resolution={resolution} onReady={setReady} />
    </div>
    <div className="vignette" style={{ background: landingVignetteCss(look.vignette) }} />
    {ready === false && <p className="help" role="status">这个浏览器无法启动水彩渲染。</p>}
  </div>;
}

function App() {
  const [preset, setPreset] = useState("原版参数");
  const [revision, setRevision] = useState(0);
  return <>
    <Field key={preset} preset={preset} revision={revision} />
    <div className="controls">
      <h1>水彩流体</h1>
      <label>预设 <select value={preset} onChange={event => setPreset(event.target.value)}>
        {Object.keys(presets).map(name => <option key={name}>{name}</option>)}
      </select></label>
      <button onClick={() => setRevision(value => value + 1)}>重播晕染</button>
      <a href="../../replay/watercolor.html">原版回放</a>
      <a href="../../">实验目录</a>
    </div>
    <DialRoot productionEnabled />
  </>;
}

createRoot(document.getElementById("root")!).render(<App />);
