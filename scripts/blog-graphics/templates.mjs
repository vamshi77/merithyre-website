// HTML templates for the blog graphics. Each template takes a spec and returns
// the inner HTML of the frame. See README.md in this folder for the spec format.
import { readFile } from "node:fs/promises";
import { FONT_CSS, logoSvg, markSvg, iconSvg, resolveIcons } from "./brand.mjs";

/** Escape text, then allow **bold**, ==highlight== and line breaks. */
export function t(value) {
  if (value === undefined || value === null) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/==(.+?)==/g, '<span class="hl">$1</span>')
    .replace(/\n/g, "<br>");
}

const ic = (name, size = 18) => (name ? `{{icon:${name}:${size}}}` : "");

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const BASE_CSS = `
${FONT_CSS}
:root {
  --ink: #0f1110; --muted: #4a4d46; --subtle: #6f726a; --paper: #f4f2ec; --paper-2: #e9e6dd; --line: #e6e3da;
  --g900: #082416; --g800: #0f4a27; --g700: #166534; --g600: #0b9a61; --g500: #12c47d; --g400: #34e39c; --g200: #a6f5cd; --g100: #d3fbe7; --g50: #effcf5;
  --gold: #f4ae45; --gold-200: #fde4b4; --gold-50: #fff7e8; --rose: #c2410c; --grey: #d9d5ca;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: transparent; }
body { font-family: "Geist", system-ui, sans-serif; color: var(--ink); -webkit-font-smoothing: antialiased; font-feature-settings: "tnum" 0; }
strong { font-weight: 650; color: var(--ink); }
.hl { color: var(--g600); font-weight: 650; }
.ic { display: block; flex: none; }
.num { font-variant-numeric: tabular-nums; }

/* Light graphic frame (in-article). The article rounds image corners itself. */
.frame { width: 720px; background: #fff; padding: 34px 38px 24px; position: relative; overflow: hidden; }
.frame::before { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(520px 260px at 100% 0%, rgb(52 227 156 / 0.10), transparent 70%), radial-gradient(420px 220px at 0% 100%, rgb(244 174 69 / 0.07), transparent 70%); }
.frame > * { position: relative; }
.eyebrow { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase; color: var(--g600); }
.eyebrow::before { content: ""; width: 7px; height: 7px; border-radius: 99px; background: var(--g400); box-shadow: 0 0 0 3px var(--g100); }
.title { margin-top: 10px; font-family: "Bricolage"; font-weight: 700; font-size: 27px; line-height: 1.12; letter-spacing: -0.025em; max-width: 600px; text-wrap: balance; }
.subtitle { margin-top: 8px; font-size: 14.5px; line-height: 1.5; color: var(--muted); max-width: 600px; }
.body { margin-top: 24px; }
.foot { margin-top: 22px; padding-top: 14px; border-top: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; gap: 24px; font-size: 11.5px; line-height: 1.45; color: var(--subtle); }
.foot .src { max-width: 470px; }
.foot svg { display: block; }
.note { margin-top: 16px; font-size: 13px; color: var(--muted); line-height: 1.5; }

.chip { display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 10px; border-radius: 99px; font-size: 12px; font-weight: 550; background: var(--paper); color: var(--muted); border: 1px solid var(--line); white-space: nowrap; }
.chip.g { background: var(--g50); color: var(--g700); border-color: #c4efd9; }
.chip.gold { background: var(--gold-50); color: #9a5b0b; border-color: var(--gold-200); }
.badge { width: 30px; height: 30px; border-radius: 10px; display: grid; place-items: center; background: var(--g50); color: var(--g700); border: 1px solid #c9eedb; flex: none; }
.badge.dark { background: var(--g700); color: #fff; border-color: var(--g700); }
.badge.gold { background: var(--gold-50); color: #9a5b0b; border-color: var(--gold-200); }
.idx { font-family: "Geist Mono"; font-size: 11.5px; font-weight: 600; color: var(--g600); }

.card { background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 16px 16px 15px; box-shadow: 0 1px 0 rgb(15 17 16 / 0.03), 0 12px 24px -18px rgb(15 17 16 / 0.18); }
.card.hi { border-color: #9fe3c0; background: linear-gradient(180deg, #f3fcf7, #fff 70%); box-shadow: 0 0 0 3px rgb(52 227 156 / 0.12), 0 14px 28px -18px rgb(11 154 97 / 0.35); }
.card.dark { background: linear-gradient(160deg, #13311f, #0d1c14); border-color: #1d3d2a; color: #f3f2ee; }
.card.dark strong, .card.dark .h { color: #fff; }
.card.dark .p { color: #b9c4bc; }
.card.warn { border-color: var(--gold-200); background: linear-gradient(180deg, var(--gold-50), #fff 70%); }
.h { font-family: "Bricolage"; font-weight: 650; font-size: 16px; line-height: 1.2; letter-spacing: -0.01em; color: var(--ink); }
.p { margin-top: 5px; font-size: 13px; line-height: 1.45; color: var(--muted); }
.grid { display: grid; gap: 12px; }
.row { display: flex; gap: 12px; }
`;

const DARK_CSS = `
${FONT_CSS}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: transparent; }
body { font-family: "Geist", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
strong { font-weight: 650; }
.ic { display: block; flex: none; }
.cover { position: relative; overflow: hidden; color: #f3f2ee; background: #0a0c0b; }
.cover .bg { position: absolute; inset: 0;
  background:
    radial-gradient(70% 90% at 8% 0%, rgb(22 101 52 / 0.95), transparent 62%),
    radial-gradient(55% 70% at 100% 10%, rgb(15 118 110 / 0.55), transparent 65%),
    radial-gradient(45% 60% at 96% 100%, rgb(244 174 69 / 0.38), transparent 70%),
    radial-gradient(60% 80% at 40% 110%, rgb(11 154 97 / 0.28), transparent 70%),
    #0a0d0b; }
.cover .grid-lines { position: absolute; inset: 0; opacity: 0.55;
  background-image: linear-gradient(rgb(255 255 255 / 0.045) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.045) 1px, transparent 1px);
  background-size: 32px 32px; -webkit-mask-image: radial-gradient(80% 80% at 70% 40%, #000, transparent 85%); }
.cover .noise { position: absolute; inset: 0; opacity: 0.08; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }
.cover .logo { position: absolute; display: block; }
.cover .left { position: absolute; display: flex; flex-direction: column; }
.cover .cat { align-self: flex-start; display: inline-flex; align-items: center; gap: 7px; height: 26px; padding: 0 11px; border-radius: 99px; border: 1px solid rgb(255 255 255 / 0.18); background: rgb(255 255 255 / 0.06); color: #a6f5cd; font-size: 12px; font-weight: 550; letter-spacing: 0.01em; }
.cover .cat::before { content: ""; width: 6px; height: 6px; border-radius: 99px; background: #34e39c; box-shadow: 0 0 10px #34e39c; }
.cover h1 { font-family: "Bricolage"; font-weight: 700; letter-spacing: -0.035em; line-height: 1.02; color: #fff; text-wrap: balance; }
.cover h1 .hl { position: relative; white-space: nowrap; color: #fff; }
.cover h1 .hl svg { position: absolute; left: -2%; width: 104%; bottom: -0.17em; height: 0.3em; overflow: visible; }
.cover .kicker { color: #c9d3cc; font-size: 14px; line-height: 1.45; }
.cover .url { position: absolute; font-size: 12px; color: rgb(243 242 238 / 0.55); letter-spacing: 0.02em; }

/* Motif panel on the right */
.panel { position: absolute; border-radius: 22px; padding: 18px; background: linear-gradient(160deg, rgb(255 255 255 / 0.11), rgb(255 255 255 / 0.04)); border: 1px solid rgb(255 255 255 / 0.16); box-shadow: 0 40px 80px -40px rgb(0 0 0 / 0.9), inset 0 1px 0 rgb(255 255 255 / 0.12); backdrop-filter: blur(8px); }
.inner { border-radius: 14px; background: #121614; border: 1px solid rgb(255 255 255 / 0.09); padding: 14px; }
.ph { display: flex; justify-content: space-between; align-items: baseline; font-size: 11px; color: #8d978f; }
.pt { margin-top: 3px; font-family: "Bricolage"; font-weight: 650; font-size: 16px; color: #fff; letter-spacing: -0.01em; }
.li { margin-top: 8px; display: flex; align-items: center; gap: 10px; height: 34px; padding: 0 10px; border-radius: 10px; background: rgb(255 255 255 / 0.05); border: 1px solid rgb(255 255 255 / 0.06); font-size: 12.5px; color: #e8ebe8; }
.li .grow { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.li .v { font-family: "Geist Mono"; font-size: 12px; color: #a6f5cd; }
.bar { height: 6px; border-radius: 99px; background: rgb(255 255 255 / 0.08); overflow: hidden; }
.bar i { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #0b9a61, #34e39c); }
.bar i.grey { background: rgb(255 255 255 / 0.28); }
.check { width: 18px; height: 18px; border-radius: 99px; display: grid; place-items: center; background: rgb(52 227 156 / 0.16); color: #34e39c; flex: none; }
.pill { position: absolute; display: inline-flex; align-items: center; gap: 8px; height: 34px; padding: 0 14px; border-radius: 99px; font-size: 12.5px; font-weight: 600; white-space: nowrap; box-shadow: 0 16px 30px -14px rgb(0 0 0 / 0.8); }
.pill.gold { background: linear-gradient(180deg, #ffd27d, #f4ae45); color: #3b2604; }
.pill.mint { background: #d3fbe7; color: #0f4a27; }
.pill.glass { background: rgb(18 22 20 / 0.92); border: 1px solid rgb(255 255 255 / 0.14); color: #f3f2ee; }
`;

// ---------------------------------------------------------------------------
// Frame (light, in-article graphics)
// ---------------------------------------------------------------------------

function chrome(spec, body) {
  const head = [
    spec.eyebrow ? `<div class="eyebrow">${t(spec.eyebrow)}</div>` : "",
    spec.title ? `<div class="title">${t(spec.title)}</div>` : "",
    spec.subtitle ? `<div class="subtitle">${t(spec.subtitle)}</div>` : "",
  ].join("");
  return `<div class="frame">
    ${head}
    <div class="body"${head ? "" : ' style="margin-top:0"'}>${body}</div>
    ${spec.note ? `<div class="note">${t(spec.note)}</div>` : ""}
    <div class="foot"><div class="src">${spec.source ? t(spec.source) : ""}</div>${logoSvg({ height: 18, tone: "light" })}</div>
  </div>`;
}

// ---------------------------------------------------------------------------
// Light templates
// ---------------------------------------------------------------------------

const templates = {};

/**
 * Horizontal bars. items: [{label, sub?, value, display?, highlight?, tone?: "gold"|"grey"}]
 * Options: max, labelWidth (px), ticks: [numbers], tickFormat: "$k" | "%" | "" , unit (prefix for ticks)
 */
templates.bars = (spec) => {
  const items = spec.items;
  const max = spec.max ?? Math.max(...items.map((i) => i.value)) * 1.08;
  const lw = spec.labelWidth ?? 210;
  const VALUE_W = spec.valueWidth ?? 86;
  const fmt = (n) => {
    if (spec.tickFormat === "$k") return `$${n / 1000}K`;
    if (spec.tickFormat === "%") return `${n}%`;
    return `${spec.unit ?? ""}${n.toLocaleString("en-US")}`;
  };
  const ticks = spec.ticks
    ? `<div style="position:absolute;left:${lw + 16}px;right:${VALUE_W}px;top:0;bottom:26px;pointer-events:none">${spec.ticks
        .map((v) => `<div style="position:absolute;left:${(v / max) * 100}%;top:0;bottom:-2px;border-left:1px dashed #e6e3da"></div><div class="num" style="position:absolute;left:${(v / max) * 100}%;bottom:-20px;transform:translateX(-50%);font-size:11px;color:var(--subtle)">${fmt(v)}</div>`)
        .join("")}</div>`
    : "";
  const rows = items
    .map((i) => {
      const tone = i.highlight ? "background:linear-gradient(90deg,#0b9a61,#34e39c)" : i.tone === "gold" ? "background:linear-gradient(90deg,#f0a63a,#fbcf7e)" : "background:#d9d5ca";
      return `<div style="display:flex;align-items:center;gap:16px;min-height:46px">
        <div style="width:${lw}px;flex:none">
          <div style="font-size:14px;font-weight:${i.highlight ? 650 : 550};line-height:1.25">${t(i.label)}</div>
          ${i.sub ? `<div style="font-size:11.5px;color:var(--subtle);margin-top:2px;line-height:1.3">${t(i.sub)}</div>` : ""}
        </div>
        <div style="flex:1;position:relative;height:30px;margin-right:${VALUE_W}px">
          <div style="position:absolute;left:0;top:2px;width:${Math.max((i.value / max) * 100, 0.8)}%;height:26px;border-radius:8px;${tone};box-shadow:${i.highlight ? "0 8px 18px -10px rgb(11 154 97 / 0.7)" : "none"}"></div>
          <div class="num" style="position:absolute;left:calc(${(i.value / max) * 100}% + 10px);top:4px;font-family:'Bricolage';font-weight:700;font-size:16px;letter-spacing:-0.01em;color:${i.highlight ? "var(--g700)" : "var(--ink)"};white-space:nowrap">${t(i.display ?? i.value)}</div>
        </div>
      </div>`;
    })
    .join("");
  return chrome(spec, `<div style="position:relative;display:grid;gap:8px;${spec.ticks ? "padding-bottom:26px" : ""}">${ticks}${rows}</div>`);
};

/**
 * Vertical columns. items: [{label, value, display?, highlight?, sub?}]  Options: max, height
 */
templates.columns = (spec) => {
  const items = spec.items;
  const max = spec.max ?? Math.max(...items.map((i) => i.value)) * 1.1;
  const h = spec.height ?? 220;
  const cols = items
    .map(
      (i) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px;height:${h + 40}px">
        <div class="num" style="font-family:'Bricolage';font-weight:700;font-size:20px;color:${i.highlight ? "var(--g700)" : "var(--ink)"}">${t(i.display ?? i.value)}</div>
        <div style="width:74%;height:${(i.value / max) * h}px;border-radius:12px 12px 4px 4px;${i.highlight ? "background:linear-gradient(180deg,#34e39c,#0b9a61);box-shadow:0 14px 24px -14px rgb(11 154 97 / 0.8)" : i.tone === "gold" ? "background:linear-gradient(180deg,#fbcf7e,#f0a63a)" : "background:#d9d5ca"}"></div>
      </div>`,
    )
    .join("");
  const labels = items
    .map((i) => `<div style="flex:1;text-align:center;font-size:13px;font-weight:550;line-height:1.3">${t(i.label)}${i.sub ? `<div style="font-size:11.5px;font-weight:400;color:var(--subtle);margin-top:2px">${t(i.sub)}</div>` : ""}</div>`)
    .join("");
  return chrome(spec, `<div style="display:flex;gap:14px;border-bottom:1.5px solid var(--ink);padding:0 6px">${cols}</div><div style="display:flex;gap:14px;padding:10px 6px 0">${labels}</div>`);
};

/**
 * Process steps. items: [{title, body?, icon?, highlight?, tag?}]
 * layout: "row" (default up to 5) | "column" | "grid" ; bracket: {from, to, label} (1-based, row layout)
 */
templates.steps = (spec) => {
  const items = spec.items;
  const layout = spec.layout ?? (items.length <= 5 ? "row" : "column");
  if (layout === "row") {
    const n = items.length;
    const cards = items
      .map(
        (s, k) => `<div class="card${s.highlight ? " hi" : ""}" style="flex:1;min-width:0;padding:14px 13px 14px;display:flex;flex-direction:column;gap:9px">
          <div style="display:flex;align-items:center;justify-content:space-between">${s.icon ? `<div class="badge${s.highlight ? " dark" : ""}">${ic(s.icon, 16)}</div>` : `<span></span>`}<span class="idx">${String(k + 1).padStart(2, "0")}</span></div>
          <div class="h" style="font-size:${n >= 5 ? 14.5 : 15.5}px">${t(s.title)}</div>
          ${s.body ? `<div class="p" style="margin-top:0;font-size:${n >= 5 ? 12 : 12.5}px">${t(s.body)}</div>` : ""}
          ${s.tag ? `<div style="margin-top:auto"><span class="chip ${s.highlight ? "g" : ""}" style="height:22px;font-size:11px">${t(s.tag)}</span></div>` : ""}
        </div>`,
      )
      .join(`<div style="flex:none;align-self:center;color:#b8b4a8;width:12px;display:grid;place-items:center">${ic("chevron-right", 14)}</div>`);
    let bracket = "";
    if (spec.bracket) {
      const { from, to, label } = spec.bracket;
      const unit = 100 / n;
      bracket = `<div style="position:relative;height:44px;margin-top:10px">
        <div style="position:absolute;left:calc(${(from - 1) * unit}% + 4px);width:calc(${(to - from + 1) * unit}% - 8px);top:0;height:12px;border:2px solid var(--g500);border-top:none;border-radius:0 0 8px 8px"></div>
        <div style="position:absolute;left:calc(${(from - 1) * unit}%);width:${(to - from + 1) * unit}%;top:20px;text-align:center;font-size:12.5px;font-weight:600;color:var(--g700)">${t(label)}</div>
      </div>`;
    }
    return chrome(spec, `<div style="display:flex;align-items:stretch;gap:4px">${cards}</div>${bracket}`);
  }
  if (layout === "grid") {
    const cols = spec.columns ?? 3;
    const cards = items
      .map(
        (s, k) => `<div class="card${s.highlight ? " hi" : ""}" style="display:flex;gap:12px;align-items:flex-start">
          <div style="display:flex;flex-direction:column;align-items:center;gap:6px">${s.icon ? `<div class="badge${s.highlight ? " dark" : ""}">${ic(s.icon, 16)}</div>` : ""}<span class="idx">${String(k + 1).padStart(2, "0")}</span></div>
          <div style="min-width:0"><div class="h" style="font-size:15px">${t(s.title)}</div>${s.body ? `<div class="p" style="font-size:12.5px">${t(s.body)}</div>` : ""}</div>
        </div>`,
      )
      .join("");
    return chrome(spec, `<div class="grid" style="grid-template-columns:repeat(${cols},1fr)">${cards}</div>`);
  }
  // column: a vertical pipeline
  const rows = items
    .map(
      (s, k) => `<div style="display:flex;gap:16px;position:relative">
        <div style="display:flex;flex-direction:column;align-items:center;flex:none;width:36px">
          <div style="width:36px;height:36px;border-radius:12px;display:grid;place-items:center;${s.highlight ? "background:var(--g700);color:#fff" : "background:var(--g50);color:var(--g700);border:1px solid #c9eedb"}">${s.icon ? ic(s.icon, 17) : `<span class="idx" style="color:inherit">${k + 1}</span>`}</div>
          ${k < items.length - 1 ? `<div style="flex:1;width:2px;min-height:14px;background:linear-gradient(var(--g200),var(--line));margin:4px 0"></div>` : ""}
        </div>
        <div style="flex:1;padding-bottom:${k < items.length - 1 ? 14 : 0}px;padding-top:2px">
          <div style="display:flex;align-items:center;gap:10px"><span class="idx">${String(k + 1).padStart(2, "0")}</span><div class="h" style="font-size:15.5px">${t(s.title)}</div>${s.tag ? `<span class="chip ${s.highlight ? "g" : ""}" style="height:22px;font-size:11px;margin-left:auto">${t(s.tag)}</span>` : ""}</div>
          ${s.body ? `<div class="p" style="font-size:13px;margin-top:4px">${t(s.body)}</div>` : ""}
        </div>
      </div>`,
    )
    .join("");
  return chrome(spec, `<div>${rows}</div>`);
};

/**
 * Side-by-side panels. panels: [{name, tagline?, icon?, logo?: true (MeritHyre mark), chip?, items: [string | {label, value}], footer?, highlight?}]
 * vs: true draws a VS badge between two panels.
 */
templates.compare = (spec) => {
  const panels = spec.panels
    .map((pnl) => {
      const items = (pnl.items ?? [])
        .map((it) =>
          typeof it === "string"
            ? `<div style="display:flex;gap:9px;align-items:flex-start;font-size:13px;line-height:1.45;color:var(--muted)"><span style="margin-top:2px;color:${pnl.highlight ? "var(--g600)" : "#a19d91"}">${ic(pnl.highlight ? "circle-check" : "circle-dot", 15)}</span><span>${t(it)}</span></div>`
            : `<div style="display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:7px 0;border-bottom:1px dashed var(--line)"><span style="color:var(--muted)">${t(it.label)}</span><strong class="num" style="color:${pnl.highlight ? "var(--g700)" : "var(--ink)"}">${t(it.value)}</strong></div>`,
        )
        .join("");
      return `<div class="card${pnl.highlight ? " hi" : ""}" style="flex:1;min-width:0;padding:18px 18px 16px;display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;align-items:center;gap:11px">
          ${pnl.logo ? markSvg(32) : pnl.icon ? `<div class="badge${pnl.highlight ? " dark" : ""}" style="width:32px;height:32px">${ic(pnl.icon, 17)}</div>` : ""}
          <div style="min-width:0"><div class="h" style="font-size:17px">${t(pnl.name)}</div>${pnl.tagline ? `<div style="font-size:12px;color:var(--subtle);margin-top:2px">${t(pnl.tagline)}</div>` : ""}</div>
          ${pnl.chip ? `<span class="chip ${pnl.highlight ? "g" : ""}" style="margin-left:auto">${t(pnl.chip)}</span>` : ""}
        </div>
        ${pnl.icons ? `<div style="display:flex;gap:8px">${pnl.icons.map((n) => `<div class="badge${pnl.highlight ? "" : ""}" style="width:38px;height:38px;border-radius:12px;${pnl.highlight ? "" : "background:var(--paper);color:var(--muted);border-color:var(--line)"}">${ic(n, 18)}</div>`).join("")}</div>` : ""}
        <div style="display:grid;gap:8px">${items}</div>
        ${pnl.footer ? `<div style="margin-top:auto;padding-top:10px;border-top:1px solid var(--line);font-size:13px;font-weight:600;color:${pnl.highlight ? "var(--g700)" : "var(--ink)"}">${t(pnl.footer)}</div>` : ""}
      </div>`;
    })
    .join(spec.vs && spec.panels.length === 2 ? `<div style="flex:none;align-self:center;width:0;position:relative;z-index:2"><div style="position:absolute;left:-21px;top:-21px;width:42px;height:42px;border-radius:99px;display:grid;place-items:center;background:var(--ink);color:#fff;font-family:'Bricolage';font-weight:700;font-size:14px;box-shadow:0 0 0 5px #fff">VS</div></div>` : "");
  return chrome(spec, `<div style="display:flex;gap:16px;align-items:stretch">${panels}</div>`);
};

/** Card grid. columns: 2|3|4 ; items: [{title, body?, icon?, tag?, stat?, highlight?, tone?: "warn"|"dark"}] */
templates.cards = (spec) => {
  const cols = spec.columns ?? (spec.items.length % 3 === 0 ? 3 : 2);
  const cards = spec.items
    .map(
      (c) => `<div class="card${c.highlight ? " hi" : ""}${c.tone ? ` ${c.tone}` : ""}" style="display:flex;flex-direction:column;gap:8px">
        ${c.icon || c.tag ? `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">${c.icon ? `<div class="badge${c.highlight ? " dark" : c.tone === "warn" ? " gold" : ""}">${ic(c.icon, 16)}</div>` : "<span></span>"}${c.tag ? `<span class="chip ${c.highlight ? "g" : c.tone === "warn" ? "gold" : ""}" style="height:22px;font-size:11px">${t(c.tag)}</span>` : ""}</div>` : ""}
        ${c.stat ? `<div class="num" style="font-family:'Bricolage';font-weight:700;font-size:28px;letter-spacing:-0.03em;line-height:1;color:${c.tone === "dark" ? "#34e39c" : "var(--g700)"}">${t(c.stat)}</div>` : ""}
        <div class="h" style="font-size:${cols >= 3 ? 15 : 16}px">${t(c.title)}</div>
        ${c.body ? `<div class="p" style="margin-top:0;font-size:${cols >= 3 ? 12.5 : 13}px">${t(c.body)}</div>` : ""}
      </div>`,
    )
    .join("");
  return chrome(spec, `<div class="grid" style="grid-template-columns:repeat(${cols},1fr)">${cards}</div>`);
};

/** Big numbers. items: [{value, label, source?, highlight?}] columns? */
templates.stats = (spec) => {
  const cols = spec.columns ?? Math.min(spec.items.length, 4);
  const cards = spec.items
    .map(
      (s) => `<div class="card${s.highlight ? " hi" : ""}" style="padding:18px 16px">
        <div class="num" style="font-family:'Bricolage';font-weight:700;font-size:${cols >= 4 ? 30 : 36}px;letter-spacing:-0.035em;line-height:1;color:var(--g700)">${t(s.value)}</div>
        <div style="margin-top:10px;font-size:13px;line-height:1.4;color:var(--ink);font-weight:550">${t(s.label)}</div>
        ${s.source ? `<div style="margin-top:6px;font-size:11px;color:var(--subtle)">${t(s.source)}</div>` : ""}
      </div>`,
    )
    .join("");
  return chrome(spec, `<div class="grid" style="grid-template-columns:repeat(${cols},1fr)">${cards}</div>`);
};

/**
 * Table. columns: [string], rows: [[cell...]], highlightColumn?: index, widths?: [css], rowIcons?
 * Cell strings "yes"/"no"/"partial"/"unknown" render as marks when marks: true.
 */
templates.table = (spec) => {
  const hc = spec.highlightColumn;
  const mark = (v) => {
    if (!spec.marks) return t(v);
    const m = { yes: ["circle-check", "var(--g600)"], no: ["circle-x", "#b4442b"], partial: ["circle-dashed", "#c2850f"], unknown: ["circle-help", "#a19d91"] }[String(v).toLowerCase()];
    return m ? `<span style="color:${m[1]};display:inline-flex">${ic(m[0], 18)}</span>` : t(v);
  };
  const widths = spec.widths ?? [];
  const head = spec.columns
    .map((c, k) => `<th style="text-align:left;padding:11px 12px;font-size:12px;font-weight:600;letter-spacing:0.02em;color:${k === hc ? "var(--g700)" : "var(--muted)"};${k === hc ? "background:#effcf5;border-radius:10px 10px 0 0;" : ""}${widths[k] ? `width:${widths[k]};` : ""}">${t(c)}</th>`)
    .join("");
  const body = spec.rows
    .map(
      (r, ri) => `<tr>${r
        .map((c, k) => `<td style="padding:11px 12px;font-size:13px;line-height:1.4;vertical-align:${spec.marks && k > 0 ? "middle" : "top"};border-top:1px solid var(--line);${k === 0 ? "font-weight:600;color:var(--ink);" : "color:var(--muted);"}${k === hc ? `background:#effcf5;color:var(--ink);${ri === spec.rows.length - 1 ? "border-radius:0 0 10px 10px;" : ""}` : ""}${spec.marks && k > 0 ? "text-align:center;" : ""}">${mark(c)}</td>`)
        .join("")}</tr>`,
    )
    .join("");
  const legend = spec.marks && spec.legend !== false
    ? `<div style="display:flex;gap:16px;margin-top:12px;font-size:11.5px;color:var(--subtle)">${[["circle-check", "var(--g600)", "Documented"], ["circle-dashed", "#c2850f", "Partly"], ["circle-help", "#a19d91", "Not published"], ["circle-x", "#b4442b", "Not offered"]]
        .filter(([, , l]) => !spec.legendItems || spec.legendItems.includes(l))
        .map(([n, c, l]) => `<span style="display:inline-flex;align-items:center;gap:5px"><span style="color:${c}">${ic(n, 14)}</span>${spec.legendLabels?.[l] ?? l}</span>`)
        .join("")}</div>`
    : "";
  return chrome(spec, `<table style="width:100%;border-collapse:separate;border-spacing:0">${`<thead><tr>${head}</tr></thead>`}<tbody>${body}</tbody></table>${legend}`);
};

/** Checklist. items: [{title, body?, tag?}] columns: 1|2 ; tone: "check"|"number" */
templates.checklist = (spec) => {
  const cols = spec.columns ?? (spec.items.length > 5 ? 2 : 1);
  const rows = spec.items
    .map(
      (c, k) => `<div class="card" style="display:flex;gap:12px;align-items:flex-start;padding:13px 14px">
        <div style="width:24px;height:24px;border-radius:8px;flex:none;display:grid;place-items:center;background:var(--g700);color:#fff;margin-top:1px">${spec.tone === "number" ? `<span style="font-family:'Geist Mono';font-size:11.5px;font-weight:600">${k + 1}</span>` : ic("check", 14)}</div>
        <div style="min-width:0;flex:1"><div style="display:flex;gap:8px;align-items:center"><div class="h" style="font-size:15px">${t(c.title)}</div>${c.tag ? `<span class="chip g" style="height:21px;font-size:10.5px;margin-left:auto">${t(c.tag)}</span>` : ""}</div>${c.body ? `<div class="p" style="font-size:12.5px;margin-top:3px">${t(c.body)}</div>` : ""}</div>
      </div>`,
    )
    .join("");
  return chrome(spec, `<div class="grid" style="grid-template-columns:repeat(${cols},1fr);gap:10px">${rows}</div>`);
};

/** Timeline. items: [{time, title, body?, highlight?, tag?}] */
templates.timeline = (spec) => {
  const rows = spec.items
    .map(
      (s, k) => `<div style="display:grid;grid-template-columns:96px 22px 1fr;gap:0 14px">
        <div class="num" style="text-align:right;font-family:'Geist Mono';font-size:13px;font-weight:600;color:${s.highlight ? "var(--g700)" : "var(--muted)"};padding-top:9px">${t(s.time)}</div>
        <div style="display:flex;flex-direction:column;align-items:center">
          <div style="width:14px;height:14px;border-radius:99px;margin-top:11px;${s.highlight ? "background:var(--g500);box-shadow:0 0 0 4px var(--g100)" : "background:#fff;border:2.5px solid #c9c5b9"}"></div>
          ${k < spec.items.length - 1 ? `<div style="flex:1;width:2px;background:var(--line);margin-top:4px"></div>` : ""}
        </div>
        <div class="card${s.highlight ? " hi" : ""}" style="margin-bottom:${k < spec.items.length - 1 ? 10 : 0}px;padding:11px 14px">
          <div style="display:flex;gap:8px;align-items:center"><div class="h" style="font-size:15px">${t(s.title)}</div>${s.tag ? `<span class="chip ${s.highlight ? "g" : ""}" style="height:21px;font-size:10.5px;margin-left:auto">${t(s.tag)}</span>` : ""}</div>
          ${s.body ? `<div class="p" style="font-size:12.5px;margin-top:3px">${t(s.body)}</div>` : ""}
        </div>
      </div>`,
    )
    .join("");
  return chrome(spec, `<div>${rows}</div>`);
};

/** Donut. segments: [{label, value, display?}], center: {value, label}, aside?: {title, items: [{label, value}]} */
templates.donut = (spec) => {
  const palette = spec.palette ?? ["#0b9a61", "#34e39c", "#166534", "#a6f5cd", "#f4ae45", "#fbcf7e", "#d9d5ca", "#6f726a"];
  const total = spec.segments.reduce((s, x) => s + x.value, 0);
  const r = 78, c = 2 * Math.PI * r;
  let acc = 0;
  const arcs = spec.segments
    .map((s, k) => {
      const len = (s.value / total) * c;
      const arc = `<circle r="${r}" cx="100" cy="100" fill="none" stroke="${palette[k % palette.length]}" stroke-width="30" stroke-dasharray="${Math.max(len - 2, 0.5)} ${c}" stroke-dashoffset="${-acc}" transform="rotate(-90 100 100)"/>`;
      acc += len;
      return arc;
    })
    .join("");
  const legend = spec.segments
    .map((s, k) => `<div style="display:flex;align-items:center;gap:10px;font-size:13px;padding:6px 0;border-bottom:1px dashed var(--line)"><span style="width:11px;height:11px;border-radius:4px;background:${palette[k % palette.length]};flex:none"></span><span style="flex:1;color:var(--muted)">${t(s.label)}</span><strong class="num">${t(s.display ?? s.value)}</strong></div>`)
    .join("");
  const aside = spec.aside
    ? `<div class="card" style="margin-top:14px;padding:12px 14px"><div style="font-size:12px;font-weight:600;color:var(--g700);letter-spacing:0.02em">${t(spec.aside.title)}</div>${spec.aside.items.map((i) => `<div style="display:flex;justify-content:space-between;gap:10px;font-size:12.5px;margin-top:6px"><span style="color:var(--muted)">${t(i.label)}</span><strong class="num">${t(i.value)}</strong></div>`).join("")}</div>`
    : "";
  return chrome(
    spec,
    `<div style="display:flex;gap:30px;align-items:center">
      <div style="position:relative;width:220px;height:220px;flex:none">
        <svg viewBox="0 0 200 200" width="220" height="220">${arcs}</svg>
        <div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><div class="num" style="font-family:'Bricolage';font-weight:700;font-size:28px;letter-spacing:-0.03em">${t(spec.center?.value ?? "")}</div><div style="font-size:11.5px;color:var(--subtle);max-width:110px;margin-top:2px">${t(spec.center?.label ?? "")}</div></div></div>
      </div>
      <div style="flex:1;min-width:0">${legend}${aside}</div>
    </div>`,
  );
};

/** Funnels side by side. panels: [{name, stages: [{label, value}], result?, highlight?}] */
templates.funnel = (spec) => {
  const panels = spec.panels
    .map((pnl) => {
      const n = pnl.stages.length;
      const stages = pnl.stages
        .map((s, k) => `<div style="margin:0 auto;width:${100 - (k * 46) / Math.max(n - 1, 1)}%;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;gap:8px;font-size:12.5px;${pnl.highlight ? `background:${["#0b9a61", "#12c47d", "#34e39c", "#a6f5cd", "#d3fbe7"][k] ?? "#d3fbe7"};color:${k < 2 ? "#fff" : "#0f4a27"}` : `background:${["#4a4d46", "#76786f", "#a9aaa6", "#d9d5ca", "#e9e6dd"][k] ?? "#e9e6dd"};color:${k < 2 ? "#fff" : "#0f1110"}`}"><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t(s.label)}</span><strong class="num" style="color:inherit">${t(s.value)}</strong></div>`)
        .join(`<div style="height:6px"></div>`);
      return `<div class="card${pnl.highlight ? " hi" : ""}" style="flex:1;min-width:0;padding:16px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">${pnl.logo ? markSvg(28) : pnl.icon ? `<div class="badge">${ic(pnl.icon, 16)}</div>` : ""}<div class="h">${t(pnl.name)}</div></div>
        ${stages}
        ${pnl.result ? `<div style="margin-top:14px;padding-top:10px;border-top:1px solid var(--line);font-size:13px;font-weight:600;color:${pnl.highlight ? "var(--g700)" : "var(--ink)"}">${t(pnl.result)}</div>` : ""}
      </div>`;
    })
    .join("");
  return chrome(spec, `<div style="display:flex;gap:16px">${panels}</div>`);
};

/** Week/hours grid. covered: hours range description; blocks: [{from, to, label}] per weekday 0-6, hours 0-24 */
templates.hours = (spec) => {
  const days = spec.days ?? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const inside = (d, h) => (spec.office ?? { days: [0, 1, 2, 3, 4], from: 9, to: 17 }).days.includes(d) && h >= (spec.office?.from ?? 9) && h < (spec.office?.to ?? 17);
  const cells = days
    .map(
      (day, d) => `<div style="display:flex;align-items:center;gap:8px"><div style="width:34px;font-size:11.5px;color:var(--muted);font-weight:550">${day}</div><div style="flex:1;display:grid;grid-template-columns:repeat(24,1fr);gap:2px">${Array.from({ length: 24 }, (_, h) => `<div style="height:20px;border-radius:4px;background:${inside(d, h) ? "#d9d5ca" : "linear-gradient(180deg,#34e39c,#12c47d)"}"></div>`).join("")}</div></div>`,
    )
    .join("");
  const axis = `<div style="display:flex;gap:8px;margin-top:6px"><div style="width:34px"></div><div style="flex:1;display:flex;justify-content:space-between;font-size:10.5px;color:var(--subtle)">${["12am", "6am", "12pm", "6pm", "12am"].map((l) => `<span>${l}</span>`).join("")}</div></div>`;
  const legend = `<div style="display:flex;gap:18px;margin-top:14px;font-size:12.5px;color:var(--muted)">${(spec.legend ?? ["Office hours", "Outside office hours"]).map((l, k) => `<span style="display:inline-flex;align-items:center;gap:6px"><span style="width:12px;height:12px;border-radius:4px;background:${k === 0 ? "#d9d5ca" : "#12c47d"}"></span>${t(l)}</span>`).join("")}</div>`;
  const stats = spec.stats ? `<div class="grid" style="grid-template-columns:repeat(${spec.stats.length},1fr);margin-top:16px">${spec.stats.map((s) => `<div class="card${s.highlight ? " hi" : ""}" style="padding:12px 14px"><div class="num" style="font-family:'Bricolage';font-weight:700;font-size:26px;color:var(--g700);letter-spacing:-0.03em">${t(s.value)}</div><div style="font-size:12.5px;color:var(--muted);margin-top:4px">${t(s.label)}</div></div>`).join("")}</div>` : "";
  return chrome(spec, `<div style="display:grid;gap:5px">${cells}</div>${axis}${legend}${stats}`);
};

/** Free-form body HTML (escape hatch). Use the CSS classes above; icons as {{icon:name:size}}. */
templates.html = (spec) => chrome(spec, spec.html);

// ---------------------------------------------------------------------------
// Covers and banners (dark)
// ---------------------------------------------------------------------------

const SWASH = `<svg viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#34e39c"/><stop offset="0.55" stop-color="#b9ec6b"/><stop offset="1" stop-color="#f6b74e"/></linearGradient></defs><path d="M4 15.5C52 8.5 101 5.2 151 6.4c40 1 81 5.6 145 2.6" fill="none" stroke="url(#sw)" stroke-width="7" stroke-linecap="round"/></svg>`;

function coverTitle(title, highlight) {
  const esc = t(title);
  if (!highlight) return esc;
  const h = t(highlight);
  const at = esc.lastIndexOf(h);
  if (at < 0) throw new Error(`cover highlight "${highlight}" not found in title "${title}"`);
  return `${esc.slice(0, at)}<span class="hl">${h}${SWASH}</span>${esc.slice(at + h.length)}`;
}

const motifs = {
  /** {a, b, aSub?, bSub?, tag?} : competitor vs MeritHyre */
  vs: (m) => `
    <div class="inner" style="display:flex;flex-direction:column;gap:10px">
      <div class="li" style="height:auto;padding:10px;align-items:flex-start"><div style="width:30px;height:30px;border-radius:9px;background:rgb(255 255 255 / 0.1);display:grid;place-items:center;color:#c9d3cc">${ic(m.aIcon ?? "building-2", 16)}</div><div class="grow" style="white-space:normal"><div style="font-weight:600;font-size:14px">${t(m.a)}</div><div style="font-size:11px;color:#8d978f;margin-top:2px;line-height:1.35">${t(m.aSub ?? "")}</div></div></div>
      <div style="display:flex;align-items:center;gap:10px;color:#8d978f;font-size:11px"><div style="flex:1;height:1px;background:rgb(255 255 255 / 0.1)"></div><div style="width:34px;height:34px;border-radius:99px;display:grid;place-items:center;background:#f3f2ee;color:#0a0c0b;font-family:'Bricolage';font-weight:700;font-size:12.5px">VS</div><div style="flex:1;height:1px;background:rgb(255 255 255 / 0.1)"></div></div>
      <div class="li" style="height:auto;padding:10px;align-items:flex-start;border-color:rgb(52 227 156 / 0.4);background:rgb(52 227 156 / 0.08)">${markSvg(30)}<div class="grow" style="white-space:normal"><div style="font-weight:600;font-size:14px">${t(m.b ?? "MeritHyre AI")}</div><div style="font-size:11px;color:#a6f5cd;margin-top:2px;line-height:1.35">${t(m.bSub ?? "")}</div></div><div class="check">${ic("check", 12)}</div></div>
    </div>`,
  /** {heading, sub?, rows: [{name, score}]} : ranked shortlist */
  ranked: (m) => `
    <div class="inner">
      <div class="ph"><span>${t(m.sub ?? "Ranked by fit")}</span><span>${t(m.meta ?? "")}</span></div>
      <div class="pt">${t(m.heading)}</div>
      ${m.rows.map((r, k) => `<div class="li"><span style="font-family:'Geist Mono';font-size:11px;color:#8d978f">${k + 1}</span><span class="grow">${t(r.name)}</span><div class="bar" style="width:46px"><i style="width:${r.score}%"></i></div><span class="v">${t(r.display ?? r.score)}</span></div>`).join("")}
    </div>`,
  /** {heading, sub?, items: [{label, value, display?, highlight?}]} : mini bar chart */
  bars: (m) => {
    const max = Math.max(...m.items.map((i) => i.value));
    return `<div class="inner"><div class="ph"><span>${t(m.sub ?? "")}</span></div><div class="pt">${t(m.heading)}</div>
      ${m.items.map((i) => `<div style="margin-top:12px"><div style="display:flex;justify-content:space-between;font-size:12px;color:${i.highlight ? "#fff" : "#b9c4bc"};margin-bottom:6px"><span>${t(i.label)}</span><span style="font-family:'Geist Mono';color:${i.highlight ? "#34e39c" : "#b9c4bc"}">${t(i.display ?? i.value)}</span></div><div class="bar" style="height:9px"><i class="${i.highlight ? "" : "grey"}" style="width:${(i.value / max) * 100}%"></i></div></div>`).join("")}
    </div>`;
  },
  /** {heading, sub?, items: [string]} : checklist */
  checklist: (m) => `
    <div class="inner"><div class="ph"><span>${t(m.sub ?? "Checklist")}</span><span>${m.items.length}/${m.items.length}</span></div><div class="pt">${t(m.heading)}</div>
      ${m.items.map((i) => `<div class="li"><div class="check">${ic("check", 12)}</div><span class="grow">${t(i)}</span></div>`).join("")}
    </div>`,
  /** {heading?, items?: [{icon, label, sub}]} : voice / video / text formats */
  formats: (m) => {
    const items = m.items ?? [
      { icon: "mic", label: "Voice", sub: "Phone or browser" },
      { icon: "video", label: "Video", sub: "Face to face" },
      { icon: "message-square", label: "Text", sub: "SMS or WhatsApp" },
    ];
    const wave = Array.from({ length: 22 }, (_, k) => `<i style="display:block;width:3px;border-radius:2px;background:#34e39c;opacity:${0.5 + ((k * 7) % 5) / 10};height:${6 + ((k * 13) % 9) * 2.6}px"></i>`).join("");
    return `<div class="inner"><div class="ph"><span>${t(m.sub ?? "AI interview")}</span><span style="color:#34e39c">● Live</span></div><div class="pt">${t(m.heading ?? "Candidate's choice of format")}</div>
      <div style="display:flex;align-items:center;gap:3px;height:34px;margin:10px 0 4px">${wave}</div>
      ${items.map((i, k) => `<div class="li" style="${k === 0 ? "border-color:rgb(52 227 156 / 0.4);background:rgb(52 227 156 / 0.08)" : ""}"><span style="color:${k === 0 ? "#34e39c" : "#c9d3cc"}">${ic(i.icon, 15)}</span><span class="grow">${t(i.label)}</span><span style="font-size:11px;color:#8d978f">${t(i.sub)}</span></div>`).join("")}
    </div>`;
  },
  /** {time, label, heading?, sub?} : 24/7 clock */
  clock: (m) => {
    const ticks = Array.from({ length: 12 }, (_, k) => `<line x1="60" y1="8" x2="60" y2="${k % 3 === 0 ? 17 : 13}" stroke="${k % 3 === 0 ? "#f3f2ee" : "#5b645e"}" stroke-width="${k % 3 === 0 ? 2.4 : 1.4}" stroke-linecap="round" transform="rotate(${k * 30} 60 60)"/>`).join("");
    const [hh, mm] = String(m.time ?? "2:14").split(":").map(Number);
    return `<div class="inner" style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:18px 14px">
      <div class="ph" style="width:100%"><span>${t(m.sub ?? "Interviews completed")}</span><span style="color:#34e39c">24/7</span></div>
      <svg viewBox="0 0 120 120" width="150" height="150"><circle cx="60" cy="60" r="55" fill="#0d1210" stroke="rgb(255 255 255 / 0.12)"/><circle cx="60" cy="60" r="55" fill="none" stroke="#34e39c" stroke-width="3" stroke-dasharray="230 400" stroke-linecap="round" transform="rotate(-90 60 60)" opacity="0.9"/>${ticks}<line x1="60" y1="60" x2="60" y2="30" stroke="#f3f2ee" stroke-width="3.2" stroke-linecap="round" transform="rotate(${(hh % 12) * 30 + mm / 2} 60 60)"/><line x1="60" y1="60" x2="60" y2="18" stroke="#34e39c" stroke-width="2.2" stroke-linecap="round" transform="rotate(${mm * 6} 60 60)"/><circle cx="60" cy="60" r="4" fill="#f4ae45"/></svg>
      <div class="li" style="width:100%"><div class="check">${ic("check", 12)}</div><span class="grow">${t(m.label ?? "Completed")}</span><span class="v">${t(m.time ?? "2:14")} ${t(m.ampm ?? "AM")}</span></div>
    </div>`;
  },
  /** {heading, items: [{label, icon?}]} : vertical mini pipeline */
  steps: (m) => `
    <div class="inner"><div class="ph"><span>${t(m.sub ?? "Workflow")}</span></div><div class="pt">${t(m.heading)}</div>
      ${m.items.map((i, k) => `<div class="li" style="${k === m.items.length - 1 ? "border-color:rgb(52 227 156 / 0.4);background:rgb(52 227 156 / 0.08)" : ""}"><span style="color:${k === m.items.length - 1 ? "#34e39c" : "#c9d3cc"}">${ic(i.icon ?? "circle-dot", 15)}</span><span class="grow">${t(i.label)}</span><span style="font-family:'Geist Mono';font-size:10.5px;color:#8d978f">${String(k + 1).padStart(2, "0")}</span></div>`).join("")}
    </div>`,
  /** {value, label, sub?, items?: [string]} : one big number */
  stat: (m) => `
    <div class="inner" style="padding:18px 16px"><div class="ph"><span>${t(m.sub ?? "")}</span></div>
      <div style="font-family:'Bricolage';font-weight:700;font-size:58px;letter-spacing:-0.045em;line-height:1;margin-top:10px;background:linear-gradient(90deg,#34e39c,#b9ec6b 60%,#f6b74e);-webkit-background-clip:text;color:transparent">${t(m.value)}</div>
      <div style="font-size:13px;color:#c9d3cc;margin-top:8px;line-height:1.4">${t(m.label)}</div>
      ${(m.items ?? []).map((i) => `<div class="li"><div class="check">${ic("check", 12)}</div><span class="grow">${t(i)}</span></div>`).join("")}
    </div>`,
  /** {question, heading?, rows: [{name, score}]} : AI assistant chat */
  chat: (m) => `
    <div class="inner"><div class="ph"><span>${t(m.sub ?? "AI recruiting assistant")}</span></div>
      <div style="margin-top:10px;margin-left:auto;max-width:88%;padding:10px 12px;border-radius:14px 14px 4px 14px;background:#f3f2ee;color:#0f1110;font-size:12.5px;line-height:1.4">${t(m.question)}</div>
      <div style="margin-top:10px;max-width:92%;padding:10px 12px;border-radius:14px 14px 14px 4px;background:rgb(52 227 156 / 0.1);border:1px solid rgb(52 227 156 / 0.25);font-size:12px;color:#d3fbe7">${t(m.answer ?? "Here are your top matches:")}</div>
      ${(m.rows ?? []).map((r, k) => `<div class="li"><span style="font-family:'Geist Mono';font-size:11px;color:#8d978f">${k + 1}</span><span class="grow">${t(r.name)}</span><div class="bar" style="width:60px"><i style="width:${r.score}%"></i></div><span class="v">${t(r.display ?? r.score)}</span></div>`).join("")}
    </div>`,
  /** {heading, layers: [string]} : stacked layers (tech stack) */
  stack: (m) => `
    <div style="display:flex;flex-direction:column;gap:9px">
      ${m.layers.map((l, k) => `<div class="li" style="height:44px;margin:0;margin-left:${k * 10}px;margin-right:${(m.layers.length - 1 - k) * 10}px;${k === 0 ? "border-color:rgb(52 227 156 / 0.4);background:rgb(52 227 156 / 0.1)" : "background:rgb(18 22 20 / 0.9)"}"><span style="font-family:'Geist Mono';font-size:10.5px;color:#8d978f">L${m.layers.length - k}</span><span class="grow" style="font-weight:550">${t(l)}</span>${k === 0 ? markSvg(22) : `<span style="color:#5b645e">${ic("layers", 14)}</span>`}</div>`).join("")}
    </div>`,
  /** {heading, sub?, items: [{label, value, good?}]} : scorecard / metrics */
  scorecard: (m) => `
    <div class="inner"><div class="ph"><span>${t(m.sub ?? "Scorecard")}</span><span>${t(m.meta ?? "")}</span></div><div class="pt">${t(m.heading)}</div>
      ${m.items.map((i) => `<div class="li"><span class="grow">${t(i.label)}</span><span class="v" style="color:${i.good === false ? "#fbcf7e" : "#a6f5cd"}">${t(i.value)}</span></div>`).join("")}
    </div>`,
};

/**
 * Cover. spec: {title, highlight?, category, kicker?, motif: {type, ...}, pill?: {text, tone, icon}}
 * size: "cover" (800x420) or "banner" (720x378)
 */
function cover(spec, size) {
  const W = size === "banner" ? 720 : 800;
  const H = Math.round((W * 21) / 40);
  const s = W / 800;
  const motif = motifs[spec.motif?.type];
  if (!motif) throw new Error(`unknown cover motif "${spec.motif?.type}" (${Object.keys(motifs).join(", ")})`);
  const pill = spec.pill
    ? `<div class="pill ${spec.pill.tone ?? "gold"}" style="right:${34 * s}px;bottom:${30 * s}px">${spec.pill.icon ? ic(spec.pill.icon, 14) : ""}${t(spec.pill.text)}</div>`
    : "";
  return `<div class="cover frame" style="width:${W}px;height:${H}px">
    <div class="bg"></div><div class="grid-lines"></div><div class="noise"></div>
    <div class="logo" style="left:${40 * s}px;top:${32 * s}px">${logoSvg({ height: Math.round(24 * s), tone: "dark" })}</div>
    <div class="left" style="left:${40 * s}px;top:${88 * s}px;width:${408 * s}px;height:${H - 88 * s - 40 * s}px;gap:${14 * s}px">
      <div class="cat">${t(spec.category)}</div>
      <h1 data-fit style="font-size:${46 * s}px">${coverTitle(spec.title, spec.highlight)}</h1>
      ${spec.kicker ? `<div class="kicker" style="font-size:${14 * s}px">${t(spec.kicker)}</div>` : ""}
    </div>
    <div class="url" style="left:${40 * s}px;bottom:${26 * s}px">merithyre.ai/blog</div>
    <div class="panel" style="right:${34 * s}px;top:50%;transform:translateY(-50%);width:${290 * s}px">${motif(spec.motif)}</div>
    ${pill}
  </div>`;
}

// ---------------------------------------------------------------------------

/**
 * A plain image (for example a product screenshot) with no chrome around it.
 * src: "{{asset:file.webp}}" from scripts/blog-graphics/assets/. Options: width (px, default 720).
 */
templates.image = (spec) =>
  `<div class="frame" style="width:${spec.width ?? 720}px;padding:0;background:none;border:0;box-shadow:none"><img src="${spec.src}" alt="" style="display:block;width:100%;height:auto"></div>`;

export const TEMPLATE_NAMES = [...Object.keys(templates), "cover", "banner"];
export const MOTIF_NAMES = Object.keys(motifs);

/** Full HTML document for a spec. */
const ASSET_DIR = new URL("./assets/", import.meta.url);
const ASSET_TYPES = { webp: "image/webp", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", svg: "image/svg+xml" };

/** Replace {{asset:name.ext}} with a data URL of scripts/blog-graphics/assets/name.ext. */
async function resolveAssets(html) {
  const names = [...new Set([...html.matchAll(/\{\{asset:([\w.-]+)\}\}/g)].map((m) => m[1]))];
  for (const name of names) {
    const type = ASSET_TYPES[name.split(".").pop().toLowerCase()];
    if (!type) throw new Error(`unsupported asset type: ${name}`);
    const data = await readFile(new URL(name, ASSET_DIR)).catch(() => {
      throw new Error(`missing asset: scripts/blog-graphics/assets/${name}`);
    });
    html = html.replaceAll(`{{asset:${name}}}`, `data:${type};base64,${data.toString("base64")}`);
  }
  return html;
}

export async function documentFor(spec) {
  let inner;
  let css = BASE_CSS;
  if (spec.template === "cover" || spec.template === "banner") {
    inner = cover(spec, spec.template);
    css = DARK_CSS;
  } else {
    const fn = templates[spec.template];
    if (!fn) throw new Error(`unknown template "${spec.template}" (${TEMPLATE_NAMES.join(", ")})`);
    inner = fn(spec);
  }
  inner = await resolveAssets(await resolveIcons(inner));
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${inner}</body></html>`;
}

export { iconSvg };
