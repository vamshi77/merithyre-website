import type { NextConfig } from "next";
import { siteRedirects } from "./redirects.mjs";

/**
 * GITHUB_PAGES=true builds a static export for the temporary GitHub Pages preview
 * (served under /merithyre-website/, noindex). STATIC_EXPORT=true builds the same static
 * export for the real domain (for Apache hosts such as Bluehost: see scripts/build-static.mjs).
 * Normal builds (Vercel / `next start`) are unaffected.
 */
const isPagesPreview = process.env.GITHUB_PAGES === "true";
const isStatic = isPagesPreview || process.env.STATIC_EXPORT === "true";
const basePath = isPagesPreview ? "/merithyre-website" : "";

const nextConfig: NextConfig = {
  // Partial prerendering can't run in a static export, so static builds opt out.
  // (Every page here is fully static either way.)
  cacheComponents: !isStatic,
  partialPrefetching: !isStatic,
  // Match the existing WordPress URLs (/pricing/, /staffing/ …) so links and SEO carry over.
  trailingSlash: true,
  // Read by src/lib/base-path.ts: next/link adds basePath itself, plain src/href attributes don't.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(isStatic
    ? // Redirects need a server: static builds get them from .htaccess (scripts/build-static.mjs) or not at all.
      { output: "export" as const, basePath, images: { unoptimized: true } }
    : { redirects: async () => siteRedirects() }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
