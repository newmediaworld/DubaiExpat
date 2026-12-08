/**
 * Cloudflare Pages Function — /api/contact
 *
 * Thin Workers adapter around lib/api/contact-core.ts, shared with the
 * Next.js route handler app/api/contact/route.ts (Vercel). Same contract on
 * both hosts; non-POST methods behave like a Next.js POST-only route
 * (OPTIONS → 204 + Allow, others → 405 empty body).
 *
 * Env vars (Cloudflare Pages → Settings → Variables and Secrets):
 *   BREVO_API_KEY — Brevo master API key (Secret)
 */

import { handleContact, type ContactEnv } from "../../lib/api/contact-core";
import { nextStyleMethodGuard } from "../../lib/api/methods";

export async function onRequest(context: {
  request: Request;
  env: ContactEnv;
}): Promise<Response> {
  const guard = nextStyleMethodGuard(context.request, ["POST"]);
  if (guard) return guard;
  return handleContact(context.request, context.env);
}
