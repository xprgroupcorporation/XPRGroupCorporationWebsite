"use client";

import { m } from "framer-motion";
import { about, links } from "@/content";
import { SectionHead } from "./ui";

const seen = { amount: 0.3 } as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: seen,
  transition: { delay, duration: 0.55, ease: [0.2, 0.8, 0.2, 1] as const },
});

/** The formal page: the goal, the branches working toward it, and a short profile. */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="screen">
      <SectionHead id="about-title" label={about.label} title={about.title} sub={about.sub} />

      <div className="screen-body">
        <div className="grid items-center gap-6 max-sm:gap-3 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <div className="flex flex-col">
            {/* The goal on top, with lines running down to the branches that work toward it */}
            <m.div {...rise(0)} className="relative overflow-hidden border border-gold bg-gradient-to-br from-violet/30 via-panel to-panel p-5 max-sm:p-3 text-center shadow-[0_0_44px_rgba(168,92,255,0.25)]">
              <Seal turn={0} />
              <p className="relative font-body text-[11px] uppercase tracking-[0.3em] text-gold">{about.goal.label}</p>
              <h3 className="relative mt-1 font-display text-2xl max-sm:text-xl font-medium text-gold-hi lg:text-3xl">{about.goal.name}</h3>
              <p className="relative mt-1 max-sm:text-sm text-bone/85">{about.goal.text}</p>
            </m.div>

            <m.svg
              {...rise(0.2)}
              aria-hidden="true"
              viewBox="0 0 100 40"
              preserveAspectRatio="none"
              fill="none"
              className="hidden h-12 w-full sm:block"
            >
              {/* Light travels upward, from each branch to the goal */}
              {["M25 40V20H50V0", "M75 40V20H50V0"].map((d) => (
                <g key={d}>
                  <path d={d} stroke="#d4af5a" strokeOpacity="0.5" vectorEffect="non-scaling-stroke" />
                  <path d={d} className="line-march" stroke="#a85cff" strokeWidth="3" strokeDasharray="2 12" vectorEffect="non-scaling-stroke" />
                </g>
              ))}
            </m.svg>

            <p className="mb-2 mt-3 max-sm:mt-2 text-center font-body text-[11px] uppercase tracking-[0.3em] text-mute sm:mt-0">{about.todayLabel}</p>
            <ul className="grid grid-cols-2 gap-2 sm:gap-4">
              {about.branches.map((b, i) => (
                <m.li key={b.id} {...rise(0.3 + i * 0.12)} className="flex items-center gap-4 border border-line bg-panel/90 p-4 max-sm:flex-col max-sm:gap-1 max-sm:p-2 max-sm:text-center transition-colors hover:border-gold/70">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.logo} alt="" width={56} height={56} className="h-14 w-14 max-sm:h-10 max-sm:w-10 shrink-0 rounded-full border border-gold/60 object-cover" />
                  <div>
                    <p className="font-body text-[11px] tracking-[0.2em] text-violet">{b.segment}</p>
                    <h3 className="font-display text-lg leading-tight text-bone">{b.name}</h3>
                    <p className="mt-0.5 text-sm max-sm:text-xs text-mute">{b.text}</p>
                  </div>
                </m.li>
              ))}
            </ul>
          </div>

          <m.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={seen}
            transition={{ delay: 0.25, duration: 0.5 }}
            id="about-visual"
            className="self-center border border-gold/40 bg-panel/75 p-1.5 shadow-[0_0_60px_rgba(168,92,255,0.18)]"
          >
            <div className="border border-gold/25">
              <div className="flex items-center gap-3 border-b border-gold/60 bg-gradient-to-r from-violet/25 to-transparent px-5 py-3 max-sm:px-3 max-sm:py-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/xpr-logo.webp" alt="" width={40} height={40} className="h-10 w-10 max-sm:h-7 max-sm:w-7 object-contain" />
                <h3 className="font-display text-lg text-gold-hi">{about.profileTitle}</h3>
              </div>
              <dl className="max-sm:grid max-sm:grid-cols-2">
                {about.profile.map((row, i) => (
                  <m.div
                    key={row.label}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={seen}
                    transition={{ delay: 0.4 + i * 0.07, duration: 0.35 }}
                    className={`grid grid-cols-[6rem_1fr] gap-3 border-b border-line px-5 py-2.5 last:border-b-0 hover:bg-violet/10 max-sm:block max-sm:px-3 max-sm:py-1 ${row.label === "Contact" ? "max-sm:col-span-2" : ""}`}
                  >
                    <dt className="pt-0.5 font-body text-[11px] uppercase tracking-[0.2em] text-mute">{row.label}</dt>
                    <dd className="min-w-0 text-sm text-bone [overflow-wrap:anywhere]">
                      {row.label === "Contact" ? (
                        <a href={links.email} className="text-lilac underline-offset-4 hover:underline">
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </m.div>
                ))}
              </dl>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

/** Faint sigil in the corner of a card. Turns a little when pointed at. */
function Seal({ turn }: { turn: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      stroke="#d4af5a"
      strokeWidth="0.7"
      className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 opacity-20 transition-[transform,opacity] duration-700 group-hover:rotate-45 group-hover:opacity-40"
    >
      <g transform={`rotate(${turn} 50 50)`}>
        <circle cx="50" cy="50" r="46" />
        <circle cx="50" cy="50" r="38" strokeDasharray="2 4" />
        <path d="M50 4L96 50L50 96L4 50Z" />
        <path d="M17.5 17.5H82.5V82.5H17.5Z" />
        <circle cx="50" cy="50" r="14" />
      </g>
    </svg>
  );
}
