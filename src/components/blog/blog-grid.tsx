"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { PostSummary } from "@/content/blog";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { PostCard } from "./post-card";

/** Cards revealed per "Show more" click: four rows of three on desktop. */
const BATCH = 12;

/**
 * All posts with a category filter and a "Show more" button. Every card is in the HTML;
 * filtering and the batch limit only hide cards, so every post stays linked for crawlers.
 */
export function BlogGrid({ posts, categories }: { posts: PostSummary[]; categories: string[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [limit, setLimit] = useState(BATCH);
  const list = useRef<HTMLUListElement>(null);
  const focusFrom = useRef<number | null>(null);

  const shown = active ? posts.filter((p) => p.category === active) : posts;
  // A single topic is short enough to show whole; the batch limit applies to "All topics".
  const visible = active ? shown.length : Math.min(limit, shown.length);

  // After "Show more", move keyboard focus to the first card that just appeared.
  useEffect(() => {
    if (focusFrom.current === null) return;
    list.current?.children[focusFrom.current]?.querySelector("a")?.focus();
    focusFrom.current = null;
  }, [limit]);

  return (
    <div>
      <div role="group" aria-label="Filter posts by topic" className="flex flex-wrap gap-2">
        {[null, ...categories].map((c) => {
          const on = active === c;
          return (
            <button
              key={c ?? "all"}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(c)}
              className={cn(
                "h-10 rounded-full border px-4 text-sm font-medium transition-colors duration-200",
                on ? "border-white bg-white text-[#0b0b0c]" : "border-white/15 text-fg hover:border-white/35 hover:bg-white/[0.05]",
              )}
            >
              {c ?? "All topics"}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible < shown.length ? `Showing ${visible} of ${shown.length} posts` : `${shown.length} ${shown.length === 1 ? "post" : "posts"}`}
      </p>
      <ul ref={list} className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <li key={p.slug} className="flex" hidden={i >= visible}>
            <PostCard post={p} className="w-full" />
          </li>
        ))}
      </ul>
      {visible < shown.length && (
        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => {
              focusFrom.current = visible;
              setLimit(visible + BATCH);
            }}
            className={buttonClasses("secondary", "md")}
          >
            Show more articles
            <ChevronDown aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
          <p aria-hidden className="text-[13px] text-subtle">
            Showing {visible} of {shown.length}
          </p>
        </div>
      )}
    </div>
  );
}
