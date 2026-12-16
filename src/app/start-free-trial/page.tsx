import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/content/site";

/*
 * Sign-up now happens in the MeritHyre app. This page stays so old and shared
 * /start-free-trial/ links keep working: it sends visitors straight on to the app
 * (meta refresh, works without JavaScript) and shows a button if that is blocked.
 */
export const metadata: Metadata = {
  title: "Start a Free Trial",
  description: "Start your free MeritHyre trial: one month free on up to 3 job orders, with AI sourcing, screening, ranking and interviews.",
  robots: { index: false, follow: true },
  alternates: { canonical: site.trialHref },
};

export default function StartFreeTrialPage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${site.trialHref}`} />
      <PageHero
        eyebrow="Free trial"
        title="Taking you to MeritHyre…"
        body="Free for one month on up to 3 of your job orders. If nothing happens, use the button below."
      >
        <ButtonLink href={site.trialHref} size="lg" variant="sun" arrow className="mt-9">
          Start a Free Trial
        </ButtonLink>
      </PageHero>
    </>
  );
}
