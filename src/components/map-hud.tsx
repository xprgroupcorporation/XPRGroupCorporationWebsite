import { pt } from "@/lib/glyph";

/**
 * Targeting display drawn around the node map. 600 x 600, centre 300.
 * Same language as the site sigil: rings, ticks, diamonds, in gold and violet.
 */
const GOLD = "#d4af5a";
const VIOLET = "#a85cff";
const LILAC = "#d8bfff";

const line = (r0: number, r1: number, deg: number) => {
  const [x0, y0] = pt(300, 300, r0, deg);
  const [x1, y1] = pt(300, 300, r1, deg);
  return `M${x0} ${y0}L${x1} ${y1}`;
};

const TICKS = Array.from({ length: 96 }, (_, i) => line(i % 8 === 0 ? 272 : 279, 286, i * 3.75)).join("");
const SPOKES = [0, 90, 180, 270].map((d) => line(128, 196, d)).join("");
// Arcs leave gaps at the diagonals, where the four nodes sit.
const arc = (r: number, from: number, to: number) => {
  const [x0, y0] = pt(300, 300, r, from);
  const [x1, y1] = pt(300, 300, r, to);
  return `M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}`;
};
const ARCS = [0, 90, 180, 270].map((d) => arc(238, d - 22, d + 22)).join("");
const CROSSES = [0, 90, 180, 270]
  .flatMap((d) => [d - 14, d + 14])
  .map((d) => {
    const [x, y] = pt(300, 300, 258, d);
    return `M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`;
  })
  .join("");
const MARKS = [0, 90, 180, 270].map((d) => pt(300, 300, 238, d));

const diamond = (x: number, y: number, r: number) => `M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`;

export function MapHud() {
  return (
    <>
      <Sheet className="hud-spin">
        <circle cx="300" cy="300" r="286" stroke={GOLD} strokeOpacity="0.65" />
        <path d={TICKS} stroke={GOLD} strokeOpacity="0.8" />
      </Sheet>
      <Sheet>
        <path d={ARCS} stroke={GOLD} strokeOpacity="0.85" strokeWidth="1.5" />
        <path d={CROSSES} stroke={LILAC} strokeOpacity="0.9" strokeWidth="1.5" />
        {MARKS.map(([x, y]) => (
          <path key={`${x}-${y}`} d={diamond(x, y, 8)} stroke={GOLD} fill="#050407" strokeWidth="1.5" />
        ))}

        <path d={SPOKES} stroke={VIOLET} strokeOpacity="0.8" />

        {/* Side rails, like a range finder */}
        {[-1, 1].map((side) => {
          const x = (n: number) => 300 + side * n;
          return (
            <g key={side} stroke={GOLD}>
              <path d={`M${x(296)} 300L${x(420)} 300`} strokeOpacity="0.9" strokeDasharray="2 8" strokeWidth="2" />
              <path d={`M${x(348)} 288v24M${x(358)} 292v16`} strokeOpacity="0.8" strokeWidth="2" />
              <path d={`M${x(300)} 286l${side * 14} 14l${-side * 14} 14`} strokeOpacity="0.8" />
              <path d={diamond(x(432), 300, 6)} strokeOpacity="0.7" />
              {[0, 1, 2].map((row) => (
                <path
                  key={row}
                  d={`M${x(340)} ${232 + row * 12}L${x(404 - row * 14)} ${232 + row * 12}`}
                  stroke={VIOLET}
                  strokeOpacity="0.8"
                  strokeWidth="3"
                  strokeDasharray="3 5"
                />
              ))}
            </g>
          );
        })}
      </Sheet>
      <Sheet className="hud-spin-rev">
        <circle cx="300" cy="300" r="196" stroke={VIOLET} strokeOpacity="0.9" strokeDasharray="2 10" strokeWidth="2" />
        <circle cx="300" cy="300" r="178" stroke={VIOLET} strokeOpacity="0.6" />
      </Sheet>
    </>
  );
}

function Sheet({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 600 600" className={`absolute inset-0 h-full w-full overflow-visible ${className}`} aria-hidden="true" fill="none">
      {children}
    </svg>
  );
}
