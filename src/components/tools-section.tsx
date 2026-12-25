"use client";

import { m, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { albums, type tools, type Tool } from "@/content";
import { Collectible } from "./collectible";
import { LineSigil } from "./line-sigil";
import { PreviewBar } from "./preview-bar";
import { ProductDetails } from "./product-details";
import { useCaps, useLang } from "./providers";
import { Button, SectionHead } from "./ui";

type Item = (typeof tools.items)[number];

// `fit` keeps the whole picture visible on the small cards (for tall documents).
const art: Record<string, { src: string; alt: string; fit?: boolean }> = {
  mas: { src: "/assets/mas-logo.webp", alt: "MAS Framework logo" },
  snap: { src: "/assets/snapcursorx/menu.webp", alt: "SnapCursorX home window" },
  nhgame: { src: "/assets/newhope/cover.webp", alt: "AOT: New Hope key art" },
  shattered: { src: "/assets/shattered/cover.webp", alt: "Shattered Memories title screen" },
  xcsl: { src: "/assets/license-xcsl.svg", alt: "XCSL document", fit: true },
  musiclicense: { src: "/assets/license-music.svg", alt: "Music license document", fit: true },
  camp: { src: "/assets/motto.webp", alt: "Nest Camp" },
  ...Object.fromEntries(
    albums.map((a) => [a.id, { src: `https://i.ytimg.com/vi/${a.video}/maxresdefault.jpg`, alt: `${a.name} cover` }]),
  ),
};

const HOLD = 6; // seconds each product stays before the next one

/** Details, the product on its plates, and a turning wheel of product cards. */
export function ToolsSection() {
  const { t, tr } = useLang();
  const { campEvent, humanMade, masAddons, tools } = t;
  const { reduced } = useCaps();
  const [filter, setFilter] = useState<string>("all");
  const [pick, setPick] = useState(0);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const side = useSideways();
  const inView = useInView(ref, { amount: 0.6 });
  const [open, setOpen] = useState<Tool | null>(null);
  const [openAt, setOpenAt] = useState(0); // which picture the details start on
  const [playing, setPlaying] = useState(false);

  const inFilter = (id: string, category: string) => id === "all" || category === id;
  const items = tools.items.filter((t) => inFilter(filter, t.category));
  const index = Math.min(pick, items.length - 1);
  const item = items[index];
  // Moves on by itself only while on screen and nobody is pointing at it.
  const auto = inView && !held && !open && !playing && !reduced && items.length > 1;

  const choose = (id: string) => {
    setFilter(id);
    setPick(0);
  };

  return (
    <section ref={ref} id="tools" aria-labelledby="tools-title" className="screen relative">
      <div className="opacity-60">
        <LineSigil />
      </div>
      {/* Thin guide lines, like a drafting sheet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "linear-gradient(90deg, rgba(168,92,255,0.09) 1px, transparent 1px)", backgroundSize: "25% 100%" }}
      />
      <SectionHead id="tools-title" label={tools.label} title={tools.title} sub={tools.sub} />

      <div
        className={`screen-body !justify-start gap-4 ${side ? "pr-[max(0px,calc(var(--wheel)-(100vw-100%)/2))] [--wheel:clamp(18rem,25vw,23rem)]" : "relative"}`}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocusCapture={() => setHeld(true)}
        onBlurCapture={() => setHeld(false)}
      >
        <div role="group" aria-label={tr("Filter products")} className="flex flex-wrap gap-x-6 border-b border-line">
          {tools.filters.map((f) => {
            const on = f.id === filter;
            const count = tools.items.filter((t) => inFilter(f.id, t.category)).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => choose(f.id)}
                className={`relative -mb-px border-b-2 py-2 font-body text-xs uppercase tracking-[0.2em] transition-colors ${
                  f.id === "camp" && campEvent.live ? "pr-6" : ""
                } ${on ? "border-gold font-semibold text-gold-hi" : "border-transparent text-mute hover:text-bone"}`}
              >
                {f.label}
                <span className="ml-1.5 opacity-60">{count}</span>
                {f.id === "camp" && campEvent.live ? <Alert /> : null}
              </button>
            );
          })}
          <Collectible id="tools" className="!relative -my-1 self-center" />
        </div>

        <div className={`grid flex-1 content-center items-center gap-4 ${side ? "grid-cols-2 gap-x-6" : "relative grid-cols-1"}`}>
            {/* No exit animation: waiting for one jams when products change quickly */}
            <m.div
              key={item.id}
              initial={{ opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`relative isolate ${side ? "order-1" : "order-2"}`}
            >
              {/* Quiet patch behind the words, so the background sigil does not cut through them */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-24 -inset-y-16 -z-10"
                style={{ background: "radial-gradient(closest-side, #07060a 45%, rgba(7,6,10,0.85) 65%, transparent)" }}
              />
              <p className="flex items-center gap-3 font-body text-xs uppercase tracking-[0.3em] text-gold">
                <span aria-hidden="true" className="h-px w-8 bg-gold" />
                {item.status}
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-bone lg:text-[2.6rem]">{item.name}</h3>
              <p className="mt-1 text-lilac">{item.tagline === item.benefit ? "" : item.tagline}</p>
              <p className="mt-2 max-w-md text-bone/75">{item.benefit}</p>
              {item.category === "music" ? (
                <p className="mt-3 inline-flex items-center gap-2.5 border border-gold/40 bg-panel/70 py-1.5 pl-2 pr-3 font-body text-xs uppercase tracking-[0.18em] text-gold-hi">
                  {/* A circle with a slash over "AI", in the site's gold */}
                  <svg aria-hidden="true" viewBox="0 0 40 40" className="h-7 w-7 shrink-0" fill="none" stroke="#d4af5a">
                    <circle cx="20" cy="20" r="17" strokeWidth="2.6" />
                    <text x="20" y="26.5" textAnchor="middle" fontSize="17" fontWeight="800" fill="#f0d58a" stroke="none" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                      AI
                    </text>
                    <path d="M8 8L32 32" strokeWidth="3.2" strokeLinecap="round" />
                  </svg>
                  {humanMade}
                </p>
              ) : null}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
                {item.site ? (
                  <Button href={item.site.href} variant="gold">
                    {item.site.label}
                  </Button>
                ) : null}
                <Button href={item.button.href} variant={item.versions.length ? "ghost" : "lilac"}>
                  {item.button.label}
                </Button>
                {item.versions.map((v) => (
                  <p key={v.label} className="font-body">
                    <span className="block text-[10px] uppercase tracking-[0.25em] text-mute">{v.label}</span>
                    <span className="text-lg text-gold-hi">{v.value}</span>
                  </p>
                ))}
              </div>
              {item.features.length ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.features.map((f) => (
                    <li key={f} className="border-l-2 border-violet bg-panel/80 px-3 py-1 text-xs text-bone">
                      {f}
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.id === "mas" ? (
                <button
                  type="button"
                  onClick={() => {
                    setOpenAt(item.details?.gallery.findIndex((g) => "diagram" in g && g.diagram === "mas-addons") ?? 0);
                    setOpen(item);
                  }}
                  className="group mt-3 flex items-center gap-3 border border-gold/50 bg-gradient-to-r from-violet/25 to-panel/80 px-3 py-2 text-left transition-colors hover:border-gold-hi"
                >
                  <span aria-hidden="true" className="text-lg text-gold-hi">✦</span>
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.25em] text-gold">{masAddons.label}</span>
                    <span className="block text-sm text-bone">{tr("{n} add-ons, separate downloads").replace("{n}", String(masAddons.items.length))}</span>
                  </span>
                  <span aria-hidden="true" className="text-lilac transition-transform group-hover:translate-x-1">›</span>
                </button>
              ) : null}
              {item.id === "camp" && campEvent.live ? <EventBar /> : null}
              {albums
                .filter((a) => a.id === item.id)
                .map((a) => (
                  <PreviewBar key={a.id} track={a.track} src={a.preview} active={inView} onPlaying={setPlaying} />
                ))}
            </m.div>

          <div className={`relative ${side ? "order-2 pt-10" : "stack-room order-1 pt-28"}`}>
            <Stack item={item} onOpen={item.details ? () => { setOpenAt(0); setOpen(item); } : undefined} />
          </div>

          {/* On wide screens the wheel takes the whole right side of the screen */}
          <div className={side ? "absolute inset-y-0 right-[calc(50%-50vw+0.5rem)] w-[var(--wheel)]" : "order-3 min-w-0"}>
            <Revolver key={filter} items={items} index={index} side={side} timer={`${filter}-${auto}`} auto={auto} onPick={setPick} />
          </div>
        </div>
      </div>
      {open ? <ProductDetails item={open} start={openAt} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}

/** Wide landscape screens get the cards on the right; tall ones get them underneath. */
function useSideways() {
  const [side, setSide] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px) and (orientation: landscape)");
    const read = () => setSide(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);
  return side;
}

const DRAG_STEP = 55; // pixels of dragging per card

// How each step away from the middle looks: distance, size and see-through.
const NEAR = [
  { y: 0, x: 0, scale: 1, opacity: 1 },
  { y: 66, x: 82, scale: 0.84, opacity: 0.6 },
  { y: 116, x: 150, scale: 0.7, opacity: 0.32 },
  { y: 154, x: 204, scale: 0.58, opacity: 0.14 },
];

const mod = (a: number, n: number) => ((a % n) + n) % n;

/**
 * Product cards on a turning cylinder. The one in the middle is on show.
 * Turn it with the mouse wheel over a card, by dragging, or by pressing a card.
 * Cards repeat round the cylinder, so both sides stay full.
 */
function Revolver({
  items,
  index,
  side,
  timer,
  auto,
  onPick,
}: {
  items: Item[];
  index: number;
  side: boolean;
  timer: string;
  auto: boolean;
  onPick: (i: number) => void;
}) {
  const { t: text, tr } = useLang();
  const { reduced } = useCaps();
  const n = items.length;
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const dragged = useRef(false);

  // `spot` counts steps round the cylinder and never jumps back to zero.
  const [spot, setSpot] = useState(index);
  if (mod(spot, n) !== index) {
    const d = mod(index - spot, n);
    setSpot(spot + (d > n / 2 ? d - n : d));
  }
  const show = (to: number) => {
    setSpot(to);
    onPick(mod(to, n));
  };
  const step = useRef((_: number) => {});
  step.current = (dir: number) => show(spot + dir);

  const reach = Math.min(3, n - 1); // cards drawn either side of the middle
  const places = Array.from({ length: reach * 2 + 1 }, (_, k) => spot - reach + k);

  // The mouse wheel over a card turns the cylinder. Elsewhere it still changes slides.
  useEffect(() => {
    const el = box.current;
    if (!el || n < 2) return;
    let sum = 0;
    let wait = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || !(e.target as Element).closest("button")) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.timeStamp < wait) return;
      sum += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 32 : 1);
      if (Math.abs(sum) < 40) return;
      step.current(sum > 0 ? 1 : -1);
      sum = 0;
      wait = e.timeStamp + 280;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [n]);

  const along = (e: React.PointerEvent) => (side ? e.clientY : e.clientX);

  return (
    <div
      ref={box}
      role="group"
      data-wheel
      aria-label={tr("Product cards")}
      className={`relative select-none overflow-hidden ${side ? "h-full touch-pan-x" : "h-48 touch-pan-y"}`}
      onPointerDown={(e) => {
        drag.current = along(e);
        dragged.current = false;
      }}
      onPointerMove={(e) => {
        if (drag.current === null || n < 2) return;
        const gone = along(e) - drag.current;
        if (Math.abs(gone) < DRAG_STEP) return;
        step.current(gone < 0 ? 1 : -1);
        drag.current = along(e);
        dragged.current = true;
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
      onPointerLeave={() => (drag.current = null)}
    >
      {/* The cylinder behind the cards turns one chamber per card */}
      {side ? (
        <m.svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          fill="none"
          stroke="#d4af5a"
          className="pointer-events-none absolute -right-44 top-1/2 -mt-52 h-[26rem] w-[26rem] opacity-30"
          initial={false}
          animate={{ rotate: -spot * 60 }}
          transition={{ duration: reduced ? 0 : 0.6, ease: [0.3, 0.7, 0.2, 1] }}
        >
          <circle cx="100" cy="100" r="96" strokeWidth="0.6" />
          <circle cx="100" cy="100" r="86" strokeWidth="0.4" strokeDasharray="2 5" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <circle key={a} cx="100" cy="40" r="20" strokeWidth="0.7" transform={`rotate(${a} 100 100)`} />
          ))}
          <circle cx="100" cy="100" r="14" strokeWidth="0.7" />
        </m.svg>
      ) : null}
      <ul
        className={`absolute top-1/2 aspect-[3/2] -translate-x-1/2 -translate-y-1/2 ${
          side ? "left-[46%] w-[min(19rem,43svh,80%)]" : "left-1/2 w-60"
        }`}
      >
        {places.map((place) => {
          const t = items[mod(place, n)];
          const d = place - spot;
          const far = Math.min(Math.abs(d), NEAR.length - 1);
          const look = NEAR[far];
          const on = d === 0;
          const picture = art[t.id];
          return (
            <m.li
              key={place}
              className="absolute inset-0"
              style={{ zIndex: 10 - far }}
              initial={{ opacity: 0 }}
              animate={{
                x: side ? `${far * far * 5}%` : `${Math.sign(d) * look.x}%`,
                y: side ? `${Math.sign(d) * look.y}%` : `${far * far * 3}%`,
                rotate: d * (side ? 7 : 4),
                scale: look.scale,
                opacity: look.opacity,
              }}
              transition={{ duration: reduced ? 0 : 0.6, ease: [0.3, 0.7, 0.2, 1] }}
            >
              <button
                type="button"
                tabIndex={far > 1 ? -1 : 0}
                aria-hidden={far > 1}
                aria-pressed={on}
                onClick={() => {
                  if (!dragged.current) show(place);
                }}
                className={`relative flex h-full w-full flex-col border p-2 pb-1.5 text-left shadow-[0_10px_26px_rgba(0,0,0,0.7)] transition-colors ${
                  on ? "border-gold-hi bg-[#241238]" : "border-gold/30 bg-panel hover:border-gold"
                }`}
              >
                {on ? (
                  <span
                    aria-hidden="true"
                    key={`${timer}-${place}`}
                    className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-gold-hi ${auto ? "deck-timer" : ""}`}
                    style={auto ? { animationDuration: `${HOLD}s` } : undefined}
                    onAnimationEnd={() => step.current(1)}
                  />
                ) : null}
                <span aria-hidden="true" className="flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden bg-ink">
                  {picture ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={picture.src} alt={tr(picture.alt)} width={400} height={400} draggable={false} className={`h-full w-full ${picture.fit ? "object-contain py-1" : "object-cover"}`} />
                  ) : (
                    <span className="font-display text-6xl text-gold-hi">?</span>
                  )}
                </span>
                <span className={`block truncate pt-1.5 font-display text-lg leading-tight ${on ? "text-gold-hi" : "text-bone"}`}>{t.name}</span>
                <span className="block truncate font-body text-[11px] uppercase tracking-[0.2em] text-mute">{t.status}</span>
                {t.id === "camp" && text.campEvent.live ? <Alert /> : null}
              </button>
            </m.li>
          );
        })}
      </ul>
    </div>
  );
}

/** Three plates pulled apart: grid and sigil lie flat, the product stands up facing the visitor. */
function Stack({ item, onOpen }: { item: Item; onOpen?: () => void }) {
  const { reduced } = useCaps();
  const picture = art[item.id];
  return (
    <div className="relative mx-auto h-[var(--stack,clamp(11rem,34svh,20rem))] w-full max-w-md [perspective:900px]">
      <span
        aria-hidden="true"
        className="core-glow absolute inset-x-10 inset-y-6 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(168,92,255,0.45), transparent)" }}
      />
      {/* Square footprint, tilted into an isometric diamond */}
      <div className="stack absolute left-1/2 top-1/2 -ml-[calc(var(--stack,clamp(11rem,34svh,20rem))*0.41)] -mt-[calc(var(--stack,clamp(11rem,34svh,20rem))*0.32)] aspect-square w-[calc(var(--stack,clamp(11rem,34svh,20rem))*0.82)]">
        <Plate z={-72} delay={0}>
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" stroke="#d4af5a" strokeWidth="0.5">
            <path d="M1 1H99V99H1Z" />
            <path d="M25 1V99M50 1V99M75 1V99M1 25H99M1 50H99M1 75H99" strokeOpacity="0.35" />
          </svg>
        </Plate>
        <Plate z={0} delay={0.08}>
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="rgba(60,25,110,0.35)" stroke="#a85cff" strokeWidth="0.9">
            <path d="M3 3H97V97H3Z" />
            <g fill="none">
              <circle cx="50" cy="50" r="40" strokeDasharray="3 4" />
              <path d="M50 6L94 50L50 94L6 50Z" stroke="#d8bfff" />
              <circle cx="50" cy="50" r="22" stroke="#d4af5a" />
            </g>
          </svg>
        </Plate>
        <Plate z={96} delay={0.16}>
          {/* Each new picture flips up to face the visitor */}
          <m.div
            key={item.id}
            className="stack-float stack-face absolute inset-[8%] [transform-style:preserve-3d]"
            initial={{ "--up": 0, opacity: 0 }}
            animate={{ "--up": 1, opacity: 1 }}
            transition={{ duration: reduced ? 0 : 0.8, ease: [0.3, 0.7, 0.2, 1] }}
          >
            <Picture picture={picture} onOpen={onOpen} name={item.name} />
          </m.div>
        </Plate>
      </div>
    </div>
  );
}

const WIDEST = 1.6; // a wide picture may reach the corners of the plate under it, no further

/**
 * The product picture in its own shape. It stands on one bottom line: tall ones
 * (like an A4 page) grow upward, wide ones spread sideways.
 */
function Picture({ picture, onOpen, name }: { picture?: { src: string; alt: string }; onOpen?: () => void; name: string }) {
  const { tr } = useLang();
  const [ratio, setRatio] = useState(1);
  const width = Math.min(Math.max(ratio, 1), WIDEST) * 100;
  return (
    <div
      className={`absolute bottom-0 flex items-center justify-center border border-gold bg-ink/90 shadow-[0_0_40px_rgba(168,92,255,0.5)] ${
        onOpen ? "look group transition-transform duration-300 hover:scale-105" : "overflow-hidden"
      }`}
      style={{ width: `${width}%`, left: `${(100 - width) / 2}%`, aspectRatio: ratio }}
    >
      {onOpen ? (
        <>
          {/* A band of light sweeps across, and the label asks to be pressed */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <span className="look-shine absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-bone/40 to-transparent" />
          </span>
          <span
            aria-hidden="true"
            className="look-tag pointer-events-none absolute left-1/2 top-full z-10 whitespace-nowrap border border-gold-hi bg-ink px-3 py-1 font-body text-xs font-semibold uppercase tracking-[0.25em] text-gold-hi group-hover:bg-gold-hi group-hover:text-ink"
          >
            {tr("Click me")}
          </span>
          <button
            type="button"
            onClick={onOpen}
            aria-label={`${tr("More pictures and info about")} ${name}`}
            className="absolute -inset-1 z-20 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-lilac"
          />
        </>
      ) : null}
      {picture ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={picture.src}
          alt={tr(picture.alt)}
          // A cached picture can finish before React listens, so check on mount too.
          ref={(img) => {
            if (img?.complete && img.naturalWidth) setRatio(img.naturalWidth / img.naturalHeight);
          }}
          onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="font-display text-8xl text-gold-hi">?</span>
      )}
    </div>
  );
}

/** A layer of the stack. Rises into its height when first shown. */
function Plate({ z, delay, children }: { z: number; delay: number; children: React.ReactNode }) {
  return (
    <m.div
      className="absolute inset-0 [transform-style:preserve-3d]"
      initial={{ opacity: 0, z: 0 }}
      animate={{ opacity: 1, z }}
      transition={{ delay, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </m.div>
  );
}

/** "!" marker while a camp event is running. */
function Alert() {
  const { tr } = useLang();
  return (
    <span className="absolute right-0 top-1 flex h-5 w-5 items-center justify-center">
      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-gold-hi opacity-60" />
      <span aria-hidden="true" className="relative flex h-5 w-5 items-center justify-center rounded-full bg-gold-hi font-body text-xs font-bold text-ink">
        !
      </span>
      <span className="sr-only">{tr("Event running now")}</span>
    </span>
  );
}

/** Where the current event is, step by step. */
function EventBar() {
  const { stages, stage, title } = useLang().t.campEvent;
  return (
    <div className="mt-3 max-w-md">
      <p className="text-sm text-bone">{title}</p>
      <div
        role="progressbar"
        aria-label={`${title}: ${stages[stage]}`}
        aria-valuemin={1}
        aria-valuemax={stages.length}
        aria-valuenow={stage + 1}
        className="mt-2 flex gap-1"
      >
        {stages.map((s, i) => (
          <span key={s} className={`h-1.5 flex-1 ${i < stage ? "bg-gold" : i === stage ? "animate-pulse bg-gold-hi" : "bg-line"}`} />
        ))}
      </div>
      <p className="mt-1 font-body text-xs uppercase tracking-[0.15em] text-gold-hi">{stages[stage]}</p>
    </div>
  );
}
