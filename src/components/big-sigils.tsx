import type { CSSProperties, ReactNode } from "react";
import { pt } from "@/lib/glyph";

/**
 * The clock behind Our story and the orbits behind About us, in the same
 * language as the MAS site. Each moving part is its own flat sheet, so it turns
 * without the lines being redrawn (that keeps phones smooth).
 */
const GOLD = "#d4af5a";
const HI = "#f0d58a";
const VIOLET = "#a85cff";
const LILAC = "#d8bfff";
const INK = "#07060a";

const diamond = (x: number, y: number, r: number) => `M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`;
const ring = (n: number) => Array.from({ length: n }, (_, i) => (i * 360) / n);
const line = (r0: number, r1: number, deg: number) => `M${pt(300, 300, r0, deg).join(" ")}L${pt(300, 300, r1, deg).join(" ")}`;

function Sheet({ children, style, still }: { children: ReactNode; style?: CSSProperties; still?: boolean }) {
  // big-turn sheets stand still on phones (see globals.css); the ticking second hand does not
  return (
    <div className={`big-sheet absolute inset-0 ${style && !still ? "big-turn" : ""}`} style={style}>
      <svg viewBox="0 0 600 600" className="h-full w-full overflow-visible" fill="none" aria-hidden="true">
        {children}
      </svg>
    </div>
  );
}

const turn = (seconds: number, timing = "linear"): CSSProperties => ({ animation: `hud-turn ${seconds}s ${timing} infinite` });

/** Hours, minutes, and a second hand that ticks. */
export function Clock() {
  const minutes = ring(60).map((d, i) => (i % 5 ? line(272, 286, d) : "")).join("");
  const hours = ring(12).map((d) => line(246, 286, d)).join("");
  const [ax, ay] = pt(300, 300, 226, -130);
  const [bx, by] = pt(300, 300, 226, 130);
  return (
    <>
      <Sheet>
        <circle cx="300" cy="300" r="294" stroke={GOLD} />
        <path d={minutes} stroke={GOLD} strokeWidth="2" />
        <path d={hours} stroke={HI} strokeWidth="5" />
        {ring(4).map((d) => {
          const [x, y] = pt(300, 300, 226, d);
          return <path key={d} d={diamond(x, y, 11)} stroke={GOLD} fill={INK} strokeWidth="2" />;
        })}
        <circle cx="300" cy="300" r="190" stroke={LILAC} strokeOpacity="0.7" />
        <circle cx="300" cy="300" r="120" stroke={GOLD} strokeDasharray="2 8" />
      </Sheet>
      <Sheet style={turn(90)}>
        <path d={`M${ax} ${ay}A226 226 0 1 1 ${bx} ${by}`} stroke={VIOLET} strokeOpacity="0.8" strokeWidth="12" strokeDasharray="4 6" />
      </Sheet>
      {/* Hands start at ten past ten */}
      <Sheet style={turn(720)}>
        <g transform="rotate(-55 300 300)">
          <path d="M292 300L300 156L308 300Z" fill={HI} />
        </g>
      </Sheet>
      <Sheet style={turn(120)}>
        <g transform="rotate(60 300 300)">
          <path d="M295 300L300 90L305 300Z" fill={LILAC} />
        </g>
      </Sheet>
      <Sheet style={turn(60, "steps(60)")} still>
        <path d="M300 372V64" stroke={VIOLET} strokeWidth="3" />
        <path d={diamond(300, 64, 11)} fill={VIOLET} />
        <path d={diamond(300, 372, 9)} fill={VIOLET} />
      </Sheet>
    </>
  );
}

/** Radius, seconds for one trip, starting angle, planet size. Inner planets run faster. */
const ORBITS = [
  [70, 12, 0, 10],
  [130, 20, 74, 12],
  [180, 31, 148, 14],
  [232, 46, 222, 16],
  [286, 66, 296, 19],
] as const;

/** Planets going round. */
export function Orrery() {
  return (
    <>
      {ORBITS.map(([r, seconds, from, size], i) => (
        <Sheet key={r} style={turn(seconds)}>
          <g transform={`rotate(${from} 300 300)`}>
            <circle cx="300" cy="300" r={r} stroke={i % 2 ? VIOLET : GOLD} strokeWidth="1.5" strokeDasharray={i === 3 ? "3 9" : undefined} />
            <path d={diamond(300, 300 - r, size)} fill={i % 2 ? LILAC : HI} />
          </g>
        </Sheet>
      ))}
      <Sheet>
        <circle cx="300" cy="300" r="22" stroke={HI} strokeWidth="3" />
        <path d={diamond(300, 300, 12)} fill={HI} />
      </Sheet>
    </>
  );
}
