"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { arcPath, axisLines, pt, tickPath } from "@/lib/glyph";
import { useCaps, useLang } from "./providers";

/**
 * The careers page has one sigil that travels with the scroll and changes on the way:
 *   1. Seat: six filled seats round an empty one.
 *   2. Dial: a selector. The needle swings to the kind of work that is picked.
 *   3. Letter: three things feeding into one message.
 * Between slides the layers pull apart, a ring flashes, and the next sigil closes in.
 * All three place their nodes on the same 60 degree steps, so the nodes stay lined up while turning.
 * Each layer is its own flat sheet: only the sheets move, the lines are not redrawn.
 *
 * It sits in the empty boxes marked `data-seat` on each slide (careers-page.tsx).
 */
const GOLD = "#d4af5a";
const HI = "#f0d58a";
const VIOLET = "#a85cff";
const LILAC = "#d8bfff";
const INK = "#07050c";

const SIZE = 900; // drawing size in pixels, scaled to fit each place
const NODES = 214; // from the middle to each node

const diamond = (x: number, y: number, r: number) => `M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`;
const around = (n: number) => Array.from({ length: n }, (_, i) => (i * 360) / n);

/* ------------------------------------------------------------------ */
/* Layers                                                              */
/* ------------------------------------------------------------------ */

type Part = "outer" | "mid" | "nodes" | "inner";

/** `seconds` keeps the layer turning slowly; below zero turns it the other way. */
function Layer({ part, seconds, children }: { part: Part; seconds?: number; children: ReactNode }) {
  const turn: CSSProperties | undefined = seconds
    ? { animation: `hud-turn ${Math.abs(seconds)}s linear infinite ${seconds < 0 ? "reverse" : ""}` }
    : undefined;
  return (
    <div data-part={part} className="absolute inset-0 will-change-transform">
      <div className={`h-full w-full ${turn ? "big-turn" : ""}`} style={turn}>
        <svg viewBox="-330 -330 660 660" className="h-full w-full overflow-visible" fill="none">
          {children}
        </svg>
      </div>
    </div>
  );
}

/** Slide 1: every kind of work has a seat, and one in the middle is still empty. */
function Seat({ word }: { word: string }) {
  const at = around(6).map((d) => pt(0, 0, NODES, d));
  return (
    <>
      <Layer part="outer" seconds={120}>
        <circle r="318" stroke={GOLD} strokeOpacity="0.55" />
        <path d={tickPath(0, 0, 318, 120, 8, 10, 18)} stroke={GOLD} strokeOpacity="0.6" />
      </Layer>
      <Layer part="mid" seconds={-120}>
        <path d={around(3).map((a) => arcPath(0, 0, 284, a + 8, a + 112)).join("")} stroke={VIOLET} strokeOpacity="0.75" strokeWidth="7" strokeDasharray="1.6 6" />
      </Layer>
      <Layer part="nodes">
        <circle r={NODES} stroke={VIOLET} strokeOpacity="0.8" strokeWidth="1.6" />
        <path d={`M${at.map((p) => p.join(" ")).join("L")}Z`} stroke={GOLD} strokeOpacity="0.45" />
        <path d={axisLines(0, 0, 84, NODES - 30, 6)} stroke={VIOLET} strokeOpacity="0.5" strokeWidth="1.4" />
        {at.map(([x, y]) => (
          <g key={`${x} ${y}`}>
            <path d={diamond(x, y, 26)} fill={INK} stroke={GOLD} strokeWidth="1.6" />
            <path d={diamond(x, y, 11)} fill={LILAC} />
          </g>
        ))}
      </Layer>
      <Layer part="inner">
        <circle r="84" fill={INK} stroke={LILAC} strokeOpacity="0.35" />
        <path d={diamond(0, 0, 76)} stroke={HI} strokeWidth="2.4" strokeDasharray="9 7" className="station-beat" />
        <text textAnchor="middle" y="9" fontSize="27" fontWeight="600" fill={HI} className="font-display">
          {word}
        </text>
      </Layer>
    </>
  );
}

/** One plain symbol for each kind of work, by its id in content.ts. About 20 units wide. */
const SYMBOL: Record<string, string> = {
  code: "M-4 -7L-11 0L-4 7M4 -7L11 0L4 7",
  art: "M0 -11L9.5 -5.5V5.5L0 11L-9.5 5.5V-5.5ZM-9.5 -5.5L0 0L9.5 -5.5M0 0V11",
  design: "M-8 6C-8 -8 8 8 8 -6M-10.5 6H-5.5V11H-10.5ZM5.5 -11H10.5V-6H5.5Z",
  sound: "M-10 -3V3M-5 -7V7M0 -11V11M5 -6V6M10 -3V3",
  test: "M-6.5 0A6.5 6.5 0 1 0 6.5 0A6.5 6.5 0 1 0 -6.5 0M0 -11V-3M0 3V11M-11 0H-3M3 0H11",
  content: "M-11 -8H11V8H-11ZM-3 -4.5V4.5L5 0Z",
  marketing: "M-10 -3V3H-5L6 9V-9L-5 -3ZM-6 3L-4.5 10H-1.5L-2.5 4.5M10 -3.5V3.5",
  sales: "M-10 -10H0L10.5 0.5L0.5 10.5L-10 0ZM-6.8 -5A1.8 1.8 0 1 0 -3.2 -5A1.8 1.8 0 1 0 -6.8 -5",
  teach: "M0 -6C-3 -9 -7 -9 -11 -8V7C-7 6 -3 6 0 9C3 6 7 6 11 7V-8C7 -9 3 -9 0 -6V9",
  hr: "M-4 -6A4 4 0 1 0 4 -6A4 4 0 1 0 -4 -6M-9 10C-9 1 9 1 9 10Z",
  other: "M0 -11L11 0L0 11L-11 0ZM0 -4.5V4.5M-4.5 0H4.5",
  people: "M0 -5L-6 4M0 -5L6 4M-5 7H5M-3 -8A3 3 0 1 0 3 -8A3 3 0 1 0 -3 -8M-11 7A3 3 0 1 0 -5 7A3 3 0 1 0 -11 7M5 7A3 3 0 1 0 11 7A3 3 0 1 0 5 7",
};
const symbol = (id: string) => SYMBOL[id] ?? diamond(0, 0, 9);

/** The cut runs from the top left to the bottom right: Alpha above it in gold, Beta below it in violet. */
const CUT = 135;
const HALF = [
  { line: GOLD, bright: HI, at: pt(0, 0, 372, CUT - 90) },
  { line: VIOLET, bright: LILAC, at: pt(0, 0, 372, CUT + 90) },
];

/** Where each stop sits, clockwise from the top. The first one comes right after the cut. */
const stopAngle = (i: number, count: number) => CUT + 180 + ((i + 0.5) * 360) / count;

/** The same places in percent of the sigil's box, for the buttons laid over the stops (careers-page.tsx). */
export const dialStop = (i: number, count: number): CSSProperties => {
  const [x, y] = pt(0, 0, NODES, stopAngle(i, count));
  return { left: `${50 + x / 6.6}%`, top: `${50 + y / 6.6}%` };
};

/** Slide 2: a dial cut into the Alpha and Beta segments, with one stop for each kind of work. */
function Dial({ active }: { active: number }) {
  const { groups } = useLang().t.careers.work;
  const stops = groups.flatMap((g, half) => g.fields.map((f) => ({ id: f.id, half })));
  const step = 360 / stops.length;
  const angle = stopAngle(active, stops.length);
  // Counts on past a full turn, so the needle always takes the short way round.
  const [turn, setTurn] = useState(angle);
  const off = ((((angle - turn) % 360) + 540) % 360) - 180;
  if (Math.abs(off) > 0.01) setTurn(turn + off);

  const lit = stops[active].half;
  const { line, bright } = HALF[lit];
  const fade = (half: number) => ({ opacity: half === lit ? 1 : 0.5, transition: "opacity 0.5s" });
  const [x1, y1] = pt(0, 0, 356, CUT + 180);
  const [x2, y2] = pt(0, 0, 356, CUT);
  const cut = `M${x1} ${y1}L${x2} ${y2}`;

  return (
    <>
      <Layer part="outer">
        {HALF.map((h, half) => (
          <g key={h.line} style={fade(half)}>
            {stops.map((s, i) => {
              if (s.half !== half) return null;
              const [a, b] = [stopAngle(i, stops.length) - step / 2 + 3, stopAngle(i, stops.length) + step / 2 - 3];
              return (
                <g key={s.id}>
                  <path d={arcPath(0, 0, 318, a, b)} stroke={h.line} strokeOpacity="0.85" strokeWidth="2.4" />
                  <path d={arcPath(0, 0, 304, a, b)} stroke={h.line} strokeOpacity="0.65" strokeWidth="9" strokeDasharray="1.4 11.4" />
                </g>
              );
            })}
            <text x={h.at[0]} y={h.at[1] + 24} textAnchor="middle" fontSize="104" fill={h.bright} style={{ fontFamily: '"Times New Roman", serif' }}>
              {groups[half].letter}
            </text>
          </g>
        ))}
        <path d={axisLines(0, 0, 118, 326, stops.length, CUT)} stroke={GOLD} strokeOpacity="0.3" />
      </Layer>
      <Layer part="mid" seconds={-90}>
        <circle r="150" stroke={VIOLET} strokeOpacity="0.85" strokeWidth="8" strokeDasharray="1.6 6.25" />
        <circle r="138" stroke={LILAC} strokeOpacity="0.4" />
      </Layer>
      <Layer part="nodes">
        {/* The dark band cuts the rings apart. Two thin edges and a running light follow it. */}
        <path d={cut} stroke={INK} strokeWidth="20" />
        <g transform={`rotate(${CUT - 90})`}>
          <path d="M-338 -7H338" stroke={GOLD} strokeWidth="2" />
          <path d="M-338 7H338" stroke={VIOLET} strokeWidth="2" />
        </g>
        <path d={cut} className="line-march" stroke={HI} strokeWidth="3" strokeDasharray="4 10" />
        <path d={diamond(x1, y1, 13)} fill={HI} />
        <path d={diamond(x2, y2, 13)} fill={LILAC} />
        {stops.map((s, i) => {
          const [x, y] = pt(0, 0, NODES, stopAngle(i, stops.length));
          const on = i === active;
          const h = HALF[s.half];
          return (
            <g key={s.id} transform={`translate(${x} ${y})`}>
              <circle r="41" fill={on ? h.bright : INK} stroke={on ? h.bright : h.line} strokeWidth="2" className="transition-colors duration-300" />
              <path d={symbol(s.id)} transform="scale(1.7)" stroke={on ? INK : h.bright} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
      </Layer>
      <Layer part="inner">
        <g style={{ transform: `rotate(${turn}deg)`, transition: "transform 0.6s cubic-bezier(0.3, 0.7, 0.2, 1)" }}>
          <path d="M-9 -86L0 -166L9 -86Z" fill={bright} />
          <path d={arcPath(0, 0, 272, -11, 11)} stroke={bright} strokeWidth="5" />
          <path d={diamond(0, -272, 9)} fill={bright} />
        </g>
        <circle r="88" fill={INK} stroke={line} strokeWidth="2" />
        <circle r="76" stroke={line} strokeOpacity="0.8" strokeDasharray="3 6" />
        <path key={active} d={symbol(stops[active].id)} transform="scale(3.6)" stroke={bright} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      </Layer>
    </>
  );
}

/** Slide 3: three things go into one letter, and it is sent out. */
function Letter() {
  const at = around(3).map((d) => pt(0, 0, NODES, d));
  return (
    <>
      <Layer part="outer" seconds={160}>
        {[318, 300, 282].map((r, k) => (
          <path key={r} d={around(3).map((a) => arcPath(0, 0, r, a + 14 + k * 9, a + 106 - k * 9)).join("")} stroke={k === 1 ? VIOLET : GOLD} strokeOpacity={0.9 - k * 0.15} strokeWidth="2.4" />
        ))}
      </Layer>
      <Layer part="mid" seconds={-100}>
        <circle r="128" stroke={VIOLET} strokeWidth="7" strokeDasharray="1.6 8.45" />
        <circle r="142" stroke={LILAC} strokeOpacity="0.5" />
      </Layer>
      <Layer part="nodes">
        <path d={`M${at.map((p) => p.join(" ")).join("L")}Z`} stroke={GOLD} strokeWidth="2" />
        <path d={axisLines(0, 0, 96, NODES - 34, 3)} stroke={HI} strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
        {at.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="38" fill={INK} stroke={VIOLET} strokeWidth="1.8" />
            <path d={diamond(x, y, 27)} stroke={HI} strokeWidth="2" />
            <path d={diamond(x, y, 11)} fill={HI} />
          </g>
        ))}
      </Layer>
      <Layer part="inner">
        <circle r="92" fill={INK} stroke={GOLD} strokeWidth="2" />
        <path d="M-56 -36H56V36H-56ZM-56 -36L0 12L56 -36M-56 36L-18 -3M56 36L18 -3" stroke={LILAC} strokeWidth="2.6" strokeLinejoin="round" />
      </Layer>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Travel                                                              */
/* ------------------------------------------------------------------ */

type Spot = { x: number; y: number; d: number; opacity: number };
type Stop = Spot & { top: number };

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const ease = (v: number) => {
  const c = clamp(v);
  return c * c * (3 - 2 * c);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** How each layer moves when the sigil is fully pulled apart. */
const OPEN: Record<Part, { scale: number; turn: number }> = {
  outer: { scale: 0.45, turn: -70 },
  mid: { scale: 0.75, turn: 120 },
  nodes: { scale: 0.12, turn: 0 },
  inner: { scale: -0.7, turn: 0 },
};

export function CareersSigil({ active }: { active: number }) {
  const { reduced } = useCaps();
  const { careers } = useLang().t;
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = layer.current;
    if (!box) return;
    const sigils = Array.from(box.querySelectorAll<HTMLElement>("[data-sigil]"));
    const parts = sigils.map((s) => Array.from(s.querySelectorAll<HTMLElement>("[data-part]")));
    const [glow, gold, violet] = ["glow", "gold", "violet"].map((n) => box.querySelector<HTMLElement>(`[data-ring="${n}"]`)!);
    let stops: Stop[] = [];

    const put = (el: HTMLElement, s: Spot, opacity: number, grow = 1) => {
      el.style.transform = `translate(${s.x}px, ${s.y}px) scale(${(s.d / SIZE) * grow})`;
      el.style.opacity = String(opacity);
      el.style.display = opacity > 0.005 ? "block" : "none"; // out of sight costs nothing
    };
    const pull = (k: number, open: number, turn: number) => {
      for (const el of parts[k]) {
        const o = OPEN[el.dataset.part as Part];
        const own = el.dataset.part === "nodes" ? turn : o.turn * open * (turn < 0 ? -1 : 1);
        el.style.transform = `scale(${1 + o.scale * open}) rotate(${own}deg)`;
      }
    };

    const draw = () => {
      if (stops.length < 2) return;
      const y = window.scrollY;
      const last = stops.length - 2;
      const i = y >= stops[last].top ? last : 0;
      const a = stops[i];
      const b = stops[i + 1];
      let t = clamp((y - a.top) / (b.top - a.top || 1));
      if (reduced) t = Math.round(t);

      // On the way it swings through the middle of the screen, a little larger.
      const go = ease(t);
      const mid = Math.sin(Math.PI * t);
      const spot: Spot = {
        x: mix(mix(a.x, b.x, go), window.innerWidth / 2, mid * 0.55),
        y: mix(mix(a.y, b.y, go), window.innerHeight / 2, mid * 0.55),
        d: mix(a.d, b.d, go) * (1 + mid * 0.22),
        opacity: Math.max(mix(a.opacity, b.opacity, go), mid * 0.8),
      };

      sigils.forEach((el, k) => {
        if (k === i) {
          put(el, spot, spot.opacity * (1 - ease((t - 0.32) / 0.32)));
          pull(k, ease(t / 0.65), 60 * go);
        } else if (k === i + 1) {
          put(el, spot, spot.opacity * ease((t - 0.34) / 0.28));
          pull(k, 1 - ease((t - 0.35) / 0.65), 60 * go - 60);
        } else put(el, spot, 0);
      });
      put(glow, spot, Math.min(spot.opacity * 1.2, 1));
      // Two thin rings spread out at the moment one becomes the other
      const flash = (from: number) => clamp((t - from) / 0.42);
      const [g, v] = [flash(0.3), flash(0.4)];
      put(gold, spot, g > 0 && g < 1 ? (1 - g) * 0.9 : 0, 0.35 + g * 1.15);
      put(violet, spot, v > 0 && v < 1 ? (1 - v) * 0.8 : 0, 0.25 + v * 1.05);
    };

    const measure = () => {
      stops = Array.from(document.querySelectorAll<HTMLElement>("[data-seat]")).map((el) => {
        const slide = el.closest<HTMLElement>("section")!;
        const r = el.getBoundingClientRect();
        const s = slide.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top - s.top + r.height / 2, d: r.width, opacity: Number(getComputedStyle(el).opacity), top: slide.offsetTop };
      });
      draw();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    document.querySelectorAll("[data-seat], main > section > *").forEach((el) => ro.observe(el));
    window.addEventListener("scroll", draw, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", draw);
      window.removeEventListener("resize", measure);
    };
  }, [reduced]);

  const piece = "absolute left-0 top-0";
  const sized: CSSProperties = { width: SIZE, height: SIZE, marginLeft: -SIZE / 2, marginTop: -SIZE / 2, display: "none" };
  const ring = (color: string): CSSProperties => ({ ...sized, border: `3px solid ${color}`, boxShadow: `0 0 36px 4px ${color}55` });

  return (
    <div ref={layer} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="seat-in absolute inset-0">
        <div data-ring="glow" className={piece} style={sized}>
          <div className="absolute -inset-[12%] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(140,70,230,0.3), rgba(140,70,230,0))" }} />
        </div>
        <div data-sigil className={piece} style={sized}>
          <Seat word={careers.hero.seat} />
        </div>
        <div data-sigil className={piece} style={sized}>
          <Dial active={active} />
        </div>
        <div data-sigil className={piece} style={sized}>
          <Letter />
        </div>
        <div data-ring="gold" className={`${piece} rounded-full`} style={ring(HI)} />
        <div data-ring="violet" className={`${piece} rounded-full`} style={ring(VIOLET)} />
      </div>
    </div>
  );
}
