"use client";

import { m, useMotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { FormulaSvg } from "./formula";
import { useCaps } from "./providers";

type Key = { at: number; x: number; y: number; scale: number; rotate: number; opacity: number };

/**
 * One sigil behind the whole page. It follows the scroll:
 * big and faint on Home, then it turns and settles behind the node map,
 * fades out for Products and Story, and returns on Join.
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
      opacity.set(mix(a.opacity, b.opacity));
    },
    [reduced, x, y, scale, rotate, opacity],
  );

  useEffect(() => {
    const measure = () => {
      const el = (id: string) => document.getElementById(id);
      const make = el("make");
      const map = el("make-map");
      const tools = el("tools");
      const story = el("story");
      const join = el("join");
      if (!make || !map || !tools || !story || !join) return;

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
        rotate: 90,
        opacity: 0.16,
      };
      const home = { x: 0, y: 0, scale: 1, rotate: 0, opacity: 0.16 };

      keys.current = [
        { at: 0, ...home },
        { at: make.offsetTop, ...onMap },
        { at: tools.offsetTop, ...onMap, rotate: 135, opacity: 0 },
        { at: story.offsetTop, ...home, scale: 0.8, rotate: 135, opacity: 0 },
        { at: join.offsetTop, ...home, rotate: 180 },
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

  return (
    <div data-travel aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden">
      <m.div style={{ x, y, scale, rotate, opacity }} className="aspect-square w-[min(130vw,125vh)] shrink-0">
        <FormulaSvg mode="hero" prefix="travel" logo={false} className="h-auto w-full" />
      </m.div>
    </div>
  );
}
