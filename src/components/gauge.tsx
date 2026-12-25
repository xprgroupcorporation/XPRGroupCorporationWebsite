"use client";

import {
  m,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useState } from "react";
import { arcPath, pt } from "@/lib/glyph";
import { useLang } from "./providers";

const START = -135;
const END = 135;
const TRACK = arcPath(50, 50, 38, START, END);
const TICKS = Array.from({ length: 28 }, (_, i) => {
  const deg = START + ((END - START) / 27) * i;
  const major = i % 9 === 0;
  const [x0, y0] = pt(50, 50, 38, deg);
  const [x1, y1] = pt(50, 50, major ? 30 : 33.5, deg);
  return `M${x0} ${y0}L${x1} ${y1}`;
}).join("");

/**
 * Pressure gauge. The needle follows scroll progress.
 * Lv.1 Exotic, Lv.2 Passionate, Lv.3 Revolutionize.
 */
export function Gauge() {
  const { t, tr } = useLang();
  const { game, levels } = t;
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.3 });
  const [level, setLevel] = useState(1);
  const [pct, setPct] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setLevel(levels.reduce<number>((acc, l) => (v >= l.at ? l.id : acc), 1));
    setPct(Math.round(Math.min(Math.max(v, 0), 1) * 100));
  });

  const needleX = useTransform(fill, (v) => pt(50, 50, 30, START + (END - START) * clamp(v))[0]);
  const needleY = useTransform(fill, (v) => pt(50, 50, 30, START + (END - START) * clamp(v))[1]);

  const current = levels[level - 1];
  const color = level === 1 ? "#f0d58a" : level === 2 ? "#a85cff" : "#d8bfff";

  return (
    <div className="asm asm-up pointer-events-none fixed bottom-2 left-3 z-[60] hidden flex-col sm:flex items-center gap-1 sm:left-4">
      <div
        role="progressbar"
        aria-label={`${game.gaugeLabel}. ${tr("Level")} ${current.id}, ${current.name}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        className="relative h-11 w-11 rounded-full bg-ink/90 shadow-[0_0_0_1px_rgba(212,175,90,0.35)] "
      >
        <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true" focusable="false" fill="none">
          <circle cx="50" cy="50" r="47" stroke="#241d33" strokeWidth="1.5" />
          <path d={TRACK} stroke="#241d33" strokeWidth="5" strokeLinecap="round" />
          <m.path
            d={TRACK}
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            style={{ pathLength: fill }}
          />
          <path d={TICKS} stroke="#9a95a8" strokeWidth="1" />
          <m.line x1="50" y1="50" x2={needleX} y2={needleY} stroke="#f4f0fa" strokeWidth="2" strokeLinecap="round" />
          <circle cx="50" cy="50" r="4" fill="#d4af5a" />
          {levels.slice(1).map((l) => {
            const [x, y] = pt(50, 50, 43, START + (END - START) * l.at);
            return <circle key={l.id} cx={x} cy={y} r="1.8" fill="#d8bfff" />;
          })}
        </svg>
        <span className="absolute inset-x-0 bottom-[14%] text-center font-body text-[7px] font-semibold uppercase tracking-wider text-bone">
          Lv.{current.id}
        </span>
      </div>
      <p
        aria-hidden="true"
        className="hidden font-body text-[8px] uppercase tracking-[0.15em] [text-shadow:0_0_6px_#050407] sm:block"
        style={{ color }}
      >
        {current.name}
      </p>
    </div>
  );
}

function clamp(v: number) {
  return Math.min(Math.max(v, 0), 1);
}
