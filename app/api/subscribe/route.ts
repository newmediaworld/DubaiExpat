/**
 * POST /api/subscribe — Next.js route handler (Vercel).
 *
 * Thin adapter. All logic (validation, Brevo contact upsert, magnet delivery
 * email, status codes and JSON bodies) lives in lib/api/subscribe-core.ts,
 * which the Cloudflare Pages Function at functions/api/subscribe.ts also
 * imports — so the two hosts cannot drift.
 *
 * Not built on Cloudflare: app/api/ is set aside by scripts/build.mjs when
 * CF_PAGES=1 (static export cannot contain POST handlers).
 */

import { handleSubscribe } from "@/lib/api/subscribe-core";

export async function POST(request: Request) {
  return handleSubscribe(request, process.env);
}
