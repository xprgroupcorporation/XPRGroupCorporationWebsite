"use client";

import { m } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { intro } from "@/content";
import { FormulaSvg } from "./formula";
import { useCaps } from "./providers";

const PLAY_MS = 2000; // when the sigil and logo start flying home
const FLY_MS = 1000; // how long the flight takes
const END_MS = PLAY_MS + FLY_MS; // when the overlay is removed
const LIT_AT = [1300, 1500, 1700]; // when each part of the sigil ignites

const FLY = [0.65, 0, 0.25, 1] as const;

type Status = "check" | "play" | "fade" | "done";

/**
 * Intro. About 3 seconds, skippable, plays on every load. The sigil and logo
 * fly to their places on Home while the rest of the page assembles.
 * Without JS it is hidden by CSS.
 */
export function Intro() {
  const { reduced } = useCaps();
  const [status, setStatus] = useState<Status>("check");
  const [leaving, setLeaving] = useState(false);
  const [lit, setLit] = useState(0);
  const [flight, setFlight] = useState({ x: 0, y: 0, scale: 1, sigil: 1 });
  const sigilBox = useRef<HTMLDivElement>(null);
  const flyer = useRef<HTMLImageElement>(null);
  const left = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const skipRef = useRef<HTMLButtonElement>(null);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const later = (ms: number, fn: () => void) => {
    timers.current.push(setTimeout(fn, ms));
  };

  // Measure where the logo and sigil sit on Home, then fly to them.
  const leave = useCallback(() => {
    if (left.current) return;
    left.current = true;
    const target = document.getElementById("hero-logo")?.getBoundingClientRect();
    const logo = flyer.current;
    const box = sigilBox.current;
    if (target && logo && box) {
      const w = logo.offsetWidth;
      setFlight({
        x: target.left + target.width / 2 - window.innerWidth / 2,
        y: target.top + target.height / 2 - window.innerHeight / 2,
        scale: target.width / w,
        // The sigil on Home is min(130vw, 125vh) wide.
        sigil: Math.min(document.documentElement.clientWidth * 1.3, window.innerHeight * 1.25) / box.offsetWidth,
      });
    }
    setLeaving(true);
  }, []);

  const finish = useCallback(() => {
    clear();
    leave();
    timers.current.push(setTimeout(() => setStatus("done"), FLY_MS));
  }, [leave]);

  // Decide once what to do. Caps load a tick after mount, so wait for them.
  useEffect(() => {
    const motionOff = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motionOff) {
      setStatus("fade");
      later(1500, () => setLeaving(true));
      later(2000, () => setStatus("done"));
      return clear;
    }

    setStatus("play");
    LIT_AT.forEach((t, i) => later(t, () => setLit(i + 1)));
    later(PLAY_MS, leave);
    later(END_MS, () => setStatus("done"));

    return clear;
  }, [leave]);

  // Lock scroll while the overlay is up.
  useEffect(() => {
    const el = document.documentElement;
    if (status === "play" || status === "fade") el.classList.add("intro-lock");
    else el.classList.remove("intro-lock");
    return () => el.classList.remove("intro-lock");
  }, [status]);

  // Home builds itself while the logo is in the air.
  useEffect(() => {
    if (!leaving) return;
    const el = document.documentElement;
    const t = setTimeout(() => el.classList.add("intro-assemble"), 200);
    return () => clearTimeout(t);
  }, [leaving]);

  useEffect(() => {
    if (status !== "play" && status !== "fade") return;
    skipRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [status, finish]);

  if (status === "done") return null;

  const playing = status === "play";
  const simple = status === "fade" || reduced;

  return (
    <m.div
      data-intro
      role="dialog"
      aria-modal="true"
      aria-label={intro.label}
      initial={false}
      animate={{ opacity: simple && leaving ? 0 : 1 }}
      transition={{ duration: 0.5, ease: "easeIn" }}
      className={`fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden ${leaving ? "pointer-events-none" : ""}`}
    >
      {/* Backdrop clears to show Home underneath */}
      <m.div
        aria-hidden="true"
        className="absolute inset-0 bg-ink"
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      />
      {playing ? (
        <>
          <m.div
            ref={sigilBox}
            animate={leaving ? { scale: flight.sigil, opacity: 0.16 } : { scale: 1, opacity: 1 }}
            transition={{ duration: FLY_MS / 1000, ease: FLY }}
            className="relative w-[min(84vw,60vh)] shrink-0 sm:w-[min(78vw,66vh)]"
          >
            <FormulaSvg mode="intro" lit={lit} logo={false} prefix="intro" className="h-auto w-full" />
          </m.div>

          {/* The logo is its own layer so it can travel to the hero */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <m.img
              ref={flyer}
              src="/assets/xpr-logo.webp"
              alt=""
              width={200}
              height={150}
              initial={{ opacity: 0, scale: 0.7, x: 0, y: 0 }}
              animate={leaving ? { opacity: 1, scale: flight.scale, x: flight.x, y: flight.y } : { opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={
                leaving ? { duration: FLY_MS / 1000, ease: FLY } : { delay: 1.2, duration: 0.45, ease: "easeOut" }
              }
              className="h-auto w-[min(17vw,12vh)] min-w-20"
            />
          </div>

          <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-0.5 bg-line transition-opacity ${leaving ? "opacity-0" : ""}`}>
            <m.div
              className="h-full origin-left bg-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: PLAY_MS / 1000, ease: "linear" }}
            />
          </div>
        </>
      ) : (
        <div aria-hidden={status !== "fade"} className="flex flex-col items-center gap-6 px-4">
          {status === "fade" ? (
            <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="flex flex-col items-center gap-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/xpr-logo.webp" alt="" width={240} height={180} className="h-auto w-48 sm:w-60" />
            </m.div>
          ) : null}
        </div>
      )}

      <button
        ref={skipRef}
        type="button"
        onClick={finish}
        className={`${leaving ? "invisible" : ""} absolute bottom-6 right-4 z-10 border border-gold/60 bg-ink px-4 py-2 font-body text-xs uppercase tracking-[0.25em] text-gold-hi outline-none transition-colors hover:bg-gold hover:text-ink focus-visible:ring-2 focus-visible:ring-lilac sm:bottom-8 sm:right-8 sm:text-sm`}
      >
        {intro.skip}
      </button>
    </m.div>
  );
}
