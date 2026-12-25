"use client";

import { m, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Collectible } from "./collectible";
import { useLang } from "./providers";
import { SectionHead } from "./ui";

const tone = ["text-gold-hi", "text-violet", "text-lilac"] as const;

/*
 * One switch runs the whole slide: "show" when it arrives, "hide" once it is completely out of view.
 * Hiding is instant and unseen, so coming back quickly never finds half of the last run still there.
 */
const START = 0.25; // the line of light sets off
const RUN = 1.3; // and crosses at an even speed, so each stop knows when it is reached
const off = { duration: 0 };
const rise = (delay: number, y: number): Variants => ({
  hide: { opacity: 0, y, transition: off },
  show: { opacity: 1, y: 0, transition: { delay, duration: 0.45, ease: "easeOut" } },
});
const line: Variants = {
  hide: { scaleX: 0, transition: off },
  show: { scaleX: 1, transition: { delay: START, duration: RUN, ease: "linear" } },
};
const stop = (delay: number): Variants => ({
  hide: { opacity: 0, scale: 0, transition: off },
  show: { opacity: 1, scale: 1, transition: { delay, duration: 0.3, ease: "backOut" } },
});
const flare = (delay: number, rest: number): Variants => ({
  hide: { opacity: 0, scale: 0, transition: off },
  show: { opacity: [0, 1, rest], scale: [0, 2.4, 1.3], transition: { delay, duration: 0.7 } },
});

/** What we stand for and how we got here. */
export function StorySection() {
  const { story } = useLang().t;
  const slide = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!slide.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.4) setOn(true);
        else if (e.intersectionRatio < 0.01) setOn(false); // next door, it still touches the edge of the screen
      },
      { threshold: [0, 0.01, 0.4] },
    );
    io.observe(slide.current);
    return () => io.disconnect();
  }, []);
  return (
    <section
      ref={slide}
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

      <m.div initial="hide" animate={on ? "show" : "hide"} className="screen-body relative gap-5">
        <div className="grid items-center gap-5 md:grid-cols-[1fr_1.1fr] md:gap-10">
          {/* The two sigils from Products merge into this space (MergeSigil) */}
          <div
            id="story-core"
            aria-hidden="true"
            className="hidden h-[clamp(11rem,20svh,15rem)] sm:block md:h-[clamp(12rem,40svh,24rem)]"
          />

          {/* X, P, R: each value sits in its own turning diamond, stacked on the right */}
          <ul className="grid gap-3 md:gap-6">
            {story.values.map((v, i) => (
              <m.li
                key={v.name}
                variants={rise(0.05 + i * 0.12, 18)}
                className="flex items-center gap-4"
              >
                <span
                  aria-hidden="true"
                  className={`relative flex h-16 w-16 shrink-0 items-center justify-center ${tone[i]}`}
                >
                  {/* The ring is its own flat layer, so turning it redraws nothing */}
                  <span className="station-turn absolute inset-0 will-change-transform">
                    <svg viewBox="0 0 64 64" className="h-full w-full" fill="none" stroke="currentColor">
                      <circle cx="32" cy="32" r="30" strokeDasharray="2 7.4" strokeOpacity="0.8" strokeWidth="2" />
                    </svg>
                  </span>
                  <svg
                    viewBox="0 0 64 64"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M32 7L57 32L32 57L7 32Z" strokeWidth="1.5" />
                  </svg>
                  <span className="font-display text-xl">
                    {v.name[0] === "E" ? "X" : v.name[0]}
                  </span>
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium leading-tight text-bone lg:text-2xl">
                    <span className={tone[i]}>{v.name}</span> {v.focus}
                  </h3>
                  <p className="mt-0.5 text-base text-bone/85">{v.text}</p>
                </div>
              </m.li>
            ))}
          </ul>
        </div>

        {/* Timeline: a line of light from 2019 to now */}
        <div className="relative mt-1">
          <m.div
            aria-hidden="true"
            className="absolute inset-x-0 top-[6px] hidden h-[3px] origin-left overflow-hidden bg-gradient-to-r from-gold via-violet to-lilac sm:block"
            variants={line}
          >
            <span className="story-light absolute inset-0">
              <span className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-bone to-transparent" />
            </span>
          </m.div>
          <ol className="grid gap-4 border-l border-line sm:grid-cols-4 sm:border-l-0">
            {story.steps.map((s, i) => {
              const now = i === story.steps.length - 1;
              const reached = START + (RUN * i) / story.steps.length;
              return (
                <li
                  key={s.year}
                  className="relative pl-6 sm:pl-0 sm:pt-6"
                >
                  {/* Each stop flares up as the light reaches it */}
                  <m.span
                    aria-hidden="true"
                    className="absolute -left-[14px] top-[-3px] h-[29px] w-[29px] rounded-full bg-[radial-gradient(closest-side,rgba(240,213,138,0.95),rgba(168,92,255,0.5),transparent)] sm:-left-[7px] sm:-top-[7px]"
                    variants={flare(reached, now ? 0.9 : 0.35)}
                  />
                  {/* The diamond stays on the line. Only the words below it rise. */}
                  <m.span
                    aria-hidden="true"
                    variants={stop(reached)}
                    className="absolute -left-[7px] top-1 flex h-[15px] w-[15px] items-center justify-center sm:left-0 sm:top-0"
                  >
                    {now ? (
                      <span className="absolute inset-0 animate-ping rounded-full bg-lilac/60" />
                    ) : null}
                    <span
                      className={`h-[11px] w-[11px] rotate-45 border-2 ${now ? "border-bone bg-violet" : "border-gold-hi bg-ink"}`}
                    />
                  </m.span>
                  <m.div variants={rise(reached + 0.05, 12)}>
                    <p
                      className={`font-display text-4xl font-semibold leading-[1.15] lg:text-5xl [html[lang=th]_&]:pt-2.5 ${
                        now
                          ? "text-lilac [text-shadow:0_0_26px_rgba(168,92,255,0.95)]"
                          : "text-gold-hi [text-shadow:0_0_22px_rgba(212,175,90,0.4)]"
                      }`}
                    >
                      {s.year}
                    </p>
                    <h3 className="mt-1 text-lg font-medium leading-tight text-bone">{s.title}</h3>
                    <p className="mt-0.5 text-[15px] text-bone/75">{s.text}</p>
                  </m.div>
                </li>
              );
            })}
          </ol>
        </div>
      </m.div>
      <Collectible id="story" className="bottom-16 right-4" />
    </section>
  );
}
