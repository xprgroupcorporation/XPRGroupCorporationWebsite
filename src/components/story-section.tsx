"use client";

import { m } from "framer-motion";
import { story } from "@/content";
import { Collectible } from "./collectible";
import { SectionHead } from "./ui";

const tone = ["text-gold-hi", "text-violet", "text-lilac"] as const;
// Everything replays each time the slide arrives.
const seen = { amount: 0.4 } as const;

/** What we stand for and how we got here. */
export function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="screen relative [clip-path:inset(0_-100vw)]"
    >
      <SectionHead
        id="story-title"
        label={story.label}
        title={story.title}
        sub={story.sub}
      />

      <div className="screen-body relative gap-5 max-sm:gap-4">
        <div className="grid items-center gap-5 md:grid-cols-[1fr_1.1fr] md:gap-10">
          {/* The two sigils from Products merge into this space (MergeSigil) */}
          <div
            id="story-core"
            aria-hidden="true"
            className="hidden h-[clamp(12rem,40svh,24rem)] md:block"
          />

          {/* X, P, R: each value sits in its own turning diamond, stacked on the right */}
          <ul className="grid gap-3 max-sm:gap-2 md:gap-6">
            {story.values.map((v, i) => (
              <m.li
                key={v.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={seen}
                transition={{ delay: 0.1 + i * 0.15, duration: 0.45 }}
                className="flex items-center gap-4"
              >
                <span
                  aria-hidden="true"
                  className={`relative flex h-16 w-16 max-sm:h-11 max-sm:w-11 shrink-0 items-center justify-center ${tone[i]}`}
                >
                  <svg
                    viewBox="0 0 64 64"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                    stroke="currentColor"
                  >
                    <g className="station-turn">
                      <circle
                        cx="32"
                        cy="32"
                        r="30"
                        strokeDasharray="2 7.4"
                        strokeOpacity="0.8"
                        strokeWidth="2"
                      />
                    </g>
                    <path d="M32 7L57 32L32 57L7 32Z" strokeWidth="1.5" />
                  </svg>
                  <span className="font-display text-xl">
                    {v.name[0] === "E" ? "X" : v.name[0]}
                  </span>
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
        </div>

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
          <ol className="grid gap-4 max-sm:grid-cols-2 max-sm:gap-3 max-sm:border-l-0 border-l border-line md:grid-cols-4 md:border-l-0">
            {story.steps.map((s, i) => {
              const now = i === story.steps.length - 1;
              return (
                <m.li
                  key={s.year}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={seen}
                  transition={{ delay: 0.6 + i * 0.4, duration: 0.45 }}
                  className="relative pl-6 max-sm:border-t max-sm:border-gold/40 max-sm:pl-0 max-sm:pt-2 md:pl-0 md:pt-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[7px] top-1 max-sm:hidden flex h-[15px] w-[15px] items-center justify-center md:left-0 md:top-0"
                  >
                    {now ? (
                      <span className="absolute inset-0 animate-ping rounded-full bg-lilac/60" />
                    ) : null}
                    <span
                      className={`h-[11px] w-[11px] rotate-45 border-2 ${now ? "border-bone bg-violet" : "border-gold-hi bg-ink"}`}
                    />
                  </span>
                  <p
                    className={`font-display text-3xl max-sm:text-2xl font-medium leading-none ${now ? "text-lilac" : "text-gold-hi"}`}
                  >
                    {s.year}
                  </p>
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
