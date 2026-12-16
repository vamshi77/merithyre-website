// Share images for blog posts: each cover as a 1200x630 JPG in public/blog/og/.
// LinkedIn and some chat apps don't show WebP link previews, so og:image points here.
// render.mjs writes one whenever it renders a cover; run this file directly to
// (re)build them all from the existing cover WebPs:
//   node scripts/blog-graphics/share-images.mjs
import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const COVERS = path.join(ROOT, "public/blog/graphics");
export const SHARE_OUT = path.join(ROOT, "public/blog/og");

export async function writeShareImage(input, name) {
  mkdirSync(SHARE_OUT, { recursive: true });
  return sharp(input)
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(SHARE_OUT, `${name}.jpg`));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const covers = readdirSync(COVERS).filter((f) => f.endsWith("-cover.webp"));
  for (const f of covers) await writeShareImage(path.join(COVERS, f), f.replace(/\.webp$/, ""));
  console.log(`${covers.length} share images in public/blog/og/`);
}
