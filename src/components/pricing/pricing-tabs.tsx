"use client";

import { useState } from "react";
import { BriefcaseBusiness, Check, Gift } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { agencyPlan, inHousePlans, trialPlan, type Plan } from "@/content/pricing";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const tabs = [
  { id: "agency", label: "Staffing agencies" },
  { id: "inhouse", label: "In-house teams" },
] as const;
type TabId = (typeof tabs)[number]["id"];

function PlanCard({ plan, dark }: { plan: Plan; dark?: boolean }) {
  if (plan.trial) return <TrialCard plan={plan} />;
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[22px] border p-7 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-white/30 sm:p-8",
        plan.featured
          ? "border-white/30 bg-panel-2 shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)]"
          : "border-white/[0.14] bg-[#0e100f]/85 shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)] backdrop-blur-md",
      )}
    >
      {plan.tag && (
        <span className="absolute -top-3 left-7 rotate-[-3deg] rounded-md bg-mh-400 px-2.5 py-1 text-[11px] font-bold text-[#062012]">{plan.tag}</span>
      )}
      <h2 className="text-lg font-semibold tracking-[-0.02em] text-fg">{plan.name}</h2>
      <p className="mt-5 flex items-baseline gap-1.5">
        <span className="text-[52px] font-semibold leading-none tracking-[-0.05em] text-fg">${plan.price}</span>
        <span className="text-sm text-muted">{plan.unit}</span>
      </p>
      <p className="mt-4 min-h-[44px] text-[15px] leading-relaxed text-muted">{plan.blurb}</p>
      <ButtonLink
        href={plan.href ?? `${site.demoHref}&plan=${plan.segment}`}
        variant={plan.featured || dark ? "primary" : "secondary"}
        className="mt-6 w-full"
        arrow={plan.featured || dark}
      >
        {plan.cta}
      </ButtonLink>
      <FeatureList features={plan.features} />
    </article>
  );
}

function FeatureList({ features, className }: { features: string[]; className?: string }) {
  return (
    <ul className={cn("mt-8 space-y-3 border-t border-white/[0.07] pt-7", className)}>
      {features.map((f) => (
        <li key={f} className="flex gap-3 text-[15px] leading-snug text-fg/90">
          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-mh-400" />
          {f}
        </li>
      ))}
    </ul>
  );
}

/** The free trial: a lit card with three job-order slots, so "3 job orders" reads at a glance. */
function TrialCard({ plan }: { plan: Plan }) {
  return (
    <article className="group relative flex flex-col rounded-[22px] border border-sun-300/40 p-7 shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)] transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-sun-300/70 sm:p-8">
      {plan.tag && (
        <span className="absolute -top-3 left-7 z-10 rotate-[-3deg] rounded-md bg-sun-400 px-2.5 py-1 text-[11px] font-bold text-[#2a1a02]">{plan.tag}</span>
      )}
      <div aria-hidden className="bg-backdrop absolute inset-0 rounded-[22px] opacity-90" />
      <div aria-hidden className="absolute inset-0 rounded-[22px] bg-[linear-gradient(180deg,rgb(9_9_10/0.35),rgb(9_9_10/0.82)_55%)]" />
      <div className="relative flex flex-1 flex-col">
        <h2 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.02em] text-white">
          <Gift aria-hidden className="size-[18px] text-sun-300" />
          {plan.name}
        </h2>
        <p className="mt-5 flex items-baseline gap-1.5">
          <span className="text-[52px] font-semibold leading-none tracking-[-0.05em] text-white">${plan.price}</span>
          <span className="text-sm text-white/75">{plan.unit}</span>
        </p>
        <p className="mt-4 min-h-[44px] text-[15px] leading-relaxed text-white/80">{plan.blurb}</p>
        <div aria-hidden className="mt-5 grid grid-cols-3 gap-2">
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className="flex flex-col gap-2 rounded-xl border border-white/15 bg-black/30 p-2.5 backdrop-blur-sm transition-colors duration-300 group-hover:border-mh-400/40"
              style={{ transitionDelay: `${n * 60}ms` }}
            >
              <span className="flex items-center justify-between">
                <BriefcaseBusiness className="size-3.5 text-mh-300" />
                <span className="grid size-4 place-items-center rounded-full bg-mh-400 text-[#062012]">
                  <Check className="size-2.5" strokeWidth={3.5} />
                </span>
              </span>
              <span className="text-[11px] font-medium leading-tight text-white/85">Job order {n}</span>
            </span>
          ))}
        </div>
        <ButtonLink href={plan.href ?? site.trialHref} variant="primary" className="mt-6 w-full" arrow>
          {plan.cta}
        </ButtonLink>
        <FeatureList features={plan.features} className="border-white/15" />
      </div>
    </article>
  );
}

function SeatCalculator() {
  const [seats, setSeats] = useState(5);
  const total = seats * agencyPlan.price;
  const pct = ((seats - 1) / 49) * 100;
  return (
    <div className="flex flex-col rounded-[22px] border border-white/[0.14] bg-[#0e100f]/85 p-7 md:col-span-2 lg:col-span-1 shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)] backdrop-blur-md sm:p-8">
      <label htmlFor="seats" className="text-lg font-semibold tracking-[-0.02em] text-fg">
        How many recruiters on your desk?
      </label>
      <div className="mt-7 flex items-center gap-4">
        <input
          id="seats"
          type="range"
          min={1}
          max={50}
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
          aria-describedby="seat-total"
          className="h-2 flex-1 cursor-pointer appearance-none rounded-full accent-mh-400 [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-mh-400 [&::-moz-range-thumb]:bg-canvas [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-mh-400 [&::-webkit-slider-thumb]:bg-canvas"
          style={{ background: `linear-gradient(90deg, #34e39c ${pct}%, rgb(255 255 255 / 0.1) ${pct}%)` }}
        />
        <output htmlFor="seats" className="grid h-10 min-w-12 place-items-center rounded-xl border border-white/10 bg-white/[0.04] px-3 text-base font-semibold tabular-nums text-fg">
          {seats}
        </output>
      </div>
      <div id="seat-total" aria-live="polite" className="bg-backdrop relative mt-8 overflow-hidden rounded-2xl p-6">
        <div aria-hidden className="absolute inset-0 bg-black/45" />
        <p className="relative font-display text-[48px] font-bold leading-none tracking-[-0.04em] tabular-nums text-white">
          ${total.toLocaleString("en-US")}
        </p>
        <p className="relative mt-2 text-sm text-white/80">
          per month · ${agencyPlan.price} × {seats} recruiter{seats === 1 ? "" : "s"}
        </p>
      </div>
      <ul className="mt-7 flex-1 space-y-2.5 text-[15px] text-fg/90">
        {["No long-term contract", "Setup in under a day", "Bigger desk? Ask about enterprise volume pricing"].map((t) => (
          <li key={t} className="flex gap-3">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-mh-400" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PricingTabs() {
  const [tab, setTab] = useState<TabId>("agency");

  return (
    <div className="mx-auto max-w-[1180px]">
      <div className="flex justify-center">
        <div role="tablist" aria-label="Pricing for" className="relative grid grid-cols-2 rounded-full border border-white/20 bg-black/25 p-1 backdrop-blur-sm">
          <span
            aria-hidden
            className={cn(
              "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white transition-transform duration-300",
              tab === "inhouse" && "translate-x-full",
            )}
          />
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  const next = tab === "agency" ? "inhouse" : "agency";
                  setTab(next);
                  document.getElementById(`tab-${next}`)?.focus();
                }
              }}
              tabIndex={tab === t.id ? 0 : -1}
              className={cn(
                "relative z-10 h-10 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors sm:px-6",
                tab === t.id ? "text-[#03140b]" : "text-white/75 hover:text-white",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div id="panel-agency" role="tabpanel" aria-labelledby="tab-agency" hidden={tab !== "agency"} className="mt-12">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <PlanCard plan={trialPlan} />
          <PlanCard plan={agencyPlan} dark />
          <SeatCalculator />
        </div>
      </div>

      <div id="panel-inhouse" role="tabpanel" aria-labelledby="tab-inhouse" hidden={tab !== "inhouse"} className="mt-12">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[trialPlan, ...inHousePlans].map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>
      </div>

      <p className="mt-10 text-center text-sm text-subtle">Prices in USD · <span className="whitespace-nowrap">Free for 1 month on 3 job orders</span> · <span className="whitespace-nowrap">No per-role or per-hire fees</span> · <span className="whitespace-nowrap">No long-term contract</span></p>
    </div>
  );
}
