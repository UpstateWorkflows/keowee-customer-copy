"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

// The fly-in (sky -> porch, then the door opens and the camera glides inside) plays once,
// then cross-fades into a seamless loop inside the store, so the hero never freezes.
// Reduced-motion visitors get the final interior frame as a still.
const INTRO = "/video/keowee-hero-v3";
const LOOP = "/video/keowee-hero-v3-loop";
const PHONE = "(max-width: 767px)";

// Phones get the 720p files (about half the weight); the browser picks before any JS runs.
function Sources({ base }: { base: string }) {
  return (
    <>
      <source src={`${base}-720.mp4`} type="video/mp4" media={PHONE} />
      <source src={`${base}.mp4`} type="video/mp4" />
    </>
  );
}

export function HeroVideo() {
  const intro = useRef<HTMLVideoElement>(null);
  const loop = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<"intro" | "loop" | "still">("intro");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      intro.current?.pause();
      setPhase("still");
      return;
    }
    const v = intro.current;
    if (!v) return;
    // React does not put `muted` in the server HTML, so set it before play(); iOS only autoplays muted video.
    v.muted = true;
    v.defaultMuted = true;
    // Low Power Mode (iPhone), Data Saver (Android) and some in-app browsers block autoplay.
    // When that happens, keep the poster up and start on the visitor's first tap anywhere.
    const events = ["pointerdown", "touchend", "keydown"] as const;
    const retry = () => {
      events.forEach((ev) => window.removeEventListener(ev, retry));
      v.play().catch(() => {});
    };
    v.play().catch(() => events.forEach((ev) => window.addEventListener(ev, retry, { once: true, passive: true })));
    return () => events.forEach((ev) => window.removeEventListener(ev, retry));
  }, []);

  function toLoop() {
    const l = loop.current;
    if (!l) return;
    l.currentTime = 0;
    l.play().catch(() => {});
    setPhase("loop");
  }

  function replay() {
    const i = intro.current;
    if (!i) return;
    i.currentTime = 0;
    i.play().catch(() => {});
    setPhase("intro");
  }

  return (
    <>
      <video
        ref={intro}
        className="absolute inset-0 h-full w-full object-cover enter-fade"
        poster="/video/keowee-hero-v3-start.jpg"
        muted
        playsInline
        autoPlay
        preload="auto"
        onTimeUpdate={(e) => {
          // Warm up the loop file shortly before the intro ends.
          const v = e.currentTarget;
          if (v.duration && v.duration - v.currentTime < 3 && loop.current?.preload === "none") loop.current.preload = "auto";
        }}
        onEnded={toLoop}
        aria-hidden
      >
        <Sources base={INTRO} />
      </video>
      <video
        ref={loop}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
        style={{ opacity: phase === "loop" ? 1 : 0 }}
        muted
        playsInline
        loop
        preload="none"
        aria-hidden
      >
        <Sources base={LOOP} />
      </video>
      {phase === "still" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/video/keowee-hero-v3-end.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      )}
      {phase === "loop" && (
        <button
          type="button"
          onClick={replay}
          className="t-label absolute bottom-5 right-5 z-10 flex min-h-11 items-center gap-2 px-3 text-white/80 transition-opacity hover:text-white md:bottom-8 md:right-10"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.5} aria-hidden /> Replay
        </button>
      )}
    </>
  );
}
