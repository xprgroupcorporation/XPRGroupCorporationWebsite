"use client";

/**
 * Behind Products: two sigils joined by a line. LockOn's sight splits in two and
 * settles onto them (it finds them by `data-station`).
 */
const GOLD = "#d4af5a";
const VIOLET = "#a85cff";
const R = 170; // outer radius of one sigil
const diamond = (x: number, y: number, r: number) => `M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`;

export function LineSigil() {
  return (
    <div
      aria-hidden="true"
      className="line-sigil pointer-events-none absolute left-1/2 top-[56%] h-[78svh] w-screen -translate-x-1/2 -translate-y-1/2"
    >
      {/* Side by side on wide screens, one above the other on tall ones */}
      <Pair width={1600} height={600} points={[[320, 300], [1280, 300]]} className="portrait:hidden" />
      <Pair width={600} height={1200} points={[[300, 260], [300, 940]]} className="landscape:hidden" />
    </div>
  );
}

function Pair({
  width,
  height,
  points,
  className,
}: {
  width: number;
  height: number;
  points: [number, number][];
  className: string;
}) {
  const [[ax, ay], [bx, by]] = points;
  const half = Math.hypot(bx - ax, by - ay) / 2 - R; // from the middle to each sigil's rim
  const turn = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet" className={`h-full w-full opacity-50 ${className}`} fill="none">
      {/* The link: two rails, a marching core, a running light and three joints */}
      <g transform={`translate(${(ax + bx) / 2} ${(ay + by) / 2}) rotate(${turn})`}>
        <g className="link-draw">
          <path d={`M${-half} -12H${half}M${-half} 12H${half}`} stroke={GOLD} strokeOpacity="0.7" />
          <path className="line-march" d={`M${-half} 0H${half}`} stroke={VIOLET} strokeWidth="3" strokeDasharray="2 12" />
          <path className="line-pulse" d={`M${-half} 0H${half}`} stroke="#f0d58a" strokeWidth="4" strokeLinecap="round" strokeDasharray="140 1660" />
          {[-half, 0, half].map((x) => (
            <g key={x}>
              <path d={diamond(x, 0, x === 0 ? 34 : 20)} stroke={GOLD} fill="#07060a" />
              <path d={diamond(x, 0, x === 0 ? 14 : 8)} fill={GOLD} />
            </g>
          ))}
        </g>
      </g>
      {points.map(([x, y], i) => (
        <Station key={i} x={x} y={y} delay={i * 0.8} />
      ))}
    </svg>
  );
}

/** One of the two sigils. */
export function Station({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <g>
      <circle data-station cx={x} cy={y} r={R} />
      <g className="station-turn">
        <circle cx={x} cy={y} r="150" stroke={GOLD} strokeOpacity="0.7" />
        <circle cx={x} cy={y} r={R} stroke={GOLD} strokeOpacity="0.6" strokeDasharray="2 10" strokeWidth="4" />
        <path d={diamond(x, y, 150)} stroke={VIOLET} />
      </g>
      <g className="station-turn station-back">
        <path d={diamond(x, y, 96)} stroke={GOLD} />
        <circle cx={x} cy={y} r="68" stroke={VIOLET} strokeDasharray="36 17.4" strokeWidth="3" />
      </g>
      <path className="station-beat" style={{ animationDelay: `${delay}s` }} d={diamond(x, y, 24)} fill={GOLD} />
    </g>
  );
}
