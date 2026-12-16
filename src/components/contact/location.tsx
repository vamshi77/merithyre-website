import { ArrowUpRight, Clock, Globe2, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { FacebookIcon, LinkedInIcon, XIcon, YouTubeIcon } from "@/components/ui/social-icons";
import { site } from "@/content/site";

/*
 * "Where to find us" on the contact page: every way to reach the team, next to a map.
 * The map shows site.contact.address. While that is only the city, it shows the city;
 * add the street line in src/content/site.ts and the pin and directions become exact.
 */

const hasStreet = site.contact.address.length > 1;
const query = hasStreet ? `MeritHyre, ${site.contact.address.join(", ")}` : site.contact.address.join(", ");
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=${hasStreet ? 16 : 11}&output=embed`;

const socials = [
  { href: site.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: site.socials.x, label: "X", Icon: XIcon },
  { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: site.socials.youtube, label: "YouTube", Icon: YouTubeIcon },
];

type Row = { icon: LucideIcon; label: string; value: React.ReactNode; note?: string };

const rows: Row[] = [
  {
    icon: MapPin,
    label: "Office",
    value: (
      <>
        {site.contact.address.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
        <a
          href={mapsHref}
          target="_blank"
          rel="noreferrer"
          className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-mh-300 hover:text-mh-200"
        >
          Open in Google Maps
          <ArrowUpRight aria-hidden className="size-3.5" />
        </a>
      </>
    ),
  },
  {
    icon: Phone,
    label: "Phone",
    value: (
      <a href={site.contact.phoneHref} className="hover:text-mh-200">
        {site.contact.phone}
      </a>
    ),
    note: "Call us with any question",
  },
  {
    icon: Mail,
    label: "Email",
    value: (
      <a href={`mailto:${site.contact.email}`} className="break-all hover:text-mh-200">
        {site.contact.email}
      </a>
    ),
    note: "Product questions, pricing, partnerships, anything else",
  },
  { icon: Clock, label: "Response time", value: "Within one business day" },
  { icon: Globe2, label: "Time zone", value: "Pacific Time (PT)" },
];

export function ContactLocation() {
  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-4 px-5 pb-24 sm:px-6 sm:pb-32">
      <div className="mx-auto max-w-[1100px]">
        <div className="reveal max-w-2xl">
          <p className="text-[15px] font-medium text-mh-300">Where to find us</p>
          <h2 id="location-title" className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.035em] text-fg">
            San Jose, California.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">
            Our team is based in San Jose, in the heart of Silicon Valley. Call, email or send a message, and a person gets back to you within one
            business day.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {/* Contact details */}
          <div className="reveal card flex flex-col p-6 sm:p-7">
            <dl className="divide-y divide-white/[0.07]">
              {rows.map((r) => (
                <div key={r.label} className="flex gap-4 py-4 first:pt-0">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-mh-300">
                    <r.icon aria-hidden className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[13px] font-medium text-subtle">{r.label}</dt>
                    <dd className="mt-0.5 text-[16px] font-medium text-fg">{r.value}</dd>
                    {r.note && <dd className="mt-0.5 text-sm text-muted">{r.note}</dd>}
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
              <p className="text-sm text-muted">Follow MeritHyre</p>
              <ul className="flex gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`MeritHyre on ${label}`}
                      className="grid size-10 place-items-center rounded-full border border-white/10 text-muted transition-[color,border-color,translate,background-color] duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.05] hover:text-fg"
                    >
                      <Icon className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Map */}
          <div className="reveal card relative min-h-[360px] overflow-hidden p-0 lg:min-h-0">
            {/* Shown while the map loads (or if it's blocked): a street grid with a pin. */}
            <div aria-hidden className="absolute inset-0 bg-[#0f1112]">
              <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:44px_44px]" />
              <div className="absolute inset-0 [background:linear-gradient(28deg,transparent_47%,rgb(255_255_255/0.07)_47.5%,rgb(255_255_255/0.07)_49%,transparent_49.5%),linear-gradient(-62deg,transparent_58%,rgb(255_255_255/0.06)_58.5%,rgb(255_255_255/0.06)_60%,transparent_60.5%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_50%_50%,rgb(52_227_156/0.14),transparent_70%)]" />
              <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-mh-400/20 ring-8 ring-mh-400/10">
                <MapPin className="size-6 text-mh-300" />
              </span>
            </div>
            <iframe
              title={`Map of ${site.contact.address.join(", ")}`}
              src={embedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0 [filter:invert(0.9)_hue-rotate(180deg)_saturate(0.7)_brightness(0.95)]"
            />
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2.5 rounded-full border border-white/10 bg-[#121315]/90 py-1.5 pl-1.5 pr-4 shadow-[0_14px_30px_-14px_rgb(0_0_0/0.9)] backdrop-blur">
              <span className="grid size-7 place-items-center rounded-full bg-mh-400/15 text-mh-300">
                <MapPin aria-hidden className="size-4" />
              </span>
              <span className="text-sm font-medium text-fg">MeritHyre · {site.contact.address[site.contact.address.length - 1]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
