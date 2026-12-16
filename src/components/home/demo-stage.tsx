"use client";

import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Expand, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/content/site";
import { withBase } from "@/lib/base-path";
import { cn } from "@/lib/cn";
import { SceneDecide, SceneInterview, SceneRank, SceneSource } from "./demo-scenes";

/** Chapters of the hero preview. The first one plays the product film (site.demoVideo). */
const chapters = [
  { label: "Film", Scene: null },
  { label: "Source", Scene: SceneSource },
  { label: "Screen & rank", Scene: SceneRank },
  { label: "AI interview", Scene: SceneInterview },
  { label: "Your call", Scene: SceneDecide },
] as const;
const FILM = 0;
const CHAPTER_MS = 4800;

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Hero "product demo" block: the product film plays first, muted, as soon as the
 * card is on screen; its progress bar follows the film. Then four illustrated
 * steps (sample data), then back to the film. The play button opens the film
 * with sound in a dialog.
 */
export function DemoStage() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const filmRef = useRef<HTMLVideoElement>(null);
  const [filmProgress, setFilmProgress] = useState(0);
  const [filmBlocked, setFilmBlocked] = useState(false);
  const [muted, setMuted] = useState(true);

  // Only run while the card is on screen: on phones it sits below the headline, so the
  // film starts when it scrolls into view instead of playing unseen.
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onFilm = active === FILM;
  // Hovering pauses the illustrated steps, not the film (people hover to watch it).
  const running = !paused && !reducedMotion && !videoOpen && inView && (onFilm || !hovering);
  const { src, poster, embedUrl } = site.demoVideo;
  const hasVideo = Boolean(src || embedUrl);
  const filmSrc = src ? withBase(src) : "";

  // Play the film only while its chapter is showing; restart it each time the chapter comes round.
  const lastActive = useRef(active);
  useEffect(() => {
    const film = filmRef.current;
    if (!film) return;
    if (active === FILM && lastActive.current !== FILM) film.currentTime = 0;
    lastActive.current = active;
    if (active === FILM && running) {
      film.play().then(
        () => setFilmBlocked(false),
        // Autoplay refused (data saver, low power mode): show the poster and keep the preview moving.
        () => setFilmBlocked(true),
      );
    } else {
      film.pause();
    }
  }, [active, running]);

  // Hover: the card tilts toward the pointer and a spotlight follows it. Written straight
  // to CSS variables (one frame at a time) so tracking the mouse never re-renders React.
  const frame = useRef(0);
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = Math.min(Math.max((clientX - r.left) / r.width, 0), 1);
      const y = Math.min(Math.max((clientY - r.top) / r.height, 0), 1);
      el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      el.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
    });
  };
  const onPointerLeave = (e: ReactPointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(frame.current);
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
    setHovering(false);
  };
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const openVideo = () => {
    filmRef.current?.pause();
    setVideoOpen(true);
    dialogRef.current?.showModal();
  };
  const closeVideo = () => {
    dialogRef.current?.close();
  };

  return (
    <div>
      <div
        ref={stageRef}
        data-hover={hovering || undefined}
        className="demo-stage relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/25 bg-[linear-gradient(150deg,rgb(255_255_255/0.2),rgb(255_255_255/0.06)_45%,rgb(246_183_78/0.16))] shadow-[0_50px_120px_-50px_rgb(0_0_0/0.9)] backdrop-blur-md sm:aspect-[16/13]"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_120%,rgb(0_0_0/0.4),transparent_60%)]" />
        {/* Hover light: a spotlight on the glass under the pointer, a lit edge and one sweep of light. */}
        <div aria-hidden className="demo-spot pointer-events-none absolute inset-0" />
        <div aria-hidden className="demo-edge pointer-events-none absolute inset-0 z-10 rounded-[inherit]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[inherit]">
          <div className="demo-sweep absolute inset-y-0 -left-1/2 w-1/2" />
        </div>

        {chapters.map(({ label, Scene }, i) => (
          <div
            key={label}
            aria-hidden={i !== active}
            inert={i !== active}
            className={cn(
              "absolute inset-x-4 bottom-[88px] top-4 flex items-center justify-center transition-[opacity,translate,scale] duration-500 ease-out sm:inset-x-10 sm:bottom-[92px] sm:top-6",
              i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
              i === active && hovering && !reducedMotion && "scale-[1.025]",
            )}
          >
            {Scene ? (
              <Scene />
            ) : (
              <div className="w-full max-w-[560px] overflow-hidden rounded-[18px] border border-white/15 bg-[#0e0f11]/95 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
                <div className="flex items-center gap-3 border-b border-white/[0.08] px-3.5 py-2.5">
                  <span aria-hidden className="flex gap-1.5">
                    <span className="size-2 rounded-full bg-white/20" />
                    <span className="size-2 rounded-full bg-white/20" />
                    <span className="size-2 rounded-full bg-white/20" />
                  </span>
                  <span className="flex-1 truncate text-center text-xs text-white/60">
                    <span className="font-medium text-white/85">Product film</span> · 1:00
                  </span>
                  <span className="text-xs font-medium text-mh-300">{onFilm && !filmBlocked && running ? "Playing" : "Paused"}</span>
                </div>
                <div className="relative aspect-video bg-[#f4f6f4]">
                  {filmSrc && (
                    <video
                      ref={filmRef}
                      src={filmSrc}
                      poster={poster ? withBase(poster) : undefined}
                      muted={muted}
                      playsInline
                      // 3 MB film: fetch it only once the card is on screen (the poster shows until then),
                      // so it never competes with the page's own fonts and images on a phone.
                      preload={inView ? "auto" : "none"}
                      onTimeUpdate={(e) => {
                        const v = e.currentTarget;
                        if (v.duration) setFilmProgress(v.currentTime / v.duration);
                      }}
                      onEnded={() => setActive(FILM + 1)}
                      aria-label="MeritHyre product film, muted preview"
                      className="size-full object-cover"
                    />
                  )}
                  {(filmBlocked || reducedMotion) && (
                    <button
                      type="button"
                      onClick={openVideo}
                      aria-label="Play the product film"
                      className="absolute inset-0 grid place-items-center bg-black/25 transition-colors hover:bg-black/35"
                    >
                      <span className="grid size-14 place-items-center rounded-full bg-white text-[#0b0b0c] shadow-lg">
                        <Play aria-hidden className="ml-0.5 size-5 fill-current" />
                      </span>
                    </button>
                  )}
                  {!filmBlocked && !reducedMotion && (
                    <div className="absolute bottom-2.5 right-2.5 flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        aria-label={muted ? "Turn sound on" : "Turn sound off"}
                        className="grid size-8 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
                      >
                        {muted ? <VolumeX aria-hidden className="size-3.5" /> : <Volume2 aria-hidden className="size-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={openVideo}
                        aria-label="Watch full screen with sound"
                        className="grid size-8 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
                      >
                        <Expand aria-hidden className="size-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={openVideo}
          className="group absolute bottom-4 left-4 z-20 flex items-center gap-3 rounded-full bg-black/55 py-1.5 pl-1.5 pr-5 text-left backdrop-blur-md transition-colors hover:bg-black/70 sm:bottom-5 sm:left-5"
        >
          <span className="grid size-11 place-items-center rounded-full bg-white text-[#0b0b0c] transition-transform duration-200 group-hover:scale-105">
            <Play aria-hidden className="ml-0.5 size-4 fill-current" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-white">Watch the product demo</span>
            <span className="block text-xs text-white/70">A real role, job post to shortlist</span>
          </span>
        </button>
      </div>

      {/* chapter progress */}
      <div className="mt-5 grid gap-2" style={{ gridTemplateColumns: `repeat(${chapters.length}, minmax(0, 1fr))` }} aria-hidden>
        {chapters.map((c, i) => (
          <span key={c.label} className="h-[3px] overflow-hidden rounded-full bg-white/15">
            {i < active && <span className="block h-full w-full bg-white/70" />}
            {/* The film chapter follows the video's own clock (unless autoplay was refused). */}
            {i === active && i === FILM && !filmBlocked && !reducedMotion && (
              <span
                className="block h-full origin-left bg-white transition-transform duration-300 ease-linear"
                style={{ transform: `scaleX(${filmProgress})` }}
              />
            )}
            {i === active && (i !== FILM || filmBlocked || reducedMotion) && (
              <span
                key={`fill-${active}`}
                className={cn("block h-full w-full bg-white", reducedMotion ? "" : "chapter-fill")}
                style={{ ["--chapter-ms" as string]: `${CHAPTER_MS}ms`, animationPlayState: running ? "running" : "paused" }}
                onAnimationEnd={() => setActive((a) => (a + 1) % chapters.length)}
              />
            )}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          disabled={reducedMotion}
          aria-label={paused ? "Play preview" : "Pause preview"}
          className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/[0.06] text-white transition-colors hover:bg-white/[0.14]"
        >
          {paused || reducedMotion ? <Play aria-hidden className="ml-0.5 size-3.5 fill-current" /> : <Pause aria-hidden className="size-3.5 fill-current" />}
        </button>
        {chapters.map((c, i) => (
          <button
            key={c.label}
            type="button"
            onClick={() => {
              setActive(i);
            }}
            aria-pressed={i === active}
            className={cn(
              "h-10 rounded-full border px-4 text-sm font-medium transition-colors",
              i === active ? "border-white bg-white text-[#0b0b0c]" : "border-white/25 bg-white/[0.06] text-white hover:border-white/45 hover:bg-white/[0.12]",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-white/60">
        {onFilm ? "The product film, muted. Tap the speaker for sound." : "Preview with sample data. Tap a step to jump ahead."}
      </p>

      <dialog
        ref={dialogRef}
        onClose={() => setVideoOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeVideo();
        }}
        className="m-auto w-[min(960px,calc(100vw-2rem))] overflow-hidden rounded-[24px] border border-white/10 bg-[#0e0f11] p-0 text-fg backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <p className="text-sm font-medium">MeritHyre product demo</p>
          <button type="button" onClick={closeVideo} aria-label="Close video" className="grid size-9 place-items-center rounded-full hover:bg-white/[0.06]">
            <X aria-hidden className="size-4" />
          </button>
        </div>
        {hasVideo ? (
          <div className="aspect-video bg-black">
            {videoOpen &&
              (embedUrl ? (
                <iframe
                  src={`${embedUrl}${embedUrl.includes("?") ? "&" : "?"}autoplay=1`}
                  title="MeritHyre product demo"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="size-full"
                />
              ) : (
                <video
                  src={filmSrc}
                  poster={poster ? withBase(poster) : undefined}
                  controls
                  autoPlay
                  playsInline
                  className="size-full"
                />
              ))}
          </div>
        ) : (
          <div className="bg-backdrop relative px-6 py-16 text-center sm:px-12 sm:py-20">
            <div aria-hidden className="absolute inset-0 bg-black/45" />
            <div className="relative">
              <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-white">The demo video is in the edit.</p>
              <p className="mx-auto mt-3 max-w-md text-white/80">
                Rather see it live? We&apos;ll run one of your real roles through MeritHyre in 30 minutes.
              </p>
              <ButtonLink href={site.demoHref} size="lg" arrow className="mt-8" onClick={closeVideo}>
                Book a live demo
              </ButtonLink>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
