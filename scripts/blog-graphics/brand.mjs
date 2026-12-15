// Shared brand pieces for the blog graphics: fonts, colours, the logo and icons.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const require = createRequire(import.meta.url);

function dataUrl(file, type) {
  return `data:${type};base64,${readFileSync(file).toString("base64")}`;
}

const geistDir = path.dirname(require.resolve("geist/font/sans"));
const fontFile = (...parts) => {
  // geist/font/sans resolves inside geist/dist; fonts live in geist/dist/fonts.
  const dist = geistDir.endsWith("dist") ? geistDir : path.join(geistDir, "..");
  return path.join(dist, "fonts", ...parts);
};

export const FONT_CSS = `
@font-face { font-family: "Bricolage"; src: url(${dataUrl(path.join(ROOT, "src/fonts/bricolage-grotesque-variable.woff2"), "font/woff2")}) format("woff2"); font-weight: 200 800; }
@font-face { font-family: "Geist"; src: url(${dataUrl(fontFile("geist-sans", "Geist-Variable.woff2"), "font/woff2")}) format("woff2"); font-weight: 100 900; }
@font-face { font-family: "Geist Mono"; src: url(${dataUrl(fontFile("geist-mono", "GeistMono-Variable.woff2"), "font/woff2")}) format("woff2"); font-weight: 100 900; }
`;

// --- Logo -----------------------------------------------------------------
// logo-paths.ts is plain data; strip the TypeScript bits and evaluate it.
const pathsSource = readFileSync(path.join(ROOT, "src/components/layout/logo-paths.ts"), "utf8")
  .replace(/export const/g, "const")
  .replace(/\} as const;/g, "};");
const P = new Function(`${pathsSource}; return { WORD, TICK, TICK_ROUND, M_ICON, M_ICON_TRANSFORM, LOCKUP };`)();

let uidCounter = 0;

/**
 * The merithyre. lockup (icon + name) as an SVG string.
 * tone "dark" = for dark backgrounds (light "merit"), "light" = for white/paper.
 */
export function logoSvg({ height = 24, tone = "dark" } = {}) {
  const { WORD, TICK, TICK_ROUND, M_ICON, M_ICON_TRANSFORM, LOCKUP } = P;
  const id = `lg${++uidCounter}`;
  const merit = tone === "dark" ? "#f3f2ee" : "#0f1110";
  const hyre = tone === "dark" ? "#34e39c" : "#0b9a61";
  const width = Math.round((height * LOCKUP.width) / LOCKUP.height);
  const wordAt = `translate(${LOCKUP.icon + LOCKUP.gap} ${LOCKUP.baseline})`;
  return `<svg viewBox="0 0 ${LOCKUP.width} ${LOCKUP.height}" width="${width}" height="${height}" aria-hidden="true">
  <defs>
    <radialGradient id="${id}t" cx="28%" cy="18%" r="90%"><stop offset="0" stop-color="#1e8049"/><stop offset="0.55" stop-color="#166534"/><stop offset="1" stop-color="#11532b"/></radialGradient>
    <radialGradient id="${id}s" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#ffd98f"/><stop offset="0.6" stop-color="#f4ae45"/><stop offset="1" stop-color="#e39628"/></radialGradient>
  </defs>
  <g transform="scale(${LOCKUP.icon / 64})">
    <rect width="64" height="64" rx="15.2" fill="url(#${id}t)"/>
    <path transform="${M_ICON_TRANSFORM}" d="${M_ICON}" fill="#fff"/>
    <g transform="translate(45.3 30.5) scale(0.6)">
      <circle cx="12" cy="12" r="12" fill="#f4ae45"/>
      <path d="${TICK_ROUND}" fill="none" stroke="#0f4a27" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </g>
  <g transform="${wordAt}">
    <path d="${WORD.merit}" fill="${merit}"/>
    <path d="${WORD.hyre}" fill="${hyre}"/>
    <g transform="translate(${WORD.sealX} ${-WORD.seal}) scale(${WORD.seal / 24})">
      <circle cx="12" cy="12" r="12" fill="url(#${id}s)"/>
      <circle cx="12" cy="12" r="11.3" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="0.6"/>
      <path d="${TICK}" fill="#0f4a27"/>
    </g>
  </g>
</svg>`;
}

/** The app icon on its own (green tile, white m, gold tick). */
export function markSvg(size = 28) {
  const { M_ICON, M_ICON_TRANSFORM, TICK_ROUND } = P;
  const id = `mk${++uidCounter}`;
  return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
  <defs><radialGradient id="${id}" cx="28%" cy="18%" r="90%"><stop offset="0" stop-color="#1e8049"/><stop offset="0.55" stop-color="#166534"/><stop offset="1" stop-color="#11532b"/></radialGradient></defs>
  <rect width="64" height="64" rx="15.2" fill="url(#${id})"/>
  <path transform="${M_ICON_TRANSFORM}" d="${M_ICON}" fill="#fff"/>
  <g transform="translate(45.3 30.5) scale(0.6)"><circle cx="12" cy="12" r="12" fill="#f4ae45"/><path d="${TICK_ROUND}" fill="none" stroke="#0f4a27" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`;
}

// --- Icons (lucide) ---------------------------------------------------------
const iconCache = new Map();

/** A lucide icon by kebab-case name, e.g. "mic", "message-square", "clock-3". */
export async function iconSvg(name, { size = 20, stroke = 2, color = "currentColor" } = {}) {
  if (!name) return "";
  if (!iconCache.has(name)) {
    const dir = path.join(ROOT, "node_modules/lucide-react/dist/esm/icons");
    let file = path.join(dir, `${name}.mjs`);
    let node;
    try {
      let source = readFileSync(file, "utf8");
      // Renamed icons re-export another file.
      for (let alias = source.match(/export \{ default \} from '\.\/([a-z0-9-]+)\.mjs'/); alias; alias = source.match(/export \{ default \} from '\.\/([a-z0-9-]+)\.mjs'/)) {
        file = path.join(dir, `${alias[1]}.mjs`);
        source = readFileSync(file, "utf8");
      }
      ({ __iconData: { node } } = await import(file));
    } catch {
      throw new Error(`Unknown icon "${name}" (use a lucide icon name, e.g. "mic", "video", "message-square")`);
    }
    const inner = node
      .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).filter(([k]) => k !== "key").map(([k, v]) => `${k}="${v}"`).join(" ")}/>`)
      .join("");
    iconCache.set(name, inner);
  }
  return `<svg class="ic" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconCache.get(name)}</svg>`;
}

/** Resolve every {{icon:name}} placeholder in an HTML string. */
export async function resolveIcons(html) {
  const names = [...new Set([...html.matchAll(/\{\{icon:([a-z0-9-]+)(?::(\d+))?\}\}/g)].map((m) => `${m[1]}:${m[2] ?? ""}`))];
  for (const key of names) {
    const [name, size] = key.split(":");
    const svg = await iconSvg(name, { size: size ? Number(size) : 20 });
    html = html.split(`{{icon:${name}${size ? `:${size}` : ""}}}`).join(svg);
  }
  return html;
}
