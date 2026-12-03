import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { handleApi } from "../server/api.mjs";
import { memoryStore } from "../server/share.mjs";

const { values } = parseArgs({
  options: { port: { type: "string", default: "4173" }, host: { type: "string", default: "127.0.0.1" } },
});
const site = fileURLToPath(new URL("../site", import.meta.url));
const lab = fileURLToPath(new URL("../lab/dist", import.meta.url));
const shares = memoryStore();
const mime = {
  ".css": "text/css; charset=utf-8", ".gif": "image/gif", ".gz": "application/gzip",
  ".html": "text/html; charset=utf-8", ".jpeg": "image/jpeg", ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".mjs": "text/javascript; charset=utf-8",
  ".mp3": "audio/mpeg", ".otf": "font/otf", ".png": "image/png", ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8", ".wasm": "application/wasm", ".webp": "image/webp",
  ".woff": "font/woff", ".woff2": "font/woff2", ".xml": "application/xml",
};

async function locate(root, pathname) {
  const file = resolve(root, "." + pathname);
  if (file !== root && !file.startsWith(root + sep)) return null;
  if (pathname === "/_headers" || pathname === "/_routes.json") return null;
  const choices = [file, file + ".html", resolve(file, "index.html")];
  for (const candidate of choices) {
    const info = await stat(candidate).catch(error => {
      if (error.code !== "ENOENT" && error.code !== "ENOTDIR") throw error;
    });
    if (info?.isFile()) return { candidate, size: info.size };
  }
  if (root === site && !extname(pathname) && !pathname.startsWith("/assets/")) {
    return locate(root, "/");
  }
  return null;
}

function serveRange(header, size) {
  if (!header || !header.startsWith("bytes=")) return undefined;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2])) return undefined;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return start <= end && start < size ? { start, end } : null;
}

const server = createServer(async (request, response) => {
  try {
    const method = request.method;
    const url = new URL(request.url, `http://${request.headers.host}`);
    if (url.pathname.startsWith("/api/")) {
      const body = ["GET", "HEAD"].includes(method) ? undefined : Readable.toWeb(request);
      const result = await handleApi(new Request(url, {
        method, headers: request.headers, body, ...(body && { duplex: "half" }),
      }), process.env, shares);
      response.writeHead(result.status, Object.fromEntries(result.headers));
      if (result.body) Readable.fromWeb(result.body).pipe(response);
      else response.end();
      return;
    }

    const pathname = decodeURIComponent(url.pathname);
    const inLab = pathname === "/__lab" || pathname.startsWith("/__lab/");
    const relative = inLab ? pathname.slice(6) || "/" : pathname;
    const file = await locate(inLab ? lab : site, relative);
    if (!file) {
      response.writeHead(404).end("未找到文件");
      return;
    }

    const { candidate, size } = file;
    const range = serveRange(request.headers.range, size);
    const headers = {
      "Content-Type": mime[extname(candidate)] || "application/octet-stream",
      "Cache-Control": "no-store",
      "Accept-Ranges": "bytes",
      "Content-Length": size,
    };
    if (range === null) {
      response.writeHead(416, { "Content-Range": `bytes */${size}` }).end();
      return;
    }
    if (range) {
      headers["Content-Range"] = `bytes ${range.start}-${range.end}/${size}`;
      headers["Content-Length"] = range.end - range.start + 1;
    }
    response.writeHead(range ? 206 : 200, headers);
    if (method === "HEAD") response.end();
    else createReadStream(candidate, range).pipe(response);
  } catch (error) {
    const status = error instanceof URIError ? 400 : 500;
    if (!response.headersSent) response.writeHead(status);
    response.end(status === 400 ? "地址编码无效" : "请求处理失败");
  }
});
server.listen(Number(values.port), values.host, () => {
  console.log(`原站镜像 http://${values.host}:${values.port}/`);
  console.log(`效果实验 http://${values.host}:${values.port}/__lab/`);
});
