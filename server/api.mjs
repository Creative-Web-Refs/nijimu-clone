import { assessmentResponse, MAX_BODY_BYTES } from "./assessment-http.mjs";
import { polishTranscript } from "./polish.mjs";
import { transcribeAudio } from "./transcribe.mjs";
import { createShare, imageHeaders, readShare, SHARE_MAX_BYTES } from "./share.mjs";

const json = (body, status) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

async function readBytes(request, limit) {
  if (Number(request.headers.get("Content-Length")) > limit) return null;
  const reader = request.body?.getReader();
  if (!reader) return new Uint8Array();

  const parts = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    parts.push(value);
  }

  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const part of parts) {
    bytes.set(part, offset);
    offset += part.byteLength;
  }
  return bytes;
}

export async function handleApi(request, env, shareStore) {
  const url = new URL(request.url);
  const name = url.pathname.slice("/api/".length);
  const limits = {
    "assess-memory": MAX_BODY_BYTES,
    polish: MAX_BODY_BYTES,
    transcribe: 4 * 1024 * 1024,
    share: SHARE_MAX_BYTES,
  };

  if (!Object.hasOwn(limits, name)) return json({ error: "Not found." }, 404);

  if (name === "share" && request.method === "GET") {
    const result = await readShare(shareStore, url.searchParams.get("id"));
    return result.image
      ? new Response(result.image.bytes, { headers: imageHeaders(result.image, result.expiresAt) })
      : json(result.body, result.status);
  }

  if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);

  let bytes;
  try {
    bytes = await readBytes(request, limits[name]);
  } catch {
    return json({ error: "Request interrupted." }, 400);
  }
  if (bytes === null) return json({ error: "Request is too large." }, 413);

  const type = request.headers.get("Content-Type");
  let result;
  switch (name) {
    case "share":
      result = await createShare(shareStore, bytes, type);
      break;
    case "transcribe":
      result = await transcribeAudio(bytes, type, env.OPENAI_API_KEY, env.TRANSCRIBE_MODEL || undefined);
      break;
    case "assess-memory":
      result = await assessmentResponse(new TextDecoder().decode(bytes), {
        apiKey: env.OPENAI_API_KEY,
        model: env.ASSESS_MODEL || undefined,
      });
      break;
    case "polish": {
      let transcript;
      try {
        transcript = String(JSON.parse(new TextDecoder().decode(bytes))?.transcript ?? "");
      } catch {
        return json({ error: "Invalid JSON body" }, 400);
      }
      result = await polishTranscript(transcript, env.ANTHROPIC_API_KEY, env.POLISH_MODEL || undefined);
      break;
    }
  }
  return json(result.body, result.status);
}
