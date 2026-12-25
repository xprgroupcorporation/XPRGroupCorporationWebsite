"use client";

import { type MotionValue, m, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { tools } from "@/content";
import { useCaps } from "./providers";

/**
 * The Home sigil: a clear middle (rings, dashed arcs, nested diamond) and two tilted
 * orbit rings around it. Each orbit has two lines of writing that go all the way round:
 * the XPR tagline on the upper line, your product names on the lower line. The
 * product names are read from `tools.items` in content.ts, so adding or renaming a
 * product there changes this too.
 *
 * Drawn once on flat sheets (see globals.css), so only the sheets turn and phones stay smooth.
 * The orbits fade smoothly from bright (near side) to dim (far side). No stars, crosses or letters.
 */

const GOLD = "#d4af5a";
const HI = "#f0d58a";
const VIOLET = "#a85cff";
const LILAC = "#d8bfff";
const INK = "#07050c";

// Where the orbits sit against the middle (from the layout canvas): a little right and lower.
const RING_SHIFT = [2, 22] as const;

const TAGLINE = "EXOTIC THINKING  ·  PASSIONATE EXECUTION  ·  REVOLUTIONIZE CREATIONS  ·  ";
const PRODUCTS = tools.items.map((t) => t.name.toUpperCase()).join("  ·  ") + "  ·  ";

type P = [number, number];
const f = (n: number) => n.toFixed(1);
const d = (p: P[]) => "M" + p.map(([x, y]) => `${f(x)} ${f(y)}`).join("L");

/** Points on an ellipse tilted by `tilt` degrees, from angle a0 to a1 (radians, y down). */
function ellipse(rx: number, ry: number, tilt: number, a0: number, a1: number, n = 120): P[] {
  const r = (tilt * Math.PI) / 180;
  const out: P[] = [];
  for (let k = 0; k <= n; k++) {
    const a = a0 + ((a1 - a0) * k) / n;
    const x = rx * Math.cos(a);
    const y = ry * Math.sin(a);
    out.push([x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]);
  }
  return out;
}

/** The same line moved sideways by `off` (positive is to the right of the direction of travel). */
function shift(p: P[], off: number): P[] {
  return p.map(([x, y], i) => {
    const a = p[Math.max(i - 1, 0)];
    const b = p[Math.min(i + 1, p.length - 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    return [x - (dy / l) * off, y + (dx / l) * off];
  });
}

const diamond = (r: number) => `M0 ${-r}L${r} 0L0 ${r}L${-r} 0Z`;
const dot = (x: number, y: number, r: number) => `M${f(x)} ${f(y - r)}L${f(x + r)} ${f(y)}L${f(x)} ${f(y + r)}L${f(x - r)} ${f(y)}Z`;

type Orbit = { rx: number; ry: number; tilt: number; line: string; text: string; dur: number; from: number };
const ORBITS: Orbit[] = [
  { rx: 590, ry: 205, tilt: -16, line: VIOLET, text: LILAC, dur: 45, from: -12 },
  { rx: 810, ry: 305, tilt: 12, line: GOLD, text: HI, dur: 70, from: -41 },
];

// Near side (bottom) is bright, far side (top) is dim, with a smooth ramp between.
const RAMP: [number, number][] = [
  [0, 0.2],
  [0.3, 0.3],
  [0.55, 0.5],
  [0.78, 0.82],
  [1, 1],
];

function Ramp({ id, tilt, color, k = 1 }: { id: string; tilt: number; color: string; k?: number }) {
  const r = (tilt * Math.PI) / 180;
  const h = 330;
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={f(h * Math.sin(r))} y1={f(-h * Math.cos(r))} x2={f(-h * Math.sin(r))} y2={f(h * Math.cos(r))}>
      {RAMP.map(([o, a]) => (
        <stop key={o} offset={o} stopColor={color} stopOpacity={a * k} />
      ))}
    </linearGradient>
  );
}

/** One orbit: two bands, each a pair of thin lines with writing between them, over the back half and the front half. */
/** Width of one letter at this size, about, used to make the writing repeat without a seam. */
const CHAR = 8.9;
const SPEED = 30; // units a second

function Rings({ o, n, move }: { o: Orbit; n: number; move: boolean }) {
  const lineId = `hs-l${n}`;
  const textId = `hs-t${n}`;
  const backId = `hs-b${n}`;
  const halves = [
    { key: "back", pts: ellipse(o.rx, o.ry, o.tilt, Math.PI, 2 * Math.PI) }, // over the top, left to right
    { key: "front", pts: ellipse(o.rx, o.ry, o.tilt, Math.PI, 0) }, // along the bottom, left to right
  ];
  const bands = [
    { key: "tag", off: -11, unit: TAGLINE },
    { key: "prod", off: 11, unit: PRODUCTS },
  ];
  return (
    <>
      <defs>
        <Ramp id={lineId} tilt={o.tilt} color={o.line} />
        <Ramp id={textId} tilt={o.tilt} color={o.text} />
        {/* A dark backing, so the middle sigil behind a ring does not show through its writing */}
        <Ramp id={backId} tilt={o.tilt} color={INK} k={0.8} />
      </defs>
      {halves.map((h) =>
        bands.map((b) => {
          const id = `hs-p${n}-${h.key}-${b.key}`;
          const k = h.pts.length;
          const run = shift(h.pts, b.off + 3.6).slice(Math.floor(k * 0.03), Math.ceil(k * 0.97));
          // One repeat of the writing is `period` long; the text is moved by exactly that, so it loops without a jump.
          const length = run.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - run[i - 1][0], q[1] - run[i - 1][1]) : 0), 0);
          const period = b.unit.length * CHAR;
          const copies = Math.ceil((length + period) / period) + 1;
          // The near side (front) moves one way and the far side (back) the other, like a real orbit.
          const dir = h.key === "front" ? [0, -period] : [-period, 0];
          return (
            <g key={id}>
              <path
                d={`${d(shift(h.pts, b.off - 9))}${d(shift(h.pts, b.off + 9).reverse()).replace(/^M/, "L")}Z`}
                fill={`url(#${backId})`}
                stroke="none"
              />
              <path d={d(shift(h.pts, b.off - 9))} stroke={`url(#${lineId})`} strokeWidth="0.9" />
              <path d={d(shift(h.pts, b.off + 9))} stroke={`url(#${lineId})`} strokeWidth="0.9" />
              <path id={id} d={d(run)} />
              <text fontFamily="var(--font-display), Georgia, serif" fontWeight="600" fontSize="10.5" letterSpacing="1" fill={`url(#${textId})`} stroke="none">
                <textPath
                  href={`#${id}`}
                  startOffset={dir[0]}
                  textLength={copies * period}
                  lengthAdjust="spacing"
                  data-flow={move ? `${f(dir[0])} ${f(dir[1])} ${f(period / SPEED)}` : undefined}
                >
                  {b.unit.repeat(copies)}
                </textPath>
              </text>
            </g>
          );
        }),
      )}
    </>
  );
}

/** A small flat copy of the old homepage sigil that travels along an orbit. */
function Mini({ size }: { size: number }) {
  const s = size / 100;
  return (
    <g transform={`scale(${s})`}>
      <circle r="108" fill={VIOLET} opacity="0.13" />
      <circle r="100" fill={INK} fillOpacity="0.94" stroke={GOLD} strokeWidth="1.6" />
      <g className="mini-turn mini-a">
      {Array.from({ length: 72 }, (_, i) => {
        const a = (i * Math.PI * 2) / 72;
        const l = i % 6 === 0 ? 10 : 5;
        return <line key={i} x1={f(100 * Math.cos(a))} y1={f(100 * Math.sin(a))} x2={f((100 - l) * Math.cos(a))} y2={f((100 - l) * Math.sin(a))} stroke={GOLD} strokeWidth="1.2" />;
      })}
      </g>
      <circle r="86" stroke={GOLD} strokeWidth="1.3" />
      <g className="mini-turn mini-b">
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 22.5}) translate(0 -86)`} d="M-7 0Q0 -7 7 0Q0 7 -7 0Z" fill={INK} stroke={HI} strokeWidth="1.5" />
      ))}
      </g>
      {(
        [
          [76, GOLD],
          [51, VIOLET],
          [26, LILAC],
        ] as const
      ).map(([r, c]) => (
        <g key={r} className={`mini-turn mini-d${r}`}>
          <path d={diamond(r)} stroke={c} strokeWidth="2" />
          <path d={[dot(0, -r, 5.5), dot(r, 0, 5.5), dot(0, r, 5.5), dot(-r, 0, 5.5)].join("")} fill={LILAC} stroke="none" />
        </g>
      ))}
    </g>
  );
}

/**
 * Phones: each small sigil is its own little layer, moved along its orbit by the
 * graphics chip. Nothing is redrawn while it travels, and no script runs per frame.
 */
function PhonePlanet({ o, k, size, move }: { o: Orbit; k: number; size: number; move: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const box = 2.2 * size; // width of the layer, in the sigil's own units
  const at = (a: number) => {
    const t = (o.tilt * Math.PI) / 180;
    const x = o.rx * Math.cos(a);
    const y = o.ry * Math.sin(a);
    const X = RING_SHIFT[0] + x * Math.cos(t) - y * Math.sin(t);
    const Y = RING_SHIFT[1] + x * Math.sin(t) + y * Math.cos(t);
    const depth = Math.sin(a);
    return {
      // percent of the layer's own size, so it still fits when the sigil changes size
      transform: `translate(${f((X / box) * 100)}%, ${f((Y / box) * 100)}%)`,
      opacity: Number((depth >= 0 ? 0.4 + 0.6 * depth : 0.4 + 0.28 * depth).toFixed(2)),
    };
  };
  const still = at(k ? -Math.PI / 2 : Math.PI / 2);

  useEffect(() => {
    if (!move || !ref.current) return;
    const from = o.from - (k * o.dur) / 2;
    const run = ref.current.animate(
      Array.from({ length: 61 }, (_, i) => at(Math.PI - (2 * Math.PI * i) / 60)),
      { duration: o.dur * 1000, delay: -((((-from % o.dur) + o.dur) % o.dur) * 1000), iterations: Infinity },
    );
    return () => run.cancel();
    // The path only depends on the orbit, which never changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [move]);

  const edge = `${((675 - box / 2) / 1350) * 100}%`;
  return (
    <div
      ref={ref}
      data-phone-planet
      className="absolute aspect-square will-change-[transform,opacity]"
      style={{ left: edge, top: edge, width: `${(box / 1350) * 100}%`, ...still }}
    >
      <svg viewBox={`${-box / 2} ${-box / 2} ${box} ${box}`} className="h-full w-full overflow-visible" fill="none" aria-hidden="true">
        <g transform={`rotate(${o.tilt})`}>
          <Mini size={size} />
        </g>
      </svg>
    </div>
  );
}

/** The middle sigil: dashed arcs turning slowly, rings and two nested diamonds. Sits at the very back. */
export function HomeCore() {
  const arcs = [8, 128, 248]
    .map((a0) => d(Array.from({ length: 41 }, (_, i) => {
      const a = ((a0 + (104 * i) / 40) * Math.PI) / 180;
      return [316 * Math.cos(a), 316 * Math.sin(a)] as P;
    })))
    .join("");
  const nodes = [340, 274].flatMap((r) => [dot(0, -r, 10), dot(r, 0, 10), dot(0, r, 10), dot(-r, 0, 10)]).join("");
  const sheet = "absolute inset-0";
  const svg = "h-full w-full overflow-visible";
  return (
    <>
      {/* The middle: dashed arcs turning slowly, two rings, the diamond */}
      <div className={`${sheet} home-sheet home-rim`}>
        <div className="home-rim-turn absolute inset-0">
          <svg viewBox="-675 -675 1350 1350" className={svg} fill="none" aria-hidden="true">
            <path d={arcs} stroke={VIOLET} strokeWidth="8" strokeDasharray="1.6 5.4" />
          </svg>
        </div>
      </div>
      <div className={`${sheet} home-sheet home-ring`}>
        <svg viewBox="-675 -675 1350 1350" className={svg} fill="none" aria-hidden="true">
          <circle r="210" stroke={VIOLET} strokeWidth="3.4" />
          <circle r="229" stroke={GOLD} strokeWidth="1.8" />
          <circle r="180" stroke={LILAC} strokeOpacity="0.7" strokeWidth="1.3" />
        </svg>
      </div>
      <div className={`${sheet} home-sheet home-dia`}>
        <svg viewBox="-675 -675 1350 1350" className={svg} fill="none" aria-hidden="true">
          <path d={diamond(340)} stroke={GOLD} strokeWidth="2.4" />
          <path d={diamond(274)} stroke={VIOLET} strokeWidth="2.2" />
          <path d={nodes} fill={LILAC} stroke="none" />
        </svg>
      </div>
    </>
  );
}

/** The two tilted orbit rings with their moving writing, and the two small sigils going round. */
export function HomeOrbits({ rings }: { rings: MotionValue<number> }) {
  const { reduced, small } = useCaps();
  const move = !reduced && !small;
  // The two small sigils go round on phones too (see PhonePlanet); the writing only moves on bigger screens.
  const planetsMove = !reduced;
  const root = useRef<HTMLDivElement>(null);
  // Once the orbits have faded out they are switched off, so scrolling on from Home costs nothing.
  const shown = useTransform(rings, (v) => (v > 0.01 ? "block" : "none"));

  // The writing goes round the orbits. (Browsers do not animate startOffset themselves, so this does it.)
  // It stops when the sigil is hidden or the tab is in the background.
  useEffect(() => {
    const box = root.current;
    if (!planetsMove || small || !box) return; // phones need no script here
    const planets = Array.from((box.parentElement ?? box).querySelectorAll<SVGGElement>("[data-planet]")).map((el) => {
      const [rx, ry, dur, from] = (el.dataset.planet ?? "").split(" ").map(Number);
      return { el, rx, ry, dur, from };
    });
    const lines = !move ? [] : Array.from(box.querySelectorAll<SVGTextPathElement>("textPath[data-flow]")).map((el) => {
      const [from, to, dur] = (el.dataset.flow ?? "").split(" ").map(Number);
      return { el, from, to, dur };
    });
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 33 || document.hidden || window.scrollY > 4 || box.getClientRects().length === 0) return; // about 30 a second
      last = now;
      const s = now / 1000;
      for (const l of lines) l.el.setAttribute("startOffset", String(l.from + (l.to - l.from) * ((s / l.dur) % 1)));
      // The small sigils: along the near side from left to right, then back over the far side. Dim at the back.
      for (const p of planets) {
        const a = Math.PI - 2 * Math.PI * ((((s - p.from) / p.dur) % 1 + 1) % 1);
        const depth = Math.sin(a);
        p.el.setAttribute("transform", `translate(${(p.rx * Math.cos(a)).toFixed(1)} ${(p.ry * depth).toFixed(1)})`);
        p.el.setAttribute("opacity", (depth >= 0 ? 0.4 + 0.6 * depth : 0.4 + 0.28 * depth).toFixed(2));
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [move, planetsMove, small]);
  const sheet = "absolute inset-0";
  const svg = "h-full w-full overflow-visible";
  return (
    <>
      {/* The two orbits, with writing */}
      <m.div ref={root} style={{ opacity: rings, display: shown }} className={`${sheet} home-sheet home-orbits`}>
        <svg lang="en" viewBox="-675 -675 1350 1350" className={svg} fill="none" aria-hidden="true">
          <g transform={`translate(${RING_SHIFT[0]} ${RING_SHIFT[1]})`}>
            {ORBITS.map((o, i) => (
              <Rings key={i} o={o} n={i} move={move} />
            ))}
          </g>
        </svg>
      </m.div>
      {/* The two small sigils going round (still on reduced motion) */}
      <m.div style={{ opacity: rings, display: shown }} className={`${sheet} home-sheet home-orbits`}>
        {small ? (
          ORBITS.map((o, i) => [0, 1].map((k) => <PhonePlanet key={`${i}-${k}`} o={o} k={k} size={i === 0 ? 42 : 50} move={planetsMove} />))
        ) : (
        <svg viewBox="-675 -675 1350 1350" className={svg} fill="none" aria-hidden="true">
          {ORBITS.map((o, i) => (
            <g key={i} transform={`translate(${RING_SHIFT[0]} ${RING_SHIFT[1]}) rotate(${o.tilt})`}>
              {[0, 1].map((k) => (
                <g
                  key={k}
                  data-planet={planetsMove ? `${o.rx} ${o.ry} ${o.dur} ${o.from - (k * o.dur) / 2}` : undefined}
                  transform={`translate(0 ${k ? -o.ry : o.ry})`}
                >
                  <Mini size={i === 0 ? 42 : 50} />
                </g>
              ))}
            </g>
          ))}
        </svg>
        )}
      </m.div>
    </>
  );
}

export function HomeSigil({ rings }: { rings: MotionValue<number> }) {
  return (
    <>
      <HomeCore />
      <HomeOrbits rings={rings} />
    </>
  );
}
