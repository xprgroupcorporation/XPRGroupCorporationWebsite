"use client";

import { type MotionStyle, m, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { Orrery } from "./big-sigils";
import { HomeSigil } from "./home-sigil";
import { homeFit } from "@/lib/home-fit";
import { useCaps } from "./providers";

type Key = { at: number; x: number; y: number; scale: number; rotate: number; opacity: number };

/**
 * One sigil behind the whole page. It follows the scroll:
 * big on Home (clear middle, faint orbits with the tagline and product names), it turns into planets going round the company
 * profile on About, then moves behind the node map, bursts forward into Products,
 * and then leaves Story and Join to MergeSigil.
 */
export function TravelSigil() {
  const { reduced } = useCaps();
  const { scrollY } = useScroll();
  const keys = useRef<Key[]>([]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const rotate = useMotionValue(0);
  const opacity = useMotionValue(0);
  const burst = useMotionValue(0);
  // 0 is the formula, 1 is the planets of About.
  const orbit = useMotionValue(0);
  // One shape shrinks and twists away while the other closes in, so the two never sit on top of each other.
  const swap = useTransform(orbit, (v) => {
    const c = Math.min(Math.max((v - 0.2) / 0.6, 0), 1);
    return c * c * (3 - 2 * c);
  });
  const formula = useTransform(swap, (s) => 1 - s);
  const formulaScale = useTransform(swap, (s) => 1 - s * 0.6);
  const formulaTurn = useTransform(swap, (s) => s * 120);
  const orbitScale = useTransform(swap, (s) => 1.8 - s * 0.8);
  const orbitTurn = useTransform(swap, (s) => (s - 1) * 120);
  // The orbit rings with writing belong to Home only. They are very faint (the middle stays clear).
  const rings = useMotionValue(1);
  const ringsOpacity = useTransform(rings, (v) => v);
  // Whichever is out of sight is switched off, so its layers stop turning and cost nothing.
  const formulaShown = useTransform([swap, opacity], ([s, o]: number[]) => (s < 0.99 && o > 0.01 ? "block" : "none"));
  const orbitShown = useTransform(swap, (s) => (s > 0.01 ? "block" : "none"));

  const apply = useCallback(
    (top: number) => {
      const k = keys.current;
      if (k.length < 2) return;
      let i = 0;
      while (i < k.length - 2 && top > k[i + 1].at) i++;
      const a = k[i];
      const b = k[i + 1];
      const t = b.at === a.at ? 0 : Math.min(Math.max((top - a.at) / (b.at - a.at), 0), 1);
      const mix = (p: number, q: number) => p + (q - p) * t;
      x.set(mix(a.x, b.x));
      y.set(mix(a.y, b.y));
      scale.set(mix(a.scale, b.scale));
      rotate.set(reduced ? 0 : mix(a.rotate, b.rotate));
      // Opens up and brightens halfway between two pages, then locks shut.
      const open = reduced ? 0 : Math.sin(Math.PI * t) * (i === 0 || i === 2 ? 1 : i === 1 ? 0.45 : 0);
      burst.set(open);
      const planets = i === 0 ? t : i === 1 ? 1 - t : 0;
      orbit.set(reduced ? Math.round(planets) : planets);
      opacity.set(mix(a.opacity, b.opacity) + open * 0.45);
      // The writing rings melt away over the first part of the way to About (and back), then are switched off.
      rings.set(i === 0 ? 1 - Math.min(t * 4, 1) : 0);
    },
    [reduced, x, y, scale, rotate, opacity, burst, orbit, rings],
  );

  useEffect(() => {
    const measure = () => {
      const el = (id: string) => document.getElementById(id);
      const about = el("about");
      const visual = el("about-visual");
      const goal = el("about-goal");
      const make = el("make");
      const map = el("make-map");
      const tools = el("tools");
      const story = el("story");
      const join = el("join");
      if (!about || !visual || !goal || !make || !map || !tools || !story || !join) return;

      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const base = Math.min(vw * 1.3, vh * 1.25);

      // Where the node map sits on screen once its slide is locked in.
      const s = make.getBoundingClientRect();
      const r = map.getBoundingClientRect();
      const onMap = {
        x: r.left + r.width / 2 - vw / 2,
        y: r.top - s.top + r.height / 2 - vh / 2,
        scale: Math.min(r.height * 1.12, r.width * 1.15) / base,
        rotate: 270,
        opacity: 0.16,
      };
      // On wide screens the planets sit on the right, circling the goal and its branches.
      const a = about.getBoundingClientRect();
      const v = visual.getBoundingClientRect();
      const g = goal.getBoundingClientRect();
      const onAbout =
        vw >= 1024
          ? {
              x: g.left + g.width / 2 - vw / 2,
              y: g.top - a.top + g.height / 2 - vh / 2,
              scale: Math.max(v.height * 2.1, v.width * 1.7) / base,
              rotate: 180,
              opacity: 0.3,
            }
          : { x: 0, y: 0, scale: 0.9, rotate: 180, opacity: 0.1 };
      // The middle is clearer than before; the writing orbits are dimmed separately (ringsOpacity).
      // On wide screens the name sits below the sigil (see .hero-pos in globals.css). Shrink the sigil
      // just enough that its orbits stop above the name, whatever the window height.
      const fit = homeFit(vw, vh);
      const home = { x: 0, y: 0, scale: 1, rotate: 0, opacity: vw < 768 ? 1 : 0.9 };

      keys.current = [
        // On Home the middle sits a little higher, around the logo and the name.
        { at: 0, ...home, y: fit.y, scale: fit.scale },
        { at: about.offsetTop, ...onAbout },
        { at: make.offsetTop, ...onMap },
        // Leaving the node map it comes forward to the middle and opens, then hands over to LockOn.
        { at: tools.offsetTop, ...home, scale: 1.35, rotate: 450, opacity: 0 },
        { at: story.offsetTop, ...home, scale: 0.8, rotate: 450, opacity: 0 },
        { at: join.offsetTop, ...home, rotate: 540, opacity: 0 }, // MergeSigil is there instead
      ];
      apply(window.scrollY);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [apply]);

  useMotionValueEvent(scrollY, "change", apply);

  // --burst goes on each sheet directly (it is not inherited, see globals.css), so a scroll frame
  // restyles a handful of sheets instead of every line of the sigil.
  const box = useRef<HTMLDivElement>(null);
  const sheets = useRef<HTMLElement[]>([]);
  useEffect(() => {
    sheets.current = Array.from(box.current?.querySelectorAll<HTMLElement>(".home-sheet, .sheet") ?? []);
    const put = (v: number) => sheets.current.forEach((el) => el.style.setProperty("--burst", String(v)));
    put(burst.get());
    return burst.on("change", put);
  }, [burst]);

  return (
    <div data-travel aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden">
      <m.div ref={box} style={{ x, y, scale, rotate, opacity } as MotionStyle} className="relative aspect-square w-[min(130vw,125vh)] shrink-0">
        <m.div style={{ opacity: formula, scale: formulaScale, rotate: formulaTurn, display: formulaShown }} className="absolute inset-0">
          <HomeSigil rings={ringsOpacity} />
        </m.div>
        <m.div style={{ opacity: swap, scale: orbitScale, rotate: orbitTurn, display: orbitShown }} className="absolute inset-0">
          <Orrery />
        </m.div>
      </m.div>
    </div>
  );
}
