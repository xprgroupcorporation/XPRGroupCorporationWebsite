"use client";

import { m } from "framer-motion";
import type { CSSProperties } from "react";
import {
  axisLines,
  circlePath,
  diamondDots,
  diamondPath,
  lotusPath,
  pt,
  tickPath,
} from "@/lib/glyph";

/**
 * The XPR formula, one grid, three phases.
 *   Exotic        gold     lotus ring: Thai linework
 *   Passionate    violet   middle diamond: the energy
 *   Revolutionize lilac    inner diamond and nodes: locked in alignment
 * Everything is derived from one set of 8 axes, so it reads as a system.
 *
 * Intro draws like the seal: faint ghost lines, then a white line sweeps in with
 * a violet glow and settles into its colour.
 */

const C = 300;
const EASE = [0.2, 0.8, 0.2, 1] as const;

const COL = {
  white: "#f4f0fa",
  gold: "#d4af5a",
  goldHi: "#f0d58a",
  violet: "#a85cff",
  lilac: "#d8bfff",
  mute: "#9a95a8",
};

const G = {
  ring: circlePath(C, C, 268),
  ticks: tickPath(C, C, 268, 72, 5, 6, 11),
  lotusRing: circlePath(C, C, 232),
  lotus: lotusPath(C, C, 232, 24, 13, 6),
  dOuter: diamondPath(C, C, 206),
  dMid: diamondPath(C, C, 138),
  dInner: diamondPath(C, C, 70),
  axes: axisLines(C, C, 70, 268, 8),
  frame: diamondPath(C, C, 46),
  nodes: diamondDots(
    [0, 90, 180, 270].flatMap((d) => [pt(C, C, 206, d), pt(C, C, 138, d), pt(C, C, 70, d)]),
    4.5,
  ),
};

type Mode = "hero" | "intro";

type Item = {
  key: string;
  d: string;
  color: string;
  width: number;
  delay: number;
  dur: number;
  fill?: boolean;
};

/** Order of drawing in the intro. */
const SPEED = 0.45; // lower is faster

const ITEMS: Item[] = [
  { key: "ring", d: G.ring, color: COL.white, width: 1.2, delay: 0.1, dur: 0.8 },
  { key: "ticks", d: G.ticks, color: COL.mute, width: 1.2, delay: 0.9, dur: 0.7 },
  { key: "axes", d: G.axes, color: COL.gold, width: 1, delay: 1.5, dur: 0.7 },
  { key: "dOuter", d: G.dOuter, color: COL.gold, width: 1.4, delay: 1.6, dur: 0.7 },
  { key: "dMid", d: G.dMid, color: COL.violet, width: 1.6, delay: 1.9, dur: 0.7 },
  { key: "dInner", d: G.dInner, color: COL.lilac, width: 1.6, delay: 2.2, dur: 0.6 },
  { key: "lotusRing", d: G.lotusRing, color: COL.gold, width: 1.2, delay: 2.4, dur: 0.6 },
  { key: "lotus", d: G.lotus, color: COL.goldHi, width: 1.2, delay: 2.6, dur: 0.6 },
  { key: "nodes", d: G.nodes, color: COL.white, width: 1, delay: 3.0, dur: 0.3, fill: true },
];

const glowStyle = (color: string, on: boolean): CSSProperties => ({
  filter: on ? `drop-shadow(0 0 6px ${color})` : "none",
  transition: "filter 0.6s ease",
});

function IntroItem({ it }: { it: Item }) {
  return (
    <g>
      {/* Ghost: the unbuilt line, faint */}
      <path d={it.d} fill="none" stroke={COL.mute} strokeOpacity={0.16} strokeWidth={0.8} />
      <m.path
        d={it.d}
        fill={it.fill ? COL.white : "none"}
        fillOpacity={it.fill ? 0 : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={it.width}
        initial={{ pathLength: 0, opacity: 0, stroke: COL.white }}
        animate={{ pathLength: 1, opacity: 1, stroke: it.color, fillOpacity: it.fill ? 1 : undefined }}
        transition={{
          pathLength: { delay: it.delay * SPEED, duration: it.dur * SPEED, ease: "easeInOut" },
          opacity: { delay: it.delay * SPEED, duration: 0.05 },
          stroke: { delay: (it.delay + it.dur) * SPEED, duration: 0.3 },
          fillOpacity: { delay: (it.delay + it.dur) * SPEED, duration: 0.2 },
        }}
      />
    </g>
  );
}

export function FormulaSvg({
  mode = "hero",
  lit = 3,
  logo = true,
  prefix = "f",
  className = "",
}: {
  mode?: Mode;
  /** Intro only. How many phases are lit: 0 none, 1 Exotic, 2 Passionate, 3 Revolutionize. */
  lit?: number;
  logo?: boolean;
  prefix?: string;
  className?: string;
}) {
  const intro = mode === "intro";
  const o = (item: string) => ITEMS.find((i) => i.key === item)!;

  return (
    <svg viewBox="0 0 600 600" className={className} fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${prefix}-core`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#a85cff" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="#6d28d9" stopOpacity="0.16" />
          <stop offset="1" stopColor="#a85cff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {intro ? (
        <>
          {/* Machine: ring, ticks */}
          <g style={glowStyle(COL.violet, true)}>
            <IntroItem it={o("ring")} />
            <IntroItem it={o("ticks")} />
          </g>
          {/* System: axes and diamonds */}
          <g style={glowStyle(COL.violet, true)}>
            <IntroItem it={o("axes")} />
            <IntroItem it={o("dOuter")} />
          </g>
          <g style={glowStyle(COL.violet, lit >= 2)}>
            <IntroItem it={o("dMid")} />
          </g>
          <g style={glowStyle(COL.lilac, lit >= 3)}>
            <IntroItem it={o("dInner")} />
            <IntroItem it={o("nodes")} />
          </g>
          {/* Exotic: Thai lotus ring */}
          <g style={glowStyle(COL.goldHi, lit >= 1)}>
            <IntroItem it={o("lotusRing")} />
            <IntroItem it={o("lotus")} />
          </g>
        </>
      ) : (
        <>
          {/* sig-* layers open apart while the travelling sigil is in flight */}
          <g className="sig-layer sig-rim">
            <g className="origin-center animate-spin-rev [transform-box:fill-box]">
              <path d={G.ticks} stroke={COL.mute} strokeOpacity={0.55} strokeWidth={1.2} />
            </g>
            <path d={G.ring} stroke={COL.white} strokeOpacity={0.35} strokeWidth={1.2} />
          </g>
          <path d={G.axes} stroke={COL.gold} strokeOpacity={0.4} strokeWidth={1} />
          <g className="sig-layer sig-outer">
            <path d={G.dOuter} stroke={COL.gold} strokeOpacity={0.8} strokeWidth={1.4} />
          </g>
          <g className="sig-layer sig-mid">
            <path d={G.dMid} stroke={COL.violet} strokeWidth={1.6} />
          </g>
          <g className="sig-layer sig-inner">
            <path d={G.dInner} stroke={COL.lilac} strokeOpacity={0.9} strokeWidth={1.6} />
            <path d={G.nodes} fill={COL.white} fillOpacity={0.9} />
          </g>
          <g className="sig-layer sig-lotus">
            <g className="origin-center animate-spin-slow [transform-box:fill-box]">
              <path d={G.lotusRing} stroke={COL.gold} strokeOpacity={0.7} strokeWidth={1.2} />
              <path d={G.lotus} stroke={COL.goldHi} strokeOpacity={0.9} strokeWidth={1.2} />
            </g>
          </g>
        </>
      )}

      {/* Core: the logo over a soft violet glow, inside a small gold frame */}
      {logo ? (
        <m.g
          initial={intro ? { opacity: 0, scale: 0.88 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: intro ? 3.3 * SPEED : 0, duration: 0.45, ease: EASE }}
        >
          <circle cx={C} cy={C} r={100} fill={`url(#${prefix}-core)`} />
          <path d={G.frame} stroke={COL.gold} strokeOpacity={0.6} strokeWidth={1} />
          <image
            href="/assets/xpr-logo.webp"
            x={C - 54}
            y={C - 41}
            width={108}
            height={81}
            preserveAspectRatio="xMidYMid meet"
          />
        </m.g>
      ) : null}
    </svg>
  );
}
