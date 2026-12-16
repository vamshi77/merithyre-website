import { Bot, MessageSquareText, Phone, Video, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { addOns, usd } from "@/content/pricing";

const icons: LucideIcon[] = [Phone, MessageSquareText, Bot, Video];

/** Monthly add-ons, bought in the app on top of any plan. */
export function AddOns() {
  return (
    <section aria-labelledby="add-ons-title" className="px-5 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          eyebrow="Monthly add-ons"
          title={<span id="add-ons-title">Need more? Add it to any plan.</span>}
          body="Top up messages, minutes or AI tokens without changing plans. Add-ons renew with your subscription, and you can add or remove them in the app."
        />
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {addOns.map((a, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li
                key={a.name}
                className="reveal card group flex flex-col p-6 transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/20"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-mh-300 transition-[scale,background-color] duration-300 group-hover:scale-110 group-hover:bg-mh-400/15">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 text-[16px] font-semibold text-fg">{a.name}</h3>
                <p className="mt-1 flex-1 text-sm text-muted">{a.detail} per month</p>
                <p className="mt-5 flex items-baseline gap-1">
                  <span className="text-[28px] font-semibold leading-none tracking-[-0.04em] text-fg">{usd(a.price)}</span>
                  <span className="text-sm text-muted">/ month</span>
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
