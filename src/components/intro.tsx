"use client";

import { animate, m, useMotionTemplate, useMotionValue } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { homeFit } from "@/lib/home-fit";
import { GlowLogo } from "./logo";
import { useLang } from "./providers";

const LEAVE_MS = 1275; // when the opening starts
const OPEN_MS = 825; // how long the opening takes
const END_MS = LEAVE_MS + OPEN_MS + 100; // when the overlay is removed

const GOLD = "#d4af5a";
const VIOLET = "#a85cff";
const LILAC = "#d8bfff";

type Status = "check" | "play" | "fade" | "done";
type Spot = { cx: number; cy: number; w: number; box: number; far: number; phone: boolean };

/**
 * Intro. About 3 seconds, skippable, plays on every load.
 * The logo lights up where it will live on Home, the rings of the sigil draw themselves around it,
 * then a round opening grows from the logo and shows Home underneath.
 * Phones get the same picture with only fades and scaling (see PhoneIntro): redrawing
 * a full-screen mask and growing lines every frame made them stutter.
 * Without JS it is hidden by CSS.
 */
export function Intro() {
  const { intro } = useLang().t;
  const [status, setStatus] = useState<Status>("check");
  const [leaving, setLeaving] = useState(false);
  const [spot, setSpot] = useState<Spot | null>(null);
  const left = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const skipRef = useRef<HTMLButtonElement>(null);
  const hole = useMotionValue(-80);
  const mask = useMotionTemplate`radial-gradient(circle at ${spot?.cx ?? 0}px ${spot?.cy ?? 0}px, transparent ${hole}px, #000 ${hole}px)`;

  const frame = useRef(0);

  const clear = () => {
    cancelAnimationFrame(frame.current);
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const later = (ms: number, fn: () => void) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const leave = useCallback(() => {
    if (left.current) return;
    left.current = true;
    setLeaving(true);
  }, []);

  // The opening grows from the logo until it is past every corner.
  useEffect(() => {
    if (!leaving || !spot || spot.phone) return;
    const c = animate(hole, spot.far + 100, { duration: OPEN_MS / 1000, ease: [0.5, 0, 0.2, 1] });
    return () => c.stop();
  }, [leaving, spot, hole]);

  const finish = useCallback(() => {
    clear();
    leave();
    timers.current.push(setTimeout(() => setStatus("done"), OPEN_MS));
  }, [leave]);

  // Decide once what to do, and measure where the logo sits on Home.
  useEffect(() => {
    const motionOff = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motionOff) {
      setStatus("fade");
      later(1500, () => setLeaving(true));
      later(2000, () => setStatus("done"));
      return clear;
    }

    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const r = document.getElementById("hero-logo")?.getBoundingClientRect();
    const cx = r ? r.left + r.width / 2 : vw / 2;
    const cy = r ? r.top + r.height / 2 : vh / 2;
    setSpot({
      cx,
      cy,
      w: r?.width ?? 150,
      // The same size the sigil has on Home, so the drawn rings meet the real ones.
      box: homeFit(vw, vh).base * homeFit(vw, vh).scale,
      far: Math.hypot(Math.max(cx, vw - cx), Math.max(cy, vh - cy)),
      // Read from the page itself: useCaps() is not filled in yet on the first run.
      phone: document.documentElement.classList.contains("phone"),
    });
    setStatus("play");
    const start = () => {
      later(LEAVE_MS, leave);
      later(END_MS, () => setStatus("done"));
    };
    // A phone still busy loading may paint late. Its clock starts once the picture is up,
    // or the cover could open before the logo was ever seen.
    if (document.documentElement.classList.contains("phone"))
      frame.current = requestAnimationFrame(() => (frame.current = requestAnimationFrame(start)));
    else start();

    return clear;
  }, [leave]);

  // Lock scroll while the overlay is up.
  useEffect(() => {
    const el = document.documentElement;
    if (status === "play" || status === "fade") el.classList.add("intro-lock");
    else el.classList.remove("intro-lock");
    return () => el.classList.remove("intro-lock");
  }, [status]);

  // Home builds itself while the opening grows.
  useEffect(() => {
    if (!leaving) return;
    const el = document.documentElement;
    const t = setTimeout(() => el.classList.add("intro-assemble"), 190);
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

  const playing = status === "play" && spot;
    const size = spot ? spot.box : 0;
  const draw = (delay: number, dur = 0.6) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { delay, duration: dur, ease: [0.4, 0, 0.2, 1] as const },
  });

  return (
    <m.div
      data-intro
      role="dialog"
      aria-modal="true"
      aria-label={intro.label}
      initial={false}
      animate={{ opacity: !playing && leaving ? 0 : 1 }}
      transition={{ duration: 0.5, ease: "easeIn" }}
      className={`fixed inset-0 z-[300] overflow-hidden ${leaving ? "pointer-events-none" : ""}`}
    >
      {/* Near-black cover with a round opening that grows from the logo */}
      {playing && spot.phone ? (
        <PhoneIntro spot={spot} leaving={leaving} />
      ) : playing ? (
        <>
          <m.div aria-hidden="true" className="absolute inset-0 bg-ink" style={{ WebkitMaskImage: mask, maskImage: mask }} />
          {/* Rings drawing themselves round the logo */}
          <m.svg
            aria-hidden="true"
            viewBox="-675 -675 1350 1350"
            fill="none"
            className="pointer-events-none absolute overflow-visible"
            style={{ width: size, height: size, left: spot.cx - size / 2, top: spot.cy - size / 2 }}
            animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.15 : 1 }}
            transition={{ duration: 0.45, ease: "easeIn" }}
          >
            <m.circle r="210" stroke={VIOLET} strokeWidth="6" {...draw(0.1, 0.6)} />
            <m.circle r="229" stroke={GOLD} strokeWidth="3" {...draw(0.2, 0.6)} />
            <m.path d="M0 -274L274 0L0 274L-274 0Z" stroke={GOLD} strokeWidth="4" {...draw(0.3, 0.65)} />
            <m.path d="M0 -340L340 0L0 340L-340 0Z" stroke={VIOLET} strokeWidth="3" {...draw(0.4, 0.65)} />
            <g transform="rotate(-16)">
              <m.ellipse rx="590" ry="205" stroke={LILAC} strokeWidth="4" {...draw(0.3, 0.8)} />
            </g>
            <g transform="rotate(12)">
              <m.ellipse rx="810" ry="305" stroke={GOLD} strokeWidth="4" {...draw(0.4, 0.8)} />
            </g>
          </m.svg>

          {/* The logo lights up where it lives on Home */}
          <div aria-hidden="true" className="pointer-events-none absolute" style={{ left: spot.cx, top: spot.cy, width: spot.w, transform: "translate(-50%, -50%)" }}>
            <m.div
              initial={{ opacity: 0, scale: 0.72 }}
              animate={leaving ? { opacity: 0, scale: 1 } : { opacity: 1, scale: 1 }}
              transition={leaving ? { delay: 0.55, duration: 0.3 } : { delay: 0.05, duration: 0.6, ease: "easeOut" }}
              className="relative aspect-[720/541] w-full"
            >
              <GlowLogo />
            </m.div>
          </div>

          <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-0.5 bg-line transition-opacity ${leaving ? "opacity-0" : ""}`}>
            <m.div
              className="h-full origin-left bg-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: LEAVE_MS / 1000, ease: "linear" }}
            />
          </div>
        </>
      ) : (
        <>
          <div aria-hidden="true" className="absolute inset-0 bg-ink" />
          {status === "fade" ? (
            <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="absolute inset-0 flex items-center justify-center">
              <div className="relative aspect-[720/541] w-48 sm:w-60">
                <GlowLogo />
              </div>
            </m.div>
          ) : null}
        </>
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

/** The same rings and logo, drawn once. CSS then only fades and scales them (globals.css). */
function PhoneIntro({ spot, leaving }: { spot: Spot; leaving: boolean }) {
  const place = { width: spot.box, height: spot.box, left: spot.cx - spot.box / 2, top: spot.cy - spot.box / 2 };
  return (
    <div className={leaving ? "intro-leaving" : ""}>
      <div aria-hidden="true" className="intro-cover fixed inset-0 bg-ink" />
      <div aria-hidden="true" className="intro-rings-out pointer-events-none absolute" style={place}>
        <svg viewBox="-675 -675 1350 1350" fill="none" className="intro-rings h-full w-full overflow-visible">
          <circle r="210" stroke={VIOLET} strokeWidth="6" />
          <circle r="229" stroke={GOLD} strokeWidth="3" />
          <path d="M0 -274L274 0L0 274L-274 0Z" stroke={GOLD} strokeWidth="4" />
          <path d="M0 -340L340 0L0 340L-340 0Z" stroke={VIOLET} strokeWidth="3" />
          <ellipse rx="590" ry="205" transform="rotate(-16)" stroke={LILAC} strokeWidth="4" />
          <ellipse rx="810" ry="305" transform="rotate(12)" stroke={GOLD} strokeWidth="4" />
        </svg>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute" style={{ left: spot.cx, top: spot.cy, width: spot.w, transform: "translate(-50%, -50%)" }}>
        <div className="intro-logo-out">
          <div className="intro-logo relative aspect-[720/541] w-full">
            <GlowLogo />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="intro-bar-out absolute inset-x-0 bottom-0 h-0.5 bg-line">
        <div className="intro-bar h-full origin-left bg-gold" style={{ animationDuration: `${LEAVE_MS}ms` }} />
      </div>
    </div>
  );
}
