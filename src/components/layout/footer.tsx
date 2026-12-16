import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo, LogoOutline } from "./logo";
import { FacebookIcon, LinkedInIcon, XIcon, YouTubeIcon } from "@/components/ui/social-icons";
import { footerNav } from "@/content/navigation";
import { regulations, site } from "@/content/site";

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const cls = "-my-1.5 inline-block py-1.5 text-sm text-muted underline-offset-4 transition-colors hover:text-fg hover:underline hover:decoration-white/30";
  return href.startsWith("http") ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Footer() {
  const socials = [
    { href: site.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: site.socials.x, label: "X", Icon: XIcon },
    { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.socials.youtube, label: "YouTube", Icon: YouTubeIcon },
  ];
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#040505]">
      <div className="mx-auto max-w-[1180px] px-5 pt-16 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)]">
          <div>
            <Logo height={30} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              AI-native recruitment automation, built by a team that spent 20 years running a staffing agency.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-muted">
              <li className="flex items-center gap-2.5">
                <Phone aria-hidden className="size-4 text-mh-400" />
                <a href={site.contact.phoneHref} className="-my-2 inline-block py-2 hover:text-fg">
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail aria-hidden className="size-4 text-mh-400" />
                <a href={`mailto:${site.contact.email}`} className="-my-2 inline-block py-2 hover:text-fg">
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden className="mt-0.5 size-4 text-mh-400" />
                <span>
                  {site.contact.address.map((line, i) => (
                    <span key={line} className="block">
                      {line}
                      {i < site.contact.address.length - 1 && <span className="sr-only">, </span>}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((col) => (
              <div key={col.title}>
                {/* Not a heading: footer columns repeat on every page and would crowd the page outline. */}
                <p className="text-[13px] font-medium text-fg">{col.title}</p>
                <ul aria-label={col.title} className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <FooterLink href={l.href}>{l.label}</FooterLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-8">
          <span className="mr-2 text-xs text-subtle">Built for</span>
          {regulations.map((r) => (
            <span key={r.name} className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
              {r.name}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="text-[13px] text-subtle">
            © {site.copyrightYear} MeritHyre. All rights reserved.
          </p>
          <ul className="flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={`MeritHyre on ${label}`}
                  className="grid size-9 place-items-center rounded-full border border-white/10 text-muted transition-[color,border-color,translate,background-color] duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.05] hover:text-fg"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <LogoOutline className="mt-14 sm:mt-20" />
      </div>
    </footer>
  );
}
