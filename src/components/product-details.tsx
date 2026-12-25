"use client";

/* eslint-disable @next/next/no-img-element */
import { m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MasAddons } from "./mas-addons";
import { MasFlow } from "./mas-flow";
import { createPortal } from "react-dom";
import type { Tool } from "@/content";
import { useLang } from "./providers";
import { Button } from "./ui";

/**
 * Full view of one product: big picture, thumbnails and the longer story.
 * It has role="dialog", so the slide paging (deck.tsx) pauses while it is open.
 */
export function ProductDetails({ item, start = 0, onClose }: { item: Tool; start?: number; onClose: () => void }) {
  const { tr } = useLang();
  const { about, points, note, gallery } = item.details!;
  const [at, setAt] = useState(start);
  const panel = useRef<HTMLDivElement>(null);
  const shut = useRef<HTMLButtonElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  const step = (dir: number) => setAt((i) => (i + dir + gallery.length) % gallery.length);
  const shots = gallery.length > 0;

  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    shut.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close.current();
      else if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && gallery.length > 0) {
        e.preventDefault();
        setAt((i) => (i + (e.key === "ArrowRight" ? 1 : -1) + gallery.length) % gallery.length);
      } else if (e.key === "Tab") {
        // Tab stays inside the window.
        const list = Array.from(panel.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []);
        if (!list.length) return;
        e.preventDefault();
        const now = list.indexOf(document.activeElement as HTMLElement);
        list[(now + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = overflow;
      back?.focus({ preventScroll: true });
    };
  }, [gallery.length]);

  const arrow =
    "absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-gold/60 bg-ink/80 text-xl text-gold-hi transition-colors hover:bg-gold hover:text-ink";

  return createPortal(
    <m.div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <m.div
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.2, 0.9, 0.2, 1] }}
        className="relative grid max-h-full w-full max-w-6xl overflow-y-auto overscroll-contain border border-gold/60 bg-panel shadow-[0_0_80px_rgba(168,92,255,0.35)] lg:h-[min(40rem,100%)] lg:grid-cols-[1.5fr_1fr] lg:grid-rows-1 lg:overflow-hidden"
      >

        {shots ? (
        <div className="flex min-h-0 min-w-0 flex-col gap-2 bg-ink p-3">
          <div className={`relative min-h-0 lg:aspect-auto lg:flex-1 ${gallery[at].diagram === "mas-addons" ? "h-[30rem] lg:h-auto" : "aspect-video"}`}>
            {gallery[at].diagram === "mas-addons" ? (
              <div className="absolute inset-0 overflow-y-auto overscroll-contain">
                <MasAddons />
              </div>
            ) : gallery[at].diagram ? (
              <m.div key={gallery[at].caption} className="absolute inset-0 p-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <MasFlow />
              </m.div>
            ) : (
              <m.img
                key={gallery[at].src}
                src={gallery[at].src}
                alt={gallery[at].caption}
                className="absolute inset-0 h-full w-full object-contain"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
            )}
            {gallery.length > 1 ? (
              <>
                <button type="button" onClick={() => step(-1)} aria-label={tr("Previous picture")} className={`${arrow} left-0`}>
                  ‹
                </button>
                <button type="button" onClick={() => step(1)} aria-label={tr("Next picture")} className={`${arrow} right-0`}>
                  ›
                </button>
              </>
            ) : null}
          </div>
          <p className="text-center font-body text-xs uppercase tracking-[0.2em] text-mute">
            {gallery[at].caption} <span className="text-gold">· {at + 1}/{gallery.length}</span>
          </p>
          <ul className="flex shrink-0 gap-2 overflow-x-auto pb-1">
            {gallery.map((g, i) => (
              <li key={g.caption} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setAt(i)}
                  aria-label={g.caption}
                  aria-pressed={i === at}
                  className={`block h-14 w-20 border transition-opacity ${i === at ? "border-gold-hi" : "border-line opacity-50 hover:opacity-100"}`}
                >
                  {g.diagram ? (
                    <span className="flex h-full w-full items-center justify-center bg-panel font-body text-[10px] uppercase tracking-[0.2em] text-gold">{tr(g.diagram === "mas-addons" ? "Add-ons" : "Flow")}</span>
                  ) : (
                    <img src={g.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
        ) : (
          <div className="flex min-h-48 items-center justify-center bg-ink p-6 text-center font-body text-xs uppercase tracking-[0.3em] text-mute">
            {tr("Screenshots coming soon")}
          </div>
        )}

        <div className="min-h-0 p-5 lg:overflow-y-auto lg:overscroll-contain lg:p-6">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">{item.status}</p>
          <h3 className="mt-1 pr-8 font-display text-3xl leading-tight text-bone">{item.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-bone/85">{about}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {item.site ? (
              <Button href={item.site.href} variant="gold">
                {item.site.label}
              </Button>
            ) : null}
            <Button href={item.button.href} variant="lilac">
              {item.button.label}
            </Button>
          </div>
          <ul className="mt-5 space-y-3">
            {points.map((p) => (
              <li key={p.title} className="border-l-2 border-violet pl-3">
                <p className="font-body text-xs uppercase tracking-[0.2em] text-lilac">{p.title}</p>
                <p className="mt-0.5 text-sm text-mute">{p.text}</p>
              </li>
            ))}
          </ul>
          {note ? <p className="mt-4 text-xs text-mute">{note}</p> : null}
        </div>
      </m.div>
      {/* Outside the scrolling panel, so it stays put on small screens */}
      <button
        ref={shut}
        type="button"
        onClick={onClose}
        aria-label={tr("Close")}
        className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-gold/60 bg-ink text-xl text-gold-hi transition-colors hover:bg-gold hover:text-ink"
      >
        ×
      </button>
    </m.div>,
    document.body,
  );
}
