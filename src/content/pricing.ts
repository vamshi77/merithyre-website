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
 * Pricing, matching the billing page in the MeritHyre app (Starter, Growth, Scale,
 * Enterprise, plus monthly add-ons). Change prices here and the pricing page, the
 * recruiter slider, the "from $…" copy and the structured data all follow.
 */

/** Free credit every new account gets to try MeritHyre. */
export const trialCredit = 10;

/** The free trial: $10 of credit to spend on any feature. */
export const trialPlan = {
  name: "Free Trial",
  price: 0,
  credit: trialCredit,
  unit: "to start",
  blurb: `Get $${trialCredit} in free credit and spend it on any feature, on your own real roles.`,
  cta: "Start a Free Trial",
  href: "https://app.merithyre.ai/",
  tag: `$${trialCredit} free credit`,
  features: [
    "Every feature, on your own roles",
    "AI sourcing, screening & ranking",
    "AI voice, video & text interviews",
    "Candidate Insights Reports",
    "Connects to the tools you already use",
    "Approved as soon as your work email is verified",
  ],
};

/** Monthly or annual billing. Annual is about 20% less than paying monthly. */
export type Billing = "monthly" | "annual";

export type PaidPlan = {
  id: "starter" | "growth" | "scale";
  name: string;
  blurb: string;
  /** Price per month when billed monthly. */
  monthly: number;
  /** Effective price per month when billed annually (charged once a year). */
  annual: number;
  /** Users included; the recruiter slider recommends the smallest plan that fits. */
  users: number;
  tag?: string;
  featured?: boolean;
  features: string[];
};

/** Self-serve plans. */
export const paidPlans: PaidPlan[] = [
  {
    id: "starter",
    name: "Starter",
    blurb: "Solo recruiters and early-stage teams hiring their first roles.",
    monthly: 149,
    annual: 119,
    users: 2,
    features: [
      "2 users · 5 active jobs",
      "Up to 1,000 candidates in your database",
      "3M AI tokens / month (resumes, questions, in-app chat)",
      "300 video screening minutes / month",
      "500 SMS and 5,000 emails / month",
      "1 phone number",
      "Email support, 48-hour SLA (business hours)",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    blurb: "Growing in-house teams running 10 to 30 roles at once.",
    monthly: 449,
    annual: 359,
    users: 10,
    tag: "Most popular",
    featured: true,
    features: [
      "10 users · 25 active jobs",
      "Up to 10,000 candidates in your database",
      "15M AI tokens / month",
      "900 video minutes / month",
      "2,000 SMS, 2,000 WhatsApp and 50,000 emails / month",
      "3 phone numbers",
      "1 native ATS connector with two-way sync",
      "Priority email support, 24-hour SLA",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    blurb: "Mid-market companies with continuous, high-volume hiring.",
    monthly: 1199,
    annual: 959,
    users: 30,
    features: [
      "30 users · 100 active jobs",
      "Up to 50,000 candidates in your database",
      "40M AI tokens / month",
      "2,500 video minutes / month",
      "6,000 SMS, 6,000 WhatsApp and 200,000 emails / month",
      "10 phone numbers",
      "ATS connector (expandable) with custom field mapping",
      "Dedicated email support, 4-hour SLA",
    ],
  },
];

/** Sold through sales on an annual contract. */
export const enterprisePlan = {
  id: "enterprise" as const,
  name: "Enterprise",
  blurb: "Global enterprises, RPOs and staffing agencies.",
  from: 2499,
  features: [
    "Unlimited users and jobs",
    "100M AI tokens / month, with custom usage limits",
    "Volume-discounted usage",
    "Custom ATS and HRIS integrations",
    "Signed DPA and MSA available",
    "White-glove onboarding",
    "Priority support, 1-hour SLA",
  ],
};

/** Recurring add-ons, bought in the app on top of any plan. Prices per month. */
export const addOns = [
  { name: "Additional phone number", detail: "1 extra phone number", price: 12 },
  { name: "SMS messages pack", detail: "1,000 extra SMS messages", price: 40 },
  { name: "AI tokens pack", detail: "5,000,000 extra AI tokens", price: 60 },
  { name: "Video minutes pack", detail: "500 extra video minutes", price: 80 },
];

/** The lowest list prices, for "from" copy around the site. */
export const fromPrice = { monthly: paidPlans[0].monthly, annual: paidPlans[0].annual };

/** The smallest self-serve plan that fits `users`, or null when only Enterprise does. */
export function planForUsers(users: number) {
  return paidPlans.find((p) => users <= p.users) ?? null;
}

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
    q: "How much does annual billing save?",
    a: "About 20%. Billed annually, Starter is $119 a month ($1,428 a year) instead of $149, Growth is $359 instead of $449, and Scale is $959 instead of $1,199.",
  },
  {
    q: "Is there a contract?",
    a: "Not on Starter, Growth or Scale: pay monthly and cancel any time, or pay annually to save about 20%. Enterprise is sold on an annual contract.",
  },
  {
    q: "Which plan is right for a staffing agency?",
    a: "Pick by the size of your desk. Starter includes 2 users, Growth 10 and Scale 30. Larger agencies and RPOs usually choose Enterprise, with unlimited users and jobs.",
  },
  {
    q: "What if we need more messages, minutes or AI tokens?",
    a: "Add a monthly add-on in the app: 1,000 SMS for $40, 500 video minutes for $80, 5M AI tokens for $60, or an extra phone number for $12. Or move up a plan.",
  },
  {
    q: "Are there per-role or per-hire fees?",
    a: "No. You pay the plan price, plus any add-ons you choose, with no per-role or per-hire fees.",
  },
  {
    q: "Do we need an ATS?",
    a: "No. MeritHyre runs standalone. Growth includes a native ATS connector with two-way sync, Scale adds custom field mapping, and Enterprise gets custom ATS and HRIS integrations.",
  },
  {
    q: "How long does setup take?",
    a: "Under a day. Connect your ATS (or don't), configure a role, and the pipeline starts working right away.",
  },
];
