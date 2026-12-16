import {
  FileCheck2,
  History,
  Lock,
  Mic,
  ScanSearch,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";

/*
 * Pricing: one plan with every feature, and a free trial that is $10 of credit to spend
 * on any feature. Change the numbers here and the pricing page, the homepage trial
 * section, the "$149/month" copy and the structured data all follow.
 */

/** Free credit every new account gets to try MeritHyre. */
export const trialCredit = 10;

export const trialPlan = {
  name: "Free Trial",
  price: 0,
  credit: trialCredit,
  blurb: `Get $${trialCredit} in free credit and spend it on any feature, on your own real roles.`,
  cta: "Start a Free Trial",
  href: "https://app.merithyre.ai/",
  tag: `$${trialCredit} free credit`,
  features: [
    "AI sourcing, screening & ranking",
    "AI voice, video & text interviews",
    "Candidate Insights Reports",
    "Connects to the tools you already use",
    "Approved as soon as your work email is verified",
  ],
};

/** The one paid plan: every feature, billed monthly. */
export const plan = {
  name: "MeritHyre",
  price: 149,
  blurb: "Every feature, for every hire. One simple monthly price.",
  features: [
    "AI sourcing from job boards, with the JD drafted for you",
    "AI screening & ranking on your own criteria",
    "AI voice, video & text interviews, 24/7",
    "Candidate Insights Reports for every applicant",
    "Human approval gate and full audit trail",
    "Connects to your ATS, CRM or HRIS",
    "SMS, WhatsApp and email outreach",
    "Email support",
  ],
};

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export const includedEverywhere: { title: string; body: string; icon: LucideIcon }[] = [
  { title: "AI sourcing", body: "Boards scanned and JD drafted for you", icon: ScanSearch },
  { title: "Screening & ranking", body: "Your criteria, applied to everyone", icon: SlidersHorizontal },
  { title: "AI interviews", body: "Voice, video or text, any hour", icon: Mic },
  { title: "Insights Reports", body: "Transcript, scores, strengths, gaps", icon: FileCheck2 },
  { title: "Human approval gate", body: "Nothing advances without you", icon: Lock },
  { title: "Audit trail", body: "Every score and decision logged", icon: History },
];

export const pricingFaqs: { q: string; a: string }[] = [
  {
    q: "Is there a free trial?",
    a: `Yes. Every new account gets $${trialCredit} in free credit to spend on any feature. Sign up with your work email, click the verification link we send, and your trial is approved automatically.`,
  },
  {
    q: "What do I get for $149 a month?",
    a: "Everything. Sourcing, screening and ranking, AI voice, video and text interviews, Candidate Insights Reports, outreach, integrations and the full audit trail. There are no feature tiers.",
  },
  {
    q: "Is there a contract?",
    a: "No. You pay $149 a month and can cancel any time.",
  },
  {
    q: "Are there per-role or per-hire fees?",
    a: "No. You pay $149 a month, with no per-role or per-hire fees.",
  },
  {
    q: "Do we need an ATS?",
    a: "No. MeritHyre runs standalone, or connects to the ATS, CRM or HRIS you already use.",
  },
  {
    q: "We're a large team. Can we get custom terms?",
    a: "Yes. Talk to sales about volume, custom integrations, a signed DPA or MSA, and onboarding for your team.",
  },
  {
    q: "How long does setup take?",
    a: "Under a day. Connect your ATS (or don't), configure a role, and the pipeline starts working right away.",
  },
];
