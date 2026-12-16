import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  Contact,
  Mail,
  Megaphone,
  MessageSquare,
  Plus,
  Video,
  type LucideIcon,
} from "lucide-react";
import { LogoMark } from "@/components/layout/logo";
import { SectionHeading } from "@/components/ui/section-heading";
import { Glow } from "@/components/ui/decor";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** Tool categories around the hub, in grid order (the centre cell is the logo). */
const tools: { label: string; icon: LucideIcon }[] = [
  { label: "ATS", icon: BriefcaseBusiness },
  { label: "Job boards", icon: Megaphone },
  { label: "CRM", icon: Contact },
  { label: "Calendar", icon: CalendarDays },
  { label: "HRIS", icon: Building2 },
  { label: "Email", icon: Mail },
  { label: "SMS & chat", icon: MessageSquare },
  { label: "Video calls", icon: Video },
];

// Centres of the eight outer cells of a 3x3 grid, in a 300-unit box.
const ends = [
  [50, 50], [150, 50], [250, 50],
  [50, 150], [250, 150],
  [50, 250], [150, 250], [250, 250],
];

const points = ["Two-way sync, no double entry", "No migration project", "Live in under a day"];

function Hub() {
  const cells = [...tools.slice(0, 4), null, ...tools.slice(4)];
  return (
    <div aria-hidden className="bg-backdrop relative overflow-hidden rounded-[28px] p-4 sm:p-7">
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgb(9_9_10/0.25),rgb(9_9_10/0.7))]" />
      <div className="relative">
        <svg viewBox="0 0 300 300" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {ends.map(([x, y], k) => (
            <g key={k}>
              <line x1="150" y1="150" x2={x} y2={y} stroke="rgb(255 255 255 / 0.16)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <line
                x1="150"
                y1="150"
                x2={x}
                y2={y}
                stroke="#34e39c"
                strokeWidth="1.6"
                strokeDasharray="3 9"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className="animate-dash-flow"
                style={{ animationDelay: `${k * -0.35}s` }}
              />
            </g>
          ))}
        </svg>
        <div className="relative grid grid-cols-3 gap-3 sm:gap-5">
          {cells.map((tool, k) =>
            tool ? (
              <div
                key={tool.label}
                className="group/tool flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-white/12 bg-[#0e1210]/90 p-2 text-center shadow-[0_20px_40px_-24px_rgb(0_0_0/0.9)] backdrop-blur-sm transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-mh-400/50 sm:gap-2.5"
              >
                <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-mh-300 sm:size-11">
                  <tool.icon className="size-[18px] sm:size-5" />
                </span>
                <span className="text-[12px] font-semibold leading-tight text-fg sm:text-sm">{tool.label}</span>
                <span className="hidden items-center gap-1 text-[10.5px] text-mh-200/80 sm:flex">
                  <span className="size-1.5 rounded-full bg-mh-400 shadow-[0_0_8px_#34e39c]" />
                  Synced
                </span>
              </div>
            ) : (
              <div key={`hub-${k}`} className="relative grid aspect-square place-items-center">
                <span className="absolute inset-[8%] animate-ping rounded-[28%] border border-mh-400/30 [animation-duration:2.8s]" />
                <span className="absolute inset-[14%] rounded-[30%] bg-mh-400/15 blur-xl" />
                <span className="relative rounded-[22%] shadow-[0_0_0_6px_rgb(52_227_156/0.12),0_24px_50px_-16px_rgb(52_227_156/0.55)]">
                  <LogoMark size={72} className="size-14 sm:size-[72px]" />
                </span>
              </div>
            ),
          )}
        </div>
      </div>
      <p className="relative mt-5 flex items-center justify-center gap-2 text-[13px] font-medium text-white/85">
        <span className="grid size-5 place-items-center rounded-full bg-white/15">
          <Plus className="size-3" />
        </span>
        Any other tool your team already uses
      </p>
    </div>
  );
}

/** "Works with any tool": the integrations USP, without naming vendors. */
export function Integrations({ className }: { className?: string }) {
  return (
    <section id="integrations" aria-labelledby="integrations-title" className={cn("relative px-5 py-14 sm:px-6 sm:py-20", className)}>
      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <Glow color="teal" className="-left-40 top-0 h-[420px] w-[560px]" />
        <div>
          <SectionHeading
            align="left"
            eyebrow="Integrations"
            title={<span id="integrations-title">Works with any tool on the market.</span>}
            body="Your ATS, CRM, HRIS, job boards, calendars, email and chat. MeritHyre connects to the stack you already run, so nothing gets replaced. Or run it on its own."
          />
          <ul className="reveal mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[15px] text-fg/90">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mh-400/15 text-mh-300">
                  <Check aria-hidden className="size-3.5" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="reveal mt-9 flex flex-wrap gap-3">
            <ButtonLink href={site.trialHref} variant="sun" arrow>
              Start a Free Trial
            </ButtonLink>
            <ButtonLink href={`${site.demoHref}&about=integrations`} variant="secondary">
              Ask about your stack
            </ButtonLink>
          </div>
        </div>
        <div className="reveal">
          <Hub />
        </div>
      </div>
    </section>
  );
}
