import { site } from "@/content/site";

/** What happens after someone gets in touch (contact page). */
export const contactSteps = [
  {
    title: "We reply within one business day",
    body: "Someone from our team gets back to you to answer your questions and set up a time.",
  },
  {
    title: "A 30-minute live demo on your role",
    body: "Bring a role you're hiring for. We run it through the full pipeline, from job post to Insights Report.",
  },
  {
    title: "Start free, or pick a plan",
    body: "Try it free for a month on 3 job orders, or go straight to a plan. Cancel any time.",
  },
];

/** "Who should I talk to?" cards. `topic` preselects the contact form's topic. */
export const contactRoutes = [
  {
    key: "sales",
    title: "Sales and demos",
    body: "See MeritHyre on a real role, get a quote or talk through plans for your team.",
    topic: "demo",
    cta: "Book a demo",
  },
  {
    key: "support",
    title: "Customer support",
    body: `Already using MeritHyre? Sign in to the app, or email ${site.contact.email} and we'll help.`,
    href: `mailto:${site.contact.email}`,
    cta: "Email support",
  },
  {
    key: "partners",
    title: "Partnerships",
    body: "ATS, job board, staffing network or reseller? Let's see how we can work together.",
    topic: "partnership",
    cta: "Talk partnerships",
  },
  {
    key: "careers",
    title: "Careers",
    body: "We're a small team. Tell us about yourself and what you'd like to work on.",
    topic: "careers",
    cta: "Get in touch",
  },
] as const;

export const contactFaqs: { q: string; a: string }[] = [
  {
    q: "How quickly will you get back to me?",
    a: "Within one business day. For anything urgent, call us on " + site.contact.phone + ".",
  },
  {
    q: "What happens in the demo?",
    a: "It takes 30 minutes. Bring a role you're hiring for and we'll run it through MeritHyre live: sourcing, screening, ranking and the AI interview, through to the Insights Report your team reviews.",
  },
  {
    q: "Can I try MeritHyre without a call?",
    a: "Yes. Start a free trial and use MeritHyre for one month on up to 3 job orders. Sign up with your work email and click the verification link we send.",
  },
  {
    q: "Does it work with our ATS?",
    a: "Yes. MeritHyre works with any ATS, CRM, HRIS or other tool you already use, or runs on its own. Setup takes under a day.",
  },
  {
    q: "How much does it cost?",
    a: "Plans start at $149 a month, or $119 a month billed annually, with no per-role or per-hire fees. Enterprise starts at $2,499 a month. See the pricing page for every plan.",
  },
  {
    q: "I'm already a customer. Where do I get help?",
    a: `Sign in to the MeritHyre app, or email ${site.contact.email} or call ${site.contact.phone}. We answer support requests within one business day.`,
  },
];
