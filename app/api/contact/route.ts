/**
 * POST /api/contact — Next.js route handler (Vercel).
 *
 * Thin adapter around lib/api/contact-core.ts, shared with the Cloudflare
 * Pages Function at functions/api/contact.ts.
 *
 * Not built on Cloudflare: app/api/ is set aside by scripts/build.mjs when
 * CF_PAGES=1 (static export cannot contain POST handlers).
 */

import { handleContact } from "@/lib/api/contact-core";

export async function POST(request: Request) {
  return handleContact(request, process.env);
}
