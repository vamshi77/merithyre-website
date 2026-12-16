import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { InlineScript } from "@/components/ui/inline-script";

/*
 * The 1.5-second homepage intro: applicants arrive, a scan line reads them, and the
 * best three become a ranked shortlist. Then the demo card takes over.
 *
 * It never blocks the page: the headline and buttons are readable and clickable from
 * the first frame. It plays once per browsing session, on a full page load of the
 * homepage, and not at all for people who ask their device for reduced motion.
 * The timeline lives in globals.css under "Homepage intro".
 */

const STORAGE_KEY = "mh-intro";
const PLAY_MS = 1700; // the intro is 1.5 s; the attribute is cleared just after it ends

/** Must be the first child of the hero <section> (it marks its parent element). */
export function HeroIntroScript() {
  return (
    <InlineScript
      html={`(function(){try{var s=document.currentScript&&document.currentScript.parentElement;if(!s||sessionStorage.getItem("${STORAGE_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem("${STORAGE_KEY}","1");s.setAttribute("data-intro","play");setTimeout(function(){s.removeAttribute("data-intro")},${PLAY_MS})}catch(e){}})()`}
    />
  );
}

/** Applicants as dots: [left %, top %]. Picked ones light up as the scan passes. */
const dots: { x: number; y: number; picked?: boolean }[] = [
  { x: 12, y: 30 },
  { x: 24, y: 62 },
  { x: 31, y: 24, picked: true },
  { x: 38, y: 78 },
  { x: 45, y: 46 },
  { x: 52, y: 18 },
  { x: 57, y: 66, picked: true },
  { x: 64, y: 34 },
  { x: 70, y: 82 },
  { x: 76, y: 52, picked: true },
  { x: 83, y: 22 },
  { x: 88, y: 70 },
  { x: 18, y: 84 },
  { x: 92, y: 42 },
  { x: 8, y: 58 },
  { x: 48, y: 88 },
];

const shortlist = [
  { rank: 1, initials: "MR", name: "Maya R.", role: "Registered Nurse · ICU", score: 96 },
  { rank: 2, initials: "JK", name: "Jordan K.", role: "Registered Nurse · ER", score: 93 },
  { rank: 3, initials: "PS", name: "Priya S.", role: "Registered Nurse · Med-Surg", score: 91 },
];

const v = (vars: Record<string, string>) => vars as CSSProperties;
const SCAN_START = 0.35;
const SCAN_DURATION = 0.5;

export function HeroIntroScene() {
  return (
    <div
      aria-hidden
      className="intro-scene pointer-events-none absolute inset-x-0 top-0 aspect-[4/5] overflow-hidden rounded-[28px] border border-white/25 bg-[linear-gradient(150deg,rgb(255_255_255/0.18),rgb(255_255_255/0.05)_45%,rgb(246_183_78/0.14))] shadow-[0_50px_120px_-50px_rgb(0_0_0/0.9)] backdrop-blur-md sm:aspect-[16/13]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_120%,rgb(0_0_0/0.45),transparent_60%)]" />

      {/* Status line: "Screening…" turns into "Shortlist ready". */}
      <div className="absolute left-5 top-5 flex items-center gap-2.5 sm:left-6 sm:top-6">
        <span className="relative grid size-2.5 place-items-center">
          <span className="intro-ping absolute inset-0 rounded-full bg-mh-300" />
          <span className="relative size-2.5 rounded-full bg-mh-300" />
        </span>
        <span className="relative h-5 text-sm font-medium text-white">
          <span className="intro-label-a absolute left-0 top-0 whitespace-nowrap">Screening 248 applicants</span>
          <span className="intro-label-b absolute left-0 top-0 inline-flex items-center gap-1.5 whitespace-nowrap text-mh-200">
            <Check className="size-4" />
            Shortlist ready
          </span>
        </span>
      </div>

      {/* Applicants */}
      <div className="absolute inset-x-6 bottom-[10%] top-[18%]">
        {dots.map((d, i) => (
          <span
            key={i}
            className={d.picked ? "intro-dot intro-dot-picked" : "intro-dot"}
            style={v({
              left: `${d.x}%`,
              top: `${d.y}%`,
              "--d": `${(0.04 + (i % 8) * 0.04).toFixed(2)}s`,
              "--h": `${(SCAN_START + (SCAN_DURATION * d.x) / 100).toFixed(2)}s`,
            })}
          />
        ))}
        {/* Scan line, sweeping left to right */}
        <div className="intro-scan absolute inset-y-[-6%] left-0 w-full">
          <span className="absolute inset-y-0 left-0 w-[2px] rounded-full bg-mh-300 shadow-[0_0_24px_4px_rgb(52_227_156/0.55)]" />
          <span className="absolute inset-y-0 right-full w-24 bg-[linear-gradient(90deg,transparent,rgb(52_227_156/0.16))]" />
        </div>
      </div>

      {/* Ranked shortlist */}
      <ol className="absolute inset-x-5 top-1/2 flex -translate-y-1/2 flex-col gap-2.5 sm:inset-x-10">
        {shortlist.map((c, i) => (
          <li
            key={c.rank}
            className="intro-row flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0d1a14]/80 p-2.5 pr-3 shadow-[0_18px_40px_-22px_rgb(0_0_0/0.9)] sm:p-3"
            style={v({ "--d": `${(0.88 + i * 0.1).toFixed(2)}s` })}
          >
            <span
              className={
                c.rank === 1
                  ? "grid size-7 shrink-0 place-items-center rounded-full bg-sun-400 text-xs font-bold text-[#2b1c04]"
                  : "grid size-7 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-bold text-white"
              }
            >
              {c.rank}
            </span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mh-400/20 text-[13px] font-semibold text-mh-200 ring-1 ring-mh-400/30">
              {c.initials}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-white">{c.name}</span>
              <span className="block truncate text-xs text-white/60">{c.role}</span>
            </span>
            <span className="shrink-0 rounded-full bg-mh-400/15 px-2.5 py-1 text-xs font-semibold text-mh-200 ring-1 ring-mh-400/30">
              {c.score}% match
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
