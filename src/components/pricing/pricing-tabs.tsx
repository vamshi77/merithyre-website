import { Building2, Check, Gift } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { plan, trialPlan, usd } from "@/content/pricing";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/*
 * The pricing block on /pricing/: two cards, the free trial ($10 of credit) and the one
 * plan with every feature, then a slim line for teams that want custom terms.
 */

const salesHref = `${site.demoHref}&plan=enterprise`;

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

/** The free trial: a lit card with a "credit" meter, so "$10 to spend" reads at a glance. */
function TrialCard() {
  const t = trialPlan;
  return (
    <article className="group relative flex flex-col rounded-[22px] border border-sun-300/40 p-7 shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)] transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-sun-300/70 sm:p-8">
      <span className="absolute -top-3 left-7 z-10 rotate-[-3deg] rounded-md bg-sun-400 px-2.5 py-1 text-[11px] font-bold text-[#2a1a02]">{t.tag}</span>
      <div aria-hidden className="bg-backdrop absolute inset-0 rounded-[22px] opacity-90" />
      <div aria-hidden className="absolute inset-0 rounded-[22px] bg-[linear-gradient(180deg,rgb(9_9_10/0.35),rgb(9_9_10/0.82)_55%)]" />
      <div className="relative flex flex-1 flex-col">
        <h2 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.02em] text-white">
          <Gift aria-hidden className="size-[18px] text-sun-300" />
          {t.name}
        </h2>
        <p className="mt-2 min-h-[44px] text-[14.5px] leading-relaxed text-white/80">{t.blurb}</p>
        <p className="mt-5 flex items-baseline gap-1">
          <span className="text-[46px] font-semibold leading-none tracking-[-0.05em] text-white">$0</span>
          <span className="text-sm text-white/75">to start</span>
        </p>
        <div aria-hidden className="mt-4 rounded-xl border border-white/15 bg-black/30 p-3 backdrop-blur-sm">
          <span className="flex items-baseline justify-between text-[12px] text-white/75">
            <span>Free credit</span>
            <span className="font-semibold tabular-nums text-sun-200">{usd(t.credit)}.00</span>
          </span>
          <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/10">
            <span className="block h-full w-full origin-left rounded-full bg-[linear-gradient(90deg,var(--color-mh-400),var(--color-sun-400))] transition-transform duration-700 ease-out group-hover:scale-x-[0.82]" />
          </span>
          <span className="mt-2 block text-[11px] text-white/60">Spend it on sourcing, screening or interviews</span>
        </div>
        <ButtonLink href={t.href} variant="sun" className="mt-6 w-full" arrow>
          {t.cta}
        </ButtonLink>
        <FeatureList features={t.features} className="border-white/15" />
      </div>
    </article>
  );
}

function PlanCard() {
  return (
    <article className="relative flex flex-col rounded-[22px] border border-mh-400/50 bg-panel-2 p-7 shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)] ring-1 ring-mh-400/30 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-mh-400/80 sm:p-8">
      <span className="absolute -top-3 left-7 rotate-[-3deg] rounded-md bg-mh-400 px-2.5 py-1 text-[11px] font-bold text-[#062012]">Every feature included</span>
      <h2 className="text-lg font-semibold tracking-[-0.02em] text-fg">{plan.name}</h2>
      <p className="mt-2 min-h-[44px] text-[14.5px] leading-relaxed text-muted">{plan.blurb}</p>
      <p className="mt-5 flex items-baseline gap-1">
        <span className="text-[46px] font-semibold leading-none tracking-[-0.05em] tabular-nums text-fg">{usd(plan.price)}</span>
        <span className="text-sm text-muted">/ month</span>
      </p>
      <p className="mt-2 text-[13px] leading-snug text-muted">Billed monthly, cancel any time</p>
      <ButtonLink href={site.trialHref} variant="primary" className="mt-6 w-full" arrow>
        Get started
      </ButtonLink>
      <FeatureList features={plan.features} />
    </article>
  );
}

export function PricingTabs() {
  return (
    <div className="mx-auto max-w-[920px]">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <TrialCard />
        <PlanCard />
      </div>

      <div className="mt-4 flex flex-col items-start gap-4 rounded-[22px] border border-white/[0.14] bg-[#0e100f]/85 p-6 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <p className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-mh-300">
            <Building2 aria-hidden className="size-5" />
          </span>
          <span>
            <span className="block text-[16px] font-semibold text-fg">Large team or agency?</span>
            <span className="mt-0.5 block text-sm text-muted">Custom terms, integrations and onboarding for your whole desk.</span>
          </span>
        </p>
        <ButtonLink href={salesHref} variant="secondary" className="w-full shrink-0 sm:w-fit" arrow>
          Talk to sales
        </ButtonLink>
      </div>

      <p className="mt-10 text-center text-sm text-subtle">
        Prices in USD · <span className="whitespace-nowrap">One plan, every feature</span> ·{" "}
        <span className="whitespace-nowrap">No per-role or per-hire fees</span> ·{" "}
        <span className="whitespace-nowrap">{usd(trialPlan.credit)} free credit to start</span>
      </p>
    </div>
  );
}
