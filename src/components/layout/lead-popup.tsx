"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, CheckCircle2, LoaderCircle, X } from "lucide-react";
import { site } from "@/content/site";
import { sendLead } from "@/lib/leads";

/*
 * Lead capture pop-up. Opens 7 seconds into a visit (counted from the first page,
 * so moving between pages doesn't restart the clock). Closing it without sending
 * brings it back 15 seconds later (also across pages and later visits); sending the
 * form keeps it away for good. Not shown on the
 * contact page, and it waits while another dialog (the product film) is open.
 * Leads go to Zoho CRM like the contact form (src/lib/leads.ts), tagged "Website pop-up".
 * Add ?lead-popup to any URL to see it after 1 second (for checking the design).
 */

const DELAY_MS = 7_000;
const REOPEN_MS = 15_000;
const STORE = "mh-lead-popup";
const VISIT = "mh-visit-start";
const SKIP_PATHS = ["/contact-us/", "/start-free-trial/"];

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Digits with the usual separators (+, spaces, dashes, dots, brackets); 7 to 15 digits.
const phoneOk = (v: string) => /^\+?[\d\s().-]+$/.test(v) && /^(\D*\d){7,15}\D*$/.test(v);

type Errors = Partial<Record<"name" | "email" | "phone" | "company" | "form", string>>;

const read = (k: string, s: Storage | undefined) => {
  try {
    return s?.getItem(k) ?? null;
  } catch {
    return null;
  }
};
const write = (k: string, v: string, s: Storage | undefined) => {
  try {
    s?.setItem(k, v);
  } catch {
    /* private mode: the pop-up just may show again */
  }
};

function stored(): { state?: string; at?: number } {
  try {
    return JSON.parse(read(STORE, globalThis.localStorage) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

/** Sent: never show again. */
const suppressed = () => stored().state === "sent";

/** When it was last closed without sending (0 if never), so it can come back 15 s later. */
function dismissedAt() {
  const { state, at } = stored();
  return state === "dismissed" && typeof at === "number" ? at : 0;
}

const inputCls =
  "h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-[15px] text-fg placeholder:text-subtle transition-[border-color,box-shadow] focus:border-mh-400/70 focus:outline-none focus:ring-4 focus:ring-mh-400/15 aria-[invalid=true]:border-red-400/70";

const fields = [
  { name: "name", label: "Name", type: "text", auto: "name", placeholder: "Jordan Ortiz" },
  { name: "email", label: "Work email", type: "email", auto: "email", placeholder: "jordan@acme.com" },
  { name: "phone", label: "Phone", type: "tel", auto: "tel", placeholder: "+1 555 010 0000" },
  { name: "company", label: "Company", type: "text", auto: "organization", placeholder: "Acme Staffing" },
] as const;

const perks = ["On one of your real roles", "30 minutes, no setup", "We reply within one business day"];

export function LeadPopup() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shownRef = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [firstName, setFirstName] = useState("");
  // Bumped each time it is closed without sending, to schedule the next opening.
  const [round, setRound] = useState(0);

  useEffect(() => {
    // The clock starts at the first page of the visit (whichever page that is), not this page.
    let start = Number(read(VISIT, globalThis.sessionStorage));
    if (!start) {
      // From when the visitor arrived (navigation start), not when this script loaded.
      start = Math.round(performance.timeOrigin) || Date.now();
      write(VISIT, String(start), globalThis.sessionStorage);
    }

    const preview = new URLSearchParams(window.location.search).has("lead-popup");
    if (shownRef.current || (!preview && (SKIP_PATHS.includes(pathname ?? "") || suppressed()))) return;

    let timer: ReturnType<typeof setTimeout>;
    const tryOpen = () => {
      const d = dialogRef.current;
      if (!d || shownRef.current || (!preview && suppressed())) return;
      // Wait while the tab is hidden or another dialog (the product film) is open.
      if (document.hidden || document.querySelector("dialog[open]")) {
        timer = setTimeout(tryOpen, 4000);
        return;
      }
      shownRef.current = true;
      d.showModal();
      // Start on the heading, so screen readers read it and no button shows a focus ring.
      d.querySelector<HTMLElement>("#lead-popup-title")?.focus();
      (window as { dataLayer?: object[] }).dataLayer?.push({ event: "lead_popup_shown" });
    };
    const openAt = Math.max(start + DELAY_MS, dismissedAt() + REOPEN_MS);
    timer = setTimeout(tryOpen, preview && round === 0 ? 1000 : Math.max(0, openAt - Date.now()));
    return () => clearTimeout(timer);
  }, [pathname, round]);

  const close = () => dialogRef.current?.close();
  const onClose = () => {
    if (status === "sent" || suppressed()) return;
    // Not sent: remember when, and come back in 15 seconds.
    write(STORE, JSON.stringify({ state: "dismissed", at: Date.now() }), globalThis.localStorage);
    setErrors({});
    shownRef.current = false;
    setRound((r) => r + 1);
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Please add your name.";
    if (!emailRe.test(data.email?.trim() ?? "")) next.email = "Please use a valid work email.";
    if (!phoneOk(data.phone?.trim() ?? "")) next.phone = "Please add a valid phone number.";
    if (!data.company?.trim()) next.company = "Please add your company.";
    setErrors(next);
    if (Object.keys(next).length) {
      (form.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await sendLead({
        name: data.name,
        email: data.email,
        company: data.company,
        phone: data.phone,
        topic: "Book a live demo",
        source: "popup",
        page: window.location.pathname,
      });
      write(STORE, JSON.stringify({ state: "sent", at: Date.now() }), globalThis.localStorage);
      (window as { dataLayer?: object[] }).dataLayer?.push({ event: "lead_popup_submit" });
      setFirstName(data.name.trim().split(/\s+/)[0]);
      setStatus("sent");
    } catch {
      setStatus("idle");
      setErrors({ form: `Something went wrong. Please email ${site.contact.email} or call ${site.contact.phone}.` });
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="lead-popup-title"
      className="lead-popup m-auto w-[min(820px,calc(100vw-24px))] max-w-none overflow-visible bg-transparent p-0 text-fg backdrop:bg-black/65 backdrop:backdrop-blur-sm max-sm:mb-3 max-sm:mt-auto"
    >
      <div className="relative grid overflow-hidden rounded-[28px] border border-white/12 bg-[#111214] shadow-[0_60px_140px_-40px_rgb(0_0_0/0.95)] sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-black/40 text-white/80 transition-colors hover:bg-black/70 hover:text-white"
        >
          <X aria-hidden className="size-[18px]" />
        </button>

        {/* Left: the promise, on the brand backdrop (wide screens only). */}
        <div aria-hidden className="relative hidden overflow-hidden p-8 sm:block">
          <div className="bg-backdrop absolute inset-0" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(9_9_10/0.15),rgb(9_9_10/0.75))]" />
          <div className="relative flex h-full flex-col justify-between gap-10">
            <span className="w-fit rotate-[-3deg] rounded-md bg-sun-400 px-2.5 py-1 text-[11px] font-bold text-[#2a1a02]">Live demo · 30 min</span>
            <div className="rotate-[2deg] rounded-[18px] border border-white/10 bg-[#0e0f11]/90 p-4 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]">
              <p className="text-[11px] text-white/55">Shortlist ready at 6:12 AM</p>
              <p className="mt-0.5 font-display text-base font-semibold tracking-[-0.02em]">Your next role</p>
              <ul className="mt-2.5 space-y-1.5 text-[12px]">
                {[
                  ["Maria Delgado", "4.3"],
                  ["Kwame Asante", "4.1"],
                  ["Priya Nair", "3.9"],
                ].map(([n, s]) => (
                  <li key={n} className="flex justify-between rounded-lg bg-white/[0.05] px-2.5 py-1.5">
                    <span>{n}</span>
                    <span className="tabular-nums text-white/60">{s} / 5</span>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="space-y-2 text-sm text-white/85">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="grid size-5 place-items-center rounded-full bg-mh-400/20 text-mh-300">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: the form. */}
        <div className="p-6 pt-8 sm:p-8">
          {status === "sent" ? (
            <div role="status" className="flex min-h-[360px] flex-col items-center justify-center text-center">
              <span className="grid size-14 place-items-center rounded-full bg-mh-400/15 text-mh-300">
                <CheckCircle2 aria-hidden className="size-7" />
              </span>
              <p className="mt-5 text-2xl font-semibold tracking-[-0.03em]">Thanks, {firstName}.</p>
              <p className="mt-2 max-w-xs text-muted">We&apos;ll be in touch within one business day to set up your demo.</p>
              <button type="button" onClick={close} className="mt-7 text-sm font-medium text-mh-300 hover:text-mh-200">
                Back to the site
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit}>
              <p className="text-[13px] font-medium text-mh-300">Hiring for a role right now?</p>
              <h2 id="lead-popup-title" tabIndex={-1} className="mt-2 pr-8 outline-none font-display text-[28px] font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-[32px]">
                See MeritHyre run one of your real roles.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Leave your details and we&apos;ll set up a 30-minute live demo on a role you&apos;re hiring for.
              </p>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {fields.map((f) => {
                  const err = errors[f.name];
                  return (
                    <div key={f.name} className={f.name === "name" || f.name === "email" ? "sm:col-span-2" : undefined}>
                      <label htmlFor={`lp-${f.name}`} className="mb-1.5 block text-sm font-medium">
                        {f.label}
                      </label>
                      <input
                        id={`lp-${f.name}`}
                        name={f.name}
                        type={f.type}
                        autoComplete={f.auto}
                        placeholder={f.placeholder}
                        aria-invalid={err ? true : undefined}
                        aria-describedby={err ? `lpe-${f.name}` : undefined}
                        className={inputCls}
                      />
                      {err && (
                        <p id={`lpe-${f.name}`} className="mt-1 text-[13px] text-red-300">
                          {err}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {errors.form && (
                <p role="alert" className="mt-4 text-sm text-red-300">
                  {errors.form}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="group mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-white text-base font-medium text-[#0b0b0c] transition-[background-color,translate,box-shadow] hover:-translate-y-0.5 hover:bg-[#ecebe6] hover:shadow-[0_14px_30px_-14px_rgb(255_255_255/0.45)] disabled:opacity-70"
              >
                {status === "sending" ? (
                  <LoaderCircle aria-hidden className="size-4 animate-spin" />
                ) : (
                  <>
                    Book my demo
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
              <p className="mt-4 text-center text-sm text-muted">
                Rather try it yourself?{" "}
                <a href={site.trialHref} className="font-medium text-mh-300 hover:text-mh-200">
                  Start a free trial
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
