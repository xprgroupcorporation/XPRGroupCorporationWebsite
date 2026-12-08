"use client";

import { m } from "framer-motion";
import { story } from "@/content";
import { Collectible } from "./collectible";
import { SectionHead } from "./ui";

const tone = ["text-gold-hi", "text-violet", "text-lilac"] as const;
const greek: Record<string, string> = { Alpha: "α", Beta: "β" };
// Everything replays each time the slide arrives.
const seen = { amount: 0.4 } as const;

/** Who we are today, what we stand for, and how we got here. */
export function StorySection() {
  return (
    <section id="story" aria-labelledby="story-title" className="screen relative">
      <Orbit />
      <SectionHead id="story-title" label={story.label} title={story.title} sub={story.sub} />

      <div className="screen-body relative gap-5">
        {/* X, P, R: each value sits in its own turning diamond */}
        <ul className="grid gap-3 md:grid-cols-3">
          {story.values.map((v, i) => (
            <m.li
              key={v.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={seen}
              transition={{ delay: 0.1 + i * 0.15, duration: 0.45 }}
              className="flex items-center gap-4"
            >
              <span aria-hidden="true" className={`relative flex h-16 w-16 shrink-0 items-center justify-center ${tone[i]}`}>
                <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full" fill="none" stroke="currentColor">
                  <g className="station-turn">
                    <circle cx="32" cy="32" r="30" strokeDasharray="2 7.4" strokeOpacity="0.8" strokeWidth="2" />
                  </g>
                  <path d="M32 7L57 32L32 57L7 32Z" strokeWidth="1.5" />
                </svg>
                <span className="font-display text-xl">{v.name[0] === "E" ? "X" : v.name[0]}</span>
              </span>
              <div>
                <h3 className="font-display text-lg font-medium leading-tight text-bone">
                  <span className={tone[i]}>{v.name}</span> {v.focus}
                </h3>
                <p className="text-sm text-mute">{v.text}</p>
              </div>
            </m.li>
          ))}
        </ul>

        <ul className="grid gap-3 md:grid-cols-2 md:gap-5">
          {story.branches.map((b, i) => (
            <m.li
              key={b.id}
              initial={{ opacity: 0, x: i === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={seen}
              transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
              className="group relative flex items-center gap-5 overflow-hidden border border-line bg-gradient-to-br from-violet/15 via-panel/90 to-panel/90 p-5 transition-colors hover:border-gold/60"
            >
              <span aria-hidden="true" className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-gold" />
              <span aria-hidden="true" className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-gold" />
              <span aria-hidden="true" className="pointer-events-none absolute -right-1 -top-8 font-display text-[9rem] leading-none text-violet/10">
                {greek[b.segment]}
              </span>
              <Emblem src={b.logo} />
              <div className="relative">
                <p className="font-body text-[11px] uppercase tracking-[0.25em] text-gold">Under {b.segment}</p>
                <h3 className="font-display text-xl font-medium text-bone lg:text-2xl">{b.name}</h3>
                <p className="mt-1 text-bone/70">{b.text}</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {b.tags.map((t) => (
                    <li key={t} className="border border-violet/40 bg-ink/60 px-2 py-0.5 text-xs text-lilac">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </m.li>
          ))}
        </ul>

        {/* Timeline: a line of light from 2019 to now */}
        <div className="relative mt-1">
          <m.div
            aria-hidden="true"
            className="absolute inset-x-0 top-[6px] hidden h-[3px] origin-left overflow-hidden bg-gradient-to-r from-gold via-violet to-lilac md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={seen}
            transition={{ delay: 0.5, duration: 1.3, ease: "easeInOut" }}
          >
            <span className="story-light absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-bone to-transparent" />
          </m.div>
          <ol className="grid gap-4 border-l border-line md:grid-cols-3 md:border-l-0">
            {story.steps.map((s, i) => {
              const now = i === story.steps.length - 1;
              return (
                <m.li
                  key={s.year}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={seen}
                  transition={{ delay: 0.6 + i * 0.4, duration: 0.45 }}
                  className="relative pl-6 md:pl-0 md:pt-6"
                >
                  <span aria-hidden="true" className="absolute -left-[7px] top-1 flex h-[15px] w-[15px] items-center justify-center md:left-0 md:top-0">
                    {now ? <span className="absolute inset-0 animate-ping rounded-full bg-lilac/60" /> : null}
                    <span className={`h-[11px] w-[11px] rotate-45 border-2 ${now ? "border-bone bg-violet" : "border-gold-hi bg-ink"}`} />
                  </span>
                  <p className={`font-display text-3xl font-medium leading-none ${now ? "text-lilac" : "text-gold-hi"}`}>{s.year}</p>
                  <h3 className="mt-1 text-bone">{s.title}</h3>
                  <p className="text-sm text-mute">{s.text}</p>
                </m.li>
              );
            })}
          </ol>
        </div>
      </div>
      <Collectible id="story" className="bottom-16 right-4" />
    </section>
  );
}

/** Branch logo inside a small sigil with a soft glow. */
function Emblem({ src }: { src: string }) {
  return (
    <span className="relative flex h-24 w-24 shrink-0 items-center justify-center lg:h-28 lg:w-28">
      <span
        aria-hidden="true"
        className="core-glow absolute -inset-2 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(168,92,255,0.55), transparent)" }}
      />
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 h-full w-full" fill="none">
        <g className="station-turn">
          <circle cx="50" cy="50" r="47" stroke="#d4af5a" strokeWidth="1.5" strokeDasharray="30 19" />
          <path d="M50 4L96 50L50 96L4 50Z" stroke="#a85cff" strokeOpacity="0.7" />
        </g>
        <g className="station-turn station-back">
          <circle cx="50" cy="50" r="40" stroke="#d8bfff" strokeOpacity="0.6" strokeDasharray="2 6" />
        </g>
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={80} height={80} loading="lazy" className="relative h-[64%] w-[64%] rounded-full border border-gold/60 object-cover" />
    </span>
  );
}

/** Large faint sigil turning off the top right corner. */
function Orbit() {
  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 -top-40 h-[34rem] w-[34rem]"
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 0.28, scale: 1 }}
      viewport={{ amount: 0.2 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
        <g className="station-turn">
          <circle cx="200" cy="200" r="196" stroke="#d4af5a" />
          <circle cx="200" cy="200" r="182" stroke="#d4af5a" strokeWidth="6" strokeDasharray="1.5 12" />
          <path d="M200 18L382 200L200 382L18 200Z" stroke="#a85cff" />
          <path d="M71 71H329V329H71Z" stroke="#a85cff" strokeOpacity="0.7" />
        </g>
        <g className="station-turn station-back">
          <circle cx="200" cy="200" r="130" stroke="#d4af5a" strokeDasharray="60 22" strokeWidth="2" />
          <path d="M200 70L330 200L200 330L70 200Z" stroke="#d4af5a" />
          <circle cx="200" cy="200" r="64" stroke="#a85cff" />
        </g>
      </svg>
    </m.div>
  );
}
