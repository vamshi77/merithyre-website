import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, CalendarCheck, Handshake, LifeBuoy, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { TopicLink } from "@/components/contact/topic-link";
import { Faq } from "@/components/sections/faq";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactFaqs, contactRoutes, contactSteps } from "@/content/contact";
import { PageHero } from "@/components/sections/page-hero";
import { Swash } from "@/components/ui/swash";
import { Glow } from "@/components/ui/decor";
import { ContactHeroChips } from "@/components/sections/heading-chips";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { abs, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Book a Demo or Contact MeritHyre",
  absoluteTitle: true,
  description:
    "Book a 30-minute live demo of MeritHyre on a real role, or ask us anything. Call 650-374-4160 or email support@merithyre.ai. We reply within one business day.",
  path: "/contact-us/",
});

const routeIcons = { sales: CalendarCheck, support: LifeBuoy, partners: Handshake, careers: Sparkles } as const;

// Directions only make sense once there's a street address (more than the city line).
const hasStreet = site.contact.address.length > 1;
const mapsHref = hasStreet
  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`MeritHyre, ${site.contact.address.join(", ")}`)}`
  : undefined;

const options = [
  {
    icon: CalendarCheck,
    title: "Book a live demo",
    body: "30 minutes. A real role. The full pipeline, from job post to Insights Report.",
    href: "#form",
    cta: "Use the form",
  },
  { icon: Mail, title: "Email", body: "Product questions, pricing, partnerships, anything else.", href: `mailto:${site.contact.email}`, cta: site.contact.email },
  { icon: Phone, title: "Phone", body: "Call us with any question.", href: site.contact.phoneHref, cta: site.contact.phone },
  { icon: MapPin, title: "Office", body: site.contact.address.join(", "), href: mapsHref, cta: mapsHref ? "Get directions" : undefined },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            type: "ContactPage",
            path: "/contact-us/",
            name: "Contact MeritHyre",
            description: "Book a 30-minute live demo of MeritHyre on a real role, or ask us anything.",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact-us/" },
          ]),
          {
            "@type": "FAQPage",
            "@id": `${abs("/contact-us/")}#faq`,
            mainEntity: contactFaqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        )}
      />
      <PageHero
        decor={<ContactHeroChips />}
        eyebrow="Contact"
        title={<Swash>Let&apos;s talk.</Swash>}
        body="Book a demo, ask a product question or talk partnerships. We're a small team and we respond to everything."
      />
      <section className="relative px-5 pb-24 sm:px-6 sm:pb-32">
        <Glow color="teal" className="right-0 top-10 h-[520px] w-[720px]" />
        <div className="relative mx-auto grid max-w-[1100px] grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <ul className="grid content-start gap-3">
            {options.map((o) => (
              <li key={o.title} className="card group flex gap-4 p-5 transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/20">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-mh-300 transition-[scale,background-color] duration-300 group-hover:scale-110 group-hover:bg-mh-400/15">
                  <o.icon aria-hidden className="size-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-[15px] font-semibold text-fg">{o.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{o.body}</p>
                  {o.href && o.cta && (
                    <a
                      href={o.href}
                      {...(o.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="mt-2 inline-block break-all text-sm font-medium text-mh-300 hover:text-mh-200"
                    >
                      {o.cta}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <ContactForm />
        </div>
      </section>

      {/* What happens next */}
      <section aria-labelledby="next-steps-title" className="px-5 pb-24 sm:px-6 sm:pb-32">
        <div className="mx-auto max-w-[1100px]">
          <div className="reveal max-w-2xl">
            <p className="text-[15px] font-medium text-mh-300">What happens next</p>
            <h2 id="next-steps-title" className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.035em] text-fg">
              From hello to your first shortlist.
            </h2>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {contactSteps.map((s, i) => (
              <li key={s.title} className="reveal card relative overflow-hidden p-6" style={{ transitionDelay: `${i * 80}ms` }}>
                <span aria-hidden className="absolute -right-2 -top-6 font-display text-[110px] font-bold leading-none text-white/[0.04]">
                  {i + 1}
                </span>
                <span className="grid size-9 place-items-center rounded-full bg-mh-400/15 text-sm font-bold text-mh-300">{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em] text-fg">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who to talk to */}
      <section aria-labelledby="routes-title" className="px-5 pb-24 sm:px-6 sm:pb-32">
        <div className="mx-auto max-w-[1100px]">
          <div className="reveal max-w-2xl">
            <p className="text-[15px] font-medium text-mh-300">Who should I talk to?</p>
            <h2 id="routes-title" className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.035em] text-fg">
              Pick the right team. Get the right answer.
            </h2>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contactRoutes.map((r, i) => {
              const Icon = routeIcons[r.key];
              const linkCls = "mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-mh-300 transition-colors hover:text-mh-200";
              return (
                <li
                  key={r.key}
                  className="reveal card group flex flex-col p-6 transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/20"
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-mh-300 transition-[scale,background-color] duration-300 group-hover:scale-110 group-hover:bg-mh-400/15">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold text-fg">{r.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{r.body}</p>
                  {"topic" in r ? (
                    <TopicLink topic={r.topic} className={linkCls}>
                      {r.cta}
                      <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </TopicLink>
                  ) : (
                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                      <a href={r.href} className={linkCls.replace("mt-5 ", "")}>
                        {r.cta}
                        <ArrowRight aria-hidden className="size-3.5" />
                      </a>
                      <a href={site.loginHref} className={linkCls.replace("mt-5 ", "")}>
                        Sign in
                        <ArrowUpRight aria-hidden className="size-3.5" />
                      </a>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-label="Frequently asked questions" className="px-5 pb-28 sm:px-6 sm:pb-36">
        <div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title="Before you reach out."
              body="Quick answers to what people ask us most. Anything else, just send it over."
            />
            {(() => {
              const body = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-mh-300">
                    <MapPin aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold text-fg">Based in San Jose, California</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">
                      {hasStreet
                        ? site.contact.address.map((line) => (
                            <span key={line} className="block">
                              {line}
                            </span>
                          ))
                        : "In the heart of Silicon Valley."}
                    </span>
                    {mapsHref && (
                      <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-mh-300 group-hover:text-mh-200">
                        Open in Google Maps
                        <ArrowUpRight aria-hidden className="size-3.5" />
                      </span>
                    )}
                  </span>
                </>
              );
              const cls = "reveal card group mt-8 flex max-w-sm items-start gap-4 p-5 transition-[border-color] duration-300";
              return mapsHref ? (
                <a href={mapsHref} target="_blank" rel="noreferrer" className={`${cls} hover:border-white/20`}>
                  {body}
                </a>
              ) : (
                <div className={cls}>{body}</div>
              );
            })()}
          </div>
          <div className="reveal">
            <Faq items={contactFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
