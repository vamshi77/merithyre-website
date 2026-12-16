import type { CSSProperties } from "react";
import {
  Blocks,
  Check,
  Clock,
  ListOrdered,
  Mic,
  ScanSearch,
  Search,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { InlineScript } from "@/components/ui/inline-script";
import { LogoMark } from "./logo";

/*
 * Full-screen preloader, 1.5 s, that tells the MeritHyre story: candidates fly into the
 * ring around the icon, a counter screens 248 applicants, the pipeline lights up from
 * Source to Shortlist, and on wide screens four selling points float around it.
 * Then the screen fades away to the page.
 *
 * It shows once per browsing session, on the first full page load (any page), and is
 * skipped for people who ask their device for reduced motion. With JavaScript off it
 * never shows. The inline script runs before the rest of the page is parsed, so the
 * page underneath never flashes first. Timeline: "Preloader" in globals.css.
 */

const STORAGE_KEY = "mh-preloaded";
const PLAY_MS = 1600; // 1.5 s on screen; hidden for good just after the fade ends

const v = (vars: Record<string, string>) => vars as CSSProperties;

/** Candidates: where each starts (px from the ring's centre, on wide screens) and when. */
const chips = [
  { initials: "MR", x: -640, y: 20, d: 0.05, tone: "mint" },
  { initials: "JK", x: 620, y: -40, d: 0.1, tone: "white" },
  { initials: "AL", x: -260, y: -380, d: 0.14, tone: "white" },
  { initials: "PS", x: 280, y: 360, d: 0.18, tone: "sun" },
  { initials: "DN", x: -560, y: -300, d: 0.06, tone: "white" },
  { initials: "TO", x: 560, y: 300, d: 0.12, tone: "mint" },
  { initials: "EB", x: 240, y: -390, d: 0.2, tone: "white" },
  { initials: "SK", x: -300, y: 380, d: 0.16, tone: "white" },
] as const;

const chipTone = {
  mint: "bg-mh-400/20 text-mh-200 ring-mh-400/40",
  white: "bg-white/10 text-white/85 ring-white/20",
  sun: "bg-sun-400/20 text-sun-200 ring-sun-400/40",
};

const pipeline: { icon: LucideIcon; label: string }[] = [
  { icon: Search, label: "Source" },
  { icon: ScanSearch, label: "Screen" },
  { icon: Mic, label: "AI interview" },
  { icon: ListOrdered, label: "Rank" },
  { icon: Check, label: "Shortlist" },
];
const STEP_START = 0.15;
const STEP_GAP = 0.2;

/** Selling points around the centre (wide screens only). */
const cards: { icon: LucideIcon; title: string; sub: string; cx: number; cy: number; d: number }[] = [
  { icon: Mic, title: "AI interviews", sub: "Voice, video & text", cx: -430, cy: -150, d: 0.2 },
  { icon: Clock, title: "Job post to shortlist", sub: "in hours, not weeks", cx: 430, cy: -150, d: 0.3 },
  { icon: ShieldCheck, title: "Human approval", sub: "on every decision", cx: -430, cy: 150, d: 0.4 },
  { icon: Blocks, title: "Works with your ATS", sub: "and the tools you use", cx: 430, cy: 150, d: 0.5 },
];

export function Preloader() {
  return (
    // data-play is set by the script below before the first paint, so React must accept it.
    <div id="mh-preloader" aria-hidden suppressHydrationWarning>
      <InlineScript
        html={`(function(){try{var el=document.currentScript&&document.currentScript.parentElement;if(!el||sessionStorage.getItem("${STORAGE_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem("${STORAGE_KEY}","1");el.setAttribute("data-play","");setTimeout(function(){el.removeAttribute("data-play")},${PLAY_MS})}catch(e){}})()`}
      />
      <div className="preload-glow" />
      <div className="preload-grid" />
      <div className="preload-scan" />

      {cards.map((c) => (
        <div
          key={c.title}
          className="preload-card w-[230px] items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.05] p-3.5 shadow-[0_24px_50px_-28px_rgb(0_0_0/0.95)]"
          style={v({ "--cx": `${c.cx}px`, "--cy": `${c.cy}px`, "--d": `${c.d}s` })}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mh-400/15 text-mh-300 ring-1 ring-mh-400/25">
            <c.icon className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-white">{c.title}</span>
            <span className="block text-[13px] text-white/60">{c.sub}</span>
          </span>
        </div>
      ))}

      <div className="preload-content">
        {chips.map((c) => (
          <span
            key={c.initials}
            className={`preload-chip grid size-10 place-items-center rounded-full text-[13px] font-semibold ring-1 ${chipTone[c.tone]}`}
            style={v({ "--x": `${c.x}px`, "--y": `${c.y}px`, "--d": `${c.d}s` })}
          >
            {c.initials}
          </span>
        ))}

        <div className="relative grid size-[140px] place-items-center">
          <svg viewBox="0 0 140 140" className="absolute inset-0 size-full -rotate-90">
            <defs>
              <linearGradient id="preload-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#34e39c" />
                <stop offset="0.65" stopColor="#34e39c" />
                <stop offset="1" stopColor="#f6b74e" />
              </linearGradient>
            </defs>
            <circle cx="70" cy="70" r="64" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="3" />
            <circle
              className="preload-ring"
              cx="70"
              cy="70"
              r="64"
              fill="none"
              stroke="url(#preload-ring)"
              strokeWidth="3"
              strokeLinecap="round"
              pathLength={1}
            />
          </svg>
          <span className="preload-mark">
            <LogoMark size={72} />
          </span>
        </div>

        <p className="mt-6 text-[15px] font-medium text-white/80">
          <span className="preload-count font-display text-lg font-bold tabular-nums text-white" /> applicants screened
        </p>

        {/* Pipeline */}
        <ol className="relative mt-6 grid w-[min(360px,88vw)] grid-cols-5">
          <span className="absolute inset-x-[10%] top-[17px] h-px bg-white/10" />
          <span className="preload-track absolute inset-x-[10%] top-[17px] h-px bg-[linear-gradient(90deg,#34e39c,#34e39c_70%,#f6b74e)]" />
          {pipeline.map((s, i) => {
            const last = i === pipeline.length - 1;
            const d = { "--d": `${(STEP_START + i * STEP_GAP).toFixed(2)}s` };
            return (
              <li
                key={s.label}
                className={`preload-step flex flex-col items-center gap-2 text-[11.5px] font-medium sm:text-xs${last ? " preload-step-last" : ""}`}
                style={v(d)}
              >
                <span className="preload-step-dot relative grid size-9 place-items-center rounded-full border">
                  <s.icon className="size-4" />
                </span>
                {s.label}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
