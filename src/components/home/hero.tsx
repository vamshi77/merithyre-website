import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Blocks, ShieldCheck, UsersRound } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Swash } from "@/components/ui/swash";
import { Stats } from "@/components/sections/stats";
import { site } from "@/content/site";
import { DemoStage } from "./demo-stage";
import { HeroIntroScene, HeroIntroScript } from "./hero-intro";

const badges = [
  { icon: Blocks, text: "Works with any tool" },
  { icon: ShieldCheck, text: "Built for NYC LL144" },
  { icon: UsersRound, text: "Founded by recruiters" },
];

/** Start time of an intro entrance, in seconds (see "Homepage intro" in globals.css). */
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero({ stats }: { stats: readonly { value: string; label: string }[] }) {
  return (
    // data-intro is set by HeroIntroScript before the first paint, so React must accept it.
    <section suppressHydrationWarning className="relative px-5 pb-16 pt-10 sm:px-6 sm:pt-16 lg:pb-24">
      <HeroIntroScript />
      <div aria-hidden className="bg-hero pointer-events-none absolute inset-x-0 -top-40 bottom-0" />

      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <ul className="intro-rise flex flex-wrap gap-1.5" style={delay(0.05)}>
            {badges.map((b) => (
              <li
                key={b.text}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-2.5 py-1.5 text-[13px] font-medium text-white backdrop-blur-sm"
              >
                <b.icon aria-hidden className="size-3.5 text-mh-200" />
                {b.text}
              </li>
            ))}
          </ul>

          <h1 className="intro-lift mt-8 font-display text-[clamp(2.9rem,6vw,5.2rem)] font-bold leading-[0.97] tracking-[-0.04em] text-white">
            Hire at machine speed.
            <br />
            Decide like <Swash>a human.</Swash>
          </h1>

          <p style={delay(0.2)} className="intro-rise mt-8 max-w-[34rem] text-lg leading-relaxed text-white/80 sm:text-xl sm:leading-relaxed">
            MeritHyre sources, screens, ranks and interviews every applicant overnight, then hands your team a decision-ready
            shortlist. You make every call.
          </p>

          <div style={delay(0.3)} className="intro-rise mt-10 flex flex-wrap gap-3">
            <ButtonLink href={site.demoHref} size="lg" arrow>
              Book a demo
            </ButtonLink>
            <ButtonLink href="/#how-it-works" size="lg" variant="glass">
              See how it works
            </ButtonLink>
          </div>
          <div style={delay(0.4)} className="intro-rise mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-white/65">
            <Link
              href={site.trialHref}
              className="group inline-flex items-center gap-2 rounded-full bg-sun-400/15 py-1 pl-1 pr-3 font-medium text-sun-200 ring-1 ring-sun-400/35 transition-colors hover:bg-sun-400/25 hover:text-white"
            >
              <span className="rounded-full bg-sun-400 px-2 py-0.5 text-xs font-bold text-[#2b1c04]">Free</span>
              Try it for 1 month on 3 job orders
              <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <span>Then from $149/month · Cancel any time</span>
          </div>
        </div>

        <div className="relative">
          <div className="intro-stage">
            <DemoStage />
          </div>
          <HeroIntroScene />
        </div>
      </div>

      <div style={delay(0.5)} className="intro-rise relative mx-auto mt-16 max-w-[1180px] lg:mt-24">
        <Stats items={stats} />
      </div>
    </section>
  );
}
