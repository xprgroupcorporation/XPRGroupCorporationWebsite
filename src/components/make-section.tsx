"use client";

import { m } from "framer-motion";
import { useState } from "react";
import { make, site } from "@/content";
import { GlowLogo } from "./logo";
import { MapHud } from "./map-hud";
import { SectionHead } from "./ui";

/** Node map. Greek letters on hex frames, locked around a glowing XPR core. */
const GREEK: Record<string, string> = { alpha: "α", beta: "β", delta: "δ", omega: "Ω" };
// Positions as % of the square stage: the four diagonals of the ring.
const POS: Record<string, { x: number; y: number }> = {
  alpha: { x: 20, y: 20 },
  beta: { x: 80, y: 20 },
  delta: { x: 20, y: 80 },
  omega: { x: 80, y: 80 },
};
const hex = "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)";

export function MakeSection() {
  const [active, setActive] = useState("alpha");
  const node = make.nodes.find((n) => n.id === active) ?? make.nodes[0];

  return (
    <section id="make" aria-labelledby="make-title" className="screen screen-fill">
      <SectionHead id="make-title" label={make.label} title={make.title} sub={make.sub} />

      {/* Phone: stacked. Tablet and PC: map left, info right. */}
      <div className="md:grid md:min-h-[18rem] md:flex-1 md:grid-cols-[1.5fr_1fr] md:items-stretch md:gap-6">
        <div id="make-map" className="relative aspect-square w-full max-sm:aspect-auto max-sm:h-[29svh] md:aspect-auto md:h-full">
          {/* Square stage, as large as the space allows */}
          <div className="absolute inset-0 m-auto aspect-square max-h-full w-full max-sm:h-full max-sm:w-auto md:h-full md:w-auto md:max-w-full">
            {/* Aims in each time the slide arrives */}
            <m.div
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.25, rotate: -35 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <MapHud />
            </m.div>

            {/* Lines from the core to each node */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {Object.entries(POS).map(([id, p]) => {
                const on = id === active;
                return (
                  <line
                    key={id}
                    x1="50"
                    y1="50"
                    x2={p.x}
                    y2={p.y}
                    stroke={on ? "#f0d58a" : "#4a3b6b"}
                    strokeWidth={on ? 0.7 : 0.25}
                    strokeDasharray={on ? "2.4 1.2" : undefined}
                    className={on ? "hud-flow" : undefined}
                  />
                );
              })}
            </svg>

            <Core />

            {make.nodes.map((n) => {
              const on = n.id === active;
              const p = POS[n.id];
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setActive(n.id)}
                  aria-pressed={on}
                  aria-controls="make-panel"
                  aria-label={`${n.code} ${n.name}`}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  className="group absolute aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 outline-none"
                >
                  {/* Broken hex frame, snaps outward when selected */}
                  <svg
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                    fill="none"
                    className={`absolute inset-0 h-full w-full transition-transform duration-300 group-hover:scale-110 ${on ? "scale-105" : ""}`}
                  >
                    <path
                      d="M38 5H27L17 22M62 5H73L83 22M93 40L99 50L93 60M83 78L73 95H62M38 95H27L17 78M7 60L1 50L7 40"
                      stroke={on ? "#f0d58a" : "#8b6fc4"}
                      strokeOpacity={on ? 1 : 0.7}
                      strokeWidth={on ? 2.2 : 1.4}
                    />
                  </svg>
                  <span
                    aria-hidden="true"
                    style={{ clipPath: hex }}
                    className={`absolute left-[12%] top-[16%] flex h-[68%] w-[76%] flex-col items-center justify-center transition-colors duration-300 ${
                      on ? "bg-gold text-ink" : "bg-plate text-bone/75 group-hover:bg-line group-hover:text-bone"
                    }`}
                  >
                    <span className="font-display text-3xl leading-none lg:text-4xl">{GREEK[n.id]}</span>
                    <span className="mt-1 font-body text-[9px] uppercase tracking-[0.2em] lg:text-xs">{n.name}</span>
                  </span>
                  <span className="absolute inset-0 rounded-full group-focus-visible:ring-2 group-focus-visible:ring-lilac" />
                </button>
              );
            })}
          </div>
        </div>

        <SegmentPanel node={node} onPick={setActive} />
      </div>
    </section>
  );
}

/** Readout for the selected segment, with the road from today to the goal. */
function SegmentPanel({ node, onPick }: { node: (typeof make.nodes)[number]; onPick: (id: string) => void }) {
  const live = node.status === "Active";
  return (
    <div
      id="make-panel"
      role="region"
      aria-live="polite"
      aria-label={`${node.full} details`}
      className="relative z-10 mt-4 flex flex-col overflow-hidden border border-line bg-panel/90 max-sm:mt-2 md:mt-0 md:self-center"
    >
      {/* Corner brackets */}
      <span aria-hidden="true" className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-gold" />
      <span aria-hidden="true" className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-gold" />

      <m.div key={node.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }} className="relative p-6 max-sm:p-3 lg:p-7">
        <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-6 font-display text-[9rem] max-sm:text-[6rem] leading-none text-violet/15">
          {GREEK[node.id]}
        </span>
        <p className="flex items-center gap-3 font-body text-[11px] uppercase tracking-[0.25em]">
          <span className="border border-gold px-2 py-0.5 normal-case text-gold-hi">{node.symbol}</span>
          <span className={`flex items-center gap-1.5 ${live ? "text-gold-hi" : "text-lilac"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${live ? "animate-blink bg-gold-hi" : "bg-lilac"}`} />
            {node.status}
          </span>
        </p>
        <h3 className="mt-3 max-sm:mt-2 font-display text-2xl max-sm:text-xl font-medium uppercase leading-tight text-bone lg:text-3xl">{node.full}</h3>
        <p className="mt-1 font-body text-xs uppercase tracking-[0.25em] text-violet">{live ? node.headline : "Sealed"}</p>
        <p className="mt-3 max-sm:mt-1 max-sm:text-sm text-bone/80">{live ? node.text : make.comingSoon}</p>
        {live ? null : (
          <div aria-hidden="true" className="mt-4 max-sm:mt-2 grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="flex items-center gap-2 border border-dashed border-line px-3 py-2 text-sm text-mute">
                <span className="h-1.5 w-1.5 rotate-45 border border-lilac/60" />
                ???
              </span>
            ))}
          </div>
        )}
        <ul className="mt-4 max-sm:mt-2 grid grid-cols-2 gap-2 max-sm:gap-1 empty:hidden">
          {node.areas.map((a, i) => (
            <m.li
              key={a}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.07 }}
              className="flex items-center gap-2 border border-line bg-ink/60 px-3 py-2 max-sm:py-1 text-sm text-bone/85"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
              {a}
            </m.li>
          ))}
        </ul>
      </m.div>

      <ol aria-label="Segment roadmap" className="grid grid-cols-4 border-t border-line">
        {make.nodes.map((n) => {
          const on = n.id === node.id;
          return (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => onPick(n.id)}
                aria-label={`Show ${n.full}`}
                className={`w-full border-t-2 py-2 font-body text-xs tracking-[0.15em] transition-colors ${
                  on ? "border-gold bg-gold/10 text-gold-hi" : "border-transparent text-mute hover:text-bone"
                }`}
              >
                {n.symbol}
                <span className="block text-[9px] uppercase text-mute">{n.status === "Active" ? "Now" : "Sealed"}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The XPR logo seated in its own sigil, with a slow glow. */
export function Core() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[38%] -translate-x-1/2 -translate-y-1/2">
      <div
        aria-hidden="true"
        className="core-glow absolute -inset-[18%] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(168,92,255,0.75), rgba(168,92,255,0.22) 55%, transparent)" }}
      />
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none">
        <circle cx="100" cy="100" r="86" fill="#08050f" fillOpacity="0.92" stroke="#d4af5a" strokeWidth="1.5" />
        <g className="hud-spin-rev">
          <circle cx="100" cy="100" r="95" stroke="#d8bfff" strokeOpacity="0.8" strokeWidth="2" strokeDasharray="34 15.7" />
        </g>
        <g className="hud-spin">
          <path d="M100 18L182 100L100 182L18 100Z" stroke="#a85cff" strokeOpacity="0.75" />
          <path d="M42 42H158V158H42Z" stroke="#d4af5a" strokeOpacity="0.5" />
        </g>
        <circle className="core-ring" cx="100" cy="100" r="72" stroke="#a85cff" strokeWidth="1.5" />
        {[0, 90, 180, 270].map((d) => (
          <path key={d} d="M100 7l7 7-7 7-7-7Z" fill="#f0d58a" transform={`rotate(${d} 100 100)`} />
        ))}
      </svg>
      <div className="core-logo absolute left-1/2 top-1/2 aspect-[720/541] w-[62%] -translate-x-1/2 -translate-y-1/2">
        <GlowLogo alt={site.logoAlt} />
      </div>
    </div>
  );
}
