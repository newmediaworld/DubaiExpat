import createMDX from "@next/mdx";
// Custom response headers — single source of truth for BOTH hosts:
//   Vercel:      passed to headers() below.
//   Cloudflare:  written to out/_headers by scripts/build.mjs (Next's
//                headers() does nothing in a static export).
// Only exact paths are used, so the Next `source` and the Cloudflare
// _headers path are the same string. If you add a pattern (":slug", "(.*)"),
// extend toCloudflareHeaders() in scripts/build.mjs too.
//
// /sitemap.xml: tell Googlebot it's OK to revalidate hourly, and let CDNs
// cache for 1 hour while keeping the file fresh in the user's browser.
// Without explicit cache headers the response was `cache-control: public,
// max-age=0, must-revalidate` with no Last-Modified or ETag — which left
// Googlebot with no signal to re-fetch the file and contributed to the
// 37-day DX sitemap staleness (10 May → 21 Jun).
import STATIC_HEADERS from "./lib/static-headers.json";

const withMDX = createMDX({});

// Cloudflare Pages sets CF_PAGES=1 in its build container. Only then do we
// produce a static export (out/). Vercel builds never see CF_PAGES, so the
// Vercel config is exactly what it was before Cloudflare support.
// See scripts/build.mjs for the rest of the Cloudflare build.
const isCloudflare = process.env.CF_PAGES === "1";

const nextConfig = withMDX({
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  ...(isCloudflare ? { output: "export" as const } : {}),
  images: {
    // A static export has no /_next/image optimiser. The only next/image use
    // (ArticleLayout hero) points at Unsplash URLs that already carry
    // w/h/fit/auto=format params, so Unsplash's CDN does the resizing.
    ...(isCloudflare ? { unoptimized: true } : {}),
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  // Omitted on Cloudflare (see top of file) so Next doesn't warn about an
  // option a static export ignores.
  ...(isCloudflare
    ? {}
    : {
        async headers() {
          return STATIC_HEADERS;
        },
      }),
});

export default nextConfig;
