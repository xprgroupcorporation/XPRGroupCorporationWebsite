"use client";

import { m } from "framer-motion";
import { useEffect, useRef, type MouseEvent } from "react";
import { useCaps, useLang } from "./providers";

const ZOOM = 900; // how long the card takes to fill the screen

/**
 * The business card opens the careers page. Pressing it zooms the card until it fills the
 * screen and melts into a purple glow. The careers page starts from that same glow
 * (`.card-arrive` in globals.css), so the two pages read as one move.
 */
export function CardDoor() {
  const { join, careers } = useLang().t;
  const { reduced } = useCaps();
  const { card } = join;
  const picture = useRef<HTMLImageElement>(null);

  // Coming back with the browser's Back button can bring this page back as it was left: clear the cover.
  useEffect(() => {
    const clear = () => document.querySelectorAll("[data-card-cover]").forEach((el) => el.remove());
    window.addEventListener("pageshow", clear);
    return () => window.removeEventListener("pageshow", clear);
  }, []);

  const open = (e: MouseEvent<HTMLAnchorElement>) => {
    const img = picture.current;
    // New tab, new window and reduced motion: a plain link.
    if (!img || reduced || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (document.querySelector("[data-card-cover]")) return;

    const r = img.getBoundingClientRect();
    const [vw, vh] = [window.innerWidth, window.innerHeight];
    const cover = document.createElement("div");
    cover.dataset.cardCover = "";
    cover.setAttribute("role", "dialog"); // the slide paging rests while a dialog is up (deck.tsx)
    cover.setAttribute("aria-label", card.label);
    cover.style.cssText = "position:fixed;inset:0;z-index:500;overflow:hidden";
    const glow = document.createElement("div");
    glow.className = "card-glow";
    const copy = img.cloneNode() as HTMLImageElement;
    copy.alt = "";
    copy.className = "";
    copy.style.cssText = `position:absolute;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;max-width:none;will-change:transform,opacity`;
    cover.append(glow, copy);
    document.body.append(cover);

    const x = vw / 2 - (r.left + r.width / 2);
    const y = vh / 2 - (r.top + r.height / 2);
    const fill = Math.max(vw / r.width, vh / r.height);
    glow.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ZOOM * 0.55, easing: "ease-out", fill: "both" });
    copy.animate(
      [
        { transform: "none", opacity: 1, easing: "cubic-bezier(0.3, 0, 0.2, 1)" },
        { transform: `translate(${x * 0.6}px, ${y * 0.6}px) scale(1.12) rotate(-2deg)`, opacity: 1, offset: 0.35, easing: "cubic-bezier(0.6, 0, 0.8, 0.4)" },
        { opacity: 1, offset: 0.75 },
        { transform: `translate(${x}px, ${y}px) scale(${fill * 2.4})`, opacity: 0 },
      ],
      { duration: ZOOM, fill: "both" },
    );
    setTimeout(() => {
      try {
        sessionStorage.setItem("card", "1");
      } catch {}
      // So the Back button returns to this slide, not to the top of Home
      window.history.replaceState(window.history.state, "", "#join");
      window.location.assign(card.href);
    }, ZOOM);
  };

  return (
    // The rows above and below the card are equally tall, so the card is always in the exact middle.
    <div className="mx-auto grid w-full max-w-xl grid-rows-[1fr_auto_1fr] text-center">
      <div className="self-end pb-5">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-lilac">{card.label}</p>
        <h3 className="mt-1 font-display text-2xl font-medium leading-tight text-gold-hi">{card.title}</h3>
      </div>
      {/* The merged sigil comes to rest behind this box. It must not move itself: the sigil measures it. */}
      <div id="join-card">
        <m.div
          initial={{ opacity: 0, rotateY: -25, x: -40 }}
          whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
          viewport={{ amount: 0.4 }}
          whileHover={{ scale: 1.03, rotate: -0.8 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.45 }}
        >
          <a
            href={card.href}
            onClick={open}
            aria-label={`${card.label}. ${card.cta}`}
            className="look group relative block border border-gold outline-none focus-visible:ring-2 focus-visible:ring-lilac"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={picture} src="/assets/brand-ring.webp" alt={join.cardAlt} width={1050} height={600} loading="lazy" className="h-auto w-full" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <span className="look-shine absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-bone/40 to-transparent" />
            </span>
            <span
              aria-hidden="true"
              className="look-tag pointer-events-none absolute left-1/2 top-full whitespace-nowrap border border-gold-hi bg-ink px-5 py-2 font-body text-sm font-semibold uppercase tracking-[0.2em] text-gold-hi transition-colors group-hover:bg-gold-hi group-hover:text-ink"
            >
              {card.cta} →
            </span>
          </a>
        </m.div>
      </div>
      <p className="pt-8 text-bone/90">{careers.openings.length ? careers.hero.open : card.text}</p>
    </div>
  );
}
