"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content";
import { GlowLogo } from "./logo";
import { useCaps } from "./providers";

const SERIF = { fontFamily: '"Times New Roman", Tinos, "Liberation Serif", serif' };

/** Position inside the page, ignoring any transform on the way up. */
function pageBox(el: HTMLElement) {
  let left = 0;
  let top = 0;
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) {
    left += node.offsetLeft;
    top += node.offsetTop;
  }
  return { left, top, width: el.offsetWidth };
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => {
  const c = Math.min(Math.max(t, 0), 1);
  return c * c * (3 - 2 * c);
};

/**
 * Leaving Home, the big logo and company name fly into the faint mark at the
 * top left. Tied to the scroll, so it plays backwards on the way home.
 * While it flies, `data-brand` on <html> hides the real ones (globals.css).
 */
export function BrandFlight() {
  const { reduced } = useCaps();
  const layer = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const big = useRef<SVGSVGElement>(null);
  const small = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduced) return;
    const root = document.documentElement;

    const update = () => {
      const fly = layer.current;
      const next = document.getElementById("about");
      const heroLogo = document.getElementById("hero-logo");
      const title = document.getElementById("hero-title");
      const mark = document.getElementById("brand-mark");
      const markLogo = mark?.querySelector("img");
      const markName = mark?.querySelector("span");
      if (!fly || !next || !heroLogo || !title || !markLogo || !markName) return;

      const p = Math.min(Math.max(window.scrollY / next.offsetTop, 0), 1);
      const flying = p > 0.004 && p < 0.996 && !root.classList.contains("intro-lock");
      fly.style.visibility = flying ? "visible" : "hidden";
      if (flying) root.dataset.brand = "flying";
      else delete root.dataset.brand;
      if (!flying || !logo.current || !glow.current || !big.current || !small.current) return;

      // Solid at the start, as faint as the corner mark at the end.
      fly.style.opacity = String(mix(1, 0.4, p));

      const from = pageBox(heroLogo);
      const to = markLogo.getBoundingClientRect();
      const x = mix(from.left, to.left, p);
      const y = mix(from.top, to.top, p);
      const w = mix(from.width, to.width, p);
      const h = w * (to.height / to.width);
      logo.current.style.width = `${from.width}px`;
      glow.current.style.opacity = String(1 - p); // the corner mark has no glow
      logo.current.style.transform = `translate(${x}px, ${y}px) scale(${w / from.width})`;

      // The hero name is SVG text: 1072 units wide, starting 36 units in.
      const head = pageBox(title);
      const unit = head.width / 1072;
      const end = markName.getBoundingClientRect();
      const width = mix(1030 * unit, end.width, p);
      // It stays under the logo, slides out to the right, then rises beside it.
      const out = ease((p - 0.25) / 0.45);
      const up = ease((p - 0.7) / 0.3);
      const left = mix(x + w / 2 - (width * 500) / 1030, x + w + (end.left - to.right), out);
      const gap = mix(head.top + 40 * unit - (from.top + h * (from.width / w)), end.height * 0.8, p);
      const middle = mix(y + h + gap, y + h / 2, up);
      const swap = ease((p - 0.86) / 0.12);

      const scale = width / 1030;
      big.current.style.transform = `translate(${left}px, ${middle - 40 * scale}px) scale(${scale})`;
      big.current.style.opacity = String(1 - swap);
      small.current.style.transform = `translate(${left}px, ${middle - end.height / 2}px) scale(${width / end.width})`;
      small.current.style.opacity = String(swap);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      delete root.dataset.brand;
    };
  }, [reduced]);

  return (
    <div ref={layer} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-50 overflow-hidden text-bone">
      <div ref={logo} className="absolute left-0 top-0 aspect-[720/541] origin-top-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/xpr-logo.webp" alt="" className="h-full w-full" />
        <div ref={glow} className="absolute inset-0">
          <GlowLogo />
        </div>
      </div>
      <svg ref={big} width="1030" height="80" viewBox="0 0 1030 80" className="absolute left-0 top-0 max-w-none origin-top-left fill-current" style={SERIF}>
        <text x="0" y="62" fontSize="66" fontWeight="700" textLength="1000" lengthAdjust="spacing">
          {site.name.replace("™", "").toUpperCase()}
        </text>
        <text x="1004" y="30" fontSize="22" fontWeight="700">
          ™
        </text>
      </svg>
      <span
        ref={small}
        className="absolute left-0 top-0 origin-left whitespace-nowrap font-display text-[11px] font-medium uppercase tracking-[0.2em] sm:text-sm"
      >
        {site.name}
      </span>
    </div>
  );
}
