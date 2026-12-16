#!/usr/bin/env node
// Render the blog graphics (covers and in-article charts/diagrams) from the
// specs in ./specs to WebP in public/blog/graphics, and record them in
// src/content/blog/graphics.json, which the WordPress import uses in place of
// the original images.
//
//   node scripts/blog-graphics/render.mjs                 render everything
//   node scripts/blog-graphics/render.mjs hirevue heymilo  only names/spec files containing these words
//   node scripts/blog-graphics/render.mjs --check         validate specs without rendering
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import sharp from "sharp";
import { documentFor } from "./templates.mjs";
import { SHARE_OUT, writeShareImage } from "./share-images.mjs";

// Playwright is installed globally in some environments, so resolve it with require (honours NODE_PATH).
const { chromium } = createRequire(import.meta.url)("playwright");

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const SPECS = path.join(HERE, "specs");
const OUT = path.join(ROOT, "public/blog/graphics");
const MANIFEST = path.join(ROOT, "src/content/blog/graphics.json");
const POSTS = path.join(ROOT, "src/content/blog/posts.json");

const args = process.argv.slice(2);
const checkOnly = args.includes("--check");
const filters = args.filter((a) => !a.startsWith("--"));

const posts = JSON.parse(readFileSync(POSTS, "utf8"));
const postBySlug = new Map(posts.map((p) => [p.slug, p]));

// Load and validate every spec.
const jobs = [];
const problems = [];
for (const file of readdirSync(SPECS).filter((f) => f.endsWith(".json")).sort()) {
  let data;
  try {
    data = JSON.parse(readFileSync(path.join(SPECS, file), "utf8"));
  } catch (e) {
    problems.push(`${file}: invalid JSON (${e.message})`);
    continue;
  }
  const post = postBySlug.get(data.post);
  if (!post) problems.push(`${file}: unknown post slug "${data.post}"`);
  for (const [name, spec] of Object.entries(data.graphics ?? {})) {
    const where = `${file} > ${name}`;
    if (!spec.alt || !String(spec.alt).trim()) problems.push(`${where}: missing alt text`);
    if (JSON.stringify(spec).includes("—")) problems.push(`${where}: contains an em dash`);
    if (!/^[a-z0-9-]+$/.test(name)) problems.push(`${where}: names are lowercase-kebab`);
    const full = { ...spec };
    if (spec.template === "cover" || spec.template === "banner") {
      full.title ??= post?.title;
      full.category ??= post?.category;
    }
    jobs.push({ file, name, spec: full });
  }
}
const seen = new Set();
for (const j of jobs) {
  if (seen.has(j.name)) problems.push(`${j.file} > ${j.name}: duplicate graphic name`);
  seen.add(j.name);
}
if (problems.length) {
  console.error(problems.map((p) => `  - ${p}`).join("\n"));
  process.exit(1);
}

const selected = filters.length ? jobs.filter((j) => filters.some((f) => j.name.includes(f) || j.file.includes(f))) : jobs;
console.log(`${selected.length} of ${jobs.length} graphics selected`);
if (checkOnly) {
  for (const j of selected) await documentFor(j.spec); // throws on template/icon errors
  console.log("specs OK");
  process.exit(0);
}

mkdirSync(OUT, { recursive: true });
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 900, height: 900 } });
let failed = 0;
for (const job of selected) {
  try {
    await page.setContent(await documentFor(job.spec), { waitUntil: "load" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      // Shrink cover titles until they fit their column.
      for (const h of document.querySelectorAll("[data-fit]")) {
        const box = h.parentElement;
        let size = parseFloat(getComputedStyle(h).fontSize);
        while ((box.scrollHeight > box.clientHeight + 1 || h.scrollWidth > h.clientWidth + 1) && size > 20) {
          size -= 1;
          h.style.fontSize = `${size}px`;
        }
      }
    });
    const frame = page.locator(".frame").first();
    const png = await frame.screenshot({ type: "png", omitBackground: false });
    const out = path.join(OUT, `${job.name}.webp`);
    const info = await sharp(png).webp({ quality: 88, effort: 6, smartSubsample: true }).toFile(out);
    manifest[job.name] = { src: `/blog/graphics/${job.name}.webp`, width: info.width, height: info.height, alt: job.spec.alt };
    // Covers double as share images: LinkedIn and some chat apps skip WebP, so also write a 1200x630 JPG.
    if (job.name.endsWith("-cover")) await writeShareImage(png, job.name);
    console.log(`  ✓ ${job.name} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`);
  } catch (e) {
    failed++;
    console.error(`  ✗ ${job.name}: ${e.message.split("\n")[0]}`);
  }
}
await browser.close();

// Other renders may have run meanwhile: merge into the latest manifest on disk.
const latest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
for (const job of selected) if (manifest[job.name]) latest[job.name] = manifest[job.name];
// On a full run, drop entries (and files) whose spec is gone.
if (!filters.length) {
  for (const name of Object.keys(latest)) {
    if (!seen.has(name)) {
      delete latest[name];
      rmSync(path.join(OUT, `${name}.webp`), { force: true });
      rmSync(path.join(SHARE_OUT, `${name}.jpg`), { force: true });
    }
  }
}
const sorted = Object.fromEntries(Object.entries(latest).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(MANIFEST, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(failed ? `${failed} failed` : "done");
process.exit(failed ? 1 : 0);
