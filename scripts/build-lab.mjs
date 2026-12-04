import { build } from "esbuild";
import { copyFile, cp, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const lab = fileURLToPath(new URL("../lab", import.meta.url));
const output = path.join(lab, "dist");
const entry = path.join(lab, "effects", "watercolor");
const fixture = path.join(output, "effects", "watercolor");
await rm(output, { recursive: true, force: true });
await mkdir(fixture, { recursive: true });
await mkdir(path.join(output, "replay"), { recursive: true });
const timeline = path.join(lab, "effects", "memory-timeline");
const timelineOutput = path.join(output, "effects", "memory-timeline");
await mkdir(timelineOutput, { recursive: true });
await Promise.all([
  cp(path.join(timeline, "art"), path.join(timelineOutput, "art"), { recursive: true }),
  ...["index.html", "timeline.css"].map(file => copyFile(path.join(timeline, file), path.join(timelineOutput, file))),
  build({
    entryPoints: [path.join(timeline, "timeline.js")],
    outfile: path.join(timelineOutput, "timeline-generated.js"),
    bundle: true,
    format: "esm",
    minify: true,
  }),
  cp(path.join(lab, "effects", "memory-materials"), path.join(output, "effects", "memory-materials"), { recursive: true }),
  copyFile(path.join(lab, "index.html"), path.join(output, "index.html")),
  copyFile(path.join(lab, "replay", "watercolor.html"), path.join(output, "replay", "watercolor.html")),
  ...["index.html", "field.css"].map(file => copyFile(path.join(entry, file), path.join(fixture, file))),
  build({
    entryPoints: [path.join(entry, "field.tsx")],
    outfile: path.join(fixture, "field-generated.js"),
    bundle: true,
    format: "esm",
    jsx: "automatic",
    minify: true,
    define: { "process.env.NODE_ENV": '"production"' },
  }),
]);
