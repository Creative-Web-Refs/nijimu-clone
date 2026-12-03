#!/usr/bin/env node
if (process.argv.includes("--help")) {
  console.log("npm run dev -- [--port 4173] [--host 127.0.0.1]");
} else {
  await import("./build-lab.mjs");
  await import("./preview.mjs");
}
