"use client";

import { m } from "framer-motion";

/** A long sigil line that draws itself from left to right behind a slide. */
const GOLD = "#d4af5a";
const VIOLET = "#a85cff";
const diamond = (x: number, y: number, r: number) => `M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`;
const STATIONS = [210, 800, 1390];

export function LineSigil() {
  return (
    // The outer box is watched. A fully clipped box never counts as in view.
    <m.div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-[56%] h-[78svh] w-screen -translate-x-1/2 -translate-y-1/2"
      initial="hide"
      whileInView="show"
      viewport={{ amount: 0.4 }}
    >
      <m.div
        className="h-full w-full"
        variants={{ hide: { clipPath: "inset(0 100% 0 0)" }, show: { clipPath: "inset(0 0% 0 0)" } }}
        transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
      >
      <svg viewBox="0 0 1600 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full opacity-40" fill="none">
        <path d="M0 300H1600" stroke={GOLD} strokeOpacity="0.6" />
        <path className="line-march" d="M0 60H1600M0 540H1600" stroke={GOLD} strokeOpacity="0.5" strokeDasharray="2 12" strokeWidth="2" />
        <path d="M0 300L210 90L800 510L1390 90L1600 300" stroke={VIOLET} strokeOpacity="0.6" />
        <path d="M0 300L210 510L800 90L1390 510L1600 300" stroke={VIOLET} strokeOpacity="0.35" />
        {/* A pulse of light running left to right */}
        <path className="line-pulse" d="M0 300H1600" stroke="#f0d58a" strokeWidth="4" strokeLinecap="round" strokeDasharray="140 1660" />
        {STATIONS.map((x, i) => (
          <g key={x}>
            <g className="station-turn">
              <circle cx={x} cy="300" r="150" stroke={GOLD} strokeOpacity="0.7" />
              <circle cx={x} cy="300" r="170" stroke={GOLD} strokeOpacity="0.6" strokeDasharray="2 10" strokeWidth="4" />
              <path d={diamond(x, 300, 150)} stroke={VIOLET} />
            </g>
            <g className="station-turn station-back">
              <path d={diamond(x, 300, 96)} stroke={GOLD} />
              <circle cx={x} cy="300" r="68" stroke={VIOLET} strokeDasharray="36 17.4" strokeWidth="3" />
            </g>
            <path className="station-beat" style={{ animationDelay: `${i * 0.8}s` }} d={diamond(x, 300, 24)} fill={GOLD} />
          </g>
        ))}
      </svg>
      </m.div>
    </m.div>
  );
}
