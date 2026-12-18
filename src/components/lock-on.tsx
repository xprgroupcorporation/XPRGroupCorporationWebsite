"use client";

import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Core } from "./make-section";
import { MapHud } from "./map-hud";
import { useCaps } from "./providers";

/**
 * The jump from "What we make" to "Products": the sigil from the node map lifts
 * off, flies to the middle and turns into a targeting sight, and markers lock on
 * while the slide is still empty. Then the page fades in, and the sight drops to
 * the back, splits in two and becomes the background.
 */
const AIM_AT = 380; // markers are placed
const REVEAL_AT = 1150; // locked: fade the page in and send the sigil back
const LENGTH = 2150; // milliseconds on screen

/** Hides the Products slide (see globals.css) until the lock is made. */
const hold = (on: boolean) => {
  if (on) document.documentElement.dataset.lock = "";
  else delete document.documentElement.dataset.lock;
};

const GOLD = "#f0d58a";
const VIOLET = "#a85cff";
const SNAP = [0.2, 0.9, 0.2, 1] as const;

const MORPH = 0.35; // seconds: when the map sigil starts turning into the sight

type Spot = { x: number; y: number; size: number };

export function LockOn() {
  const { reduced } = useCaps();
  const { scrollY } = useScroll();
  const [run, setRun] = useState(0);
  const [live, setLive] = useState(false);

  // Fires once each time the page scrolls down out of "What we make". Scrolling on
  // past Products drops it at once, so it never plays over the next slide.
  useMotionValueEvent(scrollY, "change", (y) => {
    const from = scrollY.getPrevious() ?? y;
    const make = document.getElementById("make");
    const tools = document.getElementById("tools");
    if (reduced || !make || !tools || y - from > window.innerHeight * 1.05) return;
    const line = make.offsetTop + (tools.offsetTop - make.offsetTop) * 0.18;
    const past = tools.offsetTop + 8;
    const to = Number(document.documentElement.dataset.to ?? y);
    if (y > past) {
      hold(false);
      setLive(false);
    } else if (from < line && y >= line && to <= past) {
      hold(true);
      setRun((n) => n + 1);
      setLive(true);
    } else if (from >= line && y < line) {
      setLive(false); // turned back before it finished
    }
  });

  useEffect(() => {
    if (!live) return;
    const reveal = setTimeout(() => hold(false), REVEAL_AT);
    const done = setTimeout(() => setLive(false), LENGTH);
    return () => {
      clearTimeout(reveal);
      clearTimeout(done);
      hold(false);
    };
  }, [live, run]);

  return live ? <Sight key={run} /> : null;
}

/** Where something will be on screen once the Products slide has arrived. */
const settled = (el: Element | null): Spot[] => {
  const r = el?.getBoundingClientRect();
  const slide = document.getElementById("tools")?.getBoundingClientRect();
  if (!r || !slide || !r.width) return [];
  const y = r.top - slide.top + r.height / 2;
  if (y < 0 || y > window.innerHeight) return [];
  return [{ x: r.left + r.width / 2, y, size: Math.min(r.height, r.width) }];
};

/** Where the node map's sigil sits while "What we make" is on screen. */
const mapSpot = (): Spot => {
  const r = document.querySelector("#make-map > div")?.getBoundingClientRect();
  const slide = document.getElementById("make")?.getBoundingClientRect();
  if (!r || !slide) return { x: window.innerWidth / 2, y: window.innerHeight / 2, size: window.innerHeight * 0.7 };
  return { x: r.left + r.width / 2, y: r.top - slide.top + r.height / 2, size: Math.min(r.width, r.height) };
};

function Sight() {
  const { small } = useCaps();
  const [targets, setTargets] = useState<Spot[]>([]);
  const [stations, setStations] = useState<Spot[] | null>(null);
  const view = useRef({ w: window.innerWidth, h: window.innerHeight, map: mapSpot() });
  const { w, h, map } = view.current;

  useEffect(() => {
    const aim = setTimeout(() => {
      setTargets(
        [
          "#tools .stack-face",
          '#tools [aria-label="Product cards"] button[aria-pressed="true"]',
          "#tools h3",
        ].flatMap((q) => settled(document.querySelector(q))),
      );
    }, AIM_AT);
    const settle = setTimeout(() => {
      setStations(Array.from(document.querySelectorAll("#tools [data-station]")).flatMap(settled));
    }, REVEAL_AT);
    return () => {
      clearTimeout(aim);
      clearTimeout(settle);
    };
  }, []);

  const size = map.size;
  const grown = (Math.min(w, h) * 0.78) / size;

  return (
    <>
      {/* The map's sigil becomes the sight. One in front while locking; then two behind the page */}
      <div aria-hidden="true" className={`pointer-events-none fixed inset-0 overflow-hidden ${stations ? "z-0" : "z-40"}`}>
        {[0, 1].map((i) => {
          const home = stations?.[i];
          return (
            <m.div
              key={i}
              className="absolute left-0 top-0"
              style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
              initial={{ x: map.x, y: map.y, scale: 1, rotate: 0, opacity: i === 0 ? 1 : 0 }}
              animate={
                home
                  ? { x: home.x, y: home.y, scale: home.size / (size * 0.92), rotate: i === 0 ? 90 : 270, opacity: [0.5, 0.3, 0] }
                  : { x: w / 2, y: h / 2, scale: grown, rotate: 180, opacity: i === 0 ? 1 : 0 }
              }
              transition={
                home
                  ? { duration: 0.9, ease: [0.5, 0, 0.2, 1], opacity: { duration: 0.95, times: [0, 0.65, 1] } }
                  : { duration: 0.7, ease: [0.6, 0, 0.2, 1] }
              }
            >
              {/* The map's drawing shrinks away as the sight opens out of it */}
              {i === 0 ? (
                <m.div
                  className="absolute inset-0"
                  initial={{ opacity: 1, scale: 1 }}
                  animate={{ opacity: 0, scale: 0.55 }}
                  transition={{ delay: 0.3, duration: 0.4, ease: "easeIn" }}
                >
                  <MapHud />
                  {/* Turns the other way as fast as the sigil turns, so the logo stays upright */}
                  <m.div
                    className="absolute inset-0"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: -180 }}
                    transition={{ duration: 0.7, ease: [0.6, 0, 0.2, 1] }}
                  >
                    <Core />
                  </m.div>
                </m.div>
              ) : null}
              <m.div
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: MORPH, duration: 0.45, ease: SNAP }}
              >
                <Reticle />
              </m.div>
            </m.div>
          );
        })}
      </div>

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {/* Brackets close in from both sides. On a tall phone screen they come from the top and bottom instead,
          so they are not stretched thin. */}
      {[-1, 1].map((side) =>
        small ? (
          <m.div
            key={side}
            className="absolute inset-x-0 h-28"
            style={side < 0 ? { top: 0 } : { bottom: 0, scaleY: -1 }}
            initial={{ opacity: 0, y: side * 120 }}
            animate={{ opacity: [0, 1, 1, 0], y: [side * 120, 0, 0, side * 60] }}
            transition={{ delay: 0.2, duration: 1.1, times: [0, 0.2, 0.75, 1], ease: "easeOut" }}
          >
            <svg viewBox="0 0 400 80" preserveAspectRatio="none" fill="none" className="h-full w-full">
              <path d="M20 62C110 14 290 14 380 62" stroke={VIOLET} strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d="M44 74C124 34 276 34 356 74" stroke={GOLD} strokeWidth="1" strokeDasharray="3 7" vectorEffect="non-scaling-stroke" />
              <path d="M150 6L200 30L250 6" stroke={GOLD} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              {[170, 185, 200, 215, 230].map((x) => (
                <path key={x} d={`M${x} 38V52`} stroke="#d8bfff" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
          </m.div>
        ) : (
          <m.div
            key={side}
            className="absolute inset-y-0 w-40"
            style={side < 0 ? { left: 0 } : { right: 0, scaleX: -1 }}
            initial={{ opacity: 0, x: side * 120 }}
            animate={{ opacity: [0, 1, 1, 0], x: [side * 120, 0, 0, side * 60] }}
            transition={{ delay: 0.2, duration: 1.1, times: [0, 0.2, 0.75, 1], ease: "easeOut" }}
          >
            <svg viewBox="0 0 80 400" preserveAspectRatio="none" fill="none" className="h-full w-full">
              <path d="M62 20C14 110 14 290 62 380" stroke={VIOLET} strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d="M74 44C34 124 34 276 74 356" stroke={GOLD} strokeWidth="1" strokeDasharray="3 7" vectorEffect="non-scaling-stroke" />
              <path d="M6 150L30 200L6 250" stroke={GOLD} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              {[170, 185, 200, 215, 230].map((y) => (
                <path key={y} d={`M38 ${y}H52`} stroke="#d8bfff" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
          </m.div>
        ),
      )}

      {/* Lock markers, one after another */}
      {targets.map((t, i) => (
        <Marker key={i} spot={t} delay={i * 0.12} />
      ))}
      </div>
    </>
  );
}

/** The targeting sight. */
function Reticle() {
  return (
    <svg viewBox="0 0 200 200" fill="none" className="h-full w-full" style={{ filter: `drop-shadow(0 0 6px ${VIOLET})` }}>
      <Turn degrees={160}>
        <circle cx="100" cy="100" r="92" stroke={GOLD} strokeWidth="0.7" />
        <circle cx="100" cy="100" r="86" stroke={GOLD} strokeWidth="2.4" strokeDasharray="1 8" />
      </Turn>
      <Turn degrees={-220}>
        <circle cx="100" cy="100" r="68" stroke={VIOLET} strokeWidth="1.6" strokeDasharray="60 18 8 18" />
        <path d="M100 38L162 100L100 162L38 100Z" stroke="#d8bfff" strokeWidth="0.6" />
      </Turn>
      <Turn degrees={90}>
        <circle cx="100" cy="100" r="42" stroke={GOLD} strokeWidth="0.8" strokeDasharray="22 11" />
      </Turn>
      {/* Four chevrons pressing inward, and the cross hairs */}
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a} 100 100)`}>
          <m.g initial={{ y: -34, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: MORPH + 0.2, duration: 0.3, ease: SNAP }}>
            <path d="M88 4L100 18L112 4" stroke={GOLD} strokeWidth="2" />
            <path d="M92 0L100 9L108 0" stroke={VIOLET} strokeWidth="1.2" />
          </m.g>
          <path d="M100 52V82" stroke="#f4f0fa" strokeWidth="0.7" />
        </g>
      ))}
    </svg>
  );
}

/** A ring group that spins into place around the middle of the sight. */
function Turn({ degrees, children }: { degrees: number; children: React.ReactNode }) {
  return (
    <m.g
      style={{ originX: "100px", originY: "100px", transformBox: "view-box" }}
      initial={{ rotate: degrees }}
      animate={{ rotate: 0 }}
      transition={{ delay: MORPH, duration: 0.6, ease: SNAP }}
    >
      {children}
    </m.g>
  );
}

/** A gold diamond that closes on its target and throws off a ring of sparks. */
function Marker({ spot, delay }: { spot: Spot; delay: number }) {
  return (
    <div className="absolute" style={{ left: spot.x - 40, top: spot.y - 40, width: 80, height: 80 }}>
      <m.svg
        viewBox="0 0 80 80"
        fill="none"
        stroke={GOLD}
        className="h-full w-full overflow-visible"
        style={{ filter: `drop-shadow(0 0 5px ${GOLD})` }}
        initial={{ opacity: 0, scale: 3.2, rotate: -90 }}
        animate={{ opacity: [0, 1, 1, 0.2, 1, 0], scale: 1, rotate: 0 }}
        transition={{
          delay,
          duration: 0.35,
          ease: SNAP,
          opacity: { delay, duration: 0.65, times: [0, 0.15, 0.45, 0.55, 0.65, 1] },
        }}
      >
        <path d="M40 12L68 40L40 68L12 40Z" strokeWidth="2.5" />
        <path d="M40 24L56 40L40 56L24 40Z" strokeWidth="1" />
        <path d="M40 0V9M80 40H71M40 80V71M0 40H9" strokeWidth="2" />
      </m.svg>
      {Array.from({ length: 10 }, (_, k) => {
        const a = (k / 10) * Math.PI * 2;
        return (
          <m.span
            key={k}
            className="absolute left-1/2 top-1/2 h-1 w-1 rotate-45 bg-gold-hi"
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 1, 0], x: Math.cos(a) * 76, y: Math.sin(a) * 76 }}
            transition={{ delay: delay + 0.2, duration: 0.4, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}
