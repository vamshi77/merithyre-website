import { Check } from "lucide-react";
import { InlineScript } from "@/components/ui/inline-script";
import { LogoMark } from "./logo";

/*
 * Full-screen preloader, 1.5 s: the app icon inside a progress ring while the caption
 * steps through what MeritHyre does, then the screen fades away to the page.
 *
 * It shows once per browsing session, on the first full page load (any page), and is
 * skipped for people who ask their device for reduced motion. With JavaScript off it
 * never shows. The inline script runs before the rest of the page is parsed, so the
 * page underneath never flashes first. Timeline: "Preloader" in globals.css.
 */

const STORAGE_KEY = "mh-preloaded";
const PLAY_MS = 1600; // 1.5 s on screen; hidden for good just after the fade ends

const steps = [
  { text: "Sourcing candidates", cls: "preload-step-1" },
  { text: "Screening & ranking", cls: "preload-step-2" },
  { text: "Shortlist ready", cls: "preload-step-3", done: true },
];

export function Preloader() {
  return (
    // data-play is set by the script below before the first paint, so React must accept it.
    <div id="mh-preloader" aria-hidden suppressHydrationWarning>
      <InlineScript
        html={`(function(){try{var el=document.currentScript&&document.currentScript.parentElement;if(!el||sessionStorage.getItem("${STORAGE_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem("${STORAGE_KEY}","1");el.setAttribute("data-play","");setTimeout(function(){el.removeAttribute("data-play")},${PLAY_MS})}catch(e){}})()`}
      />
      <div className="preload-glow" />
      <div className="preload-content">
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

        <div className="relative mt-7 h-6 w-64 text-center text-[15px] font-medium tracking-[-0.01em]">
          {steps.map((s) => (
            <span
              key={s.text}
              className={`${s.cls} absolute inset-x-0 top-0 inline-flex items-center justify-center gap-1.5 ${s.done ? "text-mh-200" : "text-white/80"}`}
            >
              {s.done && <Check className="size-4" />}
              {s.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
