import { BadgeCheck, Briefcase, Check, Gift, MailCheck, Plus, Rocket } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/content/site";
import { trialPlan } from "@/content/pricing";

const steps = [
  { icon: Rocket, title: "Request it", body: "Name, company and work email." },
  { icon: MailCheck, title: "Verify your email", body: "Click the link we send you." },
  { icon: BadgeCheck, title: "Approved automatically", body: "Start on your first role." },
];

/** The first four trial features read as the "what you get" list; the rest are about sign-up. */
const included = trialPlan.features.slice(0, 4);

const roles = [
  { title: "Forklift Operator", meta: "186 screened · 12 AI interviews" },
  { title: "Warehouse Shift Lead", meta: "Shortlist ready · 3 to approve" },
];

/** Decorative "trial wallet": the $10 credit and the roles it is running on. No per-use prices shown. */
function TrialPass() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[420px] lg:mx-0">
      <div className="rotate-[2deg] rounded-[24px] border border-white/10 bg-[#0e0f11]/92 p-5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)] transition-[rotate] duration-500 ease-out hover:rotate-0 sm:p-6">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-sun-400 text-[#2b1c04]">
              <Gift className="size-[18px]" />
            </span>
            <span className="leading-tight">
              <span className="block font-semibold text-fg">Free Trial</span>
              <span className="block text-xs text-muted">Every feature · $0</span>
            </span>
          </span>
          <span className="rounded-full bg-mh-400/15 px-2.5 py-1 text-xs font-medium text-mh-300">Active</span>
        </div>

        <div className="mt-5 flex items-baseline justify-between text-xs text-muted">
          <span>Free credit</span>
          <span className="font-display text-lg font-bold tabular-nums text-fg">${trialPlan.credit}.00</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-[72%] rounded-full bg-[linear-gradient(90deg,var(--color-mh-400),var(--color-sun-400))]" />
        </div>

        <p className="mt-5 text-xs text-muted">Running on</p>
        <ul className="mt-2 space-y-1.5">
          {roles.map((r) => (
            <li key={r.title} className="flex items-center gap-3 rounded-xl bg-white/[0.05] px-3 py-2.5 text-[13px]">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-white/80">
                <Briefcase className="size-3.5" />
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate font-medium text-fg">{r.title}</span>
                <span className="block truncate text-xs text-muted">{r.meta}</span>
              </span>
              <Check className="size-4 shrink-0 text-mh-300" strokeWidth={3} />
            </li>
          ))}
          <li className="flex items-center gap-3 rounded-xl border border-dashed border-white/15 px-3 py-2.5 text-[13px] text-muted">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/[0.04]">
              <Plus className="size-3.5" />
            </span>
            Add another role
          </li>
        </ul>
      </div>
      <div className="relative -mt-4 ml-6 flex w-fit -rotate-[4deg] items-center gap-2 rounded-full bg-sun-400 px-4 py-2.5 text-sm font-semibold text-[#2a1a02] shadow-[0_20px_40px_-16px_rgb(0_0_0/0.7)] transition-[rotate,scale] duration-500 ease-out hover:rotate-0 hover:scale-105">
        <Gift className="size-4" />
        ${trialPlan.credit} free credit
      </div>
    </div>
  );
}

/**
 * Free trial offer on the homepage: placed right after the customer results, where a
 * reader who is convinced wants a no-risk way to try it. Mirrors the trial card on
 * the pricing page (amber edge over the backdrop).
 */
export function FreeTrial() {
  return (
    <section id="free-trial" aria-labelledby="free-trial-title" className="px-5 py-14 sm:px-6 sm:py-20">
      <div className="reveal relative mx-auto max-w-[1180px] overflow-hidden rounded-[32px] border border-sun-300/35 px-6 py-12 shadow-[0_50px_120px_-60px_rgb(246_183_78/0.45)] sm:px-12 sm:py-16 lg:px-14">
        <div aria-hidden className="bg-backdrop absolute inset-0 opacity-90" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(110deg,rgb(9_9_10/0.88)_0%,rgb(9_9_10/0.7)_50%,rgb(9_9_10/0.35)_100%)]" />

        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
          <div>
            <p className="text-[15px] font-medium text-sun-300">Free trial</p>
            <h2
              id="free-trial-title"
              className="mt-3 font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white"
            >
              Try it on your real roles.
              <br />
              $10 on us.
            </h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">
              Get ${trialPlan.credit} in free credit and spend it on any feature, on your own job orders. No contract, and
              nothing to install.
            </p>

            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {included.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[15px] text-white/90">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sun-400/20 text-sun-300">
                    <Check aria-hidden className="size-3" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <ol className="mt-9 grid gap-3 border-t border-white/10 pt-7 sm:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/[0.07] text-mh-300">
                    <s.icon aria-hidden className="size-[18px]" />
                  </span>
                  <span className="leading-snug">
                    <span className="block text-xs text-white/55">Step {i + 1}</span>
                    <span className="block text-sm font-semibold text-white">{s.title}</span>
                    <span className="block text-xs text-white/65">{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={site.trialHref} size="lg" variant="sun" arrow>
                Start a Free Trial
              </ButtonLink>
              <ButtonLink href="/pricing/" size="lg" variant="secondary" className="border-white/30 bg-black/20 backdrop-blur-sm">
                Compare plans
              </ButtonLink>
            </div>
          </div>

          <TrialPass />
        </div>
      </div>
    </section>
  );
}
