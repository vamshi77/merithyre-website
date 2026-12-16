"use client";

/**
 * A script that runs while the browser parses the server HTML, before the first paint
 * (see node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md).
 * On client-side navigations it renders as text/plain, so it never runs twice.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
