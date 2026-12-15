"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle, MailCheck } from "lucide-react";
import { site } from "@/content/site";

/*
 * Free trial request. The form only collects the request; the trial service behind
 * NEXT_PUBLIC_TRIAL_ENDPOINT does the rest: it emails a verification link to the
 * work address and approves the trial automatically once the link is clicked.
 * It receives { name, email, company, phone, source } as JSON and should answer 2xx.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_TRIAL_ENDPOINT;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Personal mailboxes can't be verified as a company, so they can't be approved automatically.
const personalDomains = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "ymail.com", "rocketmail.com", "hotmail.com", "outlook.com",
  "live.com", "msn.com", "aol.com", "icloud.com", "me.com", "mac.com", "proton.me", "protonmail.com",
  "pm.me", "gmx.com", "gmx.net", "mail.com", "yandex.com", "yandex.ru", "zoho.com", "tutanota.com",
  "hey.com", "fastmail.com", "rediffmail.com", "qq.com", "163.com",
]);

type Field = "name" | "email" | "company";
type Errors = Partial<Record<Field | "form", string>>;

const inputCls =
  "h-12 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-[15px] text-fg placeholder:text-subtle transition-[border-color,box-shadow] focus:border-mh-400/70 focus:outline-none focus:ring-4 focus:ring-mh-400/15 aria-[invalid=true]:border-red-400/70";

const fields = [
  { name: "name", label: "Name", type: "text", auto: "name", placeholder: "Jordan Ortiz" },
  { name: "email", label: "Work email", type: "email", auto: "email", placeholder: "jordan@acme.com" },
  { name: "company", label: "Company", type: "text", auto: "organization", placeholder: "Acme Staffing" },
  { name: "phone", label: "Phone (optional)", type: "tel", auto: "tel", placeholder: "(555) 010-0000" },
] as const;

export function TrialForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [sentTo, setSentTo] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const email = data.email?.trim() ?? "";
    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Please add your name.";
    if (!emailRe.test(email)) next.email = "Please enter a valid work email.";
    else if (personalDomains.has(email.split("@")[1].toLowerCase()))
      next.email = "Please use your work email. Personal addresses can't be approved automatically.";
    if (!data.company?.trim()) next.company = "Please add your company.";
    setErrors(next);
    if (Object.keys(next).length) {
      (form.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...data, email, source: "website-trial" }),
        });
        if (!res.ok) throw new Error(String(res.status));
      }
      setSentTo(email);
      setStatus("sent");
    } catch {
      setStatus("idle");
      setErrors({ form: `Something went wrong. Please try again, or email ${site.contact.email}.` });
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex min-h-[460px] flex-col items-center justify-center rounded-[22px] border border-white/10 bg-white/[0.02] p-10 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-mh-400/15 text-mh-300">
          <MailCheck aria-hidden className="size-7" />
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-fg">Check your inbox</h2>
        <p className="mt-3 max-w-sm text-muted">
          We sent a verification link to <span className="font-medium text-fg">{sentTo}</span>. Click it to verify your work email
          and your trial is approved straight away.
        </p>
        <p className="mt-4 max-w-sm text-sm text-subtle">Nothing there after a few minutes? Check your spam folder.</p>
        {!ENDPOINT && (
          <p className="mt-6 max-w-sm rounded-xl border border-sun-400/30 bg-sun-400/[0.06] px-4 py-3 text-[13px] text-sun-200">
            Preview: trial sign-ups aren&apos;t connected yet, so no email was sent.
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      id="form"
      noValidate
      onSubmit={onSubmit}
      className="rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgb(255_255_255/0.045),rgb(255_255_255/0.01))] p-6 sm:p-8"
    >
      <h2 className="text-xl font-semibold tracking-[-0.025em] text-fg">Request your free trial</h2>
      <p className="mt-1.5 text-sm text-muted">Use your work email. We&apos;ll send a link to verify it.</p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const err = errors[f.name as Field];
          return (
            <div key={f.name}>
              <label htmlFor={`t-${f.name}`} className="mb-2 block text-sm font-medium text-fg">
                {f.label}
              </label>
              <input
                id={`t-${f.name}`}
                name={f.name}
                type={f.type}
                autoComplete={f.auto}
                placeholder={f.placeholder}
                aria-invalid={err ? true : undefined}
                aria-describedby={err ? `te-${f.name}` : undefined}
                className={inputCls}
              />
              {err && (
                <p id={`te-${f.name}`} className="mt-1.5 text-[13px] text-red-300">
                  {err}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {errors.form && (
        <p role="alert" className="mt-5 text-sm text-red-300">
          {errors.form}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-7 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-white text-base font-medium text-[#0b0b0c] transition-colors hover:bg-[#e9e8e3] disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <LoaderCircle aria-hidden className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Start my free trial
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
      <p className="mt-4 text-center text-xs leading-relaxed text-subtle">
        By starting a trial you agree to our{" "}
        <a href={site.termsUrl} className="underline underline-offset-2 hover:text-fg">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href={site.privacyUrl} className="underline underline-offset-2 hover:text-fg">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
