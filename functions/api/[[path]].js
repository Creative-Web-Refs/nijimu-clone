import { handleApi } from "../../server/api.mjs";
import { kvStore } from "../../server/share.mjs";

export function onRequest({ request, env }) {
  return handleApi(request, env, env.MEMORY_CARDS ? kvStore(env.MEMORY_CARDS) : null);
}
