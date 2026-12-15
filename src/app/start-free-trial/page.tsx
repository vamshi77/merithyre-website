import type { Metadata } from "next";
import { MailCheck, MousePointerClick, Rocket } from "lucide-react";
import { TrialForm } from "@/components/trial/trial-form";
import { PageHero } from "@/components/sections/page-hero";
import { Swash } from "@/components/ui/swash";
import { Glow } from "@/components/ui/decor";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

const description =
  "Try MeritHyre free for one month on up to 3 job orders. Sign up with your work email, verify it from the link we send, and your trial is approved automatically.";

export const metadata: Metadata = pageMetadata({
  title: "Free Trial: AI Recruiting Software for 1 Month",
  description,
  path: "/start-free-trial/",
});

const steps = [
  { icon: Rocket, title: "Request your trial", body: "Tell us your name, company and work email." },
  { icon: MailCheck, title: "Verify your work email", body: "Click the link in the email we send you." },
  {
    icon: MousePointerClick,
    title: "Approved automatically",
    body: "Your trial is approved the moment your email is verified. Run it on up to 3 job orders for a month.",
  },
];

export default function StartFreeTrialPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/start-free-trial/", name: "Start a Free Trial", description }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Start a Free Trial", path: "/start-free-trial/" },
          ]),
        )}
      />
      <PageHero
        eyebrow="Free trial"
        title={
          <>
            See MeritHyre <Swash>in real time.</Swash>
          </>
        }
        body="Free for one month on up to 3 of your job orders. Sign up with your work email, verify it from the link we send, and your trial is approved automatically."
      />
      <section className="relative px-5 pb-24 sm:px-6 sm:pb-32">
        <Glow color="teal" className="right-0 top-10 h-[520px] w-[720px]" />
        <div className="relative mx-auto grid max-w-[1100px] grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="grid content-start gap-3">
            <ol className="grid gap-3">
              {steps.map((s, i) => (
                <li key={s.title} className="card group flex gap-4 p-5 transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/20">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-mh-300 transition-[scale,background-color] duration-300 group-hover:scale-110 group-hover:bg-mh-400/15">
                    <s.icon aria-hidden className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-[15px] font-semibold text-fg">
                      <span className="mr-1.5 font-mono text-xs text-mh-300">{String(i + 1).padStart(2, "0")}</span>
                      {s.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="px-1 pt-2 text-sm leading-relaxed text-subtle">
              Prefer a guided tour first?{" "}
              <a href={site.demoHref} className="font-medium text-mh-300 hover:text-mh-200">
                Book a 30-minute live demo
              </a>
              .
            </p>
          </div>
          <TrialForm />
        </div>
      </section>
    </>
  );
}
