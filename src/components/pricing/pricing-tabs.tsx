"use client";

import { useState } from "react";
import { BriefcaseBusiness, Building2, Check, Gift, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { enterprisePlan, paidPlans, planForUsers, trialPlan, usd, type Billing, type PaidPlan } from "@/content/pricing";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/*
 * The pricing block on /pricing/: a Monthly / Annual switch, the free trial and the three
 * self-serve plans, then Enterprise beside the "How many recruiters on your desk?" slider.
 * The slider recommends the smallest plan that fits and highlights its card.
 */

const enterpriseHref = `${site.demoHref}&plan=enterprise`;

function BillingSwitch({ billing, onChange }: { billing: Billing; onChange: (b: Billing) => void }) {
  const opts: { id: Billing; label: string }[] = [
    { id: "monthly", label: "Monthly" },
    { id: "annual", label: "Annual" },
  ];
  return (
    <div role="radiogroup" aria-label="Billing" className="relative grid grid-cols-2 rounded-full border border-white/20 bg-black/25 p-1 backdrop-blur-sm">
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white transition-transform duration-300",
          billing === "annual" && "translate-x-full",
        )}
      />
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={billing === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "relative z-10 flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-medium transition-colors sm:px-6",
            billing === o.id ? "text-[#03140b]" : "text-white/75 hover:text-white",
          )}
        >
          {o.label}
          {o.id === "annual" && (
            <span className={cn("rounded-full px-1.5 py-px text-[11px] font-bold", billing === "annual" ? "bg-mh-600 text-white" : "bg-mh-400 text-[#062012]")}>
              Save 20%
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

function FeatureList({ features, className }: { features: string[]; className?: string }) {
  return (
    <ul className={cn("mt-7 space-y-3 border-t border-white/[0.07] pt-6", className)}>
      {features.map((f) => (
        <li key={f} className="flex gap-3 text-[14.5px] leading-snug text-fg/90">
          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-mh-400" />
          {f}
        </li>
      ))}
    </ul>
  );
}

function PlanCard({ plan, billing, fits }: { plan: PaidPlan; billing: Billing; fits: boolean }) {
  const price = plan[billing];
  const yearly = plan.annual * 12;
  const saving = (plan.monthly - plan.annual) * 12;
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[22px] border p-7 shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)] transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 sm:p-8",
        plan.featured ? "border-white/30 bg-panel-2" : "border-white/[0.14] bg-[#0e100f]/85 backdrop-blur-md",
        fits ? "border-mh-400/70 ring-1 ring-mh-400/50" : "hover:border-white/30",
      )}
    >
      {(plan.tag || fits) && (
        <span className="absolute -top-3 left-7 flex gap-1.5">
          {plan.tag && <span className="rotate-[-3deg] rounded-md bg-mh-400 px-2.5 py-1 text-[11px] font-bold text-[#062012]">{plan.tag}</span>}
          {fits && <span className="rotate-[2deg] rounded-md bg-white px-2.5 py-1 text-[11px] font-bold text-[#0b0b0c]">Fits your desk</span>}
        </span>
      )}
      <h2 className="text-lg font-semibold tracking-[-0.02em] text-fg">{plan.name}</h2>
      <p className="mt-2 min-h-[44px] text-[14.5px] leading-relaxed text-muted">{plan.blurb}</p>
      <p className="mt-5 flex items-baseline gap-1">
        <span className="text-[46px] font-semibold leading-none tracking-[-0.05em] tabular-nums text-fg">{usd(price)}</span>
        <span className="text-sm text-muted">/ month</span>
      </p>
      <p className="mt-2 min-h-[40px] text-[13px] leading-snug text-muted">
        {billing === "annual" ? (
          <>
            {usd(yearly)} billed once a year
            <span className="block font-medium text-mh-300">You save {usd(saving)} a year</span>
          </>
        ) : (
          <>
            Billed monthly, cancel any time
            <span className="block">or {usd(plan.annual)} / month billed annually</span>
          </>
        )}
      </p>
      <ButtonLink href={site.trialHref} variant={plan.featured ? "primary" : "secondary"} className="mt-6 w-full" arrow={plan.featured}>
        Get started
      </ButtonLink>
      <FeatureList features={plan.features} />
    </article>
  );
}

/** The free trial: a lit card with three job-order slots, so "3 job orders" reads at a glance. */
function TrialCard() {
  const plan = trialPlan;
  return (
    <article className="group relative flex flex-col rounded-[22px] border border-sun-300/40 p-7 shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)] transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-sun-300/70 sm:p-8">
      <span className="absolute -top-3 left-7 z-10 rotate-[-3deg] rounded-md bg-sun-400 px-2.5 py-1 text-[11px] font-bold text-[#2a1a02]">{plan.tag}</span>
      <div aria-hidden className="bg-backdrop absolute inset-0 rounded-[22px] opacity-90" />
      <div aria-hidden className="absolute inset-0 rounded-[22px] bg-[linear-gradient(180deg,rgb(9_9_10/0.35),rgb(9_9_10/0.82)_55%)]" />
      <div className="relative flex flex-1 flex-col">
        <h2 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.02em] text-white">
          <Gift aria-hidden className="size-[18px] text-sun-300" />
          {plan.name}
        </h2>
        <p className="mt-2 min-h-[44px] text-[14.5px] leading-relaxed text-white/80">{plan.blurb}</p>
        <p className="mt-5 flex items-baseline gap-1">
          <span className="text-[46px] font-semibold leading-none tracking-[-0.05em] text-white">$0</span>
          <span className="text-sm text-white/75">{plan.unit}</span>
        </p>
        <div aria-hidden className="mt-3 grid grid-cols-3 gap-2">
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className="flex flex-col gap-1.5 rounded-xl border border-white/15 bg-black/30 p-2 backdrop-blur-sm transition-colors duration-300 group-hover:border-mh-400/40"
              style={{ transitionDelay: `${n * 60}ms` }}
            >
              <span className="flex items-center justify-between">
                <BriefcaseBusiness className="size-3.5 text-mh-300" />
                <span className="grid size-4 place-items-center rounded-full bg-mh-400 text-[#062012]">
                  <Check className="size-2.5" strokeWidth={3.5} />
                </span>
              </span>
              <span className="text-[11px] font-medium leading-tight text-white/85">Job {n}</span>
            </span>
          ))}
        </div>
        <ButtonLink href={plan.href} variant="sun" className="mt-6 w-full" arrow>
          {plan.cta}
        </ButtonLink>
        <FeatureList features={plan.features} className="border-white/15" />
      </div>
    </article>
  );
}

function EnterpriseCard({ fits }: { fits: boolean }) {
  const p = enterprisePlan;
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[22px] border bg-[#0e100f]/85 p-7 shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)] backdrop-blur-md transition-[translate,border-color] duration-300 hover:-translate-y-1 sm:p-8",
        fits ? "border-mh-400/70 ring-1 ring-mh-400/50" : "border-white/[0.14] hover:border-white/30",
      )}
    >
      {fits && <span className="absolute -top-3 left-7 rotate-[2deg] rounded-md bg-white px-2.5 py-1 text-[11px] font-bold text-[#0b0b0c]">Fits your desk</span>}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.02em] text-fg">
            <Building2 aria-hidden className="size-[18px] text-mh-300" />
            {p.name}
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{p.blurb}</p>
        </div>
        <p className="text-right">
          <span className="block text-[40px] font-semibold leading-none tracking-[-0.05em] text-fg">Custom</span>
          <span className="mt-1.5 block text-[13px] text-muted">From {usd(p.from)} / month · annual contract</span>
        </p>
      </div>
      <ul className="mt-7 grid gap-x-6 gap-y-3 border-t border-white/[0.07] pt-6 sm:grid-cols-2">
        {p.features.map((f) => (
          <li key={f} className="flex gap-3 text-[14.5px] leading-snug text-fg/90">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-mh-400" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-7">
        <ButtonLink href={enterpriseHref} variant="primary" className="w-full sm:w-fit" arrow>
          Talk to sales
        </ButtonLink>
      </div>
    </article>
  );
}

const MAX = 40;

function DeskSlider({ seats, onSeats, billing }: { seats: number; onSeats: (n: number) => void; billing: Billing }) {
  const plan = planForUsers(seats);
  const pct = ((seats - 1) / (MAX - 1)) * 100;
  const tiers = [
    ...paidPlans.map((p, i) => ({ id: p.id, name: p.name, range: `${i === 0 ? 1 : paidPlans[i - 1].users + 1}–${p.users}` })),
    { id: "enterprise", name: "Enterprise", range: `${paidPlans[paidPlans.length - 1].users + 1}+` },
  ];
  const active = plan?.id ?? "enterprise";
  const perSeat = plan ? Math.round(plan[billing] / seats) : null;
  return (
    <div className="flex flex-col rounded-[22px] border border-white/[0.14] bg-[#0e100f]/85 p-7 shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)] backdrop-blur-md sm:p-8">
      <label htmlFor="seats" className="text-lg font-semibold tracking-[-0.02em] text-fg">
        How many recruiters on your desk?
      </label>
      <div className="mt-6 flex items-center gap-4">
        <input
          id="seats"
          type="range"
          min={1}
          max={MAX}
          value={seats}
          onChange={(e) => onSeats(Number(e.target.value))}
          aria-describedby="seat-total"
          aria-valuetext={seats >= MAX ? `${MAX} or more recruiters` : `${seats} recruiter${seats === 1 ? "" : "s"}`}
          className="h-2 flex-1 cursor-pointer appearance-none rounded-full accent-mh-400 [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-mh-400 [&::-moz-range-thumb]:bg-canvas [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-mh-400 [&::-webkit-slider-thumb]:bg-canvas"
          style={{ background: `linear-gradient(90deg, #34e39c ${pct}%, rgb(255 255 255 / 0.1) ${pct}%)` }}
        />
        <output htmlFor="seats" className="grid h-10 min-w-12 place-items-center rounded-xl border border-white/10 bg-white/[0.04] px-3 text-base font-semibold tabular-nums text-fg">
          {seats >= MAX ? `${MAX}+` : seats}
        </output>
      </div>
      <ol aria-hidden className="mt-4 grid grid-cols-4 gap-1.5 text-center text-[11px]">
        {tiers.map((t) => (
          <li
            key={t.id}
            className={cn(
              "rounded-lg border px-1 py-1.5 transition-colors duration-300",
              t.id === active ? "border-mh-400/60 bg-mh-400/15 text-mh-100" : "border-white/[0.08] text-subtle",
            )}
          >
            <span className="block font-semibold">{t.name}</span>
            <span className="block tabular-nums">{t.range} users</span>
          </li>
        ))}
      </ol>
      <div id="seat-total" aria-live="polite" className="bg-backdrop relative mt-6 overflow-hidden rounded-2xl p-6">
        <div aria-hidden className="absolute inset-0 bg-black/45" />
        <p className="relative flex items-center gap-2 text-sm font-medium text-white/85">
          <Sparkles aria-hidden className="size-4 text-sun-300" />
          Recommended: {plan ? plan.name : enterprisePlan.name}
        </p>
        {plan ? (
          <>
            <p className="relative mt-2 font-display text-[44px] font-bold leading-none tracking-[-0.04em] tabular-nums text-white">
              {usd(plan[billing])}
              <span className="ml-1 text-base font-medium tracking-normal text-white/75">/ month</span>
            </p>
            <p className="relative mt-2 text-sm text-white/80">
              {billing === "annual" ? "Billed annually" : "Billed monthly"} · up to {plan.users} users · about {usd(perSeat ?? 0)} per recruiter
            </p>
          </>
        ) : (
          <>
            <p className="relative mt-2 font-display text-[44px] font-bold leading-none tracking-[-0.04em] text-white">Custom</p>
            <p className="relative mt-2 text-sm text-white/80">From {usd(enterprisePlan.from)} / month · unlimited users and jobs</p>
          </>
        )}
      </div>
      <ButtonLink href={plan ? site.trialHref : enterpriseHref} variant={plan ? "sun" : "primary"} className="mt-6 w-full" arrow>
        {plan ? "Start a Free Trial" : "Talk to sales"}
      </ButtonLink>
    </div>
  );
}

export function PricingTabs() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [seats, setSeats] = useState(5);
  const fit = planForUsers(seats)?.id ?? "enterprise";

  return (
    <div className="mx-auto max-w-[1180px]">
      <div className="flex justify-center">
        <BillingSwitch billing={billing} onChange={setBilling} />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <TrialCard />
        {paidPlans.map((p) => (
          <PlanCard key={p.id} plan={p} billing={billing} fits={fit === p.id} />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <EnterpriseCard fits={fit === "enterprise"} />
        <DeskSlider seats={seats} onSeats={setSeats} billing={billing} />
      </div>

      <p className="mt-10 text-center text-sm text-subtle">
        Prices in USD · <span className="whitespace-nowrap">Annual billing saves about 20%</span> ·{" "}
        <span className="whitespace-nowrap">No per-role or per-hire fees</span> ·{" "}
        <span className="whitespace-nowrap">Free for 1 month on 3 job orders</span>
      </p>
    </div>
  );
}
