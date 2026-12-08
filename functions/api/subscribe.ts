/**
 * Cloudflare Pages Function — /api/subscribe
 *
 * Thin Workers adapter around lib/api/subscribe-core.ts, which the Next.js
 * route handler app/api/subscribe/route.ts (Vercel) also uses — so request
 * parsing, validation, Brevo calls, status codes and JSON bodies are the same
 * code on both hosts.
 *
 * Method handling mirrors a Next.js App Router route that exports only POST:
 *   POST     → core handler
 *   OPTIONS  → 204, `Allow: OPTIONS, POST`, empty body
 *   anything else (GET, HEAD, PUT, …) → 405, empty body
 *
 * Env vars (Cloudflare Pages → Settings → Variables and Secrets):
 *   BREVO_API_KEY             — Brevo master API key (Secret)
 *   BREVO_DX_PENDING_LIST_ID  — numeric ID of the DX pending list
 */

import { handleSubscribe, type SubscribeEnv } from "../../lib/api/subscribe-core";
import { nextStyleMethodGuard } from "../../lib/api/methods";

export async function onRequest(context: {
  request: Request;
  env: SubscribeEnv;
}): Promise<Response> {
  const guard = nextStyleMethodGuard(context.request, ["POST"]);
  if (guard) return guard;
  return handleSubscribe(context.request, context.env);
}
