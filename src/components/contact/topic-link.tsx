"use client";

import type { ReactNode } from "react";
import { TOPIC_EVENT } from "./contact-form";

/** Scrolls to the contact form and sets its topic (falls back to a plain #form link without JS). */
export function TopicLink({ topic, className, children }: { topic: string; className?: string; children: ReactNode }) {
  return (
    <a
      href="#form"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(TOPIC_EVENT, { detail: topic }));
        const form = document.getElementById("form");
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        form?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
        document.getElementById("f-name")?.focus({ preventScroll: true });
        history.replaceState(null, "", `?topic=${topic}#form`);
      }}
    >
      {children}
    </a>
  );
}
