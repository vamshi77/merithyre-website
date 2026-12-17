// The site's permanent redirects (old WordPress URLs and renamed posts), in one place:
// next.config.ts serves them on Vercel / `next start`, and scripts/build-static.mjs
// writes the same list into .htaccess for Apache hosts such as Bluehost.
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Blog slugs, for redirecting the old WordPress post URLs (they lived at the site root). */
function blogSlugs() {
  try {
    const posts = JSON.parse(readFileSync(join(process.cwd(), "src/content/blog/posts.json"), "utf8"));
    return posts.map((p) => p.slug);
  } catch {
    return [];
  }
}

/** Posts replaced by a rewrite (REPLACED in scripts/import-wordpress-posts.py): old slug -> new slug. */
const replacedPosts = {
  "how-to-write-job-descriptions-that-ai-can-screen-against":
    "how-to-write-job-descriptions-that-attract-the-right-candidates-and-pass-ai-screening",
};

/** @returns {{ source: string; destination: string; permanent: true }[]} */
export function siteRedirects() {
  return [
    // The old site's footer linked here and it 404s.
    { source: "/merithyre-lp-staffing", destination: "/staffing/", permanent: true },
    // Rewritten posts: both the WordPress URL and the earlier /blog/ URL go to the rewrite.
    ...Object.entries(replacedPosts).flatMap(([from, to]) => [
      { source: `/${from}`, destination: `/blog/${to}/`, permanent: true },
      { source: `/blog/${from}`, destination: `/blog/${to}/`, permanent: true },
    ]),
    // WordPress served posts at the root; they now live under /blog/.
    ...blogSlugs().map((slug) => ({ source: `/${slug}`, destination: `/blog/${slug}/`, permanent: true })),
    // WordPress archive and feed URLs.
    { source: "/category/:path*", destination: "/blog/", permanent: true },
    { source: "/tag/:path*", destination: "/blog/", permanent: true },
    { source: "/author/:path*", destination: "/blog/", permanent: true },
    { source: "/blog/page/:n", destination: "/blog/", permanent: true },
    { source: "/feed", destination: "/rss.xml", permanent: true },
    { source: "/blog/feed", destination: "/rss.xml", permanent: true },
  ];
}
