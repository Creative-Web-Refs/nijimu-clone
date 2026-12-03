/** How long a shared card can be opened. */
export const SHARE_TTL_MS = 24 * 60 * 60 * 1000;
/** Vercel functions take bodies up to 4.5 MB; the browser sends a JPEG well under this. */
export const SHARE_MAX_BYTES = 4 * 1024 * 1024;
const TYPES = { "image/jpeg": "jpg", "image/webp": "webp", "image/png": "png" };
const PREFIX = "keep/";
/** 16 random bytes, base64url: 22 characters, not guessable. */
const ID = /^[A-Za-z0-9_-]{22}$/;

export const newShareId = () => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))))
  .replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
export const isShareId = (id) => typeof id === "string" && ID.test(id);

/**
 * @typedef {{ bytes: Uint8Array | ReadableStream<Uint8Array>, contentType: string, uploadedAt: Date }} StoredImage
 * @typedef {{
 *   put(id: string, bytes: Uint8Array, contentType: string): Promise<void>,
 *   get(id: string): Promise<StoredImage | null>,
 *   sweep(now: number): Promise<number>,
 * }} ShareStore
 */

/** 图卡只经由同源 API 读取，KV 在一天后自动清除。 */
export function kvStore(namespace) {
  return {
    async put(id, bytes, contentType) {
      await namespace.put(PREFIX + id, bytes, {
        expirationTtl: SHARE_TTL_MS / 1000,
        metadata: { contentType, uploadedAt: Date.now() },
      });
    },
    async get(id) {
      const { value, metadata } = await namespace.getWithMetadata(PREFIX + id, "arrayBuffer");
      return value && metadata && {
        bytes: new Uint8Array(value),
        contentType: metadata.contentType,
        uploadedAt: new Date(metadata.uploadedAt),
      };
    },
    async sweep() { return 0; },
  };
}

/**
 * A store in memory, for the dev server when no Blob token is set: lost on restart.
 * @returns {ShareStore}
 */
export function memoryStore() {
  /** @type {Map<string, StoredImage>} */
  const kept = new Map();
  return {
    async put(id, bytes, contentType) { kept.set(id, { bytes, contentType, uploadedAt: new Date() }); },
    async get(id) { return kept.get(id) ?? null; },
    async sweep(now) {
      let gone = 0;
      for (const [id, image] of kept) if (now - image.uploadedAt.getTime() > SHARE_TTL_MS) { kept.delete(id); gone++; }
      return gone;
    },
  };
}

/**
 * POST /api/share: keep the card, answer with its id and when it stops being kept.
 * @param {ShareStore | null} store
 * @param {Uint8Array} bytes
 * @param {string | null | undefined} contentType
 */
export async function createShare(store, bytes, contentType) {
  if (!store) return { status: 503, body: { error: "Saving to a phone isn’t set up here." } };
  const type = String(contentType ?? "").split(";")[0].trim().toLowerCase();
  if (!Object.hasOwn(TYPES, type)) return { status: 415, body: { error: "Only an image can be kept." } };
  if (!bytes?.length) return { status: 400, body: { error: "The image was empty." } };
  if (bytes.length > SHARE_MAX_BYTES) return { status: 413, body: { error: "The image is too large." } };
  const id = newShareId();
  try {
    await store.put(id, bytes, type);
  } catch {
    return { status: 502, body: { error: "The image couldn’t be kept. Please try again." } };
  }
  // what has expired goes now too (the daily cron catches the rest); never fails the upload
  try { await store.sweep(Date.now()); } catch { /* the cron will */ }
  return { status: 200, body: { id, expiresAt: new Date(Date.now() + SHARE_TTL_MS).toISOString() } };
}

/**
 * GET /api/share?id=…: the image itself, if it is still kept.
 * @param {ShareStore | null} store
 * @param {string | null} id
 * @returns {Promise<{ status: number, body?: object, image?: StoredImage, expiresAt?: string }>}
 */
export async function readShare(store, id) {
  if (!store) return { status: 503, body: { error: "Saving to a phone isn’t set up here." } };
  if (!isShareId(id)) return { status: 404, body: { error: "Not found." } };
  const image = await store.get(id);
  if (!image) return { status: 404, body: { error: "This image is no longer kept." } };
  const age = Date.now() - image.uploadedAt.getTime();
  if (age > SHARE_TTL_MS) return { status: 410, body: { error: "This image is no longer kept." } };
  return { status: 200, image, expiresAt: new Date(image.uploadedAt.getTime() + SHARE_TTL_MS).toISOString() };
}

/** Headers for a kept image: never cached by a shared cache, not indexed. */
export function imageHeaders(image, expiresAt) {
  return {
    "Content-Type": image.contentType,
    "Cache-Control": "private, max-age=600",
    "Content-Disposition": 'inline; filename="nijimu-memory.jpg"',
    "X-Robots-Tag": "noindex, nofollow",
    "X-Expires-At": expiresAt,
    "Referrer-Policy": "no-referrer",
  };
}
