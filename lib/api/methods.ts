/**
 * Reproduces Next.js App Router behaviour for HTTP methods a route handler
 * does not export (next/dist/server/route-modules/app-route/helpers/
 * auto-implement-methods.js):
 *   - OPTIONS (if not exported) → 204, empty body, `Allow: OPTIONS, <exported…>` sorted
 *   - any other unexported method → 405, empty body, no extra headers
 *
 * Returns null when the method is implemented and the caller should handle it.
 *
 * Used only by the Cloudflare Pages Functions in functions/api/. Kept outside
 * functions/ so Pages never considers it a route.
 */
export function nextStyleMethodGuard(
  request: Request,
  implemented: string[]
): Response | null {
  const method = request.method.toUpperCase();
  if (implemented.includes(method)) return null;
  if (method === "OPTIONS") {
    const allow = ["OPTIONS", ...implemented].sort().join(", ");
    return new Response(null, { status: 204, headers: { Allow: allow } });
  }
  return new Response(null, { status: 405 });
}
