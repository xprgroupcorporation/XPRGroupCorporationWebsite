"use client";

import { useEffect, useRef } from "react";
import { Clock } from "./big-sigils";
import { Station } from "./line-sigil";
import { GlowLogo } from "./logo";
import { useCaps } from "./providers";

/**
 * Products to Our story to Join, tied to the scroll (so it also plays backwards).
 * The two sigils behind Products travel to the middle, merge with a flash, and
 * settle in Our story as a big faint clock behind the XPR logo. Going on to Join, the two
 * sigils move behind the business card.
 */
const SIZE = 600; // drawing size in pixels, scaled to fit each place
const MEET = 0.55; // share of the way to Our story where the two meet

type Spot = { x: number; y: number; d: number };
type Places = { tools: number; story: number; join: number; stations: Spot[]; core: Spot; card: Spot; shows: boolean };

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const ease = (v: number) => {
  const c = clamp(v);
  return c * c * (3 - 2 * c);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const between = (a: Spot, b: Spot, t: number): Spot => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), d: mix(a.d, b.d, t) });

/** Middle of `el` as it will sit on screen once its slide has arrived. */
function spot(el: Element, slide: Element): Spot {
  const r = el.getBoundingClientRect();
  const s = slide.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top - s.top + r.height / 2, d: Math.min(r.width, r.height) };
}

const put = (el: HTMLElement, s: Spot, turn: number, opacity: number) => {
  el.style.transform = `translate(${s.x}px, ${s.y}px) scale(${s.d / SIZE}) rotate(${turn}deg)`;
  el.style.opacity = String(opacity);
};

export function MergeSigil() {
  const { reduced } = useCaps();
  const layer = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLDivElement>(null);
  const flash = useRef<HTMLDivElement>(null);
  const link = useRef<SVGLineElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let places: Places | null = null;

    const draw = () => {
      const box = layer.current;
      if (!box || !places || !first.current || !second.current || !logo.current || !clock.current || !flash.current || !link.current) return;
      const { tools, story, join, stations, core, card, shows } = places;
      const y = window.scrollY;
      const on = y > tools + 4 && stations.length === 2;
      box.style.visibility = on ? "visible" : "hidden";
      if (on) root.dataset.merge = "";
      else delete root.dataset.merge;
      if (!on) return;

      let p = clamp((y - tools) / (story - tools));
      let q = clamp((y - story) / (join - story));
      if (reduced) {
        p = Math.round(p);
        q = Math.round(q);
      }

      const vw = root.clientWidth;
      const vh = window.innerHeight;
      const middle: Spot = { x: vw / 2, y: vh / 2, d: Math.min(vw, vh) * 0.52 };
      const come = ease(p / MEET); // towards each other
      const land = ease((p - MEET) / (1 - MEET)); // then down into Our story
      const away = ease(q); // and on to Join

      // After the flash the pair becomes the clock of Our story, and splits back out on the way to Join.
      const timed = ease((p - MEET) / 0.3) * (1 - clamp(q * 2.2));

      const pair = [first.current, second.current].map((el, i) => {
        let s = between(stations[i], middle, come);
        s = between(s, core, land);
        s = between(s, card, away);
        // Once merged, the second one nests inside the first.
        if (i === 1) s.d *= mix(1, 0.68, land);
        // Quarter turns only, so the two squares meet square-on and nest one inside the other.
        // (They used to settle half a step apart, which drew an eight-point star. Dropped on purpose.)
        const turn = (i === 0 ? 90 * come : -90 * come) + away * 120;
        const seen = mix(mix(0.5, 0.85, come), shows ? 0.75 : 0.18, land);
        put(el, s, turn, mix(seen, 0.38, away) * (1 - timed));
        return s;
      });

      // The line between them shortens as they close in.
      link.current.setAttribute("x1", String(pair[0].x));
      link.current.setAttribute("y1", String(pair[0].y));
      link.current.setAttribute("x2", String(pair[1].x));
      link.current.setAttribute("y2", String(pair[1].y));
      link.current.style.opacity = String((1 - come) * 0.5);

      // One thin gold ring spreads out from the meeting point and fades.
      const ring = reduced ? 0 : clamp((p - MEET) / 0.3);
      put(flash.current, { ...middle, d: middle.d * (0.7 + ring * 1.1) }, 0, ring > 0 && ring < 1 ? (1 - ring) * 0.9 : 0);

      const home = pair[0];
      put(logo.current, home, 0, shows ? timed : 0);
      put(clock.current, { ...home, d: home.d * 1.8 }, 0, timed * (shows ? 0.32 : 0.14));
      clock.current.style.display = timed > 0.01 ? "block" : "none";
    };

    const measure = () => {
      const el = (id: string) => document.getElementById(id);
      const tools = el("tools");
      const story = el("story");
      const join = el("join");
      const anchor = el("story-core");
      const cardBox = el("join-card");
      if (!tools || !story || !join || !anchor || !cardBox) return;
      const shows = anchor.offsetHeight > 0;
      const core = shows ? spot(anchor, story) : { x: root.clientWidth / 2, y: window.innerHeight / 2, d: root.clientWidth };
      const card = spot(cardBox, join);
      places = {
        tools: tools.offsetTop,
        story: story.offsetTop,
        join: join.offsetTop,
        // The stations are circles of radius 170 in a drawing 360 wide.
        stations: Array.from(tools.querySelectorAll("[data-station]"))
          .filter((s) => s.getBoundingClientRect().width > 0)
          .map((s) => {
            const at = spot(s, tools);
            return { ...at, d: (at.d * 360) / 340 };
          }),
        core: { ...core, d: core.d * 1.12 },
        card: { ...card, d: cardBox.offsetWidth * 1.35 },
        shows,
      };
      draw();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    // The card can move without the page changing size (new text, other language)
    const cardBox = document.getElementById("join-card");
    if (cardBox?.parentElement) ro.observe(cardBox.parentElement);
    window.addEventListener("scroll", draw, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", draw);
      window.removeEventListener("resize", measure);
      delete root.dataset.merge;
    };
  }, [reduced]);

  const piece = "absolute left-0 top-0";
  const sized = { width: SIZE, height: SIZE, marginLeft: -SIZE / 2, marginTop: -SIZE / 2 };

  return (
    <div ref={layer} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-0 overflow-hidden">
      <svg className="absolute inset-0 h-full w-full">
        <line ref={link} stroke="#d4af5a" strokeWidth="2" strokeDasharray="2 10" />
      </svg>
      <div ref={flash} className={`${piece} rounded-full`} style={{ ...sized, border: "4px solid #f0d58a", boxShadow: "0 0 40px 6px rgba(168,92,255,0.5), inset 0 0 40px 4px rgba(168,92,255,0.35)" }} />
      <div ref={first} className={piece} style={sized}>
        <Sheets />
      </div>
      <div ref={second} className={piece} style={sized}>
        <Sheets delay={0.8} />
      </div>
      <div ref={clock} className={piece} style={{ ...sized, display: "none" }}>
        <Clock />
      </div>
      <div ref={logo} className={piece} style={sized}>
        <div className="absolute left-[33%] top-[37.2%] aspect-[720/541] w-[34%]">
          <GlowLogo />
        </div>
      </div>
    </div>
  );
}

/** One sigil as three flat sheets, so its two rings can turn without being redrawn. */
function Sheets({ delay }: { delay?: number }) {
  return (
    <>
      {(["front", "back", "beat"] as const).map((part) => (
        <div key={part} className={`station-sheet station-sheet-${part} absolute inset-0`}>
          <svg viewBox="-180 -180 360 360" fill="none" className="h-full w-full">
            <Station x={0} y={0} delay={delay} />
          </svg>
        </div>
      ))}
    </>
  );
}
