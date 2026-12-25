"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Collectible } from "./collectible";
import { GlowLogo } from "./logo";
import { useCaps, useLang } from "./providers";
import { Button } from "./ui";

const SERIF = { fontFamily: '"Times New Roman", Tinos, "Liberation Serif", serif' };

/** Old-home-page layout: logo, name, three words, one button. Nothing else. */
export function Hero() {
  const { hero, site } = useLang().t;
  const ref = useRef<HTMLElement>(null);
  const { reduced } = useCaps();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Leaving Home, the text holds its place on screen and fades, so it never
  // runs into the name flying to the corner.
  const lift = useTransform(scrollYProgress, [0, 1], ["0svh", reduced ? "0svh" : "100svh"]);
  const fade = useTransform(scrollYProgress, [0, 0.22, 1], reduced ? [1, 1, 1] : [1, 0, 0]);

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-4"
    >
      {/* One soft purple glow behind the logo */}
      <div
        aria-hidden="true"
        className="asm hero-glow pointer-events-none absolute left-1/2 top-[38%] -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[44rem] sm:w-[44rem]"
        style={{ background: "radial-gradient(closest-side, rgba(140,70,230,0.28), rgba(140,70,230,0) 100%)" }}
      />

      <m.div style={{ y: lift, opacity: fade }} className="hero-gate hero-split flex flex-col items-center text-center">
        {/* On wide screens the logo sits in the middle of the sigil and the name and button below it (hero-pos in globals.css) */}
        <div className="hero-pos hero-pos-logo">
          <div id="hero-logo" className="relative aspect-[720/541] w-36 sm:w-48">
            <GlowLogo alt={site.logoAlt} priority />
          </div>
        </div>
        <div className="hero-pos hero-pos-title">
        <h1 id="hero-title" className="hero-head mt-10 w-[min(92vw,58rem)] text-bone">
          <span className="sr-only">
            {site.name}. {hero.words.join(", ")}.
          </span>
          {/* SVG text with textLength keeps both lines exactly the same width. */}
          <svg lang="en" viewBox="-36 0 1072 112" aria-hidden="true" className="h-auto w-full fill-current" style={SERIF}>
            <text className="asm asm-left hero-name" x="0" y="62" fontSize="66" fontWeight="700" textLength="1000" lengthAdjust="spacing">
              {site.name.replace("™", "").toUpperCase()}
            </text>
            <text className="asm asm-left hero-name" x="1004" y="30" fontSize="22" fontWeight="700">
              ™
            </text>
            <text className="asm asm-right" x="0" y="98" fontSize="34" textLength="1000" lengthAdjust="spacing">
              {hero.words.join(" • ")}
            </text>
          </svg>
        </h1>
        </div>
        <div className="hero-pos hero-pos-btn">
          <div className="asm asm-up mt-12">
            <Button href={hero.cta.href}>
              {hero.cta.label} <span aria-hidden="true" className="text-lg leading-none text-violet">+</span>
            </Button>
          </div>
        </div>
      </m.div>

      <Collectible id="hero" className="bottom-8 right-4 sm:right-10" />
    </section>
  );
}
